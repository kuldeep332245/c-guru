import fs from 'fs';
import path from 'path';
import { MongoClient, Db, Collection } from 'mongodb';

export interface MongoUserDocument {
  _id?: any;
  userId: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  course: string;
  avatarSeed?: string;
  role: 'student' | 'admin';
  isAdmin: boolean;
  isSubscribed: boolean;
  subscriptionPlan: string;
  isBlocked?: boolean;
  blockedAt?: string;
  blockedReason?: string;
  enrolledAt: string;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
  progress?: {
    completedTopicIds: string[];
    quizScores: Record<string, number>;
    bugsSolvedIds: string[];
    compilerRunsCount: number;
    bookmarkedTopicIds: string[];
    streakDays: number;
    lastActiveDate: string;
  };
}

export const DEFAULT_MONGODB_URI = '';
export const DEFAULT_DB_NAME = 'cguru_database';

const CONFIG_FILE = path.resolve(process.cwd(), 'data', 'mongodb-config.json');

function getSavedCustomUri(): { uri: string; dbName: string } {
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      const raw = fs.readFileSync(CONFIG_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed.uri) {
        return {
          uri: String(parsed.uri).trim(),
          dbName: parsed.dbName ? String(parsed.dbName).trim() : DEFAULT_DB_NAME
        };
      }
    }
  } catch {}
  return { uri: '', dbName: DEFAULT_DB_NAME };
}

export function sanitizeMongoUri(rawUri: string): string {
  if (!rawUri || typeof rawUri !== 'string') return '';
  const trimmed = rawUri.trim();
  const match = trimmed.match(/^(mongodb(?:\+srv)?:\/\/)(.*)@([^/]+(?:\/.*)?)$/);
  if (!match) return trimmed;

  const protocol = match[1];
  const credentials = match[2];
  const hostAndRest = match[3];

  const firstColon = credentials.indexOf(':');
  if (firstColon === -1) {
    return `${protocol}${encodeURIComponent(decodeURIComponent(credentials))}@${hostAndRest}`;
  }

  const username = credentials.substring(0, firstColon);
  const password = credentials.substring(firstColon + 1);

  const safeUser = encodeURIComponent(decodeURIComponent(username));
  const safePassword = encodeURIComponent(decodeURIComponent(password));

  return `${protocol}${safeUser}:${safePassword}@${hostAndRest}`;
}

export function saveCustomUri(uri: string, dbName: string = DEFAULT_DB_NAME) {
  try {
    const dir = path.dirname(CONFIG_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const sanitized = sanitizeMongoUri(uri);
    fs.writeFileSync(CONFIG_FILE, JSON.stringify({ uri: sanitized, dbName: dbName.trim(), updatedAt: new Date().toISOString() }, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[MONGODB] Could not save custom config file:', err);
  }
}

export function getEffectiveMongoUri(): string {
  const custom = getSavedCustomUri();
  const raw = custom.uri || process.env.MONGODB_URI || process.env.MONGO_URI || process.env.DATABASE_URL || DEFAULT_MONGODB_URI;
  return sanitizeMongoUri(raw);
}

export function getEffectiveDbName(): string {
  const custom = getSavedCustomUri();
  if (custom.dbName) return custom.dbName;
  return process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;
}

export function maskMongoUri(uri: string): string {
  if (!uri) return 'Not Configured';
  try {
    return uri.replace(/(mongodb(?:\+srv)?:\/\/[^:]+:)([^@]+)(@)/, '$1••••••••$3');
  } catch {
    return 'mongodb://••••••••';
  }
}

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;
let lastPingAt = 0;
let lastFailedAttemptAt = 0;
let lastFailedError: string | undefined;
let inFlightConnectPromise: Promise<{
  client: MongoClient | null;
  db: Db | null;
  isConnected: boolean;
  provider: 'mongodb' | 'local_fallback';
  pingMs?: number;
  error?: string;
}> | null = null;

export async function connectToDatabase(forceRetry: boolean = false): Promise<{
  client: MongoClient | null;
  db: Db | null;
  isConnected: boolean;
  provider: 'mongodb' | 'local_fallback';
  pingMs?: number;
  error?: string;
}> {
  const uri = getEffectiveMongoUri();
  const dbName = getEffectiveDbName();

  if (!uri) {
    return {
      client: null,
      db: null,
      isConnected: false,
      provider: 'local_fallback'
    };
  }

  if (!forceRetry && cachedClient && cachedDb) {
    const now = Date.now();
    if (now - lastPingAt < 60_000) {
      return { client: cachedClient, db: cachedDb, isConnected: true, provider: 'mongodb' };
    }
    try {
      const start = Date.now();
      await cachedDb.command({ ping: 1 });
      const pingMs = Date.now() - start;
      lastPingAt = Date.now();
      return { client: cachedClient, db: cachedDb, isConnected: true, provider: 'mongodb', pingMs };
    } catch {
      cachedClient = null;
      cachedDb = null;
      lastPingAt = 0;
    }
  }

  const cooldownMs = lastFailedError && lastFailedError.includes('ENOTFOUND') ? 300_000 : 60_000;
  if (!forceRetry && lastFailedAttemptAt && Date.now() - lastFailedAttemptAt < cooldownMs) {
    return {
      client: null,
      db: null,
      isConnected: false,
      provider: 'local_fallback',
      error: lastFailedError
    };
  }

  if (!forceRetry && inFlightConnectPromise) {
    return inFlightConnectPromise;
  }

  inFlightConnectPromise = (async () => {
    try {
      const client = new MongoClient(uri, {
        connectTimeoutMS: 2500,
        serverSelectionTimeoutMS: 2500,
        maxPoolSize: 10
      });

      const start = Date.now();
      await client.connect();
      const db = client.db(dbName);
      await db.command({ ping: 1 });
      const pingMs = Date.now() - start;

      cachedClient = client;
      cachedDb = db;
      lastPingAt = Date.now();
      lastFailedAttemptAt = 0;
      lastFailedError = undefined;
      return { client, db, isConnected: true, provider: 'mongodb' as const, pingMs };
    } catch (err: any) {
      lastFailedAttemptAt = Date.now();
      lastFailedError = err.message;
      return {
        client: null,
        db: null,
        isConnected: false,
        provider: 'local_fallback' as const,
        error: err.message
      };
    } finally {
      inFlightConnectPromise = null;
    }
  })();

  return inFlightConnectPromise;
}

export async function resetAndReconnect(newUri?: string, newDbName?: string): Promise<{ success: boolean; message: string; pingMs?: number; dbName: string }> {
  try {
    if (cachedClient) {
      await cachedClient.close().catch(() => {});
      cachedClient = null;
      cachedDb = null;
    }

    if (newUri) {
      saveCustomUri(newUri, newDbName || DEFAULT_DB_NAME);
    }

    const { isConnected, pingMs, error } = await connectToDatabase(true);
    const activeDb = getEffectiveDbName();
    if (isConnected) {
      return {
        success: true,
        message: 'MongoDB Atlas क्लस्टर से सफलतापूर्वक कनेक्ट हो गया!',
        pingMs,
        dbName: activeDb
      };
    }
    throw new Error(error || 'कनेक्शन विफल रहा। कृपया URI और नेटवर्क एक्सेस जांचें।');
  } catch (err: any) {
    throw err;
  }
}

export async function getUsersCollection(): Promise<Collection<MongoUserDocument> | null> {
  const { db } = await connectToDatabase();
  return db ? db.collection<MongoUserDocument>('users') : null;
}

export async function getCertificatesCollection(): Promise<Collection<any> | null> {
  const { db } = await connectToDatabase();
  return db ? db.collection('certificates') : null;
}

export async function getPaymentsCollection(): Promise<Collection<any> | null> {
  const { db } = await connectToDatabase();
  return db ? db.collection('payments') : null;
}

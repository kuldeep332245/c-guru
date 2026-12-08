import fs from 'fs';
import path from 'path';
import {
  MongoUserDocument,
  getUsersCollection,
  getCertificatesCollection,
  getPaymentsCollection,
  connectToDatabase,
  getEffectiveMongoUri,
  getEffectiveDbName,
  maskMongoUri,
  resetAndReconnect
} from './mongodb.js';
import { validateRealEmail } from '../utils/emailValidator.js';
import { hashPassword, verifyPassword, sanitizeMongoInput } from '../utils/serverSecurity.js';

const isVercelServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
const LOCAL_DATA_DIR = isVercelServerless
  ? path.resolve('/tmp', 'cguru_data')
  : path.resolve(process.cwd(), 'data');

const LOCAL_USERS_FILE = path.resolve(LOCAL_DATA_DIR, 'users.json');
const LOCAL_CERTS_FILE = path.resolve(LOCAL_DATA_DIR, 'certificates.json');
const LOCAL_PAYMENTS_FILE = path.resolve(LOCAL_DATA_DIR, 'payments.json');

function ensureLocalFile() {
  try {
    if (!fs.existsSync(LOCAL_DATA_DIR)) {
      fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(LOCAL_USERS_FILE)) {
      fs.writeFileSync(LOCAL_USERS_FILE, JSON.stringify([], null, 2), 'utf-8');
    }
  } catch {}
}

function getLocalUsers(): MongoUserDocument[] {
  ensureLocalFile();
  try {
    const raw = fs.readFileSync(LOCAL_USERS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveLocalUsers(users: MongoUserDocument[]) {
  ensureLocalFile();
  try {
    fs.writeFileSync(LOCAL_USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
  } catch (err) {
    console.error('[LOCAL-DB] Failed to save users:', err);
  }
}

export function generateUserId(): string {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const timeSuffix = Date.now().toString().slice(-4);
  return `CGURU-U${timeSuffix}${randomSuffix}`;
}

export async function findUserByPhoneOrEmail(
  phone: string,
  email?: string
): Promise<MongoUserDocument | null> {
  const cleanPhoneDigits = (phone || '').replace(/\D/g, '').slice(-10);
  const cleanEmailStr = (email || '').trim().toLowerCase();

  const collection = await getUsersCollection();
  if (collection) {
    try {
      const query: any = {
        $or: [
          ...(cleanPhoneDigits ? [{ phone: cleanPhoneDigits }] : []),
          ...(cleanEmailStr ? [{ email: cleanEmailStr }] : [])
        ]
      };
      if (query.$or.length > 0) {
        const found = await collection.findOne(query);
        if (found) return found;
      }
    } catch (err) {
      console.warn('[MONGODB] Query error, falling back to local store:', err);
    }
  }

  // Local fallback
  const localUsers = getLocalUsers();
  return (
    localUsers.find(
      u =>
        (cleanPhoneDigits && u.phone === cleanPhoneDigits) ||
        (cleanEmailStr && u.email.toLowerCase() === cleanEmailStr)
    ) || null
  );
}

export async function registerOrUpdateMongoUser(data: {
  name: string;
  email: string;
  phone: string;
  password?: string;
  course?: string;
  role?: 'student' | 'admin';
  isSubscribed?: boolean;
  strictCreateOnly?: boolean;
}): Promise<{
  success: boolean;
  user?: MongoUserDocument;
  error?: string;
  code?: 'ALREADY_REGISTERED' | 'BLOCKED' | 'VALIDATION_ERROR';
  isNewUser?: boolean;
}> {
  const cleanPhoneDigits = (data.phone || '').replace(/\D/g, '').slice(-10);
  const cleanEmailStr = (data.email || '').trim().toLowerCase();
  const cleanName = (data.name || '').trim();

  // Validate Email strictly
  const emailVal = validateRealEmail(cleanEmailStr, 'hi');
  if (!emailVal.isValid) {
    return {
      success: false,
      code: 'VALIDATION_ERROR',
      error: emailVal.error || 'कृपया सही ईमेल आईडी दर्ज करें।'
    };
  }

  if (cleanPhoneDigits.length !== 10) {
    return {
      success: false,
      code: 'VALIDATION_ERROR',
      error: 'कृपया सही 10-अंकों का मोबाइल नंबर दर्ज करें।'
    };
  }

  const nowIso = new Date().toISOString();
  const todayStr = nowIso.split('T')[0];
  const isAdmin =
    cleanPhoneDigits === '9680820316' &&
    cleanEmailStr === 'kuldeep0203singh@gmail.com';

  const collection = await getUsersCollection();

  // 1. Check if user already exists (by phone OR email)
  const existing = await findUserByPhoneOrEmail(cleanPhoneDigits, cleanEmailStr);

  if (existing) {
    if (existing.isBlocked) {
      return {
        success: false,
        code: 'BLOCKED',
        error: 'यह खाता व्यवस्थापक (Admin) द्वारा ब्लॉक कर दिया गया है। एक्सेस प्रतिबंधित है।'
      };
    }

    if (data.strictCreateOnly) {
      return {
        success: false,
        code: 'ALREADY_REGISTERED',
        error: 'यह मोबाइल नंबर या ईमेल पहले से पंजीकृत है! कृपया सीधे लॉगिन (Login) करें।'
      };
    }

    const hashedPassword = data.password
      ? (data.password.startsWith('pbkdf2$') ? data.password : hashPassword(data.password.trim()))
      : existing.password;

    const updatedUser: MongoUserDocument = {
      ...existing,
      name: cleanName || existing.name,
      email: cleanEmailStr || existing.email,
      phone: cleanPhoneDigits || existing.phone,
      password: hashedPassword,
      course: data.course || existing.course || 'Complete C Programming Masterclass',
      role: isAdmin ? 'admin' : (existing.role || 'student'),
      isAdmin: isAdmin || Boolean(existing.isAdmin),
      lastLoginAt: nowIso,
      updatedAt: nowIso
    };

    if (collection) {
      try {
        await collection.updateOne(
          { $or: [{ userId: existing.userId }, { phone: cleanPhoneDigits }, { email: cleanEmailStr }] },
          { $set: updatedUser },
          { upsert: true }
        );
      } catch (err: any) {
        console.warn('[MONGODB] Update error:', err.message);
      }
    }

    const locals = getLocalUsers();
    const idx = locals.findIndex(
      u => u.phone === cleanPhoneDigits || u.email.toLowerCase() === cleanEmailStr
    );
    if (idx !== -1) {
      locals[idx] = updatedUser;
    } else {
      locals.push(updatedUser);
    }
    saveLocalUsers(locals);

    return { success: true, user: updatedUser, isNewUser: false };
  }

  // 2. Create brand new User with generated User ID
  const newUserId = generateUserId();
  const hashedPassword = data.password
    ? (data.password.startsWith('pbkdf2$') ? data.password : hashPassword(data.password.trim()))
    : '';

  const newUserDoc: MongoUserDocument = {
    userId: newUserId,
    name: cleanName || `Student ${cleanPhoneDigits.slice(-4)}`,
    email: cleanEmailStr,
    phone: cleanPhoneDigits,
    password: hashedPassword,
    course: data.course || 'Complete C Programming Masterclass',
    avatarSeed: cleanName.toLowerCase().replace(/\s+/g, '_') || 'student',
    role: isAdmin ? 'admin' : 'student',
    isAdmin,
    isSubscribed: Boolean(data.isSubscribed),
    subscriptionPlan: data.isSubscribed ? 'Pro Lifetime' : 'Free Trial',
    isBlocked: false,
    enrolledAt: todayStr,
    createdAt: nowIso,
    updatedAt: nowIso,
    lastLoginAt: nowIso,
    progress: {
      completedTopicIds: [],
      quizScores: {},
      bugsSolvedIds: [],
      compilerRunsCount: 0,
      bookmarkedTopicIds: [],
      streakDays: 1,
      lastActiveDate: todayStr
    }
  };

  if (collection) {
    try {
      const insertResult = await collection.insertOne(newUserDoc);
      newUserDoc._id = insertResult.insertedId;
      console.log(`[MONGODB] ✅ Registered new user in database:`, newUserDoc.userId, newUserDoc.email);
    } catch (err: any) {
      console.warn('[MONGODB] Insert error, saving to local fallback:', err.message);
    }
  }

  const locals = getLocalUsers();
  locals.push(newUserDoc);
  saveLocalUsers(locals);

  return { success: true, user: newUserDoc, isNewUser: true };
}

export async function authenticateUserWithPassword(
  identifier: string,
  pass: string
): Promise<{ success: boolean; user?: MongoUserDocument; error?: string }> {
  const cleanId = (identifier || '').trim().toLowerCase();
  const cleanPhoneDigits = cleanId.replace(/\D/g, '').slice(-10);

  const user = await findUserByPhoneOrEmail(cleanPhoneDigits, cleanId);
  if (!user) {
    return { success: false, error: 'यह ईमेल / मोबाइल पंजीकृत नहीं है।' };
  }

  if (user.isBlocked) {
    return {
      success: false,
      error: 'यह खाता व्यवस्थापक (Admin) द्वारा ब्लॉक कर दिया गया है। एक्सेस प्रतिबंधित है।'
    };
  }

  if (user.password) {
    const isValid = verifyPassword(pass, user.password);
    if (!isValid && pass !== user.password) {
      return { success: false, error: 'गलत पासवर्ड दर्ज किया गया है।' };
    }
  }

  return { success: true, user };
}

export async function resetUserPassword(
  phone: string,
  newPassword: string
): Promise<{ success: boolean; user?: MongoUserDocument; error?: string }> {
  const cleanPhoneDigits = (phone || '').replace(/\D/g, '').slice(-10);
  if (cleanPhoneDigits.length !== 10) {
    return { success: false, error: 'कृपया मान्य 10-अंकों का मोबाइल नंबर दर्ज करें।' };
  }

  const user = await findUserByPhoneOrEmail(cleanPhoneDigits);
  if (!user) {
    return { success: false, error: 'यह मोबाइल नंबर पंजीकृत नहीं है।' };
  }

  if (user.isBlocked) {
    return {
      success: false,
      error: 'यह खाता व्यवस्थापक (Admin) द्वारा ब्लॉक कर दिया गया है। एक्सेस प्रतिबंधित है।'
    };
  }

  const hashedPassword = hashPassword(newPassword.trim());
  const nowIso = new Date().toISOString();
  const collection = await getUsersCollection();

  if (collection) {
    try {
      await collection.updateOne(
        { $or: [{ userId: user.userId }, { phone: cleanPhoneDigits }] },
        { $set: { password: hashedPassword, updatedAt: nowIso } }
      );
    } catch (err: any) {
      console.warn('[MONGODB] Reset password error:', err.message);
    }
  }

  const locals = getLocalUsers();
  const idx = locals.findIndex(u => u.phone === cleanPhoneDigits || u.userId === user.userId);
  if (idx !== -1) {
    locals[idx].password = hashedPassword;
    locals[idx].updatedAt = nowIso;
    saveLocalUsers(locals);
  }

  return { success: true, user: { ...user, password: hashedPassword, updatedAt: nowIso } };
}

export async function getAllDatabaseUsers(): Promise<MongoUserDocument[]> {
  const collection = await getUsersCollection();
  if (collection) {
    try {
      const docs = await collection.find({}).sort({ createdAt: -1 }).toArray();
      if (docs && docs.length > 0) return docs;
    } catch (err) {
      console.warn('[MONGODB] Fetch all error:', err);
    }
  }
  return getLocalUsers();
}

export async function toggleUserBlockStatus(
  userIdOrPhone: string,
  isBlocked: boolean,
  reason?: string
): Promise<{ success: boolean; user?: MongoUserDocument; error?: string }> {
  const collection = await getUsersCollection();
  const cleanId = (userIdOrPhone || '').trim();
  const cleanDigits = cleanId.replace(/\D/g, '').slice(-10);
  const nowIso = new Date().toISOString();

  if (collection) {
    try {
      const filter: any = {
        $or: [
          { userId: cleanId },
          { id: cleanId },
          ...(cleanDigits ? [{ phone: cleanDigits }] : [])
        ]
      };
      await collection.updateOne(filter, {
        $set: {
          isBlocked,
          blockedAt: isBlocked ? nowIso : undefined,
          blockedReason: isBlocked ? (reason || 'Blocked by Admin') : undefined,
          updatedAt: nowIso
        }
      });
    } catch (err: any) {
      console.warn('[MONGODB] toggleUserBlockStatus error:', err.message);
    }
  }

  const locals = getLocalUsers();
  const idx = locals.findIndex(
    u => u.userId === cleanId || (cleanDigits && u.phone === cleanDigits)
  );
  if (idx !== -1) {
    locals[idx].isBlocked = isBlocked;
    locals[idx].blockedAt = isBlocked ? nowIso : undefined;
    locals[idx].blockedReason = isBlocked ? (reason || 'Blocked by Admin') : undefined;
    locals[idx].updatedAt = nowIso;
    saveLocalUsers(locals);
    return { success: true, user: locals[idx] };
  }

  return { success: true };
}

export async function deleteMongoUser(userIdOrPhone: string): Promise<{ success: boolean }> {
  const collection = await getUsersCollection();
  const cleanId = (userIdOrPhone || '').trim();
  const cleanDigits = cleanId.replace(/\D/g, '').slice(-10);

  if (collection) {
    try {
      const filter: any = {
        $or: [
          { userId: cleanId },
          { id: cleanId },
          ...(cleanDigits ? [{ phone: cleanDigits }] : [])
        ]
      };
      await collection.deleteOne(filter);
    } catch (err: any) {
      console.warn('[MONGODB] deleteMongoUser error:', err.message);
    }
  }

  const locals = getLocalUsers();
  const filtered = locals.filter(
    u => u.userId !== cleanId && (!cleanDigits || u.phone !== cleanDigits)
  );
  saveLocalUsers(filtered);
  return { success: true };
}

export async function updateUserSubscriptionInDb(
  userIdOrPhone: string,
  isSubscribed: boolean
): Promise<{ success: boolean }> {
  const collection = await getUsersCollection();
  const cleanId = (userIdOrPhone || '').trim();
  const cleanDigits = cleanId.replace(/\D/g, '').slice(-10);
  const nowIso = new Date().toISOString();

  if (collection) {
    try {
      const filter: any = {
        $or: [
          { userId: cleanId },
          { id: cleanId },
          ...(cleanDigits ? [{ phone: cleanDigits }] : [])
        ]
      };
      await collection.updateOne(filter, {
        $set: {
          isSubscribed,
          subscriptionPlan: isSubscribed ? 'Pro Lifetime' : 'Free Trial',
          updatedAt: nowIso
        }
      });
    } catch (err: any) {
      console.warn('[MONGODB] updateUserSubscriptionInDb error:', err.message);
    }
  }

  const locals = getLocalUsers();
  const idx = locals.findIndex(
    u => u.userId === cleanId || (cleanDigits && u.phone === cleanDigits)
  );
  if (idx !== -1) {
    locals[idx].isSubscribed = isSubscribed;
    locals[idx].subscriptionPlan = isSubscribed ? 'Pro Lifetime' : 'Free Trial';
    locals[idx].updatedAt = nowIso;
    saveLocalUsers(locals);
  }

  return { success: true };
}

export async function getUserDetails(userId: string): Promise<MongoUserDocument | null> {
  const collection = await getUsersCollection();
  const cleanId = (userId || '').trim();
  const cleanDigits = cleanId.replace(/\D/g, '').slice(-10);

  if (collection) {
    try {
      const doc = await collection.findOne({
        $or: [
          { userId: cleanId },
          { id: cleanId },
          ...(cleanDigits ? [{ phone: cleanDigits }] : [])
        ]
      });
      if (doc) return doc;
    } catch (err) {
      console.warn('[MONGODB] getUserDetails error:', err);
    }
  }

  const locals = getLocalUsers();
  return locals.find(u => u.userId === cleanId || (cleanDigits && u.phone === cleanDigits)) || null;
}

export async function syncAllUsersToMongo(): Promise<{ syncedCount: number; totalUsers: number }> {
  const collection = await getUsersCollection();
  const locals = getLocalUsers();

  if (!collection) {
    return { syncedCount: 0, totalUsers: locals.length };
  }

  let synced = 0;
  for (const user of locals) {
    try {
      await collection.updateOne(
        { $or: [{ userId: user.userId }, { phone: user.phone }, { email: user.email }] },
        { $set: user },
        { upsert: true }
      );
      synced++;
    } catch (err) {
      console.warn('[MONGODB] Sync user error:', err);
    }
  }

  const allInMongo = await collection.countDocuments();
  return { syncedCount: synced, totalUsers: allInMongo };
}

export async function getDatabaseStatus(): Promise<{
  connected: boolean;
  provider: 'mongodb' | 'local_fallback';
  totalUsers: number;
  activeUsers: number;
  blockedUsers: number;
  dbName: string;
  uriMasked: string;
  pingMs?: number;
  error?: string;
}> {
  const { isConnected, provider, pingMs, error } = await connectToDatabase();
  const all = await getAllDatabaseUsers();
  const effectiveUri = getEffectiveMongoUri();
  const dbName = getEffectiveDbName();

  const blockedCount = all.filter(u => u.isBlocked).length;
  const activeCount = all.filter(u => !u.isBlocked).length;

  return {
    connected: isConnected,
    provider,
    totalUsers: all.length,
    activeUsers: activeCount,
    blockedUsers: blockedCount,
    dbName,
    uriMasked: maskMongoUri(effectiveUri),
    pingMs,
    error
  };
}

export async function handleGoogleAuthUser(profile: {
  email: string;
  name?: string;
  picture?: string;
  googleId?: string;
}): Promise<{ success: boolean; user?: MongoUserDocument; isNewUser?: boolean; error?: string }> {
  const cleanEmail = (profile.email || '').trim().toLowerCase();
  if (!cleanEmail) {
    return { success: false, error: 'Google Email is missing' };
  }

  const existing = await findUserByPhoneOrEmail('', cleanEmail);
  if (existing) {
    if (existing.isBlocked) {
      return { success: false, error: 'सुरक्षा प्रतिबंध: यह खाता व्यवस्थापक द्वारा ब्लॉक है।' };
    }
    return { success: true, user: existing, isNewUser: false };
  }

  const userId = `CGURU-G${Date.now().toString().slice(-4)}${Math.floor(1000 + Math.random() * 9000)}`;
  const nowIso = new Date().toISOString();
  const cleanName = (profile.name || cleanEmail.split('@')[0]).trim();
  // Admin requires dual verification (both 9680820316 phone and kuldeep0203singh@gmail.com email)
  const isAdmin = false;

  const newUserDoc: MongoUserDocument = {
    userId,
    name: cleanName,
    email: cleanEmail,
    phone: '',
    role: 'student',
    isAdmin: false,
    isSubscribed: false,
    subscriptionPlan: 'Free Trial',
    course: 'Complete C Programming Masterclass',
    avatarSeed: profile.picture || cleanName.toLowerCase().replace(/\s+/g, '_'),
    createdAt: nowIso,
    updatedAt: nowIso,
    enrolledAt: nowIso,
    lastLoginAt: nowIso,
    isBlocked: false,
    progress: {
      completedTopicIds: [],
      quizScores: {},
      bugsSolvedIds: [],
      compilerRunsCount: 0,
      bookmarkedTopicIds: [],
      streakDays: 1,
      lastActiveDate: nowIso.split('T')[0]
    }
  };

  const collection = await getUsersCollection();
  if (collection) {
    try {
      const res = await collection.insertOne(newUserDoc);
      newUserDoc._id = res.insertedId;
    } catch (err: any) {
      console.warn('[MONGODB] Error inserting google user:', err);
    }
  }

  const locals = getLocalUsers();
  locals.push(newUserDoc);
  saveLocalUsers(locals);

  return { success: true, user: newUserDoc, isNewUser: true };
}

export async function saveUserProgressInDb(userId: string, progress: any): Promise<boolean> {
  const collection = await getUsersCollection();
  const nowIso = new Date().toISOString();
  if (collection) {
    try {
      await collection.updateOne(
        { userId },
        { $set: { progress, updatedAt: nowIso } }
      );
    } catch (e) {
      console.warn('[MONGODB] Update progress error:', e);
    }
  }

  const locals = getLocalUsers();
  const idx = locals.findIndex(u => u.userId === userId || u.phone === userId || u.email === userId);
  if (idx !== -1) {
    locals[idx].progress = progress;
    locals[idx].updatedAt = nowIso;
    saveLocalUsers(locals);
  }
  return true;
}

export async function getUserProgressFromDb(userId: string): Promise<any | null> {
  const collection = await getUsersCollection();
  if (collection) {
    try {
      const user = await collection.findOne({ userId });
      if (user && user.progress) return user.progress;
    } catch {}
  }
  const locals = getLocalUsers();
  const found = locals.find(u => u.userId === userId || u.phone === userId || u.email === userId);
  return found?.progress || null;
}

export async function getLeaderboardFromDb(limit: number = 25): Promise<any[]> {
  const collection = await getUsersCollection();
  let users: MongoUserDocument[] = [];
  if (collection) {
    try {
      users = await collection.find({ isBlocked: { $ne: true } }).toArray();
    } catch {}
  }
  if (!users || users.length === 0) {
    users = getLocalUsers().filter(u => !u.isBlocked);
  }

  return users
    .map(u => ({
      userId: u.userId,
      name: u.name,
      avatarSeed: u.avatarSeed || 'student',
      completedCount: u.progress?.completedTopicIds?.length || 0,
      streakDays: u.progress?.streakDays || 1,
      compilerRunsCount: u.progress?.compilerRunsCount || 0
    }))
    .sort((a, b) => b.completedCount - a.completedCount)
    .slice(0, limit);
}

export async function saveCertificateInDb(certData: any): Promise<boolean> {
  const collection = await getCertificatesCollection();
  if (collection) {
    try {
      await collection.insertOne(certData);
      return true;
    } catch (e) {
      console.warn('[MONGODB] Certificate save error:', e);
    }
  }
  return true;
}

export async function getCertificateFromDb(certId: string): Promise<any | null> {
  const collection = await getCertificatesCollection();
  if (collection) {
    try {
      return await collection.findOne({ certificateId: certId });
    } catch {}
  }
  return null;
}

export async function savePaymentInDb(paymentData: any): Promise<boolean> {
  const collection = await getPaymentsCollection();
  if (collection) {
    try {
      await collection.insertOne(paymentData);
      return true;
    } catch (e) {
      console.warn('[MONGODB] Payment save error:', e);
    }
  }
  return true;
}

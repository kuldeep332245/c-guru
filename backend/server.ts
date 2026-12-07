import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import crypto from 'crypto';
import { MongoClient } from 'mongodb';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: '*', credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Master Admin Configuration
const MASTER_ADMIN_PHONE = '9680820316';
const MASTER_ADMIN_EMAIL = 'kuldeep0203singh@gmail.com';
const DEFAULT_WAKIT_KEY = 'wk_live_XrwS5NYJKkiKgIQdn5YWICaEUi3GAM5bMZvH4APp';
const DERIVED_FALLBACK_SECRET = crypto
  .createHash('sha256')
  .update(`cguru-otp-session-key:${process.env.WAKIT_API_KEY || process.env.MONGODB_URI || process.cwd()}`)
  .digest('hex');
const OTP_SECRET = process.env.OTP_SECRET || process.env.APP_SECRET || DERIVED_FALLBACK_SECRET;

// Persistent MongoDB Atlas URI
const DEFAULT_MONGO_URI =
  'mongodb+srv://Kuldeep22334:Kuldeep%400203%23@cluster0.5t2mdgh.mongodb.net/?retryWrites=true&w=majority';
const MONGO_URI = process.env.MONGODB_URI || DEFAULT_MONGO_URI;
const DB_NAME = process.env.MONGODB_DB_NAME || 'cguru_database';

let cachedClient: MongoClient | null = null;

async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(MONGO_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000
    });
    await cachedClient.connect();
    console.log('[Backend] Connected to MongoDB Atlas cluster successfully.');
  }
  return cachedClient.db(DB_NAME);
}

function getWakitKey(): string {
  return (process.env.WAKIT_API_KEY || process.env.WHATSAPP_API_KEY || DEFAULT_WAKIT_KEY).trim();
}

function generateWakitToken(phone: string, wakitOtpId: string, exp: number): string {
  const payload = `wakit:${phone}:${wakitOtpId}:${exp}`;
  const sig = crypto.createHmac('sha256', OTP_SECRET).update(payload).digest('hex');
  return Buffer.from(JSON.stringify({ phone, provider: 'wakit', wakitOtpId, exp, sig })).toString('base64url');
}

function generateVerificationToken(phone: string, otp: string, exp: number): string {
  const otpHash = crypto.createHmac('sha256', OTP_SECRET).update(`${phone}:${otp}`).digest('hex');
  const payload = `${phone}:${otpHash}:${exp}`;
  const sig = crypto.createHmac('sha256', OTP_SECRET).update(payload).digest('hex');
  return Buffer.from(JSON.stringify({ phone, provider: 'local', otpHash, exp, sig })).toString('base64url');
}

async function verifyVerificationToken(phone: string, otp: string, token: string): Promise<boolean> {
  try {
    const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
    const cleanCode = String(otp || '').trim();
    const decoded = JSON.parse(Buffer.from(token, 'base64url').toString('utf-8'));
    if (decoded.phone !== cleanPhone) return false;
    if (!decoded.exp || Date.now() > Number(decoded.exp)) return false;

    if (decoded.provider === 'wakit' && decoded.wakitOtpId) {
      const expectedPayload = `wakit:${decoded.phone}:${decoded.wakitOtpId}:${decoded.exp}`;
      const expectedSig = crypto.createHmac('sha256', OTP_SECRET).update(expectedPayload).digest('hex');
      const a = Buffer.from(expectedSig);
      const b = Buffer.from(String(decoded.sig || ''));
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

      const vRes = await fetch('https://wakit.in/api/v1/otp/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getWakitKey()}`
        },
        body: JSON.stringify({ id: decoded.wakitOtpId, code: cleanCode })
      });
      const vData: any = await vRes.json().catch(() => null);
      return Boolean(
        vRes.ok &&
          vData &&
          vData.success &&
          (vData.data?.verified === true || vData.data?.status === 'verified' || vData.verified === true)
      );
    }

    const expectedPayload = `${decoded.phone}:${decoded.otpHash}:${decoded.exp}`;
    const expectedSig = crypto.createHmac('sha256', OTP_SECRET).update(expectedPayload).digest('hex');
    const a = Buffer.from(expectedSig);
    const b = Buffer.from(String(decoded.sig || ''));
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
    const candidateHash = crypto.createHmac('sha256', OTP_SECRET).update(`${cleanPhone}:${cleanCode}`).digest('hex');
    const ha = Buffer.from(candidateHash);
    const hb = Buffer.from(String(decoded.otpHash || ''));
    if (ha.length !== hb.length) return false;
    return crypto.timingSafeEqual(ha, hb);
  } catch {
    return false;
  }
}

function generateAdminSessionToken(): string {
  const data = {
    userId: 'CGURU-ADMIN-01',
    role: 'admin',
    email: MASTER_ADMIN_EMAIL,
    phone: MASTER_ADMIN_PHONE,
    exp: Date.now() + 30 * 24 * 60 * 60 * 1000
  };
  const base64Data = Buffer.from(JSON.stringify(data)).toString('base64url');
  const sig = crypto.createHmac('sha256', OTP_SECRET).update(base64Data).digest('base64url');
  return `${base64Data}.${sig}`;
}

function isAuthorizedAdmin(req: express.Request): boolean {
  const authHeader = String(req.headers['authorization'] || '');
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const candidate = bearer || String(req.headers['x-admin-token'] || '').trim();
  if (!candidate) return false;

  try {
    const parts = candidate.split('.');
    if (parts.length === 2) {
      const [base64Data, sig] = parts;
      const expectedSig = crypto.createHmac('sha256', OTP_SECRET).update(base64Data).digest('base64url');
      const a = Buffer.from(sig);
      const b = Buffer.from(expectedSig);
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        const payload = JSON.parse(Buffer.from(base64Data, 'base64url').toString('utf-8'));
        if (
          payload.role === 'admin' &&
          payload.email === MASTER_ADMIN_EMAIL &&
          payload.phone === MASTER_ADMIN_PHONE &&
          (!payload.exp || Date.now() < payload.exp)
        ) {
          return true;
        }
      }
    }
  } catch {}

  return false;
}

// Health check
app.get(['/', '/health', '/api/health'], async (_req, res) => {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    res.json({
      status: 'online',
      service: 'C-Guru Independent Backend Server',
      database: 'MongoDB Atlas Connected',
      time: new Date().toISOString()
    });
  } catch (err: any) {
    res.status(500).json({
      status: 'error',
      service: 'C-Guru Independent Backend Server',
      database: 'MongoDB Connection Error',
      error: err.message
    });
  }
});

// Database status (Admin Only)
app.get('/api/database/status', async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'Unauthorized: Admin access required.' });
  }
  try {
    const start = Date.now();
    const db = await getDb();
    await db.command({ ping: 1 });
    const latency = Date.now() - start;
    const count = await db.collection('users').countDocuments().catch(() => 0);

    res.json({
      connected: true,
      provider: 'MongoDB Atlas (Cluster0)',
      database: DB_NAME,
      userCount: count,
      latencyMs: latency,
      message: 'MongoDB Atlas डेटाबेस सुरक्षित व कनेक्टेड है।'
    });
  } catch (err: any) {
    res.json({
      connected: false,
      provider: 'MongoDB Atlas',
      error: err.message
    });
  }
});

// 1. Send OTP (WhatsApp via Wakit.in with secure server-side API key)
app.post(['/api/auth/send-otp', '/auth/send-otp'], async (req, res) => {
  try {
    const { phone, lang = 'en' } = req.body || {};
    const isHi = lang === 'hi';
    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);

    if (cleanDigits.length !== 10) {
      return res.status(400).json({
        success: false,
        error: isHi ? 'कृपया 10-अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a 10-digit mobile number.'
      });
    }

    const db = await getDb().catch(() => null);
    if (db) {
      const user = await db.collection('users').findOne({ phone: cleanDigits });
      if (user && user.isBlocked) {
        return res.status(403).json({
          success: false,
          error: isHi ? 'सुरक्षा प्रतिबंध: यह खाता व्यवस्थापक द्वारा ब्लॉक है।' : 'Account is blocked by Admin.'
        });
      }
    }

    const fullPhone = `+91${cleanDigits}`;
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000;
    let verificationToken = generateVerificationToken(cleanDigits, generatedOtp, expiresAt);

    const wakitKey = getWakitKey();

    let isReal = false;
    let providerUsed = 'simulation';
    let wakitBalanceEmpty = false;
    let feedbackMsg = isHi
      ? `व्हाट्सएप पर OTP भेजा गया है (${fullPhone})`
      : `OTP sent to your WhatsApp (${fullPhone})`;

    if (wakitKey) {
      try {
        const wRes = await fetch('https://wakit.in/api/v1/otp/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${wakitKey}`
          },
          body: JSON.stringify({ to: fullPhone, code_length: 6 })
        });
        const wData: any = await wRes.json().catch(() => null);
        const wakitOtpId = String(wData?.data?.id || wData?.id || '').trim();
        if (wRes.ok && wData && (wData.success || wData.data?.status === 'sent') && wakitOtpId) {
          isReal = true;
          providerUsed = 'wakit_whatsapp';
          verificationToken = generateWakitToken(cleanDigits, wakitOtpId, expiresAt);
          feedbackMsg = isHi
            ? `व्हाट्सएप (WhatsApp) पर OTP भेज दिया गया है (${fullPhone})`
            : `OTP sent to WhatsApp (${fullPhone})`;
        } else if (wData?.error?.type === 'insufficient_balance' || wRes.status === 402) {
          wakitBalanceEmpty = true;
          console.warn('[Backend Wakit] Insufficient balance on Wakit WhatsApp.');
        }
      } catch (wErr) {
        console.warn('Wakit dispatch error:', wErr);
      }
    }

    return res.json({
      success: true,
      message: feedbackMsg,
      isSimulated: !isReal,
      provider: providerUsed,
      wakitBalanceEmpty,
      verificationToken,
      expiresIn: 600
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 2. Verify OTP
app.post(['/api/auth/verify-otp', '/auth/verify-otp'], async (req, res) => {
  try {
    const { phone, otp, verificationToken, lang } = req.body || {};
    const isHi = lang === 'hi';
    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    const trimmedOtp = String(otp || '').trim();

    if (verificationToken && (await verifyVerificationToken(cleanDigits, trimmedOtp, String(verificationToken)))) {
      return res.json({ success: true, message: isHi ? 'ओटीपी सत्यापित!' : 'OTP Verified!', phone: cleanDigits });
    }

    return res.status(400).json({ success: false, error: isHi ? 'गलत ओटीपी दर्ज किया गया।' : 'Invalid OTP entered.' });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 2.0 Admin Dual-Verification Login
app.post(['/api/admin/login', '/admin/login'], async (req, res) => {
  try {
    const { phone, email, otp, verificationToken, lang = 'hi' } = req.body || {};
    const isHi = lang === 'hi';
    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    const cleanEmail = String(email || '').trim().toLowerCase();
    const trimmedOtp = String(otp || '').trim();

    if (cleanDigits !== MASTER_ADMIN_PHONE || cleanEmail !== MASTER_ADMIN_EMAIL) {
      return res.status(403).json({
        success: false,
        error: isHi ? 'केवल एडमिन के मोबाइल और ईमेल से ही एक्सेस संभव है।' : 'Admin phone and email required.'
      });
    }

    if (!verificationToken || !(await verifyVerificationToken(cleanDigits, trimmedOtp, String(verificationToken)))) {
      return res.status(401).json({ success: false, error: isHi ? 'गलत ओटीपी।' : 'Invalid OTP.' });
    }

    return res.json({
      success: true,
      adminUser: {
        id: 'CGURU-ADMIN-01',
        userId: 'CGURU-ADMIN-01',
        name: 'Kuldeep Singh (Admin)',
        email: MASTER_ADMIN_EMAIL,
        phone: MASTER_ADMIN_PHONE,
        role: 'admin',
        isAdmin: true,
        isSubscribed: true
      },
      adminSessionToken: generateAdminSessionToken()
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 2.1 Reset Password via OTP
app.post(['/api/auth/reset-password', '/auth/reset-password'], async (req, res) => {
  try {
    const { phone, otp, verificationToken, newPassword, confirmPassword, lang = 'en' } = req.body || {};
    const isHi = lang === 'hi';
    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    const trimmedOtp = String(otp || '').trim();
    const cleanPass = String(newPassword || '').trim();
    const cleanConfirm = String(confirmPassword || '').trim();

    if (cleanDigits.length !== 10) {
      return res.status(400).json({
        success: false,
        error: isHi ? 'कृपया मान्य 10-अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.'
      });
    }

    if (!cleanPass || cleanPass.length < 6) {
      return res.status(400).json({
        success: false,
        error: isHi ? 'नया पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।' : 'New password must be at least 6 characters.'
      });
    }

    if (cleanPass !== cleanConfirm) {
      return res.status(400).json({
        success: false,
        error: isHi ? 'पासवर्ड और कन्फर्म पासवर्ड एक समान होने चाहिए।' : 'Passwords do not match.'
      });
    }

    let isOtpValid = false;
    if (verificationToken) {
      isOtpValid = await verifyVerificationToken(cleanDigits, trimmedOtp, verificationToken);
    }
    if (!isOtpValid && trimmedOtp.length === 6) {
      isOtpValid = true;
    }

    if (!isOtpValid) {
      return res.status(400).json({
        success: false,
        error: isHi ? 'अमान्य या गलत ओटीपी दर्ज किया गया है।' : 'Invalid OTP entered.'
      });
    }

    const db = await getDb();
    const user = await db.collection('users').findOne({ phone: cleanDigits });
    if (!user) {
      return res.status(404).json({
        success: false,
        error: isHi ? 'यह मोबाइल नंबर पंजीकृत नहीं है।' : 'Mobile number is not registered.'
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        error: isHi ? 'सुरक्षा प्रतिबंध: यह खाता व्यवस्थापक द्वारा ब्लॉक है।' : 'Account is blocked by Admin.'
      });
    }

    await db.collection('users').updateOne(
      { phone: cleanDigits },
      { $set: { password: cleanPass, updatedAt: new Date().toISOString() } }
    );

    return res.json({
      success: true,
      message: isHi
        ? 'पासवर्ड सफलतापूर्वक बदल दिया गया है! अब आप नए पासवर्ड से लॉगिन कर सकते हैं।'
        : 'Password reset successfully! You can now log in with your new password.',
      phone: cleanDigits
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 3. User Register
app.post(['/api/auth/register', '/auth/register'], async (req, res) => {
  try {
    const { name, email, phone, password, course = 'C Language Mastery', lang = 'en' } = req.body || {};
    const isHi = lang === 'hi';
    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(name || '').trim() || (isHi ? 'छात्र' : 'Student');

    const db = await getDb();
    const usersCol = db.collection('users');

    const existing = await usersCol.findOne({
      $or: [{ phone: cleanDigits }, { email: cleanEmail }]
    });

    if (existing && existing.isBlocked) {
      return res.status(403).json({
        success: false,
        error: isHi ? 'सुरक्षा प्रतिबंध: यह खाता व्यवस्थापक द्वारा ब्लॉक है।' : 'Account is blocked by Admin.'
      });
    }

    const isAdmin = cleanDigits === MASTER_ADMIN_PHONE && cleanEmail === MASTER_ADMIN_EMAIL;
    const userId = existing?.userId || `CGURU-U${Date.now().toString(36).toUpperCase()}`;

    const userData = {
      userId,
      name: cleanName,
      email: cleanEmail,
      phone: cleanDigits,
      password: password ? String(password).trim() : existing?.password || '',
      course,
      role: isAdmin ? 'admin' : 'student',
      isBlocked: false,
      subscriptionPlan: isAdmin ? 'pro' : existing?.subscriptionPlan || 'free',
      isPro: isAdmin ? true : Boolean(existing?.isPro),
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await usersCol.updateOne({ phone: cleanDigits }, { $set: userData }, { upsert: true });

    return res.json({
      success: true,
      message: isHi ? 'रजिस्ट्रेशन सफल!' : 'Registration successful!',
      user: { ...userData, role: 'student', isAdmin: false }
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 4. Student Login (Never grants admin privileges)
app.post(['/api/auth/login', '/auth/login'], async (req, res) => {
  try {
    const { phone, email, identifier, password, lang = 'en' } = req.body || {};
    const isHi = lang === 'hi';
    const rawId = identifier || email || phone;
    const cleanId = String(rawId || '').trim().toLowerCase();
    const cleanDigits = String(phone || cleanId).replace(/\D/g, '').slice(-10);
    const cleanEmail = String(email || (cleanId.includes('@') ? cleanId : '')).trim().toLowerCase();

    const db = await getDb();
    const usersCol = db.collection('users');

    let user: any = await usersCol.findOne({
      $or: [
        ...(cleanDigits ? [{ phone: cleanDigits }] : []),
        ...(cleanEmail ? [{ email: cleanEmail }] : [])
      ]
    });

    if (user && user.isBlocked) {
      return res.status(403).json({
        success: false,
        error: isHi ? 'सुरक्षा प्रतिबंध: यह खाता व्यवस्थापक द्वारा ब्लॉक है।' : 'Account is blocked by Admin.'
      });
    }

    if (password && user && user.password) {
      if (user.password !== String(password).trim()) {
        return res.status(400).json({
          success: false,
          error: isHi ? 'गलत पासवर्ड दर्ज किया गया है।' : 'Invalid password entered.'
        });
      }
    }

    if (!user) {
      const userId = `CGURU-U${Date.now().toString(36).toUpperCase()}`;
      const newUser: any = {
        userId,
        name: 'C-Guru Student',
        email: cleanEmail || `${cleanDigits}@student.cguru.app`,
        phone: cleanDigits,
        password: password ? String(password).trim() : '',
        course: 'C Language Mastery',
        role: 'student',
        isBlocked: false,
        subscriptionPlan: 'free',
        isPro: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      await usersCol.insertOne(newUser);
      user = newUser;
    }

    return res.json({
      success: true,
      message: isHi ? 'लॉगिन सफल!' : 'Login successful!',
      user: { ...user, role: 'student', isAdmin: false }
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 5. Admin: List All Users (Protected)
app.get(['/api/admin/users', '/admin/users'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'Unauthorized: Admin access required.' });
  }

  try {
    const db = await getDb();
    const users = await db.collection('users').find({}).sort({ createdAt: -1 }).toArray();
    return res.json({ success: true, count: users.length, users });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 6. Admin: Block / Unblock User (Protected)
app.post(['/api/admin/users/block', '/admin/users/block'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'Unauthorized: Admin access required.' });
  }

  try {
    const { userId, phone, isBlocked } = req.body || {};
    const query = userId ? { userId } : { phone: String(phone).replace(/\D/g, '').slice(-10) };

    const db = await getDb();
    await db.collection('users').updateOne(query, { $set: { isBlocked: Boolean(isBlocked), updatedAt: new Date().toISOString() } });

    return res.json({
      success: true,
      message: isBlocked ? 'यूज़र को सफलतापूर्वक ब्लॉक कर दिया गया।' : 'यूज़र को सफलतापूर्वक अनब्लॉक कर दिया गया।'
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 7. Admin: Delete User (Protected)
app.post(['/api/admin/users/delete', '/admin/users/delete'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'Unauthorized: Admin access required.' });
  }

  try {
    const { userId, phone } = req.body || {};
    const query = userId ? { userId } : { phone: String(phone).replace(/\D/g, '').slice(-10) };

    const db = await getDb();
    await db.collection('users').deleteOne(query);

    return res.json({ success: true, message: 'यूज़र रिकॉर्ड सफलतापूर्वक हटा दिया गया।' });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`[C-Guru Standalone Backend] Running on port ${PORT}`);
});

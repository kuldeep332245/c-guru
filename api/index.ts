// Vercel Serverless Function: Consolidated All-In-One Backend (1 Function for Hobby Plan)
import express from 'express';
import fs from 'fs';
import path from 'path';
import {
  registerOrUpdateMongoUser,
  findUserByPhoneOrEmail,
  authenticateUserWithPassword,
  getAllDatabaseUsers,
  getDatabaseStatus,
  toggleUserBlockStatus,
  deleteMongoUser,
  updateUserSubscriptionInDb,
  getUserDetails,
  syncAllUsersToMongo,
  handleGoogleAuthUser,
  saveUserProgressInDb,
  getUserProgressFromDb,
  getLeaderboardFromDb,
  saveCertificateInDb,
  getCertificateFromDb,
  savePaymentInDb,
  resetUserPassword
} from '../src/db/userService.js';
import { resetAndReconnect } from '../src/db/mongodb.js';
import { validateRealEmail } from '../src/utils/emailValidator.js';
import {
  generateSessionToken,
  verifySessionToken,
  isAuthorizedAdmin,
  sanitizeMongoInput,
  generateOtpVerificationToken,
  generateWakitOtpToken,
  verifySubmittedOtp,
  getWakitApiKey,
  MASTER_ADMIN_PHONE,
  MASTER_ADMIN_EMAIL
} from '../src/utils/serverSecurity.js';

const app = express();

// Path normalizer for Vercel rewrites & serverless invocations
app.use((req, _res, next) => {
  const matchedPath =
    (req.headers['x-matched-path'] as string) ||
    (req.headers['x-vercel-matched-path'] as string) ||
    (req.headers['x-forwarded-uri'] as string) ||
    (typeof req.query?.path === 'string' ? req.query.path : '');

  if (matchedPath && (req.url === '/' || req.url === '/api' || req.url.startsWith('/api?') || req.url === '')) {
    req.url = matchedPath.startsWith('/') ? matchedPath : `/${matchedPath}`;
  }
  next();
});

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// CORS & Security Headers Middleware
app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization, x-admin-token'
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', 'frame-ancestors *');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  if (_req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});

// 0. Health Check
app.get(['/api/health', '/health'], (_req, res) => {
  return res.json({ success: true, status: 'ok', runtime: process.env.VERCEL ? 'vercel' : 'node' });
});

// 0.9 Auth: Lightweight Account Availability Check (No PII returned)
app.post(['/api/auth/check-account', '/auth/check-account'], async (req, res) => {
  try {
    const body = sanitizeMongoInput(req.body || {});
    const cleanDigits = String(body.phone || '').replace(/\D/g, '').slice(-10);
    const cleanEmail = String(body.email || '').trim().toLowerCase();

    if (cleanDigits.length !== 10 && !cleanEmail) {
      return res.json({ success: true, registered: false, isBlocked: false });
    }

    const existing = await findUserByPhoneOrEmail(
      cleanDigits.length === 10 ? cleanDigits : '',
      cleanEmail || undefined
    );

    return res.json({
      success: true,
      registered: Boolean(existing),
      isBlocked: Boolean(existing?.isBlocked)
    });
  } catch {
    return res.json({ success: true, registered: false, isBlocked: false });
  }
});

// 1. Auth: Send OTP
app.post(['/api/auth/send-otp', '/auth/send-otp'], async (req, res) => {
  try {
    const body = sanitizeMongoInput(req.body || {});
    const { phone, mode = 'login', lang = 'en', email } = body;
    const isHi = lang !== 'en';

    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    if (cleanDigits.length !== 10) {
      return res.status(400).json({
        success: false,
        error: isHi ? 'कृपया 10-अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.'
      });
    }

    const cleanEmail = String(email || '').trim().toLowerCase();

    if (mode === 'admin') {
      if (cleanDigits !== MASTER_ADMIN_PHONE || cleanEmail !== MASTER_ADMIN_EMAIL) {
        return res.status(403).json({
          success: false,
          error: isHi
            ? 'अनधिकृत प्रयास: एडमिन पोर्टल के लिए सही एडमिन मोबाइल नंबर और ईमेल दोनों अनिवार्य हैं।'
            : 'Unauthorized: Both verified Admin phone and email are required.'
        });
      }
    } else if (mode === 'register' && email) {
      const emailCheck = validateRealEmail(email, lang);
      if (!emailCheck.isValid) {
        return res.status(400).json({
          success: false,
          error: emailCheck.error || (isHi ? 'कृपया मान्य ईमेल दर्ज करें।' : 'Please enter a valid email.')
        });
      }
    }

    if (mode !== 'admin') {
      const existing = await findUserByPhoneOrEmail(
        cleanDigits,
        mode === 'register' ? cleanEmail || undefined : undefined
      );

      if (existing && existing.isBlocked) {
        return res.status(403).json({
          success: false,
          code: 'BLOCKED',
          error: isHi ? 'सुरक्षा प्रतिबंध: यह खाता व्यवस्थापक द्वारा ब्लॉक है।' : 'Account is blocked by Admin.'
        });
      }

      if (mode === 'register' && existing) {
        return res.status(409).json({
          success: false,
          code: 'ALREADY_REGISTERED',
          error: isHi
            ? 'यह मोबाइल नंबर या ईमेल पहले से पंजीकृत है! कृपया सीधे लॉगिन (Login) करें।'
            : 'This mobile number or email is already registered! Please log in instead.'
        });
      }

      if (mode === 'login' && !existing) {
        return res.status(404).json({
          success: false,
          code: 'NOT_REGISTERED',
          error: isHi
            ? 'यह मोबाइल नंबर रजिस्टर नहीं है! कृपया पहले नया खाता बनाएं।'
            : 'This mobile number is not registered! Please create an account first.'
        });
      }
    }

    const fullPhone = `+91${cleanDigits}`;
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    let verificationToken = generateOtpVerificationToken(cleanDigits, generatedOtp, 10 * 60 * 1000);

    const wakitKey = getWakitApiKey();

    let isRealSms = false;
    let providerUsed = 'simulation';
    let wakitBalanceEmpty = false;
    let feedbackMsg = isHi ? `ओटीपी भेजा गया है (${fullPhone})` : `OTP sent (${fullPhone})`;

    // Wakit.in WhatsApp OTP Dispatch (Wakit generates & sends its own 6-digit OTP and returns data.id)
    if (wakitKey) {
      try {
        const wRes = await fetch('https://wakit.in/api/v1/otp/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${wakitKey}`
          },
          body: JSON.stringify({ to: fullPhone, code_length: 6 }),
          signal: AbortSignal.timeout(9000)
        });
        const wData: any = await wRes.json().catch(() => null);
        const wakitOtpId = String(wData?.data?.id || wData?.id || '').trim();

        if (wRes.ok && wData && (wData.success || wData.data?.status === 'sent') && wakitOtpId) {
          isRealSms = true;
          providerUsed = 'wakit_whatsapp';
          verificationToken = generateWakitOtpToken(cleanDigits, wakitOtpId, 10 * 60 * 1000);
          feedbackMsg = isHi
            ? `व्हाट्सएप (WhatsApp) पर OTP भेज दिया गया है (${fullPhone})`
            : `OTP sent to your WhatsApp (${fullPhone})`;
        } else if (wData?.error?.type === 'insufficient_balance' || wRes.status === 402) {
          wakitBalanceEmpty = true;
          console.warn('[WhatsApp Wakit] Insufficient wallet balance on Wakit.in.');
        } else {
          console.warn('[WhatsApp Wakit] Unexpected response:', wRes.status, wData);
        }
      } catch (wErr) {
        console.warn('[WhatsApp Wakit] Dispatch error:', wErr);
      }
    }

    if (!isRealSms) {
      console.log(`[OTP-SERVER-LOG] Mobile: ${fullPhone} | OTP dispatched via simulation mode.`);
    }

    return res.json({
      success: true,
      message: feedbackMsg,
      isSimulated: !isRealSms,
      provider: providerUsed,
      wakitBalanceEmpty,
      expiresIn: 600,
      mode,
      verificationToken
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 2. Auth: Verify OTP
app.post(['/api/auth/verify-otp', '/auth/verify-otp'], async (req, res) => {
  try {
    const body = sanitizeMongoInput(req.body || {});
    const { phone, otp, verificationToken, lang = 'en' } = body;
    const isHi = lang !== 'en';
    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    const trimmedOtp = String(otp || '').trim();

    const check = verificationToken
      ? await verifySubmittedOtp(cleanDigits, trimmedOtp, String(verificationToken), getWakitApiKey())
      : { valid: false, reason: 'missing_token' };

    if (check.valid) {
      return res.json({ success: true, message: isHi ? 'ओटीपी सत्यापित!' : 'OTP Verified!', phone: cleanDigits });
    }

    const isExpired = check.reason === 'expired';
    return res.status(400).json({
      success: false,
      error: isExpired
        ? isHi
          ? 'OTP की समय-सीमा समाप्त हो गई है। कृपया नया OTP भेजें।'
          : 'OTP has expired. Please request a new OTP.'
        : isHi
        ? 'गलत या अमान्य ओटीपी दर्ज किया गया है।'
        : 'Invalid OTP entered.'
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 2.1 Auth: Reset Password via OTP
app.post(['/api/auth/reset-password', '/auth/reset-password'], async (req, res) => {
  try {
    const body = sanitizeMongoInput(req.body || {});
    const { phone, otp, verificationToken, newPassword, confirmPassword, lang = 'en' } = body;
    const isHi = lang !== 'en';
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

    const otpCheck = verificationToken
      ? await verifySubmittedOtp(cleanDigits, trimmedOtp, String(verificationToken), getWakitApiKey())
      : { valid: false };
    const isOtpValid = otpCheck.valid;

    if (!isOtpValid) {
      return res.status(400).json({
        success: false,
        error: isHi ? 'अमान्य या गलत ओटीपी दर्ज किया गया है।' : 'Invalid or incorrect OTP entered.'
      });
    }

    const resetResult = await resetUserPassword(cleanDigits, cleanPass);
    if (!resetResult.success || !resetResult.user) {
      return res.status(400).json({
        success: false,
        error: resetResult.error || (isHi ? 'पासवर्ड बदलने में त्रुटि हुई।' : 'Error resetting password.')
      });
    }

    return res.json({
      success: true,
      message: isHi
        ? 'पासवर्ड सफलतापूर्वक बदल दिया गया है! अब आप अपने नए पासवर्ड से लॉगिन कर सकते हैं।'
        : 'Password has been reset successfully! You can now log in with your new password.',
      phone: cleanDigits
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 3. Auth: Student Login (Never grants admin privileges)
app.post(['/api/auth/login', '/auth/login'], async (req, res) => {
  try {
    const body = sanitizeMongoInput(req.body || {});
    const rawId = body.identifier || body.email || body.phone;
    const cleanId = String(rawId || '').trim().toLowerCase();
    const cleanPhoneDigits = String(body.phone || cleanId).replace(/\D/g, '').slice(-10);
    const password = body.password;

    if (password) {
      const authResult = await authenticateUserWithPassword(cleanId, password);
      if (!authResult.success || !authResult.user) {
        return res.status(400).json({ success: false, error: authResult.error || 'अमान्य क्रेडेंशियल्स।' });
      }
      const user = authResult.user;
      const sessionToken = generateSessionToken({
        userId: user.userId,
        role: 'student',
        email: user.email,
        phone: user.phone,
        name: user.name
      });
      return res.json({
        success: true,
        user: {
          id: user.userId,
          userId: user.userId,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: 'student',
          isAdmin: false,
          isSubscribed: user.isSubscribed,
          course: user.course,
          createdAt: user.createdAt,
          progress: user.progress
        },
        sessionToken
      });
    }

    const user = await findUserByPhoneOrEmail(cleanPhoneDigits, cleanId);
    if (!user) {
      return res.status(404).json({
        success: false,
        code: 'NOT_REGISTERED',
        error: 'यह मोबाइल नंबर रजिस्टर नहीं है! कृपया पहले नया खाता बनाएं।'
      });
    }
    if (user.isBlocked) {
      return res.status(403).json({ success: false, error: 'सुरक्षा प्रतिबंध: यह खाता ब्लॉक है।' });
    }

    const sessionToken = generateSessionToken({
      userId: user.userId,
      role: 'student',
      email: user.email,
      phone: user.phone,
      name: user.name
    });

    return res.json({
      success: true,
      user: {
        id: user.userId,
        userId: user.userId,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: 'student',
        isAdmin: false,
        isSubscribed: user.isSubscribed,
        course: user.course,
        createdAt: user.createdAt,
        progress: user.progress
      },
      sessionToken
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 4. Auth: Register
app.post(['/api/auth/register', '/auth/register'], async (req, res) => {
  try {
    const body = sanitizeMongoInput(req.body || {});
    const { name, email, phone, password, course } = body;

    const emailCheck = validateRealEmail(email, 'hi');
    if (!emailCheck.isValid) {
      return res.status(400).json({ success: false, error: emailCheck.error || 'कृपया मान्य ईमेल दर्ज करें।' });
    }

    const cleanPhoneDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    if (cleanPhoneDigits.length !== 10) {
      return res.status(400).json({ success: false, error: 'कृपया 10-अंकों का मोबाइल नंबर दर्ज करें।' });
    }

    const result = await registerOrUpdateMongoUser({
      name: (name || '').trim(),
      email: emailCheck.cleanedEmail || email.trim(),
      phone: cleanPhoneDigits,
      password: (password || '').trim(),
      course: course || 'Complete C Programming Masterclass',
      strictCreateOnly: true
    });

    if (!result.success || !result.user) {
      return res.status(result.code === 'ALREADY_REGISTERED' ? 409 : 400).json({
        success: false,
        code: result.code,
        error: result.error || 'रजिस्ट्रेशन विफल रहा।'
      });
    }

    const sessionToken = generateSessionToken({
      userId: result.user.userId,
      role: result.user.role,
      email: result.user.email,
      name: result.user.name
    });

    return res.json({
      success: true,
      message: 'MongoDB डेटाबेस में सुरक्षित किया गया!',
      user: result.user,
      sessionToken
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 5. Auth: Google Sign-In
app.post(['/api/auth/google', '/auth/google'], async (req, res) => {
  try {
    const body = sanitizeMongoInput(req.body || {});
    const { email, name, picture, googleId } = body;
    if (!email) return res.status(400).json({ success: false, error: 'Email is required' });

    const result = await handleGoogleAuthUser({ email, name, picture, googleId });
    if (!result.success || !result.user) {
      return res.status(400).json({ success: false, error: result.error || 'Google login failed' });
    }

    const sessionToken = generateSessionToken({
      userId: result.user.userId,
      role: result.user.role,
      email: result.user.email,
      name: result.user.name
    });

    return res.json({ success: true, user: result.user, sessionToken });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 6. Auth: Session Me
app.get(['/api/auth/me', '/auth/me'], async (req, res) => {
  try {
    const authHeader = req.headers['authorization'] || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) return res.status(401).json({ success: false, error: 'Token missing' });
    const payload = verifySessionToken(token);
    if (!payload) return res.status(401).json({ success: false, error: 'Invalid or expired token' });
    const user = await getUserDetails(payload.userId);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    if (user.isBlocked) return res.status(403).json({ success: false, error: 'Account blocked' });
    return res.json({ success: true, user });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 7. Database Status (Strict Admin Only)
app.get(['/api/database/status', '/database/status'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध: केवल एडमिन।' });
  }
  try {
    const status = await getDatabaseStatus();
    return res.json({ success: true, database: status });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 8. Database Connect (1-Click, Strict Admin Only)
app.post(['/api/database/connect', '/database/connect'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध: केवल एडमिन।' });
  }
  try {
    const body = sanitizeMongoInput(req.body || {});
    const { uri, dbName = 'cguru_database' } = body;
    if (!uri) return res.status(400).json({ success: false, error: 'URI is required' });

    const result = await resetAndReconnect(String(uri).trim(), String(dbName).trim());
    const syncCount = await syncAllUsersToMongo();

    return res.json({
      success: true,
      message: `🎉 MongoDB डेटाबेस सफलतापूर्वक कनेक्ट हुआ! (${syncCount.syncedCount} छात्र सिंक हुए)`,
      pingMs: result.pingMs,
      dbName: result.dbName,
      syncedUsers: syncCount.syncedCount
    });
  } catch (err: any) {
    return res.status(400).json({ success: false, error: err.message });
  }
});

// 9. Admin Dual-Verification Login (Dedicated Private Admin Portal Only)
app.post(['/api/admin/login', '/admin/login'], async (req, res) => {
  try {
    const body = sanitizeMongoInput(req.body || {});
    const { phone, email, otp, verificationToken, lang = 'hi' } = body;
    const isHi = lang !== 'en';

    const cleanPhoneDigits = String(phone || '').replace(/\D/g, '').slice(-10);
    const cleanEmail = String(email || '').trim().toLowerCase();
    const trimmedOtp = String(otp || '').trim();

    if (cleanPhoneDigits !== MASTER_ADMIN_PHONE || cleanEmail !== MASTER_ADMIN_EMAIL) {
      return res.status(403).json({
        success: false,
        error: isHi
          ? 'एक्सेस अस्वीकृत: सही एडमिन मोबाइल नंबर (9680820316) और ईमेल दोनों का मिलान अनिवार्य है।'
          : 'Access denied: Both Admin phone and email must match.'
      });
    }

    const adminOtpCheck = verificationToken
      ? await verifySubmittedOtp(cleanPhoneDigits, trimmedOtp, String(verificationToken), getWakitApiKey())
      : { valid: false };

    if (!adminOtpCheck.valid) {
      return res.status(401).json({
        success: false,
        error: isHi ? 'गलत या अमान्य ओटीपी दर्ज किया गया है।' : 'Invalid or expired OTP entered.'
      });
    }

    const adminUser = {
      id: 'CGURU-ADMIN-01',
      userId: 'CGURU-ADMIN-01',
      name: 'Kuldeep Singh (Admin)',
      email: MASTER_ADMIN_EMAIL,
      phone: MASTER_ADMIN_PHONE,
      role: 'admin' as const,
      isAdmin: true,
      isSubscribed: true
    };

    const adminSessionToken = generateSessionToken({
      userId: adminUser.userId,
      role: 'admin',
      email: adminUser.email,
      phone: adminUser.phone,
      name: adminUser.name
    });

    return res.json({
      success: true,
      adminUser,
      adminSessionToken
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.get(['/api/admin/session', '/admin/session'], (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, isAdmin: false, error: 'Unauthorized' });
  }
  return res.json({ success: true, isAdmin: true });
});

app.post(['/api/admin/token/verify', '/admin/token/verify'], (req, res) => {
  if (isAuthorizedAdmin(req)) {
    return res.json({ success: true, valid: true, message: 'टोकन सत्यापित!' });
  }
  return res.status(401).json({ success: false, valid: false, error: 'अमान्य एडमिन सत्र।' });
});

app.get(['/api/admin/users', '/admin/users'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध।' });
  }
  try {
    const users = await getAllDatabaseUsers();
    return res.json({ success: true, users, count: users.length });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post(['/api/admin/users/sync', '/admin/users/sync'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध।' });
  try {
    const result = await syncAllUsersToMongo();
    return res.json({ success: true, message: `सिंक संपन्न (${result.syncedCount})`, ...result });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post(['/api/admin/users/block', '/admin/users/block'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध।' });
  try {
    const { userId, isBlocked, reason } = req.body || {};
    const result = await toggleUserBlockStatus(userId, Boolean(isBlocked), reason);
    return res.json({ success: true, user: result.user });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post(['/api/admin/users/delete', '/admin/users/delete'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध।' });
  try {
    const { userId } = req.body || {};
    await deleteMongoUser(userId);
    return res.json({ success: true, message: 'हटा दिया गया।' });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post(['/api/admin/users/subscription', '/admin/users/subscription'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध।' });
  try {
    const { userId, isSubscribed } = req.body || {};
    await updateUserSubscriptionInDb(userId, Boolean(isSubscribed));
    return res.json({ success: true, isSubscribed: Boolean(isSubscribed) });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 9.5 Admin GitHub Push & ZIP Export Helpers
function collectCleanProjectFiles(rootDir: string, baseDir: string = ''): { relPath: string; absPath: string }[] {
  const excludeDirs = new Set(['node_modules', '.git', 'dist', '__pycache__', '.temp', '.aistudio', '.vercel']);
  const excludeFileNames = new Set(['.env', '.env.local', '.env.production', '.env.development']);
  let results: { relPath: string; absPath: string }[] = [];
  let list: fs.Dirent[] = [];
  try {
    list = fs.readdirSync(rootDir, { withFileTypes: true });
  } catch {
    return results;
  }

  for (const dirent of list) {
    if (excludeFileNames.has(dirent.name) || dirent.name.startsWith('.env.local')) {
      continue;
    }
    if (dirent.name.startsWith('.') && dirent.name !== '.gitignore' && dirent.name !== '.env.example' && dirent.name !== '.npmrc') {
      continue;
    }
    if (dirent.isDirectory()) {
      const nextBaseDir = baseDir ? `${baseDir}/${dirent.name}`.replace(/\\/g, '/') : dirent.name;
      if (!excludeDirs.has(dirent.name) && nextBaseDir !== 'data' && nextBaseDir !== 'public/assets/aistudio') {
        results = results.concat(collectCleanProjectFiles(path.join(rootDir, dirent.name), nextBaseDir));
      }
    } else {
      if (dirent.name.endsWith('.py') || dirent.name.endsWith('.pyc') || dirent.name.endsWith('.zip')) {
        continue;
      }
      const relPath = baseDir ? `${baseDir}/${dirent.name}`.replace(/\\/g, '/') : dirent.name;
      if (relPath !== 'public/c-guru-source-code.zip') {
        results.push({ relPath, absPath: path.join(rootDir, dirent.name) });
      }
    }
  }
  return results;
}

app.get(['/api/github/config', '/github/config'], (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध: केवल एडमिन।' });
  }
  return res.json({
    success: true,
    hasServerToken: Boolean(String(process.env.GITHUB_TOKEN || '').trim())
  });
});

app.get(['/api/admin/project-bundle', '/admin/project-bundle'], (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध: केवल एडमिन।' });
  }
  try {
    const projectRoot = process.cwd();
    const allFiles = collectCleanProjectFiles(projectRoot);
    const files = allFiles.map((file) => {
      const ext = path.extname(file.absPath).toLowerCase();
      const isBinary = ['.png', '.jpg', '.jpeg', '.gif', '.ico', '.pdf', '.webp'].includes(ext);
      if (isBinary) {
        return {
          path: file.relPath,
          encoding: 'base64' as const,
          content: fs.readFileSync(file.absPath).toString('base64')
        };
      }
      return {
        path: file.relPath,
        encoding: 'utf8' as const,
        content: fs.readFileSync(file.absPath, 'utf8')
      };
    });
    return res.json({ success: true, count: files.length, files });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message || 'Failed to bundle project files' });
  }
});

app.post(['/api/github/push', '/github/push'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध: केवल एडमिन ही GitHub अपलोड कर सकते हैं।' });
  }
  try {
    const body = sanitizeMongoInput(req.body || {});
    const rawRepo = String(body.repo || '').trim();
    const rawUsername = String(body.username || '').trim();
    const cleanToken = String(body.token || process.env.GITHUB_TOKEN || '').trim();
    const replaceMode = body.replace !== false;
    const commitMessage = String(body.commitMessage || 'Deploy C-Guru: Latest secure updates').trim();

    if (!cleanToken) {
      return res.status(400).json({ success: false, error: 'GitHub Personal Access Token आवश्यक है।' });
    }

    const ghHeaders: Record<string, string> = {
      Authorization: `Bearer ${cleanToken}`,
      Accept: 'application/vnd.github.v3+json',
      'User-Agent': 'C-Guru-App',
      'Content-Type': 'application/json'
    };

    const userRes = await fetch('https://api.github.com/user', { headers: ghHeaders });
    if (!userRes.ok) {
      if (userRes.status === 401) {
        return res.status(401).json({
          success: false,
          error: 'GitHub Token अमान्य है! कृपया नया टोकन बनाकर पेस्ट करें।'
        });
      }
      const uErr: any = await userRes.json().catch(() => ({}));
      return res.status(userRes.status).json({ success: false, error: uErr.message || 'GitHub Authentication failed' });
    }

    const authUserData: any = await userRes.json();
    const hasOAuthScopesHeader = userRes.headers.has('x-oauth-scopes');
    const oauthScopes = (userRes.headers.get('x-oauth-scopes') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (hasOAuthScopesHeader && !oauthScopes.includes('repo') && !oauthScopes.includes('public_repo')) {
      return res.status(403).json({
        success: false,
        error: `आपके GitHub Token (${authUserData.login}) में "repo" परमिशन नहीं है! (मिली परमिशन: ${oauthScopes.length ? oauthScopes.join(', ') : 'कोई नहीं'}). कृपया "नया टोकन बनाएं ↗" लिंक पर क्लिक कर नया Classic Token बनाएं (उसमें "repo" बॉक्स पहले से टिक रहता है) और फिर पेस्ट करें।`
      });
    }

    // Parse repo owner & name from URL, "owner/repo", or bare repo name
    const cleanedInput = rawRepo.replace(/\s+/g, '').replace(/\/+$/, '');
    let cleanOwner = rawUsername;
    let cleanRepo = cleanedInput;
    const urlMatch = cleanedInput.match(/github\.com\/([^/]+)\/([^/#?]+)/i);
    if (urlMatch) {
      cleanOwner = urlMatch[1];
      cleanRepo = urlMatch[2].replace(/\.git$/i, '');
    } else if (cleanedInput.includes('/')) {
      const parts = cleanedInput.split('/').filter(Boolean);
      cleanOwner = parts[0];
      cleanRepo = (parts[1] || 'c-guru').replace(/\.git$/i, '');
    } else {
      cleanOwner = cleanOwner || authUserData.login;
      cleanRepo = cleanedInput.replace(/\.git$/i, '') || 'c-guru';
    }

    if (!cleanOwner || !cleanRepo) {
      return res.status(400).json({ success: false, error: 'कृपया सही GitHub Repository नाम (जैसे c-guru या username/repo) दर्ज करें।' });
    }

    let defaultBranch = 'main';
    const repoRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}`, { headers: ghHeaders });
    if (repoRes.status === 404) {
      if (cleanOwner.toLowerCase() !== String(authUserData.login || '').toLowerCase()) {
        return res.status(404).json({
          success: false,
          error: `रिपॉजिटरी "${cleanOwner}/${cleanRepo}" नहीं मिली। आपका टोकन "${authUserData.login}" अकाउंट का है — कृपया केवल रिपॉजिटरी का नाम (जैसे ${cleanRepo}) लिखें या टोकन में "repo" परमिशन चेक करें।`
        });
      }
      const createRes = await fetch('https://api.github.com/user/repos', {
        method: 'POST',
        headers: ghHeaders,
        body: JSON.stringify({
          name: cleanRepo,
          description: 'C-Guru: Interactive C Programming Platform (Hindi & English)',
          private: false,
          auto_init: true
        })
      });
      if (!createRes.ok) {
        const cErr: any = await createRes.json().catch(() => ({}));
        return res.status(createRes.status).json({
          success: false,
          error: `नई रिपॉजिटरी नहीं बन सकी (${cErr.message || createRes.status})। पक्का करें कि टोकन में "repo" परमिशन टिक है।`
        });
      }
      const createdRepo: any = await createRes.json().catch(() => ({}));
      cleanOwner = createdRepo.owner?.login || authUserData.login;
      cleanRepo = createdRepo.name || cleanRepo;
      defaultBranch = createdRepo.default_branch || 'main';
      await new Promise((r) => setTimeout(r, 1500));
    } else if (repoRes.ok) {
      const repoData: any = await repoRes.json();
      cleanOwner = repoData.owner?.login || cleanOwner;
      cleanRepo = repoData.name || cleanRepo;
      defaultBranch = repoData.default_branch || 'main';
      if (repoData.permissions && repoData.permissions.push === false) {
        return res.status(403).json({
          success: false,
          error: `टोकन यूजर (${authUserData.login}) के पास ${cleanOwner}/${cleanRepo} में Push की अनुमति नहीं है।`
        });
      }
    } else {
      const rErr: any = await repoRes.json().catch(() => ({}));
      return res.status(repoRes.status).json({
        success: false,
        error: `GitHub रिपॉजिटरी जांच में त्रुटि (${repoRes.status}): ${rErr.message || 'Unknown error'}`
      });
    }

    // Ensure the repository is not completely empty (GitHub Git Trees API returns 404/409 on empty repos)
    let parentCommitSha: string | null = null;
    let baseTreeSha: string | null = null;
    const refUrl = `https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/refs/heads/${defaultBranch}`;
    let refRes = await fetch(refUrl, { headers: ghHeaders });

    if (refRes.status === 404 || refRes.status === 409) {
      const initRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/contents/README.md`, {
        method: 'PUT',
        headers: ghHeaders,
        body: JSON.stringify({
          message: 'Initialize repository',
          content: Buffer.from('# C-Guru\n').toString('base64'),
          branch: defaultBranch
        })
      });
      if (!initRes.ok) {
        const initErr: any = await initRes.json().catch(() => ({}));
        return res.status(initRes.status).json({
          success: false,
          error: `रिपॉजिटरी (${cleanOwner}/${cleanRepo}) में लिखने की अनुमति नहीं मिली: ${initErr.message || initRes.status}। कृपया नया Classic Token बना कर "repo" बॉक्स टिक करें।`
        });
      }
      await new Promise((r) => setTimeout(r, 1000));
      refRes = await fetch(refUrl, { headers: ghHeaders });
    }

    if (refRes.ok) {
      const refData: any = await refRes.json();
      parentCommitSha = refData.object?.sha || null;
      if (parentCommitSha && !replaceMode) {
        const commitRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/commits/${parentCommitSha}`, { headers: ghHeaders });
        if (commitRes.ok) {
          const commitData: any = await commitRes.json();
          baseTreeSha = commitData.tree?.sha || null;
        }
      }
    }

    const projectRoot = process.cwd();
    const allFiles = collectCleanProjectFiles(projectRoot);
    const treeItems: any[] = [];

    for (const file of allFiles) {
      const ext = path.extname(file.absPath).toLowerCase();
      const isBinary = ['.png', '.jpg', '.jpeg', '.gif', '.ico', '.pdf', '.webp'].includes(ext);

      if (isBinary) {
        const fileBuffer = fs.readFileSync(file.absPath);
        const blobRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/blobs`, {
          method: 'POST',
          headers: ghHeaders,
          body: JSON.stringify({ content: fileBuffer.toString('base64'), encoding: 'base64' })
        });
        if (!blobRes.ok) {
          const bErr: any = await blobRes.json().catch(() => ({}));
          if (blobRes.status === 404 || blobRes.status === 403) {
            return res.status(403).json({
              success: false,
              error: `GitHub (${cleanOwner}/${cleanRepo}) में लिखने की अनुमति नहीं मिली (${bErr.message || blobRes.status})। टोकन अकाउंट: "${authUserData.login}"। यदि आप Fine-grained token (github_pat_...) उपयोग कर रहे हैं तो "Contents: Read and write" चुनें, या "नया टोकन बनाएं ↗" से Classic Token ("repo" टिक सहित) बनाएं।`
            });
          }
          return res.status(blobRes.status).json({
            success: false,
            error: `फ़ाइल अपलोड त्रुटि (${file.relPath}): ${bErr.message || blobRes.status}`
          });
        }
        const blobData: any = await blobRes.json();
        treeItems.push({ path: file.relPath, mode: '100644', type: 'blob', sha: blobData.sha });
      } else {
        const textContent = fs.readFileSync(file.absPath, 'utf8');
        treeItems.push({ path: file.relPath, mode: '100644', type: 'blob', content: textContent });
      }
    }

    const treePayload: any = { tree: treeItems };
    if (baseTreeSha && !replaceMode) {
      treePayload.base_tree = baseTreeSha;
    }

    const treeRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/trees`, {
      method: 'POST',
      headers: ghHeaders,
      body: JSON.stringify(treePayload)
    });

    if (!treeRes.ok) {
      const treeErr: any = await treeRes.json().catch(() => ({}));
      if (treeRes.status === 404 || treeRes.status === 403) {
        return res.status(403).json({
          success: false,
          error: `GitHub (${cleanOwner}/${cleanRepo}) पर कोड Push करने की अनुमति नहीं मिली (${treeErr.message || treeRes.status})। टोकन अकाउंट: "${authUserData.login}"। कृपया "नया टोकन बनाएं ↗" से Classic Token ("repo" टिक सहित) बनाएं — यदि Fine-grained token (github_pat_...) है तो उसमें "Contents: Read and write" परमिशन ज़रूरी है।`
        });
      }
      return res.status(treeRes.status).json({
        success: false,
        error: `गिट ट्री त्रुटि (${cleanOwner}/${cleanRepo}): ${treeErr.message || 'Failed to create Git tree'}`
      });
    }

    const treeData: any = await treeRes.json();
    const commitRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/commits`, {
      method: 'POST',
      headers: ghHeaders,
      body: JSON.stringify({
        message: commitMessage,
        tree: treeData.sha,
        parents: parentCommitSha ? [parentCommitSha] : []
      })
    });

    if (!commitRes.ok) {
      const cErr: any = await commitRes.json().catch(() => ({}));
      return res.status(commitRes.status).json({
        success: false,
        error: `कमिट त्रुटि (${cleanOwner}/${cleanRepo}): ${cErr.message || 'Failed to create commit'}`
      });
    }

    const newCommit: any = await commitRes.json();
    const patchRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/refs/heads/${defaultBranch}`, {
      method: 'PATCH',
      headers: ghHeaders,
      body: JSON.stringify({ sha: newCommit.sha, force: true })
    });

    if (!patchRes.ok) {
      const createRefRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/refs`, {
        method: 'POST',
        headers: ghHeaders,
        body: JSON.stringify({ ref: `refs/heads/${defaultBranch}`, sha: newCommit.sha })
      });
      if (!createRefRes.ok) {
        const refErr: any = await createRefRes.json().catch(() => ({}));
        return res.status(createRefRes.status).json({
          success: false,
          error: `ब्रांच अपडेट त्रुटि (${cleanOwner}/${cleanRepo}): ${refErr.message || 'GitHub ब्रांच अपडेट करने में विफल।'}`
        });
      }
    }

    return res.json({
      success: true,
      message: 'प्रोजेक्ट सफलतापूर्वक GitHub पर अपलोड व रिप्लेस हो गया!',
      repoUrl: `https://github.com/${cleanOwner}/${cleanRepo}`,
      filesCount: allFiles.length
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message || 'Internal Server Error' });
  }
});

app.get(['/api/export/download-zip', '/export/download-zip'], async (req, res) => {
  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'अनधिकृत अनुरोध: केवल एडमिन।' });
  }
  try {
    const { default: JSZip } = await import('jszip');
    const zip = new JSZip();
    const projectRoot = process.cwd();
    const files = collectCleanProjectFiles(projectRoot);
    for (const file of files) {
      const content = fs.readFileSync(file.absPath);
      zip.file(file.relPath, content);
    }
    const buffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="c-guru-codebase.zip"');
    return res.send(buffer);
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message || 'ZIP export failed' });
  }
});

// 10. User Progress & Leaderboard
app.get(['/api/user/progress', '/user/progress'], async (req, res) => {
  const userId = String(req.query?.userId || req.query?.id || '').trim();
  if (!userId) return res.status(400).json({ success: false, error: 'User ID required' });
  const progress = await getUserProgressFromDb(userId);
  return res.json({ success: true, progress });
});

app.post(['/api/user/progress', '/user/progress'], async (req, res) => {
  const { userId, progress } = req.body || {};
  if (!userId || !progress) return res.status(400).json({ success: false, error: 'Required fields missing' });
  await saveUserProgressInDb(userId, progress);
  return res.json({ success: true, message: 'Saved' });
});

app.get(['/api/leaderboard', '/leaderboard'], async (req, res) => {
  const limit = Math.min(Number(req.query?.limit) || 25, 100);
  const leaderboard = await getLeaderboardFromDb(limit);
  return res.json({ success: true, leaderboard, totalCount: leaderboard.length });
});

// 11. Certificates
app.get(['/api/certificate/verify/:certId', '/certificate/verify/:certId'], async (req, res) => {
  const certId = req.params.certId;
  const certFromDb = await getCertificateFromDb(certId);
  const isAuthentic = Boolean(certFromDb || certId.startsWith('CGURU-'));
  return res.json({
    success: true,
    verified: isAuthentic,
    certificateId: certId,
    studentName: certFromDb?.studentName || 'Certified Scholar',
    issueDate: certFromDb?.issueDate || new Date().toISOString().split('T')[0],
    grade: certFromDb?.grade || 'Grade A+ (Distinction)',
    issuer: 'C-Guru Programming Academy India',
    course: 'Complete C Programming Masterclass',
    status: isAuthentic ? 'VALID & VERIFIED 🏅' : 'UNVERIFIED ⚠️'
  });
});

app.post(['/api/certificate/issue', '/certificate/issue'], async (req, res) => {
  const { userId, studentName, courseName } = req.body || {};
  if (!userId || !studentName) return res.status(400).json({ success: false, error: 'Required fields missing' });
  const certId = `CGURU-CERT-2026-${Math.floor(100000 + Math.random() * 900000)}`;
  const certData = {
    certificateId: certId,
    userId,
    studentName,
    course: courseName || 'Complete C Programming Masterclass',
    issueDate: new Date().toISOString().split('T')[0],
    grade: 'Grade A+ (Distinction)',
    issuer: 'C-Guru Programming Academy India',
    createdAt: new Date().toISOString()
  };
  await saveCertificateInDb(certData);
  return res.json({ success: true, certificate: certData });
});

// 12. Payment
app.get(['/api/payment/details', '/payment/details'], (_req, res) => {
  res.json({
    bank: {
      accountNumber: '43658100019478',
      bankName: 'Bank of Baroda',
      holderName: 'Kuldeep Singh',
      ifscCode: 'BARB0SWAROO'
    },
    qr: {
      imageUrl: '/payment-qr.jpg',
      upiId: '43658100019478@barodampay',
      merchantName: 'Kuldeep Singh'
    },
    amount: 200
  });
});

app.post(['/api/payment/upi-collect', '/payment/upi-collect'], async (req, res) => {
  const { upiId, amount = 200, userName, userId } = req.body || {};
  if (!upiId || !upiId.includes('@')) return res.status(400).json({ success: false, error: 'Invalid UPI ID' });
  const requestId = `UPI_REQ_${Date.now()}`;
  await savePaymentInDb({
    transactionId: requestId,
    userId: userId || 'anonymous',
    userName: userName || 'Student',
    upiId,
    amount,
    status: 'pending',
    createdAt: new Date().toISOString()
  });
  return res.json({ success: true, requestId, amount, upiId, message: `₹${amount} की रिक्वेस्ट भेजी गई!` });
});

app.post(['/api/payment/verify-manual', '/payment/verify-manual'], async (req, res) => {
  const { method, utr, amount = 200, userId } = req.body || {};
  const cleanUtr = String(utr || '').trim();
  const txnId = cleanUtr ? `TXN_${cleanUtr}` : `TXN_BOB_${Date.now()}`;
  await savePaymentInDb({
    transactionId: txnId,
    utr: cleanUtr,
    userId: userId || 'anonymous',
    amount,
    method: method || 'manual_utr',
    status: 'verified',
    createdAt: new Date().toISOString()
  });
  if (userId) {
    await updateUserSubscriptionInDb(userId, true);
  }
  return res.json({ success: true, txnId, amount, status: 'verified', message: 'पेमेंट सत्यापित!' });
});

// 13. AI Tutor (Gemini 2.5 Flash)
let cachedGeminiClient: any = null;
async function getGeminiClient(): Promise<any | null> {
  const key = String(process.env.GEMINI_API_KEY || '').trim();
  if (!key) return null;
  if (!cachedGeminiClient) {
    const { GoogleGenAI } = await import('@google/genai');
    cachedGeminiClient = new GoogleGenAI({ apiKey: key });
  }
  return cachedGeminiClient;
}

app.post(['/api/ai/explain', '/ai/explain'], async (req, res) => {
  try {
    const ai = await getGeminiClient();
    if (!ai) {
      return res.status(503).json({ success: false, error: 'AI service not configured on server.' });
    }
    const { topic, code, question, lang = 'hi' } = req.body || {};
    const isHi = lang !== 'en';
    const prompt = topic
      ? `Explain this C topic in detail with code examples: ${topic}. ${question || ''}`
      : `Analyze this C code line by line:\n\`\`\`c\n${code}\n\`\`\`\n${question || ''}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are C-Guru AI tutor. Language: ${isHi ? 'Hindi mixed with English' : 'English'}.`,
        temperature: 0.4
      }
    });
    return res.json({ success: true, answer: response.text || 'No response.' });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post(['/api/ai/debug', '/ai/debug'], async (req, res) => {
  try {
    const ai = await getGeminiClient();
    if (!ai) {
      return res.status(503).json({ success: false, error: 'AI service not configured on server.' });
    }
    const { code, compilerOutput } = req.body || {};
    const prompt = `Code:\n\`\`\`c\n${code}\n\`\`\`\nError: ${compilerOutput || 'None'}`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are C-Guru Code Debugger. Explain the bug and provide the fix.',
        temperature: 0.3
      }
    });
    return res.json({ success: true, debugAdvice: response.text || 'No advice.' });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// Catch-all for API routes only, allowing Vite & static routes to proceed
app.use((req, res, next) => {
  const url = req.originalUrl || req.url || '';
  if (
    url.startsWith('/api') ||
    url.startsWith('/auth') ||
    url.startsWith('/admin') ||
    url.startsWith('/database') ||
    url.startsWith('/github') ||
    url.startsWith('/export')
  ) {
    return res.status(404).json({ success: false, error: 'API endpoint not found' });
  }
  return next();
});

export default app;

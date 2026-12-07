import crypto from 'crypto';

// Deterministic per-deployment fallback secret when APP_SECRET / OTP_SECRET is not explicitly provided
const DERIVED_FALLBACK_SECRET = crypto
  .createHash('sha256')
  .update(`cguru-otp-session-key:${process.env.WAKIT_API_KEY || process.env.MONGODB_URI || process.cwd()}`)
  .digest('hex');

const APP_SECRET = process.env.APP_SECRET || process.env.OTP_SECRET || DERIVED_FALLBACK_SECRET;

export const MASTER_ADMIN_PHONE = '9680820316';
export const MASTER_ADMIN_EMAIL = 'kuldeep0203singh@gmail.com';
export const DEFAULT_WAKIT_API_KEY = 'wk_live_XrwS5NYJKkiKgIQdn5YWICaEUi3GAM5bMZvH4APp';

export function getWakitApiKey(): string {
  return (
    process.env.WAKIT_API_KEY ||
    process.env.WHATSAPP_API_KEY ||
    DEFAULT_WAKIT_API_KEY
  ).trim();
}

/**
 * Enterprise Password Hashing using PBKDF2 (OWASP recommended standard)
 */
export function hashPassword(plainText: string): string {
  if (!plainText || typeof plainText !== 'string') return '';
  const salt = crypto.randomBytes(16).toString('hex');
  const iterations = 100000;
  const keylen = 64;
  const digest = 'sha512';
  const derivedKey = crypto.pbkdf2Sync(plainText, salt, iterations, keylen, digest).toString('hex');
  return `pbkdf2$${iterations}$${salt}$${derivedKey}`;
}

/**
 * Verify a plain password against stored PBKDF2 hash using timing-safe comparison
 */
export function verifyPassword(plainText: string, storedHash?: string): boolean {
  if (!plainText || !storedHash || typeof storedHash !== 'string') return false;
  try {
    const parts = storedHash.split('$');
    if (parts.length !== 4 || parts[0] !== 'pbkdf2') {
      return plainText === storedHash;
    }
    const iterations = parseInt(parts[1], 10);
    const salt = parts[2];
    const key = parts[3];

    const derivedKey = crypto.pbkdf2Sync(plainText, salt, iterations, 64, 'sha512').toString('hex');
    const a = Buffer.from(derivedKey, 'hex');
    const b = Buffer.from(key, 'hex');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

/**
 * Generate HMAC-SHA256 verification token for Wakit WhatsApp OTP ID
 */
export function generateWakitOtpToken(phone: string, wakitOtpId: string, ttlMs: number = 10 * 60 * 1000): string {
  const exp = Date.now() + ttlMs;
  const payload = `wakit:${phone}:${wakitOtpId}:${exp}`;
  const sig = crypto.createHmac('sha256', APP_SECRET).update(payload).digest('hex');
  return Buffer.from(JSON.stringify({ phone, provider: 'wakit', wakitOtpId, exp, sig })).toString('base64url');
}

/**
 * Generate HMAC-SHA256 verification token for simulation fallback OTP
 */
export function generateOtpVerificationToken(phone: string, otp: string, ttlMs: number = 10 * 60 * 1000): string {
  const exp = Date.now() + ttlMs;
  const otpHash = crypto.createHmac('sha256', APP_SECRET).update(`${phone}:${otp}`).digest('hex');
  const payload = `${phone}:${otpHash}:${exp}`;
  const sig = crypto.createHmac('sha256', APP_SECRET).update(payload).digest('hex');
  return Buffer.from(JSON.stringify({ phone, provider: 'local', otpHash, exp, sig })).toString('base64url');
}

/**
 * Verify OTP against either Wakit.in (/api/v1/otp/verify) or signed local fallback token
 */
export async function verifySubmittedOtp(
  phone: string,
  otp: string,
  token: string,
  wakitApiKey?: string
): Promise<{ valid: boolean; reason?: string }> {
  try {
    const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
    const cleanCode = String(otp || '').trim();
    if (!token || !cleanPhone || !cleanCode) {
      return { valid: false, reason: 'missing_params' };
    }

    const decoded = JSON.parse(Buffer.from(token, 'base64url').toString('utf-8'));
    if (decoded.phone !== cleanPhone) return { valid: false, reason: 'phone_mismatch' };
    if (!decoded.exp || Date.now() > Number(decoded.exp)) return { valid: false, reason: 'expired' };

    // Case A: Wakit WhatsApp OTP verification via Wakit API
    if (decoded.provider === 'wakit' && decoded.wakitOtpId) {
      const expectedPayload = `wakit:${decoded.phone}:${decoded.wakitOtpId}:${decoded.exp}`;
      const expectedSig = crypto.createHmac('sha256', APP_SECRET).update(expectedPayload).digest('hex');
      const sigA = Buffer.from(expectedSig);
      const sigB = Buffer.from(String(decoded.sig || ''));
      if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
        return { valid: false, reason: 'invalid_token_sig' };
      }

      const key = (wakitApiKey || getWakitApiKey()).trim();
      const vRes = await fetch('https://wakit.in/api/v1/otp/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`
        },
        body: JSON.stringify({
          id: decoded.wakitOtpId,
          code: cleanCode
        })
      });

      const vData: any = await vRes.json().catch(() => null);
      const verified = Boolean(
        vRes.ok &&
          vData &&
          vData.success &&
          (vData.data?.verified === true || vData.data?.status === 'verified' || vData.verified === true)
      );

      if (!verified) {
        console.warn('[Wakit Verify] Failed:', {
          status: vRes.status,
          error: vData?.error || vData?.message || vData?.data?.status
        });
        return { valid: false, reason: vData?.error?.type || 'invalid_code' };
      }

      return { valid: true };
    }

    // Case B: Local signed fallback token
    const expectedPayload = `${decoded.phone}:${decoded.otpHash}:${decoded.exp}`;
    const expectedSig = crypto.createHmac('sha256', APP_SECRET).update(expectedPayload).digest('hex');
    const sigA = Buffer.from(expectedSig);
    const sigB = Buffer.from(String(decoded.sig || ''));
    if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
      return { valid: false, reason: 'invalid_token_sig' };
    }

    const candidateHash = crypto.createHmac('sha256', APP_SECRET).update(`${cleanPhone}:${cleanCode}`).digest('hex');
    const hashA = Buffer.from(candidateHash);
    const hashB = Buffer.from(String(decoded.otpHash || ''));
    if (hashA.length !== hashB.length) return { valid: false, reason: 'invalid_code' };
    return { valid: crypto.timingSafeEqual(hashA, hashB) };
  } catch (err) {
    console.warn('[OTP Verify] Token error:', err);
    return { valid: false, reason: 'parse_error' };
  }
}

/**
 * Legacy sync verifier kept for compatibility
 */
export function verifyOtpVerificationToken(phone: string, otp: string, token: string): boolean {
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64url').toString('utf-8'));
    if (decoded.phone !== phone) return false;
    if (!decoded.exp || Date.now() > Number(decoded.exp)) return false;

    const expectedPayload = `${decoded.phone}:${decoded.otpHash}:${decoded.exp}`;
    const expectedSig = crypto.createHmac('sha256', APP_SECRET).update(expectedPayload).digest('hex');
    const sigA = Buffer.from(expectedSig);
    const sigB = Buffer.from(String(decoded.sig || ''));
    if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) return false;

    const candidateHash = crypto.createHmac('sha256', APP_SECRET).update(`${phone}:${String(otp).trim()}`).digest('hex');
    const hashA = Buffer.from(candidateHash);
    const hashB = Buffer.from(String(decoded.otpHash || ''));
    if (hashA.length !== hashB.length) return false;
    return crypto.timingSafeEqual(hashA, hashB);
  } catch {
    return false;
  }
}

/**
 * Generate cryptographically signed stateless Session Token (Valid for 30 days)
 */
export function generateSessionToken(payload: {
  userId: string;
  role: 'student' | 'admin';
  email: string;
  phone?: string;
  name?: string;
}): string {
  const expiresAt = Date.now() + 30 * 24 * 60 * 60 * 1000; // 30 days
  const data = {
    ...payload,
    exp: expiresAt,
    iat: Date.now()
  };
  const jsonStr = JSON.stringify(data);
  const base64Data = Buffer.from(jsonStr).toString('base64url');
  const signature = crypto.createHmac('sha256', APP_SECRET).update(base64Data).digest('base64url');
  return `${base64Data}.${signature}`;
}

/**
 * Verify session token and return user payload or null if tampered/expired
 */
export function verifySessionToken(token: string): {
  userId: string;
  role: 'student' | 'admin';
  email: string;
  phone?: string;
  name?: string;
  exp: number;
} | null {
  if (!token || typeof token !== 'string') return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [base64Data, signature] = parts;
    const expectedSig = crypto.createHmac('sha256', APP_SECRET).update(base64Data).digest('base64url');

    const sigA = Buffer.from(signature);
    const sigB = Buffer.from(expectedSig);
    if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
      return null;
    }

    const jsonStr = Buffer.from(base64Data, 'base64url').toString('utf-8');
    const parsed = JSON.parse(jsonStr);
    if (parsed.exp && Date.now() > parsed.exp) {
      return null; // Expired
    }
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Sanitize user inputs to protect against MongoDB NoSQL Injection attacks.
 */
export function sanitizeMongoInput<T>(input: T): T {
  if (input === null || input === undefined) return input;
  if (typeof input === 'string') {
    return input.trim() as unknown as T;
  }
  if (Array.isArray(input)) {
    return input.map(sanitizeMongoInput) as unknown as T;
  }
  if (typeof input === 'object') {
    const clean: Record<string, any> = {};
    for (const [key, value] of Object.entries(input)) {
      if (key.startsWith('$')) {
        continue;
      }
      clean[key] = sanitizeMongoInput(value);
    }
    return clean as unknown as T;
  }
  return input;
}

/**
 * Standard CORS and Enterprise Security Headers helper
 */
export function applyCorsAndSecurityHeaders(res: any) {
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
}

/**
 * Strict Admin Access Verification Check
 */
export function isAuthorizedAdmin(req: any): boolean {
  const tokenHeader = (req.headers?.['x-admin-token'] || '').toString().trim();
  const authHeader = (req.headers?.['authorization'] || '').toString();
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.substring(7).trim() : '';

  const candidateToken = bearer || tokenHeader;
  if (!candidateToken) return false;

  const session = verifySessionToken(candidateToken);
  if (
    session &&
    session.role === 'admin' &&
    String(session.email || '').trim().toLowerCase() === MASTER_ADMIN_EMAIL &&
    String(session.phone || '').replace(/\D/g, '').slice(-10) === MASTER_ADMIN_PHONE
  ) {
    return true;
  }

  return false;
}

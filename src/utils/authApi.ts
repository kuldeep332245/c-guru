// Client-side Authentication and OTP API helpers
import { buildApiUrl } from './apiBase';

export interface SendOtpResponse {
  success: boolean;
  message: string;
  isSimulated?: boolean;
  wakitBalanceEmpty?: boolean;
  provider?: string;
  expiresIn?: number;
  verificationToken?: string;
  error?: string;
  code?: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  error?: string;
}

// In-memory verification token store for stateless serverless verification
const otpVerificationTokens = new Map<string, { token: string; expiresAt: number }>();

export async function checkAccountExistsApi(
  phone: string,
  email?: string
): Promise<{ registered: boolean; isBlocked: boolean }> {
  const cleanP = phone.replace(/\D/g, '').slice(-10);
  const cleanEmail = (email || '').trim().toLowerCase();
  if (cleanP.length !== 10 && !cleanEmail) {
    return { registered: false, isBlocked: false };
  }
  try {
    const res = await fetch(buildApiUrl('/api/auth/check-account'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone: cleanP.length === 10 ? cleanP : '',
        email: cleanEmail || undefined
      })
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) {
      return {
        registered: Boolean(data.registered),
        isBlocked: Boolean(data.isBlocked)
      };
    }
  } catch {}
  return { registered: false, isBlocked: false };
}

export async function sendOtpApi(
  phone: string,
  mode: 'login' | 'register' | 'admin' = 'login',
  lang: string = 'en',
  email?: string
): Promise<SendOtpResponse> {
  const isHi = lang !== 'en';
  const cleanP = phone.replace(/\D/g, '').slice(-10);
  if (cleanP.length !== 10) {
    return {
      success: false,
      message: isHi
        ? 'कृपया सही 10-अंकों का मोबाइल नंबर दर्ज करें।'
        : 'Please enter a valid 10-digit mobile number.',
      error: isHi ? 'अमान्य मोबाइल नंबर' : 'Invalid 10-digit mobile number'
    };
  }

  try {
    const res = await fetch(buildApiUrl('/api/auth/send-otp'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: cleanP, mode, lang, email })
    });

    const data: SendOtpResponse | null = await res.json().catch(() => null);
    if (res.ok && data?.success) {
      if (data.verificationToken) {
        otpVerificationTokens.set(`${mode}:${cleanP}`, {
          token: data.verificationToken,
          expiresAt: Date.now() + 10 * 60 * 1000
        });
        otpVerificationTokens.set(cleanP, {
          token: data.verificationToken,
          expiresAt: Date.now() + 10 * 60 * 1000
        });
        if (mode !== 'admin') {
          try {
            sessionStorage.setItem(
              `cguru_otp_${cleanP}`,
              JSON.stringify({
                token: data.verificationToken,
                expiresAt: Date.now() + 10 * 60 * 1000
              })
            );
          } catch {}
        }
      }
      return data;
    }

    const errMsg =
      data?.error ||
      data?.message ||
      (isHi ? 'OTP भेजने में विफल रहा।' : `Failed to send OTP (HTTP ${res.status})`);
    return {
      success: false,
      message: errMsg,
      error: errMsg,
      code: data?.code
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || (isHi ? 'सर्वर से कनेक्ट नहीं हो सका।' : 'Unable to reach OTP service.'),
      error: err.message || (isHi ? 'नेटवर्क त्रुटि' : 'Network error')
    };
  }
}

export function getStoredVerificationToken(phone: string, mode: 'login' | 'register' | 'admin' = 'login'): string | undefined {
  const cleanP = phone.replace(/\D/g, '').slice(-10);
  const record = otpVerificationTokens.get(`${mode}:${cleanP}`) || otpVerificationTokens.get(cleanP);
  if (record && Date.now() <= record.expiresAt) {
    return record.token;
  }
  if (mode !== 'admin') {
    try {
      const raw = sessionStorage.getItem(`cguru_otp_${cleanP}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.token && Date.now() <= Number(parsed.expiresAt || 0)) {
          return parsed.token;
        }
      }
    } catch {}
  }
  return undefined;
}

export async function verifyOtpApi(
  phone: string,
  otp: string,
  mode: 'login' | 'register' = 'login',
  lang: string = 'en'
): Promise<VerifyOtpResponse> {
  const isHi = lang !== 'en';
  const cleanP = phone.replace(/\D/g, '').slice(-10);
  const trimmedOtp = (otp || '').trim();
  const verificationToken = getStoredVerificationToken(cleanP, mode);

  try {
    const res = await fetch(buildApiUrl('/api/auth/verify-otp'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone: cleanP,
        otp: trimmedOtp,
        mode,
        lang,
        verificationToken
      })
    });

    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) {
      otpVerificationTokens.delete(`${mode}:${cleanP}`);
      otpVerificationTokens.delete(cleanP);
      try {
        sessionStorage.removeItem(`cguru_otp_${cleanP}`);
      } catch {}
      return {
        ...data,
        message: isHi ? 'ओटीपी सत्यापन सफल!' : 'OTP verified successfully!'
      };
    }

    let displayError = data?.error;
    if (!isHi && displayError && /[\u0900-\u097F]/.test(displayError)) {
      displayError = 'Invalid or incorrect OTP. Please enter the valid OTP sent to your phone.';
    }

    return {
      success: false,
      message:
        displayError ||
        (isHi ? 'अमान्य ओटीपी दर्ज किया गया है। कृपया सही ओटीपी दर्ज करें।' : 'Invalid OTP entered. Please enter the correct OTP.'),
      error: displayError || (isHi ? 'अमान्य ओटीपी' : 'Invalid OTP')
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || (isHi ? 'ओटीपी सत्यापन विफल रहा।' : 'OTP verification failed.'),
      error: err.message || (isHi ? 'सत्यापन त्रुटि' : 'Verification error')
    };
  }
}

export interface GoogleAuthResponse {
  success: boolean;
  message?: string;
  user?: any;
  isNewUser?: boolean;
  error?: string;
}

export async function googleAuthApi(profile: {
  email: string;
  name: string;
  picture?: string;
  googleId?: string;
}): Promise<GoogleAuthResponse> {
  try {
    const res = await fetch(buildApiUrl('/api/auth/google'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile)
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      return {
        success: false,
        error: data.error || 'Google login failed'
      };
    }
    return data;
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Network error connecting to Google Auth service.'
    };
  }
}

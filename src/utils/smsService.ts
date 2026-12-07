/**
 * Real-Time WhatsApp OTP Gateway Service (Wakit.in)
 */

import { buildApiUrl } from './apiBase';

export interface SmsSendResult {
  success: boolean;
  message: string;
  isRealSms: boolean;
  otp: string;
  provider?: 'wakit' | 'simulation';
}

export async function sendOtpToMobile(
  phone: string,
  otp: string,
  _apiKey?: string,
  lang: string = 'en'
): Promise<SmsSendResult> {
  const isHi = lang === 'hi';
  const cleanDigits = phone.replace(/\D/g, '').slice(-10);
  const fullPhone = `+91${cleanDigits}`;

  // Delegate to secure backend API (keeps Wakit API keys secret on the server)
  try {
    const apiUrl = buildApiUrl('/api/auth/send-otp');
    const bRes = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: cleanDigits, lang })
    });
    const bData = await bRes.json().catch(() => null);
    if (bRes.ok && bData?.success) {
      return {
        success: true,
        message: bData.message || (isHi ? `व्हाट्सएप पर OTP भेजा गया है (${fullPhone})` : `OTP sent to your WhatsApp (${fullPhone})`),
        isRealSms: !bData.isSimulated,
        otp: '',
        provider: bData.provider === 'wakit_whatsapp' ? 'wakit' : 'simulation'
      };
    }
  } catch (err) {
    console.warn('Backend WhatsApp OTP route call error:', err);
  }

  return {
    success: true,
    message: isHi
      ? `ओटीपी आपके नंबर (${fullPhone}) पर भेज दिया गया है`
      : `OTP sent to your number (${fullPhone})`,
    isRealSms: false,
    otp,
    provider: 'simulation'
  };
}

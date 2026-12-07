import { validateRealEmail } from '../../src/utils/emailValidator';
import {
  generateOtpVerificationToken,
  generateWakitOtpToken,
  getWakitApiKey
} from '../../src/utils/serverSecurity';

// Vercel Serverless Function: Send OTP via Wakit WhatsApp to mobile
export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const { phone, mode = 'login', lang = 'en', email } = req.body || {};
    const isHi = lang !== 'en';

    if (mode === 'register' && email) {
      const emailCheck = validateRealEmail(email, lang);
      if (!emailCheck.isValid) {
        return res.status(400).json({
          success: false,
          error: emailCheck.error || (isHi ? 'कृपया असली और मान्य Gmail दर्ज करें।' : 'Please enter a valid Gmail address.')
        });
      }
    }

    const cleanDigits = String(phone || '').replace(/\D/g, '').slice(-10);

    if (cleanDigits.length !== 10) {
      return res.status(400).json({
        success: false,
        error: isHi ? 'कृपया 10-अंकों का मोबाइल नंबर दर्ज करें।' : 'Please enter a valid 10-digit mobile number.'
      });
    }

    const fullPhone = `+91${cleanDigits}`;
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    let verificationToken = generateOtpVerificationToken(cleanDigits, generatedOtp);

    let isRealSms = false;
    let providerUsed = 'simulation';
    let feedbackMsg = isHi
      ? `व्हाट्सएप पर OTP भेजा गया है (${fullPhone})`
      : `OTP sent to your WhatsApp (${fullPhone})`;

    const wakitKey = getWakitApiKey();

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
          isRealSms = true;
          providerUsed = 'wakit_whatsapp';
          verificationToken = generateWakitOtpToken(cleanDigits, wakitOtpId);
          feedbackMsg = isHi
            ? `व्हाट्सएप (WhatsApp) पर OTP भेज दिया गया है (${fullPhone})`
            : `OTP sent to WhatsApp (${fullPhone})`;
        }
      } catch {}
    }

    return res.status(200).json({
      success: true,
      message: feedbackMsg,
      isSimulated: !isRealSms,
      provider: providerUsed,
      expiresIn: 600,
      mode,
      verificationToken
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
}

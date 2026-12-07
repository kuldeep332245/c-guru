// Vercel Serverless Function: Student Login via MongoDB
import { findUserByPhoneOrEmail } from '../../src/db/userService';
import { verifyPassword } from '../../src/utils/serverSecurity';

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
    const { identifier, password } = req.body || {};
    const cleanId = String(identifier || '').trim().toLowerCase();
    const cleanPhone = cleanId.replace(/\D/g, '').slice(-10);

    const user = await findUserByPhoneOrEmail(cleanPhone, cleanId);

    if (!user) {
      return res.status(400).json({
        success: false,
        error: 'यह ईमेल / मोबाइल नंबर रजिस्टर नहीं है! कृपया पहले नया खाता बनाएं।'
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        error: 'सुरक्षा प्रतिबंध: यह खाता ब्लॉक है।'
      });
    }

    if (user.password && password) {
      if (!verifyPassword(String(password).trim(), user.password)) {
        return res.status(400).json({
          success: false,
          error: 'गलत पासवर्ड दर्ज किया गया है।'
        });
      }
    }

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
        createdAt: user.createdAt
      }
    });
  } catch (err: any) {
    console.error('Login API Error:', err);
    return res.status(500).json({ success: false, error: err.message || 'लॉगिन में त्रुटि हुई।' });
  }
}

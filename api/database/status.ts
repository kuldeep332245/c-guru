// Vercel Serverless Function: Check MongoDB Database Connection Status (Admin Only)
import { getDatabaseStatus } from '../../src/db/userService';
import { isAuthorizedAdmin } from '../../src/utils/serverSecurity';

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-admin-token');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (!isAuthorizedAdmin(req)) {
    return res.status(403).json({ success: false, error: 'Unauthorized: Admin access required.' });
  }

  try {
    const status = await getDatabaseStatus();
    return res.json({
      success: true,
      database: status
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err.message });
  }
}

import { User, UserProgress } from '../types';
import { C_TOPICS, MILESTONES } from '../data/cTopics';
import { validateRealEmail } from './emailValidator';
import { buildApiUrl } from './apiBase';

const STORAGE_USERS_KEY = 'cguru_users_db';
const STORAGE_ACTIVE_USER_KEY = 'cguru_active_user_session';
const STORAGE_PROGRESS_PREFIX = 'cguru_progress_';

const DEFAULT_PROGRESS: UserProgress = {
  completedTopicIds: ['program-structure'],
  quizScores: {
    'program-structure': { score: 40, total: 40, percentage: 100, date: '2026-10-01' }
  },
  bugsSolvedIds: [],
  compilerRunsCount: 2,
  bookmarkedTopicIds: [],
  streakDays: 3,
  lastActiveDate: new Date().toISOString().split('T')[0],
  milestonesUnlocked: []
};

export function cleanPhone(phone: string): string {
  // Strip non-digits and strip leading 91 if 12 digits
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length > 10) {
    return digits.slice(-10);
  }
  return digits;
}

export function getAllUsers(): User[] {
  try {
    localStorage.removeItem('cguru_admin_secure_token');
    const raw = localStorage.getItem(STORAGE_USERS_KEY);
    if (!raw) {
      return [];
    }
    const list: User[] = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function getActiveUser(): User | null {
  try {
    localStorage.removeItem('cguru_admin_secure_token');
    const raw = localStorage.getItem(STORAGE_ACTIVE_USER_KEY);
    if (!raw) {
      return null;
    }
    const parsed: User = JSON.parse(raw);
    return {
      ...parsed,
      role: 'student',
      isAdmin: false
    };
  } catch {
    return null;
  }
}

export function registerUserWithCredentials(data: {
  name: string;
  email: string;
  phone: string;
  password: string;
  course: string;
}): { success: boolean; user?: User; error?: string } {
  try {
    const users = getAllUsers();
    const cleanP = cleanPhone(data.phone);
    // Strict Real Email Check
    const emailCheck = validateRealEmail(data.email, 'hi');
    if (!emailCheck.isValid) {
      return {
        success: false,
        error: emailCheck.error || 'कृपया असली और मान्य Gmail आईडी दर्ज करें।'
      };
    }
    const cleanEmail = emailCheck.cleanedEmail || data.email.trim().toLowerCase();
    const cleanPassword = data.password.trim();

    // Check if phone or email already registered
    const existingIndex = users.findIndex(
      u => (u.email && u.email.trim().toLowerCase() === cleanEmail) || (cleanPhone(u.phone) === cleanP && cleanP.length >= 8)
    );

    if (existingIndex !== -1) {
      // User is already registered once. No need to re-register.
      const existingUser = users[existingIndex];
      return {
        success: false,
        error: 'This Gmail is already registered! Please Sign In using your Gmail and Password.',
        user: existingUser
      };
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      name: data.name.trim(),
      email: cleanEmail,
      phone: cleanP,
      password: cleanPassword,
      course: data.course,
      avatarSeed: data.name.toLowerCase().replace(/\s+/g, '_'),
      createdAt: new Date().toISOString().split('T')[0],
      role: 'student',
      isAdmin: false,
      isSubscribed: false,
      subscriptionPlan: 'Free Trial'
    };

    users.push(newUser);
    saveAllUsers(users);
    setActiveUser(newUser);

    // Initialize progress for this user
    saveUserProgress(newUser.id, {
      completedTopicIds: [],
      quizScores: {},
      bugsSolvedIds: [],
      compilerRunsCount: 0,
      bookmarkedTopicIds: [],
      streakDays: 1,
      lastActiveDate: new Date().toISOString().split('T')[0],
      milestonesUnlocked: []
    });

    return { success: true, user: newUser };
  } catch (err) {
    return { success: false, error: 'Registration failed. Please try again.' };
  }
}

export function loginUserWithCredentials(
  identifier: string,
  password: string
): { success: boolean; user?: User; error?: string } {
  try {
    const cleanId = identifier.trim().toLowerCase();
    const cleanP = cleanPhone(identifier);
    const inputPass = password.trim();

    const users = getAllUsers();
    const user = users.find(u => {
      const matchesEmail = u.email && u.email.trim().toLowerCase() === cleanId;
      const matchesPhone = cleanPhone(u.phone) === cleanP && cleanP.length >= 8;
      const matchesName = u.name && u.name.trim().toLowerCase() === cleanId;
      const matchesId = u.id && u.id.trim().toLowerCase() === cleanId;
      return matchesEmail || matchesPhone || matchesName || matchesId;
    });

    if (user) {
      // If user has a password, compare (case-sensitive or trimmed)
      if (user.password) {
        if (user.password.trim() !== inputPass) {
          return { success: false, error: 'Incorrect password entered. Please check your password.' };
        }
      } else {
        // If account had no password yet, set the password and save
        user.password = inputPass;
        saveAllUsers(users);
      }
      setActiveUser(user);
      return { success: true, user };
    }

    return { success: false, error: 'No account found with this Gmail / Mobile. Please register first.' };
  } catch (err) {
    return { success: false, error: 'Login failed. Please try again.' };
  }
}

export function isPhoneRegistered(phone: string): boolean {
  try {
    const cleanP = cleanPhone(phone);
    if (!cleanP || cleanP.length < 8) return false;
    const users = getAllUsers();
    return users.some(u => cleanPhone(u.phone) === cleanP);
  } catch {
    return false;
  }
}

export function loginUserWithPhoneOtp(
  phone: string
): { success: boolean; user?: User; error?: string } {
  try {
    const cleanP = cleanPhone(phone);
    if (cleanP.length < 10) {
      return { success: false, error: 'Please enter a valid 10-digit mobile number.' };
    }

    const users = getAllUsers();
    const user = users.find(u => cleanPhone(u.phone) === cleanP);

    if (user) {
      const studentUser: User = { ...user, role: 'student', isAdmin: false };
      setActiveUser(studentUser);
      return { success: true, user: studentUser };
    }

    return {
      success: false,
      error: 'Number is not registered'
    };
  } catch (err: any) {
    return { success: false, error: err.message || 'Login failed.' };
  }
}

export function registerUserWithPhoneOtp(
  phone: string,
  extraData: { name: string; email: string; course?: string; password?: string }
): { success: boolean; user?: User; error?: string } {
  try {
    const cleanP = cleanPhone(phone);
    if (cleanP.length < 10) {
      return { success: false, error: 'Please enter a valid 10-digit mobile number.' };
    }

    const emailVal = validateRealEmail(extraData.email, 'hi');
    if (!emailVal.isValid) {
      return {
        success: false,
        error: emailVal.error || 'कृपया असली और मान्य Gmail आईडी दर्ज करें।'
      };
    }
    const cleanEmail = emailVal.cleanedEmail || extraData.email.trim().toLowerCase();

    const users = getAllUsers();
    const existing = users.find(
      u => cleanPhone(u.phone) === cleanP || (u.email && u.email.trim().toLowerCase() === cleanEmail)
    );
    if (existing) {
      return {
        success: false,
        error: 'यह मोबाइल नंबर या ईमेल पहले से पंजीकृत है! कृपया सीधे लॉगिन (Login) करें।',
        user: existing
      };
    }
    const cleanName = extraData.name.trim() || `Student ${cleanP.slice(-4)}`;
    const cleanCourse = extraData.course || 'Complete C Programming Masterclass';

    const userId = `CGURU-U${Date.now().toString().slice(-4)}${Math.floor(1000 + Math.random() * 9000)}`;

    const newUser: User = {
      id: userId,
      name: cleanName,
      email: cleanEmail,
      phone: cleanP,
      password: extraData.password?.trim() || '',
      course: cleanCourse,
      avatarSeed: cleanName.toLowerCase().replace(/\s+/g, '_'),
      createdAt: new Date().toISOString().split('T')[0],
      role: 'student',
      isAdmin: false,
      isSubscribed: false,
      subscriptionPlan: 'Free Trial'
    };

    users.push(newUser);
    saveAllUsers(users);
    setActiveUser(newUser);

    // Asynchronously sync with MongoDB database backend
    try {
      fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanP,
          password: extraData.password?.trim() || '',
          course: cleanCourse,
          role: newUser.role
        })
      }).catch(() => {});
    } catch {}

    saveUserProgress(newUser.id, {
      completedTopicIds: [],
      quizScores: {},
      bugsSolvedIds: [],
      compilerRunsCount: 0,
      bookmarkedTopicIds: [],
      streakDays: 1,
      lastActiveDate: new Date().toISOString().split('T')[0],
      milestonesUnlocked: []
    });

    return { success: true, user: newUser };
  } catch (err: any) {
    return { success: false, error: err.message || 'Registration failed.' };
  }
}

export function loginOrRegisterWithPhoneOtp(
  phone: string,
  extraData?: { name?: string; email?: string; course?: string; password?: string }
): { success: boolean; user?: User; error?: string } {
  try {
    const cleanP = cleanPhone(phone);
    if (cleanP.length < 10) {
      return { success: false, error: 'Please enter a valid 10-digit mobile number.' };
    }

    const users = getAllUsers();
    let user = users.find(u => cleanPhone(u.phone) === cleanP);

    if (user) {
      // User exists, update if extra details provided
      if (extraData?.name && (!user.name || user.name.startsWith('Student'))) {
        user.name = extraData.name.trim();
      }
      if (extraData?.email && (!user.email || user.email.includes('@cguru.app'))) {
        user.email = extraData.email.trim();
      }
      if (extraData?.course && !user.course) {
        user.course = extraData.course;
      }
      saveAllUsers(users);
      setActiveUser(user);
      return { success: true, user };
    }

    // New User registration via OTP
    const cleanName = extraData?.name?.trim() || `Student ${cleanP.slice(-4)}`;
    const cleanEmail = extraData?.email?.trim().toLowerCase() || `${cleanP}@cguru.app`;
    const cleanCourse = extraData?.course || 'Complete C Programming Masterclass (Zero to Hero)';

    const newUser: User = {
      id: `user_${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      phone: cleanP,
      password: extraData?.password?.trim() || '',
      course: cleanCourse,
      avatarSeed: cleanName.toLowerCase().replace(/\s+/g, '_'),
      createdAt: new Date().toISOString().split('T')[0],
      role: 'student',
      isAdmin: false,
      isSubscribed: false,
      subscriptionPlan: 'Free Trial'
    };

    users.push(newUser);
    saveAllUsers(users);
    setActiveUser(newUser);

    saveUserProgress(newUser.id, {
      completedTopicIds: [],
      quizScores: {},
      bugsSolvedIds: [],
      compilerRunsCount: 0,
      bookmarkedTopicIds: [],
      streakDays: 1,
      lastActiveDate: new Date().toISOString().split('T')[0],
      milestonesUnlocked: []
    });

    return { success: true, user: newUser };
  } catch (err: any) {
    return { success: false, error: err.message || 'Authentication error.' };
  }
}

export function setActiveUser(user: User | null): void {
  try {
    if (!user) {
      localStorage.removeItem(STORAGE_ACTIVE_USER_KEY);
    } else {
      localStorage.setItem(STORAGE_ACTIVE_USER_KEY, JSON.stringify(user));
    }
  } catch (err) {
    console.error('Failed to set active user:', err);
  }
}

export function isUserSubscribed(_user?: User | null): boolean {
  // Full Lifetime Access for all students
  return true;
}

export function saveAllUsers(users: User[]): void {
  try {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  } catch (err) {
    console.error('Failed to save users:', err);
  }
}

export function findUserByPhone(phone: string): User | null {
  const normalized = cleanPhone(phone);
  if (!normalized) return null;
  const users = getAllUsers();
  return users.find(u => cleanPhone(u.phone) === normalized) || null;
}

export function registerUserWithPhone(name: string, phone: string, email?: string, goal?: string): User {
  const users = getAllUsers();
  const normalizedPhone = cleanPhone(phone);
  const existing = users.find(u => cleanPhone(u.phone) === normalizedPhone);
  
  if (existing) {
    setActiveUser(existing);
    return existing;
  }

  const newUser: User = {
    id: `user_${Date.now()}`,
    name: name.trim(),
    phone: normalizedPhone,
    email: email?.trim() || `${normalizedPhone}@cguru.student`,
    avatarSeed: name.toLowerCase().replace(/\s+/g, '_'),
    createdAt: new Date().toISOString().split('T')[0],
    goal: goal || 'Master C Programming from Scratch to Advanced',
    isSubscribed: false,
    subscriptionPlan: 'Free Trial (Sample Chapter)'
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
  setActiveUser(newUser);

  // Initialize progress for this user
  saveUserProgress(newUser.id, {
    completedTopicIds: [],
    quizScores: {},
    bugsSolvedIds: [],
    compilerRunsCount: 0,
    bookmarkedTopicIds: [],
    streakDays: 1,
    lastActiveDate: new Date().toISOString().split('T')[0],
    milestonesUnlocked: []
  });

  return newUser;
}

export function loginUserWithPhone(phone: string): User | null {
  const found = findUserByPhone(phone);
  if (found) {
    setActiveUser(found);
    return found;
  }
  return null;
}

export function subscribeUser(userId: string, transactionId?: string): User | null {
  const users = getAllUsers();
  const idx = users.findIndex(u => u.id === userId);
  const now = new Date();
  // 12 Months = 365 Days
  const expiresAt = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);

  const txn = transactionId || `TXN_CGURU_${Date.now().toString().slice(-8)}`;

  if (idx !== -1) {
    users[idx] = {
      ...users[idx],
      isSubscribed: true,
      subscribedAt: now.toISOString(),
      subscriptionExpiresAt: expiresAt.toISOString(),
      subscriptionPlan: '12 Months All-Access (₹200)',
      transactionId: txn
    };
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
    setActiveUser(users[idx]);
    return users[idx];
  } else {
    // Check if active user matches
    const active = getActiveUser();
    if (active && active.id === userId) {
      const updated: User = {
        ...active,
        isSubscribed: true,
        subscribedAt: now.toISOString(),
        subscriptionExpiresAt: expiresAt.toISOString(),
        subscriptionPlan: '12 Months All-Access (₹200)',
        transactionId: txn
      };
      setActiveUser(updated);
      return updated;
    }
  }
  return null;
}

export function registerUser(name: string, email: string, goal?: string): User {
  return registerUserWithPhone(name, '9876543210', email, goal);
}

export function loginUser(email: string): User | null {
  const users = getAllUsers();
  const found = users.find(u => u.email?.toLowerCase() === email.toLowerCase());
  if (found) {
    setActiveUser(found);
    return found;
  }
  return null;
}

export function getUserProgress(userId: string): UserProgress {
  try {
    const raw = localStorage.getItem(`${STORAGE_PROGRESS_PREFIX}${userId}`);
    if (!raw) {
      const initial: UserProgress = {
        completedTopicIds: [],
        quizScores: {},
        bugsSolvedIds: [],
        compilerRunsCount: 0,
        bookmarkedTopicIds: [],
        streakDays: 1,
        lastActiveDate: new Date().toISOString().split('T')[0],
        milestonesUnlocked: []
      };
      saveUserProgress(userId, initial);
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveUserProgress(userId: string, progress: UserProgress): void {
  try {
    // Check milestones automatically
    const totalTopics = C_TOPICS.length;
    const progressPercent = Math.round((progress.completedTopicIds.length / totalTopics) * 100);

    const unlocked = [...progress.milestonesUnlocked];
    for (const m of MILESTONES) {
      if (progressPercent >= m.requiredProgress && !unlocked.includes(m.id)) {
        unlocked.push(m.id);
      }
    }
    progress.milestonesUnlocked = unlocked;

    localStorage.setItem(`${STORAGE_PROGRESS_PREFIX}${userId}`, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save progress:', err);
  }
}

// ---------------- BACKEND & MONGODB API HELPERS ----------------

export async function registerUserToBackendApi(data: {
  name: string;
  email: string;
  phone: string;
  password?: string;
  course?: string;
}): Promise<{ success: boolean; user?: User; error?: string; code?: string }> {
  try {
    const res = await fetch(buildApiUrl('/api/auth/register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const resData = await res.json();
    if (!res.ok || !resData.success) {
      return { success: false, error: resData.error || 'रजिस्ट्रेशन विफल रहा।', code: resData.code };
    }

    if (resData.sessionToken) {
      localStorage.setItem('cguru_session_token', resData.sessionToken);
    }

    const dbUser = resData.user;
    const clientUser: User = {
      id: dbUser.userId || dbUser.id || `CGURU-U${Date.now().toString().slice(-4)}`,
      name: dbUser.name,
      email: dbUser.email,
      phone: dbUser.phone,
      role: 'student',
      isAdmin: false,
      isSubscribed: Boolean(dbUser.isSubscribed),
      isBlocked: Boolean(dbUser.isBlocked),
      course: dbUser.course || 'Complete C Programming Masterclass',
      createdAt: dbUser.createdAt ? dbUser.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
      avatarSeed: dbUser.avatarSeed || dbUser.name.toLowerCase().replace(/\s+/g, '_'),
      subscriptionPlan: dbUser.subscriptionPlan || 'Free Trial'
    };

    const users = getAllUsers();
    const existingIdx = users.findIndex(u => (clientUser.phone && u.phone === clientUser.phone) || (clientUser.email && u.email === clientUser.email));
    if (existingIdx !== -1) {
      users[existingIdx] = clientUser;
    } else {
      users.push(clientUser);
    }
    saveAllUsers(users);
    setActiveUser(clientUser);

    return { success: true, user: clientUser };
  } catch {
    return registerUserWithPhoneOtp(data.phone, {
      name: data.name,
      email: data.email,
      password: data.password,
      course: data.course
    });
  }
}

export async function loginUserToBackendApi(
  identifier: string,
  password?: string
): Promise<{ success: boolean; user?: User; error?: string; code?: string }> {
  try {
    const res = await fetch(buildApiUrl('/api/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password })
    });
    const resData = await res.json();
    if (!res.ok || !resData.success) {
      return { success: false, error: resData.error || 'लॉगिन विफल रहा।', code: resData.code };
    }

    if (resData.sessionToken) {
      localStorage.setItem('cguru_session_token', resData.sessionToken);
    }

    const dbUser = resData.user;
    if (dbUser.isBlocked) {
      return {
        success: false,
        error: 'सुरक्षा अलर्ट: आपका खाता व्यवस्थापक (Admin) द्वारा ब्लॉक कर दिया गया है। एक्सेस प्रतिबंधित है।'
      };
    }

    const clientUser: User = {
      id: dbUser.userId || dbUser.id || `CGURU-U${Date.now().toString().slice(-4)}`,
      name: dbUser.name,
      email: dbUser.email,
      phone: dbUser.phone,
      role: 'student',
      isAdmin: false,
      isSubscribed: Boolean(dbUser.isSubscribed),
      isBlocked: Boolean(dbUser.isBlocked),
      course: dbUser.course || 'Complete C Programming Masterclass',
      createdAt: dbUser.createdAt ? dbUser.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
      avatarSeed: dbUser.avatarSeed || dbUser.name.toLowerCase().replace(/\s+/g, '_'),
      subscriptionPlan: dbUser.subscriptionPlan || 'Free Trial'
    };

    const users = getAllUsers();
    const existingIdx = users.findIndex(u => (clientUser.phone && u.phone === clientUser.phone) || (clientUser.email && u.email === clientUser.email));
    if (existingIdx !== -1) {
      users[existingIdx] = clientUser;
    } else {
      users.push(clientUser);
    }
    saveAllUsers(users);
    setActiveUser(clientUser);

    return { success: true, user: clientUser };
  } catch {
    return loginUserWithPhoneOtp(identifier);
  }
}

export async function resetUserPasswordBackendApi(data: {
  phone: string;
  otp: string;
  verificationToken?: string;
  newPassword: string;
  confirmPassword: string;
  lang?: string;
}): Promise<{ success: boolean; message?: string; error?: string }> {
  try {
    const res = await fetch(buildApiUrl('/api/auth/reset-password'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const resData = await res.json().catch(() => null);
    if (!res.ok || !resData?.success) {
      return { success: false, error: resData?.error || 'पासवर्ड रीसेट विफल रहा।' };
    }
    return { success: true, message: resData.message };
  } catch (err: any) {
    return { success: false, error: err.message || 'Network error connecting to reset password service.' };
  }
}

export function toggleBlockUser(
  userId: string,
  block: boolean,
  reason?: string,
  adminToken?: string
): { success: boolean; users: User[] } {
  const users = getAllUsers();
  const updated = users.map(u => {
    if (u.id === userId || u.phone === userId) {
      return {
        ...u,
        isBlocked: block,
        blockedAt: block ? new Date().toISOString() : undefined,
        blockedReason: block ? (reason || 'Admin block') : undefined
      };
    }
    return u;
  });

  saveAllUsers(updated);

  if (adminToken) {
    fetch(buildApiUrl('/api/admin/users/block'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({ userId, isBlocked: block, reason })
    }).catch(() => {});
  }

  return { success: true, users: updated };
}

export function toggleUserSubscription(userId: string, grant: boolean, adminToken?: string): User | null {
  const users = getAllUsers();
  const idx = users.findIndex(u => u.id === userId);
  if (idx === -1) return null;
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000);

  users[idx] = {
    ...users[idx],
    isSubscribed: grant,
    subscribedAt: grant ? now.toISOString() : undefined,
    subscriptionExpiresAt: grant ? expiresAt.toISOString() : undefined,
    subscriptionPlan: grant ? '12 Months All-Access (Granted by Admin)' : 'Free Trial'
  };

  saveAllUsers(users);

  if (adminToken) {
    fetch(buildApiUrl('/api/admin/users/subscription'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({ userId, isSubscribed: grant })
    }).catch(() => {});
  }

  return users[idx];
}

export function deleteUser(userId: string, adminToken?: string): boolean {
  const users = getAllUsers();
  const filtered = users.filter(u => u.id !== userId);
  saveAllUsers(filtered);

  if (adminToken) {
    fetch(buildApiUrl('/api/admin/users/delete'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({ userId })
    }).catch(() => {});
  }

  return true;
}

export async function fetchRemoteUsers(adminToken: string): Promise<User[]> {
  if (!adminToken) return [];
  try {
    const res = await fetch(buildApiUrl('/api/admin/users'), {
      headers: {
        Authorization: `Bearer ${adminToken}`
      }
    });
    if (!res.ok) return [];
    const data = await res.json();
    if (data.success && Array.isArray(data.users)) {
      return data.users.map((dbUser: any) => ({
        id: dbUser.userId || dbUser.id || `user_${dbUser.phone}`,
        name: dbUser.name,
        email: dbUser.email,
        phone: dbUser.phone,
        role: dbUser.role || 'student',
        isAdmin: Boolean(dbUser.isAdmin),
        isSubscribed: Boolean(dbUser.isSubscribed),
        isBlocked: Boolean(dbUser.isBlocked),
        blockedAt: dbUser.blockedAt,
        blockedReason: dbUser.blockedReason,
        course: dbUser.course || 'Complete C Programming Masterclass',
        createdAt: dbUser.createdAt ? dbUser.createdAt.split('T')[0] : '2026-04-01',
        avatarSeed: dbUser.avatarSeed || 'student'
      }));
    }
  } catch {}
  return [];
}

export async function getDatabaseStatusApi(adminToken: string): Promise<{
  connected: boolean;
  provider: 'mongodb' | 'local_fallback';
  totalUsers: number;
  totalUsersCount?: number;
  activeUsers: number;
  blockedUsers: number;
  dbName: string;
  uriMasked: string;
  pingMs?: number;
  error?: string;
} | null> {
  if (!adminToken) return null;
  try {
    const res = await fetch(buildApiUrl('/api/database/status'), {
      headers: {
        Authorization: `Bearer ${adminToken}`
      }
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.success && data.database) {
      return data.database;
    }
  } catch {}
  return null;
}

export const fetchMongoDatabaseStatus = getDatabaseStatusApi;

export async function connectMongoDatabaseApi(
  uri: string,
  dbName: string = 'cguru_database',
  adminToken?: string
): Promise<{ success: boolean; message: string; pingMs?: number; syncedUsers?: number; error?: string }> {
  if (!adminToken) {
    return { success: false, message: 'Admin authorization required.' };
  }
  try {
    const res = await fetch(buildApiUrl('/api/database/connect'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({ uri, dbName })
    });
    const data = await res.json();
    if (!res.ok || !data.success) {
      return { success: false, message: data.error || 'Connection failed' };
    }
    return {
      success: true,
      message: data.message,
      pingMs: data.pingMs,
      syncedUsers: data.syncedUsers
    };
  } catch (err: any) {
    return { success: false, message: err.message || 'Network request failed' };
  }
}

export async function fetchSingleUserMongoDetail(userId: string, adminToken: string): Promise<any | null> {
  if (!adminToken) return null;
  try {
    const res = await fetch(buildApiUrl(`/api/admin/users/detail/${encodeURIComponent(userId)}`), {
      headers: {
        Authorization: `Bearer ${adminToken}`
      }
    });
    const data = await res.json();
    if (data.success && data.user) {
      return data.user;
    }
  } catch {}
  return null;
}

export async function syncUsersToMongoApi(adminToken: string): Promise<{ success: boolean; message: string; totalUsers?: number }> {
  if (!adminToken) return { success: false, message: 'Admin authorization required.' };
  try {
    const res = await fetch(buildApiUrl('/api/admin/users/sync'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      }
    });
    const data = await res.json();
    return {
      success: Boolean(data.success),
      message: data.message || 'Sync completed',
      totalUsers: data.totalUsers
    };
  } catch (err: any) {
    return { success: false, message: err.message || 'Sync failed' };
  }
}

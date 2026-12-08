import React, { useState, useRef, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  Smartphone,
  Mail,
  Github,
  Database,
  Users,
  Download,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  LogOut,
  ArrowLeft,
  Search,
  UserX,
  UserCheck,
  Crown,
  Trash2,
  ShieldAlert,
  Server,
  Zap,
  Globe,
  Moon,
  Sun,
  X,
  Copy,
  Check,
  Edit3
} from 'lucide-react';
import { buildApiUrl } from '../utils/apiBase';
import { sendOtpApi, getStoredVerificationToken } from '../utils/authApi';

interface AdminPortalPageProps {
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  lang: string;
  setLang: (lang: string) => void;
  onExitToSite: () => void;
}

type AdminTab = 'github' | 'students' | 'database';

export const AdminPortalPage: React.FC<AdminPortalPageProps> = ({
  isDark,
  setIsDark,
  lang,
  setLang,
  onExitToSite
}) => {
  const isHi = lang !== 'en';

  // Admin session token held strictly in memory / per-tab sessionStorage (never localStorage)
  const [adminToken, setAdminToken] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem('cguru_admin_session_tok') || null;
    } catch {
      return null;
    }
  });
  const [activeTab, setActiveTab] = useState<AdminTab>('github');

  // Admin Dual-Verification Auth Gate State
  const [phoneInput, setPhoneInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [otpStep, setOtpStep] = useState<'credentials' | 'otp'>('credentials');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [verificationToken, setVerificationToken] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(0);
  const [isAuthBusy, setIsAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // GitHub 1-Click Upload State (repo name is non-sensitive; PAT is never persisted)
  const [repoInput, setRepoInput] = useState(() => {
    try {
      return localStorage.getItem('cguru_admin_last_repo') || 'c-guru';
    } catch {
      return 'c-guru';
    }
  });
  const [ghTokenInput, setGhTokenInput] = useState('');
  const [hasServerGhToken, setHasServerGhToken] = useState(false);
  const [commitMsgInput, setCommitMsgInput] = useState('');
  const [isPushingGitHub, setIsPushingGitHub] = useState(false);
  const [pushStatusText, setPushStatusText] = useState<string | null>(null);
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const [ghError, setGhError] = useState<string | null>(null);
  const [ghSuccess, setGhSuccess] = useState<{ message: string; repoUrl: string; filesCount?: number } | null>(null);
  const [copiedPatUrl, setCopiedPatUrl] = useState(false);

  // Students Management State
  const [usersList, setUsersList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [studentNotice, setStudentNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Database & Backend State
  const [dbStatus, setDbStatus] = useState<any>(null);
  const [isLoadingDb, setIsLoadingDb] = useState(false);
  const [dbUriInput, setDbUriInput] = useState('');
  const [dbNameInput, setDbNameInput] = useState('cguru_database');
  const [isConnectingDb, setIsConnectingDb] = useState(false);
  const [dbNotice, setDbNotice] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [remoteBackendUrl, setRemoteBackendUrl] = useState(() => {
    try {
      return localStorage.getItem('cguru_backend_api_url') || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  useEffect(() => {
    if (adminToken) {
      loadDatabaseStatus(adminToken);
      loadStudents(adminToken);
      fetch(buildApiUrl('/api/github/config'), {
        headers: { 'x-admin-token': adminToken }
      })
        .then(r => r.json())
        .then(d => {
          if (d?.success && d.hasServerToken) setHasServerGhToken(true);
        })
        .catch(() => {});
    }
  }, [adminToken]);

  const cleanPhoneDigits = phoneInput.replace(/\D/g, '').slice(-10);
  const cleanEmail = emailInput.trim().toLowerCase();

  // Step 1: Send Admin OTP (strictly validates phone + email on server)
  const handleSendAdminOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);

    if (cleanPhoneDigits.length !== 10 || !cleanEmail.includes('@')) {
      setAuthError(
        isHi
          ? 'कृपया सही 10-अंकों का एडमिन मोबाइल नंबर और एडमिन ईमेल आईडी दोनों दर्ज करें।'
          : 'Please enter both the authorized 10-digit Admin mobile number and email address.'
      );
      return;
    }

    setIsAuthBusy(true);
    try {
      const res = await sendOtpApi(cleanPhoneDigits, 'admin', lang, cleanEmail);
      setIsAuthBusy(false);

      if (!res.success) {
        setAuthError(res.error || res.message || (isHi ? 'एडमिन सत्यापन अस्वीकृत।' : 'Admin verification denied.'));
        return;
      }

      const token = res.verificationToken || getStoredVerificationToken(cleanPhoneDigits, 'admin') || null;
      setVerificationToken(token);
      setOtpStep('otp');
      setOtpDigits(['', '', '', '', '', '']);
      setCountdown(60);
      setAuthNotice(
        res.message ||
          (isHi
            ? `WhatsApp पर एडमिन OTP भेजा गया (+91 ${cleanPhoneDigits})`
            : `Admin OTP sent via WhatsApp (+91 ${cleanPhoneDigits})`)
      );
      setTimeout(() => otpRefs.current[0]?.focus(), 120);
    } catch (err: any) {
      setIsAuthBusy(false);
      setAuthError(err.message || (isHi ? 'OTP भेजने में त्रुटि।' : 'Failed to send OTP.'));
    }
  };

  // Step 2: Verify OTP & Unlock Admin Session in memory
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);

    const fullOtp = otpDigits.join('').trim();
    if (fullOtp.length < 4) {
      setAuthError(isHi ? 'कृपया 6-अंकों का OTP दर्ज करें।' : 'Please enter the 6-digit OTP.');
      return;
    }

    setIsAuthBusy(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: cleanPhoneDigits,
          email: cleanEmail,
          otp: fullOtp,
          verificationToken,
          lang
        })
      });

      const data = await res.json().catch(() => null);
      setIsAuthBusy(false);

      if (!res.ok || !data?.success || !data?.adminSessionToken) {
        setAuthError(
          data?.error ||
            (isHi ? 'अमान्य OTP या अनधिकृत एडमिन क्रेडेंशियल्स।' : 'Invalid OTP or unauthorized admin credentials.')
        );
        return;
      }

      try {
        sessionStorage.setItem('cguru_admin_session_tok', data.adminSessionToken);
      } catch {}
      setAdminToken(data.adminSessionToken);
      setVerificationToken(null);
      setOtpDigits(['', '', '', '', '', '']);
      setAuthNotice(null);
    } catch (err: any) {
      setIsAuthBusy(false);
      setAuthError(err.message || (isHi ? 'लॉगिन त्रुटि।' : 'Login request failed.'));
    }
  };

  const handleOtpDigitChange = (index: number, value: string) => {
    if (value.length > 1) {
      const pasted = value.replace(/\D/g, '').slice(0, 6);
      if (pasted.length > 0) {
        const next = ['', '', '', '', '', ''];
        for (let i = 0; i < 6; i++) next[i] = pasted[i] || '';
        setOtpDigits(next);
        otpRefs.current[Math.min(pasted.length, 5)]?.focus();
        return;
      }
    }
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleLockPortal = () => {
    try {
      sessionStorage.removeItem('cguru_admin_session_tok');
    } catch {}
    setAdminToken(null);
    setVerificationToken(null);
    setOtpStep('credentials');
    setOtpDigits(['', '', '', '', '', '']);
    setGhTokenInput('');
    setUsersList([]);
    setDbStatus(null);
  };

  // GitHub 1-Click Replace (Direct Browser -> GitHub REST API with clean project bundle via GET)
  const handleGitHubPush = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setGhError(null);
    setGhSuccess(null);

    const rawRepo = repoInput.trim();
    const cleanToken = ghTokenInput.trim();
    const commitMessage =
      commitMsgInput.trim() ||
      `Deploy C-Guru clean update (${new Date().toISOString().split('T')[0]})`;

    if (!rawRepo || (!cleanToken && !hasServerGhToken)) {
      setGhError(
        isHi
          ? 'कृपया GitHub रिपॉजिटरी नाम/लिंक और Personal Access Token दर्ज करें।'
          : 'Please enter both the GitHub repository and Personal Access Token.'
      );
      return;
    }

    try {
      localStorage.setItem('cguru_admin_last_repo', rawRepo);
    } catch {}

    setIsPushingGitHub(true);
    setPushStatusText(isHi ? 'GitHub टोकन सत्यापित हो रहा है...' : 'Validating GitHub token...');

    try {
      // Fallback to server-side push ONLY when no client token was entered and server token is configured
      if (!cleanToken && hasServerGhToken) {
        const res = await fetch(buildApiUrl('/api/github/push'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-token': adminToken
          },
          body: JSON.stringify({
            repo: rawRepo,
            token: '',
            replace: true,
            commitMessage
          })
        });
        const rawText = await res.text();
        let data: any = null;
        try {
          data = rawText ? JSON.parse(rawText) : null;
        } catch {
          data = null;
        }
        if (res.ok && data?.success) {
          setGhSuccess({ message: data.message, repoUrl: data.repoUrl, filesCount: data.filesCount });
        } else {
          setGhError(data?.error || (isHi ? `GitHub अपलोड त्रुटि (HTTP ${res.status})` : `Failed to push (HTTP ${res.status}).`));
        }
        return;
      }

      // Direct Browser -> GitHub CORS API flow (never sends GitHub token through proxies)
      const ghHeaders: Record<string, string> = {
        Authorization: `Bearer ${cleanToken}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
      };

      const userRes = await fetch('https://api.github.com/user', { headers: ghHeaders });
      if (!userRes.ok) {
        if (userRes.status === 401) {
          setGhError(
            isHi
              ? 'GitHub Token अमान्य है! कृपया "नया टोकन बनाएं ↗" से नया टोकन बनाकर पेस्ट करें।'
              : 'GitHub Token is invalid! Please generate a new token and paste it.'
          );
          return;
        }
        const uErr: any = await userRes.json().catch(() => ({}));
        setGhError(uErr.message || `GitHub authentication failed (${userRes.status})`);
        return;
      }

      const authUserData: any = await userRes.json();
      const rawScopes = userRes.headers.get('x-oauth-scopes');
      const oauthScopes = (rawScopes || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      if (rawScopes !== null && !oauthScopes.includes('repo') && !oauthScopes.includes('public_repo')) {
        setGhError(
          isHi
            ? `आपके GitHub Token (${authUserData.login}) में "repo" परमिशन नहीं है! (मिली परमिशन: ${oauthScopes.length ? oauthScopes.join(', ') : 'कोई नहीं'}). कृपया "नया टोकन बनाएं ↗" लिंक पर क्लिक कर नया Classic Token बनाएं (उसमें "repo" बॉक्स पहले से टिक रहता है)।`
            : `Your GitHub Token (${authUserData.login}) is missing the "repo" scope (found: ${oauthScopes.length ? oauthScopes.join(', ') : 'none'}). Click "Generate Token ↗" above where "repo" is pre-selected.`
        );
        return;
      }

      // Parse owner & repo from URL, owner/repo, or bare repo name
      const cleanedInput = rawRepo.replace(/\s+/g, '').replace(/\/+$/, '');
      let cleanOwner = '';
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
        cleanOwner = authUserData.login;
        cleanRepo = cleanedInput.replace(/\.git$/i, '') || 'c-guru';
      }

      setPushStatusText(
        isHi ? `रिपॉजिटरी (${cleanOwner}/${cleanRepo}) जांची जा रही है...` : `Checking ${cleanOwner}/${cleanRepo}...`
      );

      let defaultBranch = 'main';
      const repoRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}`, { headers: ghHeaders });

      if (repoRes.status === 404) {
        if (cleanOwner.toLowerCase() !== String(authUserData.login || '').toLowerCase()) {
          setGhError(
            isHi
              ? `रिपॉजिटरी "${cleanOwner}/${cleanRepo}" नहीं मिली। आपका टोकन "${authUserData.login}" अकाउंट का है — कृपया केवल रिपॉजिटरी का नाम (जैसे ${cleanRepo}) लिखें।`
              : `Repository "${cleanOwner}/${cleanRepo}" not found. Your token belongs to "${authUserData.login}" — enter just "${cleanRepo}".`
          );
          return;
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
          setGhError(
            isHi
              ? `नई रिपॉजिटरी नहीं बन सकी (${cErr.message || createRes.status})। पक्का करें कि टोकन में "repo" परमिशन टिक है।`
              : `Could not create repo (${cErr.message || createRes.status}). Ensure "repo" scope is checked.`
          );
          return;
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
          setGhError(
            isHi
              ? `टोकन यूजर (${authUserData.login}) के पास ${cleanOwner}/${cleanRepo} में Push की अनुमति नहीं है।`
              : `Token user (${authUserData.login}) lacks push permission on ${cleanOwner}/${cleanRepo}.`
          );
          return;
        }
        if (repoData.private && rawScopes !== null && !oauthScopes.includes('repo')) {
          setGhError(
            isHi
              ? `यह प्राइवेट रिपॉजिटरी है — टोकन में पूरा "repo" स्कोप टिक होना ज़रूरी है।`
              : `Private repository requires full "repo" scope on your Classic token.`
          );
          return;
        }
      } else {
        const rErr: any = await repoRes.json().catch(() => ({}));
        setGhError(`GitHub repository check failed (${repoRes.status}): ${rErr.message || 'Unknown error'}`);
        return;
      }

      // Initialize repo if empty (no branches/commits yet)
      let parentCommitSha: string | null = null;
      const refUrl = `https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/refs/heads/${defaultBranch}`;
      let refRes = await fetch(refUrl, { headers: ghHeaders });

      if (refRes.status === 404 || refRes.status === 409) {
        const initRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/contents/README.md`, {
          method: 'PUT',
          headers: ghHeaders,
          body: JSON.stringify({
            message: 'Initialize repository',
            content: btoa('# C-Guru\n'),
            branch: defaultBranch
          })
        });
        if (!initRes.ok) {
          const initErr: any = await initRes.json().catch(() => ({}));
          setGhError(
            isHi
              ? `रिपॉजिटरी (${cleanOwner}/${cleanRepo}) में लिखने की अनुमति नहीं मिली (${initErr.message || initRes.status})। कृपया "नया टोकन बनाएं ↗" से Classic Token ("repo" टिक सहित) बनाएं।`
              : `Write access denied on ${cleanOwner}/${cleanRepo} (${initErr.message || initRes.status}). Create a Classic Token with "repo" checked.`
          );
          return;
        }
        await new Promise((r) => setTimeout(r, 1000));
        refRes = await fetch(refUrl, { headers: ghHeaders });
      }

      if (refRes.ok) {
        const refData: any = await refRes.json();
        parentCommitSha = refData.object?.sha || null;
      }

      setPushStatusText(isHi ? 'प्रोजेक्ट फाइलें तैयार की जा रही हैं...' : 'Fetching clean project bundle...');
      const bundleRes = await fetch(buildApiUrl('/api/admin/project-bundle'), {
        headers: { 'x-admin-token': adminToken }
      });
      const bundleRaw = await bundleRes.text();
      let bundleData: any = null;
      try {
        bundleData = bundleRaw ? JSON.parse(bundleRaw) : null;
      } catch {
        bundleData = null;
      }

      if (!bundleRes.ok || !bundleData?.success || !Array.isArray(bundleData.files)) {
        setGhError(
          bundleData?.error ||
            (isHi
              ? `प्रोजेक्ट फाइलें लोड नहीं हो सकीं (HTTP ${bundleRes.status})। कृपया पेज रिफ्रेश कर पुनः प्रयास करें।`
              : `Could not load project bundle (HTTP ${bundleRes.status}). Please refresh and sign in again.`)
        );
        return;
      }

      const canPushWorkflows = oauthScopes.includes('workflow');
      const files: { path: string; encoding: 'base64' | 'utf8'; content: string }[] = (
        bundleData.files as { path: string; encoding: 'base64' | 'utf8'; content: string }[]
      ).filter((f) => canPushWorkflows || !f.path.startsWith('.github/workflows/'));
      const binaryFiles = files.filter((f) => f.encoding === 'base64');
      const textFiles = files.filter((f) => f.encoding !== 'base64');
      const treeItems: any[] = textFiles.map((f) => ({
        path: f.path,
        mode: '100644',
        type: 'blob',
        content: f.content
      }));

      setPushStatusText(
        isHi
          ? `मीडिया/इमेज फाइलें अपलोड हो रही हैं (${binaryFiles.length})...`
          : `Uploading media blobs (${binaryFiles.length})...`
      );

      for (const bFile of binaryFiles) {
        const blobRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/blobs`, {
          method: 'POST',
          headers: ghHeaders,
          body: JSON.stringify({ content: bFile.content, encoding: 'base64' })
        });
        if (!blobRes.ok) {
          const bErr: any = await blobRes.json().catch(() => ({}));
          if (blobRes.status === 404 || blobRes.status === 403) {
            setGhError(
              isHi
                ? `GitHub (${cleanOwner}/${cleanRepo}) पर लिखने की अनुमति नहीं मिली (${bErr.message || blobRes.status})। टोकन अकाउंट: "${authUserData.login}"। यदि Fine-grained token उपयोग कर रहे हैं तो "Contents: Read and write" चुनें, या "नया टोकन बनाएं ↗" से Classic Token ("repo" टिक सहित) बनाएं।`
                : `Write permission denied on ${cleanOwner}/${cleanRepo} (${bErr.message || blobRes.status}) for account "${authUserData.login}". For Fine-grained tokens enable "Contents: Read and write", or generate a Classic token with "repo" checked.`
            );
            return;
          }
          setGhError(`File upload failed (${bFile.path}): ${bErr.message || blobRes.status}`);
          return;
        }
        const blobData: any = await blobRes.json();
        treeItems.push({ path: bFile.path, mode: '100644', type: 'blob', sha: blobData.sha });
      }

      setPushStatusText(isHi ? 'GitHub पर कोड सेव व कमिट हो रहा है...' : 'Creating Git tree & commit...');

      const treeRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/trees`, {
        method: 'POST',
        headers: ghHeaders,
        body: JSON.stringify({ tree: treeItems })
      });

      if (!treeRes.ok) {
        const treeErr: any = await treeRes.json().catch(() => ({}));
        if (treeRes.status === 404 || treeRes.status === 403) {
          setGhError(
            isHi
              ? `GitHub (${cleanOwner}/${cleanRepo}) पर Push अनुमति नहीं मिली (${treeErr.message || treeRes.status})। कृपया "नया टोकन बनाएं ↗" से Classic Token ("repo" टिक सहित) बनाएं।`
              : `Push permission denied on ${cleanOwner}/${cleanRepo} (${treeErr.message || treeRes.status}). Generate a Classic token with "repo" checked.`
          );
          return;
        }
        setGhError(`Git tree error (${cleanOwner}/${cleanRepo}): ${treeErr.message || treeRes.status}`);
        return;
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
        setGhError(`Commit error (${cleanOwner}/${cleanRepo}): ${cErr.message || commitRes.status}`);
        return;
      }

      const newCommit: any = await commitRes.json();
      const patchRes = await fetch(
        `https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/refs/heads/${defaultBranch}`,
        {
          method: 'PATCH',
          headers: ghHeaders,
          body: JSON.stringify({ sha: newCommit.sha, force: true })
        }
      );

      if (!patchRes.ok) {
        const createRefRes = await fetch(`https://api.github.com/repos/${cleanOwner}/${cleanRepo}/git/refs`, {
          method: 'POST',
          headers: ghHeaders,
          body: JSON.stringify({ ref: `refs/heads/${defaultBranch}`, sha: newCommit.sha })
        });
        if (!createRefRes.ok) {
          const refErr: any = await createRefRes.json().catch(() => ({}));
          setGhError(`Branch update error (${cleanOwner}/${cleanRepo}): ${refErr.message || createRefRes.status}`);
          return;
        }
      }

      setGhSuccess({
        message: isHi
          ? '🎉 पूरा प्रोजेक्ट सफलतापूर्वक GitHub पर अपलोड व रिप्लेस हो गया!'
          : '🎉 Project cleanly uploaded & replaced on GitHub!',
        repoUrl: `https://github.com/${cleanOwner}/${cleanRepo}`,
        filesCount: files.length
      });
    } catch (err: any) {
      setGhError(err.message || (isHi ? 'नेटवर्क त्रुटि।' : 'Network error.'));
    } finally {
      setIsPushingGitHub(false);
      setPushStatusText(null);
    }
  };

  // Authenticated ZIP download
  const handleDownloadZip = async () => {
    if (!adminToken) return;
    setGhError(null);
    setIsDownloadingZip(true);
    try {
      const res = await fetch(buildApiUrl('/api/export/download-zip'), {
        headers: {
          'x-admin-token': adminToken
        }
      });
      if (!res.ok) {
        const err = await res.json().catch(() => null);
        throw new Error(err?.error || (isHi ? 'ZIP डाउनलोड विफल रहा।' : 'ZIP download failed.'));
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'c-guru-codebase.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      setGhError(err.message || (isHi ? 'ZIP डाउनलोड त्रुटि।' : 'Download failed.'));
    } finally {
      setIsDownloadingZip(false);
    }
  };

  // Students Operations
  const loadStudents = async (tokenOverride?: string) => {
    const token = tokenOverride || adminToken;
    if (!token) return;
    setIsLoadingUsers(true);
    try {
      const res = await fetch(buildApiUrl('/api/admin/users'), {
        headers: { 'x-admin-token': token }
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && Array.isArray(data.users)) {
        setUsersList(data.users);
      }
    } catch {
      // handled gracefully
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const handleToggleBlock = async (userId: string, currentlyBlocked: boolean, name: string) => {
    if (!adminToken) return;
    setActionLoadingId(userId);
    setStudentNotice(null);
    const nextBlocked = !currentlyBlocked;
    try {
      const res = await fetch(buildApiUrl('/api/admin/users/block'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken
        },
        body: JSON.stringify({
          userId,
          isBlocked: nextBlocked,
          reason: nextBlocked ? 'Admin block' : undefined
        })
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setUsersList(prev =>
          prev.map(u => ((u.userId === userId || u.id === userId || u.phone === userId) ? { ...u, isBlocked: nextBlocked } : u))
        );
        setStudentNotice({
          type: 'success',
          text: nextBlocked
            ? `🚫 "${name}" को ब्लॉक कर दिया गया।`
            : `✅ "${name}" को अनब्लॉक कर दिया गया।`
        });
      } else {
        setStudentNotice({ type: 'error', text: data?.error || 'Action failed.' });
      }
    } catch (err: any) {
      setStudentNotice({ type: 'error', text: err.message });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleTogglePro = async (userId: string, currentlySub: boolean, name: string) => {
    if (!adminToken) return;
    setActionLoadingId(userId);
    setStudentNotice(null);
    const nextSub = !currentlySub;
    try {
      const res = await fetch(buildApiUrl('/api/admin/users/subscription'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken
        },
        body: JSON.stringify({ userId, isSubscribed: nextSub })
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setUsersList(prev =>
          prev.map(u => ((u.userId === userId || u.id === userId || u.phone === userId) ? { ...u, isSubscribed: nextSub } : u))
        );
        setStudentNotice({
          type: 'success',
          text: nextSub ? `⭐ "${name}" को प्रो एक्सेस मिला।` : `"${name}" को फ्री प्लान में बदला गया।`
        });
      }
    } catch (err: any) {
      setStudentNotice({ type: 'error', text: err.message });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteUser = async (userId: string, name: string) => {
    if (!adminToken) return;
    setActionLoadingId(userId);
    setConfirmDeleteId(null);
    setStudentNotice(null);
    try {
      const res = await fetch(buildApiUrl('/api/admin/users/delete'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken
        },
        body: JSON.stringify({ userId })
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setUsersList(prev => prev.filter(u => u.userId !== userId && u.id !== userId && u.phone !== userId));
        setStudentNotice({ type: 'success', text: `छात्र "${name}" का रिकॉर्ड हटा दिया गया।` });
      }
    } catch (err: any) {
      setStudentNotice({ type: 'error', text: err.message });
    } finally {
      setActionLoadingId(null);
    }
  };

  // Database Status & Connect
  const loadDatabaseStatus = async (tokenOverride?: string) => {
    const token = tokenOverride || adminToken;
    if (!token) return;
    setIsLoadingDb(true);
    try {
      const res = await fetch(buildApiUrl('/api/database/status'), {
        headers: { 'x-admin-token': token }
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success && data.database) {
        setDbStatus(data.database);
        if (data.database.uriMasked && !dbUriInput) {
          setDbUriInput(data.database.uriMasked);
        }
      }
    } catch {
      // handled gracefully
    } finally {
      setIsLoadingDb(false);
    }
  };

  const handleConnectDatabase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !dbUriInput.trim()) return;
    setIsConnectingDb(true);
    setDbNotice(null);
    try {
      const res = await fetch(buildApiUrl('/api/database/connect'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken
        },
        body: JSON.stringify({ uri: dbUriInput.trim(), dbName: dbNameInput.trim() || 'cguru_database' })
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setDbNotice({ type: 'success', text: data.message });
        await loadDatabaseStatus(adminToken);
      } else {
        setDbNotice({ type: 'error', text: data?.error || 'Connection failed.' });
      }
    } catch (err: any) {
      setDbNotice({ type: 'error', text: err.message || 'Network error.' });
    } finally {
      setIsConnectingDb(false);
    }
  };

  const handleSaveBackendUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = remoteBackendUrl.trim().replace(/\/+$/, '');
    if (clean) {
      localStorage.setItem('cguru_backend_api_url', clean);
      setRemoteBackendUrl(clean);
      setDbNotice({ type: 'success', text: `Remote backend saved: ${clean}` });
    } else {
      localStorage.removeItem('cguru_backend_api_url');
      setRemoteBackendUrl('');
      setDbNotice({ type: 'info', text: 'Same-domain backend mode restored.' });
    }
  };

  const filteredUsers = usersList.filter(u => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      (u.name && u.name.toLowerCase().includes(q)) ||
      (u.email && u.email.toLowerCase().includes(q)) ||
      (u.phone && String(u.phone).includes(q)) ||
      (u.userId && u.userId.toLowerCase().includes(q))
    );
  });

  // ------------------------------------------------------------------
  // VIEW 1: DUAL-VERIFIED ADMIN AUTH GATE (Locked until OTP verified)
  // ------------------------------------------------------------------
  if (!adminToken) {
    return (
      <div
        className={`min-h-screen flex flex-col justify-between p-4 sm:p-6 transition-colors ${
          isDark ? 'bg-[#0E1117] text-white' : 'bg-[#F2F4EC] text-[#17231C]'
        }`}
      >
        <div className="max-w-lg w-full mx-auto flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={onExitToSite}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
              isDark
                ? 'bg-[#161B22] border-[#2B313F] text-slate-300 hover:text-white'
                : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isHi ? 'मुख्य वेबसाइट पर जाएं' : 'Back to Website'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(isHi ? 'en' : 'hi')}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                isDark ? 'bg-[#161B22] border-[#2B313F] text-slate-300' : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
            >
              <Globe className={`w-3.5 h-3.5 ${isDark ? 'text-blue-500' : 'text-[#AD5228]'}`} />
              <span>{isHi ? 'EN' : 'हिंदी'}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              className={`p-1.5 rounded-xl border cursor-pointer ${
                isDark ? 'bg-[#161B22] border-[#2B313F] text-amber-400' : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="max-w-md w-full mx-auto my-auto py-8">
          <div
            className={`rounded-2xl border p-6 sm:p-8 shadow-2xl space-y-5 ${
              isDark ? 'bg-[#151922] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${
                isDark
                  ? 'bg-blue-600/15 border-blue-500/30 text-blue-500'
                  : 'bg-[#3E5D4C] border-[#2C4437] text-[#FAFBF7]'
              }`}>
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold tracking-tight">
                  {isHi ? 'C-Guru प्राइवेट एडमिन पोर्टल' : 'C-Guru Private Admin Portal'}
                </h1>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                  {isHi
                    ? 'GitHub डिप्लॉय, डेटाबेस और छात्र प्रबंधन (केवल एडमिन)'
                    : 'GitHub Deploy, Database & Student Control'}
                </p>
              </div>
            </div>

            <div
              className={`p-3 rounded-xl border text-[11px] flex items-start gap-2 ${
                isDark ? 'bg-amber-500/10 border-amber-500/25 text-amber-300' : 'bg-[#F7E8D8] border-[#DFB999] text-[#6D3115]'
              }`}
            >
              <Lock className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-amber-400' : 'text-[#AD5228]'}`} />
              <span>
                {isHi
                  ? 'सुरक्षा नियम: अनलॉक करने के लिए एडमिन मोबाइल नंबर और एडमिन ईमेल दोनों का मिलान + WhatsApp OTP सत्यापन अनिवार्य है।'
                  : 'Both authorized Admin mobile number and email + WhatsApp OTP verification are strictly required.'}
              </span>
            </div>

            {authError && (
              <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                isDark ? 'border-rose-500/40 bg-rose-500/15 text-rose-300' : 'border-rose-400 bg-rose-50 text-rose-900'
              }`}>
                <AlertCircle className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-rose-400' : 'text-rose-700'}`} />
                <span>{authError}</span>
              </div>
            )}

            {authNotice && (
              <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                isDark ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' : 'border-emerald-400 bg-emerald-50 text-emerald-900'
              }`}>
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authNotice}</span>
              </div>
            )}

            {otpStep === 'credentials' ? (
              <form onSubmit={handleSendAdminOtp} className="space-y-4" autoComplete="off">
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-[#17231C]'}`}>
                    {isHi ? 'एडमिन मोबाइल नंबर (10-अंक) *' : 'Admin Mobile Number (10 Digits) *'}
                  </label>
                  <div className="relative">
                    <Smartphone className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`} />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      autoComplete="off"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ''))}
                      placeholder="10-digit admin mobile"
                      className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs sm:text-sm font-mono focus:outline-none ${
                        isDark ? 'bg-[#0E1117] border-[#2B313F] text-white focus:border-blue-500' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-[#17231C]'}`}>
                    {isHi ? 'एडमिन ईमेल आईडी *' : 'Admin Email Address *'}
                  </label>
                  <div className="relative">
                    <Mail className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`} />
                    <input
                      type="email"
                      required
                      autoComplete="off"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="admin@gmail.com"
                      className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none ${
                        isDark ? 'bg-[#0E1117] border-[#2B313F] text-white focus:border-blue-500' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                      }`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isAuthBusy || cleanPhoneDigits.length !== 10 || !cleanEmail.includes('@')}
                  className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer ${
                    isDark
                      ? 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500'
                      : 'bg-[#AD5228] hover:bg-[#94431E] text-[#FAFBF7] border-[#8C3F1C]'
                  }`}
                >
                  {isAuthBusy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                  <span>{isHi ? 'WhatsApp पर एडमिन OTP भेजें' : 'Send Admin WhatsApp OTP'}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleAdminLogin} className="space-y-4" autoComplete="off">
                <div className="flex items-center justify-between text-xs">
                  <span className={isDark ? 'text-slate-400' : 'text-[#3A4D41]'}>
                    +91 {cleanPhoneDigits} • {cleanEmail}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpStep('credentials');
                      setAuthError(null);
                    }}
                    className={`hover:underline flex items-center gap-1 font-semibold cursor-pointer ${isDark ? 'text-blue-500' : 'text-[#AD5228]'}`}
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{isHi ? 'बदलें' : 'Edit'}</span>
                  </button>
                </div>

                <div className="flex justify-center gap-2">
                  {otpDigits.map((d, idx) => (
                    <input
                      key={idx}
                      ref={(el) => {
                        otpRefs.current[idx] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={1}
                      value={d}
                      onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                      className={`w-10 sm:w-11 h-12 text-center text-lg font-bold font-mono rounded-xl border focus:outline-none ${
                        d
                          ? isDark
                            ? 'border-blue-500 bg-blue-600/10 text-blue-400'
                            : 'border-[#AD5228] bg-[#F7E8D8] text-[#6D3115]'
                          : isDark
                          ? 'bg-[#0E1117] border-[#2B313F] text-white focus:border-blue-500'
                          : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className={isDark ? 'text-slate-400' : 'text-[#3A4D41]'}>{isHi ? 'OTP नहीं मिला?' : "Didn't receive OTP?"}</span>
                  {countdown > 0 ? (
                    <span className={`font-mono ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>00:{countdown < 10 ? `0${countdown}` : countdown}s</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSendAdminOtp()}
                      disabled={isAuthBusy}
                      className={`hover:underline font-semibold cursor-pointer ${isDark ? 'text-blue-500' : 'text-[#AD5228]'}`}
                    >
                      {isHi ? 'पुनः भेजें' : 'Resend OTP'}
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isAuthBusy || otpDigits.join('').trim().length < 4}
                  className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer ${
                    isDark
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500'
                      : 'bg-[#AD5228] hover:bg-[#94431E] text-[#FAFBF7] border-[#8C3F1C]'
                  }`}
                >
                  {isAuthBusy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                  <span>{isHi ? 'सत्यापित करें और एडमिन पोर्टल खोलें' : 'Verify & Unlock Admin Portal'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="text-center text-[11px] text-slate-500 pb-2">
          C-Guru Private Administrative Route • Hidden from Student Interface
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------
  // VIEW 2: UNLOCKED ADMIN WORKSPACE (GitHub Push, Students, Database)
  // ------------------------------------------------------------------
  return (
    <div
      className={`min-h-screen flex flex-col transition-colors ${
        isDark ? 'bg-[#0E1117] text-slate-100' : 'bg-[#F2F4EC] text-[#17231C]'
      }`}
    >
      {/* Top Admin Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          isDark ? 'bg-[#14171E]/95 border-[#2B313F]' : 'bg-[#FAFBF7]/95 border-[#CDD6C3]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
              isDark ? 'bg-blue-600 text-white border-transparent' : 'bg-[#3E5D4C] text-[#FAFBF7] border-[#2C4437]'
            }`}>
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="font-bold text-sm sm:text-base truncate flex items-center gap-2">
                <span>{isHi ? 'C-Guru एडमिन कंट्रोल सेंटर' : 'C-Guru Admin Control'}</span>
                <span className={`hidden sm:inline-block text-[10px] px-2 py-0.5 rounded-md border font-bold ${
                  isDark
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                    : 'bg-[#F7E8D8] text-[#6D3115] border-[#DFB999]'
                }`}>
                  Verified Admin
                </span>
              </div>
              <p className={`text-[11px] truncate ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                Kuldeep Singh • +91 9680820316 • kuldeep0203singh@gmail.com
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(isHi ? 'en' : 'hi')}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold cursor-pointer ${
                isDark ? 'border-[#2B313F] bg-[#191D26] text-slate-300' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
            >
              {isHi ? 'EN' : 'हिंदी'}
            </button>
            <button
              type="button"
              onClick={() => setIsDark(!isDark)}
              className={`p-1.5 rounded-xl border cursor-pointer ${
                isDark ? 'border-[#2B313F] bg-[#191D26] text-amber-400' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onExitToSite}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                isDark ? 'border-[#2B313F] bg-[#191D26] text-slate-300 hover:text-white' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isHi ? 'वेबसाइट देखें' : 'Student Site'}</span>
            </button>
            <button
              type="button"
              onClick={handleLockPortal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white text-xs font-bold transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{isHi ? 'लॉक करें' : 'Lock'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 flex-1">
        {/* Tabs */}
        <div
          className={`flex flex-wrap gap-2 p-1.5 rounded-2xl border ${
            isDark ? 'bg-[#14171E] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
          }`}
        >
          <button
            type="button"
            onClick={() => setActiveTab('github')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'github'
                ? isDark
                  ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                  : 'bg-[#3E5D4C] text-[#FAFBF7] border-[#2C4437] shadow-xs'
                : isDark
                ? 'border-transparent text-slate-400 hover:text-white hover:bg-[#1E222C]'
                : 'border-transparent text-[#1B2C22] hover:bg-[#E2EAE0]'
            }`}
          >
            <Github className="w-4 h-4" />
            <span>{isHi ? '🚀 1-क्लिक GitHub अपलोड / रिप्लेस' : '🚀 1-Click GitHub Deploy'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('students');
              loadStudents();
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'students'
                ? isDark
                  ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                  : 'bg-[#3E5D4C] text-[#FAFBF7] border-[#2C4437] shadow-xs'
                : isDark
                ? 'border-transparent text-slate-400 hover:text-white hover:bg-[#1E222C]'
                : 'border-transparent text-[#1B2C22] hover:bg-[#E2EAE0]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{isHi ? 'छात्र व ब्लॉक कंट्रोल' : 'Students & Block'}</span>
            <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono ${isDark ? 'bg-black/20' : 'bg-[#FAFBF7]/25'}`}>
              {usersList.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('database');
              loadDatabaseStatus();
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeTab === 'database'
                ? isDark
                  ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                  : 'bg-[#3E5D4C] text-[#FAFBF7] border-[#2C4437] shadow-xs'
                : isDark
                ? 'border-transparent text-slate-400 hover:text-white hover:bg-[#1E222C]'
                : 'border-transparent text-[#1B2C22] hover:bg-[#E2EAE0]'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>{isHi ? 'डेटाबेस व बैकएंड' : 'Database & Backend'}</span>
          </button>
        </div>

        {/* TAB 1: 1-CLICK GITHUB DEPLOY / REPLACE */}
        {activeTab === 'github' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div
              className={`lg:col-span-2 rounded-2xl border p-5 sm:p-6 space-y-5 ${
                isDark ? 'bg-[#14171E] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
                    <Github className={`w-5 h-5 ${isDark ? 'text-blue-500' : 'text-[#AD5228]'}`} />
                    <span>{isHi ? '1-क्लिक में पूरा कोड GitHub पर रिप्लेस करें' : '1-Click Clean GitHub Code Replace'}</span>
                  </h2>
                  <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                    {isHi
                      ? 'पुरानी फाइलों को हटाकर ताज़ा कोड सीधे आपकी GitHub रिपॉजिटरी में अपलोड करता है। API keys और .env फाइलें स्वचालित रूप से बाहर रखी जाती हैं।'
                      : 'Replaces your repository cleanly with the latest build. Private .env secrets and API keys are automatically excluded.'}
                  </p>
                </div>
              </div>

              {ghError && (
                <div className={`p-3.5 rounded-xl border text-xs flex items-start gap-2 ${
                  isDark ? 'border-rose-500/40 bg-rose-500/15 text-rose-300' : 'border-rose-400 bg-rose-50 text-rose-900'
                }`}>
                  <AlertCircle className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-rose-400' : 'text-rose-700'}`} />
                  <span>{ghError}</span>
                </div>
              )}

              {ghSuccess && (
                <div className={`p-4 rounded-xl border text-xs space-y-3 ${
                  isDark ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300' : 'border-emerald-400 bg-emerald-50 text-emerald-950'
                }`}>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className={`w-5 h-5 shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`} />
                    <div>
                      <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-emerald-950'}`}>{ghSuccess.message}</p>
                      {ghSuccess.filesCount && (
                        <p className="opacity-85 mt-0.5">
                          {isHi ? `कुल ${ghSuccess.filesCount} फाइलें सफलतापूर्वक पुश हुईं।` : `${ghSuccess.filesCount} files pushed cleanly.`}
                        </p>
                      )}
                    </div>
                  </div>
                  <a
                    href={ghSuccess.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                  >
                    <span>{isHi ? 'GitHub रिपॉजिटरी खोलें' : 'Open GitHub Repository'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <form onSubmit={handleGitHubPush} className="space-y-4" autoComplete="off">
                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#17231C]'}`}>
                    {isHi ? 'GitHub रिपॉजिटरी नाम या URL (जैसे c-guru या username/repo) *' : 'GitHub Repository (e.g. c-guru or username/repo) *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={repoInput}
                    onChange={(e) => setRepoInput(e.target.value)}
                    placeholder="c-guru"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono focus:outline-none ${
                      isDark ? 'bg-[#0E1117] border-[#2B313F] text-white focus:border-blue-500' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                    }`}
                  />
                  <p className={`text-[11px] mt-1 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                    {isHi
                      ? 'टिप: सिर्फ रिपॉजिटरी नाम (जैसे c-guru) लिखने पर आपका GitHub यूज़रनेम टोकन से अपने-आप जुड़ जाएगा।'
                      : 'Tip: Enter just the repo name (e.g. c-guru) to auto-use your GitHub username from the token.'}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-[#17231C]'}`}>
                      {hasServerGhToken
                        ? (isHi ? 'GitHub Personal Access Token (सर्वर टोकन सक्रिय — वैकल्पिक)' : 'GitHub Personal Access Token (Server token active — optional)')
                        : (isHi ? 'GitHub Personal Access Token (repo scope) *' : 'GitHub Personal Access Token *')}
                    </label>
                    <a
                      href="https://github.com/settings/tokens/new?scopes=repo,workflow&description=CGuruDeploy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-[11px] hover:underline font-semibold ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}
                    >
                      {isHi ? 'नया टोकन बनाएं ↗' : 'Generate Token ↗'}
                    </a>
                  </div>
                  <input
                    type="password"
                    required={!hasServerGhToken}
                    autoComplete="new-password"
                    value={ghTokenInput}
                    onChange={(e) => setGhTokenInput(e.target.value)}
                    placeholder={hasServerGhToken ? (isHi ? 'सर्वर टोकन से सीधे पुश करें या नया पेस्ट करें...' : 'Using server token (or paste override)...') : 'ghp_xxxxxxxxxxxxxxxxxxxx'}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono focus:outline-none ${
                      isDark ? 'bg-[#0E1117] border-[#2B313F] text-white focus:border-blue-500' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                    }`}
                  />
                  <p className={`text-[11px] mt-1 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                    {isHi
                      ? 'ध्यान दें: Classic Token में "repo" बॉक्स टिक होना ज़रूरी है (ऊपर "नया टोकन बनाएं ↗" से यह अपने-आप टिक मिलेगा)।'
                      : 'Note: Classic tokens require the "repo" scope checked (auto-selected via "Generate Token ↗"). Fine-grained tokens need Contents: Read & write.'}
                  </p>
                </div>

                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${isDark ? 'text-slate-300' : 'text-[#17231C]'}`}>
                    {isHi ? 'कमिट संदेश (वैकल्पिक)' : 'Commit Message (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={commitMsgInput}
                    onChange={(e) => setCommitMsgInput(e.target.value)}
                    placeholder="Deploy C-Guru updated build"
                    className={`w-full px-3.5 py-2 rounded-xl border text-xs focus:outline-none ${
                      isDark ? 'bg-[#0E1117] border-[#2B313F] text-white focus:border-blue-500' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPushingGitHub}
                  className={`w-full py-3 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-sm ${
                    isDark
                      ? 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500'
                      : 'bg-[#AD5228] hover:bg-[#94431E] text-[#FAFBF7] border-[#8C3F1C]'
                  }`}
                >
                  {isPushingGitHub ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>{pushStatusText || (isHi ? 'GitHub पर कोड रिप्लेस हो रहा है...' : 'Replacing GitHub Repository...')}</span>
                    </>
                  ) : (
                    <>
                      <Github className="w-4 h-4" />
                      <span>{isHi ? '🚀 1-क्लिक में GitHub कोड रिप्लेस करें' : '🚀 1-Click Upload & Replace on GitHub'}</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Sidebar: ZIP Export & Mobile Guide */}
            <div className="space-y-4">
              <div
                className={`rounded-2xl border p-5 space-y-3 ${
                  isDark ? 'bg-[#14171E] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
                }`}
              >
                <h3 className="text-sm font-bold flex items-center gap-2">
                  <Download className={`w-4 h-4 ${isDark ? 'text-emerald-400' : 'text-[#3E5D4C]'}`} />
                  <span>{isHi ? 'क्लीन .ZIP बैकअप डाउनलोड' : 'Clean Codebase .ZIP'}</span>
                </h3>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                  {isHi
                    ? 'केवल एडमिन सत्र से प्रमाणित करके पूरा प्रोजेक्ट ZIP में डाउनलोड करें (API keys रहित)।'
                    : 'Download a clean project ZIP archive excluding private keys and build caches.'}
                </p>
                <button
                  type="button"
                  onClick={handleDownloadZip}
                  disabled={isDownloadingZip}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs border flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
                    isDark
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500'
                      : 'bg-[#E2EAE0] hover:bg-[#D4E0D1] text-[#1B2C22] border-[#B4C4AE]'
                  }`}
                >
                  {isDownloadingZip ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  <span>{isHi ? '📥 .ZIP डाउनलोड करें' : '📥 Download .ZIP'}</span>
                </button>
              </div>

              <div
                className={`rounded-2xl border p-5 space-y-3 text-xs ${
                  isDark ? 'bg-[#14171E] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
                }`}
              >
                <h3 className={`text-sm font-bold ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>
                  {isHi ? '📱 टोकन कैसे बनाएं (Quick Steps)' : 'How to get GitHub Token'}
                </h3>
                <ol className={`list-decimal pl-4 space-y-1.5 text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                  <li>github.com/settings/tokens खोलें।</li>
                  <li><strong>Generate new token (classic)</strong> चुनें।</li>
                  <li><strong>repo</strong> पर टिक लगाएं और Generate दबाएं।</li>
                  <li>कॉपी किया गया <code>ghp_...</code> टोकन यहाँ पेस्ट करें।</li>
                </ol>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText('https://github.com/settings/tokens/new?scopes=repo,workflow&description=CGuruDeploy');
                    setCopiedPatUrl(true);
                    setTimeout(() => setCopiedPatUrl(false), 2000);
                  }}
                  className={`w-full py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                    isDark ? 'border-[#2B313F] hover:bg-[#1E222C]' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
                  }`}
                >
                  {copiedPatUrl ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPatUrl ? (isHi ? 'लिंक कॉपी हुआ!' : 'Link Copied!') : (isHi ? 'टोकन पेज लिंक कॉपी करें' : 'Copy Token URL')}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: STUDENTS & BLOCK CONTROL */}
        {activeTab === 'students' && (
          <div
            className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
              isDark ? 'bg-[#14171E] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
            }`}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#0E1117] border-[#2B313F]' : 'bg-[#E6EBE0] border-[#C4CFBA]'}`}>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>{isHi ? 'कुल छात्र' : 'Total Students'}</div>
                <div className={`text-xl font-bold ${isDark ? 'text-blue-500' : 'text-[#17231C]'}`}>{usersList.length}</div>
              </div>
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#0E1117] border-[#2B313F]' : 'bg-[#E6EBE0] border-[#C4CFBA]'}`}>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>{isHi ? 'सक्रिय' : 'Active'}</div>
                <div className={`text-xl font-bold ${isDark ? 'text-emerald-500' : 'text-[#3E5D4C]'}`}>{usersList.filter(u => !u.isBlocked).length}</div>
              </div>
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#0E1117] border-[#2B313F]' : 'bg-[#E6EBE0] border-[#C4CFBA]'}`}>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>{isHi ? 'ब्लॉक किए गए' : 'Blocked'}</div>
                <div className="text-xl font-bold text-rose-600">{usersList.filter(u => u.isBlocked).length}</div>
              </div>
              <div className={`p-3 rounded-xl border ${isDark ? 'bg-[#0E1117] border-[#2B313F]' : 'bg-[#F7E8D8] border-[#DFB999]'}`}>
                <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#6D3115]'}`}>{isHi ? 'प्रो छात्र' : 'Pro'}</div>
                <div className={`text-xl font-bold ${isDark ? 'text-amber-500' : 'text-[#AD5228]'}`}>{usersList.filter(u => u.isSubscribed).length}</div>
              </div>
            </div>

            {studentNotice && (
              <div
                className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                  studentNotice.type === 'success'
                    ? isDark ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400' : 'border-emerald-400 bg-emerald-50 text-emerald-950'
                    : isDark ? 'border-rose-500/40 bg-rose-500/15 text-rose-400' : 'border-rose-400 bg-rose-50 text-rose-950'
                }`}
              >
                <span>{studentNotice.text}</span>
                <button type="button" onClick={() => setStudentNotice(null)} className="cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isHi ? 'नाम, मोबाइल, ईमेल से खोजें...' : 'Search by name, phone, email...'}
                  className={`w-full pl-9 pr-3 py-2 rounded-xl border text-xs outline-none ${
                    isDark ? 'bg-[#0E1117] border-[#2B313F] text-white' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                  }`}
                />
              </div>
              <button
                type="button"
                onClick={() => loadStudents()}
                disabled={isLoadingUsers}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                  isDark ? 'border-[#2B313F] bg-[#191D26] text-slate-200' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
                }`}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingUsers ? 'animate-spin' : ''}`} />
                <span>{isHi ? 'रीफ्रेश' : 'Refresh'}</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {filteredUsers.length === 0 ? (
                <div className={`text-center py-8 text-xs ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                  {isLoadingUsers
                    ? (isHi ? 'डेटा लोड हो रहा है...' : 'Loading students...')
                    : (isHi ? 'कोई छात्र रिकॉर्ड नहीं मिला।' : 'No student records found.')}
                </div>
              ) : (
                filteredUsers.map((u) => {
                  const uid = u.userId || u.id || u.phone;
                  const isBlocked = Boolean(u.isBlocked);
                  const isPro = Boolean(u.isSubscribed);
                  const isBusy = actionLoadingId === uid;
                  const isConfirming = confirmDeleteId === uid;

                  return (
                    <div
                      key={uid}
                      className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isBlocked
                          ? isDark
                            ? 'border-rose-500/40 bg-rose-500/10'
                            : 'border-rose-300 bg-rose-50'
                          : isDark
                          ? 'border-[#2B313F] bg-[#0E1117]'
                          : 'border-[#C4CFBA] bg-[#E6EBE0]'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-xs">{u.name || 'Student'}</span>
                          <span className={`text-[10px] font-mono ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>{uid}</span>
                          {isBlocked ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-500">
                              <ShieldAlert className="w-3 h-3" />
                              {isHi ? 'ब्लॉक' : 'Blocked'}
                            </span>
                          ) : (
                            <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${
                              isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-[#E4ECE1] text-[#20392B]'
                            }`}>
                              <CheckCircle2 className="w-3 h-3" />
                              {isHi ? 'सक्रिय' : 'Active'}
                            </span>
                          )}
                        </div>
                        <div className={`text-[11px] flex flex-wrap gap-3 ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                          {u.phone && <span>📱 +91 {u.phone}</span>}
                          {u.email && <span>✉️ {u.email}</span>}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleBlock(uid, isBlocked, u.name || uid)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-white cursor-pointer ${
                            isBlocked ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-rose-600 hover:bg-rose-500'
                          }`}
                        >
                          {isBlocked ? <UserCheck className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                          <span>{isBlocked ? (isHi ? 'अनब्लॉक' : 'Unblock') : (isHi ? 'ब्लॉक' : 'Block')}</span>
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleTogglePro(uid, isPro, u.name || uid)}
                          className={`p-1.5 rounded-xl border cursor-pointer ${
                            isPro
                              ? isDark ? 'border-amber-500/40 bg-amber-500/15 text-amber-400' : 'border-[#DFB999] bg-[#F7E8D8] text-[#AD5228]'
                              : isDark ? 'border-slate-500/30 text-slate-400' : 'border-[#B4C4AE] bg-[#FAFBF7] text-[#53665A]'
                          }`}
                          title={isPro ? 'Revoke Pro' : 'Grant Pro'}
                        >
                          <Crown className="w-3.5 h-3.5" />
                        </button>

                        {isConfirming ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(uid, u.name || uid)}
                              className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                            >
                              {isHi ? 'पुष्टि करें' : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded-lg border border-slate-500/30 text-[10px] cursor-pointer"
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteId(uid)}
                            className="p-1.5 rounded-xl border border-rose-500/20 text-slate-500 hover:text-rose-500 cursor-pointer"
                            title={isHi ? 'हटाएं' : 'Delete'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 3: DATABASE & REMOTE BACKEND */}
        {activeTab === 'database' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div
              className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
                isDark ? 'bg-[#14171E] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold flex items-center gap-2">
                  <Database className={`w-5 h-5 ${isDark ? 'text-emerald-400' : 'text-[#AD5228]'}`} />
                  <span>{isHi ? 'MongoDB Atlas स्थिति व कनेक्शन' : 'MongoDB Atlas Status'}</span>
                </h2>
                <button
                  type="button"
                  onClick={() => loadDatabaseStatus()}
                  disabled={isLoadingDb}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                    isDark ? 'border-[#2B313F] bg-[#191D26]' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingDb ? 'animate-spin' : ''}`} />
                  <span>{isHi ? 'रीफ्रेश' : 'Refresh'}</span>
                </button>
              </div>

              {dbNotice && (
                <div
                  className={`p-3 rounded-xl border text-xs font-semibold ${
                    dbNotice.type === 'success'
                      ? isDark ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400' : 'border-emerald-400 bg-emerald-50 text-emerald-950'
                      : dbNotice.type === 'error'
                      ? isDark ? 'border-rose-500/40 bg-rose-500/15 text-rose-400' : 'border-rose-400 bg-rose-50 text-rose-950'
                      : isDark ? 'border-blue-500/40 bg-blue-500/15 text-blue-400' : 'border-[#DFB999] bg-[#F7E8D8] text-[#6D3115]'
                  }`}
                >
                  {dbNotice.text}
                </div>
              )}

              <div
                className={`p-4 rounded-xl border text-xs space-y-1 ${
                  isDark ? 'bg-[#0E1117] border-[#2B313F]' : 'bg-[#E6EBE0] border-[#C4CFBA]'
                }`}
              >
                <div className="font-bold">
                  {dbStatus?.connected
                    ? isHi
                      ? '🟢 MongoDB Cloud: कनेक्टेड'
                      : '🟢 MongoDB Cloud: Connected'
                    : isHi
                    ? '🟡 लोकल सुरक्षित मोड'
                    : '🟡 Local Safe Mode'}
                </div>
                <div className={isDark ? 'text-slate-400' : 'text-[#3A4D41]'}>
                  DB: {dbStatus?.dbName || 'cguru_database'} • Ping: {dbStatus?.pingMs ?? '-'} ms
                </div>
              </div>

              <form onSubmit={handleConnectDatabase} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">MongoDB URI</label>
                  <input
                    type="text"
                    value={dbUriInput}
                    onChange={(e) => setDbUriInput(e.target.value)}
                    placeholder="mongodb+srv://..."
                    className={`w-full px-3 py-2 rounded-xl border text-xs font-mono ${
                      isDark ? 'bg-[#0E1117] border-[#2B313F] text-white' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C]'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Database Name</label>
                  <input
                    type="text"
                    value={dbNameInput}
                    onChange={(e) => setDbNameInput(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl border text-xs font-mono ${
                      isDark ? 'bg-[#0E1117] border-[#2B313F] text-white' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C]'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isConnectingDb}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs border flex items-center justify-center gap-2 cursor-pointer ${
                    isDark
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-500'
                      : 'bg-[#AD5228] hover:bg-[#94431E] text-[#FAFBF7] border-[#8C3F1C]'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>{isConnectingDb ? (isHi ? 'कनेक्ट हो रहा है...' : 'Connecting...') : (isHi ? 'डेटाबेस कनेक्ट करें' : 'Connect Database')}</span>
                </button>
              </form>
            </div>

            <div
              className={`rounded-2xl border p-5 sm:p-6 space-y-4 ${
                isDark ? 'bg-[#14171E] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
              }`}
            >
              <h2 className="text-base font-bold flex items-center gap-2">
                <Server className={`w-5 h-5 ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`} />
                <span>{isHi ? 'अलग बैकएंड URL सेटअप (वैकल्पिक)' : 'Separate Backend URL (Optional)'}</span>
              </h2>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                {isHi
                  ? 'यदि आपने Render या Railway पर अलग बैकएंड होस्ट किया है, तो उसका URL यहाँ दर्ज करें। खाली रखने पर सेम-डोमेन मोड चलेगा।'
                  : 'Enter a separate backend URL (Render/Railway) or leave blank for same-domain Vercel/Express mode.'}
              </p>

              <form onSubmit={handleSaveBackendUrl} className="space-y-3">
                <input
                  type="url"
                  value={remoteBackendUrl}
                  onChange={(e) => setRemoteBackendUrl(e.target.value)}
                  placeholder="https://your-api.onrender.com"
                  className={`w-full px-3 py-2 rounded-xl border text-xs font-mono ${
                    isDark ? 'bg-[#0E1117] border-[#2B313F] text-white' : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C]'
                  }`}
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className={`px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                      isDark
                        ? 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500'
                        : 'bg-[#AD5228] hover:bg-[#94431E] text-[#FAFBF7] border-[#8C3F1C]'
                    }`}
                  >
                    {isHi ? 'सेव करें' : 'Save URL'}
                  </button>
                  {remoteBackendUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        localStorage.removeItem('cguru_backend_api_url');
                        setRemoteBackendUrl('');
                        setDbNotice({ type: 'info', text: 'Reset to same-domain mode.' });
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold border border-rose-500/30 text-rose-500 cursor-pointer"
                    >
                      {isHi ? 'रीसेट' : 'Reset'}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

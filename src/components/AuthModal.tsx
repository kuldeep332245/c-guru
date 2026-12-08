import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Mail,
  Smartphone,
  User as UserIcon,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Edit3
} from 'lucide-react';
import {
  registerUserToBackendApi,
  loginUserToBackendApi
} from '../utils/storage';
import { sendOtpApi, verifyOtpApi, checkAccountExistsApi, SendOtpResponse } from '../utils/authApi';
import { validateRealEmail } from '../utils/emailValidator';
import { User } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: User) => void;
  isDark: boolean;
  initialMode?: 'login' | 'register';
  lang?: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  isDark,
  initialMode = 'login',
  lang = 'hi'
}) => {
  const isHi = lang !== 'en';
  // Modal Mode: 'login' | 'register' (Pure OTP Flow)
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // OTP State
  const [otpStep, setOtpStep] = useState<'phone' | 'verify'>('phone');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [countdown, setCountdown] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [precheck, setPrecheck] = useState<{
    key: string;
    registered: boolean;
    isBlocked: boolean;
  } | null>(null);

  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const sendOtpPromiseRef = useRef<Promise<SendOtpResponse> | null>(null);

  // Strict Language Error Localizer
  const localizeErrorMessage = (err: string | null | undefined): string => {
    if (!err) return '';
    const isHi = lang !== 'en';
    const lower = err.toLowerCase();

    if (!isHi) {
      if (lower.includes('failed to send') || lower.includes('error sending') || lower.includes('unable to reach') || lower.includes('http 500') || lower.includes('server')) {
        return err;
      }
      if (
        lower.includes('अमान्य ओटीपी') ||
        lower.includes('गलत ओटीपी') ||
        lower.includes('गलत या अमान्य') ||
        lower.includes('invalid otp') ||
        lower.includes('invalid or incorrect otp') ||
        lower.includes('wrong otp') ||
        lower.includes('incorrect otp')
      ) {
        if (lower.includes('प्रयास') || lower.includes('attempt')) {
          return 'Too many invalid attempts. Please request a new OTP.';
        }
        if (lower.includes('समाप्त') || lower.includes('expired')) {
          return 'OTP has expired. Please request a new OTP.';
        }
        return 'Invalid or incorrect OTP entered. Please enter the valid OTP sent to your phone.';
      }
      if (lower.includes('प्रयास') || lower.includes('attempt')) {
        return 'Too many invalid attempts. Please request a new OTP.';
      }
      if (lower.includes('समाप्त') || lower.includes('expired')) {
        return 'OTP has expired. Please request a new OTP.';
      }
      if (lower.includes('रजिस्टर नहीं') || lower.includes('not register')) {
        return 'This mobile number is not registered! Please create an account first.';
      }
      if (lower.includes('पहले से') || lower.includes('already register')) {
        return 'This mobile number is already registered! Please switch to Login tab.';
      }
      if (lower.includes('10-अंक') || lower.includes('10 digit') || lower.includes('10-digit')) {
        return 'Please enter a valid 10-digit mobile number.';
      }
      if (lower.includes('नाम') || lower.includes('name')) {
        return 'Please enter your full name.';
      }
      if (lower.includes('ईमेल') || lower.includes('email')) {
        return 'Please enter a valid email address.';
      }
      if (/[\u0900-\u097F]/.test(err)) {
        return 'Invalid credentials. Please verify your details.';
      }
      return err;
    }

    if (lower.includes('invalid') && lower.includes('otp')) {
      return 'अमान्य या गलत ओटीपी दर्ज किया गया है। कृपया सही ओटीपी दर्ज करें।';
    }
    if (lower.includes('expired')) {
      return 'ओटीपी की समय सीमा समाप्त हो गई है। कृपया पुनः ओटीपी मंगाएं।';
    }
    return err;
  };

  // Reset state when modal opens or initialMode changes
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setOtpStep('phone');
      setOtpDigits(['', '', '', '', '', '']);
      setIsSendingOtp(false);
      setError(null);
      setSuccessMsg(null);
      setPrecheck(null);
      setCountdown(0);
      sendOtpPromiseRef.current = null;
    }
  }, [isOpen, initialMode]);

  // Countdown timer effect
  useEffect(() => {
    let timer: any = null;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [countdown]);

  const cleanP = phone.replace(/\D/g, '').slice(-10);

  // Silent background precheck when 10 digits entered so duplicate/unregistered errors show in 0ms without flicker
  useEffect(() => {
    if (!isOpen || otpStep !== 'phone') return;
    const trimmedEmail = mode === 'register' ? email.trim().toLowerCase() : '';
    const hasCheckableEmail = mode === 'register' && trimmedEmail.includes('@') && trimmedEmail.includes('.');
    if (cleanP.length !== 10 && !hasCheckableEmail) {
      setPrecheck(null);
      return;
    }

    const key = `${mode}:${cleanP}:${trimmedEmail}`;
    let cancelled = false;
    const timer = setTimeout(async () => {
      const result = await checkAccountExistsApi(cleanP, hasCheckableEmail ? trimmedEmail : undefined);
      if (!cancelled) {
        setPrecheck({ key, registered: result.registered, isBlocked: result.isBlocked });
      }
    }, 120);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [isOpen, otpStep, mode, cleanP, email]);

  if (!isOpen) return null;

  // 1. Send OTP Handler (Instant Optimistic Transition + Background Wakit Dispatch)
  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (cleanP.length !== 10) {
      setError(
        isHi
          ? 'कृपया सही 10-अंकों का मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    // In register mode, ensure required fields are valid before sending OTP
    const trimmedEmail = mode === 'register' ? email.trim().toLowerCase() : '';
    if (mode === 'register') {
      if (!name.trim()) {
        setError(isHi ? 'कृपया अपना पूरा नाम दर्ज करें।' : 'Please enter your full name.');
        return;
      }
      const emailCheck = validateRealEmail(email, lang);
      if (!emailCheck.isValid) {
        setError(
          emailCheck.error ||
            (isHi ? 'कृपया एक वैध ईमेल आईडी दर्ज करें।' : 'Please enter a valid email address.')
        );
        return;
      }
    }

    // Instant 0ms block if background precheck already detected duplicate or unregistered account
    const currentKey = `${mode}:${cleanP}:${trimmedEmail}`;
    if (precheck && precheck.key === currentKey) {
      if (precheck.isBlocked) {
        setError(
          isHi ? 'सुरक्षा प्रतिबंध: यह खाता व्यवस्थापक द्वारा ब्लॉक है।' : 'Account is blocked by Admin.'
        );
        return;
      }
      if (mode === 'register' && precheck.registered) {
        setError(
          isHi
            ? 'यह मोबाइल नंबर या ईमेल पहले से पंजीकृत है! कृपया सीधे लॉगिन (Login) करें।'
            : 'This mobile number or email is already registered! Please log in instead.'
        );
        return;
      }
      if (mode === 'login' && !precheck.registered) {
        setError(
          isHi
            ? 'यह मोबाइल नंबर रजिस्टर नहीं है! कृपया पहले नया खाता बनाएं।'
            : 'This mobile number is not registered! Please create an account first.'
        );
        return;
      }
    }

    // Transition immediately to the 6-digit OTP verification screen while Wakit sends in background
    setOtpStep('verify');
    setCountdown(60);
    setOtpDigits(['', '', '', '', '', '']);
    setIsSendingOtp(true);
    setSuccessMsg(
      isHi
        ? `आपके WhatsApp (+91 ${cleanP}) पर OTP भेजा जा रहा है...`
        : `Sending OTP to your WhatsApp (+91 ${cleanP})...`
    );
    setTimeout(() => {
      otpInputRefs.current[0]?.focus();
    }, 60);

    const dispatchPromise = sendOtpApi(cleanP, mode, lang, mode === 'register' ? email.trim() : undefined);
    sendOtpPromiseRef.current = dispatchPromise;

    try {
      const res = await dispatchPromise;
      setIsSendingOtp(false);

      if (res.success) {
        const cleanNotice =
          res.message && !res.message.includes('असली') && !res.message.toLowerCase().includes('asli')
            ? res.message
            : isHi
            ? `आपके WhatsApp नंबर (+91 ${cleanP}) पर ओटीपी भेज दिया गया है`
            : `OTP sent to your WhatsApp number (+91 ${cleanP})`;
        setSuccessMsg(cleanNotice);
      } else {
        setOtpStep('phone');
        setCountdown(0);
        setSuccessMsg(null);
        setError(
          localizeErrorMessage(
            res.error ||
              res.message ||
              (isHi ? 'OTP भेजने में विफल। पुनः प्रयास करें।' : 'Failed to send OTP. Please try again.')
          )
        );
      }
    } catch (err: any) {
      setIsSendingOtp(false);
      setOtpStep('phone');
      setCountdown(0);
      setSuccessMsg(null);
      setError(
        localizeErrorMessage(err.message || (isHi ? 'OTP भेजने में त्रुटि हुई।' : 'Error sending OTP.'))
      );
    }
  };

  // Handle OTP digit change
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      const pasted = value.replace(/\D/g, '').slice(0, 6);
      if (pasted.length > 0) {
        const nextDigits = [...otpDigits];
        for (let i = 0; i < 6; i++) {
          nextDigits[i] = pasted[i] || '';
        }
        setOtpDigits(nextDigits);
        const focusIdx = Math.min(pasted.length, 5);
        otpInputRefs.current[focusIdx]?.focus();
        return;
      }
    }

    const digit = value.replace(/\D/g, '').slice(-1);
    const nextDigits = [...otpDigits];
    nextDigits[index] = digit;
    setOtpDigits(nextDigits);

    if (digit && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace navigation in OTP
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // 2. Handle Verify OTP (Login or Register)
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const fullOtp = otpDigits.join('').trim();
    if (fullOtp.length < 4 || fullOtp.length > 6) {
      setError(
        isHi
          ? 'कृपया WhatsApp पर आया 6-अंकों का ओटीपी दर्ज करें।'
          : 'Please enter the complete 6-digit OTP sent to your WhatsApp.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      // If background OTP dispatch is still finishing, wait for it so verificationToken is ready
      if (sendOtpPromiseRef.current) {
        const sendOutcome = await sendOtpPromiseRef.current;
        if (!sendOutcome.success) {
          setIsSubmitting(false);
          setOtpStep('phone');
          setCountdown(0);
          setSuccessMsg(null);
          setError(
            localizeErrorMessage(
              sendOutcome.error ||
                sendOutcome.message ||
                (isHi ? 'OTP भेजने में विफल रहा।' : 'Failed to send OTP.')
            )
          );
          return;
        }
      }

      const verifyRes = await verifyOtpApi(cleanP, fullOtp, mode, lang);
      if (!verifyRes.success) {
        setIsSubmitting(false);
        setError(
          localizeErrorMessage(
            verifyRes.error ||
              verifyRes.message ||
              (isHi ? 'अमान्य या गलत ओटीपी दर्ज किया गया है।' : 'Invalid OTP entered.')
          )
        );
        return;
      }

      if (mode === 'login') {
        const authRes = await loginUserToBackendApi(cleanP);
        setIsSubmitting(false);

        if (authRes.success && authRes.user) {
          setSuccessMsg(
            isHi
              ? `ओटीपी सत्यापित! स्वागत है, ${authRes.user.name}! 🎉`
              : `OTP Verified! Welcome, ${authRes.user.name}! 🎉`
          );
          setTimeout(() => {
            onSuccess(authRes.user!);
          }, 350);
        } else {
          setError(
            localizeErrorMessage(
              authRes.error ||
                (isHi
                  ? 'यह मोबाइल नंबर रजिस्टर नहीं है! कृपया पहले नया खाता बनाएं।'
                  : 'Number is not registered! Please create an account first.')
            )
          );
        }
      } else {
        // Register mode: create account in MongoDB Atlas
        const authRes = await registerUserToBackendApi({
          name: name.trim(),
          email: email.trim(),
          phone: cleanP,
          course: 'Complete C Programming Masterclass'
        });
        setIsSubmitting(false);

        if (authRes.success && authRes.user) {
          setSuccessMsg(
            isHi
              ? `रजिस्ट्रेशन सफल! स्वागत है, ${authRes.user.name}! 🎉`
              : `Registration successful! Welcome, ${authRes.user.name}! 🎉`
          );
          setTimeout(() => {
            onSuccess(authRes.user!);
          }, 350);
        } else {
          setError(
            localizeErrorMessage(
              authRes.error || (isHi ? 'रजिस्ट्रेशन विफल रहा।' : 'Registration failed.')
            )
          );
        }
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setError(
        localizeErrorMessage(
          err.message || (isHi ? 'ओटीपी सत्यापन में त्रुटि हुई।' : 'Error verifying OTP.')
        )
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/75 backdrop-blur-md animate-in fade-in">
      <div
        className={`w-full max-w-lg max-h-[94vh] flex flex-col rounded-2xl shadow-2xl relative border overflow-hidden my-auto transition-all ${
          isDark ? 'bg-[#181B24] border-[#2B313F] text-white' : 'bg-[#FAFBF7] border-[#CDD6C3] text-[#17231C]'
        }`}
      >
        {/* Modal Header */}
        <div className={`p-4 sm:p-5 pb-3 border-b shrink-0 relative ${
          isDark ? 'border-slate-700/30' : 'border-[#CDD6C3]'
        }`}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${
                isDark
                  ? 'bg-blue-600/10 text-blue-500 border-blue-500/20'
                  : 'bg-[#F7E8D8] text-[#AD5228] border-[#DFB999]'
              }`}>
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                  {mode === 'login'
                    ? isHi ? 'C-Guru लॉगिन' : 'Sign In to C-Guru'
                    : isHi ? 'नया खाता बनाएं' : 'Create an Account'}
                </h2>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                  {mode === 'login'
                    ? isHi
                      ? 'सुरक्षित WhatsApp OTP से 1-क्लिक में लॉगिन करें'
                      : 'Fast and secure login via WhatsApp OTP'
                    : isHi
                    ? 'रजिस्टर करें और C प्रोग्रामिंग की यात्रा शुरू करें'
                    : 'Register to start your C programming masterclass'}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                isDark
                  ? 'bg-[#1E2330] border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800'
                  : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
              title={isHi ? 'पॉपअप बंद करें' : 'Close popup'}
            >
              <span>✕ {isHi ? 'बंद करें' : 'Close'}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4 flex-1">
          {/* Mode Switcher Tabs */}
          <div
            className={`grid grid-cols-2 p-1 rounded-xl border ${
              isDark ? 'bg-[#13161D] border-[#2B313F]' : 'bg-[#E6EBE0] border-[#CDD6C3]'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setOtpStep('phone');
                setError(null);
                setSuccessMsg(null);
              }}
              className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                mode === 'login'
                  ? isDark
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-[#FAFBF7] text-[#17231C] border border-[#B4C4AE] shadow-xs font-bold'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-[#3A4D41] hover:text-[#17231C]'
              }`}
            >
              {isHi ? 'लॉगिन' : 'Sign In'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setOtpStep('phone');
                setError(null);
                setSuccessMsg(null);
              }}
              className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                mode === 'register'
                  ? isDark
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-[#FAFBF7] text-[#17231C] border border-[#B4C4AE] shadow-xs font-bold'
                  : isDark ? 'text-slate-400 hover:text-white' : 'text-[#3A4D41] hover:text-[#17231C]'
              }`}
            >
              {isHi ? 'रजिस्टर (नया खाता)' : 'Register (New Account)'}
            </button>
          </div>

          {/* Status Alerts */}
          {error && (
            <div className={`mb-3 p-3 rounded-xl text-xs flex items-start sm:items-center justify-between gap-2.5 border-2 animate-in fade-in ${
              isDark
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                : 'bg-rose-50 border-rose-300 text-rose-900'
            }`}>
              <div className="flex items-center gap-2 min-w-0">
                <AlertCircle className={`w-4 h-4 shrink-0 ${isDark ? 'text-rose-400' : 'text-rose-600'}`} />
                <span className="font-medium">{error}</span>
              </div>
              {mode === 'login' && (error.toLowerCase().includes('not register') || error.includes('रजिस्टर नहीं')) && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setOtpStep('phone');
                    setError(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs shrink-0 transition-colors shadow-sm cursor-pointer whitespace-nowrap border ${
                    isDark
                      ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                      : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                  }`}
                >
                  {isHi ? 'रजिस्टर करें →' : 'Register Now →'}
                </button>
              )}
              {mode === 'register' && (error.toLowerCase().includes('already register') || error.includes('पहले से पंजीकृत') || error.includes('पहले से')) && (
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setOtpStep('phone');
                    setError(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs shrink-0 transition-colors shadow-sm cursor-pointer whitespace-nowrap border ${
                    isDark
                      ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                      : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                  }`}
                >
                  {isHi ? 'लॉगिन करें →' : 'Login Now →'}
                </button>
              )}
            </div>
          )}

          {successMsg && (
            <div className={`mb-3 p-3 rounded-xl text-xs flex items-center gap-2.5 border animate-in fade-in ${
              isDark
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-[#E4ECE1] border-[#9EB89A] text-[#1D3928]'
            }`}>
              {isSendingOtp ? (
                <RefreshCw className="w-4 h-4 shrink-0 animate-spin" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              )}
              <span>{successMsg}</span>
            </div>
          )}

          {/* STEP 1: PHONE INPUT (For Login or Register) */}
          {otpStep === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                      {isHi ? 'पूरा नाम *' : 'Full Name *'}
                    </label>
                    <div className="relative">
                      <UserIcon className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`} />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isHi ? 'उदा. कुलदीप सिंह' : 'e.g. Alex Smith'}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none ${
                          isDark
                            ? 'bg-[#13161D] border-[#2B313F] text-white focus:border-blue-500'
                            : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                      {isHi ? 'ईमेल आईडी *' : 'Email Address *'}
                    </label>
                    <div className="relative">
                      <Mail className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`} />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={isHi ? 'उदा. आपकानाम@gmail.com' : 'yourname@gmail.com'}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none ${
                          isDark
                            ? 'bg-[#13161D] border-[#2B313F] text-white focus:border-blue-500'
                            : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                        }`}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Mobile Number Field (Strictly 10-Digits with 🇮🇳 +91) */}
              <div>
                <label className={`block text-xs font-medium mb-1 ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                  {isHi ? 'मोबाइल नंबर (10-अंक) *' : 'Mobile Number (10 Digits) *'}
                </label>
                <div className="relative">
                  <div className={`absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs font-semibold ${
                    isDark ? 'text-slate-400' : 'text-[#3A4D41]'
                  }`}>
                    <span>🇮🇳 +91</span>
                  </div>
                  <input
                    type="tel"
                    name="student_mobile"
                    autoComplete="off"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="9876543210"
                    className={`w-full pl-16 pr-3 py-2.5 rounded-xl border text-xs sm:text-sm tracking-wider font-mono focus:outline-none ${
                      isDark
                        ? 'bg-[#13161D] border-[#2B313F] text-white focus:border-blue-500'
                        : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                    }`}
                  />
                </div>
                <p className={`text-[10px] mt-1.5 flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-600"></span>
                  <span>
                    {isHi
                      ? 'इस नंबर पर WhatsApp द्वारा 6-अंकों का सुरक्षित OTP भेजा जाएगा।'
                      : 'A secure 6-digit OTP will be sent to your WhatsApp.'}
                  </span>
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || cleanP.length !== 10}
                className={`w-full py-3 rounded-xl font-semibold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm active:scale-98 cursor-pointer ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white shadow-blue-500/20'
                    : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                }`}
              >
                {isSubmitting ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>
                      {mode === 'login'
                        ? isHi ? 'WhatsApp OTP प्राप्त करें' : 'Get WhatsApp OTP'
                        : isHi ? 'ओटीपी भेजें और रजिस्टर करें' : 'Send OTP & Register'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Bottom Mode Switch Link */}
              <div className="pt-2 text-center text-xs">
                {mode === 'login' ? (
                  <div>
                    <span className={isDark ? 'text-slate-400' : 'text-[#3A4D41]'}>
                      {isHi ? 'खाता नहीं है?' : "Don't have an account?"}{' '}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('register');
                        setOtpStep('phone');
                        setError(null);
                      }}
                      className={`font-bold hover:underline cursor-pointer ml-1 ${isDark ? 'text-blue-500' : 'text-[#3E5D4C]'}`}
                    >
                      {isHi ? 'यहाँ रजिस्टर करें (नया खाता) →' : 'Register Now (Create Account) →'}
                    </button>
                  </div>
                ) : (
                  <div>
                    <span className={isDark ? 'text-slate-400' : 'text-[#3A4D41]'}>
                      {isHi ? 'पहले से खाता है?' : 'Already registered?'}{' '}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMode('login');
                        setOtpStep('phone');
                        setError(null);
                      }}
                      className={`font-bold hover:underline cursor-pointer ml-1 ${isDark ? 'text-blue-500' : 'text-[#3E5D4C]'}`}
                    >
                      {isHi ? 'सीधे लॉगिन करें →' : 'Sign In Directly →'}
                    </button>
                  </div>
                )}
              </div>
            </form>
          ) : (
            /* STEP 2: VERIFY OTP (Private - Zero On-Screen Exposure) */
            <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between text-xs">
                <span className={isDark ? 'text-slate-400' : 'text-[#3A4D41]'}>
                  {isHi ? 'WhatsApp पर भेजा गया:' : 'Sent via WhatsApp:'}{' '}
                  <strong className={isDark ? 'text-white' : 'text-[#17231C]'}>+91 {cleanP}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOtpStep('phone');
                    setError(null);
                  }}
                  className={`hover:underline flex items-center gap-1 font-medium cursor-pointer ${
                    isDark ? 'text-blue-500' : 'text-[#AD5228]'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{isHi ? 'नंबर बदलें' : 'Change Number'}</span>
                </button>
              </div>

              {/* 6 OTP Boxes */}
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 text-center ${
                  isDark ? 'text-slate-300' : 'text-[#3A4D41]'
                }`}>
                  {isHi ? 'WhatsApp पर आया 6-अंकों का OTP दर्ज करें' : 'Enter 6-Digit WhatsApp OTP'}
                </label>
                <div className="flex justify-center gap-1.5 sm:gap-2.5">
                  {otpDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        otpInputRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className={`w-9 sm:w-12 h-11 sm:h-13 text-center text-lg sm:text-xl font-bold font-mono rounded-xl border focus:outline-none transition-all ${
                        digit
                          ? isDark
                            ? 'border-blue-500 bg-blue-600/10 text-blue-400'
                            : 'border-[#3E5D4C] bg-[#E2EAE0] text-[#1D3928]'
                          : isDark
                          ? 'bg-[#13161D] border-[#2B313F] text-white focus:border-blue-500'
                          : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Resend OTP & Timer */}
              <div className="flex items-center justify-between text-xs pt-1">
                <span className={isDark ? 'text-slate-400' : 'text-[#53665A]'}>
                  {isHi ? 'ओटीपी नहीं मिला?' : "Didn't receive OTP?"}
                </span>
                {countdown > 0 ? (
                  <span className={`font-mono ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                    {isHi ? 'पुनः भेजें' : 'Resend'}: 00:{countdown < 10 ? `0${countdown}` : countdown}s
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSendOtp()}
                    disabled={isSubmitting}
                    className={`hover:underline font-semibold flex items-center gap-1 cursor-pointer ${
                      isDark ? 'text-blue-500' : 'text-[#AD5228]'
                    }`}
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{isHi ? 'पुनः ओटीपी भेजें' : 'Resend OTP'}</span>
                  </button>
                )}
              </div>

              {/* Submit Verification */}
              <button
                type="submit"
                disabled={isSubmitting || otpDigits.join('').trim().length < 4}
                className={`w-full py-3 rounded-xl font-semibold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm active:scale-98 cursor-pointer ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white shadow-blue-500/20'
                    : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                }`}
              >
                {isSubmitting ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>
                      {mode === 'login'
                        ? isHi ? 'सत्यापित करें और लॉगिन करें' : 'Verify & Sign In'
                        : isHi ? 'सत्यापित करें और खाता बनाएं' : 'Verify & Create Account'}
                    </span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Menu,
  X,
  Home,
  BookOpen,
  Terminal,
  Bug,
  HelpCircle,
  LayoutDashboard,
  Moon,
  Sun,
  Globe,
  User,
  LogOut,
  CheckCircle2,
  GitBranch,
  Code,
  BookMarked,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Lock,
  FolderArchive,
  FlaskConical
} from 'lucide-react';
import { User as UserType } from '../types';
import { ALL_INDIAN_LANGUAGES, getNavLabels, getLanguageName } from '../utils/languages';
import { CGuruBrandMark } from './CGuruBrandMark';

export type TabType =
  | 'home'
  | 'tutorials'
  | 'topics'
  | 'lab'
  | 'flowcharts'
  | 'programs'
  | 'syntax'
  | 'compiler'
  | 'bugs'
  | 'quiz'
  | 'dashboard';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  lang: string;
  setLang: (lang: string) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  user: UserType | null;
  isSubscribed: boolean;
  onOpenAuth: () => void;
  onOpenPayment: () => void;
  onLogout: () => void;
  completedCount: number;
  totalTopics: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  isDark,
  setIsDark,
  user,
  isSubscribed,
  onOpenAuth,
  onOpenPayment,
  onLogout,
  completedCount,
  totalTopics
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedLanguageCode, setSelectedLanguageCode] = useState(lang);
  const percent = Math.round((completedCount / totalTopics) * 100);

  // Keep selectedLanguageCode in sync with lang
  React.useEffect(() => {
    setSelectedLanguageCode(lang);
  }, [lang]);

  // Clean legacy client-side keys and global listeners
  React.useEffect(() => {
    try {
      localStorage.removeItem('cguru_sms_api_key');
      localStorage.removeItem('user_2factor_api_key');
    } catch {}

    const handleOpenSidebar = () => setIsSidebarOpen(true);
    window.addEventListener('open-cguru-sidebar', handleOpenSidebar);
    return () => {
      window.removeEventListener('open-cguru-sidebar', handleOpenSidebar);
    };
  }, []);

  const navLabels = getNavLabels(lang);
  const isIndian = lang !== 'en';

  // Top navigation items with Home as first item
  const topNavItems = [
    { id: 'home' as TabType, label: navLabels.home, icon: Home },
    { id: 'topics' as TabType, label: navLabels.topics, icon: BookMarked },
    { id: 'tutorials' as TabType, label: navLabels.tutorials, icon: BookOpen },
    { id: 'compiler' as TabType, label: navLabels.compiler, icon: Terminal },
    { id: 'quiz' as TabType, label: navLabels.quiz, icon: HelpCircle }
  ];

  // Full 3-Line Drawer navigation items (Fully translated for Hindi & English)
  const allNavItems = [
    {
      category: isIndian ? 'मुख्य हब' : 'Main Hub',
      items: [
        {
          id: 'home' as TabType,
          label: isIndian ? 'होम (मुख्य पृष्ठ)' : 'Home',
          desc: isIndian ? 'डैशबोर्ड और व्यक्तिगत अध्ययन' : 'Personalized dashboard & start',
          icon: Home
        }
      ]
    },
    {
      category: isIndian ? 'मुख्य पाठ्यक्रम' : 'Core Curriculum',
      items: [
        {
          id: 'topics' as TabType,
          label: isIndian ? 'सभी विषय (रोडमैप)' : 'All Topics',
          desc: isIndian ? 'पूरा पाठ्यक्रम और सीखने का रोडमैप' : 'Curriculum & roadmap',
          icon: BookMarked
        },
        {
          id: 'tutorials' as TabType,
          label: isIndian ? 'ट्यूटोरियल्स' : 'Tutorials',
          desc: isIndian ? 'अध्याय-दर-अध्याय गहन अध्ययन' : 'Chapter by chapter study',
          icon: BookOpen
        },
        {
          id: 'compiler' as TabType,
          label: isIndian ? 'ऑनलाइन C कम्पाइलर' : 'Online C Compiler',
          desc: isIndian ? 'ब्राउज़र में रन करें लाइव कोड व आउटपुट' : 'Code runner with real output',
          icon: Terminal
        },
        {
          id: 'quiz' as TabType,
          label: isIndian ? 'क्विज़ और टेस्ट' : 'Quizzes & Tests',
          desc: isIndian ? 'अध्यायवार 520+ MCQs और टेस्ट' : 'Topic-wise MCQs & tests',
          icon: HelpCircle
        }
      ]
    },
    {
      category: isIndian ? 'अभ्यास और प्रैक्टिकल' : 'Practice & Lab',
      items: [
        {
          id: 'lab' as TabType,
          label: isIndian ? 'लैब प्रश्न (प्रैक्टिकल)' : 'Lab Questions (Practicals)',
          desc: isIndian ? 'यूनिवर्सिटी लैब प्रोग्राम्स और वाइवा' : 'University lab questions & viva Q&A',
          icon: FlaskConical
        },
        {
          id: 'programs' as TabType,
          label: isIndian ? 'प्रोग्राम्स लैब' : 'Programs Lab',
          desc: isIndian ? '100+ तैयार C प्रोग्राम्स और हल' : '100+ ready C solutions',
          icon: Code
        },
        {
          id: 'syntax' as TabType,
          label: isIndian ? 'सिंटैक्स चीटशीट' : 'Syntax Cheatsheet',
          desc: isIndian ? 'मेमोरी और कीवर्ड संदर्भ गाइड' : 'Memory & keyword references',
          icon: BookMarked
        },
        {
          id: 'bugs' as TabType,
          label: isIndian ? 'बग हंटर' : 'Bug Hunter',
          desc: isIndian ? 'त्रुटियां ढूंढें और सुलझाएं' : 'Find & fix tricky bugs',
          icon: Bug
        }
      ]
    }
  ];

  const handleSelectTab = (tab: TabType) => {
    setActiveTab(tab);
    setIsSidebarOpen(false);
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors"
        style={{
          backgroundColor: isDark ? 'rgba(20, 23, 30, 0.98)' : 'rgba(250, 251, 247, 0.96)',
          borderColor: isDark ? '#2B313F' : '#CDD6C3'
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: ONLY ONE 3-Line Hamburger Menu & Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Single 3 Horizontal Lines (Hamburger Menu) */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className={`p-2 rounded-xl border transition-all hover:scale-105 active:scale-95 flex items-center justify-center ${
                isDark
                  ? 'bg-[#1B1E27] border-[#2B313F] text-white hover:bg-[#232834]'
                  : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
              aria-label="Open Navigation Menu"
              title="Open Menu & Profile"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Brand Logo & Name */}
            <div
              className="flex items-center gap-2.5 cursor-pointer"
              onClick={() => setActiveTab('home')}
            >
              <CGuruBrandMark isDark={isDark} size="md" />
              <span className={`font-display font-extrabold text-lg sm:text-xl tracking-wide uppercase ${
                isDark ? 'text-white' : 'text-[#17231C]'
              }`}>
                C-Guru
              </span>
            </div>
          </div>

          {/* Center: Desktop Tabs (Home, All Topics, Tutorials, Compiler, Quizzes) */}
          <nav className="hidden md:flex items-center gap-1.5 py-1">
            {topNavItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 border whitespace-nowrap ${
                    active
                      ? isDark
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : 'bg-[#3E5D4C] border-[#2C4437] text-[#FAFBF7] shadow-xs font-bold'
                      : isDark
                      ? 'border-transparent text-slate-300 hover:text-white hover:bg-[#1E222C]'
                      : 'bg-[#E2EAE0]/75 border-[#CDD6C3] text-[#1B2C22] hover:bg-[#D4E0D1]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: CLEAN & MINIMAL */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Quick Language Dropdown on Header */}
            <div className="relative hidden md:flex items-center">
              <Globe className={`w-3.5 h-3.5 absolute left-2 pointer-events-none ${isDark ? 'text-blue-400' : 'text-[#3E5D4C]'}`} />
              <select
                value={selectedLanguageCode}
                onChange={(e) => {
                  const newL = e.target.value;
                  setSelectedLanguageCode(newL);
                  setLang(newL);
                }}
                className={`pl-6.5 pr-2.5 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer appearance-none ${
                  isDark
                    ? 'bg-[#191D26] border-[#2B313F] text-slate-200 hover:border-blue-500/50'
                    : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
                }`}
                title={isIndian ? 'भाषा चुनें' : 'Select Language'}
              >
                <optgroup label={isIndian ? '🔥 मुख्य भाषाएं' : '🔥 Most Popular'}>
                  {ALL_INDIAN_LANGUAGES.filter((l) => l.popular).map((item) => (
                    <option
                      key={item.code}
                      value={item.code}
                      className={isDark ? 'bg-[#14171E] text-white' : 'bg-[#FAFBF7] text-[#17231C]'}
                    >
                      {item.code === 'en' ? 'English' : `${item.native} (${item.name})`}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={isIndian ? '🇮🇳 अन्य भारतीय भाषाएं' : '🇮🇳 Other Languages'}>
                  {ALL_INDIAN_LANGUAGES.filter((l) => !l.popular).map((item) => (
                    <option
                      key={item.code}
                      value={item.code}
                      className={isDark ? 'bg-[#14171E] text-white' : 'bg-[#FAFBF7] text-[#17231C]'}
                    >
                      {item.native} ({item.name})
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Complete C Masterclass Badge */}
            <span
              className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border shadow-xs whitespace-nowrap ${
                isDark
                  ? 'border-blue-500/30 bg-blue-500/10 text-blue-400'
                  : 'border-[#DFB999] bg-[#F7E8D8] text-[#6D3115]'
              }`}
              title={isIndian ? 'सम्पूर्ण C प्रोग्रामिंग मास्टरक्लास' : 'Complete C Masterclass Curriculum'}
            >
              <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-blue-500' : 'text-[#AD5228]'}`} />
              <span>{isIndian ? 'C प्रोग्रामिंग मास्टरक्लास' : 'Complete C Masterclass'}</span>
            </span>

            {!user && (
              <button
                onClick={onOpenAuth}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shadow-xs transition-all hover:scale-105 active:scale-95 border whitespace-nowrap ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                    : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                }`}
              >
                {navLabels.signIn}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 3-LINE HAMBURGER SIDEBAR DRAWER (Contains Profile, Logout, Language, Theme, and Navigation) */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
          />

          {/* Drawer Panel */}
          <div
            className={`relative w-84 max-w-[88vw] h-full shadow-2xl z-10 flex flex-col justify-between border-r animate-in slide-in-from-left duration-200 ${
              isDark ? 'bg-[#14171E] border-[#2B313F] text-white' : 'bg-[#FAFBF7] border-[#CDD6C3] text-[#17231C]'
            }`}
          >
            {/* Drawer Header */}
            <div className={`p-4 sm:p-5 border-b flex items-center justify-between ${
              isDark ? 'border-[#2B313F] bg-[#191D26]' : 'border-[#CDD6C3] bg-[#E6EBE0]/75'
            }`}>
              <div className="flex items-center gap-3">
                <CGuruBrandMark isDark={isDark} size="md" />
                <div>
                  <h3 className={`font-display font-extrabold text-lg tracking-wide uppercase ${
                    isDark ? 'text-white' : 'text-[#17231C]'
                  }`}>
                    {isIndian ? 'C-Guru अकैडमी' : 'C-Guru Academy'}
                  </h3>
                  <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                    {isIndian ? 'सम्पूर्ण C प्रोग्रामिंग मास्टरक्लास' : 'Complete C Programming'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsSidebarOpen(false)}
                className={`p-2 rounded-xl border transition-colors ${
                  isDark
                    ? 'border-transparent text-slate-400 hover:text-white hover:bg-[#252A36]'
                    : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Drawer Content */}
            <div className="flex-1 overflow-y-auto p-4 pb-8 space-y-5">
              {/* 1. ALL APPLICATION FEATURES */}
              {allNavItems.map((group, gIdx) => (
                <div key={gIdx} className="space-y-1.5">
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-1 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                    {group.category}
                  </span>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleSelectTab(item.id)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all border ${
                            active
                              ? isDark
                                ? 'bg-blue-600 border-blue-600 text-white font-semibold shadow-sm'
                                : 'bg-[#3E5D4C] border-[#2C4437] text-[#FAFBF7] font-bold shadow-xs'
                              : isDark
                              ? 'border-transparent text-slate-200 hover:text-white hover:bg-[#1E222C]'
                              : 'bg-[#E2EAE0]/70 border-[#CDD6C3] text-[#1B2C22] hover:bg-[#D4E0D1]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`p-1.5 rounded-lg shrink-0 ${
                              active
                                ? isDark ? 'bg-white/20 text-white' : 'bg-[#FAFBF7]/20 text-[#FAFBF7]'
                                : isDark ? 'bg-[#1E222C] text-blue-400' : 'bg-[#FAFBF7] text-[#3E5D4C] border border-[#CDD6C3]'
                            }`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold truncate">
                                {item.label}
                              </div>
                              <div className={`text-[10px] truncate ${
                                active
                                  ? isDark ? 'text-white/80' : 'text-[#E6EBE0]'
                                  : isDark ? 'text-slate-400' : 'text-[#53665A]'
                              }`}>
                                {item.desc}
                              </div>
                            </div>
                          </div>
                          <ChevronRight className={`w-4 h-4 shrink-0 ${
                            active
                              ? isDark ? 'text-white' : 'text-[#FAFBF7]'
                              : isDark ? 'text-slate-500' : 'text-[#53665A]'
                          }`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* DIVIDER BETWEEN FEATURES AND SETTINGS */}
              <div className={`pt-2 border-t space-y-3 ${isDark ? 'border-[#2B313F]' : 'border-[#CDD6C3]'}`}>
                {/* 2. DEDICATED LANGUAGE SELECTOR */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between px-1">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                      {isIndian ? 'वेबसाइट की भाषा' : 'Website Language'}
                    </span>
                    <span className={`text-[10px] font-semibold truncate max-w-[130px] ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>
                      {selectedLanguageCode === 'en' ? 'English (Global)' : getLanguageName(selectedLanguageCode)}
                    </span>
                  </div>

                  <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${
                    isDark ? 'bg-[#191D26] border-[#2B313F]' : 'bg-[#E2EAE0]/65 border-[#CDD6C3]'
                  }`}>
                    <Globe className={`w-4 h-4 shrink-0 ${isDark ? 'text-blue-400' : 'text-[#3E5D4C]'}`} />
                    <select
                      value={selectedLanguageCode}
                      onChange={(e) => {
                        const newL = e.target.value;
                        setSelectedLanguageCode(newL);
                        setLang(newL);
                      }}
                      className={`w-full py-1.5 px-2.5 rounded-lg border text-xs font-semibold appearance-none transition-colors cursor-pointer ${
                        isDark
                          ? 'bg-[#14171E] border-[#2B313F] text-white focus:border-blue-500'
                          : 'bg-[#FAFBF7] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
                      }`}
                    >
                      <optgroup label={isIndian ? '🔥 मुख्य भाषाएं' : '🔥 Most Popular'}>
                        {ALL_INDIAN_LANGUAGES.filter((l) => l.popular).map((item) => (
                          <option
                            key={item.code}
                            value={item.code}
                            className={isDark ? 'bg-[#14171E] text-white' : 'bg-[#FAFBF7] text-[#17231C]'}
                          >
                            {item.code === 'en' ? 'English' : `${item.native} (${item.name})`}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={isIndian ? '🇮🇳 अन्य भाषाएं' : '🇮🇳 Other Languages'}>
                        {ALL_INDIAN_LANGUAGES.filter((l) => !l.popular).map((item) => (
                          <option
                            key={item.code}
                            value={item.code}
                            className={isDark ? 'bg-[#14171E] text-white' : 'bg-[#FAFBF7] text-[#17231C]'}
                          >
                            {item.native} ({item.name})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* THEME OPTION */}
                <button
                  onClick={() => setIsDark(!isDark)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all border ${
                    isDark
                      ? 'bg-[#191D26] border-[#2B313F] text-slate-200 hover:bg-[#222733]'
                      : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1] shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isDark ? <Moon className="w-4 h-4 text-blue-400" /> : <Sun className="w-4 h-4 text-[#AD5228]" />}
                    <span>
                      {isIndian
                        ? (isDark ? 'थीम: डार्क मोड (रात्रि)' : 'थीम: लाइट मोड (दिन)')
                        : (isDark ? 'Theme: Dark Mode' : 'Theme: Light Mode')}
                    </span>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                    isDark
                      ? 'text-blue-400 border-blue-500/20 bg-blue-500/10'
                      : 'text-[#6D3115] border-[#DFB999] bg-[#F7E8D8]'
                  }`}>
                    {isIndian ? 'बदलें' : 'Switch'}
                  </span>
                </button>

                {/* 4. PROFILE BUTTON AT THE VERY BOTTOM */}
                <button
                  onClick={() => {
                    setIsSidebarOpen(false);
                    if (user) {
                      setShowProfileModal(true);
                    } else {
                      onOpenAuth();
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition-all border ${
                    isDark
                      ? 'bg-[#191D26] border-[#2B313F] text-white hover:bg-[#222733] hover:border-blue-500/50 shadow-sm'
                      : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#17231C] hover:bg-[#D4E0D1] shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 shadow-xs ${
                      isDark ? 'bg-blue-600 text-white' : 'bg-[#AD5228] text-[#FAFBF7] border border-[#8C3F1C]'
                    }`}>
                      {user ? user.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                    </div>
                    <span className="text-sm font-bold truncate">
                      {isIndian ? 'प्रोफ़ाइल' : 'Profile'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {user ? (
                      <span className={`text-[11px] truncate max-w-[110px] ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>{user.name}</span>
                    ) : (
                      <span className={`text-[11px] font-bold ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>
                        {isIndian ? 'लॉगिन करें' : 'Sign In'}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </div>
                </button>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className={`p-3.5 border-t text-center text-[11px] ${
              isDark ? 'border-[#2B313F] bg-[#191D26] text-slate-400' : 'border-[#CDD6C3] bg-[#E6EBE0]/75 text-[#3A4D41]'
            }`}>
              <span>
                {isIndian
                  ? `C-Guru अकैडमी • ${getLanguageName(selectedLanguageCode)}`
                  : 'C-Guru Academy • English Edition'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* DEDICATED PROFILE MODAL (Opens when clicking 'Profile' at the bottom of 3-line menu) */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setShowProfileModal(false)}
          />

          <div
            className={`relative w-full max-w-md rounded-2xl p-6 sm:p-7 border shadow-2xl z-10 space-y-5 animate-in zoom-in-95 duration-200 ${
              isDark ? 'bg-[#181B24] border-[#2B313F] text-white' : 'bg-[#FAFBF7] border-[#CDD6C3] text-[#17231C]'
            }`}
          >
            {/* Header */}
            <div className={`flex items-center justify-between pb-3 border-b ${
              isDark ? 'border-[#2B313F]' : 'border-[#CDD6C3]'
            }`}>
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-xl border ${
                  isDark
                    ? 'bg-blue-600/10 text-blue-500 border-blue-500/20'
                    : 'bg-[#F7E8D8] text-[#AD5228] border-[#DFB999]'
                }`}>
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`font-bold text-lg tracking-tight ${
                    isDark ? 'text-white' : 'text-[#17231C]'
                  }`}>
                    {isIndian ? 'विद्यार्थी प्रोफ़ाइल' : 'Student Profile'}
                  </h3>
                  <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                    {isIndian ? 'खाता विवरण और अध्ययन प्रगति' : 'Account details & progress'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowProfileModal(false)}
                className={`p-2 rounded-xl border transition-colors ${
                  isDark
                    ? 'border-transparent text-slate-400 hover:text-white hover:bg-[#252A36]'
                    : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Info Card */}
            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl font-extrabold text-2xl flex items-center justify-center shadow-md shrink-0 ${
                    isDark ? 'bg-blue-600 text-white' : 'bg-[#3E5D4C] text-[#FAFBF7] border border-[#2C4437]'
                  }`}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className={`text-lg font-bold truncate ${
                      isDark ? 'text-white' : 'text-[#17231C]'
                    }`}>{user.name}</h4>
                    <p className={`text-xs truncate font-mono ${
                      isDark ? 'text-slate-300' : 'text-[#3A4D41]'
                    }`}>{user.email || user.phone}</p>
                    <div className="flex items-center gap-2 pt-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                        isDark
                          ? 'bg-blue-500/10 text-blue-500 border-blue-500/20'
                          : 'bg-[#F7E8D8] text-[#6D3115] border-[#DFB999]'
                      }`}>
                        {isIndian ? 'विद्यार्थी' : 'Student'}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        {isIndian ? 'सम्पूर्ण पाठ्यक्रम एक्सेस' : 'Full Curriculum Access'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details Breakdown */}
                <div className={`p-4 rounded-xl border space-y-2.5 text-xs ${
                  isDark ? 'bg-[#13161D] border-[#2B313F] text-slate-200' : 'bg-[#E6EBE0]/65 border-[#CDD6C3] text-[#17231C]'
                }`}>
                  <div className="flex justify-between items-center">
                    <span className={isDark ? 'text-slate-400' : 'text-[#3A4D41]'}>
                      {isIndian ? 'नामांकित कोर्स:' : 'Course Enrolled:'}
                    </span>
                    <span className={`font-semibold truncate max-w-[200px] ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>
                      {isIndian ? 'सम्पूर्ण C प्रोग्रामिंग मास्टरक्लास' : (user.course || 'Complete C Masterclass')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className={isDark ? 'text-slate-400' : 'text-[#3A4D41]'}>
                      {isIndian ? 'पूर्ण किए गए अध्याय:' : 'Modules Completed:'}
                    </span>
                    <span className={`font-bold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>{completedCount} / {totalTopics} ({percent}%)</span>
                  </div>
                  {/* Progress bar */}
                  <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-[#2B313F]' : 'bg-[#CDD6C3]'}`}>
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${isDark ? 'bg-blue-600' : 'bg-[#3E5D4C]'}`}
                      style={{ width: `${Math.max(5, percent)}%` }}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2 pt-1">
                  <button
                    onClick={() => {
                      setShowProfileModal(false);
                      setActiveTab('dashboard');
                    }}
                    className={`w-full py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95 border ${
                      isDark
                        ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                        : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>{isIndian ? 'पूरा डैशबोर्ड और प्रमाणपत्र देखें' : 'View Full Dashboard & Certificate'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileModal(false);
                      onLogout();
                    }}
                    className={`w-full py-2.5 rounded-xl font-semibold text-xs border flex items-center justify-center gap-2 transition-all shadow-xs ${
                      isDark
                        ? 'border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white'
                        : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#9F1239] hover:bg-rose-600 hover:text-white hover:border-rose-600'
                    }`}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{isIndian ? 'अकाउंट से लॉगआउट करें' : 'Logout from Account'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 space-y-3">
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                  {isIndian ? 'आप अभी अतिथि के रूप में देख रहे हैं।' : 'You are currently browsing as a guest.'}
                </p>
                <button
                  onClick={() => {
                    setShowProfileModal(false);
                    onOpenAuth();
                  }}
                  className={`w-full py-2.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 shadow-sm border ${
                    isDark
                      ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                      : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>{isIndian ? 'लॉगिन / नया खाता बनाएं' : 'Sign In / Register'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION BAR (Sleek modern bottom tab bar for smartphone view) */}
      <nav
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-md transition-colors ${
          isDark
            ? 'bg-[#14171E]/95 border-[#2B313F] text-slate-300'
            : 'bg-[#FAFBF7]/95 border-[#CDD6C3] text-[#3A4D41] shadow-lg'
        }`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-5 h-14 items-center">
          {topNavItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center h-full w-full py-1 transition-colors ${
                  active
                    ? isDark ? 'text-blue-600 font-bold' : 'text-[#9C431C] font-bold'
                    : isDark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-[#4B5F53] hover:text-[#17231C]'
                }`}
              >
                <div className={`p-1 rounded-lg transition-transform ${
                  active
                    ? isDark ? 'scale-110 bg-blue-500/10' : 'scale-110 bg-[#F7E8D8]'
                    : ''
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] mt-0.5 tracking-tight truncate max-w-[58px]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

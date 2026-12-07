import React from 'react';
import {
  BookOpen,
  Terminal,
  Bug,
  GitBranch,
  Award,
  ArrowRight,
  Code,
  Globe,
  Moon,
  Sun,
  Layers,
  Cpu,
  CheckCircle2
} from 'lucide-react';
import { ALL_INDIAN_LANGUAGES, getLanguageName } from '../utils/languages';
import { CGuruBrandMark } from './CGuruBrandMark';

interface WelcomePageProps {
  onOpenAuth: (mode?: 'login' | 'register') => void;
  isDark: boolean;
  lang?: string;
  setLang?: (lang: string) => void;
  setIsDark?: (dark: boolean) => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({
  onOpenAuth,
  isDark,
  lang = 'hi',
  setLang,
  setIsDark
}) => {
  const isHindi = lang !== 'en';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const highlights = [
    {
      num: '01',
      icon: BookOpen,
      title: isHindi ? '20 सम्पूर्ण अध्याय' : '20 Step-by-Step Chapters',
      desc: isHindi
        ? '"Hello World" से लेकर पॉइंटर्स, डायनामिक मेमोरी और फ़ाइल हैंडलिंग तक पूरा पाठ्यक्रम।'
        : 'From "Hello World" basics to complex pointers, dynamic memory allocation, and persistent file handling.'
    },
    {
      num: '02',
      icon: Terminal,
      title: isHindi ? 'इन-ब्राउज़र ऑनलाइन C कम्पाइलर' : 'In-Browser Online C Compiler',
      desc: isHindi
        ? 'कोई सॉफ़्टवेयर इंस्टॉल करने की ज़रूरत नहीं। सीधे ब्राउज़र में कोड लिखें और आउटपुट देखें।'
        : 'Zero software setup needed. Write, compile, run, and experiment with C programs directly in your browser.'
    },
    {
      num: '03',
      icon: GitBranch,
      title: isHindi ? 'इंटरैक्टिव लॉजिक फ्लोचार्ट्स' : 'Interactive Logic Flowcharts',
      desc: isHindi
        ? 'if-else, लूप्स, ऐरे और फ़ंक्शन्स के लिए एनिमेटेड फ्लोचार्ट्स से कोडिंग लॉजिक पक्का करें।'
        : 'Visual animated diagrams for if-else branching, loops, arrays, and functions to build solid coding logic.'
    },
    {
      num: '04',
      icon: Code,
      title: isHindi ? '100+ तैयार C प्रोग्राम्स' : '100+ Ready-to-Run Programs',
      desc: isHindi
        ? 'परीक्षा और इंटरव्यू के लिए फ़िबोनैचि, मैट्रिक्स, लिंक्ड लिस्ट और फ़ाइल ऑपरेशन्स के हल।'
        : 'Classic interview and academic problems (Fibonacci, Matrix operations, Linked Lists, File streams).'
    },
    {
      num: '05',
      icon: Bug,
      title: isHindi ? 'बग हंटर डिबगिंग लैब' : 'Bug Hunter Debugging Lab',
      desc: isHindi
        ? 'सिंटैक्स, सेगमेंटेशन फ़ॉल्ट और पॉइंटर एरर्स को पहचानें और कोड सही करना सीखें।'
        : 'Diagnose and fix real syntax, pointer, and segmentation errors to become a confident problem solver.'
    },
    {
      num: '06',
      icon: Award,
      title: isHindi ? 'वेरिफाइड पूर्णता प्रमाणपत्र' : 'Verified Certificate of Completion',
      desc: isHindi
        ? 'कोर्स पूरा करने पर यूनिक स्टूडेंट आईडी और क्यूआर कोड सहित डिजिटल सर्टिफ़िकेट प्राप्त करें।'
        : 'Earn an authentic completion certificate with verifiable student ID upon finishing the course.'
    }
  ];

  const curriculumHighlights = [
    {
      module: isHindi ? 'मॉड्यूल 01' : 'Module 01',
      title: isHindi ? 'C बेसिक्स और सिंटैक्स' : 'C Fundamentals & Syntax',
      chapters: isHindi ? 'टोकन्स, डेटा प्रकार, ऑपरेटर्स और स्ट्रक्चर' : 'Tokens, Data Types, Operators'
    },
    {
      module: isHindi ? 'मॉड्यूल 02' : 'Module 02',
      title: isHindi ? 'निर्णय व लूप्स (Decision & Loops)' : 'Decision Making & Iteration',
      chapters: isHindi ? 'If-Else, Switch, While, For लूप्स' : 'If-Else, Switch, While, For Loops'
    },
    {
      module: isHindi ? 'मॉड्यूल 03' : 'Module 03',
      title: isHindi ? 'ऐरे व स्ट्रिंग्स (Arrays & Strings)' : 'Arrays & String Operations',
      chapters: isHindi ? '1D/2D ऐरे, स्ट्रिंग लाइब्रेरी व मैनिपुलेशन' : '1D/2D Arrays, String Library'
    },
    {
      module: isHindi ? 'मॉड्यूल 04' : 'Module 04',
      title: isHindi ? 'फ़ंक्शन्स व रिकर्शन' : 'Functions & Recursion Logic',
      chapters: isHindi ? 'पास-बाय-वैल्यू, स्कोप, रिकर्सिव कॉल्स' : 'Pass-by-value, Scope, Call Stack'
    },
    {
      module: isHindi ? 'मॉड्यूल 05' : 'Module 05',
      title: isHindi ? 'पॉइंटर्स व डायनामिक मेमोरी' : 'Pointers & Dynamic Memory',
      chapters: isHindi ? 'मेमोरी एड्रेस, malloc, calloc, realloc' : 'Memory Addresses, Malloc, Calloc'
    },
    {
      module: isHindi ? 'मॉड्यूल 06' : 'Module 06',
      title: isHindi ? 'स्ट्रक्चर्स व फ़ाइल I/O' : 'Structures, Unions & File I/O',
      chapters: isHindi ? 'स्ट्रक्ट, फ़ाइल रीड/राइट, डेटा परसिस्टेंस' : 'Structs, Files, Persistent Storage'
    }
  ];

  const rightStackCallouts = [
    {
      icon: Terminal,
      line1: isHindi ? 'जीरो-सेटअप' : 'Zero-Setup',
      line2: isHindi ? 'लाइव कम्पाइलर' : 'Online Compiler'
    },
    {
      icon: Layers,
      line1: isHindi ? 'विज़ुअल लॉजिक' : 'Visual Flowcharts',
      line2: isHindi ? 'और लैब मैनुअल' : '& Lab Manual'
    },
    {
      icon: Cpu,
      line1: isHindi ? '520+ परीक्षा' : '520+ Exam MCQs',
      line2: isHindi ? 'व सर्टिफ़िकेट' : '& Certificate'
    }
  ];

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors ${
        isDark ? 'bg-[#121419] text-white' : 'bg-[#F2F4EC] text-[#17231C]'
      }`}
    >
      {/* Clean Single-Row Top Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
          isDark ? 'bg-[#14171E]/95' : 'bg-[#FAFBF7]/95'
        }`}
        style={{ borderColor: isDark ? '#2B313F' : '#CDD6C3' }}
      >
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-1.5 sm:gap-2.5">
          {/* Left: Geometric 4-Node Brand Mark + Clean Brand Name */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
            <CGuruBrandMark isDark={isDark} size="sm" />
            <span
              className={`font-display font-extrabold text-base sm:text-xl tracking-wide uppercase truncate ${
                isDark ? 'text-white' : 'text-[#17231C]'
              }`}
            >
              C-Guru
            </span>
          </div>

          {/* Center: Clean Uppercase Single-Line Nav Links (Visible on md+ including Desktop Site mode) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-8">
            {[
              { id: 'features', label: isHindi ? 'विशेषताएं' : 'FEATURES' },
              { id: 'syllabus', label: isHindi ? 'पाठ्यक्रम' : 'CURRICULUM' },
              { id: 'start-journey', label: isHindi ? 'प्रमाणपत्र' : 'CERTIFICATE' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap ${
                  isDark
                    ? 'text-slate-300 hover:text-white'
                    : 'text-[#3A4D41] hover:text-[#AD5228]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Compact Language, Theme, and Equal-Sized Sign In / Get Started Buttons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {setLang && (
              <div className="relative flex items-center">
                <Globe
                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 absolute left-1.5 sm:left-2 pointer-events-none ${
                    isDark ? 'text-blue-500' : 'text-[#3E5D4C]'
                  }`}
                />
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className={`pl-5 sm:pl-6.5 pr-1 sm:pr-2.5 h-7 sm:h-8 rounded-full border text-[10px] sm:text-xs font-semibold appearance-none transition-colors cursor-pointer w-[62px] sm:w-auto ${
                    isDark
                      ? 'border-[#2B313F] bg-[#181B24] text-slate-200 hover:bg-[#232834]'
                      : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
                  }`}
                  title="Select Language (भाषा चुनें)"
                >
                  <optgroup label={isHindi ? '🔥 मुख्य भाषाएं' : '🔥 Popular'}>
                    <option value="en" className={isDark ? 'bg-[#181B24] text-white' : 'bg-[#FAFBF7] text-[#17231C]'}>
                      English
                    </option>
                    <option value="hi" className={isDark ? 'bg-[#181B24] text-white' : 'bg-[#FAFBF7] text-[#17231C]'}>
                      हिन्दी (Hindi)
                    </option>
                  </optgroup>
                  <optgroup label={isHindi ? '🇮🇳 भारतीय भाषाएं' : '🇮🇳 Indian Languages'}>
                    {ALL_INDIAN_LANGUAGES.filter((l) => l.code !== 'en' && l.code !== 'hi').map((item) => (
                      <option
                        key={item.code}
                        value={item.code}
                        className={isDark ? 'bg-[#181B24] text-white' : 'bg-[#FAFBF7] text-[#17231C]'}
                      >
                        {item.native} ({item.name})
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
            )}

            {setIsDark && (
              <button
                onClick={() => setIsDark(!isDark)}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
                  isDark
                    ? 'border-[#2B313F] bg-[#181B24] text-amber-400 hover:bg-[#232834]'
                    : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#3E5D4C] hover:bg-[#D4E0D1]'
                }`}
                title="Toggle Theme"
                aria-label="Toggle Color Theme"
              >
                {isDark ? <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
              </button>
            )}

            <button
              onClick={() => onOpenAuth('login')}
              className={`h-7 sm:h-8 w-[68px] sm:w-[94px] px-1.5 sm:px-3 rounded-full text-[10px] sm:text-xs font-semibold border flex items-center justify-center transition-all active:scale-95 whitespace-nowrap cursor-pointer ${
                isDark
                  ? 'border-[#2B313F] bg-[#181B24] text-slate-200 hover:bg-[#232834]'
                  : 'border-[#B4C4AE] bg-[#FAFBF7] text-[#1B2C22] hover:bg-[#E2EAE0]'
              }`}
            >
              {isHindi ? 'लॉगिन' : 'Sign In'}
            </button>

            <button
              onClick={() => onOpenAuth('register')}
              className={`h-7 sm:h-8 w-[68px] sm:w-[94px] px-1.5 sm:px-3 rounded-full text-[10px] sm:text-xs font-semibold border shadow-xs flex items-center justify-center transition-all active:scale-95 whitespace-nowrap cursor-pointer ${
                isDark
                  ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                  : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
              }`}
            >
              <span>{isHindi ? 'शुरू करें' : 'Get Started'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero Editorial Showcase */}
      <main className="flex-1">
        <section className="relative overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            {/* Three-Zone Editorial Grid (Activates at md: so Desktop Site ~980px & Computer both align across full width) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-5 lg:gap-8 items-center">
              {/* LEFT ZONE: Editorial Eyebrow + Rule, Giant Condensed Hero Lockup, Subtitle, Capsule CTA */}
              <div className="md:col-span-5 space-y-4 sm:space-y-5 text-center md:text-left">
                {/* Editorial Eyebrow + Trailing Hairline Rule */}
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <span
                    className={`text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] ${
                      isDark ? 'text-blue-400' : 'text-[#AD5228]'
                    }`}
                  >
                    {isHindi ? 'सम्पूर्ण C प्रोग्रामिंग अकैडमी' : 'INTERACTIVE C MASTERY'}
                  </span>
                  <span
                    className={`h-[1.5px] w-12 sm:w-20 ${
                      isDark ? 'bg-blue-500/50' : 'bg-[#AD5228]/55'
                    }`}
                  />
                </div>

                {/* High-Impact Stylish Headline: Master C Programming From Zero to File Handling */}
                {isHindi ? (
                  <h1 className="space-y-2">
                    <span
                      className={`block font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.15] ${
                        isDark ? 'text-white' : 'text-[#17231C]'
                      }`}
                    >
                      C प्रोग्रामिंग सीखें
                    </span>
                    <span
                      className={`inline-block text-xl sm:text-2xl font-bold tracking-tight leading-snug md:border-l-2 md:pl-3.5 ${
                        isDark
                          ? 'text-blue-400 border-blue-500'
                          : 'text-[#3E5D4C] border-[#AD5228]'
                      }`}
                    >
                      शून्य से फ़ाइल हैंडलिंग तक
                    </span>
                  </h1>
                ) : (
                  <h1 className="space-y-2">
                    <span
                      className={`block font-display text-[3.1rem] sm:text-[3.75rem] lg:text-[4.5rem] font-extrabold uppercase tracking-[0.015em] leading-[0.88] ${
                        isDark ? 'text-white' : 'text-[#17231C]'
                      }`}
                    >
                      Master C
                      <span
                        className={`block ${
                          isDark ? 'text-blue-400' : 'text-[#3E5D4C]'
                        }`}
                      >
                        Programming
                      </span>
                    </span>

                    <span className="block pt-1">
                      <span
                        className={`font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold uppercase tracking-[0.08em] ${
                          isDark ? 'text-slate-200' : 'text-[#AD5228]'
                        }`}
                      >
                        From Zero to File Handling
                      </span>
                    </span>
                  </h1>
                )}

                {/* Concise Italic-Editorial Subtitle */}
                <p
                  className={`text-sm sm:text-base max-w-md mx-auto md:mx-0 leading-relaxed italic ${
                    isDark ? 'text-slate-300' : 'text-[#3A4D41]'
                  }`}
                >
                  {isHindi
                    ? 'संरचित अध्याय, लाइव ब्राउज़र कम्पाइलर और 520+ परीक्षा प्रश्न — आपकी सीखने की रफ़्तार के साथ।'
                    : 'Structured logic, live browser compiler, and 520+ exam MCQs — built to move at your learning pace.'}
                </p>

                {/* Signature Capsule CTA Button + Sign In */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
                  <button
                    onClick={() => onOpenAuth('register')}
                    className={`group pl-5 pr-2 py-2 rounded-full font-semibold text-xs sm:text-sm border shadow-sm inline-flex items-center gap-3 transition-all active:scale-95 cursor-pointer ${
                      isDark
                        ? 'bg-blue-600 hover:bg-blue-500 border-blue-500 text-white'
                        : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                    }`}
                  >
                    <span>
                      {isHindi ? 'नया खाता बनाएं और शुरू करें' : 'Create Account & Start'}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-0.5 ${
                        isDark
                          ? 'bg-white text-blue-600'
                          : 'bg-[#FAFBF7] text-[#AD5228]'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>

                  <button
                    onClick={() => onOpenAuth('login')}
                    className={`px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm border transition-all active:scale-95 cursor-pointer ${
                      isDark
                        ? 'border-[#2B313F] bg-[#181B24] text-slate-200 hover:bg-[#232834]'
                        : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
                    }`}
                  >
                    {isHindi ? 'लॉगिन करें' : 'Sign In'}
                  </button>
                </div>
              </div>

              {/* CENTER ZONE: Unique C Learning Path Blueprint Framed by Concentric Orbital Rings */}
              <div className="md:col-span-4 flex items-center justify-center py-2">
                <div className="relative w-full max-w-[310px] flex items-center justify-center">
                  {/* Subtle Concentric Orbital SVG Backdrop */}
                  <svg
                    viewBox="0 0 360 360"
                    className="pointer-events-none absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)] opacity-75"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="180"
                      cy="180"
                      r="172"
                      stroke={isDark ? '#2B313F' : '#CDD6C3'}
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="180"
                      cy="180"
                      r="134"
                      stroke={isDark ? '#252B3B' : '#B4C4AE'}
                      strokeWidth="1.2"
                      strokeDasharray="6 6"
                    />
                  </svg>

                  {/* Intuitive 4-Stage C Mastery Blueprint Card (Sage Ivory / Charcoal) */}
                  <div
                    className={`relative z-10 w-full rounded-2xl border p-4 sm:p-5 shadow-sm transition-colors ${
                      isDark
                        ? 'bg-[#181B24]/95 border-[#2B313F]'
                        : 'bg-[#FAFBF7]/95 border-[#CDD6C3]'
                    }`}
                  >
                    {/* Header Row with Mini C Crest */}
                    <div
                      className={`flex items-center justify-between pb-3 mb-3 border-b ${
                        isDark ? 'border-[#2B313F]' : 'border-[#CDD6C3]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold border ${
                            isDark
                              ? 'bg-blue-600/15 border-blue-500/30 text-blue-400'
                              : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#3E5D4C]'
                          }`}
                        >
                          {'{C}'}
                        </div>
                        <div>
                          <div className={`text-xs font-bold leading-tight ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
                            {isHindi ? 'C सीखने का रोडमैप' : 'C Mastery Path'}
                          </div>
                          <div className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                            {isHindi ? '0 से फ़ाइल हैंडलिंग तक' : 'Zero to File Handling'}
                          </div>
                        </div>
                      </div>
                      <span className={`font-mono text-[10px] font-bold ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>
                        C17
                      </span>
                    </div>

                    {/* Connected 4-Stage Learning Flow */}
                    <div className="space-y-2.5">
                      {[
                        {
                          step: '01',
                          title: isHindi ? 'सिंटैक्स व लूप्स' : 'Syntax & Loops',
                          code: 'for(i=0; i<n; i++)',
                          warm: false
                        },
                        {
                          step: '02',
                          title: isHindi ? 'ऐरे व फ़ंक्शन्स' : 'Arrays & Functions',
                          code: 'int solve(int a[])',
                          warm: true
                        },
                        {
                          step: '03',
                          title: isHindi ? 'पॉइंटर्स व मेमोरी' : 'Pointers & Memory',
                          code: 'int *ptr = &val;',
                          warm: false
                        },
                        {
                          step: '04',
                          title: isHindi ? 'स्ट्रक्ट व फ़ाइल I/O' : 'Structs & File I/O',
                          code: 'fopen("data.txt")',
                          warm: true
                        }
                      ].map((node, i) => (
                        <div
                          key={node.step}
                          className={`flex items-center justify-between gap-2.5 p-2 rounded-xl border transition-colors ${
                            isDark
                              ? 'bg-[#121419]/80 border-[#252B3B]'
                              : i % 2 === 0
                              ? 'bg-[#F2F4EC] border-[#CDD6C3]'
                              : 'bg-[#F7E8D8]/45 border-[#DFB999]/70'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                                isDark
                                  ? 'bg-blue-600/20 text-blue-400'
                                  : node.warm
                                  ? 'bg-[#AD5228] text-[#FAFBF7]'
                                  : 'bg-[#3E5D4C] text-[#FAFBF7]'
                              }`}
                            >
                              {node.step}
                            </span>
                            <span
                              className={`text-xs font-semibold truncate ${
                                isDark ? 'text-slate-100' : 'text-[#17231C]'
                              }`}
                            >
                              {node.title}
                            </span>
                          </div>
                          <code
                            className={`text-[10px] font-mono shrink-0 ${
                              isDark ? 'text-slate-400' : 'text-[#3A4D41]'
                            }`}
                          >
                            {node.code}
                          </code>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT ZONE: 3 Stacked Circular-Icon Highlights (Matching Reference Photo Right Column) */}
              <div className="md:col-span-3 flex flex-col sm:flex-row md:flex-col justify-center gap-4 sm:gap-6 md:gap-7">
                {rightStackCallouts.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-center gap-3.5 justify-center md:justify-start">
                      <div
                        className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isDark
                            ? 'border-[#2B313F] bg-[#181B24] text-blue-400'
                            : 'border-[#B4C4AE] bg-[#FAFBF7] text-[#3E5D4C] shadow-xs'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 leading-tight text-left">
                        <div
                          className={`text-xs sm:text-sm font-bold ${
                            isDark ? 'text-white' : 'text-[#17231C]'
                          }`}
                        >
                          {item.line1}
                        </div>
                        <div
                          className={`text-xs ${
                            isDark ? 'text-slate-300' : 'text-[#3A4D41]'
                          }`}
                        >
                          {item.line2}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clean Architectural Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-8 sm:pt-12">
              {[
                { number: '20', label: isHindi ? 'संरचित टॉपिक्स' : 'Structured Topics' },
                { number: '100+', label: isHindi ? 'क्लासिक प्रोग्राम्स' : 'Classic Programs' },
                { number: '50+', label: isHindi ? 'लॉजिक फ्लोचार्ट्स' : 'Logic Flowcharts' },
                { number: '520+', label: isHindi ? 'परीक्षा अभ्यास MCQs' : 'Exam Practice MCQs' }
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`p-3.5 sm:p-4 rounded-xl border text-center sm:text-left flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 transition-all ${
                    isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
                  }`}
                >
                  <div
                    className={`font-display font-extrabold text-2xl sm:text-3xl tabular-nums ${
                      isDark ? 'text-blue-400' : i % 2 === 1 ? 'text-[#AD5228]' : 'text-[#3E5D4C]'
                    }`}
                  >
                    {stat.number}
                  </div>
                  <div className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Course Features Showcase */}
        <section
          id="features"
          className={`py-10 sm:py-16 border-t ${
            isDark ? 'bg-[#14171E] border-[#2B313F]' : 'bg-[#E6EBE0] border-[#C4CFBA]'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold uppercase tracking-[0.18em] ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>
                    {isHindi ? 'सम्पूर्ण अध्ययन एक ही जगह' : 'EVERYTHING IN ONE PLATFORM'}
                  </span>
                  <span className={`h-[1.5px] w-14 ${isDark ? 'bg-blue-500/50' : 'bg-[#AD5228]/50'}`} />
                </div>
                <h2
                  className={`font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight ${
                    isDark ? 'text-white' : 'text-[#17231C]'
                  }`}
                >
                  {isHindi ? 'तेज़ और आत्मविश्वास से भरपूर तैयारी' : 'Designed for Fast, Confident Mastery'}
                </h2>
              </div>
              <p className={`text-xs sm:text-sm max-w-md ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                {isHindi
                  ? 'कोई जटिल सेटअप नहीं। C प्रोग्रामिंग सीखने और अभ्यास करने की हर सुविधा आपके ब्राउज़र में उपलब्ध है।'
                  : 'No complex IDE setup required. Everything you need to learn and practice C is built directly into your browser.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                const isWarmAccent = i % 2 === 1;
                return (
                  <div
                    key={i}
                    className={`p-5 sm:p-6 rounded-xl border transition-all ${
                      isDark
                        ? 'bg-[#181B24] border-[#2B313F] text-white hover:border-blue-500/50'
                        : 'bg-[#FAFBF7] border-[#CDD6C3] text-[#17231C] shadow-sm hover:border-[#8FA68B]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                          isDark
                            ? 'bg-blue-600/10 text-blue-400 border-blue-500/30'
                            : isWarmAccent
                            ? 'bg-[#F7E8D8] text-[#AD5228] border-[#DFB999]'
                            : 'bg-[#E2EAE0] text-[#3E5D4C] border-[#B4C4AE]'
                        }`}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span
                        className={`font-display text-lg font-extrabold tracking-wider tabular-nums ${
                          isDark ? 'text-slate-500' : 'text-[#53665A]'
                        }`}
                      >
                        {h.num}
                      </span>
                    </div>
                    <h3 className={`font-bold text-sm sm:text-base mb-1.5 ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
                      {h.title}
                    </h3>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                      {h.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Curriculum Preview Section */}
        <section id="syllabus" className="py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold uppercase tracking-[0.18em] ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>
                    {isHindi ? 'पाठ्यक्रम विवरण' : 'CURRICULUM BREAKDOWN'}
                  </span>
                  <span className={`h-[1.5px] w-12 ${isDark ? 'bg-blue-500/50' : 'bg-[#AD5228]/50'}`} />
                </div>
                <h2
                  className={`font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight ${
                    isDark ? 'text-white' : 'text-[#17231C]'
                  }`}
                >
                  {isHindi ? 'विस्तृत 6-मॉड्यूल सिलेबस' : 'Comprehensive 6-Module Syllabus'}
                </h2>
              </div>
              <button
                onClick={() => onOpenAuth('register')}
                className={`self-stretch sm:self-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-semibold text-xs border shadow-sm transition-all cursor-pointer ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                    : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                }`}
              >
                <span>{isHindi ? 'कोर्स में प्रवेश लें' : 'Enroll in Course'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {curriculumHighlights.map((mod, i) => (
                <div
                  key={i}
                  className={`p-4 sm:p-5 rounded-xl border flex flex-col justify-between transition-all ${
                    isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
                  }`}
                >
                  <div className="space-y-1.5">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isDark ? 'text-blue-400' : 'text-[#3E5D4C]'
                      }`}
                    >
                      {mod.module}
                    </span>
                    <h4 className={`font-bold text-sm sm:text-base ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
                      {mod.title}
                    </h4>
                    <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>{mod.chapters}</p>
                  </div>
                  <div
                    className={`mt-4 pt-3 border-t flex items-center justify-between text-[11px] ${
                      isDark ? 'border-[#2B313F]' : 'border-[#CDD6C3]'
                    }`}
                  >
                    <span className={`inline-flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3E5D4C] dark:text-emerald-400" />
                      {isHindi ? 'विद्यार्थियों हेतु उपलब्ध' : 'Included in Course'}
                    </span>
                    <button
                      onClick={() => onOpenAuth('register')}
                      className={`font-semibold cursor-pointer px-3 py-1 rounded-full border transition-colors ${
                        isDark
                          ? 'text-blue-400 border-blue-500/30 hover:bg-blue-500/10'
                          : 'bg-[#E2EAE0] hover:bg-[#D4E0D1] border-[#B4C4AE] text-[#1B2C22]'
                      }`}
                    >
                      {isHindi ? 'खोलें →' : 'Start →'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Banner */}
        <section id="start-journey" className="py-8 sm:py-12 px-4 sm:px-6">
          <div
            className={`max-w-5xl mx-auto p-6 sm:p-12 rounded-2xl border text-center space-y-4 sm:space-y-6 relative overflow-hidden ${
              isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-sm'
            }`}
          >
            <div className="flex justify-center">
              <CGuruBrandMark isDark={isDark} size="lg" />
            </div>
            <h2
              className={`font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight ${
                isDark ? 'text-white' : 'text-[#17231C]'
              }`}
            >
              {isHindi ? 'आज ही C प्रोग्रामिंग में महारत हासिल करें!' : 'Ready to Master C Programming Today?'}
            </h2>
            <p className={`text-xs sm:text-sm max-w-xl mx-auto leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
              {isHindi
                ? 'विज़ुअल लॉजिक, कोडिंग चैलेंजेस और लाइव ब्राउज़र कम्पाइलर के साथ C को जड़ से सीखें।'
                : 'Build foundational mastery with visual logic, hands-on debugging challenges, and live browser execution.'}
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <button
                onClick={() => onOpenAuth('register')}
                className={`w-full sm:w-auto px-7 py-3 rounded-full font-semibold text-xs sm:text-sm border shadow-sm inline-flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                    : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
                }`}
              >
                <span>{isHindi ? 'नया खाता बनाएं' : 'Create New Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onOpenAuth('login')}
                className={`w-full sm:w-auto px-7 py-3 rounded-full font-semibold text-xs sm:text-sm border transition-all cursor-pointer ${
                  isDark
                    ? 'border-[#2B313F] hover:bg-[#232834] text-slate-200'
                    : 'border-[#B4C4AE] bg-[#E2EAE0] hover:bg-[#D4E0D1] text-[#1B2C22]'
                }`}
              >
                {isHindi ? 'अकाउंट में लॉगिन करें' : 'Log In to Existing Account'}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Quiet Footer */}
      <footer
        className={`border-t py-4 sm:py-5 transition-colors ${
          isDark ? 'bg-[#14171E] border-[#2B313F] text-slate-400' : 'bg-[#FAFBF7] border-[#CDD6C3] text-[#3A4D41]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs">
          <div className="flex items-center gap-2.5">
            <CGuruBrandMark isDark={isDark} size="sm" />
            <span className={`font-display font-extrabold text-base tracking-wide uppercase ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {isHindi ? 'C-Guru अकैडमी' : 'C-Guru Academy'}
            </span>
            <span className={isDark ? 'text-slate-400' : 'text-[#53665A]'}>
              • {lang === 'en' ? 'Complete C Programming Course' : 'सम्पूर्ण C प्रोग्रामिंग कोर्स'}
            </span>
          </div>
          <div className={`flex items-center gap-3 ${isDark ? 'text-slate-400' : 'text-[#3E5D4C] font-semibold'}`}>
            <span>{lang === 'en' ? 'English Global Edition' : getLanguageName(lang)}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

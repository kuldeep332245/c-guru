import React from 'react';
import {
  BookOpen,
  Terminal,
  HelpCircle,
  Code,
  Bug,
  CheckCircle2,
  Clock,
  ArrowRight,
  Flame,
  Award,
  Play,
  BookMarked,
  ShieldCheck,
  Zap,
  FlaskConical
} from 'lucide-react';
import { User, UserProgress, Topic } from '../types';
import { C_TOPICS } from '../data/cTopics';
import { TabType } from './Navbar';

interface HomePageProps {
  user: User | null;
  userProgress: UserProgress;
  isDark: boolean;
  lang: 'hi' | 'en';
  isSubscribed: boolean;
  onGoToTab: (tab: TabType) => void;
  onSelectTopic: (topic: Topic) => void;
  onOpenCompilerWithCode?: (code: string) => void;
  onOpenPayment: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  user,
  userProgress,
  isDark,
  lang,
  isSubscribed,
  onGoToTab,
  onSelectTopic,
  onOpenCompilerWithCode,
  onOpenPayment
}) => {
  const isHindi = lang !== 'en';
  const completedCount = userProgress.completedTopicIds.length;
  const totalTopics = C_TOPICS.length;
  const progressPercent = Math.round((completedCount / totalTopics) * 100);

  // Find next topic to study
  const nextTopic =
    C_TOPICS.find((t) => !userProgress.completedTopicIds.includes(t.id)) || C_TOPICS[0];

  const handleContinueStudy = () => {
    onSelectTopic(nextTopic);
    onGoToTab('tutorials');
  };

  const sampleChallengeCode = `#include <stdio.h>

int main() {
    int n = 7;
    int isPrime = 1;
    
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            isPrime = 0;
            break;
        }
    }
    
    if (isPrime && n > 1) {
        printf("Number %d is a PRIME number!\\n", n);
    } else {
        printf("Number %d is NOT prime.\\n", n);
    }
    
    return 0;
}`;

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-8 space-y-5 sm:space-y-8 animate-in fade-in duration-300">
      {/* 1. HERO GREETING BANNER */}
      <div
        className={`rounded-2xl p-5 sm:p-8 border shadow-sm relative overflow-hidden transition-all ${
          isDark
            ? 'bg-[#181B24] border-[#2B313F]'
            : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        {/* Subtle Editorial Concentric Rings Backdrop */}
        <svg
          viewBox="0 0 360 360"
          className="pointer-events-none absolute -right-14 -top-16 w-72 h-72 opacity-60"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="180" cy="180" r="165" stroke={isDark ? '#252B3B' : '#CDD6C3'} strokeWidth="1" />
          <circle cx="180" cy="180" r="115" stroke={isDark ? '#1F2533' : '#D5DEC9'} strokeWidth="1" />
        </svg>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                  isDark ? 'text-blue-400' : 'text-[#AD5228]'
                }`}
              >
                {isHindi ? 'C-Guru अकैडमी • सम्पूर्ण C मास्टरक्लास' : 'C-GURU ACADEMY • COMPLETE C MASTERY'}
              </span>
              <span className={`h-[1.5px] w-12 ${isDark ? 'bg-blue-500/50' : 'bg-[#AD5228]/50'}`} />
            </div>

            <h1 className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight leading-[1.02] ${
              isDark ? 'text-white' : 'text-[#17231C]'
            }`}>
              {lang === 'hi' ? 'स्वागत है, ' : 'Welcome Back, '}
              <span className={isDark ? 'text-blue-400' : 'text-[#3E5D4C]'}>
                {user ? user.name : (lang === 'hi' ? 'विद्यार्थी' : 'Student')}
              </span>
            </h1>

            <p className={`text-xs sm:text-base leading-relaxed italic ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
              {lang === 'hi'
                ? 'शून्य से फ़ाइल हैंडलिंग तक अपनी C प्रोग्रामिंग यात्रा जारी रखें।'
                : 'Continue mastering C programming from zero to pointers and persistent file handling.'}
            </p>

            {/* Quick stats row */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] sm:text-xs font-medium">
              <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border ${
                isDark ? 'border-[#2B313F] bg-[#13161D] text-slate-200' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22]'
              }`}>
                <Flame className={`w-3.5 h-3.5 fill-current ${isDark ? 'text-amber-400' : 'text-[#AD5228]'}`} />
                <span>
                  {userProgress.streakDays} {lang === 'hi' ? 'दिन की निरंतरता' : 'Day Streak'}
                </span>
              </div>

              <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border ${
                isDark ? 'border-[#2B313F] bg-[#13161D] text-slate-200' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22]'
              }`}>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                <span>
                  {completedCount} / {totalTopics} {lang === 'hi' ? 'अध्याय पूर्ण' : 'Topics Completed'}
                </span>
              </div>

              <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border ${
                isDark ? 'border-[#2B313F] bg-[#13161D] text-slate-200' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22]'
              }`}>
                <HelpCircle className={`w-3.5 h-3.5 ${isDark ? 'text-blue-400' : 'text-[#3E5D4C]'}`} />
                <span>
                  {Object.keys(userProgress.quizScores).length} {lang === 'hi' ? 'क्विज़ उत्तीर्ण' : 'Quizzes Passed'}
                </span>
              </div>

              <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-semibold ${
                isDark
                  ? 'border-blue-500/30 bg-blue-500/10 text-blue-400'
                  : 'border-[#DFB999] bg-[#F7E8D8] text-[#6D3115]'
              }`}>
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'सम्पूर्ण C मास्टरक्लास' : 'Complete C Masterclass'}</span>
              </div>
            </div>
          </div>

          {/* Quick Progress Bar Card */}
          <div
            className={`w-full md:w-72 p-4 sm:p-5 rounded-xl border space-y-3 shrink-0 ${
              isDark ? 'bg-[#13161D] border-[#2B313F]' : 'bg-[#E6EBE0]/80 border-[#C4CFBA]'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className={`uppercase tracking-wider text-[11px] ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                {lang === 'hi' ? 'कोर्स प्रगति' : 'Course Progress'}
              </span>
              <span className={`font-bold text-sm ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>{progressPercent}%</span>
            </div>

            {/* Progress track */}
            <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-[#2B313F]' : 'bg-[#CDD6C3]'}`}>
              <div
                className={`h-full rounded-full transition-all duration-500 ${isDark ? 'bg-blue-600' : 'bg-[#3E5D4C]'}`}
                style={{ width: `${Math.max(5, progressPercent)}%` }}
              />
            </div>

            <div className={`flex items-center justify-between text-[11px] pt-0.5 ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
              <span>{completedCount} {lang === 'hi' ? 'पूर्ण' : 'Chapters'}</span>
              <span>{totalTopics - completedCount} {lang === 'hi' ? 'शेष' : 'Remaining'}</span>
            </div>

            <button
              onClick={handleContinueStudy}
              className={`group w-full pl-5 pr-2 py-2 rounded-full text-xs font-semibold border shadow-sm flex items-center justify-between transition-all active:scale-95 cursor-pointer ${
                isDark
                  ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                  : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
              }`}
            >
              <span>{lang === 'hi' ? 'सीखना जारी रखें' : 'Continue Learning'}</span>
              <span className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-0.5 ${
                isDark ? 'bg-white text-blue-600' : 'bg-[#FAFBF7] text-[#AD5228]'
              }`}>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. NEXT UP CHAPTER RECOMMENDATION */}
      <div
        className={`rounded-xl p-4 sm:p-6 border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 ${
          isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3] shadow-xs'
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-bold text-sm sm:text-base shadow-sm shrink-0 border ${
            isDark
              ? 'bg-blue-600 border-blue-600 text-white'
              : 'bg-[#3E5D4C] border-[#2C4437] text-[#FAFBF7]'
          }`}>
            {nextTopic.order}
          </div>
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider border ${
                isDark
                  ? 'bg-blue-500/10 text-blue-400 border-transparent'
                  : 'bg-[#F7E8D8] text-[#6D3115] border-[#DFB999]'
              }`}>
                {lang === 'hi' ? 'अगला अनुशंसित अध्याय' : 'Recommended Next'}
              </span>
              <span className={`text-[11px] flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                <Clock className="w-3 h-3" /> {nextTopic.readTimeMinutes} {lang === 'hi' ? 'मिनट' : 'min'}
              </span>
            </div>
            <h3 className={`text-sm sm:text-lg font-bold truncate ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {lang === 'hi' && nextTopic.titleHindi ? nextTopic.titleHindi : nextTopic.title}
            </h3>
            <p className={`text-xs line-clamp-1 ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
              {lang === 'hi' && nextTopic.summaryHindi ? nextTopic.summaryHindi : nextTopic.summary}
            </p>
          </div>
        </div>

        <button
          onClick={handleContinueStudy}
          className={`w-full sm:w-auto px-5 py-2.5 rounded-lg text-xs font-semibold border flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm shrink-0 cursor-pointer ${
            isDark
              ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
              : 'bg-[#E2EAE0] hover:bg-[#D4E0D1] border-[#B4C4AE] text-[#1B2C22]'
          }`}
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>
            {lang === 'hi' ? `अध्याय ${nextTopic.order} शुरू करें` : `Start Topic ${nextTopic.order}`}
          </span>
        </button>
      </div>

      {/* 3. CORE FEATURES LAUNCHPAD */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className={`text-lg sm:text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
            {isHindi ? 'मुख्य सुविधाएं देखें' : 'Explore Core Features'}
          </h2>
          <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
            {isHindi ? 'C प्रोग्रामिंग सीखने के लिए आवश्यक हर चीज़' : 'Everything you need to master C'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              tab: 'tutorials' as TabType,
              icon: BookOpen,
              title: isHindi ? 'ट्यूटोरियल्स और थ्योरी' : 'Tutorials & Theory',
              desc: isHindi
                ? 'बेसिक सिंटैक्स से लेकर फ़ाइल हैंडलिंग और मेमोरी स्ट्रक्चर तक के सभी व्यवस्थित अध्याय।'
                : '20 structured chapters covering basic syntax up to file handling and memory structures.',
              cta: isHindi ? 'अध्याय खोलें' : 'Open Tutorials',
              peach: false
            },
            {
              tab: 'compiler' as TabType,
              icon: Terminal,
              title: isHindi ? 'ऑनलाइन C कम्पाइलर' : 'Online C Compiler',
              desc: isHindi
                ? 'रियल-टाइम में C कोड लिखें, टेस्ट करें और तुरंत कंसोल आउटपुट प्राप्त करें।'
                : 'Write, test, and execute C code in real time with interactive inputs and console terminal.',
              cta: isHindi ? 'कम्पाइलर खोलें' : 'Open Compiler',
              peach: true
            },
            {
              tab: 'quiz' as TabType,
              icon: HelpCircle,
              title: isHindi ? 'क्विज़ और टेस्ट' : 'Quizzes & Tests',
              desc: isHindi
                ? '500+ अध्याय-वार बहुविकल्पीय प्रश्न और ग्रैंड प्रैक्टिस टेस्ट, तुरंत उत्तर व व्याख्या सहित।'
                : '500+ topic-wise MCQs and grand practice exams with instant feedback and explanations.',
              cta: isHindi ? 'टेस्ट दें' : 'Take Quiz',
              peach: false
            },
            {
              tab: 'programs' as TabType,
              icon: Code,
              title: isHindi ? 'प्रैक्टिकल प्रोग्राम्स लैब' : 'Programs Lab',
              desc: isHindi
                ? '100+ तैयार क्लासिक C प्रोग्राम: लूप्स, ऐरे, स्ट्रिंग्स, रिकर्शन, सॉर्टिंग और फ़ाइल्स।'
                : '100+ ready classic C solutions: loops, arrays, strings, recursion, sorting, and files.',
              cta: isHindi ? 'प्रोग्राम्स देखें' : 'Browse Programs',
              peach: true
            },
            {
              tab: 'lab' as TabType,
              icon: FlaskConical,
              title: isHindi ? 'प्रैक्टिकल लैब मैनुअल' : 'Lab Questions (Practical Manual)',
              desc: isHindi
                ? 'यूनिवर्सिटी के सभी मुख्य लैब प्रश्न: विस्तृत थ्योरी, C कोड और मौखिक परीक्षा (वाइवा) प्रश्नोत्तर।'
                : 'University practical syllabus: detailed conceptual theory, C code, and viva voce exam Q&A.',
              cta: isHindi ? 'लैब प्रश्न देखें' : 'View Lab Questions',
              peach: false
            },
            {
              tab: 'bugs' as TabType,
              icon: Bug,
              title: isHindi ? 'बग हंटर (त्रुटि खोजें)' : 'Bug Hunter',
              desc: isHindi
                ? 'असली C कोड में छिपी सिंटैक्स व मेमोरी की गलतियां पकड़कर अपनी डिबगिंग स्किल पक्की करें।'
                : 'Test your debugging skills by finding subtle syntax and memory bugs in real C snippets.',
              cta: isHindi ? 'त्रुटियां खोजें' : 'Hunt Bugs',
              peach: true
            },
            {
              tab: 'topics' as TabType,
              icon: BookMarked,
              title: isHindi ? 'सभी विषयों की सूची' : 'All Topics Directory',
              desc: isHindi
                ? 'शुरुआती परिचय से डायनामिक मेमोरी मैनेजमेंट तक पूरा सिलेबस रोडमैप एक जगह देखें।'
                : 'Browse the complete syllabus roadmap from introduction to dynamic memory management.',
              cta: isHindi ? 'पाठ्यक्रम देखें' : 'View Curriculum',
              peach: false
            },
            {
              tab: 'dashboard' as TabType,
              icon: Award,
              title: isHindi ? 'प्रोफ़ाइल और प्रमाणपत्र' : 'Profile & Certificate',
              desc: isHindi
                ? 'अपनी प्रगति, अर्जित बैज, बुकमार्क्स देखें और अपना सत्यापित प्रमाणपत्र प्रिंट करें।'
                : 'Check personal stats, unlocked milestones, bookmarks, and print your verified certificate.',
              cta: isHindi ? 'डैशबोर्ड देखें' : 'View Dashboard',
              peach: true
            }
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.tab}
                onClick={() => onGoToTab(card.tab)}
                className={`p-5 rounded-xl border transition-all cursor-pointer group flex flex-col justify-between ${
                  isDark
                    ? 'bg-[#181B24] border-[#2B313F] hover:bg-[#1E222C] hover:border-blue-500'
                    : 'bg-[#FAFBF7] border-[#CDD6C3] hover:border-[#8FA68B] shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                    isDark
                      ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      : card.peach
                      ? 'bg-[#F7E8D8] text-[#AD5228] border-[#DFB999]'
                      : 'bg-[#E2EAE0] text-[#3E5D4C] border-[#B4C4AE]'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className={`font-semibold text-sm transition-colors ${
                    isDark ? 'text-white group-hover:text-blue-400' : 'text-[#17231C] group-hover:text-[#AD5228]'
                  }`}>
                    {card.title}
                  </h3>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                    {card.desc}
                  </p>
                </div>
                <div className="pt-4">
                  <span className={`inline-flex items-center text-xs font-semibold gap-1 px-3 py-1.5 rounded-lg border transition-all ${
                    isDark
                      ? 'border-transparent text-blue-400 group-hover:translate-x-1'
                      : 'bg-[#E2EAE0] group-hover:bg-[#D4E0D1] border-[#B4C4AE] text-[#1B2C22]'
                  }`}>
                    <span>{card.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. CODE CHALLENGE OF THE DAY */}
      <div
        className={`rounded-2xl p-6 sm:p-7 border shadow-sm space-y-4 ${
          isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-lg shadow-sm border ${
              isDark
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-[#AD5228] border-[#8C3F1C] text-[#FAFBF7]'
            }`}>
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className={`text-base font-bold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
                {isHindi ? 'दैनिक C चैलेंज: अभाज्य संख्या जांच (Prime Checker)' : 'Daily C Challenge: Prime Number Checker'}
              </h3>
              <p className={`text-xs ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                {isHindi ? 'अपना लॉजिक परखें और इस प्रोग्राम को लाइव कम्पाइलर में चलाएं।' : 'Test your logic and execute this program live in the compiler.'}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              if (onOpenCompilerWithCode) {
                onOpenCompilerWithCode(sampleChallengeCode);
              }
              onGoToTab('compiler');
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold border transition-all active:scale-95 shadow-sm cursor-pointer ${
              isDark
                ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                : 'bg-[#E2EAE0] hover:bg-[#D4E0D1] border-[#B4C4AE] text-[#1B2C22]'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isHindi ? 'कम्पाइलर में कोड चलाएं' : 'Run Code in Compiler'}</span>
          </button>
        </div>

        <div className={`p-4 rounded-xl border font-mono text-xs overflow-x-auto ${
          isDark ? 'bg-[#12141A] border-[#2B313F] text-emerald-300' : 'bg-[#131815] border-[#27332B] text-emerald-300'
        }`}>
          <pre>{sampleChallengeCode}</pre>
        </div>
      </div>
    </div>
  );
};

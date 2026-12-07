import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Search,
  ArrowRight,
  HelpCircle,
  Code2,
  Layers,
  FileText,
  Lock,
  Crown,
  Sparkles
} from 'lucide-react';
import { Topic, UserProgress } from '../types';
import { C_TOPICS } from '../data/cTopics';
import { translateCategory } from '../utils/i18nHelpers';

interface AllTopicsDirectoryProps {
  onSelectTopic: (topic: Topic) => void;
  lang: 'hi' | 'en';
  isDark: boolean;
  userProgress: UserProgress;
  isSubscribed: boolean;
  onOpenPayment: () => void;
}

export const AllTopicsDirectory: React.FC<AllTopicsDirectoryProps> = ({
  onSelectTopic,
  lang,
  isDark,
  userProgress,
  isSubscribed,
  onOpenPayment
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { id: 'All', labelEn: `All Topics (${C_TOPICS.length})`, labelHi: `सभी विषय (${C_TOPICS.length})` },
    { id: 'Basics', labelEn: 'Level 0 Basics', labelHi: 'लेवल 0: बुनियादी' },
    { id: 'Control Flow', labelEn: 'Control & Loops', labelHi: 'कंडीशन्स और लूप्स' },
    { id: 'Data Structures', labelEn: 'Arrays & Structures', labelHi: 'ऐरे, स्ट्रिंग्स व स्ट्रक्चर' },
    { id: 'Memory & Files', labelEn: 'Memory & File Handling', labelHi: 'मेमोरी व फाइल हैंडलिंग' }
  ];

  const filteredTopics = C_TOPICS.filter((t) => {
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      t.title.toLowerCase().includes(q) ||
      t.titleHindi.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all ${
          isDark
            ? 'bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-950/40 border-slate-800'
            : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <div className={`p-2.5 rounded-2xl shadow-sm border ${
              isDark
                ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white border-transparent'
                : 'bg-[#3E5D4C] text-[#FAFBF7] border-[#2C4437]'
            }`}>
              <Layers className="w-5 h-5" />
            </div>
            <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {lang === 'hi' ? 'C प्रोग्रामिंग के सभी विषय' : 'C Programming Full Curriculum'}
            </h1>
          </div>
          <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
            {lang === 'hi'
              ? 'प्रत्येक टॉपिक में 400+ शब्दों की सरल थ्योरी, प्रैक्टिकल कोडिंग और 40 प्रश्नों का टेस्ट (20 सरल + 20 कठिन) शामिल है।'
              : 'Complete zero to file handling curriculum with 400+ words structured theory, interactive code, and 40-Q mastery tests.'}
          </p>
        </div>

        {/* Quick Search */}
        <div className="relative w-full md:w-80">
          <Search className={`w-4 h-4 absolute left-3.5 top-3.5 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`} />
          <input
            type="text"
            placeholder={lang === 'hi' ? 'कोई भी टॉपिक खोजें...' : 'Search curriculum...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-2.5 rounded-2xl border text-sm transition-all focus:outline-none ${
              isDark
                ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-blue-500'
                : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] placeholder-[#53665A] focus:border-[#3E5D4C]'
            }`}
          />
        </div>
      </div>

      {/* Full Curriculum Overview */}
      <div
        className={`p-4 sm:p-5 rounded-2xl border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
          isDark
            ? 'bg-gradient-to-r from-blue-950/40 via-slate-900 to-indigo-950/40 border-blue-500/30'
            : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm border ${
            isDark
              ? 'bg-blue-600 text-white border-transparent'
              : 'bg-[#E2EAE0] text-[#3E5D4C] border-[#B4C4AE]'
          }`}>
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className={`font-extrabold text-sm sm:text-base ${isDark ? 'text-blue-400' : 'text-[#17231C]'}`}>
                {lang === 'hi' ? 'सम्पूर्ण C प्रोग्रामिंग पाठ्यक्रम (सभी 20 चैप्टर्स अनलॉक)' : 'Complete C Programming Curriculum (All 20 Modules Unlocked)'}
              </h3>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                isDark
                  ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                  : 'bg-[#F7E8D8] text-[#6D3115] border-[#DFB999]'
              }`}>
                {lang === 'hi' ? 'पूर्ण एक्सेस' : 'ALL ACCESS'}
              </span>
            </div>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
              {lang === 'hi'
                ? 'सभी 20 टॉपिक्स, कम्पाइलर, प्रैक्टिकल लैब प्रश्न और क्विज़ पूरी तरह से उपलब्ध हैं।'
                : 'All 20 modules, in-browser compiler, practical lab questions, and quizzes are fully accessible for all students.'}
            </p>
          </div>
        </div>
      </div>

      {/* Categories Filter Tabs (Scrollable on mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:flex-wrap">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? isDark
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20 scale-[1.02]'
                    : 'bg-[#3E5D4C] border-[#2C4437] text-[#FAFBF7] shadow-xs font-bold'
                  : isDark
                  ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
            >
              {lang === 'hi' ? cat.labelHi : cat.labelEn}
            </button>
          );
        })}
      </div>

      {/* Grid of All Topics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
        {filteredTopics.map((topic) => {
          const isDone = userProgress.completedTopicIds.includes(topic.id);
          const score = userProgress.quizScores[topic.id];

          return (
            <div
              key={topic.id}
              onClick={() => onSelectTopic(topic)}
              className={`rounded-2xl sm:rounded-3xl p-4 sm:p-6 border transition-all hover:shadow-md hover:scale-[1.01] cursor-pointer flex flex-col justify-between group ${
                isDark
                  ? 'bg-slate-900/70 border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-900'
                  : 'bg-[#FAFBF7] border-[#CDD6C3] hover:border-[#8FA68B] shadow-xs'
              } ${isDone ? (isDark ? 'border-emerald-500/30' : 'border-[#3E5D4C]') : ''}`}
            >
              <div className="space-y-3">
                {/* Header row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${
                      isDark
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        : 'bg-[#F7E8D8] text-[#6D3115] border-[#DFB999]'
                    }`}>
                      {lang === 'hi' ? `अध्याय ${topic.order}` : `Module ${topic.order}`}
                    </span>
                    <span className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                      {translateCategory(topic.category, lang === 'hi')}
                    </span>
                  </div>

                  {isDone ? (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{lang === 'hi' ? 'पूर्ण' : 'Done'}</span>
                    </span>
                  ) : (
                    <span className={`text-[11px] flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{topic.readTimeMinutes} {lang === 'hi' ? 'मिनट' : 'min'}</span>
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3
                  className={`text-base sm:text-lg font-bold transition-colors ${
                    isDark ? 'text-slate-100 group-hover:text-blue-400' : 'text-[#17231C] group-hover:text-[#AD5228]'
                  }`}
                >
                  {lang === 'hi' ? topic.titleHindi : topic.title}
                </h3>

                {/* Summary */}
                <p className={`text-xs line-clamp-2 leading-relaxed ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                  {lang === 'hi' ? topic.summaryHindi : topic.summary}
                </p>

                {/* Feature Chips */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2 text-[10px] font-bold">
                  <span className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                    isDark ? 'border-slate-800 bg-slate-950 text-slate-400' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22]'
                  }`}>
                    <FileText className={`w-3 h-3 ${isDark ? 'text-cyan-400' : 'text-[#3E5D4C]'}`} />
                    <span>{lang === 'hi' ? '400+ शब्द' : '400+ Words'}</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                    isDark ? 'border-slate-800 bg-slate-950 text-slate-400' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22]'
                  }`}>
                    <Code2 className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                    <span>{lang === 'hi' ? 'प्रैक्टिकल कोड' : 'Practical Code'}</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                    isDark ? 'border-blue-500/30 bg-blue-500/10 text-blue-400' : 'border-[#DFB999] bg-[#F7E8D8] text-[#6D3115]'
                  }`}>
                    <HelpCircle className="w-3 h-3" />
                    <span>{lang === 'hi' ? '40 प्रश्न टेस्ट' : '40-Q Test'}</span>
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div
                className={`pt-4 border-t mt-4 flex items-center justify-between ${
                  isDark ? 'border-slate-800' : 'border-[#CDD6C3]'
                }`}
              >
                <span className={`text-xs font-bold flex items-center gap-1 px-3 py-1.5 rounded-lg border transition-all ${
                  isDark
                    ? 'border-transparent text-blue-500 group-hover:translate-x-1'
                    : 'bg-[#E2EAE0] group-hover:bg-[#D4E0D1] border-[#B4C4AE] text-[#1B2C22]'
                }`}>
                  <span>{lang === 'hi' ? 'यह विषय पढ़ें' : 'Open Topic'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>

                {score && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    {lang === 'hi' ? `क्विज़: ${score.percentage}%` : `Quiz: ${score.percentage}%`}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

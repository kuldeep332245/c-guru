import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Search,
  ArrowRight,
  Sparkles,
  HelpCircle,
  Code2,
  Clock,
  Layers,
  Award,
  Lock
} from 'lucide-react';
import { Topic, UserProgress } from '../types';
import { C_TOPICS } from '../data/cTopics';
import { TopicDetailView } from './TopicDetailView';
import { translateCategory } from '../utils/i18nHelpers';

interface TutorialViewerProps {
  currentTopic: Topic;
  onSelectTopic: (topic: Topic) => void;
  lang: 'hi' | 'en';
  isDark: boolean;
  userProgress: UserProgress;
  isSubscribed: boolean;
  onOpenPayment: () => void;
  onToggleComplete: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  onOpenInCompiler: (code: string) => void;
  onRecordQuizScore: (topicId: string, score: number, total: number) => void;
}

export const TutorialViewer: React.FC<TutorialViewerProps> = ({
  currentTopic,
  onSelectTopic,
  lang,
  isDark,
  userProgress,
  isSubscribed,
  onOpenPayment,
  onToggleComplete,
  onToggleBookmark,
  onOpenInCompiler,
  onRecordQuizScore
}) => {
  // If activeTopicOpened is true, we show the dedicated TopicDetailView
  const [activeTopicOpened, setActiveTopicOpened] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Basics',
    'Control Flow',
    'Functions & Pointers',
    'Data Structures',
    'Memory & Files'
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

  const handleOpenTopic = (t: Topic) => {
    onSelectTopic(t);
    setActiveTopicOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If a topic is opened in detail view:
  if (activeTopicOpened) {
    return (
      <TopicDetailView
        topic={currentTopic}
        onBack={() => setActiveTopicOpened(false)}
        lang={lang}
        isDark={isDark}
        userProgress={userProgress}
        isSubscribed={isSubscribed}
        onOpenPayment={onOpenPayment}
        onToggleComplete={onToggleComplete}
        onToggleBookmark={onToggleBookmark}
        onOpenInCompiler={onOpenInCompiler}
        onRecordQuizScore={onRecordQuizScore}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all ${
          isDark
            ? 'bg-slate-900/90 border-slate-800'
            : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className={`p-2.5 rounded-xl shadow-sm border ${
              isDark
                ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white border-transparent'
                : 'bg-[#3E5D4C] text-[#FAFBF7] border-[#2C4437]'
            }`}>
              <BookOpen className="w-5 h-5" />
            </div>
            <h1 className={`text-xl sm:text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {lang === 'hi' ? 'C प्रोग्रामिंग विषय सूची (0 से File Handling)' : 'Complete C Language Curriculum'}
            </h1>
          </div>
          <p className={`text-xs sm:text-sm pl-0 sm:pl-11 ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
            {lang === 'hi'
              ? 'किसी भी टॉपिक पर क्लिक करें - अंदर विस्तृत थ्योरी, प्रैक्टिकल कोडिंग और 40 प्रश्नों का टेस्ट मिलेगा!'
              : 'Click any topic to open its dedicated learning space with theory, hands-on practicals, and 40-question quiz!'}
          </p>
        </div>

        {/* Quick Search */}
        <div className="relative w-full md:w-72">
          <Search className={`w-4 h-4 absolute left-3 top-3 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`} />
          <input
            type="text"
            placeholder={lang === 'hi' ? 'टॉपिक खोजें...' : 'Search curriculum...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition-colors ${
              isDark
                ? 'bg-slate-950/80 border-slate-800 text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500'
                : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] placeholder:text-[#53665A] focus:border-[#3E5D4C]'
            }`}
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                isSelected
                  ? isDark
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-[#3E5D4C] text-[#FAFBF7] border-[#2C4437] shadow-xs font-bold'
                  : isDark
                  ? 'bg-[#181B24] border-[#2B313F] text-slate-300 hover:text-white hover:border-[#3E465A]'
                  : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
            >
              {translateCategory(cat, lang === 'hi')}
            </button>
          );
        })}
      </div>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTopics.map((topic) => {
          const isDone = userProgress.completedTopicIds.includes(topic.id);
          const quizScore = userProgress.quizScores[topic.id];

          return (
            <div
              key={topic.id}
              onClick={() => handleOpenTopic(topic)}
              className={`rounded-2xl p-5 sm:p-6 border shadow-sm transition-all hover:shadow-md hover:scale-[1.01] cursor-pointer flex flex-col justify-between group ${
                isDark
                  ? 'bg-[#181B24] border-[#2B313F] hover:border-blue-500/50'
                  : 'bg-[#FAFBF7] border-[#CDD6C3] hover:border-[#8FA68B]'
              } ${isDone ? 'ring-1 ring-[#3E5D4C]/40' : ''}`}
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
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isDone ? (
                      <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{lang === 'hi' ? 'पूर्ण' : 'Completed'}</span>
                      </span>
                    ) : (
                      <span className={`text-[11px] flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                        <Clock className="w-3.5 h-3.5" />
                        <span>{topic.readTimeMinutes} {lang === 'hi' ? 'मिनट' : 'min'}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className={`text-base sm:text-lg font-bold transition-colors ${
                  isDark
                    ? 'text-white group-hover:text-blue-400'
                    : 'text-[#17231C] group-hover:text-[#AD5228]'
                }`}>
                  {lang === 'hi' ? topic.titleHindi : topic.title}
                </h3>

                {/* Summary */}
                <p className={`text-xs line-clamp-2 leading-relaxed ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                  {lang === 'hi' ? topic.summaryHindi : topic.summary}
                </p>

                {/* Badges: Theory, Practical, 40-Q Quiz */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[10px] font-semibold">
                  <span className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                    isDark ? 'border-[#2B313F] bg-[#14171E] text-slate-300' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22]'
                  }`}>
                    <BookOpen className={`w-3 h-3 ${isDark ? 'text-blue-400' : 'text-[#3E5D4C]'}`} />
                    <span>{lang === 'hi' ? 'थ्योरी' : 'Theory'}</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                    isDark ? 'border-[#2B313F] bg-[#14171E] text-slate-300' : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22]'
                  }`}>
                    <Code2 className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                    <span>{lang === 'hi' ? 'प्रैक्टिकल' : 'Practical'}</span>
                  </span>
                  <span className={`px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                    isDark ? 'border-amber-500/30 bg-amber-500/10 text-amber-400' : 'border-[#DFB999] bg-[#F7E8D8] text-[#6D3115]'
                  }`}>
                    <HelpCircle className="w-3 h-3" />
                    <span>{lang === 'hi' ? '40-प्रश्नों का टेस्ट' : '40-Q Test'}</span>
                  </span>
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div className={`pt-3.5 border-t mt-4 flex items-center justify-between ${
                isDark ? 'border-[#2B313F]' : 'border-[#CDD6C3]'
              }`}>
                <span className={`text-xs font-bold flex items-center gap-1 px-3 py-1.5 rounded-lg border transition-all ${
                  isDark
                    ? 'border-transparent text-blue-400 group-hover:translate-x-1'
                    : 'bg-[#E2EAE0] group-hover:bg-[#D4E0D1] border-[#B4C4AE] text-[#1B2C22]'
                }`}>
                  <span>{lang === 'hi' ? 'अध्याय खोलें' : 'Open Topic'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>

                {quizScore && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400">
                    {lang === 'hi' ? `क्विज़: ${quizScore.score}/${quizScore.total}` : `Quiz: ${quizScore.score}/${quizScore.total}`}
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

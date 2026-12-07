import React, { useState } from 'react';
import {
  Trophy,
  CheckCircle,
  CheckCircle2,
  Flame,
  Terminal,
  Bug,
  HelpCircle,
  Bookmark,
  Award,
  BookOpen,
  ArrowRight,
  RotateCcw
} from 'lucide-react';
import { User, UserProgress, Topic } from '../types';
import { C_TOPICS, MILESTONES } from '../data/cTopics';
import { CertificateModal } from './CertificateModal';
import { translateCategory } from '../utils/i18nHelpers';

interface DashboardProps {
  user: User | null;
  userProgress: UserProgress;
  isDark: boolean;
  lang: 'hi' | 'en';
  isSubscribed: boolean;
  onOpenPayment: () => void;
  onGoToTopic: (topic: Topic) => void;
  onGoToCompiler: () => void;
  onGoToBugs: () => void;
  onResetProgress: () => void;
  onOpenAuth: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  userProgress,
  isDark,
  lang,
  onGoToTopic,
  onResetProgress,
  onOpenAuth
}) => {
  const [isCertOpen, setIsCertOpen] = useState(false);
  const isHi = lang === 'hi';

  const completedCount = userProgress.completedTopicIds.length;
  const totalTopics = C_TOPICS.length;
  const progressPercent = Math.round((completedCount / totalTopics) * 100);

  // Calculate Quiz average accuracy
  const quizScores = Object.values(userProgress.quizScores);
  const totalScoreObtained = quizScores.reduce((acc, curr) => acc + curr.score, 0);
  const totalMaxScore = quizScores.reduce((acc, curr) => acc + curr.total, 0);
  const quizAccuracy = totalMaxScore > 0 ? Math.round((totalScoreObtained / totalMaxScore) * 100) : 0;

  const bookmarkedTopics = C_TOPICS.filter((t) =>
    userProgress.bookmarkedTopicIds.includes(t.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Profile & Greeting Card */}
      <div
        className={`rounded-2xl p-6 sm:p-8 border shadow-sm relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all ${
          isDark
            ? 'bg-[#181B24] border-[#2B313F]'
            : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-sm shrink-0 border ${
            isDark
              ? 'bg-blue-600 border-blue-600 text-white'
              : 'bg-[#3E5D4C] border-[#2C4437] text-[#FAFBF7]'
          }`}>
            {user ? user.name.charAt(0).toUpperCase() : (isHi ? 'अ' : 'G')}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className={`text-xl sm:text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
                {isHi
                  ? `स्वागत है, ${user ? user.name : 'विद्यार्थी'}! 👋`
                  : `Welcome back, ${user ? user.name : 'Guest'}! 👋`}
              </h1>
              {progressPercent === 100 && (
                <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                  {isHi ? 'C मास्टर' : 'C Master'}
                </span>
              )}
            </div>

            <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
              {user
                ? user.email
                : isHi
                ? 'अपनी प्रगति को हमेशा के लिए सहेजने के लिए लॉगिन करें'
                : 'Login to save your milestones permanently'}
            </p>

            <div className={`flex flex-wrap items-center gap-3 pt-1 text-xs ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
              <span className={`flex items-center gap-1 font-semibold ${isDark ? 'text-blue-500' : 'text-[#AD5228]'}`}>
                <Flame className={`w-4 h-4 fill-current ${isDark ? 'text-amber-500' : 'text-[#AD5228]'}`} />
                {userProgress.streakDays} {isHi ? 'दिन की निरंतरता' : 'Day Streak'}
              </span>
              <span>•</span>
              <span>
                {isHi
                  ? 'कोर्स: सम्पूर्ण C प्रोग्रामिंग मास्टरक्लास'
                  : `Course: ${user?.course || 'Complete C Programming Masterclass'}`}
              </span>
            </div>
          </div>
        </div>

        {/* Certificate & Auth CTA */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsCertOpen(true)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm border shadow-sm transition-all active:scale-95 cursor-pointer ${
              isDark
                ? 'bg-blue-600 hover:bg-blue-500 border-blue-600 text-white'
                : 'bg-[#AD5228] hover:bg-[#94431E] border-[#8C3F1C] text-[#FAFBF7]'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>{isHi ? 'प्रमाणपत्र देखें' : 'View Certificate'}</span>
          </button>

          {!user && (
            <button
              onClick={onOpenAuth}
              className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isDark
                  ? 'border-[#2B313F] bg-[#14171E] text-slate-200 hover:bg-[#1E222C]'
                  : 'border-[#B4C4AE] bg-[#E2EAE0] text-[#1B2C22] hover:bg-[#D4E0D1]'
              }`}
            >
              {isHi ? 'लॉगिन / रजिस्टर' : 'Login / Register'}
            </button>
          )}
        </div>
      </div>

      {/* Active Course Pass Card */}
      <div
        className={`rounded-2xl p-6 sm:p-7 border shadow-sm relative overflow-hidden transition-all ${
          isDark
            ? 'bg-[#181B24] border-emerald-500/30'
            : 'bg-[#E4ECE1] border-[#B0C2AC]'
        }`}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm shrink-0 border ${
              isDark ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-[#3E5D4C] border-[#2C4437] text-[#FAFBF7]'
            }`}>
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`font-bold text-base sm:text-lg ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
                  {isHi
                    ? `सम्पूर्ण C पाठ्यक्रम (सभी ${totalTopics} अध्याय अनलॉक)`
                    : 'Complete C Curriculum (All Chapters Unlocked)'}
                </span>
                <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${
                  isDark
                    ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                    : 'bg-[#F7E8D8] text-[#6D3115] border-[#DFB999]'
                }`}>
                  {isHi ? 'सक्रिय' : 'Full Access'}
                </span>
              </div>

              <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-300' : 'text-[#20392B]'}`}>
                {isHi
                  ? `सभी ${totalTopics} चैप्टर्स, कम्पाइलर और प्रैक्टिकल लैब प्रश्न पूरी तरह से अनलॉक हैं।`
                  : 'All curriculum modules, playground compiler, and practical lab programs are fully unlocked.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Metric Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Topics Progress */}
        <div
          className={`rounded-2xl p-5 border shadow-sm space-y-2 transition-all ${
            isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
          }`}
        >
          <div className={`flex items-center justify-between text-xs font-semibold uppercase tracking-wider ${
            isDark ? 'text-slate-400' : 'text-[#53665A]'
          }`}>
            <span>{isHi ? 'कोर्स प्रगति' : 'Course Progress'}</span>
            <BookOpen className={`w-4 h-4 ${isDark ? 'text-blue-500' : 'text-[#AD5228]'}`} />
          </div>
          <div className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
            {progressPercent}%
          </div>
          <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-[#2B313F]' : 'bg-[#CDD6C3]'}`}>
            <div
              className={`h-full rounded-full transition-all duration-500 ${isDark ? 'bg-blue-600' : 'bg-[#3E5D4C]'}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
            {isHi ? `${totalTopics} में से ${completedCount} अध्याय पूर्ण` : `${completedCount} of ${totalTopics} modules finished`}
          </p>
        </div>

        {/* Quizzes Accuracy */}
        <div
          className={`rounded-2xl p-5 border shadow-sm space-y-2 transition-all ${
            isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
          }`}
        >
          <div className={`flex items-center justify-between text-xs font-semibold uppercase tracking-wider ${
            isDark ? 'text-slate-400' : 'text-[#53665A]'
          }`}>
            <span>{isHi ? 'क्विज़ सटीकता' : 'Quiz Accuracy'}</span>
            <HelpCircle className="w-4 h-4 text-emerald-700 dark:text-emerald-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-emerald-700 dark:text-emerald-500">
            {quizAccuracy}%
          </div>
          <p className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
            {isHi ? `${totalMaxScore} में से ${totalScoreObtained} सही उत्तर` : `${totalScoreObtained} correct out of ${totalMaxScore} questions`}
          </p>
        </div>

        {/* Bugs Diagnosed */}
        <div
          className={`rounded-2xl p-5 border shadow-sm space-y-2 transition-all ${
            isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
          }`}
        >
          <div className={`flex items-center justify-between text-xs font-semibold uppercase tracking-wider ${
            isDark ? 'text-slate-400' : 'text-[#53665A]'
          }`}>
            <span>{isHi ? 'हल किए बग्स' : 'Bugs Solved'}</span>
            <Bug className="w-4 h-4 text-rose-700 dark:text-rose-500" />
          </div>
          <div className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
            {userProgress.bugsSolvedIds.length}
          </div>
          <p className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
            {isHi ? 'डिबगिंग चुनौतियां पूर्ण कीं' : 'Debugging challenges conquered'}
          </p>
        </div>

        {/* Compiler Runs */}
        <div
          className={`rounded-2xl p-5 border shadow-sm space-y-2 transition-all ${
            isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
          }`}
        >
          <div className={`flex items-center justify-between text-xs font-semibold uppercase tracking-wider ${
            isDark ? 'text-slate-400' : 'text-[#53665A]'
          }`}>
            <span>{isHi ? 'कम्पाइलर रन' : 'Compiler Runs'}</span>
            <Terminal className={`w-4 h-4 ${isDark ? 'text-blue-500' : 'text-[#3E5D4C]'}`} />
          </div>
          <div className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
            {userProgress.compilerRunsCount}
          </div>
          <p className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
            {isHi ? 'प्लेग्राउंड में चलाए गए C प्रोग्राम' : 'C programs executed in playground'}
          </p>
        </div>
      </div>

      {/* Learning Milestones Badges */}
      <div
        className={`rounded-2xl p-6 sm:p-7 border shadow-sm space-y-5 transition-all ${
          isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-[#AD5228]'}`} />
            <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {isHi ? 'उपलब्धियां एवं बैज' : 'Learning Milestones & Badges'}
            </h2>
          </div>
          <span className={`text-xs font-semibold ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`}>
            {userProgress.milestonesUnlocked.length}/{MILESTONES.length} {isHi ? 'अनलॉक' : 'Unlocked'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {MILESTONES.map((m) => {
            const isUnlocked = userProgress.milestonesUnlocked.includes(m.id);

            return (
              <div
                key={m.id}
                className={`p-4 rounded-xl border transition-all text-center space-y-2 ${
                  isUnlocked
                    ? isDark
                      ? 'bg-[#14171E] border-blue-500/40 shadow-sm'
                      : 'bg-[#F7E8D8] border-[#DFB999] shadow-sm'
                    : isDark
                    ? 'bg-[#13161D] border-[#2B313F] opacity-50 grayscale'
                    : 'bg-[#E6EBE0]/80 border-[#C4CFBA] opacity-75 grayscale'
                }`}
              >
                <div className="text-3xl">{m.icon}</div>
                <div className={`font-semibold text-xs ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
                  {isHi ? m.titleHindi : m.title}
                </div>
                <p className={`text-[11px] leading-tight ${isDark ? 'text-slate-300' : 'text-[#3A4D41]'}`}>
                  {isHi ? m.descriptionHindi : m.description}
                </p>
                <div className="pt-1">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                      isUnlocked
                        ? isDark
                          ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                          : 'bg-[#FAFBF7] text-[#6D3115] border-[#DFB999]'
                        : isDark
                        ? 'bg-[#2B313F] text-slate-400 border-transparent'
                        : 'bg-[#E2EAE0] text-[#53665A] border-[#B4C4AE]'
                    }`}
                  >
                    {isUnlocked
                      ? isHi ? 'अनलॉक ✓' : 'Unlocked ✓'
                      : isHi ? `${m.requiredProgress}% आवश्यक` : `${m.requiredProgress}% required`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bookmarked Topics Section */}
      {bookmarkedTopics.length > 0 && (
        <div
          className={`rounded-2xl p-6 sm:p-7 border shadow-sm space-y-4 transition-all ${
            isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
          }`}
        >
          <div className="flex items-center gap-2">
            <Bookmark className={`w-5 h-5 fill-current ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`} />
            <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {isHi ? 'बुकमार्क किए गए टॉपिक्स' : 'Bookmarked Topics for Quick Revision'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {bookmarkedTopics.map((top) => (
              <div
                key={top.id}
                onClick={() => onGoToTopic(top)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  isDark
                    ? 'bg-[#14171E] border-[#2B313F] hover:border-blue-500'
                    : 'bg-[#E2EAE0] border-[#B4C4AE] hover:bg-[#D4E0D1]'
                }`}
              >
                <div>
                  <div className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
                    {top.order}. {isHi ? top.titleHindi : top.title}
                  </div>
                  <div className={`text-[11px] ${isDark ? 'text-slate-300' : 'text-[#53665A]'}`}>
                    {translateCategory(top.category, isHi)}
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Learning Roadmap Overview */}
      <div
        className={`rounded-2xl p-6 sm:p-7 border shadow-sm space-y-5 transition-all ${
          isDark ? 'bg-[#181B24] border-[#2B313F]' : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="flex items-center justify-between">
          <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
            {isHi ? 'सीखने का रोडमैप (शून्य से फ़ाइल हैंडलिंग)' : 'Complete C Learning Roadmap'}
          </h2>
        </div>

        <div className="space-y-3">
          {C_TOPICS.map((topic) => {
            const isDone = userProgress.completedTopicIds.includes(topic.id);
            const score = userProgress.quizScores[topic.id];

            return (
              <div
                key={topic.id}
                onClick={() => onGoToTopic(topic)}
                className={`p-3.5 sm:p-4 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer transition-all ${
                  isDone
                    ? isDark
                      ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-500/50'
                      : 'bg-[#E4ECE1] border-[#8FA68B] hover:border-[#3E5D4C]'
                    : isDark
                    ? 'bg-slate-950/50 border-slate-800/80 hover:border-slate-700'
                    : 'bg-[#E2EAE0]/70 border-[#B4C4AE] hover:bg-[#D4E0D1]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="shrink-0">
                    {isDone ? (
                      <CheckCircle className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                    ) : (
                      <div className={`w-5 h-5 rounded-full border ${isDark ? 'border-slate-600' : 'border-[#8FA68B]'}`} />
                    )}
                  </div>
                  <div>
                    <div className={`text-xs sm:text-sm font-bold ${isDark ? 'text-slate-200' : 'text-[#17231C]'}`}>
                      {isHi ? `अध्याय ${topic.order}:` : `Module ${topic.order}:`} {isHi ? topic.titleHindi : topic.title}
                    </div>
                    <div className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                      {translateCategory(topic.category, isHi)} • {topic.readTimeMinutes} {isHi ? 'मिनट' : 'min'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {score && (
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
                      isDark
                        ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                        : 'bg-[#F7E8D8] border-[#DFB999] text-[#6D3115]'
                    }`}>
                      {isHi ? `क्विज़: ${score.percentage}%` : `Quiz: ${score.percentage}%`}
                    </span>
                  )}
                  <ArrowRight className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reset Progress Danger Zone */}
      <div className="flex justify-end pt-4">
        <button
          onClick={() => {
            if (window.confirm(isHi ? 'क्या आप सच में अपनी सीखने की प्रगति रीसेट करना चाहते हैं?' : 'Are you sure you want to reset your learning progress?')) {
              onResetProgress();
            }
          }}
          className={`text-xs font-semibold transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-lg border cursor-pointer ${
            isDark
              ? 'border-transparent text-slate-400 hover:text-rose-400'
              : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#3A4D41] hover:text-rose-700 hover:bg-[#D4E0D1]'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isHi ? 'सीखने की प्रगति रीसेट करें' : 'Reset Learning Progress'}</span>
        </button>
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertOpen}
        onClose={() => setIsCertOpen(false)}
        user={user}
        userProgress={userProgress}
        isDark={isDark}
        lang={lang}
      />
    </div>
  );
};

import React, { useState } from 'react';
import {
  Bug,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Code2,
  Terminal,
  Award
} from 'lucide-react';
import { BUG_QUESTIONS } from '../data/bugQuestions';
import { BugQuestion, UserProgress } from '../types';
import { translateDifficulty, translateBugType } from '../utils/i18nHelpers';

interface BugHunterProps {
  isDark: boolean;
  lang: 'hi' | 'en';
  userProgress: UserProgress;
  onBugSolved: (bugId: string) => void;
  onOpenInCompiler: (code: string) => void;
}

export const BugHunter: React.FC<BugHunterProps> = ({
  isDark,
  lang,
  userProgress,
  onBugSolved,
  onOpenInCompiler
}) => {
  const isHi = lang !== 'en';
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [activeBugId, setActiveBugId] = useState<string>(BUG_QUESTIONS[0].id);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const activeBug = BUG_QUESTIONS.find((b) => b.id === activeBugId) || BUG_QUESTIONS[0];
  const isAlreadySolved = userProgress.bugsSolvedIds.includes(activeBug.id);

  const filteredBugs = BUG_QUESTIONS.filter((b) => {
    if (selectedDifficulty === 'All') return true;
    return b.difficulty === selectedDifficulty;
  });

  const handleSelectOption = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    if (selectedOption === activeBug.correctOptionIndex) {
      onBugSolved(activeBug.id);
    }
  };

  const handleSwitchBug = (bug: BugQuestion) => {
    setActiveBugId(bug.id);
    setSelectedOption(null);
    setIsSubmitted(false);
    setShowHint(false);
  };

  const solvedCount = userProgress.bugsSolvedIds.length;
  const isCorrect = selectedOption === activeBug.correctOptionIndex;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Banner */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all ${
          isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className={`p-2.5 rounded-xl border shadow-sm ${
              isDark
                ? 'bg-gradient-to-tr from-rose-600 to-pink-600 text-white border-transparent'
                : 'bg-[#3E5D4C] text-[#FAFBF7] border-[#2C4437]'
            }`}>
              <Bug className="w-5 h-5" />
            </div>
            <h1 className={`text-xl sm:text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {isHi ? 'एरर ढूंढो (बग चैलेंज)' : 'Spot the Bug & Debugging Challenges'}
            </h1>
          </div>
          <p className={`text-xs sm:text-sm pl-0 sm:pl-11 ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
            {isHi
              ? 'असली C प्रोग्राम्स में होने वाली गलतियों को पहचानें और एक प्रो प्रोग्रामर बनें!'
              : 'Analyze buggy C snippets, diagnose compilation & runtime bugs, and master debugging.'}
          </p>
        </div>

        {/* Progress Badge */}
        <div
          className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl border ${
            isDark ? 'bg-slate-950/70 border-slate-800 text-slate-300' : 'bg-[#F7E8D8] border-[#DFB999] text-[#6D3115]'
          }`}
        >
          <Award className={`w-5 h-5 ${isDark ? 'text-rose-500' : 'text-[#AD5228]'}`} />
          <div>
            <div className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-[#6D3115]'}`}>
              {isHi ? 'सुलझाए बग्स' : 'Bugs Solved'}
            </div>
            <div className={`text-base font-extrabold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {solvedCount} / {BUG_QUESTIONS.length}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Bug list + Bug detective panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Bug list with difficulty tabs */}
        <div className="lg:col-span-4 space-y-3">
          {/* Difficulty filter */}
          <div
            className={`flex rounded-2xl p-1 border ${
              isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-[#FAFBF7] border-[#CDD6C3]'
            }`}
          >
            {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => {
              const isSelected = selectedDifficulty === diff;
              return (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-xl transition-all ${
                    isSelected
                      ? isDark
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-[#3E5D4C] text-[#FAFBF7] shadow-xs'
                      : isDark
                      ? 'text-slate-400 hover:text-slate-200'
                      : 'text-[#1B2C22] hover:bg-[#E2EAE0]'
                  }`}
                >
                  {translateDifficulty(diff, isHi)}
                </button>
              );
            })}
          </div>

          {/* Bug questions cards */}
          <div className="space-y-2 max-h-[75vh] overflow-y-auto pr-1">
            {filteredBugs.map((b, idx) => {
              const active = b.id === activeBug.id;
              const solved = userProgress.bugsSolvedIds.includes(b.id);

              return (
                <button
                  key={b.id}
                  onClick={() => handleSwitchBug(b)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                    active
                      ? isDark
                        ? 'bg-slate-800/90 border-blue-500 shadow-md ring-1 ring-blue-500/30'
                        : 'bg-[#E4ECE1] border-[#3E5D4C] shadow-sm ring-1 ring-[#3E5D4C]/30'
                      : isDark
                      ? 'bg-slate-900/80 border-slate-800 hover:bg-slate-800/50'
                      : 'bg-[#FAFBF7] border-[#CDD6C3] hover:bg-[#E2EAE0]'
                  }`}
                >
                  <div className="pt-0.5 shrink-0">
                    {solved ? (
                      <CheckCircle2 className={`w-4 h-4 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`} />
                    ) : (
                      <Bug className={`w-4 h-4 ${isDark ? 'text-rose-400' : 'text-[#AD5228]'}`} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className={`text-xs font-bold truncate ${
                      active ? (isDark ? 'text-white' : 'text-[#17231C]') : (isDark ? 'text-slate-200' : 'text-[#17231C]')
                    }`}>
                      {idx + 1}. {isHi ? b.titleHindi : b.title}
                    </div>
                    <div className={`flex items-center gap-2 mt-1 text-[10px] ${isDark ? 'text-slate-400' : 'text-[#53665A]'}`}>
                      <span className="font-semibold">{translateDifficulty(b.difficulty, isHi)}</span>
                      <span>•</span>
                      <span>{translateBugType(b.bugType, isHi)}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Active Bug Detective Workspace */}
        <div className="lg:col-span-8 space-y-6">
          <div
            className={`rounded-3xl p-6 sm:p-8 border shadow-lg space-y-5 transition-all ${
              isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-[#FAFBF7] border-[#CDD6C3]'
            }`}
          >
            {/* Header info */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                  isDark
                    ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                    : 'bg-[#F7E8D8] text-[#6D3115] border-[#DFB999]'
                }`}>
                  {translateDifficulty(activeBug.difficulty, isHi)}
                </span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                  isDark ? 'border-slate-800 text-slate-300 bg-slate-950/50' : 'border-[#B4C4AE] text-[#1B2C22] bg-[#E2EAE0]'
                }`}>
                  {isHi ? 'प्रकार:' : 'Type:'} {translateBugType(activeBug.bugType, isHi)}
                </span>
              </div>

              {isAlreadySolved && (
                <span className={`text-xs font-bold flex items-center gap-1 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>
                  <CheckCircle2 className="w-4 h-4" />
                  {isHi ? 'सुलझाया गया' : 'Solved'}
                </span>
              )}
            </div>

            <h2 className={`text-xl sm:text-2xl font-extrabold ${isDark ? 'text-white' : 'text-[#17231C]'}`}>
              {isHi ? activeBug.titleHindi : activeBug.title}
            </h2>

            {/* Buggy Code Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={`flex items-center gap-1.5 font-semibold ${isDark ? 'text-rose-400' : 'text-[#AD5228]'}`}>
                  <Bug className="w-3.5 h-3.5" />
                  <span>{isHi ? 'त्रुटिपूर्ण कोड: गलती पहचानें' : 'Buggy Code: Find the flaw'}</span>
                </span>
                <button
                  onClick={() => onOpenInCompiler(activeBug.buggyCode)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border font-sans text-xs font-semibold transition-colors ${
                    isDark
                      ? 'border-slate-800 text-blue-400 hover:text-blue-300'
                      : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
                  }`}
                >
                  <Terminal className="w-3 h-3" />
                  <span>{isHi ? 'कम्पाइलर में जांचें' : 'Test in Playground'}</span>
                </button>
              </div>

              <div className="rounded-2xl border border-rose-900/40 bg-[#070A12] overflow-hidden shadow-inner">
                <pre className="p-4 text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto leading-relaxed">
                  <code>{activeBug.buggyCode}</code>
                </pre>
              </div>
            </div>

            {/* Hint Box Toggle */}
            <div>
              <button
                onClick={() => setShowHint(!showHint)}
                className={`text-xs font-semibold flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-colors ${
                  isDark
                    ? 'border-slate-800 text-blue-400 hover:text-blue-300'
                    : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
                }`}
              >
                <HelpCircle className={`w-4 h-4 ${isDark ? '' : 'text-[#AD5228]'}`} />
                <span>{showHint ? (isHi ? 'हिंट छुपाएं' : 'Hide Hint') : (isHi ? '💡 सरल हिंट देखें' : '💡 Need a Hint?')}</span>
              </button>

              {showHint && (
                <div
                  className={`mt-2 p-3.5 rounded-2xl border text-xs leading-relaxed ${
                    isDark ? 'bg-blue-950/30 border-blue-500/30 text-blue-200' : 'bg-[#F7E8D8] border-[#DFB999] text-[#17231C]'
                  }`}
                >
                  {isHi ? activeBug.hintHindi : activeBug.hint}
                </div>
              )}
            </div>

            {/* Diagnostic Options */}
            <div className="space-y-3 pt-2">
              <h4 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
                {isHi ? 'इस कोड में असली गड़बड़ क्या है?' : 'Select the true cause of this bug:'}
              </h4>

              <div className="space-y-2">
                {(isHi && activeBug.optionsHindi ? activeBug.optionsHindi : activeBug.options).map((opt, idx) => {
                  let btnClasses = `w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between `;

                  if (selectedOption === idx) {
                    btnClasses += isDark
                      ? 'border-blue-500 bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30 '
                      : 'border-[#AD5228] bg-[#F7E8D8] text-[#17231C] font-semibold ring-1 ring-[#AD5228]/40 ';
                  } else {
                    btnClasses += isDark
                      ? 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700 '
                      : 'border-[#C4CFBA] bg-[#E6EBE0] text-[#17231C] hover:bg-[#D4E0D1] ';
                  }

                  if (isSubmitted) {
                    if (idx === activeBug.correctOptionIndex) {
                      btnClasses = `w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold transition-all flex items-center justify-between ${
                        isDark
                          ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500 '
                          : 'border-emerald-600 bg-emerald-100 text-emerald-950 ring-1 ring-emerald-500/40 '
                      }`;
                    } else if (selectedOption === idx && !isCorrect) {
                      btnClasses = `w-full text-left p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold transition-all flex items-center justify-between ${
                        isDark
                          ? 'border-rose-500 bg-rose-500/20 text-rose-300 ring-1 ring-rose-500 '
                          : 'border-rose-500 bg-rose-100 text-rose-950 ring-1 ring-rose-400/40 '
                      }`;
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(idx)}
                      className={btnClasses}
                    >
                      <span>{opt}</span>
                      {isSubmitted && idx === activeBug.correctOptionIndex && (
                        <CheckCircle2 className={`w-4 h-4 shrink-0 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`} />
                      )}
                      {isSubmitted && selectedOption === idx && !isCorrect && (
                        <XCircle className={`w-4 h-4 shrink-0 ${isDark ? 'text-rose-400' : 'text-rose-700'}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit or Next Button */}
            {!isSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={selectedOption === null}
                className={`w-full py-3 rounded-2xl font-bold text-sm shadow-sm border transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 ${
                  isDark
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent'
                    : 'bg-[#AD5228] hover:bg-[#94431E] text-[#FAFBF7] border-[#8C3F1C]'
                }`}
              >
                {isHi ? 'गलती कन्फर्म करें' : 'Diagnose & Submit'}
              </button>
            ) : (
              /* Solution Explanation Card */
              <div className="space-y-4 pt-2">
                <div
                  className={`p-4 rounded-2xl border ${
                    isCorrect
                      ? isDark
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : isDark
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                      : 'bg-rose-50 border-rose-400 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {isCorrect ? (
                      <CheckCircle2 className={`w-5 h-5 ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`} />
                    ) : (
                      <XCircle className={`w-5 h-5 ${isDark ? 'text-rose-400' : 'text-rose-700'}`} />
                    )}
                    <span className="font-bold text-sm">
                      {isCorrect
                        ? (isHi ? 'शानदार! बिल्कुल सही पहचाना!' : 'Spot on! Correct Diagnosis!')
                        : (isHi ? 'यह गलत जवाब था!' : 'Not quite right!')}
                    </span>
                  </div>
                  <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-slate-300' : 'text-[#17231C]'}`}>
                    {isHi ? activeBug.explanationHindi : activeBug.explanation}
                  </p>
                </div>

                {/* Fixed Code Box */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={`flex items-center gap-1.5 font-bold ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isHi ? 'सुधारा हुआ सही कोड:' : 'Corrected / Fixed Code:'}</span>
                    </span>
                    <button
                      onClick={() => onOpenInCompiler(activeBug.fixedCode)}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border font-sans text-xs font-semibold transition-colors ${
                        isDark
                          ? 'border-slate-800 text-blue-400 hover:text-blue-300'
                          : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
                      }`}
                    >
                      <Terminal className="w-3 h-3" />
                      <span>{isHi ? 'सही कोड चलाएं' : 'Run Fixed Code'}</span>
                    </button>
                  </div>
                  <div className="rounded-2xl border border-emerald-900/40 bg-[#070A12] overflow-hidden shadow-inner">
                    <pre className="p-4 text-xs sm:text-sm font-mono text-emerald-200 overflow-x-auto leading-relaxed">
                      <code>{activeBug.fixedCode}</code>
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

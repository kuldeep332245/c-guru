import React, { useState, useEffect } from 'react';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Terminal,
  FileCode,
  FolderTree,
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { C_TEMPLATES, executeCCode, CompileResult } from '../utils/cCompiler';
import { translateCompilerTemplateTitle } from '../utils/i18nHelpers';

interface CompilerPlaygroundProps {
  initialCode?: string;
  isDark: boolean;
  lang: 'hi' | 'en';
  onRunSuccess?: () => void;
}

export const CompilerPlayground: React.FC<CompilerPlaygroundProps> = ({
  initialCode,
  isDark,
  lang,
  onRunSuccess
}) => {
  const isHi = lang !== 'en';
  const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>('hello');
  const [code, setCode] = useState<string>(initialCode || C_TEMPLATES.hello.code);
  const [stdin, setStdin] = useState<string>('');
  const [isRunning, setIsRunning] = useState(false);
  const [compileResult, setCompileResult] = useState<CompileResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeConsoleTab, setActiveConsoleTab] = useState<'output' | 'files'>('output');

  useEffect(() => {
    if (initialCode) {
      setCode(initialCode);
    }
  }, [initialCode]);

  const handleSelectTemplate = (key: string) => {
    setSelectedTemplateKey(key);
    setCode(C_TEMPLATES[key].code);
    setStdin(C_TEMPLATES[key].defaultInput || '');
    setCompileResult(null);
  };

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => {
      const res = executeCCode(code, stdin);
      setCompileResult(res);
      setIsRunning(false);
      if (res.exitCode === 0 && onRunSuccess) {
        onRunSuccess();
      }
    }, 200);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    if (C_TEMPLATES[selectedTemplateKey]) {
      setCode(C_TEMPLATES[selectedTemplateKey].code);
      setStdin(C_TEMPLATES[selectedTemplateKey].defaultInput || '');
    }
    setCompileResult(null);
  };

  const insertSnippet = (snippet: string) => {
    setCode((prev) => prev + '\n' + snippet);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [code, stdin]);

  const lineCount = code.split('\n').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Bar: Template selector & Actions */}
      <div
        className={`rounded-3xl p-5 sm:p-6 border shadow-lg flex flex-wrap items-center justify-between gap-4 transition-all ${
          isDark
            ? 'bg-slate-900/90 border-slate-800'
            : 'bg-[#FAFBF7] border-[#CDD6C3]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <FileCode className={`w-5 h-5 ${isDark ? 'text-blue-500' : 'text-[#AD5228]'}`} />
            <span className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
              {isHi ? 'C प्रोग्राम चुनें:' : 'C Template:'}
            </span>
          </div>

          <select
            value={selectedTemplateKey}
            onChange={(e) => handleSelectTemplate(e.target.value)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border focus:outline-none cursor-pointer ${
              isDark
                ? 'bg-slate-950 border-slate-700 text-slate-100 focus:ring-2 focus:ring-blue-500'
                : 'bg-[#FCFDF9] border-[#B4C4AE] text-[#17231C] focus:border-[#3E5D4C]'
            }`}
          >
            {Object.entries(C_TEMPLATES).map(([key, item]) => (
              <option key={key} value={key}>
                {translateCompilerTemplateTitle(key, item.title, isHi)}
              </option>
            ))}
          </select>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className={`p-2.5 rounded-xl border transition-all hover:scale-105 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300'
                  : 'bg-[#E2EAE0] hover:bg-[#D4E0D1] border-[#B4C4AE] text-[#1B2C22]'
              }`}
              title={isHi ? 'कोड कॉपी करें' : 'Copy Code'}
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>

            <button
              onClick={handleReset}
              className={`p-2.5 rounded-xl border transition-all hover:scale-105 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-300'
                  : 'bg-[#E2EAE0] hover:bg-[#D4E0D1] border-[#B4C4AE] text-[#1B2C22]'
              }`}
              title={isHi ? 'टेम्पलेट रीसेट करें' : 'Reset to Template'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleRun}
            disabled={isRunning}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-sm border transition-all active:scale-95 disabled:opacity-50 ${
              isDark
                ? 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500'
                : 'bg-[#AD5228] hover:bg-[#94431E] text-[#FAFBF7] border-[#8C3F1C]'
            }`}
          >
            <Play className={`w-4 h-4 fill-current ${isRunning ? 'animate-spin' : ''}`} />
            <span>{isRunning ? (isHi ? 'कम्पाइल हो रहा है...' : 'Compiling...') : (isHi ? 'कोड चलाएं' : 'Run Code')}</span>
          </button>
        </div>
      </div>

      {/* Snippet Quick Inserts (Scrollable on mobile) */}
      <div className="flex items-center gap-2 text-xs overflow-x-auto pb-1 no-scrollbar sm:flex-wrap">
        <span className={`font-semibold flex items-center gap-1 shrink-0 ${isDark ? 'text-slate-400' : 'text-[#3A4D41]'}`}>
          <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-blue-400' : 'text-[#AD5228]'}`} />
          <span>{isHi ? 'त्वरित स्निपेट्स:' : 'Snippets:'}</span>
        </span>
        {[
          { label: '+ printf', snippet: 'printf("Hello C-Guru!\\n");' },
          { label: '+ scanf(&x)', snippet: 'scanf("%d", &num);' },
          { label: '+ for loop', snippet: 'for (int i = 0; i < 5; i++) {\n    printf("%d\\n", i);\n}' },
          { label: '+ pointer *p', snippet: 'int *ptr = &val;\nprintf("%d\\n", *ptr);' },
          { label: '+ fopen & fclose', snippet: 'FILE *fp = fopen("data.txt", "w");\nfprintf(fp, "Saved!\\n");\nfclose(fp);' }
        ].map((btn, i) => (
          <button
            key={i}
            onClick={() => insertSnippet(btn.snippet)}
            className={`px-2.5 py-1 rounded-lg border font-mono text-[11px] whitespace-nowrap transition-colors shrink-0 ${
              isDark
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-blue-500 hover:text-white'
                : 'bg-[#E2EAE0] border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1]'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Editor & Console Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Code Editor */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#070A11] overflow-hidden shadow-lg flex flex-col">
          {/* Editor Header */}
          <div className="px-4 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="text-xs font-mono font-bold text-cyan-300 ml-1.5">main.c</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              GCC 11.2 • {lineCount} {isHi ? 'पंक्तियां' : 'lines'}
            </span>
          </div>

          {/* Editor Textarea with Line Numbers */}
          <div className="relative flex-1 min-h-[280px] sm:min-h-[400px] flex">
            {/* Line numbers gutter */}
            <div className="py-3 sm:py-4 pl-2.5 pr-2 text-right select-none font-mono text-[11px] sm:text-xs text-slate-600 bg-black/30 border-r border-slate-800/60 w-9 sm:w-11">
              {Array.from({ length: Math.max(lineCount, 14) }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            {/* Code Input */}
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 p-3 sm:p-4 font-mono text-xs sm:text-sm bg-transparent text-cyan-100 resize-none focus:outline-none leading-relaxed"
              style={{ minHeight: '280px' }}
              placeholder={isHi ? '// यहाँ अपना C प्रोग्राम लिखें...' : '// Write your C program here...'}
            />
          </div>

          {/* Stdin Input Bar */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/80 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
            <span className="text-[11px] sm:text-xs font-mono font-semibold text-cyan-400 shrink-0">
              {isHi ? 'इनपुट (Stdin):' : 'Stdin:'}
            </span>
            <input
              type="text"
              placeholder={isHi ? 'scanf के लिए इनपुट दें (जैसे 25)...' : 'Input data for scanf (e.g. 25)...'}
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              className="flex-1 px-3 py-1.5 rounded-xl text-xs font-mono bg-black/60 border border-slate-700 text-cyan-200 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Output Console / Virtual Files */}
        <div className="lg:col-span-5 rounded-3xl border border-slate-800 bg-[#070A11] overflow-hidden shadow-xl flex flex-col min-w-0 max-w-full">
          {/* Console Header with Tabs */}
          <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveConsoleTab('output')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeConsoleTab === 'output' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>{isHi ? 'कंसोल आउटपुट' : 'Console Output'}</span>
              </button>

              <button
                onClick={() => setActiveConsoleTab('files')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  activeConsoleTab === 'files' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
                }`}
              >
                <FolderTree className="w-3.5 h-3.5" />
                <span>{isHi ? 'वर्चुअल फ़ाइलें' : 'Virtual Files'}</span>
                {compileResult?.virtualFiles && Object.keys(compileResult.virtualFiles).length > 0 && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                )}
              </button>
            </div>

            {compileResult && (
              <div className="flex items-center gap-2 text-xs font-mono">
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    compileResult.exitCode === 0
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-rose-500/20 text-rose-400'
                  }`}
                >
                  {isHi ? `एग्ज़िट ${compileResult.exitCode}` : `Exit ${compileResult.exitCode}`}
                </span>
                <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                  <Clock className="w-3 h-3" />
                  {compileResult.executionTimeMs}ms
                </span>
              </div>
            )}
          </div>

          {/* Console Body */}
          <div className="p-4 flex-1 min-h-[400px] max-h-[520px] overflow-y-auto overflow-x-auto font-mono text-xs leading-relaxed max-w-full">
            {activeConsoleTab === 'output' ? (
              !compileResult ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 py-16 space-y-2">
                  <Terminal className="w-12 h-12 opacity-30 text-blue-500" />
                  <p className="font-sans text-xs">
                    {isHi ? '"कोड चलाएं" बटन दबाकर C कोड निष्पादित करें' : 'Click "Run" or press Ctrl+Enter to execute'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-w-full">
                  {compileResult.stdout && (
                    <div className="text-emerald-300 whitespace-pre-wrap break-all break-words font-mono max-w-full overflow-x-auto">
                      {compileResult.stdout}
                    </div>
                  )}

                  {compileResult.stderr && (
                    <div className="text-rose-400 bg-rose-950/30 p-3.5 rounded-xl border border-rose-900/40 whitespace-pre-wrap break-all break-words flex items-start gap-2 max-w-full">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <div className="min-w-0 flex-1">{compileResult.stderr}</div>
                    </div>
                  )}
                </div>
              )
            ) : (
              /* Virtual Files Tab */
              <div className="space-y-4">
                <p className="text-[11px] font-sans text-slate-400">
                  {isHi
                    ? 'फ़ाइल हैंडलिंग प्रोग्राम द्वारा बनाई गई फाइलें (वर्चुअल डिस्क):'
                    : 'Virtual Disk Filesystem (Files created by fopen / fprintf):'}
                </p>

                {compileResult?.virtualFiles && Object.keys(compileResult.virtualFiles).length > 0 ? (
                  Object.entries(compileResult.virtualFiles).map(([fname, content]) => (
                    <div key={fname} className="rounded-2xl border border-slate-800 bg-black/50 overflow-hidden">
                      <div className="px-3.5 py-1.5 bg-slate-800 text-cyan-400 font-bold text-xs flex items-center justify-between">
                        <span>📄 {fname}</span>
                        <span className="text-[10px] text-slate-400">{content.length} {isHi ? 'बाइट्स' : 'bytes'}</span>
                      </div>
                      <pre className="p-3 text-cyan-100 text-xs whitespace-pre-wrap">
                        {content}
                      </pre>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-slate-500 text-xs font-sans">
                    {isHi
                      ? 'अभी कोई फ़ाइल नहीं बनी है। गतिशील फ़ाइलें बनाने के लिए टेम्पलेट 7 (फ़ाइल हैंडलिंग) चलाएं!'
                      : 'No files currently written. Run Template 7 (File Handling) to create files dynamically!'}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

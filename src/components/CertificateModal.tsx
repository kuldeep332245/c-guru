import React from 'react';
import { X, Award, Download, Printer, CheckCircle } from 'lucide-react';
import { User, UserProgress } from '../types';
import { C_TOPICS } from '../data/cTopics';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  userProgress: UserProgress;
  isDark: boolean;
  lang: 'hi' | 'en';
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  user,
  userProgress,
  isDark,
  lang
}) => {
  if (!isOpen) return null;

  const isHi = lang !== 'en';
  const userName = user?.name || (isHi ? 'छात्र' : 'Scholar');
  const completedCount = userProgress.completedTopicIds.length;
  const totalCount = C_TOPICS.length;
  const certDate = new Date().toLocaleDateString(isHi ? 'hi-IN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div
        className="w-full max-w-2xl rounded-3xl p-6 sm:p-10 shadow-2xl relative border overflow-hidden bg-[#FAFBF7] text-[#17231C] border-[#CDD6C3]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          title={isHi ? 'बंद करें' : 'Close'}
          className="absolute top-4 right-4 p-2 rounded-xl bg-[#E2EAE0] border border-[#B4C4AE] text-[#1B2C22] hover:bg-[#D4E0D1] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Decorative Border */}
        <div className="border-4 border-double border-[#3E5D4C]/60 p-6 sm:p-8 rounded-2xl relative text-center space-y-4 bg-gradient-to-b from-[#E6EBE0]/50 via-[#FAFBF7] to-[#F7E8D8]/35">
          {/* Watermark / Background Crest */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
            <span className="text-9xl font-extrabold font-mono text-[#17231C]">C</span>
          </div>

          {/* Header */}
          <div className="flex items-center justify-center gap-2.5">
            <img src="/c-guru-logo.png" alt="C-Guru" className="w-8 h-8 rounded-lg object-contain bg-[#FCFDF9] p-0.5 shadow-sm border border-[#B4C4AE]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#3E5D4C]">
              {isHi ? 'C-Guru अकैडमी • उपलब्धि प्रमाणपत्र' : 'C-Guru Academy • Certificate of Achievement'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17231C] font-serif">
            {isHi ? 'C प्रोग्रामिंग दक्षता प्रमाणपत्र' : 'Certificate of C Language Mastery'}
          </h2>

          <p className="text-xs sm:text-sm text-[#3A4D41]">
            {isHi ? 'यह प्रमाणित किया जाता है कि' : 'This certifies that'}
          </p>

          {/* Student Name */}
          <div className="text-2xl sm:text-4xl font-bold font-serif text-[#17231C] border-b-2 border-[#AD5228]/60 pb-2 inline-block px-8">
            {userName}
          </div>

          <p className="text-xs sm:text-sm text-[#3A4D41] max-w-lg mx-auto leading-relaxed">
            {isHi ? (
              <>
                ने असाधारण लगन के साथ{' '}
                <strong className="text-[#17231C]">बुनियादी से फ़ाइल हैंडलिंग तक संपूर्ण C प्रोग्रामिंग</strong>{' '}
                का प्रशिक्षण सफलतापूर्वक पूर्ण किया है, जिसमें डेटा टाइप्स, पॉइंटर्स, स्ट्रक्चर्स, डायनामिक मेमोरी आवंटन और व्यावहारिक कोड निष्पादन शामिल हैं।
              </>
            ) : (
              <>
                has demonstrated exceptional dedication and successfully completed rigorous training in
                <strong className="text-[#17231C]"> C Programming from Basics to File Handling</strong>, including
                data types, pointers, structures, dynamic memory allocation (DMA), and file manipulation with practical code execution.
              </>
            )}
          </p>

          {/* Stats Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <div className="px-3.5 py-1 bg-[#E2EAE0] border border-[#B4C4AE] rounded-xl text-xs font-semibold text-[#1B2C22] flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#2F6F52]" />
              <span>
                {isHi ? `${completedCount}/${totalCount} अध्याय पूर्ण` : `${completedCount}/${totalCount} Modules Completed`}
              </span>
            </div>
            <div className="px-3.5 py-1 bg-[#F7E8D8] border border-[#DFB999] rounded-xl text-xs font-semibold text-[#6D3115] flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-[#AD5228]" />
              <span>
                {isHi ? `${userProgress.bugsSolvedIds.length} बग्स सुलझाए` : `${userProgress.bugsSolvedIds.length} Bugs Diagnosed`}
              </span>
            </div>
          </div>

          {/* Quote & Signatures */}
          <div className="pt-6 border-t border-[#CDD6C3] grid grid-cols-2 gap-4 text-left items-end">
            <div>
              <p className="text-[11px] text-[#3A4D41] italic">
                {isHi
                  ? '"C प्रोग्रामिंग अनोखी, सरल और अत्यंत प्रभावशाली भाषा है।"'
                  : '"C is quirky, flawed, and an enormous success."'}
              </p>
              <p className="text-[10px] font-bold text-[#17231C] mt-0.5">
                {isHi ? '— डेनिस एम. रिची, C के जनक' : '— Dennis M. Ritchie, Creator of C'}
              </p>
            </div>

            <div className="text-right">
              <div className="text-xs font-bold text-[#3E5D4C] font-serif">
                {isHi ? 'C-Guru सत्यापन मुहर' : 'C-Guru Verification Seal'}
              </div>
              <p className="text-[11px] text-[#3A4D41]">
                {isHi ? `जारी तिथि: ${certDate}` : `Issued: ${certDate}`}
              </p>
              <p className="text-[9px] font-mono text-[#53665A]">
                {isHi ? 'क्रमांक' : 'ID'}: CGURU-{user?.id || 'DEMO'}-{Date.now().toString(36).toUpperCase()}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-2.5 rounded-2xl font-bold text-sm shadow-sm border bg-[#AD5228] hover:bg-[#94431E] text-[#FAFBF7] border-[#8C3F1C] transition-all hover:scale-105 active:scale-95"
          >
            <Printer className="w-4 h-4" />
            <span>{isHi ? 'सर्टिफिकेट प्रिंट / सेव करें' : 'Print / Save as PDF'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

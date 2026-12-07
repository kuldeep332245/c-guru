// Shared Hindi/English localization helpers for categories, difficulties, bug types, and compiler templates

const CATEGORY_MAP_HI: Record<string, string> = {
  All: 'सभी',
  Basics: 'बुनियादी बातें',
  'Control Flow': 'नियंत्रण एवं लूप्स',
  'Functions & Pointers': 'फ़ंक्शन और पॉइंटर्स',
  'Data Structures': 'ऐरे व डेटा संरचना',
  'Memory & Files': 'मेमोरी और फ़ाइल हैंडलिंग',
  Series: 'श्रेणी (सीरीज़)',
  'Prime & Factors': 'अभाज्य व गुणनखंड',
  'Primes & Factors': 'अभाज्य व गुणनखंड',
  'Number Logic': 'संख्या लॉजिक',
  Patterns: 'पैटर्न प्रोग्राम्स',
  'Strings & Math': 'स्ट्रिंग व गणित',
  'Math & Algorithms': 'गणित व एल्गोरिदम',
  Conditionals: 'शर्तें (if-else)',
  Loops: 'लूप्स',
  Functions: 'फ़ंक्शन्स',
  Pointers: 'पॉइंटर्स',
  'Arrays & Strings': 'ऐरे और स्ट्रिंग्स',
  Structures: 'स्ट्रक्चर्स',
  'Arrays & Matrices': 'ऐरे और मैट्रिक्स',
  'Dynamic Memory': 'डायनामिक मेमोरी',
  'File Handling': 'फ़ाइल हैंडलिंग',
  'Pointers & Functions': 'पॉइंटर्स और फ़ंक्शन्स',
  'Searching & Sorting': 'सर्चिंग और सॉर्टिंग',
  'Control Logic': 'नियंत्रण लॉजिक',
  'Number Theory': 'संख्या सिद्धांत'
};

const DIFFICULTY_MAP_HI: Record<string, string> = {
  All: 'सभी',
  Beginner: 'शुरुआती',
  Intermediate: 'मध्यम',
  Advanced: 'उच्च स्तर',
  Easy: 'सरल',
  Medium: 'मध्यम',
  Hard: 'कठिन',
  easy: 'सरल',
  hard: 'कठिन'
};

const BUG_TYPE_MAP_HI: Record<string, string> = {
  'Syntax Error': 'सिंटैक्स त्रुटि',
  'Runtime / Crash': 'रनटाइम / क्रैश त्रुटि',
  'Logical Error': 'तार्किक त्रुटि',
  'Memory Leak': 'मेमोरी लीक त्रुटि'
};

const COMPILER_TEMPLATE_TITLES_HI: Record<string, string> = {
  hello: '1. हैलो वर्ल्ड प्रोग्राम',
  pointers: '2. पॉइंटर्स और स्वैप (Swap)',
  primes: '3. अभाज्य संख्या जांच (Prime Checker)',
  factorial: '4. रिकर्शन: फ़ैक्टोरियल',
  bubbleSort: '5. बबल सॉर्ट (ऐरे)',
  dma: '6. डायनामिक मेमोरी (malloc और free)',
  fileHandling: '7. फ़ाइल हैंडलिंग (लिखें व पढ़ें)',
  scanfDemo: '8. यूज़र इनपुट (scanf उदाहरण)'
};

const QUIZ_GENERIC_OPTION_HI: Record<string, string> = {
  'Syntax rules are validated strictly by the C compiler': 'C कम्पाइलर द्वारा सिंटैक्स नियमों की सख्ती से जांच की जाती है',
  'Variables occupy infinite memory': 'वेरिएबल्स अनंत मेमोरी घेरते हैं',
  'Functions cannot be used': 'फ़ंक्शन्स का उपयोग नहीं किया जा सकता',
  'Semicolons are prohibited': 'सेमीकॉलन (;) का उपयोग वर्जित है',
  'Memory alignment and precedence apply according to ISO C specification': 'ISO C मानक के अनुसार मेमोरी अलाइनमेंट और प्राथमिकता लागू होती है',
  'Automatic garbage collection occurs': 'स्वचालित गार्बेज कलेक्शन होता है',
  'CPU hardware fault occurs immediately': 'तुरंत CPU हार्डवेयर खराबी आ जाती है',
  'OS replaces code with assembly': 'ऑपरेटिंग सिस्टम कोड को असेंबली से बदल देता है',
  'Yes': 'हाँ',
  'No': 'नहीं',
  'True': 'सत्य (True)',
  'False': 'असत्य (False)',
  'None of the above': 'उपरोक्त में से कोई नहीं',
  'All of the above': 'उपरोक्त सभी',
  'Both A and B': 'A और B दोनों',
  'Compilation error': 'कम्पाइलेशन त्रुटि',
  'Runtime error': 'रनटाइम त्रुटि',
  'Syntax error': 'सिंटैक्स त्रुटि',
  'Undefined behavior': 'अनिश्चित व्यवहार (Undefined behavior)',
  'Program crashed': 'प्रोग्राम क्रैश हो गया',
  'Successful execution without error': 'बिना किसी त्रुटि के सफल निष्पादन',
  'Memory full': 'मेमोरी भर गई',
  'Restart program': 'प्रोग्राम पुनः आरंभ करें',
  'Completely Case-sensitive': 'पूर्णतः केस-सेंसिटिव (छोटे-बड़े अक्षरों में अंतर)',
  'Case-insensitive': 'केस-इनसेंसिटिव (कोई अंतर नहीं)',
  'Case-sensitive only in Linux': 'केवल Linux में केस-सेंसिटिव',
  'Depends on editor': 'एडिटर पर निर्भर करता है',
  'Semicolon (;)': 'सेमीकॉलन (;)',
  'Colon (:)': 'कोलन (:)',
  'Period (.)': 'डॉट (.)',
  'Comma (,)': 'कॉमा (,)'
};

export function translateCategory(category: string, isHi: boolean): string {
  if (!isHi) return category;
  return CATEGORY_MAP_HI[category] || category;
}

export function translateDifficulty(difficulty: string, isHi: boolean): string {
  if (!isHi) return difficulty;
  return DIFFICULTY_MAP_HI[difficulty] || difficulty;
}

export function translateBugType(bugType: string, isHi: boolean): string {
  if (!isHi) return bugType;
  return BUG_TYPE_MAP_HI[bugType] || bugType;
}

export function translateCompilerTemplateTitle(key: string, fallbackTitle: string, isHi: boolean): string {
  if (!isHi) return fallbackTitle;
  return COMPILER_TEMPLATE_TITLES_HI[key] || fallbackTitle;
}

export function translateQuizOption(option: string, isHi: boolean): string {
  if (!isHi) return option;
  return QUIZ_GENERIC_OPTION_HI[option] || option;
}

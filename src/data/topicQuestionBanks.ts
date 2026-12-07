import { QuizQuestion } from '../types';

/**
 * Master Question Bank: 13 Topics x 40 Questions (20 Easy + 20 Hard) = 520 Total Questions
 * Handcrafted with high accuracy and authentic Hindi translations.
 */

export const TOPIC_RAW_BANKS: Record<string, { easy: Omit<QuizQuestion, 'difficulty'>[]; hard: Omit<QuizQuestion, 'difficulty'>[] }> = 
{
  "program-structure": {
    "easy": [
      {
        "id": "ps-e1",
        "question": "Who developed the C programming language?",
        "questionHindi": "C प्रोग्रामिंग भाषा का विकास किसने किया था?",
        "options": [
          "James Gosling",
          "Dennis Ritchie",
          "Bjarne Stroustrup",
          "Ken Thompson"
        ],
        "correctIndex": 1,
        "explanation": "Dennis Ritchie created C in 1972 at AT&T Bell Laboratories.",
        "explanationHindi": "डेनिस रिची ने 1972 में बेल लैब्स में C भाषा का निर्माण किया था।"
      },
      {
        "id": "ps-e2",
        "question": "What is the mandatory entry point of every standard C program?",
        "questionHindi": "प्रत्येक C प्रोग्राम का निष्पादन किस फंक्शन से अनिवार्य रूप से शुरू होता है?",
        "options": [
          "start()",
          "init()",
          "main()",
          "run()"
        ],
        "correctIndex": 2,
        "explanation": "Execution of every C program begins at the first line of main().",
        "explanationHindi": "हर C प्रोग्राम का निष्पादन हमेशा main() फंक्शन से शुरू होता है।"
      },
      {
        "id": "ps-e3",
        "question": "Which symbol is used at the beginning of preprocessor directives in C?",
        "questionHindi": "C भाषा में प्रीप्रोसेसर निर्देशों के आरंभ में कौन-सा चिह्न लगाया जाता है?",
        "options": [
          "$",
          "#",
          "@",
          "&"
        ],
        "correctIndex": 1,
        "explanation": "Preprocessor directives like #include and #define begin with the hash (#) symbol.",
        "explanationHindi": "प्रीप्रोसेसर निर्देश हमेशा हैश (#) चिह्न से प्रारंभ होते हैं।"
      },
      {
        "id": "ps-e4",
        "question": "Which header file is required for printf() and scanf()?",
        "questionHindi": "printf() और scanf() का उपयोग करने के लिए कौन-सी हेडर फाइल आवश्यक है?",
        "options": [
          "<stdlib.h>",
          "<conio.h>",
          "<stdio.h>",
          "<math.h>"
        ],
        "correctIndex": 2,
        "explanation": "stdio.h stands for Standard Input Output header file.",
        "explanationHindi": "<stdio.h> का अर्थ स्टैंडर्ड इनपुट आउटपुट हेडर फाइल है।"
      },
      {
        "id": "ps-e5",
        "question": "Every standard statement in C must terminate with which character?",
        "questionHindi": "C में प्रत्येक सामान्य स्टेटमेंट के अंत में कौन-सा विराम चिह्न अनिवार्य है?",
        "options": [
          "Colon (:)",
          "Period (.)",
          "Semicolon (;)",
          "Comma (,)"
        ],
        "correctIndex": 2,
        "explanation": "In C, every instruction ends with a semicolon (;).",
        "explanationHindi": "C में प्रत्येक निर्देश सेमीकोलन (;) पर समाप्त होता है।"
      },
      {
        "id": "ps-e6",
        "question": "What does 'return 0;' at the end of main() signal to the operating system?",
        "questionHindi": "main() के अंत में 'return 0;' ऑपरेटिंग सिस्टम को क्या सूचित करता है?",
        "options": [
          "Program crashed",
          "Successful execution without error",
          "Memory full",
          "Restart program"
        ],
        "correctIndex": 1,
        "explanation": "Exit code 0 indicates successful termination.",
        "explanationHindi": "0 का मतलब है कि प्रोग्राम बिना किसी त्रुटि के सफलतापूर्वक पूरा हुआ।"
      },
      {
        "id": "ps-e7",
        "question": "Which syntax denotes a single-line comment in modern C?",
        "questionHindi": "C में सिंगल-लाइन टिप्पणी (कमेंट) के लिए किस चिह्न का उपयोग होता है?",
        "options": [
          "#",
          "//",
          "/* */",
          "--"
        ],
        "correctIndex": 1,
        "explanation": "// starts a single line comment.",
        "explanationHindi": "// चिह्न का उपयोग एक लाइन के कमेंट के लिए किया जाता है।"
      },
      {
        "id": "ps-e8",
        "question": "Which symbols enclose multi-line comments in C?",
        "questionHindi": "C में मल्टी-लाइन कमेंट किन चिह्नों के मध्य लिखा जाता है?",
        "options": [
          "<!-- -->",
          "/* */",
          "{{ }}",
          "## ##"
        ],
        "correctIndex": 1,
        "explanation": "/* and */ enclose multi-line comments.",
        "explanationHindi": "/* और */ के बीच कई पंक्तियों की टिप्पणियाँ लिखी जाती हैं।"
      },
      {
        "id": "ps-e9",
        "question": "Is C language case-sensitive or case-insensitive?",
        "questionHindi": "क्या C भाषा केस-सेंसिटिव (Case-Sensitive) है?",
        "options": [
          "Completely Case-sensitive",
          "Case-insensitive",
          "Case-sensitive only in Linux",
          "Depends on editor"
        ],
        "correctIndex": 0,
        "explanation": "C is strictly case-sensitive: 'main' is different from 'Main'.",
        "explanationHindi": "C भाषा पूरी तरह केस-सेंसिटिव है; 'main' और 'Main' अलग माने जाते हैं।"
      },
      {
        "id": "ps-e10",
        "question": "What is the standard file extension of a C source file?",
        "questionHindi": "C सोर्स कोड फाइल का मानक एक्सटेंशन क्या होता है?",
        "options": [
          ".cpp",
          ".c",
          ".obj",
          ".exe"
        ],
        "correctIndex": 1,
        "explanation": "C source files have the .c extension.",
        "explanationHindi": "C सोर्स फाइल्स का एक्सटेंशन .c होता है।"
      },
      {
        "id": "ps-e11",
        "question": "Which braces enclose the body of a function or code block in C?",
        "questionHindi": "C में फंक्शन या ब्लॉक की सीमा किन ब्रैकेट्स से निर्धारित होती है?",
        "options": [
          "( )",
          "[ ]",
          "{ }",
          "< >"
        ],
        "correctIndex": 2,
        "explanation": "Curly braces { and } enclose blocks of code.",
        "explanationHindi": "कर्ली ब्रेसेस { } का उपयोग कोड ब्लॉक को घेरने के लिए किया जाता है।"
      },
      {
        "id": "ps-e12",
        "question": "What is the first section typically written in a well-structured C program?",
        "questionHindi": "एक सुव्यवस्थित C प्रोग्राम का पहला भाग आमतौर पर कौन-सा होता है?",
        "options": [
          "Subprogram section",
          "Documentation section",
          "Global declaration section",
          "Link section"
        ],
        "correctIndex": 1,
        "explanation": "Documentation section contains comments describing author, date, and program purpose.",
        "explanationHindi": "डॉक्यूमेंटेशन सेक्शन में लेखक का नाम और प्रोग्राम का उद्देश्य कमेंट्स में लिखा जाता है।"
      },
      {
        "id": "ps-e13",
        "question": "How many reserved keywords were originally present in the ANSI C89 standard?",
        "questionHindi": "ANSI C89 मानक में मूल रूप से कितने आरक्षित कीवर्ड्स थे?",
        "options": [
          "24",
          "32",
          "48",
          "64"
        ],
        "correctIndex": 1,
        "explanation": "C89 standardized 32 reserved keywords.",
        "explanationHindi": "ANSI C89 में कुल 32 आरक्षित कीवर्ड्स निर्धारित किए गए थे।"
      },
      {
        "id": "ps-e14",
        "question": "Which software translates C source code into machine-executable code?",
        "questionHindi": "C सोर्स कोड को मशीनी भाषा में बदलने वाले सॉफ्टवेयर को क्या कहते हैं?",
        "options": [
          "Interpreter",
          "Compiler",
          "Debugger",
          "Browser"
        ],
        "correctIndex": 1,
        "explanation": "The compiler translates human-readable C into machine code.",
        "explanationHindi": "कम्पाइलर C कोड को मशीन के समझने योग्य बाइनरी कोड में बदलता है।"
      },
      {
        "id": "ps-e15",
        "question": "Can comments in C be nested inside each other using /* /* */ */?",
        "questionHindi": "क्या C में /* /* */ */ का उपयोग करके नेस्टेड कमेंट्स लिखे जा सकते हैं?",
        "options": [
          "Yes, always",
          "No, standard C prohibits nested /* */ comments",
          "Only with compiler flag",
          "Only single lines"
        ],
        "correctIndex": 1,
        "explanation": "/* comments cannot be nested because the first */ terminates the entire comment.",
        "explanationHindi": "नहीं, पहला */ मिलते ही कमेंट समाप्त हो जाता है, जिससे सिंटेक्स एरर आता है।"
      },
      {
        "id": "ps-e16",
        "question": "In which section are variables declared that need to be accessible across all functions?",
        "questionHindi": "सभी फंक्शन्स में इस्तेमाल होने वाले वेरिएबल्स किस सेक्शन में घोषित किए जाते हैं?",
        "options": [
          "Local block",
          "Global declaration section",
          "Documentation section",
          "Link section"
        ],
        "correctIndex": 1,
        "explanation": "Global declaration section holds variables accessible by every function in the file.",
        "explanationHindi": "ग्लोबल डिक्लेरेशन सेक्शन में घोषित वेरिएबल्स पूरे प्रोग्राम में उपलब्ध होते हैं।"
      },
      {
        "id": "ps-e17",
        "question": "What is the smallest individual unit in a C program called?",
        "questionHindi": "C प्रोग्राम की सबसे छोटी स्वतंत्र इकाई को क्या कहा जाता है?",
        "options": [
          "Statement",
          "Token",
          "Instruction",
          "Directive"
        ],
        "correctIndex": 1,
        "explanation": "Tokens are the smallest building blocks (keywords, identifiers, constants, operators, etc.).",
        "explanationHindi": "टोकन (Token) C भाषा की सबसे छोटी मूल इकाई होते हैं।"
      },
      {
        "id": "ps-e18",
        "question": "Does the C compiler consider blank spaces, tabs, and newlines as syntax errors?",
        "questionHindi": "क्या C कम्पाइलर खाली जगहों (Whitespace) और नई लाइनों को सिंटेक्स एरर मानता है?",
        "options": [
          "Yes, indentation is mandatory like Python",
          "No, C is a free-form language and ignores extra whitespace",
          "Only inside main()",
          "Only after semicolons"
        ],
        "correctIndex": 1,
        "explanation": "C ignores whitespace, meaning you can format code with any indentations.",
        "explanationHindi": "नहीं, C एक फ्री-फॉर्म भाषा है जो खाली जगहों और न्यूलाइन्स को अनदेखा करती है।"
      },
      {
        "id": "ps-e19",
        "question": "What is the return type of main() according to modern ISO C standards?",
        "questionHindi": "आधुनिक ISO C मानक के अनुसार main() का रिटर्न टाइप क्या होना चाहिए?",
        "options": [
          "void",
          "int",
          "char",
          "float"
        ],
        "correctIndex": 1,
        "explanation": "ISO C mandates that main() must return 'int'.",
        "explanationHindi": "ISO C मानक के अनुसार main() का रिटर्न टाइप हमेशा 'int' होना चाहिए।"
      },
      {
        "id": "ps-e20",
        "question": "What header file would you include to define mathematical functions like sqrt() and pow()?",
        "questionHindi": "गणितीय फंक्शन्स जैसे sqrt() और pow() के लिए कौन-सी हेडर फाइल शामिल की जाती है?",
        "options": [
          "<stdio.h>",
          "<math.h>",
          "<stdlib.h>",
          "<string.h>"
        ],
        "correctIndex": 1,
        "explanation": "<math.h> contains declarations for standard mathematical functions.",
        "explanationHindi": "<math.h> हेडर फाइल में गणितीय फंक्शन्स उपलब्ध होते हैं।"
      }
    ],
    "hard": [
      {
        "id": "ps-h1",
        "question": "What are the four precise stages of C compilation in sequential order?",
        "questionHindi": "C कम्पाइलेशन प्रक्रिया के चार चरण सही क्रम में कौन-से हैं?",
        "options": [
          "Compilation -> Preprocessing -> Linking -> Assembly",
          "Preprocessing -> Compilation -> Assembly -> Linking",
          "Assembly -> Preprocessing -> Linking -> Compilation",
          "Linking -> Compilation -> Preprocessing -> Loading"
        ],
        "correctIndex": 1,
        "explanation": "The pipeline is: Preprocessor -> Compiler -> Assembler -> Linker.",
        "explanationHindi": "सही क्रम है: प्रीप्रोसेसर -> कम्पाइलर -> असेंबलर -> लिंकर।"
      },
      {
        "id": "ps-h2",
        "question": "What is the output file of the Assembler phase before linking?",
        "questionHindi": "लिंकिंग से पहले असेंबलर चरण द्वारा कौन-सी फाइल बनाई जाती है?",
        "options": [
          "Source file (.c)",
          "Preprocessed file (.i)",
          "Object file (.o or .obj)",
          "Executable file (.exe)"
        ],
        "correctIndex": 2,
        "explanation": "Assembler produces relocatable machine object code (.o or .obj).",
        "explanationHindi": "असेंबलर ऑब्जेक्ट फाइल (.o या .obj) उत्पन्न करता है।"
      },
      {
        "id": "ps-h3",
        "question": "What role does the Linker play in the C program lifecycle?",
        "questionHindi": "C प्रोग्राम की जीवन-प्रक्रिया में लिंकर (Linker) की क्या भूमिका होती है?",
        "options": [
          "Checks for semicolon syntax errors",
          "Combines compiled object files with C runtime libraries into a single executable",
          "Translates C code into assembly instructions",
          "Allocates RAM at startup"
        ],
        "correctIndex": 1,
        "explanation": "Linker resolves external references and binds library functions into an executable.",
        "explanationHindi": "लिंकर ऑब्जेक्ट कोड और सी लाइब्रेरी को जोड़कर निष्पादन योग्य फाइल (.exe) बनाता है।"
      },
      {
        "id": "ps-h4",
        "question": "What happens if a macro is defined as '#define PI 3.14;' with a trailing semicolon?",
        "questionHindi": "यदि मैक्रो '#define PI 3.14;' में अंत में सेमीकोलन लगा दिया जाए तो क्या होगा?",
        "options": [
          "The compiler removes it automatically",
          "Every occurrence of PI is replaced with '3.14;', causing syntax errors in expressions like 2 * PI * r",
          "PI becomes a constant variable of float type",
          "Program runs with higher precision"
        ],
        "correctIndex": 1,
        "explanation": "Preprocessor does literal text substitution; 2*PI*r becomes 2*3.14;*r which is invalid syntax.",
        "explanationHindi": "प्रीप्रोसेसर अक्षरशः बदलता है, जिससे '2 * 3.14; * r' बनेगा जो सिंटेक्स एरर देगा।"
      },
      {
        "id": "ps-h5",
        "question": "What is the standard signature of main() that accepts command-line arguments?",
        "questionHindi": "कमांड-लाइन आर्ग्युमेंट्स स्वीकार करने वाले main() का मानक रूप क्या है?",
        "options": [
          "int main(string args[])",
          "int main(int argc, char *argv[])",
          "void main(char **args, int count)",
          "int main(char argv[], int argc)"
        ],
        "correctIndex": 1,
        "explanation": "int main(int argc, char *argv[]) is the standard ANSI form.",
        "explanationHindi": "मानक रूप: int main(int argc, char *argv[]) होता है।"
      },
      {
        "id": "ps-h6",
        "question": "Why is 'void main()' discouraged in standard ANSI/ISO C?",
        "questionHindi": "मानक C में 'void main()' लिखने से क्यों मना किया जाता है?",
        "options": [
          "It will not compile in any C compiler",
          "ISO standard specifies main must return int; void main yields undefined exit status to the OS",
          "It consumes twice the memory",
          "It disables printf statements"
        ],
        "correctIndex": 1,
        "explanation": "ISO standard specifies main must return int so the OS receives a status code.",
        "explanationHindi": "ISO मानक के अनुसार OS को स्टेटस कोड देने के लिए main को int रिटर्न करना अनिवार्य है।"
      },
      {
        "id": "ps-h7",
        "question": "What does the preprocessor directive '#include \"myheader.h\"' do differently from '#include <myheader.h>'?",
        "questionHindi": "डबल कोट्स \"myheader.h\" और एंगल्ड ब्रैकेट्स <myheader.h> में क्या अंतर है?",
        "options": [
          "Quotes search current project directory first; angled brackets search system library paths first",
          "Quotes are for C++ only",
          "Angled brackets allow macros; quotes do not",
          "There is zero difference"
        ],
        "correctIndex": 0,
        "explanation": "\" \" searches current directory first; < > searches system standard directories.",
        "explanationHindi": "\" \" पहले वर्तमान डायरेक्टरी में खोजता है, जबकि < > सिस्टम डायरेक्टरीज में खोजता है।"
      },
      {
        "id": "ps-h8",
        "question": "What is a 'Translation Unit' in C compilation?",
        "questionHindi": "C कम्पाइलेशन में 'ट्रांसलेशन यूनिट' (Translation Unit) क्या होती है?",
        "options": [
          "The final binary machine file",
          "A single .c source file after being processed by the preprocessor with all headers included",
          "A CPU hardware instruction unit",
          "A dynamic linked library"
        ],
        "correctIndex": 1,
        "explanation": "A source file plus all included headers and expanded macros forms a single translation unit.",
        "explanationHindi": "सभी हेडर फाइलों के विस्तार के बाद प्रीप्रोसेसर द्वारा तैयार की गई एकल इकाई।"
      },
      {
        "id": "ps-h9",
        "question": "What is the purpose of header guards like '#ifndef HEADER_H #define HEADER_H ... #endif'?",
        "questionHindi": "हेडर गार्ड्स (#ifndef ... #define ... #endif) का क्या उद्देश्य होता है?",
        "options": [
          "To encrypt source code against unauthorized access",
          "To prevent duplicate inclusion of the same header in a translation unit",
          "To increase execution speed at runtime",
          "To hide variable declarations from main()"
        ],
        "correctIndex": 1,
        "explanation": "Header guards prevent multiple definition compilation errors from repeated inclusions.",
        "explanationHindi": "एक ही हेडर फाइल को बार-बार शामिल करने से होने वाले डुप्लीकेट एरर्स को रोकना।"
      },
      {
        "id": "ps-h10",
        "question": "Which exit status constant defined in <stdlib.h> indicates successful execution?",
        "questionHindi": "<stdlib.h> में सफल निष्पादन दर्शाने के लिए कौन-सा स्थिरांक परिभाषित है?",
        "options": [
          "STATUS_OK",
          "EXIT_SUCCESS",
          "SUCCESS_CODE",
          "TERMINATE_ZERO"
        ],
        "correctIndex": 1,
        "explanation": "EXIT_SUCCESS (usually 0) and EXIT_FAILURE (usually non-zero) are standard macros.",
        "explanationHindi": "EXIT_SUCCESS सफल निष्पादन का मानक मैक्रो है।"
      },
      {
        "id": "ps-h11",
        "question": "What error occurs if you declare a function prototype but forget to write its implementation body and call it?",
        "questionHindi": "यदि फंक्शन का प्रोटोटाइप घोषित किया जाए पर बॉडी न लिखी जाए, तो कौन-सा एरर आता है?",
        "options": [
          "Syntax error",
          "Preprocessor error",
          "Linker error (undefined reference)",
          "Runtime segmentation fault"
        ],
        "correctIndex": 2,
        "explanation": "The linker fails when trying to resolve the function symbol: undefined reference.",
        "explanationHindi": "लिंकर एरर (Undefined Reference) आता है क्योंकि फंक्शन की परिभाषा नहीं मिलती।"
      },
      {
        "id": "ps-h12",
        "question": "In C99 and later, what happens if execution falls off the end of main() without an explicit 'return' statement?",
        "questionHindi": "C99 में यदि main() के अंत में 'return 0;' न लिखा जाए तो क्या होता है?",
        "options": [
          "Compiler error is thrown",
          "It implicitly performs 'return 0;' automatically",
          "Operating system crashes",
          "Program loops forever"
        ],
        "correctIndex": 1,
        "explanation": "Since C99, reaching the closing brace of main() automatically implies return 0;.",
        "explanationHindi": "C99 मानक के अनुसार main() के अंत में स्वतः 'return 0;' मान लिया जाता है।"
      },
      {
        "id": "ps-h13",
        "question": "What is the difference between exit(0) and return 0 inside a helper function (not main)?",
        "questionHindi": "किसी सहायक फंक्शन में exit(0) और return 0 में क्या अंतर है?",
        "options": [
          "Both return control to main()",
          "return 0 returns to the caller function; exit(0) immediately terminates the whole program",
          "exit(0) reboots the computer",
          "return 0 terminates the OS kernel"
        ],
        "correctIndex": 1,
        "explanation": "return returns to the calling function, whereas exit() terminates the entire process immediately.",
        "explanationHindi": "return कॉलर फंक्शन में लौटता है, जबकि exit(0) तुरंत पूरे प्रोग्राम को बंद कर देता है।"
      },
      {
        "id": "ps-h14",
        "question": "Which of the following is NOT a reserved keyword in ANSI C89 standard?",
        "questionHindi": "ANSI C89 मानक में इनमें से कौन-सा आरक्षित कीवर्ड नहीं है?",
        "options": [
          "auto",
          "volatile",
          "class",
          "register"
        ],
        "correctIndex": 2,
        "explanation": "'class' is a C++ keyword and does not exist in standard C.",
        "explanationHindi": "'class' C++ का कीवर्ड है, C89 में class नाम का कोई कीवर्ड नहीं था।"
      },
      {
        "id": "ps-h15",
        "question": "Which preprocessor directive cancels a previously defined macro?",
        "questionHindi": "पहले से परिभाषित किसी मैक्रो को हटाने के लिए कौन-सा निर्देश उपयोग होता है?",
        "options": [
          "#delete",
          "#undef",
          "#remove",
          "#clear"
        ],
        "correctIndex": 1,
        "explanation": "#undef un-defines a macro identifier.",
        "explanationHindi": "#undef का उपयोग किसी मैक्रो की परिभाषा समाप्त करने के लिए किया जाता है।"
      },
      {
        "id": "ps-h16",
        "question": "What is the role of the Symbol Table generated during compilation?",
        "questionHindi": "कम्पाइलेशन के दौरान बनने वाले सिंबल टेबल (Symbol Table) का क्या कार्य है?",
        "options": [
          "Stores screen pixel graphics",
          "Tracks identifier names, data types, scope, and memory locations",
          "Prints formatted user documentation",
          "Manages file upload bandwidth"
        ],
        "correctIndex": 1,
        "explanation": "Symbol table maintains records of identifiers with their types, scope, and addresses.",
        "explanationHindi": "सिंबल टेबल वेरिएबल्स और फंक्शन्स के नाम, प्रकार और मेमोरी पते का रिकॉर्ड रखती है।"
      },
      {
        "id": "ps-h17",
        "question": "What is an Abstract Syntax Tree (AST) produced by the compiler parser?",
        "questionHindi": "कम्पाइलर पार्सर द्वारा निर्मित एब्स्ट्रैक्ट सिंटैक्स ट्री (AST) क्या है?",
        "options": [
          "A hierarchical tree representation of the syntactic structure of source code",
          "A folder directory on the hard drive",
          "An array of memory addresses",
          "A binary file that boots the computer"
        ],
        "correctIndex": 0,
        "explanation": "AST is a tree representation of abstract syntactic structure created during syntax analysis.",
        "explanationHindi": "सोर्स कोड की व्याकरणिक संरचना को दर्शाने वाला ट्री मॉडल जो कोड विश्लेषण में काम आता है।"
      },
      {
        "id": "ps-h18",
        "question": "What does '#pragma once' do when placed at the top of a header file?",
        "questionHindi": "हेडर फाइल के शीर्ष पर '#pragma once' लिखने से क्या होता है?",
        "options": [
          "Compiles the program in one single second",
          "Directs modern compilers to include the file only once in a single compilation",
          "Limits program to run only once",
          "Disables all optimization"
        ],
        "correctIndex": 1,
        "explanation": "#pragma once serves as a non-standard but widely supported header guard.",
        "explanationHindi": "यह सुनिश्चित करता है कि हेडर फाइल एक कम्पाइलेशन में केवल एक ही बार शामिल हो।"
      },
      {
        "id": "ps-h19",
        "question": "In the standard 6 sections of a C program, what does the Definition Section contain?",
        "questionHindi": "C प्रोग्राम के 6 मानक सेक्शन में 'Definition Section' में क्या लिखा जाता है?",
        "options": [
          "Global variable declarations and prototypes",
          "Symbolic constants defined via #define macros",
          "The main() executable statements",
          "User documentation comments"
        ],
        "correctIndex": 1,
        "explanation": "Definition section defines symbolic constants (like #define MAX 100).",
        "explanationHindi": "डेफिनिशन सेक्शन में #define द्वारा सिंबॉलिक स्थिरांक परिभाषित किए जाते हैं।"
      },
      {
        "id": "ps-h20",
        "question": "What happens if a C program contains multiple definitions of main() in the same project?",
        "questionHindi": "यदि एक ही प्रोजेक्ट में दो अलग फाइलों में main() परिभाषित हो, तो क्या परिणाम होगा?",
        "options": [
          "First main() runs, second is ignored",
          "Linker error: multiple definition of 'main'",
          "Both main functions run simultaneously in threads",
          "Compiler creates two executable files"
        ],
        "correctIndex": 1,
        "explanation": "Linker throws multiple definition error because an executable can have only one entry point.",
        "explanationHindi": "लिंकर एरर (Multiple Definition of main) आता है क्योंकि एंट्री पॉइंट केवल एक हो सकता है।"
      }
    ]
  },
  "flow-chart": {
    "easy": [
      {
        "id": "fc-e1",
        "question": "What is a flowchart?",
        "questionHindi": "फ्लोचार्ट (Flowchart) क्या होता है?",
        "options": [
          "A diagrammatic or visual representation of an algorithm",
          "A physical hardware circuit diagram",
          "A compiled machine executable",
          "A programming language syntax checker"
        ],
        "correctIndex": 0,
        "explanation": "A flowchart visually illustrates step-by-step logic and sequence using geometric shapes.",
        "explanationHindi": "फ्लोचार्ट किसी एल्गोरिदम या समस्या समाधान की ज्यामितीय आकृतियों द्वारा सचित्र प्रस्तुति है।"
      },
      {
        "id": "fc-e2",
        "question": "Which geometric shape represents Start and Stop / Terminal in a flowchart?",
        "questionHindi": "फ्लोचार्ट में प्रारंभ (Start) और अंत (Stop) दर्शाने के लिए किस आकृति का उपयोग होता है?",
        "options": [
          "Rectangle",
          "Oval / Rounded Rectangle",
          "Rhombus / Diamond",
          "Parallelogram"
        ],
        "correctIndex": 1,
        "explanation": "An Oval (or rounded rectangle) represents the start or end terminal of a program.",
        "explanationHindi": "अंडाकार (Oval) आकृति प्रोग्राम की शुरुआत और समाप्ति को दर्शाती है।"
      },
      {
        "id": "fc-e3",
        "question": "Which shape denotes Input and Output operations (scanf/printf) in a flowchart?",
        "questionHindi": "फ्लोचार्ट में इनपुट और आउटपुट ऑपरेशन्स के लिए किस आकृति का प्रयोग किया जाता है?",
        "options": [
          "Circle",
          "Rectangle",
          "Parallelogram",
          "Diamond"
        ],
        "correctIndex": 2,
        "explanation": "A Parallelogram is universally used to depict input (Read/Input) and output (Print/Display).",
        "explanationHindi": "समानांतर चतुर्भुज (Parallelogram) का उपयोग डेटा इनपुट और आउटपुट के लिए किया जाता है।"
      },
      {
        "id": "fc-e4",
        "question": "Which shape denotes computational Processing (arithmetic operations, variable assignments) in a flowchart?",
        "questionHindi": "फ्लोचार्ट में गणना या प्रोसेसिंग (जैसे a = b + c) किस आकृति द्वारा दर्शाई जाती है?",
        "options": [
          "Rectangle",
          "Triangle",
          "Oval",
          "Hexagon"
        ],
        "correctIndex": 0,
        "explanation": "A Rectangle represents arithmetic operations, calculations, and assignments.",
        "explanationHindi": "आयत (Rectangle) का उपयोग गणनाओं, फॉर्मूलों और मान निर्धारण (Processing) के लिए होता है।"
      },
      {
        "id": "fc-e5",
        "question": "Which shape represents a Decision / Conditional branching (if / else) in a flowchart?",
        "questionHindi": "फ्लोचार्ट में निर्णय (Decision) या शर्त (Condition) जांचने के लिए कौन-सी आकृति प्रयोग होती है?",
        "options": [
          "Circle",
          "Rhombus / Diamond",
          "Parallelogram",
          "Trapezoid"
        ],
        "correctIndex": 1,
        "explanation": "A Diamond (Rhombus) represents a condition with two or more outcomes (True/False, Yes/No).",
        "explanationHindi": "समचतुर्भुज या डायमंड (Diamond) आकृति निर्णय लेने और शर्तों की जांच के लिए उपयोग होती है।"
      },
      {
        "id": "fc-e6",
        "question": "What do Flowlines (Arrows) indicate in a flowchart?",
        "questionHindi": "फ्लोचार्ट में तीर के निशान (Flowlines) क्या दर्शाते हैं?",
        "options": [
          "Memory address of pointers",
          "Direction of logic flow and execution sequence",
          "Data type of variables",
          "Speed of CPU clock"
        ],
        "correctIndex": 1,
        "explanation": "Arrows indicate the path and sequence in which operations execute.",
        "explanationHindi": "तीर के निशान प्रोग्राम के निष्पादन की दिशा और क्रम का मार्गदर्शन करते हैं।"
      },
      {
        "id": "fc-e7",
        "question": "Which shape is used as an On-Page Connector to join flowlines on the same page?",
        "questionHindi": "एक ही पृष्ठ पर प्रवाह रेखाओं को जोड़ने के लिए ऑन-पेज कनेक्टर के रूप में क्या प्रयोग होता है?",
        "options": [
          "Small Circle",
          "Large Star",
          "Pentagon",
          "Square"
        ],
        "correctIndex": 0,
        "explanation": "A small circle serves as an on-page connector to reduce messy crisscrossing lines.",
        "explanationHindi": "छोटा वृत्त (Circle) एक ही पेज पर रेखाओं को आपस में जोड़ने के काम आता है।"
      },
      {
        "id": "fc-e8",
        "question": "What is the primary standard flow direction when reading a standard flowchart?",
        "questionHindi": "फ्लोचार्ट पढ़ने की मानक दिशा आमतौर पर क्या होती है?",
        "options": [
          "Bottom to top",
          "Top to bottom and Left to right",
          "Right to left only",
          "Diagonal only"
        ],
        "correctIndex": 1,
        "explanation": "Standard flowcharts are read top-to-bottom and left-to-right.",
        "explanationHindi": "फ्लोचार्ट हमेशा ऊपर से नीचे और बाएँ से दाएँ दिशा में पढ़े जाते हैं।"
      },
      {
        "id": "fc-e9",
        "question": "How many exit flowlines typically emerge from a standard Decision (Diamond) symbol?",
        "questionHindi": "एक सामान्य निर्णय (डायमंड) बॉक्स से सामान्यतः कितनी निकास रेखाएं निकलती हैं?",
        "options": [
          "Exactly 1",
          "Exactly 2 (True/False or Yes/No)",
          "Always 4",
          "Unlimited"
        ],
        "correctIndex": 1,
        "explanation": "A conditional decision box typically branches into two paths: True and False.",
        "explanationHindi": "सामान्यतः दो रेखाएं निकलती हैं: एक 'हाँ/सत्य' (Yes/True) और दूसरी 'नहीं/असत्य' (No/False)।"
      },
      {
        "id": "fc-e10",
        "question": "How many incoming and outgoing flowlines should a standard Processing (Rectangle) box have?",
        "questionHindi": "एक सामान्य प्रोसेसिंग (आयत) बॉक्स में कितनी इनपुट और आउटपुट रेखाएं होनी चाहिए?",
        "options": [
          "1 incoming and 1 outgoing",
          "2 incoming and 2 outgoing",
          "0 incoming",
          "3 outgoing"
        ],
        "correctIndex": 0,
        "explanation": "A process step has one entry line and one exit line leading to the next sequential step.",
        "explanationHindi": "सामान्यतः एक प्रवेश रेखा (Input) और एक निकास रेखा (Output) होती है।"
      },
      {
        "id": "fc-e11",
        "question": "What is the key advantage of creating a flowchart before writing C code?",
        "questionHindi": "C कोड लिखने से पहले फ्लोचार्ट बनाने का सबसे बड़ा लाभ क्या है?",
        "options": [
          "It makes the computer run 10x faster",
          "It clarifies algorithm logic and reveals flaws before actual coding begins",
          "It eliminates the need for a compiler",
          "It automatically writes the program in binary"
        ],
        "correctIndex": 1,
        "explanation": "Flowcharts make logical reasoning visual, helping prevent logic bugs before typing code.",
        "explanationHindi": "यह प्रोग्राम के लॉजिक को स्पष्ट करता है और कोडिंग से पहले ही गलतियों को पकड़ने में मदद करता है।"
      },
      {
        "id": "fc-e12",
        "question": "What is an Off-Page Connector symbol used when a flowchart spans multiple pages?",
        "questionHindi": "जब फ्लोचार्ट एक से अधिक पृष्ठों में फैल जाए तो ऑफ-पेज कनेक्टर के लिए कौन-सी आकृति प्रयोग होती है?",
        "options": [
          "Pentagon (Home-plate shape)",
          "Circle",
          "Diamond",
          "Ellipse"
        ],
        "correctIndex": 0,
        "explanation": "A pentagon or inverted home-plate shape connects across different pages.",
        "explanationHindi": "पंचभुज (Pentagon) का उपयोग अलग-अलग पृष्ठों को जोड़ने के लिए किया जाता है।"
      },
      {
        "id": "fc-e13",
        "question": "How is a Loop (iteration) represented in a flowchart?",
        "questionHindi": "फ्लोचार्ट में लूप (दोहराव) को कैसे दर्शाया जाता है?",
        "options": [
          "By drawing a 3D cube",
          "By a flowline that loops back to a preceding decision or process symbol",
          "By crossing out the box with an X",
          "By ending with a stop terminal"
        ],
        "correctIndex": 1,
        "explanation": "A loop is formed when a flowline points backward to an earlier step in the flow.",
        "explanationHindi": "एक तीर पीछे की ओर मुड़कर पुरानी शर्त या प्रक्रिया पर वापस जाकर लूप बनाता है।"
      },
      {
        "id": "fc-e14",
        "question": "Can a computer CPU directly execute a flowchart diagram?",
        "questionHindi": "क्या कंप्यूटर का सीपीयू किसी फ्लोचार्ट को सीधे चला सकता है?",
        "options": [
          "Yes, immediately",
          "No, flowcharts are human design tools that must be translated into programming code and compiled",
          "Only on touch screen devices",
          "Only in modern Linux"
        ],
        "correctIndex": 1,
        "explanation": "Flowcharts are conceptual design aids for humans; CPUs only run compiled binary machine code.",
        "explanationHindi": "नहीं, फ्लोचार्ट केवल इंसानों के समझने के लिए हैं; इन्हें C कोड में बदलना पड़ता है।"
      },
      {
        "id": "fc-e15",
        "question": "What is the difference between an Algorithm and a Flowchart?",
        "questionHindi": "एल्गोरिदम (Algorithm) और फ्लोचार्ट (Flowchart) में मुख्य अंतर क्या है?",
        "options": [
          "Algorithm is step-by-step text in natural language; Flowchart is a visual graphical diagram",
          "Algorithm is for hardware; flowchart is for software",
          "Flowchart is compiled; algorithm is interpreted",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Algorithm is textual step-by-step instructions; flowchart is the pictorial equivalent.",
        "explanationHindi": "एल्गोरिदम लिखित चरण-दर-चरण निर्देश है, जबकि फ्लोचार्ट उसका सचित्र (चित्रमय) रूप है।"
      },
      {
        "id": "fc-e16",
        "question": "In a flowchart to check if a number N is Even or Odd, what is inside the Decision Diamond?",
        "questionHindi": "सम या विषम संख्या जांचने के फ्लोचार्ट में डायमंड बॉक्स के अंदर क्या शर्त होगी?",
        "options": [
          "Is N / 2 == 0 ?",
          "Is N % 2 == 0 ?",
          "Calculate N * 2",
          "Print Even"
        ],
        "correctIndex": 1,
        "explanation": "N % 2 == 0 checks whether the remainder when dividing by 2 is zero.",
        "explanationHindi": "'क्या N % 2 == 0 है?' यह जांचती है कि संख्या 2 से पूरी विभाजित होती है या नहीं।"
      },
      {
        "id": "fc-e17",
        "question": "Which symbol represents a predefined sub-process or user-defined function in a flowchart?",
        "questionHindi": "फ्लोचार्ट में पहले से परिभाषित सब-प्रोसेस या फंक्शन को दर्शाने के लिए कौन-सा प्रतीक है?",
        "options": [
          "Rectangle with double vertical lines on left and right",
          "Solid black circle",
          "Dotted triangle",
          "Hexagon with arrow"
        ],
        "correctIndex": 0,
        "explanation": "A rectangle with vertical bars on each side indicates a sub-routine/predefined function.",
        "explanationHindi": "किनारों पर दोहरी खड़ी रेखाओं वाला आयत किसी सब-रूटीन या फंक्शन को दर्शाता है।"
      },
      {
        "id": "fc-e18",
        "question": "What must be written along the exit arrows of a Decision box in a flowchart?",
        "questionHindi": "निर्णय बॉक्स से निकलने वाले तीरों पर क्या लिखना अनिवार्य है?",
        "options": [
          "Labels like 'Yes' / 'No' or 'True' / 'False'",
          "Variable values",
          "Line numbers of code",
          "Author signatures"
        ],
        "correctIndex": 0,
        "explanation": "Clear branch labels (Yes/No, True/False) are essential to prevent ambiguity.",
        "explanationHindi": "स्पष्ट लेबल जैसे 'हाँ/ना' (Yes/No) या 'सत्य/असत्य' लिखना आवश्यक है।"
      },
      {
        "id": "fc-e19",
        "question": "What is Pseudo-code in relation to an algorithm and flowchart?",
        "questionHindi": "स्यूडो-कोड (Pseudo-code) का क्या अर्थ है?",
        "options": [
          "An informal high-level description of code combining English and programming constructs",
          "A virus that mimics real code",
          "A hardware benchmark test",
          "A binary machine dump"
        ],
        "correctIndex": 0,
        "explanation": "Pseudo-code uses structured English-like phrasing to outline program logic without strict syntax.",
        "explanationHindi": "अंग्रेजी और प्रोग्रामिंग के मिले-जुले अनौपचारिक वाक्य जो लॉजिक को सरलता से समझाते हैं।"
      },
      {
        "id": "fc-e20",
        "question": "What happens if a flowchart loop has no exit condition or stop path?",
        "questionHindi": "यदि फ्लोचार्ट में लूप से बाहर निकलने की कोई शर्त न हो तो क्या होगा?",
        "options": [
          "Program executes twice as fast",
          "It represents an Infinite Loop (endless execution without termination)",
          "The compiler turns it into an oval",
          "Operating system safely pauses it"
        ],
        "correctIndex": 1,
        "explanation": "Without an exit branch, the control cycles indefinitely, creating an infinite loop bug.",
        "explanationHindi": "यह एक अनंत लूप (Infinite Loop) बन जाएगा जो कभी समाप्त नहीं होगा।"
      }
    ],
    "hard": [
      {
        "id": "fc-h1",
        "question": "How is McCabe's Cyclomatic Complexity related to a flowchart's decision nodes?",
        "questionHindi": "मैककेब की साइक्लोमैटिक जटिलता (Cyclomatic Complexity) फ्लोचार्ट के निर्णय नोड्स से कैसे संबंधित है?",
        "options": [
          "Complexity V(G) = P + 1 (where P is the number of predicate/decision nodes with 2 branches)",
          "Complexity V(G) = P * 10",
          "Complexity V(G) = Number of rectangular process boxes",
          "Complexity V(G) = Number of terminal ovals"
        ],
        "correctIndex": 0,
        "explanation": "Cyclomatic complexity equals the number of binary decision points plus 1 (V = P + 1 or E - N + 2P).",
        "explanationHindi": "साइक्लोमैटिक जटिलता V(G) = P + 1 होती है, जहाँ P निर्णय नोड्स की संख्या है।"
      },
      {
        "id": "fc-h2",
        "question": "What standard organization published the official standard symbols for information processing flowcharts?",
        "questionHindi": "सूचना प्रसंस्करण फ्लोचार्ट के आधिकारिक प्रतीकों को किस मानक संस्था ने मानकीकृत किया था?",
        "options": [
          "ANSI (ANSI X3.5) and ISO (ISO 5807)",
          "IEEE 802.11",
          "W3C HTML Standard",
          "IETF RFC 791"
        ],
        "correctIndex": 0,
        "explanation": "ANSI X3.5 and ISO 5807 define the international standard flowchart symbols.",
        "explanationHindi": "ANSI X3.5 और ISO 5807 मानक फ्लोचार्ट प्रतीकों को अंतरराष्ट्रीय स्तर पर परिभाषित करते हैं।"
      },
      {
        "id": "fc-h3",
        "question": "In a flowchart, what is the best practice for representing a 'switch-case' multi-way branch?",
        "questionHindi": "फ्लोचार्ट में 'switch-case' जैसे बहु-मार्गी चयन को दर्शाने का सबसे सही तरीका क्या है?",
        "options": [
          "A single decision diamond with multiple tagged outgoing lines or a cascade of connected diamonds",
          "Multiple nested ovals",
          "A large black circle",
          "An upside down parallelogram"
        ],
        "correctIndex": 0,
        "explanation": "A switch construct is shown either as a single decision symbol with multiple paths or a diamond chain.",
        "explanationHindi": "एक डायमंड से कई शाखाएं निकालकर या एक के बाद एक जुड़े डायमंड्स की श्रृंखला बनाकर।"
      },
      {
        "id": "fc-h4",
        "question": "How is the C 'break' statement within a loop represented in a flowchart?",
        "questionHindi": "लूप के अंदर C भाषा के 'break' स्टेटमेंट को फ्लोचार्ट में कैसे दर्शाया जाता है?",
        "options": [
          "A flowline jumping directly out of the loop to the statement immediately following the loop",
          "A red circular stop sign",
          "An arrow returning to the start of the loop",
          "A new terminal start box"
        ],
        "correctIndex": 0,
        "explanation": "break causes an immediate exit jump past the loop's concluding boundary.",
        "explanationHindi": "एक तीर जो लूप से तुरंत बाहर निकलकर लूप के ठीक बाद वाले अगले बॉक्स पर जाता है।"
      },
      {
        "id": "fc-h5",
        "question": "How is the C 'continue' statement in a 'for' loop represented in a flowchart?",
        "questionHindi": "'for' लूप में C भाषा के 'continue' स्टेटमेंट को फ्लोचार्ट में कैसे दर्शाया जाता है?",
        "options": [
          "A jump arrow directing flow straight to the loop update/increment step, skipping the remaining loop body",
          "A jump to the stop terminal",
          "A jump to the beginning of main()",
          "A connection to an on-page connector"
        ],
        "correctIndex": 0,
        "explanation": "In a for-loop, continue jumps directly to the update (increment/decrement) block.",
        "explanationHindi": "लूप की बाकी बॉडी को छोड़कर सीधा लूप के इंक्रीमेंट/अपडेट बॉक्स पर जाने वाला तीर।"
      },
      {
        "id": "fc-h6",
        "question": "What is the key difference between an Entry-Controlled loop (while/for) and an Exit-Controlled loop (do-while) in a flowchart?",
        "questionHindi": "फ्लोचार्ट में एंट्री-कंट्रोल्ड (while) और एग्जिट-कंट्रोल्ड (do-while) लूप में मुख्य अंतर क्या होता है?",
        "options": [
          "Entry-controlled tests condition before entering process; Exit-controlled executes process once before testing condition",
          "Exit-controlled loops cannot use diamonds",
          "Entry-controlled loops cannot have flowlines",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "In entry-controlled, the decision diamond precedes the body; in exit-controlled, body comes first.",
        "explanationHindi": "एंट्री-कंट्रोल्ड में शर्त पहले जांची जाती है; एग्जिट-कंट्रोल्ड में बॉडी एक बार चलने के बाद शर्त जांची जाती है।"
      },
      {
        "id": "fc-h7",
        "question": "Why can flowcharts become impractical for very large, complex enterprise software projects?",
        "questionHindi": "अत्यंत बड़े और जटिल सॉफ्टवेयर प्रोजेक्ट्स में फ्लोचार्ट का उपयोग अव्यावहारिक क्यों हो जाता है?",
        "options": [
          "Computers cannot draw diamonds",
          "They become massive 'spaghetti' diagrams that are difficult to update, scale, and maintain alongside modern OOP/event-driven code",
          "Flowcharts only support integer numbers",
          "Flowcharts cannot be printed"
        ],
        "correctIndex": 1,
        "explanation": "Massive flowcharts become unreadable spaghetti graphs; UML and architectural diagrams scale better.",
        "explanationHindi": "विशाल आरेखों में उलझन (Spaghetti) हो जाती है और बार-बार होने वाले कोड बदलावों के साथ इन्हें बनाए रखना कठिन होता है।"
      },
      {
        "id": "fc-h8",
        "question": "In structured programming, what are the only three fundamental control structures allowed in a structured flowchart?",
        "questionHindi": "संरचित प्रोग्रामिंग (Structured Programming) के अनुसार फ्लोचार्ट में कौन-सी 3 मूल संरचनाएं मान्य हैं?",
        "options": [
          "Sequence, Selection (Decision), and Repetition (Iteration)",
          "Start, Print, Stop",
          "Pointer, Array, Struct",
          "Compiler, Linker, Loader"
        ],
        "correctIndex": 0,
        "explanation": "Bohm and Jacopini proved all algorithms can be built with Sequence, Selection, and Iteration.",
        "explanationHindi": "बोहम-जैकोपिनी सिद्धांत: अनुक्रम (Sequence), चयन (Selection) और पुनरावृत्ति (Iteration)।"
      },
      {
        "id": "fc-h9",
        "question": "What is 'Dead Code' (Unreachable Code) in a flowchart analysis?",
        "questionHindi": "फ्लोचार्ट विश्लेषण में 'डेड कोड' (अगम्य कोड) किसे कहते हैं?",
        "options": [
          "Any process or decision box that has no incoming flowline from the Start node",
          "Code that executes during a system crash",
          "Comments written in uppercase",
          "Code compiled without optimization"
        ],
        "correctIndex": 0,
        "explanation": "Nodes that cannot be reached by any path from Start constitute unreachable dead code.",
        "explanationHindi": "वे बॉक्स जिन तक स्टार्ट नोड से किसी भी रास्ते से नहीं पहुँचा जा सकता।"
      },
      {
        "id": "fc-h10",
        "question": "How is recursion visually depicted in a flowchart?",
        "questionHindi": "फ्लोचार्ट में रिकर्शन (Recursion - फंक्शन द्वारा स्वयं को कॉल करना) को कैसे दर्शाया जाता है?",
        "options": [
          "A predefined process box that invokes itself through a parameter-passing path with a base case termination diamond",
          "By drawing a spiral",
          "By looping flowlines without condition",
          "It cannot be depicted at all"
        ],
        "correctIndex": 0,
        "explanation": "Recursive functions show a base condition check and a predefined sub-process call to the same function.",
        "explanationHindi": "बेस कंडीशन की जांच और फंक्शन बॉक्स द्वारा उसी फंक्शन को नए आर्ग्युमेंट्स के साथ कॉल करने का रास्ता।"
      },
      {
        "id": "fc-h11",
        "question": "In a flowchart for finding the Largest of Three Numbers (A, B, C), what is the minimum number of decision diamonds needed?",
        "questionHindi": "तीन संख्याओं (A, B, C) में से सबसे बड़ी संख्या ज्ञात करने के फ्लोचार्ट में कम से कम कितने निर्णय डायमंड्स की आवश्यकता होती है?",
        "options": [
          "1",
          "2 or 3",
          "7",
          "10"
        ],
        "correctIndex": 1,
        "explanation": "Comparing A>B, then checking the winner against C requires at least 2 or 3 decision nodes.",
        "explanationHindi": "A और B की तुलना के बाद विजेता की C से तुलना करने के लिए कम से कम 2 या 3 निर्णय डायमंड चाहिए।"
      },
      {
        "id": "fc-h12",
        "question": "What is the preparation symbol in standard ANSI flowcharting (Hexagon shape)?",
        "questionHindi": "मानक ANSI फ्लोचार्ट में षट्भुज (Hexagon) आकृति किस कार्य के लिए आरक्षित है?",
        "options": [
          "Initialization / Preparation (e.g. setting loop counter i = 0)",
          "Printing output on printer",
          "Emergency power down",
          "Reading magnetic tape"
        ],
        "correctIndex": 0,
        "explanation": "A hexagon indicates preparation/initialization steps such as setting initial loop bounds.",
        "explanationHindi": "षट्भुज (Hexagon) का उपयोग इनिशियलाइजेशन (जैसे i = 0 सेट करना) के लिए किया जाता है।"
      },
      {
        "id": "fc-h13",
        "question": "How is an asynchronous hardware interrupt represented in a standard control flowchart?",
        "questionHindi": "एक मानक कंट्रोल फ्लोचार्ट में हार्डवेयर इंटरप्ट को कैसे दर्शाया जाता है?",
        "options": [
          "Standard flowcharts are strictly sequential and handle interrupts poorly; separate event/state transition diagrams are preferred",
          "Using three overlapping rectangles",
          "By drawing a zigzag lightning arrow",
          "By using an inverted oval"
        ],
        "correctIndex": 0,
        "explanation": "Standard flowcharts model sequential synchronous flows; state charts are used for interrupts.",
        "explanationHindi": "फ्लोचार्ट क्रमिक निष्पादन के लिए होते हैं; इंटरप्ट्स के लिए स्टेट ट्रांजिशन डायग्राम बेहतर होते हैं।"
      },
      {
        "id": "fc-h14",
        "question": "What is the mathematical definition of a Directed Graph that forms a flowchart?",
        "questionHindi": "फ्लोचार्ट बनाने वाले डायरेक्टेड ग्राफ (Directed Graph) की गणितीय परिभाषा क्या है?",
        "options": [
          "A set of vertices (boxes/nodes) and directed edges (flowlines/arrows) connecting them: G = (V, E)",
          "A collection of floating-point numbers",
          "A 3D coordinate mesh",
          "A truth table"
        ],
        "correctIndex": 0,
        "explanation": "A flowchart is mathematically a control flow graph G = (V, E) of vertices and directed edges.",
        "explanationHindi": "फ्लोचार्ट गणितीय रूप से शीर्षों (नोड्स) और निर्देशित किनारों (तीरों) का एक ग्राफ G = (V, E) है।"
      },
      {
        "id": "fc-h15",
        "question": "What is the danger of crisscrossing flowlines without connectors in complex flowcharts?",
        "questionHindi": "जटिल फ्लोचार्ट्स में बिना कनेक्टर्स के रेखाओं के एक-दूसरे को काटने (क्रिस-क्रॉस) का क्या नुकसान है?",
        "options": [
          "It causes ambiguity in logic paths, visual clutter, and misinterpretation by engineers",
          "It deletes files from disk",
          "It changes C variable values",
          "It causes compiler buffer overflow"
        ],
        "correctIndex": 0,
        "explanation": "Intersecting lines without connectors cause visual confusion and misread logic flow.",
        "explanationHindi": "यह भ्रम पैदा करता है कि प्रवाह किस दिशा में जा रहा है, जिससे लॉजिक समझने में गलती होती है।"
      },
      {
        "id": "fc-h16",
        "question": "In a flowchart for calculating the Factorial of N, what is the initial accumulator value set to in the process rectangle?",
        "questionHindi": "N का फैक्टोरियल (Factorial) निकालने के फ्लोचार्ट में फैक्टोरियल वेरिएबल (fact) का प्रारंभिक मान क्या रखा जाता है?",
        "options": [
          "fact = 0",
          "fact = 1",
          "fact = -1",
          "fact = N * N"
        ],
        "correctIndex": 1,
        "explanation": "Multiplicative identity is 1; setting fact = 0 would result in zero for any factorial multiplication.",
        "explanationHindi": "गुणा के लिए पहचान मान 1 होता है; यदि 0 रखेंगे तो पूरा गुणनफल 0 हो जाएगा।"
      },
      {
        "id": "fc-h17",
        "question": "How does a Flowchart differ from a Data Flow Diagram (DFD)?",
        "questionHindi": "फ्लोचार्ट और डेटा फ्लो डायग्राम (DFD) में क्या अंतर है?",
        "options": [
          "Flowchart models sequence and control flow; DFD models the flow and transformation of data without control sequencing",
          "DFD is for hardware; flowchart is for math",
          "Flowchart has no arrows; DFD has arrows",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Flowchart traces chronological control steps; DFD traces movement of data through a system.",
        "explanationHindi": "फ्लोचार्ट निष्पादन के क्रम को दर्शाता है, जबकि DFD सिस्टम में डेटा के प्रवाह और बदलाव को दर्शाता है।"
      },
      {
        "id": "fc-h18",
        "question": "What is a 'Dry Run Table' (Trace Table) constructed using a flowchart?",
        "questionHindi": "फ्लोचार्ट की सहायता से बनाई जाने वाली 'ट्रेस टेबल' (ड्राई रन टेबल) क्या होती है?",
        "options": [
          "A manual step-by-step table tracking variable values for sample inputs through each flowchart node",
          "A dining table for computer scientists",
          "A spreadsheet containing CPU benchmark speeds",
          "A list of syntax errors"
        ],
        "correctIndex": 0,
        "explanation": "A trace table records variable values at each step to manually verify correctness on paper.",
        "explanationHindi": "कागज पर हर कदम पर वेरिएबल्स के मानों को लिखकर एल्गोरिदम को जांचने वाली तालिका।"
      },
      {
        "id": "fc-h19",
        "question": "When converting a flowchart into C code, what C statement directly implements a Decision Diamond with two exits?",
        "questionHindi": "फ्लोचार्ट को C कोड में बदलते समय दो निकासों वाले निर्णय डायमंड को किस C स्टेटमेंट से लिखा जाता है?",
        "options": [
          "if-else statement",
          "printf statement",
          "include directive",
          "typedef statement"
        ],
        "correctIndex": 0,
        "explanation": "The if-else statement directly mirrors a binary True/False decision diamond.",
        "explanationHindi": "'if-else' स्टेटमेंट सीधे तौर पर सत्य/असत्य निर्णय डायमंड को कोड में बदलता है।"
      },
      {
        "id": "fc-h20",
        "question": "What is 'Top-Down Stepwise Refinement' in flowchart-driven program design?",
        "questionHindi": "फ्लोचार्ट आधारित प्रोग्राम डिजाइन में 'टॉप-डाउन स्टेपवाइज रिफाइनमेंट' क्या है?",
        "options": [
          "Starting with broad high-level flowchart boxes and systematically breaking them into detailed sub-flowcharts",
          "Writing code starting from the bottom of file",
          "Sorting numbers from largest to smallest",
          "Removing comments to save memory"
        ],
        "correctIndex": 0,
        "explanation": "Decomposing large complex operations into progressively smaller, simpler flowcharts.",
        "explanationHindi": "बड़ी समस्या को पहले मुख्य भागों में बांटना और फिर प्रत्येक भाग को छोटे-छोटे विस्तृत फ्लोचार्ट में तोड़ना।"
      }
    ]
  },
  "data-type": {
    "easy": [
      {
        "id": "dt-e1",
        "question": "What is the size of the standard 'int' data type on modern 32-bit and 64-bit architectures?",
        "questionHindi": "आधुनिक 32-बिट और 64-बिट सिस्टम पर सामान्य 'int' डेटा टाइप का आकार कितना होता है?",
        "options": [
          "1 byte",
          "2 bytes",
          "4 bytes (32 bits)",
          "8 bytes"
        ],
        "correctIndex": 2,
        "explanation": "int is 4 bytes (32 bits) on modern desktop architectures.",
        "explanationHindi": "आधुनिक कम्प्यूटर्स में int सामान्यतः 4 बाइट्स (32 बिट्स) का स्थान लेता है।"
      },
      {
        "id": "dt-e2",
        "question": "What is the memory size of a 'char' data type in C?",
        "questionHindi": "C भाषा में 'char' डेटा टाइप मेमोरी में कितना स्थान लेता है?",
        "options": [
          "Strictly 1 byte (8 bits)",
          "2 bytes",
          "4 bytes",
          "Depends on character"
        ],
        "correctIndex": 0,
        "explanation": "char is strictly guaranteed to be 1 byte by the C standard.",
        "explanationHindi": "char हमेशा निश्चित रूप से ठीक 1 बाइट (8 बिट) का स्थान लेता है।"
      },
      {
        "id": "dt-e3",
        "question": "Which format specifier is used in printf() to print a single character?",
        "questionHindi": "printf() में एक सिंगल कैरेक्टर प्रिंट करने के लिए कौन-सा फॉर्मेट विनिर्देशक प्रयोग होता है?",
        "options": [
          "%d",
          "%c",
          "%s",
          "%f"
        ],
        "correctIndex": 1,
        "explanation": "%c format specifier prints a single char.",
        "explanationHindi": "%c का उपयोग सिंगल कैरेक्टर को प्रिंट करने के लिए किया जाता है।"
      },
      {
        "id": "dt-e4",
        "question": "Which format specifier is used in printf() to print a standard floating-point number?",
        "questionHindi": "दशमलव (Floating point) संख्या को प्रिंट करने के लिए कौन-सा फॉर्मेट विनिर्देशक है?",
        "options": [
          "%d",
          "%f",
          "%c",
          "%lf"
        ],
        "correctIndex": 1,
        "explanation": "%f prints single-precision float numbers.",
        "explanationHindi": "%f का उपयोग फ्लोट संख्याओं के लिए किया जाता है।"
      },
      {
        "id": "dt-e5",
        "question": "What is the memory size of a 'float' variable in standard C?",
        "questionHindi": "मानक C में एक 'float' वेरिएबल का आकार कितना होता है?",
        "options": [
          "2 bytes",
          "4 bytes (32 bits)",
          "8 bytes",
          "16 bytes"
        ],
        "correctIndex": 1,
        "explanation": "float occupies 4 bytes (single precision IEEE-754).",
        "explanationHindi": "float मेमोरी में 4 बाइट्स (32 बिट्स) का स्थान लेता है।"
      },
      {
        "id": "dt-e6",
        "question": "What is the memory size of a 'double' variable in standard C?",
        "questionHindi": "मानक C में एक 'double' वेरिएबल का आकार कितना होता है?",
        "options": [
          "4 bytes",
          "8 bytes (64 bits)",
          "12 bytes",
          "16 bytes"
        ],
        "correctIndex": 1,
        "explanation": "double occupies 8 bytes (double precision IEEE-754).",
        "explanationHindi": "double मेमोरी में 8 बाइट्स (64 बिट्स) का स्थान लेता है।"
      },
      {
        "id": "dt-e7",
        "question": "Which format specifier is used to print a 'double' variable in printf()?",
        "questionHindi": "printf() में 'double' वेरिएबल को प्रिंट करने के लिए कौन-सा फॉर्मेट विनिर्देशक है?",
        "options": [
          "%d",
          "%f or %lf",
          "%c",
          "%s"
        ],
        "correctIndex": 1,
        "explanation": "In printf, %f or %lf works for double (floats promote to double in varargs).",
        "explanationHindi": "printf में %f या %lf का उपयोग double के लिए किया जाता है।"
      },
      {
        "id": "dt-e8",
        "question": "What does the 'void' data type indicate in C?",
        "questionHindi": "C भाषा में 'void' डेटा टाइप का क्या अर्थ होता है?",
        "options": [
          "An integer with zero value",
          "No type / Empty / Valueless",
          "Infinite memory",
          "A boolean true"
        ],
        "correctIndex": 1,
        "explanation": "void represents an empty or valueless type.",
        "explanationHindi": "void का अर्थ 'कुछ नहीं' या 'शून्य प्रकार' (Valueless) होता है।"
      },
      {
        "id": "dt-e9",
        "question": "Which operator in C returns the memory size of a data type or variable in bytes?",
        "questionHindi": "C में किसी डेटा टाइप या चर का बाइट्स में आकार ज्ञात करने के लिए कौन-सा ऑपरेटर है?",
        "options": [
          "size()",
          "sizeof",
          "lengthof()",
          "bytes()"
        ],
        "correctIndex": 1,
        "explanation": "sizeof is a compile-time operator that returns byte size.",
        "explanationHindi": "sizeof ऑपरेटर किसी डेटा टाइप का बाइट्स में आकार लौटाता है।"
      },
      {
        "id": "dt-e10",
        "question": "Can an 'unsigned int' variable store negative numbers?",
        "questionHindi": "क्या एक 'unsigned int' वेरिएबल ऋणात्मक (Negative) संख्याएँ स्टोर कर सकता है?",
        "options": [
          "Yes, always",
          "No, unsigned types only store zero and positive values (0 to 4,294,967,295)",
          "Only in Linux",
          "Only up to -10"
        ],
        "correctIndex": 1,
        "explanation": "unsigned specifies non-negative values only, doubling the positive range.",
        "explanationHindi": "नहीं, unsigned केवल शून्य और धनात्मक मान (0 या उससे बड़े) ही स्टोर कर सकता है।"
      },
      {
        "id": "dt-e11",
        "question": "What is the ASCII integer value of the uppercase character 'A' in C?",
        "questionHindi": "C भाषा में बड़े अक्षर 'A' का ASCII पूर्णांक मान क्या होता है?",
        "options": [
          "48",
          "65",
          "97",
          "127"
        ],
        "correctIndex": 1,
        "explanation": "Uppercase 'A' has an ASCII code of 65 (and 'a' is 97).",
        "explanationHindi": "कैपिटल 'A' का ASCII मान 65 होता है (और 'a' का 97)।"
      },
      {
        "id": "dt-e12",
        "question": "What is the ASCII integer value of the digit character '0' in C?",
        "questionHindi": "C भाषा में अंक कैरेक्टर '0' का ASCII मान क्या होता है?",
        "options": [
          "0",
          "32",
          "48",
          "65"
        ],
        "correctIndex": 2,
        "explanation": "Character '0' has ASCII value 48. To convert char to int: ch - '0'.",
        "explanationHindi": "कैरेक्टर '0' का ASCII मान 48 होता है।"
      },
      {
        "id": "dt-e13",
        "question": "Which format specifier is used for an 'unsigned int'?",
        "questionHindi": "'unsigned int' के लिए कौन-सा फॉर्मेट विनिर्देशक प्रयोग किया जाता है?",
        "options": [
          "%d",
          "%u",
          "%i",
          "%x"
        ],
        "correctIndex": 1,
        "explanation": "%u format specifier is for unsigned integer.",
        "explanationHindi": "%u का उपयोग unsigned integer को प्रिंट करने के लिए होता है।"
      },
      {
        "id": "dt-e14",
        "question": "What is the typical memory size of a 'short int' on modern systems?",
        "questionHindi": "आधुनिक कम्प्यूटर्स में 'short int' का सामान्य आकार कितना होता है?",
        "options": [
          "1 byte",
          "2 bytes (16 bits)",
          "4 bytes",
          "8 bytes"
        ],
        "correctIndex": 1,
        "explanation": "short int typically occupies 2 bytes (range -32,768 to 32,767).",
        "explanationHindi": "short int सामान्यतः 2 बाइट्स (16 बिट्स) लेता है।"
      },
      {
        "id": "dt-e15",
        "question": "What is the typical size of a 'long long int' in standard C99?",
        "questionHindi": "C99 में 'long long int' का न्यूनतम आकार कितना होता है?",
        "options": [
          "4 bytes",
          "At least 8 bytes (64 bits)",
          "16 bytes",
          "32 bytes"
        ],
        "correctIndex": 1,
        "explanation": "long long int is guaranteed to be at least 64 bits (8 bytes).",
        "explanationHindi": "long long int कम से कम 8 बाइट्स (64 बिट्स) का होता है।"
      },
      {
        "id": "dt-e16",
        "question": "Which format specifier is used to print 'long long int'?",
        "questionHindi": "'long long int' को प्रिंट करने के लिए कौन-सा फॉर्मेट विनिर्देशक है?",
        "options": [
          "%d",
          "%ld",
          "%lld",
          "%llu"
        ],
        "correctIndex": 2,
        "explanation": "%lld prints signed long long int.",
        "explanationHindi": "%lld का उपयोग long long int के लिए किया जाता है।"
      },
      {
        "id": "dt-e17",
        "question": "In which header file are integer limits like INT_MAX and INT_MIN defined?",
        "questionHindi": "INT_MAX और INT_MIN जैसी पूर्णांक सीमाएं किस हेडर फाइल में परिभाषित हैं?",
        "options": [
          "<limits.h>",
          "<float.h>",
          "<stdlib.h>",
          "<stddef.h>"
        ],
        "correctIndex": 0,
        "explanation": "<limits.h> defines integer sizes and ranges.",
        "explanationHindi": "<limits.h> हेडर फाइल में पूर्णांकों की न्यूनतम व अधिकतम सीमाएं होती हैं।"
      },
      {
        "id": "dt-e18",
        "question": "In which header file are floating-point limits and epsilon values defined?",
        "questionHindi": "दशमलव संख्याओं की सीमाएं किस हेडर फाइल में परिभाषित होती हैं?",
        "options": [
          "<float.h>",
          "<math.h>",
          "<limits.h>",
          "<stdio.h>"
        ],
        "correctIndex": 0,
        "explanation": "<float.h> defines precision, epsilon, and min/max limits for float and double.",
        "explanationHindi": "<float.h> में फ्लोट और डबल की सीमाएं व परिशुद्धता परिभाषित होती हैं।"
      },
      {
        "id": "dt-e19",
        "question": "Which of the following is a Derived Data Type in C?",
        "questionHindi": "इनमें से कौन-सा C भाषा में डिराइव्ड (व्युत्पन्न) डेटा टाइप है?",
        "options": [
          "int",
          "float",
          "Array",
          "char"
        ],
        "correctIndex": 2,
        "explanation": "Arrays, Pointers, and Functions are derived from primitive types.",
        "explanationHindi": "ऐरे (Array), पॉइंटर और फंक्शन डिराइव्ड डेटा टाइप्स कहलाते हैं।"
      },
      {
        "id": "dt-e20",
        "question": "Which keyword is used to define an alias (new nickname) for an existing data type?",
        "questionHindi": "किसी मौजूदा डेटा टाइप का नया उपनाम (Alias) बनाने के लिए किस कीवर्ड का उपयोग होता है?",
        "options": [
          "alias",
          "typedef",
          "define",
          "typename"
        ],
        "correctIndex": 1,
        "explanation": "typedef creates a new type alias (e.g. typedef unsigned long ulong;).",
        "explanationHindi": "typedef कीवर्ड का उपयोग किसी डेटा टाइप को नया नाम देने के लिए होता है।"
      }
    ],
    "hard": [
      {
        "id": "dt-h1",
        "question": "What is the exact numerical range of a signed 32-bit two's complement integer in C?",
        "questionHindi": "C में 32-बिट साइन्ड पूर्णांक की सटीक संख्यात्मक सीमा क्या होती है?",
        "options": [
          "-2,147,483,648 to +2,147,483,647",
          "0 to 4,294,967,295",
          "-32,768 to +32,767",
          "-65,536 to +65,535"
        ],
        "correctIndex": 0,
        "explanation": "Signed 32-bit range is -2^31 to 2^31 - 1 (-2,147,483,648 to +2,147,483,647).",
        "explanationHindi": "32-बिट साइन्ड रेंज -2^31 से 2^31 - 1 (-2,147,483,648 से +2,147,483,647) होती है।"
      },
      {
        "id": "dt-h2",
        "question": "What happens when a signed integer overflows in C according to the ISO C standard?",
        "questionHindi": "ISO C मानक के अनुसार जब एक साइन्ड पूर्णांक ओवरफ्लो होता है तो क्या होता है?",
        "options": [
          "It is strictly defined to wrap around to negative numbers",
          "It is Undefined Behavior (the compiler may optimize or assume it never happens)",
          "It throws a hardware exception and terminates",
          "It automatically converts to double"
        ],
        "correctIndex": 1,
        "explanation": "Signed integer overflow is Undefined Behavior (UB); unsigned overflow wraps modulo 2^N.",
        "explanationHindi": "साइन्ड ओवरफ्लो अपरिभाषित व्यवहार (Undefined Behavior) है; कम्पाइलर कुछ भी कर सकता है।"
      },
      {
        "id": "dt-h3",
        "question": "How is a single-precision 32-bit 'float' formatted internally under the IEEE-754 standard?",
        "questionHindi": "IEEE-754 मानक के तहत 32-बिट 'float' आंतरिक रूप से कैसे विभाजित होता है?",
        "options": [
          "1 sign bit, 8 exponent bits, 23 mantissa/fraction bits",
          "1 sign bit, 11 exponent bits, 20 mantissa bits",
          "8 sign bits, 8 exponent bits, 16 mantissa bits",
          "16 integer bits, 16 decimal bits"
        ],
        "correctIndex": 0,
        "explanation": "IEEE-754 32-bit float uses 1 bit sign + 8 bits exponent + 23 bits fraction.",
        "explanationHindi": "1 बिट साइन (Sign) + 8 बिट एक्सपोनेंट (Exponent) + 23 बिट मैन्टिसा (Mantissa)।"
      },
      {
        "id": "dt-h4",
        "question": "What is 'Integer Promotion' in C expression evaluation?",
        "questionHindi": "C भाषा में एक्सप्रेशन मूल्यांकन के दौरान 'इंटीजर प्रमोशन' (Integer Promotion) क्या है?",
        "options": [
          "Types smaller than int (like char and short) are automatically promoted to int or unsigned int before arithmetic operations",
          "Integers are promoted to pointers",
          "Integers are saved directly to secondary storage",
          "Negative integers become positive"
        ],
        "correctIndex": 0,
        "explanation": "Chars and shorts are automatically promoted to int in expressions before operations execute.",
        "explanationHindi": "int से छोटे प्रकार (जैसे char और short) गणना से पहले स्वतः int में बदल दिए जाते हैं।"
      },
      {
        "id": "dt-h5",
        "question": "What is the output of: printf(\"%d\", sizeof('A')); in standard C?",
        "questionHindi": "मानक C में printf(\"%d\", sizeof('A')); का आउटपुट क्या होगा?",
        "options": [
          "1",
          "sizeof(int) (which is typically 4 bytes)",
          "2",
          "65"
        ],
        "correctIndex": 1,
        "explanation": "In standard C, character constants like 'A' are of type 'int', so sizeof('A') == sizeof(int) (usually 4). Note: in C++ it is 1.",
        "explanationHindi": "मानक C में कैरेक्टर स्थिरांक 'A' का प्रकार 'int' होता है, इसलिए इसका आकार 4 बाइट्स होता है।"
      },
      {
        "id": "dt-h6",
        "question": "Why is directly comparing two float numbers with '==' (e.g. float1 == float2) dangerous?",
        "questionHindi": "दो फ्लोट संख्याओं की सीधे '==' से तुलना करना खतरनाक क्यों माना जाता है?",
        "options": [
          "It will not compile",
          "Binary floating-point numbers have rounding inaccuracies; values like 0.1 cannot be represented precisely",
          "float numbers don't have equality operators",
          "It crashes the CPU arithmetic unit"
        ],
        "correctIndex": 1,
        "explanation": "Binary fractions cannot represent decimal fractions precisely; use fabs(a - b) < EPSILON.",
        "explanationHindi": "दशमलव संख्याओं का बाइनरी में सटीक रूपांतरण न होने से राउंडिंग अंतर आ जाता है।"
      },
      {
        "id": "dt-h7",
        "question": "What is the type of the literal constant 3.14 (without any suffix) in C?",
        "questionHindi": "C में बिना किसी प्रत्यय के लिखी गई दशमलव संख्या 3.14 का प्रकार क्या होता है?",
        "options": [
          "float",
          "double",
          "long double",
          "fixed point"
        ],
        "correctIndex": 1,
        "explanation": "Floating-point literals without suffix are 'double' by default; use 3.14f for float.",
        "explanationHindi": "बिना प्रत्यय (Suffix) के फ्लोटिंग स्थिरांक डिफ़ॉल्ट रूप से 'double' प्रकार के होते हैं।"
      },
      {
        "id": "dt-h8",
        "question": "What is the size of a pointer variable (e.g. int*, char*, double*) on a 64-bit operating system?",
        "questionHindi": "64-बिट ऑपरेटिंग सिस्टम पर किसी भी पॉइंटर वेरिएबल (int*, char*, double*) का आकार कितना होता है?",
        "options": [
          "It matches the size of the data type pointed to (1, 4, or 8 bytes)",
          "Always 8 bytes (64 bits) regardless of data type",
          "Always 4 bytes",
          "16 bytes"
        ],
        "correctIndex": 1,
        "explanation": "All pointers hold memory addresses, which are 64 bits (8 bytes) on 64-bit systems.",
        "explanationHindi": "सभी पॉइंटर्स केवल मेमोरी पता रखते हैं, इसलिए 64-बिट सिस्टम पर सभी का आकार 8 बाइट्स होता है।"
      },
      {
        "id": "dt-h9",
        "question": "Which header file provides exact-width integer types like int32_t, uint64_t, and int8_t?",
        "questionHindi": "int32_t, uint64_t और int8_t जैसे निश्चित चौड़ाई वाले डेटा टाइप्स किस हेडर फाइल में हैं?",
        "options": [
          "<stdint.h>",
          "<stddef.h>",
          "<limits.h>",
          "<stdlib.h>"
        ],
        "correctIndex": 0,
        "explanation": "<stdint.h> (introduced in C99) provides exact-width integer definitions.",
        "explanationHindi": "<stdint.h> हेडर फाइल में निश्चित चौड़ाई वाले डेटा प्रकार परिभाषित हैं।"
      },
      {
        "id": "dt-h10",
        "question": "What is 'size_t' in C, and which header file defines it?",
        "questionHindi": "C भाषा में 'size_t' क्या है और यह किस हेडर फाइल में परिभाषित है?",
        "options": [
          "An unsigned integer type representing object sizes in bytes, defined in <stddef.h> / <stdio.h>",
          "A floating-point type for file size",
          "A pointer to a structure",
          "A string type"
        ],
        "correctIndex": 0,
        "explanation": "size_t is an unsigned integer type returned by sizeof, defined in <stddef.h>.",
        "explanationHindi": "यह sizeof द्वारा लौटाया जाने वाला अनसाइन्ड पूर्णांक प्रकार है।"
      },
      {
        "id": "dt-h11",
        "question": "Is plain 'char' guaranteed by the C standard to be signed or unsigned?",
        "questionHindi": "क्या सादा 'char' मानक C के अनुसार साइन्ड होना निश्चित है या अनसाइन्ड?",
        "options": [
          "Always signed (-128 to 127)",
          "Always unsigned (0 to 255)",
          "Implementation-defined (it is up to the compiler/platform to treat it as signed or unsigned)",
          "It changes based on whether main() returns int"
        ],
        "correctIndex": 2,
        "explanation": "Whether plain char is signed or unsigned is implementation-defined by the compiler.",
        "explanationHindi": "यह कम्पाइलर पर निर्भर करता है; कुछ प्लेटफॉर्म्स पर साइन्ड और कुछ पर अनसाइन्ड होता है।"
      },
      {
        "id": "dt-h12",
        "question": "What is the difference between explicit type casting (float)a / b versus implicit type coercion?",
        "questionHindi": "स्पष्ट टाइप कास्टिंग (Explicit Casting) और अंतर्निहित टाइप कन्वर्जन (Implicit Conversion) में क्या अंतर है?",
        "options": [
          "Explicit is deliberately instructed by programmer syntax; Implicit is automatic conversion by compiler rules",
          "Explicit causes errors; implicit is always correct",
          "Explicit is for strings only",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Explicit casting uses (type) syntax; implicit coercion is performed automatically by compiler.",
        "explanationHindi": "एक्सप्लिसिट प्रोग्रामर द्वारा लिखा जाता है; इम्प्लिसिट कम्पाइलर द्वारा स्वतः किया जाता है।"
      },
      {
        "id": "dt-h13",
        "question": "What will be the result of: (float)(5 / 2) versus (float)5 / 2 in C?",
        "questionHindi": "C में (float)(5 / 2) और (float)5 / 2 के परिणामों में क्या अंतर होगा?",
        "options": [
          "Both give 2.5",
          "(float)(5 / 2) gives 2.000000; (float)5 / 2 gives 2.500000",
          "Both give 2.0",
          "(float)(5 / 2) causes a syntax error"
        ],
        "correctIndex": 1,
        "explanation": "5 / 2 divides integers first yielding 2, then cast to float becomes 2.0. In (float)5 / 2, 5 is float first so 5.0 / 2 = 2.5.",
        "explanationHindi": "(float)(5 / 2) में पहले 5/2 = 2 होगा फिर 2.0 बनेगा; दूसरे में 5.0/2 = 2.5 बनेगा।"
      },
      {
        "id": "dt-h14",
        "question": "What is the format specifier to print a pointer memory address in hexadecimal format in printf()?",
        "questionHindi": "printf() में किसी पॉइंटर का मेमोरी पता हेक्साडेसिमल में प्रिंट करने के लिए कौन-सा विनिर्देशक है?",
        "options": [
          "%p",
          "%x",
          "%d",
          "%addr"
        ],
        "correctIndex": 0,
        "explanation": "%p prints pointer addresses in implementation-defined hexadecimal format.",
        "explanationHindi": "%p का उपयोग पॉइंटर एड्रेस को हेक्साडेसिमल में प्रिंट करने के लिए किया जाता है।"
      },
      {
        "id": "dt-h15",
        "question": "What is the purpose of the 'stdbool.h' header introduced in C99?",
        "questionHindi": "C99 में प्रस्तुत 'stdbool.h' हेडर फाइल का क्या उद्देश्य है?",
        "options": [
          "Defines bool, true (1), and false (0) macros over the built-in _Bool type",
          "Tests string equality",
          "Enables database connectivity",
          "Disables all compiler errors"
        ],
        "correctIndex": 0,
        "explanation": "stdbool.h allows using 'bool', 'true', and 'false' like modern languages.",
        "explanationHindi": "यह बूलियन डेटा टाइप (bool, true, false) का उपयोग करने की सुविधा देता है।"
      },
      {
        "id": "dt-h16",
        "question": "What is the type of a string literal like \"Hello\" in C?",
        "questionHindi": "C भाषा में \"Hello\" जैसे स्ट्रिंग लिटरल का डेटा टाइप क्या होता है?",
        "options": [
          "string",
          "char[6] (array of 6 chars including null terminator)",
          "pointer to integer",
          "char[5]"
        ],
        "correctIndex": 1,
        "explanation": "\"Hello\" has 5 characters plus the null terminator '\\0', creating an array of char[6].",
        "explanationHindi": "5 अक्षर + अंत में '\\0' (नल कैरेक्टर), इसलिए यह char[6] ऐरे होता है।"
      },
      {
        "id": "dt-h17",
        "question": "What is 'wchar_t' in C and what header file provides it?",
        "questionHindi": "C में 'wchar_t' क्या है और यह किस हेडर फाइल में मिलता है?",
        "options": [
          "Wide character type for international Unicode character sets, defined in <wchar.h> and <stddef.h>",
          "Web character for HTML",
          "Word character for MS Word",
          "A pointer to char"
        ],
        "correctIndex": 0,
        "explanation": "wchar_t is a wide character type for multilingual/Unicode support.",
        "explanationHindi": "यह यूनिकोड और अंतरराष्ट्रीय अक्षरों को स्टोर करने के लिए वाइड कैरेक्टर टाइप है।"
      },
      {
        "id": "dt-h18",
        "question": "What is the size and precision of 'long double' in C?",
        "questionHindi": "C में 'long double' का आकार और परिशुद्धता क्या होती है?",
        "options": [
          "Always 8 bytes",
          "Platform dependent: 80-bit extended precision or 128-bit quadruple precision (10, 12, or 16 bytes)",
          "Always 32 bytes",
          "Same as float"
        ],
        "correctIndex": 1,
        "explanation": "long double provides extended precision, typically 80 bits padded to 12 or 16 bytes.",
        "explanationHindi": "यह अत्यधिक परिशुद्धता (80-बिट या 128-बिट) प्रदान करता है।"
      },
      {
        "id": "dt-h19",
        "question": "What happens if you assign a floating-point value to an integer variable (e.g. int x = 9.85;)?",
        "questionHindi": "यदि दशमलव मान को किसी पूर्णांक चर में असाइन किया जाए (जैसे int x = 9.85;), तो क्या होगा?",
        "options": [
          "Compile error",
          "The fractional part is truncated toward zero (x becomes 9), losing all decimal values",
          "x rounds to 10",
          "x becomes 0"
        ],
        "correctIndex": 1,
        "explanation": "Integer assignment truncates (chops off) decimals without rounding, so 9.85 becomes 9.",
        "explanationHindi": "दशमलव के बाद का भाग हट जाता है (ट्रंकेशन), x का मान केवल 9 रह जाता है।"
      },
      {
        "id": "dt-h20",
        "question": "In C, what is the type of an enumeration constant defined inside 'enum Color { RED, GREEN, BLUE };'?",
        "questionHindi": "enum के अंदर परिभाषित स्थिरांक (जैसे RED, GREEN) का अंतर्निहित डेटा प्रकार क्या होता है?",
        "options": [
          "int",
          "char",
          "unsigned char",
          "enum_ptr"
        ],
        "correctIndex": 0,
        "explanation": "In C, enum constants are strictly of type 'int'.",
        "explanationHindi": "C भाषा में enum के सभी स्थिरांक आंतरिक रूप से 'int' (पूर्णांक) प्रकार के होते हैं।"
      }
    ]
  },
  "three-digit-logic": {
    "easy": [
      {
        "id": "td-e1",
        "question": "In integer division in C, what does the slash operator '/' return?",
        "questionHindi": "C भाषा में दो पूर्णांकों के विभाजन पर स्लेश ऑपरेटर '/' क्या लौटाता है?",
        "options": [
          "The remainder",
          "The integer quotient (भागफल), truncating any fraction",
          "The decimal float",
          "The sum"
        ],
        "correctIndex": 1,
        "explanation": "Integer division truncates fractional parts and returns only the quotient.",
        "explanationHindi": "पूर्णांक विभाजन दशमलव को छोड़कर केवल भागफल (Quotient) लौटाता है।"
      },
      {
        "id": "td-e2",
        "question": "What does the modulus operator '%' return in C?",
        "questionHindi": "C भाषा में मॉड्यूलस ऑपरेटर '%' क्या लौटाता है?",
        "options": [
          "The quotient",
          "The remainder (शेषफल) after integer division",
          "The percentage",
          "The product"
        ],
        "correctIndex": 1,
        "explanation": "% operator yields the remainder after integer division.",
        "explanationHindi": "मॉड्यूलस (%) ऑपरेटर भाग देने के बाद बचा हुआ शेषफल (Remainder) लौटाता है।"
      },
      {
        "id": "td-e3",
        "question": "What is the formula to extract the FIRST digit (hundreds place) of a 3-digit number 'num' (e.g. 749)?",
        "questionHindi": "तीन अंकों की संख्या 'num' (जैसे 749) से पहली संख्या (सैकड़े का अंक) निकालने का फॉर्मूला क्या है?",
        "options": [
          "num % 100",
          "num / 100",
          "num / 10",
          "num % 10"
        ],
        "correctIndex": 1,
        "explanation": "num / 100 extracts the hundreds digit (e.g. 749 / 100 = 7).",
        "explanationHindi": "num / 100 से पहला अंक मिलता है (जैसे 749 / 100 = 7)।"
      },
      {
        "id": "td-e4",
        "question": "What is the formula to extract the THIRD / LAST digit (units place) of any integer 'num' (e.g. 749)?",
        "questionHindi": "किसी भी संख्या 'num' (जैसे 749) से अंतिम/तीसरी संख्या (इकाई का अंक) निकालने का फॉर्मूला क्या है?",
        "options": [
          "num / 10",
          "num % 10",
          "num / 100",
          "num % 100"
        ],
        "correctIndex": 1,
        "explanation": "num % 10 gives the remainder when divided by 10, which is the last digit (749 % 10 = 9).",
        "explanationHindi": "num % 10 से अंतिम अंक प्राप्त होता है (जैसे 749 % 10 = 9)।"
      },
      {
        "id": "td-e5",
        "question": "What is the standard formula to extract the SECOND digit (tens place / बीच का अंक) of a 3-digit number 'num'?",
        "questionHindi": "तीन अंकों की संख्या 'num' से दूसरी संख्या (दहाई का अंक / बीच का अंक) निकालने का फॉर्मूला क्या है?",
        "options": [
          "(num / 10) % 10",
          "num / 2",
          "num % 2",
          "(num * 10) / 10"
        ],
        "correctIndex": 0,
        "explanation": "num / 10 removes the units digit (749 -> 74), then 74 % 10 extracts the tens digit (4).",
        "explanationHindi": "(num / 10) % 10 से बीच का अंक मिलता है (749/10 = 74, फिर 74%10 = 4)।"
      },
      {
        "id": "td-e6",
        "question": "If num = 385, what is the value of 385 / 100 in C?",
        "questionHindi": "यदि num = 385 है, तो C में 385 / 100 का मान क्या होगा?",
        "options": [
          "3.85",
          "3",
          "38",
          "5"
        ],
        "correctIndex": 1,
        "explanation": "Integer division drops the fraction .85 and gives 3.",
        "explanationHindi": "पूर्णांक भाग में दशमलव हट जाता है और परिणाम 3 आता है।"
      },
      {
        "id": "td-e7",
        "question": "If num = 385, what is the value of 385 % 10 in C?",
        "questionHindi": "यदि num = 385 है, तो C में 385 % 10 का मान क्या होगा?",
        "options": [
          "3",
          "8",
          "5",
          "38"
        ],
        "correctIndex": 2,
        "explanation": "385 divided by 10 leaves remainder 5.",
        "explanationHindi": "385 को 10 से भाग देने पर शेषफल 5 बचता है।"
      },
      {
        "id": "td-e8",
        "question": "If num = 385, what is the value of (385 / 10) % 10 in C?",
        "questionHindi": "यदि num = 385 है, तो C में (385 / 10) % 10 का मान क्या होगा?",
        "options": [
          "3",
          "8",
          "5",
          "38"
        ],
        "correctIndex": 1,
        "explanation": "385 / 10 = 38; then 38 % 10 = 8.",
        "explanationHindi": "385 / 10 = 38; फिर 38 % 10 = 8 (बीच का अंक)।"
      },
      {
        "id": "td-e9",
        "question": "What is the formula to calculate the SUM of all three digits (d1, d2, d3)?",
        "questionHindi": "तीनों अंकों (d1, d2, d3) का योग (Sum of Digits) निकालने का फॉर्मूला क्या है?",
        "options": [
          "d1 * d2 * d3",
          "d1 + d2 + d3",
          "(d1 + d3) / d2",
          "d1 - d2 - d3"
        ],
        "correctIndex": 1,
        "explanation": "Sum of digits is simply d1 + d2 + d3.",
        "explanationHindi": "तीनों अंकों का योग = d1 + d2 + d3।"
      },
      {
        "id": "td-e10",
        "question": "What is the formula to calculate the REVERSE of a 3-digit number given d1 (1st), d2 (2nd), and d3 (3rd)?",
        "questionHindi": "तीनों अंकों (d1=पहला, d2=दूसरा, d3=तीसरा) से उल्टी संख्या (Reverse Number) बनाने का फॉर्मूला क्या है?",
        "options": [
          "(d3 * 100) + (d2 * 10) + d1",
          "(d1 * 100) + (d2 * 10) + d3",
          "d3 + d2 + d1",
          "(d3 * 10) + d2 + d1"
        ],
        "correctIndex": 0,
        "explanation": "To reverse: third digit becomes hundreds, second tens, first units -> (d3 * 100) + (d2 * 10) + d1.",
        "explanationHindi": "उल्टा करने पर: (d3 * 100) + (d2 * 10) + d1 बनता है।"
      },
      {
        "id": "td-e11",
        "question": "If a user enters 925, what will be its reverse number?",
        "questionHindi": "यदि संख्या 925 है, तो उसका उल्टा (Reverse) क्या होगा?",
        "options": [
          "259",
          "529",
          "952",
          "592"
        ],
        "correctIndex": 1,
        "explanation": "Reversing 925 produces 529 (5*100 + 2*10 + 9).",
        "explanationHindi": "925 का उल्टा 529 होगा (5*100 + 2*10 + 9)।"
      },
      {
        "id": "td-e12",
        "question": "What is the valid numerical range of positive 3-digit integers?",
        "questionHindi": "धनात्मक तीन अंकों की संख्याओं की मान्य सीमा क्या होती है?",
        "options": [
          "10 to 99",
          "100 to 999",
          "1000 to 9999",
          "0 to 300"
        ],
        "correctIndex": 1,
        "explanation": "Three-digit numbers range from 100 to 999.",
        "explanationHindi": "तीन अंकों की संख्याएं 100 से लेकर 999 तक होती हैं।"
      },
      {
        "id": "td-e13",
        "question": "Which C 'if' condition accurately verifies that variable 'num' is a positive 3-digit number?",
        "questionHindi": "कौन-सी C शर्त यह सही जांचती है कि 'num' एक 3 अंकों की संख्या है?",
        "options": [
          "if (num >= 100 && num <= 999)",
          "if (num > 100 || num < 999)",
          "if (num == 3)",
          "if (num >= 1000)"
        ],
        "correctIndex": 0,
        "explanation": "num >= 100 && num <= 999 ensures num has exactly 3 digits.",
        "explanationHindi": "if (num >= 100 && num <= 999) सही 3-अंकों की सीमा की जांच करता है।"
      },
      {
        "id": "td-e14",
        "question": "What is a 3-digit Armstrong Number (नार्सिसिस्टिक संख्या)?",
        "questionHindi": "3 अंकों की आर्मस्ट्रांग संख्या (Armstrong Number) क्या होती है?",
        "options": [
          "A number whose sum of the cubes of its digits equals the number itself: (d1^3 + d2^3 + d3^3 == num)",
          "A number divisible by 3",
          "A number whose digits are all even",
          "A prime number"
        ],
        "correctIndex": 0,
        "explanation": "An Armstrong number equals the sum of cubes of its digits (e.g. 153 = 1^3 + 5^3 + 3^3).",
        "explanationHindi": "वह संख्या जिसके प्रत्येक अंक के घन (Cube) का योग मूल संख्या के बराबर हो।"
      },
      {
        "id": "td-e15",
        "question": "Is 153 an Armstrong number?",
        "questionHindi": "क्या 153 एक आर्मस्ट्रांग संख्या है?",
        "options": [
          "Yes, because 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153",
          "No, sum is 150",
          "Only in octal",
          "No, it is prime"
        ],
        "correctIndex": 0,
        "explanation": "1^3 (1) + 5^3 (125) + 3^3 (27) = 153, exactly matching the original number.",
        "explanationHindi": "हाँ, क्योंकि 1 + 125 + 27 = 153 होता है।"
      },
      {
        "id": "td-e16",
        "question": "What condition checks if a 3-digit number is a Palindrome (reads same forward and backward)?",
        "questionHindi": "तीन अंकों की संख्या के पैलिंड्रोम (Palindrome) होने की क्या शर्त है?",
        "options": [
          "d1 == d3 (पहला अंक और तीसरा अंक बराबर हों)",
          "d1 == d2",
          "d2 == d3",
          "d1 + d2 == d3"
        ],
        "correctIndex": 0,
        "explanation": "In any 3-digit palindrome (like 121, 545, 989), the first digit must equal the last digit: d1 == d3.",
        "explanationHindi": "3-अंकों के पैलिंड्रोम (जैसे 121, 545) में पहला और तीसरा अंक समान होना चाहिए (d1 == d3)।"
      },
      {
        "id": "td-e17",
        "question": "What alternative formula can extract the second digit (d2) using % 100 first?",
        "questionHindi": "% 100 का उपयोग करके दूसरा अंक (d2) निकालने का दूसरा वैकल्पिक फॉर्मूला क्या है?",
        "options": [
          "(num % 100) / 10",
          "(num % 10) / 100",
          "num % 20",
          "(num / 100) % 10"
        ],
        "correctIndex": 0,
        "explanation": "num % 100 drops the hundreds digit (749 -> 49), then 49 / 10 gives 4.",
        "explanationHindi": "(num % 100) / 10 (जैसे 749 % 100 = 49, फिर 49 / 10 = 4)।"
      },
      {
        "id": "td-e18",
        "question": "If num = 407, what are d1, d2, and d3 respectively?",
        "questionHindi": "यदि num = 407 है, तो d1, d2 और d3 के मान क्रमशः क्या होंगे?",
        "options": [
          "d1=4, d2=0, d3=7",
          "d1=7, d2=0, d3=4",
          "d1=4, d2=7, d3=0",
          "d1=0, d2=4, d3=7"
        ],
        "correctIndex": 0,
        "explanation": "d1 = 407 / 100 = 4; d2 = (407 / 10) % 10 = 0; d3 = 407 % 10 = 7.",
        "explanationHindi": "पहला अंक d1=4, दूसरा अंक d2=0, तीसरा अंक d3=7।"
      },
      {
        "id": "td-e19",
        "question": "What is the product of digits of the number 234?",
        "questionHindi": "संख्या 234 के अंकों का गुणनफल (Product of Digits) क्या होगा?",
        "options": [
          "9",
          "24 (2 * 3 * 4)",
          "20",
          "14"
        ],
        "correctIndex": 1,
        "explanation": "Product = 2 * 3 * 4 = 24.",
        "explanationHindi": "गुणनफल = 2 * 3 * 4 = 24।"
      },
      {
        "id": "td-e20",
        "question": "Can the modulus operator '%' be used with 'float' or 'double' in C without compilation errors?",
        "questionHindi": "क्या C में '%' ऑपरेटर को सीधे 'float' या 'double' के साथ इस्तेमाल किया जा सकता है?",
        "options": [
          "Yes, works the same",
          "No, % is strictly restricted to integer types in C (use fmod() from <math.h> for floating-point)",
          "Only with GCC flag",
          "Only on Linux"
        ],
        "correctIndex": 1,
        "explanation": "% operator requires integer operands. For floating point remainder, use fmod() from <math.h>.",
        "explanationHindi": "नहीं, C में % ऑपरेटर केवल पूर्णांकों पर ही कार्य करता है (फ्लोट के लिए fmod() चाहिए)।"
      }
    ],
    "hard": [
      {
        "id": "td-h1",
        "question": "Why does (num / 10) % 10 mathematically guarantee extracting only the tens digit of ANY integer?",
        "questionHindi": "गणितीय रूप से (num / 10) % 10 किसी भी पूर्णांक का दहाई अंक निकालने की गारंटी क्यों देता है?",
        "options": [
          "Dividing by 10 shifts decimal right and discards the units digit; modulo 10 then isolates the new least significant digit",
          "Modulo 10 multiplies by 10",
          "It is a compiler specific trick",
          "It only works for powers of 2"
        ],
        "correctIndex": 0,
        "explanation": "num / 10 strips the units place; then % 10 retrieves the new lowest digit, which was the tens place.",
        "explanationHindi": "num/10 इकाई अंक को हटा देता है; फिर % 10 नए अंतिम अंक (जो दहाई था) को अलग कर लेता है।"
      },
      {
        "id": "td-h2",
        "question": "What is the result of -385 % 10 in ISO C99 / C11 standards?",
        "questionHindi": "ISO C99/C11 मानक में -385 % 10 का मान क्या होगा?",
        "options": [
          "5",
          "-5",
          "38",
          "-38"
        ],
        "correctIndex": 1,
        "explanation": "In C99, integer division truncates towards zero, meaning (a/b)*b + a%b = a. Thus -385 % 10 is -5.",
        "explanationHindi": "C99 में शेषफल का चिह्न हमेशा भाज्य (Dividend) के चिह्न के समान होता है, इसलिए -5 आएगा।"
      },
      {
        "id": "td-h3",
        "question": "How should a C program robustly extract digits from a negative 3-digit number like -749?",
        "questionHindi": "C प्रोग्राम में -749 जैसी ऋणात्मक संख्या से अंक निकालने का सबसे सुरक्षित तरीका क्या है?",
        "options": [
          "Take the absolute value first using abs(num) or num = -num, then apply standard digit extraction formulas",
          "Add 1000",
          "Divide by -100",
          "Use float casting"
        ],
        "correctIndex": 0,
        "explanation": "Converting to absolute positive value avoids negative digit anomalies during calculation.",
        "explanationHindi": "पहले abs(num) से संख्या को धनात्मक बनाएं, फिर सामान्य फॉर्मूले लागू करें।"
      },
      {
        "id": "td-h4",
        "question": "Which of the following are ALL 3-digit Armstrong numbers?",
        "questionHindi": "इनमें से कौन-सा समूह 3 अंकों की सभी आर्मस्ट्रांग संख्याओं का है?",
        "options": [
          "153, 370, 371, 407",
          "100, 200, 300, 400",
          "123, 234, 345, 456",
          "111, 222, 333, 444"
        ],
        "correctIndex": 0,
        "explanation": "153, 370, 371, and 407 are the only four 3-digit Armstrong numbers.",
        "explanationHindi": "153, 370, 371 और 407 ही केवल 4 तीन-अंकों की आर्मस्ट्रांग संख्याएं हैं।"
      },
      {
        "id": "td-h5",
        "question": "Why is 'd1*d1*d1 + d2*d2*d2 + d3*d3*d3' preferred over 'pow(d1, 3) + pow(d2, 3) + pow(d3, 3)' in C for Armstrong numbers?",
        "questionHindi": "आर्मस्ट्रांग संख्या के लिए C में pow(d, 3) के बजाय d*d*d लिखना क्यों बेहतर माना जाता है?",
        "options": [
          "pow() uses floating-point arithmetic and can introduce precision errors (e.g. 5^3 becoming 124.999999, casting to 124 in int)",
          "pow() is not available in C",
          "pow() only accepts negative numbers",
          "Multiplication is slower than pow()"
        ],
        "correctIndex": 0,
        "explanation": "pow() returns double; truncation to integer can cause precision bugs. Direct multiplication is exact and faster.",
        "explanationHindi": "pow() फ्लोटिंग पॉइंट में काम करता है जिससे 124.999999 जैसी अशुद्धि से int में 124 बन सकता है।"
      },
      {
        "id": "td-h6",
        "question": "What is the time complexity and auxiliary space complexity of 3-digit extraction using direct arithmetic?",
        "questionHindi": "सीधे अंकगणित द्वारा 3-अंकों के निष्कर्षण की टाइम और स्पेस कॉम्प्लेक्सिटी क्या है?",
        "options": [
          "O(1) Time and O(1) Space",
          "O(N) Time and O(N) Space",
          "O(log N) Time",
          "O(N^2) Time"
        ],
        "correctIndex": 0,
        "explanation": "Direct division and modulus require constant O(1) time and O(1) extra memory.",
        "explanationHindi": "यह निश्चित 3 ऑपरेशन्स में पूरा होता है, इसलिए O(1) टाइम और O(1) स्पेस लगता है।"
      },
      {
        "id": "td-h7",
        "question": "How do you construct a condition to check if the digits of a 3-digit number are in strictly INCREASING order (e.g. 138)?",
        "questionHindi": "3-अंकों की संख्या के अंक बढ़ते क्रम में होने की क्या शर्त होगी (जैसे 138)?",
        "options": [
          "if (d1 < d2 && d2 < d3)",
          "if (d1 > d2 && d2 > d3)",
          "if (d1 <= d2 || d2 <= d3)",
          "if (d1 + 1 == d2)"
        ],
        "correctIndex": 0,
        "explanation": "d1 < d2 && d2 < d3 verifies that each subsequent digit is strictly greater than the previous.",
        "explanationHindi": "if (d1 < d2 && d2 < d3) जांचता है कि पहला अंक < दूसरा अंक < तीसरा अंक।"
      },
      {
        "id": "td-h8",
        "question": "What is the logic to find the LARGEST digit among d1, d2, and d3 in C?",
        "questionHindi": "d1, d2 और d3 में से सबसे बड़ा अंक ज्ञात करने का सही C लॉजिक क्या है?",
        "options": [
          "if (d1 >= d2 && d1 >= d3) max = d1; else if (d2 >= d3) max = d2; else max = d3;",
          "max = d1 + d2 + d3;",
          "max = d1 > d2 > d3;",
          "if (d1 == d2) max = d3;"
        ],
        "correctIndex": 0,
        "explanation": "Compare d1 against d2 and d3; if not, compare d2 against d3; else d3 is largest.",
        "explanationHindi": "यदि d1 >= d2 और d1 >= d3 तो max=d1; अन्यथा यदि d2 >= d3 तो max=d2; अन्यथा max=d3।"
      },
      {
        "id": "td-h9",
        "question": "What is a Harshad (Niven) number for a 3-digit integer?",
        "questionHindi": "3-अंकों की संख्या के लिए हर्षद (Harshad) संख्या क्या होती है?",
        "options": [
          "An integer that is completely divisible by the sum of its digits: num % (d1 + d2 + d3) == 0",
          "A number whose digits multiply to 100",
          "A number with all odd digits",
          "A number equal to reverse of itself"
        ],
        "correctIndex": 0,
        "explanation": "A Harshad number is divisible by the sum of its digits (e.g. 156 / (1+5+6=12) = 13).",
        "explanationHindi": "वह संख्या जो अपने अंकों के योग से पूर्णतः विभाजित हो जाए (num % (d1+d2+d3) == 0)।"
      },
      {
        "id": "td-h10",
        "question": "How do you form a new number by SWAPPING the first and third digits of a 3-digit number 'num'?",
        "questionHindi": "3-अंकों की संख्या के पहले और तीसरे अंक को आपस में बदलकर नई संख्या कैसे बनाई जाएगी?",
        "options": [
          "new_num = (d3 * 100) + (d2 * 10) + d1;",
          "new_num = d3 + d2 + d1;",
          "new_num = (d1 * 100) + (d2 * 10) + d3;",
          "new_num = (d3 * 10) + d1;"
        ],
        "correctIndex": 0,
        "explanation": "Place d3 in hundreds place, keep d2 in tens, and put d1 in units: (d3 * 100) + (d2 * 10) + d1.",
        "explanationHindi": "तीसरे अंक को 100 से गुणा करें, दूसरे को 10 से और पहले को जोड़ दें।"
      },
      {
        "id": "td-h11",
        "question": "If num = 500, what will be the arithmetic reverse using (d3*100 + d2*10 + d1)?",
        "questionHindi": "यदि num = 500 है, तो फॉर्मूले (d3*100 + d2*10 + d1) से क्या पूर्णांक मान बनेगा?",
        "options": [
          "005",
          "5 (क्योंकि पूर्णांक 0*100 + 0*10 + 5 = 5 बनता है)",
          "500",
          "50"
        ],
        "correctIndex": 1,
        "explanation": "d3=0, d2=0, d1=5 -> 0*100 + 0*10 + 5 = 5. Integers do not store leading zeroes.",
        "explanationHindi": "पूर्णांक के रूप में मान 5 बनेगा क्योंकि आगे के शून्य पूर्णांक में नहीं रहते।"
      },
      {
        "id": "td-h12",
        "question": "How can you print a 3-digit reverse of 500 showing leading zeroes as \"005\"?",
        "questionHindi": "संख्या 500 का उल्टा आगे के शून्य सहित \"005\" के रूप में प्रिंट करने के लिए printf कैसे लिखेंगे?",
        "options": [
          "printf(\"%d%d%d\", d3, d2, d1);",
          "printf(\"%d\", rev);",
          "printf(\"%03d\", rev);",
          "Both A and C achieve leading zeroes"
        ],
        "correctIndex": 3,
        "explanation": "Both printing digits individually %d%d%d or using %03d format specifier will display 005.",
        "explanationHindi": "अंकों को अलग-अलग %d%d%d प्रिंट करके या %03d फ्लैग से 005 प्रिंट किया जा सकता है।"
      },
      {
        "id": "td-h13",
        "question": "What is the difference between extracting digits with a 'while' loop versus direct formulas for 3 digits?",
        "questionHindi": "3-अंकों के लिए सीधे फॉर्मूले और 'while' लूप द्वारा अंक निकालने में क्या अंतर है?",
        "options": [
          "Direct arithmetic is O(1) fixed step and needs no loop overhead; while loop handles any arbitrary number of digits dynamically",
          "While loop is faster than division",
          "Direct formula only works in Windows",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Direct formulas are faster and simpler for known 3 digits; while loops generalize to any number length.",
        "explanationHindi": "सीधा फॉर्मूला 3 अंकों के लिए सबसे तेज O(1) है; लूप किसी भी लंबाई की संख्या के लिए काम करता है।"
      },
      {
        "id": "td-h14",
        "question": "If you rotate the digits of 456 to the left cyclically (456 -> 564), what is the formula?",
        "questionHindi": "यदि 456 के अंकों को बाईं ओर घुमाएं (456 -> 564), तो फॉर्मूला क्या होगा?",
        "options": [
          "new_num = (d2 * 100) + (d3 * 10) + d1;",
          "new_num = (d1 * 100) + (d2 * 10) + d3;",
          "new_num = d2 + d3 + d1;",
          "new_num = (d3 * 100) + (d1 * 10) + d2;"
        ],
        "correctIndex": 0,
        "explanation": "The second digit moves to hundreds, third to tens, first to units: (d2*100) + (d3*10) + d1.",
        "explanationHindi": "(d2 * 100) + (d3 * 10) + d1 से नया अंक 564 बनेगा।"
      },
      {
        "id": "td-h15",
        "question": "What happens if a user inputs 095 in a scanf(\"%d\", &num) statement?",
        "questionHindi": "यदि यूजर इनपुट में 095 दर्ज करे, तो scanf(\"%d\", &num) में क्या स्टोर होगा?",
        "options": [
          "It stores integer 95 (a 2-digit number), failing the 3-digit validation check",
          "It treats it as octal and throws error",
          "It stores 950",
          "It crashes"
        ],
        "correctIndex": 0,
        "explanation": "%d reads decimal, leading zero is ignored, storing 95. The check num >= 100 will correctly reject it.",
        "explanationHindi": "%d डेसिमल पढ़ता है और 95 स्टोर करेगा; 3 अंकों की जांच (num >= 100) इसे अस्वीकार कर देगी।"
      },
      {
        "id": "td-h16",
        "question": "Can bitwise operations alone extract base-10 decimal digits directly without division by 10?",
        "questionHindi": "क्या बिना 10 से भाग दिए केवल बिटवाइज़ ऑपरेटर्स द्वारा दशमलव अंक अलग किए जा सकते हैं?",
        "options": [
          "No, bitwise operations operate in powers of 2 (binary base), not base-10 decimal",
          "Yes, using XOR ^ 10",
          "Yes, using Left shift << 10",
          "Yes, using bitwise NOT ~"
        ],
        "correctIndex": 0,
        "explanation": "Base-10 decimal digits require division/modulo by 10 or BCD conversion; bitwise operates on binary powers of 2.",
        "explanationHindi": "नहीं, बिटवाइज़ ऑपरेटर्स बेस-2 बाइनरी पर काम करते हैं, बेस-10 दशमलव अंकों के लिए 10 से भाग अनिवार्य है।"
      },
      {
        "id": "td-h17",
        "question": "What is the result if num = 999: d1 + d2 + d3, and reversed number?",
        "questionHindi": "यदि num = 999 है, तो अंकों का योग और उल्टा क्या होगा?",
        "options": [
          "Sum = 27, Reversed = 999",
          "Sum = 18, Reversed = 999",
          "Sum = 27, Reversed = 0",
          "Sum = 9, Reversed = 999"
        ],
        "correctIndex": 0,
        "explanation": "9 + 9 + 9 = 27; Reversed = 9*100 + 9*10 + 9 = 999 (Palindrome).",
        "explanationHindi": "योग = 9 + 9 + 9 = 27, और उल्टा भी 999 होगा।"
      },
      {
        "id": "td-h18",
        "question": "What is the check to verify if all three digits of a 3-digit number are distinct (no two digits are equal)?",
        "questionHindi": "यह जांचने की क्या शर्त है कि 3-अंकों की संख्या के तीनों अंक एक-दूसरे से भिन्न (Distinct) हैं?",
        "options": [
          "if (d1 != d2 && d2 != d3 && d1 != d3)",
          "if (d1 != d2 || d2 != d3)",
          "if (d1 + d2 != d3)",
          "if (d1 * d2 * d3 != 0)"
        ],
        "correctIndex": 0,
        "explanation": "Must ensure d1 != d2, d2 != d3, AND d1 != d3 simultaneously.",
        "explanationHindi": "तीनों जोड़ियों की असमानता जांचनी होगी: if (d1 != d2 && d2 != d3 && d1 != d3)।"
      },
      {
        "id": "td-h19",
        "question": "In a 3-digit number, what is the middle digit (d2) if num % 100 == 0 (e.g. 100, 200, 900)?",
        "questionHindi": "यदि संख्या 100, 200 या 900 हो, तो बीच का अंक (d2) क्या होगा?",
        "options": [
          "0",
          "1",
          "10",
          "Undefined"
        ],
        "correctIndex": 0,
        "explanation": "For 100: (100 / 10) % 10 = 10 % 10 = 0.",
        "explanationHindi": "बीच का अंक 0 होगा (100 / 10 = 10, और 10 % 10 = 0)।"
      },
      {
        "id": "td-h20",
        "question": "What is the condition to check if the sum of the first and third digit equals the middle digit (e.g. 132, where 1+2=3)?",
        "questionHindi": "यह जांचने की क्या शर्त है कि पहले और तीसरे अंक का योग बीच के अंक के बराबर हो (जैसे 132, 1+2=3)?",
        "options": [
          "if (d1 + d3 == d2)",
          "if (d1 + d2 == d3)",
          "if (d2 + d3 == d1)",
          "if (d1 * d3 == d2)"
        ],
        "correctIndex": 0,
        "explanation": "Directly express the relationship: d1 + d3 == d2.",
        "explanationHindi": "सीधा समीकरण: if (d1 + d3 == d2)।"
      }
    ]
  },
  "variable": {
    "easy": [
      {
        "id": "var-e1",
        "question": "What is a Variable in C?",
        "questionHindi": "C भाषा में वेरिएबल (चर) क्या होता है?",
        "options": [
          "A named memory location used to store data that can change during execution",
          "A permanent hardware chip",
          "A mathematical function that never changes",
          "A reserved keyword"
        ],
        "correctIndex": 0,
        "explanation": "A variable is a named storage location in RAM that holds a value.",
        "explanationHindi": "मेमोरी (RAM) में एक नामांकित स्थान जहाँ डेटा स्टोर होता है और प्रोग्राम के दौरान बदल सकता है।"
      },
      {
        "id": "var-e2",
        "question": "Which of the following is a VALID variable name in C?",
        "questionHindi": "C भाषा में इनमें से कौन-सा एक मान्य (Valid) वेरिएबल नाम है?",
        "options": [
          "1st_score",
          "total_marks",
          "float",
          "my marks"
        ],
        "correctIndex": 1,
        "explanation": "total_marks contains valid letters and underscore; cannot start with digit or contain spaces/keywords.",
        "explanationHindi": "total_marks मान्य है; अंक से शुरुआत, स्पेस या कीवर्ड का उपयोग वर्जित है।"
      },
      {
        "id": "var-e3",
        "question": "Can a variable name in C begin with a digit (e.g. 2sum)?",
        "questionHindi": "क्या C में वेरिएबल का नाम किसी अंक से शुरू हो सकता है (जैसे 2sum)?",
        "options": [
          "Yes, anytime",
          "No, variable names must begin with a letter or an underscore (_)",
          "Only for float variables",
          "Only in main()"
        ],
        "correctIndex": 1,
        "explanation": "Identifiers must start with an alphabet letter or underscore (_).",
        "explanationHindi": "नहीं, वेरिएबल का नाम हमेशा किसी अक्षर (A-Z, a-z) या अंडरस्कोर (_) से ही शुरू होना चाहिए।"
      },
      {
        "id": "var-e4",
        "question": "Are variable names 'student' and 'Student' considered the same in C?",
        "questionHindi": "क्या C में 'student' और 'Student' दोनों एक ही वेरिएबल माने जाते हैं?",
        "options": [
          "Yes, C ignores case",
          "No, C is case-sensitive so they are two completely separate variables",
          "Only in Windows",
          "Depends on font"
        ],
        "correctIndex": 1,
        "explanation": "C is strictly case-sensitive, so 'student' and 'Student' are two distinct identifiers.",
        "explanationHindi": "नहीं, C केस-सेंसिटिव है; 'student' और 'Student' दो अलग-अलग वेरिएबल्स माने जाते हैं।"
      },
      {
        "id": "var-e5",
        "question": "Can a reserved keyword (like 'while', 'int', 'return') be used as a variable name?",
        "questionHindi": "क्या किसी आरक्षित कीवर्ड (जैसे while, int, return) को वेरिएबल का नाम बनाया जा सकता है?",
        "options": [
          "Yes, with quotes",
          "No, keywords are reserved for compiler syntax and cannot be identifiers",
          "Only inside loops",
          "Yes, if capitalized"
        ],
        "correctIndex": 1,
        "explanation": "Keywords are reserved by the language specification and cannot be used as variable names.",
        "explanationHindi": "नहीं, कीवर्ड्स भाषा के सिंटेक्स के लिए आरक्षित होते हैं और वेरिएबल नाम नहीं बन सकते।"
      },
      {
        "id": "var-e6",
        "question": "What is the difference between variable declaration and variable initialization?",
        "questionHindi": "वेरिएबल डिक्लेरेशन और इनिशियलाइजेशन में क्या अंतर है?",
        "options": [
          "Declaration specifies type and name; Initialization assigns an initial value at the time of creation",
          "Declaration deletes memory; initialization frees memory",
          "Declaration is in C++; initialization is in C",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "int x; is declaration. int x = 10; is declaration with initialization.",
        "explanationHindi": "डिक्लेरेशन नाम व टाइप तय करता है (int x;); इनिशियलाइजेशन शुरूआती मान देता है (int x = 10;)।"
      },
      {
        "id": "var-e7",
        "question": "What is the scope of a Local variable declared inside a function or block?",
        "questionHindi": "किसी फंक्शन या ब्लॉक के अंदर घोषित लोकल वेरिएबल का स्कोप (पहुंच) क्या होता है?",
        "options": [
          "Accessible anywhere across all files in the project",
          "Accessible only within that specific function or enclosing block { }",
          "Accessible only on internet servers",
          "Accessible by the operating system kernel"
        ],
        "correctIndex": 1,
        "explanation": "Local variables exist and can only be accessed within their defining block { }.",
        "explanationHindi": "लोकल वेरिएबल केवल उसी फंक्शन या ब्लॉक { } के अंदर ही काम करता है जहाँ वह बनाया गया है।"
      },
      {
        "id": "var-e8",
        "question": "Where are Global variables declared in a C source file?",
        "questionHindi": "C सोर्स फाइल में ग्लोबल वेरिएबल्स कहाँ घोषित किए जाते हैं?",
        "options": [
          "Outside of all functions, typically at the top of the file",
          "Inside main() only",
          "Inside the return statement",
          "In a separate .txt file"
        ],
        "correctIndex": 0,
        "explanation": "Global variables are declared outside all function boundaries.",
        "explanationHindi": "सभी फंक्शन्स के बाहर, आमतौर पर प्रोग्राम की शुरुआत में सबसे ऊपर।"
      },
      {
        "id": "var-e9",
        "question": "What is the default initial value of an uninitialized Global or Static integer variable in C?",
        "questionHindi": "बिना मान दिए छोड़े गए ग्लोबल या स्टैटिक पूर्णांक वेरिएबल का डिफ़ॉल्ट मान क्या होता है?",
        "options": [
          "Garbage value",
          "0",
          "-1",
          "NULL"
        ],
        "correctIndex": 1,
        "explanation": "Globals and static variables are automatically initialized to 0 by the C runtime.",
        "explanationHindi": "ग्लोबल और स्टैटिक वेरिएबल्स को कम्पाइलर द्वारा स्वतः 0 मान दिया जाता है।"
      },
      {
        "id": "var-e10",
        "question": "What is the default initial value of an uninitialized Local (auto) integer variable in C?",
        "questionHindi": "बिना मान दिए छोड़े गए लोकल (Local) वेरिएबल में कौन-सा डिफ़ॉल्ट मान होता है?",
        "options": [
          "0",
          "Garbage value (unpredictable junk memory leftover)",
          "1",
          "Empty string"
        ],
        "correctIndex": 1,
        "explanation": "Local automatic variables contain unpredictable garbage values if not initialized.",
        "explanationHindi": "लोकल वेरिएबल्स में गारबेज वैल्यू (अज्ञात कचरा मान) होता है।"
      },
      {
        "id": "var-e11",
        "question": "Which keyword makes a variable's value constant (read-only) so it cannot be modified?",
        "questionHindi": "किस कीवर्ड से वेरिएबल का मान स्थायी (Read-only) हो जाता है ताकि उसे बदला न जा सके?",
        "options": [
          "static",
          "const",
          "fixed",
          "immutable"
        ],
        "correctIndex": 1,
        "explanation": "The 'const' keyword creates a read-only variable whose value cannot be reassigned.",
        "explanationHindi": "'const' कीवर्ड लगाने से वेरिएबल केवल पढ़ने योग्य बन जाता है और बदला नहीं जा सकता।"
      },
      {
        "id": "var-e12",
        "question": "What happens if code attempts to reassign a value to a const variable (e.g. const int c = 5; c = 10;)?",
        "questionHindi": "यदि किसी const वेरिएबल का मान बदलने का प्रयास किया जाए (c = 10;), तो क्या होगा?",
        "options": [
          "Compilation error: assignment of read-only variable",
          "Value updates quietly",
          "Computer restarts",
          "Variable turns into a pointer"
        ],
        "correctIndex": 0,
        "explanation": "Compiler halts with an error: assignment of read-only variable.",
        "explanationHindi": "कम्पाइलर एरर देता है: 'assignment of read-only variable'।"
      },
      {
        "id": "var-e13",
        "question": "What is an L-value (Locator value) in C assignment expressions (e.g. a = b)?",
        "questionHindi": "C असाइनमेंट में L-value (Locator Value) का क्या अर्थ है?",
        "options": [
          "An expression that refers to an identifiable memory location capable of holding data (left side of =)",
          "A loop counter",
          "A library function",
          "A literal number like 5"
        ],
        "correctIndex": 0,
        "explanation": "An L-value refers to a modifiable memory location that can appear on the left side of an assignment.",
        "explanationHindi": "मेमोरी का वह निश्चित पता जो बराबर (=) चिह्न के बाईं ओर रहकर नया मान ग्रहण कर सकता है।"
      },
      {
        "id": "var-e14",
        "question": "Which of the following is an INVALID L-value that causes a compilation error?",
        "questionHindi": "इनमें से कौन-सा अमान्य L-value है जो कम्पाइलेशन एरर पैदा करेगा?",
        "options": [
          "x = 10;",
          "5 = x;",
          "total = marks + 5;",
          "ptr = &x;"
        ],
        "correctIndex": 1,
        "explanation": "5 is a literal constant, not a memory storage location; 5 = x is an invalid L-value error.",
        "explanationHindi": "'5 = x;' गलत है क्योंकि संख्या 5 कोई मेमोरी बॉक्स नहीं है जिसमें मान डाला जा सके।"
      },
      {
        "id": "var-e15",
        "question": "How can you declare multiple variables of the same type in a single statement?",
        "questionHindi": "एक ही स्टेटमेंट में समान प्रकार के कई वेरिएबल्स कैसे घोषित किए जाते हैं?",
        "options": [
          "int a, b, c;",
          "int a and b and c;",
          "int a; b; c;",
          "int (a b c);"
        ],
        "correctIndex": 0,
        "explanation": "Comma-separated identifiers: int a, b, c; declares three integer variables.",
        "explanationHindi": "कॉमा लगाकर: int a, b, c; एक साथ तीन पूर्णांक चर घोषित करता है।"
      },
      {
        "id": "var-e16",
        "question": "What is the default storage class for local variables declared inside a function?",
        "questionHindi": "किसी फंक्शन के अंदर घोषित लोकल वेरिएबल्स की डिफ़ॉल्ट स्टोरेज क्लास क्या होती है?",
        "options": [
          "auto",
          "static",
          "register",
          "extern"
        ],
        "correctIndex": 0,
        "explanation": "'auto' is the implicit default storage class for all local variables.",
        "explanationHindi": "'auto' (ऑटोमैटिक) सभी लोकल वेरिएबल्स की स्वाभाविक डिफ़ॉल्ट स्टोरेज क्लास होती है।"
      },
      {
        "id": "var-e17",
        "question": "What is the lifetime of a standard local (auto) variable?",
        "questionHindi": "एक सामान्य लोकल (auto) वेरिएबल का जीवनकाल (Lifetime) कितना होता है?",
        "options": [
          "Throughout the entire run of the program",
          "From when control enters its enclosing block until execution leaves that block",
          "Forever in hard drive memory",
          "Only 5 seconds"
        ],
        "correctIndex": 1,
        "explanation": "Automatic variables are created on the stack when the block is entered and destroyed upon exit.",
        "explanationHindi": "जब तक कंट्रोल उस ब्लॉक के अंदर रहता है; ब्लॉक से बाहर आते ही यह नष्ट हो जाता है।"
      },
      {
        "id": "var-e18",
        "question": "Which storage class preserves a local variable's value across repeated function calls?",
        "questionHindi": "फंक्शन कॉल समाप्त होने के बाद भी मान को सुरक्षित रखने वाली स्टोरेज क्लास कौन-सी है?",
        "options": [
          "auto",
          "static",
          "register",
          "volatile"
        ],
        "correctIndex": 1,
        "explanation": "'static' local variables retain their value between function invocations.",
        "explanationHindi": "'static' लोकल वेरिएबल फंक्शन के बार-बार कॉल होने पर भी अपना पुराना मान याद रखता है।"
      },
      {
        "id": "var-e19",
        "question": "Can you declare two different variables with the exact same name inside the same local scope?",
        "questionHindi": "क्या एक ही लोकल ब्लॉक में एक ही नाम के दो अलग-अलग वेरिएबल्स बनाए जा सकते हैं?",
        "options": [
          "Yes, C will merge them",
          "No, it causes a compilation error (redeclaration of variable)",
          "Only if types are different",
          "Only in loops"
        ],
        "correctIndex": 1,
        "explanation": "Redeclaring the same identifier in the same scope produces a redeclaration compiler error.",
        "explanationHindi": "नहीं, एक ही ब्लॉक में एक नाम के दो चर बनाने पर कम्पाइलर एरर (Redeclaration) देता है।"
      },
      {
        "id": "var-e20",
        "question": "What happens if a local variable has the same name as a global variable?",
        "questionHindi": "यदि किसी लोकल वेरिएबल का नाम ग्लोबल वेरिएबल के समान ही रख दिया जाए तो क्या होगा?",
        "options": [
          "Compiler error immediately",
          "The local variable 'shadows' (hides) the global variable within its local block",
          "Both variables are deleted",
          "Global variable changes value"
        ],
        "correctIndex": 1,
        "explanation": "Local variable shadows the global variable inside the local scope.",
        "explanationHindi": "लोकल वेरिएबल अपने ब्लॉक के अंदर ग्लोबल वेरिएबल को छिपा (Shadow) देता है।"
      }
    ],
    "hard": [
      {
        "id": "var-h1",
        "question": "Which limitation strictly applies to variables declared with the 'register' storage class in C?",
        "questionHindi": "'register' स्टोरेज क्लास से घोषित वेरिएबल्स पर कौन-सा प्रतिबंध लागू होता है?",
        "options": [
          "You cannot use the address-of operator '&' on a register variable",
          "They can only store negative numbers",
          "They cannot be integers",
          "They must be global"
        ],
        "correctIndex": 0,
        "explanation": "Register variables may reside in CPU registers, which do not have memory RAM addresses; taking &var is illegal.",
        "explanationHindi": "आप '&' (एड्रेस ऑपरेटर) का उपयोग नहीं कर सकते क्योंकि सीपीयू रजिस्टर्स का रैम एड्रेस नहीं होता।"
      },
      {
        "id": "var-h2",
        "question": "What is the difference between declaring a variable with 'extern' versus a standard declaration?",
        "questionHindi": "'extern' के साथ वेरिएबल घोषित करने और सामान्य डिक्लेरेशन में क्या अंतर है?",
        "options": [
          "'extern' informs the compiler that the variable is defined elsewhere (declaration without allocating storage)",
          "'extern' allocates 10x more memory",
          "'extern' makes the variable read-only",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "extern declares an identifier with external linkage without allocating new memory definition.",
        "explanationHindi": "'extern' केवल यह बताता है कि यह वेरिएबल किसी दूसरी फाइल या जगह बना हुआ है (मेमोरी नहीं लेता)।"
      },
      {
        "id": "var-h3",
        "question": "What is the difference in linkage between a global variable and a global variable declared with 'static'?",
        "questionHindi": "सामान्य ग्लोबल वेरिएबल और 'static' ग्लोबल वेरिएबल के लिंकेज में क्या अंतर होता है?",
        "options": [
          "Standard global has external linkage (accessible across files); static global has internal linkage (restricted to its current .c file)",
          "static global cannot be modified",
          "static global is stored on the stack",
          "Standard global is deleted on main() exit"
        ],
        "correctIndex": 0,
        "explanation": "static at file scope restricts visibility to that translation unit (internal linkage).",
        "explanationHindi": "सामान्य ग्लोबल को दूसरी फाइलों से देखा जा सकता है; static ग्लोबल केवल अपनी ही फाइल तक सीमित रहता है।"
      },
      {
        "id": "var-h4",
        "question": "In which memory segment of a C process are uninitialized global and static variables stored?",
        "questionHindi": "C प्रोग्राम में बिना इनिशियलाइज किए गए ग्लोबल और स्टैटिक वेरिएबल्स किस मेमोरी सेगमेंट में रहते हैं?",
        "options": [
          "Stack Segment",
          "BSS (Block Started by Symbol) Segment",
          "Text (Code) Segment",
          "Heap Segment"
        ],
        "correctIndex": 1,
        "explanation": "Uninitialized globals/statics reside in the BSS segment and are zeroed out by the OS loader.",
        "explanationHindi": "BSS सेगमेंट में रहते हैं, जिसे ऑपरेटिंग सिस्टम प्रोग्राम चालू होते ही 0 से भर देता है।"
      },
      {
        "id": "var-h5",
        "question": "In which memory segment are initialized global and static variables stored?",
        "questionHindi": "प्रारंभिक मान वाले (Initialized) ग्लोबल और स्टैटिक वेरिएबल्स कहाँ स्टोर होते हैं?",
        "options": [
          "Data Segment (.data)",
          "Stack Segment",
          "Heap Segment",
          "Register bank"
        ],
        "correctIndex": 0,
        "explanation": "Initialized global/static variables with non-zero initial values are stored in the Data Segment.",
        "explanationHindi": "डेटा सेगमेंट (.data) में स्टोर होते हैं।"
      },
      {
        "id": "var-h6",
        "question": "What happens if a static local variable inside a function is initialized as 'static int count = 0;'?",
        "questionHindi": "यदि किसी फंक्शन में 'static int count = 0;' लिखा हो, तो बार-बार फंक्शन कॉल होने पर क्या होगा?",
        "options": [
          "count is reset to 0 every time the function is called",
          "Initialization happens exactly once at compile/startup time; subsequent calls skip the initialization line",
          "Compiler error",
          "count alternates between 0 and 1"
        ],
        "correctIndex": 1,
        "explanation": "Static local initialization executes only once when the program loads.",
        "explanationHindi": "इनिशियलाइजेशन केवल एक बार प्रोग्राम शुरू होते समय होता है; अगली बार यह लाइन छोड़ दी जाती है।"
      },
      {
        "id": "var-h7",
        "question": "What is the difference between 'const int *p' and 'int * const p'?",
        "questionHindi": "'const int *p' और 'int * const p' में क्या अंतर है?",
        "options": [
          "'const int *p' is a pointer to constant integer (value read-only); 'int * const p' is a constant pointer (address read-only)",
          "Both are identical",
          "'int * const p' is illegal in C",
          "'const int *p' allocates memory on heap"
        ],
        "correctIndex": 0,
        "explanation": "const int *p prevents modifying the pointed-to int; int * const p prevents changing the pointer's target address.",
        "explanationHindi": "const int *p मान को बदलने से रोकता है; int * const p पॉइंटर के पते को बदलने से रोकता है।"
      },
      {
        "id": "var-h8",
        "question": "What does the 'volatile' type qualifier tell the C compiler about a variable?",
        "questionHindi": "C कम्पाइलर को 'volatile' कीवर्ड किसी वेरिएबल के बारे में क्या निर्देश देता है?",
        "options": [
          "The variable's value may change unexpectedly (e.g. by hardware or interrupt); prevent compiler caching in CPU registers",
          "The variable evaporates after 1 second",
          "The variable is encrypted",
          "The variable is converted to double"
        ],
        "correctIndex": 0,
        "explanation": "volatile tells the optimizer not to cache the variable in registers because external events can modify it.",
        "explanationHindi": "यह कम्पाइलर को बताता है कि यह चर हार्डवेयर द्वारा कभी भी बदल सकता है, इसलिए इसे ऑप्टिमाइज़ न करें।"
      },
      {
        "id": "var-h9",
        "question": "Why is returning a pointer to a local automatic variable from a function dangerous?",
        "questionHindi": "किसी फंक्शन से लोकल (auto) वेरिएबल का पॉइंटर लौटाना खतरनाक क्यों है?",
        "options": [
          "Local variable memory is deallocated from the stack on function return, resulting in a Dangling Pointer",
          "It corrupts the operating system kernel",
          "It deletes the source file",
          "The compiler will not allow return statements"
        ],
        "correctIndex": 0,
        "explanation": "The stack frame is popped; the pointer points to freed stack space (dangling pointer).",
        "explanationHindi": "फंक्शन खत्म होते ही स्टैक मेमोरी खाली हो जाती है, जिससे पॉइंटर एक डैंगलिंग पॉइंटर बन जाता है।"
      },
      {
        "id": "var-h10",
        "question": "Can the 'register' storage class specifier be applied to a global variable in C?",
        "questionHindi": "क्या 'register' कीवर्ड को C में ग्लोबल वेरिएबल पर लगाया जा सकता है?",
        "options": [
          "No, register storage class is strictly prohibited on global variables",
          "Yes, always",
          "Only on x86 processors",
          "Only if initialized to 0"
        ],
        "correctIndex": 0,
        "explanation": "register specifier is valid only for block-scoped (local) variables and function parameters.",
        "explanationHindi": "नहीं, ग्लोबल वेरिएबल्स पर 'register' लगाना सिंटेक्स एरर होता है।"
      },
      {
        "id": "var-h11",
        "question": "What is the maximum significant length of an internal identifier guaranteed by the ANSI C89 standard?",
        "questionHindi": "ANSI C89 मानक में आंतरिक पहचानकर्ता (Internal Identifier) के कितने अक्षर महत्वपूर्ण माने जाते हैं?",
        "options": [
          "8 characters",
          "31 characters",
          "63 characters",
          "Unlimited"
        ],
        "correctIndex": 1,
        "explanation": "C89 guaranteed at least 31 characters are significant for internal identifiers (C99 expanded to 63).",
        "explanationHindi": "ANSI C89 में कम से कम 31 अक्षर महत्वपूर्ण (Significant) माने गए थे।"
      },
      {
        "id": "var-h12",
        "question": "What is the scope of function parameter variables in C?",
        "questionHindi": "C भाषा में फंक्शन पैरामीटर्स का स्कोप क्या होता है?",
        "options": [
          "Local to the function body, identical to automatic variables declared at the start of the function",
          "Global to the entire file",
          "Universal across all files",
          "Valid only during function declaration"
        ],
        "correctIndex": 0,
        "explanation": "Parameters behave as local automatic variables initialized with caller arguments.",
        "explanationHindi": "फंक्शन की बॉडी के अंदर लोकल होते हैं और फंक्शन खत्म होते ही समाप्त हो जाते हैं।"
      },
      {
        "id": "var-h13",
        "question": "In C11, which storage-class specifier declares thread-local variables?",
        "questionHindi": "C11 में थ्रेड-लोकल वेरिएबल्स के लिए कौन-सा स्टोरेज-क्लास विनिर्देशक प्रस्तुत किया गया?",
        "options": [
          "_Thread_local",
          "thread_static",
          "thread_auto",
          "shared_var"
        ],
        "correctIndex": 0,
        "explanation": "_Thread_local (or thread_local in threads.h) gives each thread its own distinct copy.",
        "explanationHindi": "_Thread_local प्रत्येक थ्रेड को वेरिएबल की अपनी अलग कॉपी प्रदान करता है।"
      },
      {
        "id": "var-h14",
        "question": "What is the output of the following code snippet?\nint a = 10;\n{\n    int a = 20;\n    printf(\"%d \", a);\n}\nprintf(\"%d\", a);",
        "questionHindi": "इस कोड का आउटपुट क्या होगा?\nint a = 10; { int a = 20; printf(\"%d \", a); } printf(\"%d\", a);",
        "options": [
          "20 10",
          "10 20",
          "20 20",
          "10 10"
        ],
        "correctIndex": 0,
        "explanation": "Inside the inner block, local 'a = 20' shadows outer 'a'. Outside the block, outer 'a = 10' is unchanged.",
        "explanationHindi": "अंदर वाले ब्लॉक में a=20 प्रिंट होगा, ब्लॉक से बाहर आते ही मूल a=10 प्रिंट होगा: '20 10'।"
      },
      {
        "id": "var-h15",
        "question": "What does '#define PI 3.1415' do differently compared to 'const float PI = 3.1415;'?",
        "questionHindi": "#define PI और const float PI में क्या मूलभूत अंतर है?",
        "options": [
          "#define is a preprocessor text macro with no type safety or memory address; const float is a typed variable in symbol table",
          "const float uses no RAM",
          "#define cannot be used in calculations",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "#define is text replacement without type checking or address; const creates a typed read-only symbol.",
        "explanationHindi": "#define प्रीप्रोसेसर टेक्स्ट रिप्लेसमेंट है; const एक टाइप-सुरक्षित वेरिएबल होता है।"
      },
      {
        "id": "var-h16",
        "question": "What is the consequence of declaring a variable as 'const volatile int sensor_port;'?",
        "questionHindi": "'const volatile int sensor_port;' लिखने का क्या व्यावहारिक अर्थ है?",
        "options": [
          "It is read-only by the C code (cannot be assigned to), but its value can change externally via hardware registers",
          "It causes a compiler syntax error",
          "It is completely inaccessible",
          "It allocates dynamic heap memory"
        ],
        "correctIndex": 0,
        "explanation": "Read-only for the program, but hardware can change it; compiler re-reads from memory every time.",
        "explanationHindi": "प्रोग्राम इसे बदल नहीं सकता (Read-only), लेकिन हार्डवेयर इसे बदल सकता है; कम्पाइलर हमेशा रैम से पढ़ेगा।"
      },
      {
        "id": "var-h17",
        "question": "Can you declare a variable inside an 'if' condition statement in C99 (e.g. if (int x = 5))?",
        "questionHindi": "क्या C99 में if कंडीशन के अंदर नया वेरिएबल घोषित किया जा सकता है?",
        "options": [
          "No, variable declarations inside if conditions are valid in C++, but illegal in C",
          "Yes, standard C99 feature",
          "Only in while loops",
          "Only with static variables"
        ],
        "correctIndex": 0,
        "explanation": "Declaring variables inside condition expressions is supported in C++, but not in standard C.",
        "explanationHindi": "नहीं, if की शर्त में वेरिएबल बनाना C++ में मान्य है लेकिन मानक C में अवैध है।"
      },
      {
        "id": "var-h18",
        "question": "What is a 'Tentative Definition' of a variable in C?",
        "questionHindi": "C भाषा में वेरिएबल की 'टेंटेटिव डेफिनिशन' (Tentative Definition) क्या होती है?",
        "options": [
          "A file-scope variable declaration without an initializer or storage class (e.g. int x;) that acts as definition if no other appears",
          "A temporary variable on stack",
          "A deleted variable",
          "A pointer to NULL"
        ],
        "correctIndex": 0,
        "explanation": "In file scope, int x; without extern or initializer is tentative; if no definition appears, it initializes to 0.",
        "explanationHindi": "ग्लोबल स्तर पर बिना इनिशियलाइजर के लिखा int x; जो बाद में कोई मान न मिलने पर 0 मान लेता है।"
      },
      {
        "id": "var-h19",
        "question": "What is the effect of the 'restrict' keyword on pointer variables introduced in C99?",
        "questionHindi": "C99 में पॉइंटर्स पर 'restrict' कीवर्ड लगाने का क्या प्रभाव पड़ता है?",
        "options": [
          "Guarantees to the compiler that the pointer is the sole means of accessing the pointed object, allowing aggressive optimization",
          "Prevents the pointer from being dereferenced",
          "Restricts the pointer to NULL",
          "Encrypts pointer address"
        ],
        "correctIndex": 0,
        "explanation": "restrict promises no aliasing occurs through other pointers, enabling register optimization.",
        "explanationHindi": "कम्पाइलर को वचन देता है कि उस मेमोरी तक केवल इसी पॉइंटर से पहुँचा जाएगा, जिससे कोड तेज चलता है।"
      },
      {
        "id": "var-h20",
        "question": "What happens if a static variable is declared with the same name in two different functions in the same file?",
        "questionHindi": "यदि एक ही फाइल के दो अलग फंक्शन्स में एक ही नाम का static वेरिएबल हो, तो क्या होगा?",
        "options": [
          "They are completely independent; each function gets its own distinct static variable with local scope",
          "Compiler throws multiple definition error",
          "The values get shared between both functions",
          "The program crashes on launch"
        ],
        "correctIndex": 0,
        "explanation": "Scope is local to each function, even though both have static lifetimes in the data segment.",
        "explanationHindi": "वे दोनों पूरी तरह स्वतंत्र रहते हैं; प्रत्येक फंक्शन का अपना अलग स्टैटिक वेरिएबल होता है।"
      }
    ]
  },
  "input-output": {
    "easy": [
      {
        "id": "io-e1",
        "question": "Which standard C library function is used for formatted output to the console screen?",
        "questionHindi": "कंसोल स्क्रीन पर फॉर्मेटेड आउटपुट प्रदर्शित करने के लिए कौन-सा फंक्शन उपयोग होता है?",
        "options": [
          "scanf()",
          "printf()",
          "print()",
          "cout"
        ],
        "correctIndex": 1,
        "explanation": "printf() prints formatted text to stdout.",
        "explanationHindi": "printf() फंक्शन स्क्रीन पर आउटपुट दिखाने के लिए उपयोग किया जाता है।"
      },
      {
        "id": "io-e2",
        "question": "Which standard C library function is used for formatted input from the keyboard?",
        "questionHindi": "कीबोर्ड से फॉर्मेटेड इनपुट लेने के लिए कौन-सा C फंक्शन उपयोग किया जाता है?",
        "options": [
          "scanf()",
          "printf()",
          "cin",
          "read()"
        ],
        "correctIndex": 0,
        "explanation": "scanf() reads formatted data from stdin.",
        "explanationHindi": "scanf() फंक्शन कीबोर्ड से डेटा पढ़ने के लिए उपयोग किया जाता है।"
      },
      {
        "id": "io-e3",
        "question": "Why is the address-of operator '&' required in scanf(\"%d\", &num)?",
        "questionHindi": "scanf(\"%d\", &num) में '&' (एड्रेस ऑपरेटर) लगाना क्यों अनिवार्य है?",
        "options": [
          "To provide the memory address where scanf can directly store the user input value",
          "To convert the number to string",
          "To encrypt the input",
          "To calculate the percentage"
        ],
        "correctIndex": 0,
        "explanation": "scanf needs the variable's memory address so it can write the read value into RAM.",
        "explanationHindi": "क्योंकि scanf को वेरिएबल का मेमोरी पता चाहिए ताकि वह इनपुट किए मान को वहाँ स्टोर कर सके।"
      },
      {
        "id": "io-e4",
        "question": "Why is '&' NOT required when reading a string using scanf(\"%s\", str)?",
        "questionHindi": "स्ट्रिंग पढ़ते समय scanf(\"%s\", str) में '&' की आवश्यकता क्यों नहीं होती?",
        "options": [
          "The array name 'str' itself automatically decays to the memory address of its first element (&str[0])",
          "Strings do not use RAM memory",
          "The compiler guesses the address",
          "scanf hates strings"
        ],
        "correctIndex": 0,
        "explanation": "An array name decays to a pointer to its base address; thus it already is an address.",
        "explanationHindi": "क्योंकि ऐरे का नाम स्वयं अपने पहले तत्व के मेमोरी पते (&str[0]) को दर्शाता है।"
      },
      {
        "id": "io-e5",
        "question": "Which escape sequence moves the console cursor to the beginning of the NEXT line?",
        "questionHindi": "कंसोल कर्सर को अगली नई लाइन पर ले जाने के लिए कौन-सा एस्केप सीक्वेंस है?",
        "options": [
          "\\t",
          "\\n",
          "\\r",
          "\\b"
        ],
        "correctIndex": 1,
        "explanation": "\\n stands for newline (Enter key equivalent).",
        "explanationHindi": "\\n का अर्थ न्यूलाइन (नई पंक्ति) होता है।"
      },
      {
        "id": "io-e6",
        "question": "Which escape sequence inserts a horizontal TAB space in printf()?",
        "questionHindi": "printf() में क्षैतिज टैब (Tab space) देने के लिए कौन-सा एस्केप सीक्वेंस है?",
        "options": [
          "\\n",
          "\\t",
          "\\s",
          "\\b"
        ],
        "correctIndex": 1,
        "explanation": "\\t prints a horizontal tab spacing.",
        "explanationHindi": "\\t का उपयोग टैब स्पेस देने के लिए किया जाता है।"
      },
      {
        "id": "io-e7",
        "question": "How do you print a literal percent sign '%' using printf()?",
        "questionHindi": "printf() द्वारा स्क्रीन पर प्रतिशत का चिह्न '%' कैसे प्रिंट किया जाता है?",
        "options": [
          "\\%",
          "%%",
          "/%",
          "[%]"
        ],
        "correctIndex": 1,
        "explanation": "%% escapes the format specifier to print a literal % character.",
        "explanationHindi": "%% लिखने से स्क्रीन पर एक प्रतिशत (%) चिह्न छपता है।"
      },
      {
        "id": "io-e8",
        "question": "How do you print a literal backslash character '\\' using printf()?",
        "questionHindi": "printf() द्वारा स्क्रीन पर बैकस्लैश '\\' कैसे प्रिंट किया जाता है?",
        "options": [
          "\\\\",
          "\\b",
          "/\\",
          "\\s"
        ],
        "correctIndex": 0,
        "explanation": "\\\\ prints a single literal backslash.",
        "explanationHindi": "\\\\ लिखने से एक बैकस्लैश स्क्रीन पर प्रिंट होता है।"
      },
      {
        "id": "io-e9",
        "question": "Which function reads a SINGLE character from standard input (stdin)?",
        "questionHindi": "स्टैंडर्ड इनपुट से एक सिंगल कैरेक्टर पढ़ने वाला फंक्शन कौन-सा है?",
        "options": [
          "getchar()",
          "putchar()",
          "puts()",
          "getch_all()"
        ],
        "correctIndex": 0,
        "explanation": "getchar() reads the next single character from stdin.",
        "explanationHindi": "getchar() कीबोर्ड से एक अक्षर पढ़ने का कार्य करता है।"
      },
      {
        "id": "io-e10",
        "question": "Which function writes a SINGLE character directly to standard output (stdout)?",
        "questionHindi": "स्क्रीन पर एक सिंगल कैरेक्टर प्रिंट करने वाला फंक्शन कौन-सा है?",
        "options": [
          "putchar()",
          "getchar()",
          "putc_str()",
          "write_one()"
        ],
        "correctIndex": 0,
        "explanation": "putchar(ch) writes character ch to stdout.",
        "explanationHindi": "putchar() स्क्रीन पर एक सिंगल कैरेक्टर प्रिंट करता है।"
      },
      {
        "id": "io-e11",
        "question": "Which function prints a string to screen and automatically appends a newline '\\n'?",
        "questionHindi": "स्ट्रिंग प्रिंट करने के बाद स्वतः नई लाइन जोड़ने वाला फंक्शन कौन-सा है?",
        "options": [
          "puts()",
          "gets()",
          "printf()",
          "putchar()"
        ],
        "correctIndex": 0,
        "explanation": "puts(str) prints the string followed by a newline.",
        "explanationHindi": "puts() स्ट्रिंग प्रिंट करके अंत में अपने आप न्यूलाइन जोड़ देता है।"
      },
      {
        "id": "io-e12",
        "question": "Why has the 'gets()' function been completely removed from modern ISO C standards (C11)?",
        "questionHindi": "'gets()' फंक्शन को आधुनिक C मानकों से पूरी तरह क्यों हटा दिया गया है?",
        "options": [
          "It does not perform buffer bound checking, causing severe Buffer Overflow security vulnerabilities",
          "It only worked on Windows 95",
          "It was too slow",
          "It only accepted numbers"
        ],
        "correctIndex": 0,
        "explanation": "gets() lacks buffer size limits, allowing inputs to overwrite adjacent memory (buffer overflow).",
        "explanationHindi": "क्योंकि इसमें इनपुट सीमा जांच नहीं थी, जिससे बफर ओवरफ्लो और सुरक्षा खतरे पैदा होते थे।"
      },
      {
        "id": "io-e13",
        "question": "What is the recommended, safe replacement for gets() to read an entire line including spaces?",
        "questionHindi": "स्पेस सहित पूरी लाइन पढ़ने के लिए gets() का सुरक्षित विकल्प कौन-सा है?",
        "options": [
          "fgets(str, sizeof(str), stdin)",
          "scanf(\"%s\", str)",
          "getchar_all()",
          "read_line_unsafe()"
        ],
        "correctIndex": 0,
        "explanation": "fgets() specifies the buffer size limit, preventing buffer overflow.",
        "explanationHindi": "fgets(str, sizeof(str), stdin) बफर साइज की सीमा तय करके सुरक्षित इनपुट लेता है।"
      },
      {
        "id": "io-e14",
        "question": "How do you read two integers simultaneously in a single scanf() statement?",
        "questionHindi": "एक ही scanf() में दो पूर्णांक एक साथ कैसे पढ़े जाते हैं?",
        "options": [
          "scanf(\"%d %d\", &a, &b);",
          "scanf(\"%d\", &a, &b);",
          "scanf(\"%d, %d\", a, b);",
          "scanf(\"%d and %d\", &a &b);"
        ],
        "correctIndex": 0,
        "explanation": "scanf(\"%d %d\", &a, &b) matches format specifiers with corresponding addresses.",
        "explanationHindi": "scanf(\"%d %d\", &a, &b); दो विनिर्देशक और दोनों के पते लिखकर।"
      },
      {
        "id": "io-e15",
        "question": "What does printf(\"%.2f\", 45.6789); print on the screen?",
        "questionHindi": "printf(\"%.2f\", 45.6789); स्क्रीन पर क्या प्रिंट करेगा?",
        "options": [
          "45.67",
          "45.68",
          "45.6789",
          "45"
        ],
        "correctIndex": 1,
        "explanation": "%.2f rounds to 2 decimal places: 45.68.",
        "explanationHindi": "%.2f दो दशमलव अंकों तक राउंड करके 45.68 प्रिंट करेगा।"
      },
      {
        "id": "io-e16",
        "question": "Which format specifier is used in scanf() to read a double variable?",
        "questionHindi": "scanf() में 'double' वेरिएबल को पढ़ने के लिए कौन-सा फॉर्मेट विनिर्देशक आवश्यक है?",
        "options": [
          "%f",
          "%lf",
          "%d",
          "%s"
        ],
        "correctIndex": 1,
        "explanation": "scanf strictly requires %lf for double; %f is for float.",
        "explanationHindi": "scanf में double पढ़ने के लिए अनिवार्य रूप से %lf का उपयोग होता है।"
      },
      {
        "id": "io-e17",
        "question": "What happens if a user enters letters when scanf(\"%d\", &num) is expecting a number?",
        "questionHindi": "यदि scanf(\"%d\", &num) संख्या की प्रतीक्षा कर रहा हो और यूजर अक्षर दर्ज कर दे, तो क्या होगा?",
        "options": [
          "scanf fails, returns 0, and leaves the unread characters in the input buffer",
          "The program automatically crashes",
          "The letters are converted to their ASCII sum",
          "num becomes negative"
        ],
        "correctIndex": 0,
        "explanation": "Input matching fails, scanf returns 0 conversions, and bad input remains in the stream.",
        "explanationHindi": "scanf विफल होकर 0 लौटाता है और इनपुट बफर में वे अक्षर वैसे ही फंसे रह जाते हैं।"
      },
      {
        "id": "io-e18",
        "question": "Which format specifier prints an integer in Octal (base-8) format?",
        "questionHindi": "किसी पूर्णांक को ऑक्टल (बेस-8) प्रारूप में प्रिंट करने के लिए कौन-सा विनिर्देशक है?",
        "options": [
          "%d",
          "%o",
          "%x",
          "%u"
        ],
        "correctIndex": 1,
        "explanation": "%o prints integer in octal representation.",
        "explanationHindi": "%o का उपयोग ऑक्टल प्रारूप के लिए किया जाता है।"
      },
      {
        "id": "io-e19",
        "question": "Which format specifier prints an integer in Hexadecimal (base-16) lowercase format?",
        "questionHindi": "पूर्णांक को हेक्साडेसिमल (बेस-16) छोटे अक्षरों में प्रिंट करने के लिए कौन-सा विनिर्देशक है?",
        "options": [
          "%h",
          "%x",
          "%p",
          "%o"
        ],
        "correctIndex": 1,
        "explanation": "%x prints in hexadecimal (a-f); %X prints in uppercase (A-F).",
        "explanationHindi": "%x का उपयोग हेक्साडेसिमल छोटे अक्षरों के लिए किया जाता है।"
      },
      {
        "id": "io-e20",
        "question": "What is the standard stream identifier for error messages in C?",
        "questionHindi": "C भाषा में त्रुटि संदेशों (Error messages) के लिए मानक स्ट्रीम कौन-सी है?",
        "options": [
          "stdin",
          "stdout",
          "stderr",
          "stdlog"
        ],
        "correctIndex": 2,
        "explanation": "stderr is standard error stream (unbuffered by default).",
        "explanationHindi": "stderr मानक एरर स्ट्रीम है जो बिना बफरिंग के तुरंत एरर दिखाती है।"
      }
    ],
    "hard": [
      {
        "id": "io-h1",
        "question": "What is the return value of the printf() function in C?",
        "questionHindi": "C भाषा में printf() फंक्शन का रिटर्न मान (Return Value) क्या होता है?",
        "options": [
          "Always 0",
          "The total count of characters successfully printed to output",
          "The value of the last printed variable",
          "1 on success, 0 on failure"
        ],
        "correctIndex": 1,
        "explanation": "printf returns the total number of characters successfully written to stdout, or negative on error.",
        "explanationHindi": "printf स्क्रीन पर सफलतापूर्वक प्रिंट किए गए कुल अक्षरों की संख्या लौटाता है।"
      },
      {
        "id": "io-h2",
        "question": "What is the return value of the scanf() function in C?",
        "questionHindi": "C भाषा में scanf() फंक्शन क्या मान लौटाता है?",
        "options": [
          "The sum of entered numbers",
          "The number of input items successfully matched and assigned, or EOF on input failure",
          "Always 1",
          "The memory address of the first variable"
        ],
        "correctIndex": 1,
        "explanation": "scanf returns the count of successfully matched and assigned format arguments.",
        "explanationHindi": "scanf सफलतापूर्वक पढ़े और असाइन किए गए इनपुट आइटम्स की संख्या लौटाता है।"
      },
      {
        "id": "io-h3",
        "question": "What does printf(\"%-10d\", 42); do with the output formatting?",
        "questionHindi": "printf(\"%-10d\", 42); आउटपुट फॉर्मेटिंग में क्या करता है?",
        "options": [
          "Prints 42 left-justified within a 10-character wide field, padded with trailing spaces",
          "Subtracts 10 from 42",
          "Prints -42 ten times",
          "Prints 42 right-justified with 10 leading zeroes"
        ],
        "correctIndex": 0,
        "explanation": "The minus flag '-' indicates left-alignment within the minimum field width of 10 characters.",
        "explanationHindi": "10 अक्षरों की चौड़ाई में 42 को बाईं ओर (Left-aligned) रखेगा और दाईं ओर खाली जगह छोड़ेगा।"
      },
      {
        "id": "io-h4",
        "question": "What does printf(\"%06d\", 123); output?",
        "questionHindi": "printf(\"%06d\", 123); का आउटपुट क्या होगा?",
        "options": [
          "000123",
          "   123",
          "123000",
          "0123"
        ],
        "correctIndex": 0,
        "explanation": "The '0' flag pads the 6-character field with leading zeroes: 000123.",
        "explanationHindi": "यह 6 अंकों की कुल चौड़ाई बनाने के लिए आगे शून्य जोड़ेगा: '000123'।"
      },
      {
        "id": "io-h5",
        "question": "Why does a subsequent scanf(\"%c\", &ch) often get skipped after reading an integer with scanf(\"%d\", &x)?",
        "questionHindi": "scanf(\"%d\", &x) के बाद तुरंत scanf(\"%c\", &ch) लिखने पर कैरेक्टर इनपुट अक्सर क्यों छूट जाता है?",
        "options": [
          "The newline character '\\n' generated when pressing Enter is left in the input buffer and immediately consumed by %c",
          "The keyboard turns off",
          "%c is not compatible with %d",
          "C compilers only permit one scanf per program"
        ],
        "correctIndex": 0,
        "explanation": "%d stops at newline '\\n'; the subsequent %c immediately reads that leftover '\\n' as valid character input.",
        "explanationHindi": "क्योंकि Enter दबाने पर छूटा हुआ '\\n' बफर में रह जाता है जिसे %c तुरंत पढ़ लेता है।"
      },
      {
        "id": "io-h6",
        "question": "How do you fix the leftover newline buffer issue when reading a char in scanf?",
        "questionHindi": "scanf में कैरेक्टर पढ़ते समय बचे हुए न्यूलाइन बफर को ठीक करने का सबसे सरल तरीका क्या है?",
        "options": [
          "Put a leading space in the format string: scanf(\" %c\", &ch);",
          "Restart the operating system",
          "Use printf() instead",
          "Remove stdio.h"
        ],
        "correctIndex": 0,
        "explanation": "A leading space in \" %c\" tells scanf to skip all leading whitespace characters including '\\n'.",
        "explanationHindi": "फॉर्मेट स्ट्रिंग में आगे स्पेस लगाकर: scanf(\" %c\", &ch); जो सभी खाली जगहों और न्यूलाइन को छोड़ देता है।"
      },
      {
        "id": "io-h7",
        "question": "What is the scanset syntax in scanf to read a full string containing spaces until the Enter key is pressed?",
        "questionHindi": "Enter दबाने तक स्पेस सहित पूरी स्ट्रिंग पढ़ने के लिए scanf का स्कैनसेट सिंटेक्स क्या है?",
        "options": [
          "scanf(\"%[^\n]s\", str);",
          "scanf(\"%s*\", str);",
          "scanf(\"%all\", str);",
          "scanf(\"%text\", str);"
        ],
        "correctIndex": 0,
        "explanation": "%[^\n] reads any characters until a newline character '\\n' is encountered.",
        "explanationHindi": "scanf(\"%[^\n]s\", str); न्यूलाइन आने तक के सभी अक्षरों व स्पेस को पढ़ता है।"
      },
      {
        "id": "io-h8",
        "question": "What does the asterisk '*' assignment-suppression flag do in scanf (e.g. scanf(\"%*d %d\", &val))?",
        "questionHindi": "scanf(\"%*d %d\", &val) में तारा '*' चिह्न क्या कार्य करता है?",
        "options": [
          "It reads the integer matching %*d from the input and discards/skips it without storing it in any variable",
          "It multiplies the input by 2",
          "It creates a pointer",
          "It causes an error"
        ],
        "correctIndex": 0,
        "explanation": "Asterisk suppresses assignment, reading and discarding the matching input item.",
        "explanationHindi": "यह पहले इनपुट को पढ़ता है लेकिन उसे किसी चर में स्टोर किए बिना छोड़ (Discard) देता है।"
      },
      {
        "id": "io-h9",
        "question": "Why is using fflush(stdin) to clear keyboard input buffers non-portable and bad practice?",
        "questionHindi": "कीबोर्ड इनपुट बफर खाली करने के लिए fflush(stdin) का उपयोग करना खराब अभ्यास क्यों माना जाता है?",
        "options": [
          "According to the ISO C standard, fflush() behavior on input streams is strictly Undefined Behavior (it only works reliably on MSVC)",
          "It deletes hard drive files",
          "It disables keyboard input",
          "It slows execution by 100x"
        ],
        "correctIndex": 0,
        "explanation": "C standard specifies fflush is only defined for output streams; calling it on stdin is undefined behavior.",
        "explanationHindi": "ISO C मानक के अनुसार इनपुट स्ट्रीम पर fflush का व्यवहार अपरिभाषित (UB) है; Linux/GCC में यह काम नहीं करता।"
      },
      {
        "id": "io-h10",
        "question": "What is the portable, standard C method to clear all leftover characters in the input buffer?",
        "questionHindi": "इनपुट बफर के बचे हुए कैरेक्टर्स साफ करने का मानक और सुरक्षित तरीका क्या है?",
        "options": [
          "int c; while ((c = getchar()) != '\\n' && c != EOF);",
          "clear_buffer();",
          "flush_all();",
          "delete_stdin();"
        ],
        "correctIndex": 0,
        "explanation": "A loop consuming characters until newline or EOF empties the input stream portably.",
        "explanationHindi": "एक लूप चलाकर न्यूलाइन या EOF आने तक एक-एक कैरेक्टर को निकालते जाना।"
      },
      {
        "id": "io-h11",
        "question": "What is the difference between %i and %d format specifiers in scanf()?",
        "questionHindi": "scanf() में %i और %d विनिर्देशकों में क्या सूक्ष्म अंतर होता है?",
        "options": [
          "%d assumes decimal base-10 only; %i auto-detects octal (with 0 prefix) and hex (with 0x prefix)",
          "%i is for float",
          "%d is for double",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "%i auto-detects base: 012 is read as octal 10, 0x12 as hex 18. %d always reads base 10.",
        "explanationHindi": "%d केवल दशमलव (Base 10) पढ़ता है; %i उपसर्ग देखकर ऑक्टल (0) और हेक्स (0x) को स्वतः पहचान लेता है।"
      },
      {
        "id": "io-h12",
        "question": "What does the function fflush(stdout) do?",
        "questionHindi": "fflush(stdout) फंक्शन क्या कार्य करता है?",
        "options": [
          "Forces immediate flushing of the stdout output buffer to the screen, even without a trailing newline",
          "Clears the screen like clrscr()",
          "Deletes the last printed line",
          "Terminates stdout"
        ],
        "correctIndex": 0,
        "explanation": "fflush forces buffered text out to the display device immediately.",
        "explanationHindi": "यह बफर में रुके हुए आउटपुट को तुरंत स्क्रीन पर भेजने (दिखाने) के लिए मजबूर करता है।"
      },
      {
        "id": "io-h13",
        "question": "What does the snprintf() function do that makes it safer than sprintf()?",
        "questionHindi": "sprintf() की तुलना में snprintf() किस कारण से अधिक सुरक्षित होता है?",
        "options": [
          "It accepts a maximum buffer size limit parameter 'n' to strictly prevent buffer overflow memory corruption",
          "It prints faster",
          "It encrypts strings",
          "It automatically adds comments"
        ],
        "correctIndex": 0,
        "explanation": "snprintf(buf, size, ...) guarantees never writing more than 'size' bytes, preventing overflow.",
        "explanationHindi": "यह अधिकतम बफर साइज 'n' की सीमा स्वीकार करता है जिससे बफर ओवरफ्लो की संभावना समाप्त हो जाती है।"
      },
      {
        "id": "io-h14",
        "question": "What is a 'Format String Vulnerability' in C?",
        "questionHindi": "C भाषा में 'फॉर्मेट स्ट्रिंग वल्नेरेबिलिटी' क्या सुरक्षा खामी होती है?",
        "options": [
          "Passing unsanitized user input directly as the first format argument of printf(user_str) instead of printf(\"%s\", user_str)",
          "Forgetting to include stdio.h",
          "Using %d for float",
          "Using too many printf calls"
        ],
        "correctIndex": 0,
        "explanation": "printf(user_str) allows malicious inputs containing %x and %n to view or overwrite stack memory.",
        "explanationHindi": "यूजर इनपुट को सीधे printf(input) में पास करना, जिससे हैकर्स स्टैक मेमोरी देख या बदल सकते हैं।"
      },
      {
        "id": "io-h15",
        "question": "What does the rare '%n' format specifier in printf() do?",
        "questionHindi": "printf() में दुर्लभ '%n' फॉर्मेट विनिर्देशक क्या करता है?",
        "options": [
          "Stores the count of characters printed so far into the integer variable pointed to by its pointer argument",
          "Prints a newline",
          "Prints NULL",
          "Generates random numbers"
        ],
        "correctIndex": 0,
        "explanation": "%n writes the number of characters printed up to that point into an int* pointer parameter.",
        "explanationHindi": "उस बिंदु तक स्क्रीन पर प्रिंट हुए कुल अक्षरों की संख्या को दिए गए पॉइंटर वेरिएबल में स्टोर करता है।"
      },
      {
        "id": "io-h16",
        "question": "What does the 'sscanf()' function do?",
        "questionHindi": "'sscanf()' फंक्शन क्या कार्य करता है?",
        "options": [
          "Reads formatted data from a string in memory rather than from keyboard stdin",
          "Scans the hard drive for viruses",
          "Scans screen pixels",
          "Super-fast keyboard scanning"
        ],
        "correctIndex": 0,
        "explanation": "sscanf reads and parses formatted variables from an existing character string.",
        "explanationHindi": "कीबोर्ड के बजाय मेमोरी में पहले से मौजूद किसी स्ट्रिंग से फॉर्मेटेड डेटा को पढ़ता है।"
      },
      {
        "id": "io-h17",
        "question": "What is the output of: printf(\"%+d\", 55);?",
        "questionHindi": "printf(\"%+d\", 55); का आउटपुट क्या होगा?",
        "options": [
          "+55",
          "55",
          "-55",
          "Error"
        ],
        "correctIndex": 0,
        "explanation": "The '+' flag forces printing of a plus sign for positive numbers.",
        "explanationHindi": "'+' फ्लैग धनात्मक संख्या होने पर भी अनिवार्य रूप से '+' चिह्न दिखाता है: '+55'।"
      },
      {
        "id": "io-h18",
        "question": "What is the difference between Buffered I/O and Unbuffered I/O?",
        "questionHindi": "बफर्ड I/O और अनबफर्ड I/O में क्या अंतर है?",
        "options": [
          "Buffered collects data in an intermediate RAM buffer before performing expensive system calls; unbuffered writes immediately",
          "Buffered uses no memory",
          "Unbuffered is for audio only",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Buffering reduces system call overhead by batching input/output operations in memory blocks.",
        "explanationHindi": "बफर्ड में डेटा पहले रैम में इकट्ठा होकर थोक में जाता है; अनबफर्ड में तुरंत एक-एक बाइट भेजी जाती है।"
      },
      {
        "id": "io-h19",
        "question": "What does the escape sequence '\\r' (Carriage Return) do to the console cursor?",
        "questionHindi": "कंसोल कर्सर पर '\\r' (कैरिज रिटर्न) का क्या प्रभाव पड़ता है?",
        "options": [
          "Moves the cursor back to the beginning of the CURRENT line without advancing to a new line",
          "Deletes the entire line",
          "Reverses the text characters",
          "Beeps the motherboard speaker"
        ],
        "correctIndex": 0,
        "explanation": "\\r returns the cursor to column 0 of the current line, allowing overwriting printed text.",
        "explanationHindi": "यह कर्सर को उसी वर्तमान लाइन की शुरुआत में वापस ले आता है, जिससे पुरानी लिखावट पर ओवरराइट हो सकता है।"
      },
      {
        "id": "io-h20",
        "question": "What does the escape sequence '\\a' do?",
        "questionHindi": "'\\a' एस्केप सीक्वेंस क्या करता है?",
        "options": [
          "Produces an audible Alert / Bell sound through the computer terminal speaker",
          "Appends text",
          "Clears memory",
          "Aligns text to center"
        ],
        "correctIndex": 0,
        "explanation": "\\a produces an alert (beep/bell) sound on supporting terminals.",
        "explanationHindi": "यह टर्मिनल स्पीकर से एक बीप (अलर्ट बेल) की आवाज उत्पन्न करता है।"
      }
    ]
  },
  "operator": {
    "easy": [
      {
        "id": "op-e1",
        "question": "What is an Operator in C?",
        "questionHindi": "C भाषा में ऑपरेटर (Operator) क्या होता है?",
        "options": [
          "A special symbol that tells the compiler to perform a specific mathematical, logical, or relational manipulation on operands",
          "A human computer engineer",
          "A hardware component",
          "A source file extension"
        ],
        "correctIndex": 0,
        "explanation": "Operators are symbols (+, -, *, &&, etc.) that operate on data values (operands).",
        "explanationHindi": "ऑपरेटर एक विशेष प्रतीक (चिह्न) है जो ऑपरेंड्स पर गणितीय या तार्किक क्रियाएं करता है।"
      },
      {
        "id": "op-e2",
        "question": "Which of the following is an Arithmetic Operator in C?",
        "questionHindi": "इनमें से कौन-सा C भाषा में अंकगणितीय (Arithmetic) ऑपरेटर है?",
        "options": [
          "&&",
          "==",
          "%",
          "<="
        ],
        "correctIndex": 2,
        "explanation": "% (modulus) is an arithmetic operator along with +, -, *, and /.",
        "explanationHindi": "% (मॉड्यूलस) अंकगणितीय ऑपरेटर है जो शेषफल निकालता है।"
      },
      {
        "id": "op-e3",
        "question": "What is the result of the integer division: 17 / 5 in C?",
        "questionHindi": "C में पूर्णांक भाग 17 / 5 का परिणाम क्या होगा?",
        "options": [
          "3.4",
          "3",
          "2",
          "3.0"
        ],
        "correctIndex": 1,
        "explanation": "Both operands are integers, so integer division produces 3 (fraction discarded).",
        "explanationHindi": "पूर्णांक भाग में दशमलव हट जाता है और परिणाम केवल 3 आता है।"
      },
      {
        "id": "op-e4",
        "question": "What is the result of the modulus expression: 17 % 5 in C?",
        "questionHindi": "C में 17 % 5 का परिणाम क्या होगा?",
        "options": [
          "3",
          "2",
          "3.4",
          "0"
        ],
        "correctIndex": 1,
        "explanation": "17 divided by 5 leaves a remainder of 2.",
        "explanationHindi": "17 को 5 से भाग देने पर शेषफल 2 बचता है।"
      },
      {
        "id": "op-e5",
        "question": "What is the crucial difference between '=' and '==' in C?",
        "questionHindi": "C में '=' और '==' में क्या महत्वपूर्ण अंतर है?",
        "options": [
          "'=' is the assignment operator (assigns value); '==' is the relational equality operator (tests equality)",
          "Both are completely identical",
          "'==' is for strings only",
          "'=' is logical AND"
        ],
        "correctIndex": 0,
        "explanation": "= assigns values; == tests if two expressions are equal.",
        "explanationHindi": "'=' मान डालने (Assignment) के लिए है; '==' समानता की तुलना (Equality) जांचने के लिए है।"
      },
      {
        "id": "op-e6",
        "question": "Which logical operator represents logical AND in C?",
        "questionHindi": "C भाषा में तार्किक AND (Logical AND) के लिए कौन-सा प्रतीक है?",
        "options": [
          "&",
          "&&",
          "AND",
          "."
        ],
        "correctIndex": 1,
        "explanation": "&& represents logical AND; single & is bitwise AND.",
        "explanationHindi": "&& तार्किक AND ऑपरेटर है; सिंगल & बिटवाइज़ AND होता है।"
      },
      {
        "id": "op-e7",
        "question": "When does a Logical AND (&&) expression evaluate to TRUE (1)?",
        "questionHindi": "तार्किक AND (&&) एक्सप्रेशन कब सत्य (1) परिणाम देता है?",
        "options": [
          "Only when BOTH operand conditions are true (non-zero)",
          "When at least one operand is true",
          "When both operands are false",
          "When operands are equal to 0"
        ],
        "correctIndex": 0,
        "explanation": "&& requires both conditions to be true simultaneously.",
        "explanationHindi": "केवल तभी जब दोनों शर्तें एक साथ सत्य (True) हों।"
      },
      {
        "id": "op-e8",
        "question": "Which logical operator represents logical OR in C?",
        "questionHindi": "C भाषा में तार्किक OR (Logical OR) के लिए कौन-सा प्रतीक है?",
        "options": [
          "||",
          "|",
          "OR",
          "!"
        ],
        "correctIndex": 0,
        "explanation": "|| represents logical OR.",
        "explanationHindi": "|| तार्किक OR ऑपरेटर का प्रतीक है।"
      },
      {
        "id": "op-e9",
        "question": "When does a Logical OR (||) expression evaluate to TRUE (1)?",
        "questionHindi": "तार्किक OR (||) एक्सप्रेशन कब सत्य (1) परिणाम देता है?",
        "options": [
          "If AT LEAST ONE of the conditions is true (non-zero)",
          "Only when both are true",
          "Only when both are false",
          "Never"
        ],
        "correctIndex": 0,
        "explanation": "|| returns true if either or both operands are true.",
        "explanationHindi": "जब दोनों में से कम से कम कोई भी एक शर्त सत्य हो।"
      },
      {
        "id": "op-e10",
        "question": "Which operator inverts the truth value of a condition (Logical NOT)?",
        "questionHindi": "सत्य को असत्य और असत्य को सत्य में बदलने वाला ऑपरेटर (Logical NOT) कौन-सा है?",
        "options": [
          "~",
          "!",
          "^",
          "-"
        ],
        "correctIndex": 1,
        "explanation": "! inverts truth value (!1 is 0, !0 is 1).",
        "explanationHindi": "! (Logical NOT) शर्त के मान को उलट देता है।"
      },
      {
        "id": "op-e11",
        "question": "What is the difference between Pre-increment (++x) and Post-increment (x++)?",
        "questionHindi": "प्री-इंक्रीमेंट (++x) और पोस्ट-इंक्रीमेंट (x++) में क्या अंतर है?",
        "options": [
          "++x increments the value FIRST before using it; x++ uses the current value first, then increments it afterwards",
          "++x increases by 2; x++ increases by 1",
          "++x is for float; x++ is for int",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Prefix increments before evaluation; Postfix evaluates first, then increments.",
        "explanationHindi": "++x पहले मान बढ़ाता है फिर उपयोग करता है; x++ पहले पुराना मान देता है फिर बढ़ाता है।"
      },
      {
        "id": "op-e12",
        "question": "If int x = 5; int y = ++x; what are the values of x and y?",
        "questionHindi": "यदि int x = 5; int y = ++x; हो, तो x और y के मान क्या होंगे?",
        "options": [
          "x=6, y=6",
          "x=6, y=5",
          "x=5, y=6",
          "x=5, y=5"
        ],
        "correctIndex": 0,
        "explanation": "++x increments x to 6 first, then assigns 6 to y.",
        "explanationHindi": "++x से पहले x बढ़कर 6 होगा, फिर y को 6 मिलेगा: दोनों 6 होंगे।"
      },
      {
        "id": "op-e13",
        "question": "If int x = 5; int y = x++; what are the values of x and y?",
        "questionHindi": "यदि int x = 5; int y = x++; हो, तो x और y के मान क्या होंगे?",
        "options": [
          "x=6, y=6",
          "x=6, y=5",
          "x=5, y=6",
          "x=5, y=5"
        ],
        "correctIndex": 1,
        "explanation": "x++ assigns original 5 to y first, then x becomes 6.",
        "explanationHindi": "x++ पहले y को पुराना मान 5 देगा, फिर x बढ़कर 6 होगा: x=6, y=5।"
      },
      {
        "id": "op-e14",
        "question": "Which of the following is the Conditional (Ternary) operator in C?",
        "questionHindi": "C भाषा में कंडीशनल (टर्नरी) ऑपरेटर कौन-सा है?",
        "options": [
          "? :",
          "if-else",
          "&& ||",
          "::"
        ],
        "correctIndex": 0,
        "explanation": "? : is the only ternary operator taking 3 operands: (condition ? expr1 : expr2).",
        "explanationHindi": "? : एकमात्र टर्नरी ऑपरेटर है जो 3 ऑपरेंड लेता है।"
      },
      {
        "id": "op-e15",
        "question": "What is the value of: (10 > 5) ? 100 : 200 in C?",
        "questionHindi": "C में (10 > 5) ? 100 : 200 का मान क्या होगा?",
        "options": [
          "100",
          "200",
          "1",
          "0"
        ],
        "correctIndex": 0,
        "explanation": "10 > 5 is true, so the first expression (100) is evaluated and returned.",
        "explanationHindi": "शर्त 10 > 5 सत्य है, इसलिए पहला मान 100 प्राप्त होगा।"
      },
      {
        "id": "op-e16",
        "question": "What does the compound assignment operator 'x += 5' do?",
        "questionHindi": "'x += 5' कंपाउंड असाइनमेंट ऑपरेटर क्या कार्य करता है?",
        "options": [
          "x = x + 5",
          "x = 5",
          "x = x * 5",
          "x = 5 + 5"
        ],
        "correctIndex": 0,
        "explanation": "x += 5 is shorthand for x = x + 5.",
        "explanationHindi": "यह x = x + 5 का संक्षिप्त रूप है (x में 5 जोड़कर वापस x में डालना)।"
      },
      {
        "id": "op-e17",
        "question": "What does the Bitwise AND operator '&' do on binary bits?",
        "questionHindi": "बिटवाइज़ AND ऑपरेटर '&' बाइनरी बिट्स पर क्या कार्य करता है?",
        "options": [
          "Sets the result bit to 1 only if BOTH corresponding bits are 1",
          "Sets bit to 1 if either bit is 1",
          "Inverts all bits",
          "Shifts bits to left"
        ],
        "correctIndex": 0,
        "explanation": "Bitwise AND produces 1 only when both compared bits are 1.",
        "explanationHindi": "परिणामी बिट तभी 1 बनती है जब दोनों तुलना की जाने वाली बिट्स 1 हों।"
      },
      {
        "id": "op-e18",
        "question": "What does the Bitwise OR operator '|' do on binary bits?",
        "questionHindi": "बिटवाइज़ OR ऑपरेटर '|' बाइनरी बिट्स पर क्या कार्य करता है?",
        "options": [
          "Sets the result bit to 1 if AT LEAST ONE of the bits is 1",
          "Sets bit to 1 only if both are 0",
          "Deletes all bits",
          "Swaps bits"
        ],
        "correctIndex": 0,
        "explanation": "Bitwise OR produces 1 if either or both bits are 1.",
        "explanationHindi": "यदि दोनों में से कोई भी एक बिट 1 हो तो परिणाम 1 होता है।"
      },
      {
        "id": "op-e19",
        "question": "What is the result of 5 == 5 in C?",
        "questionHindi": "C भाषा में 5 == 5 का मान क्या होगा?",
        "options": [
          "true (string)",
          "1 (integer true)",
          "5",
          "0"
        ],
        "correctIndex": 1,
        "explanation": "Relational operators produce integer 1 for true and 0 for false in C.",
        "explanationHindi": "C में तुलनात्मक ऑपरेटर सत्य होने पर पूर्णांक 1 लौटाते हैं।"
      },
      {
        "id": "op-e20",
        "question": "What is the result of 5 != 5 in C?",
        "questionHindi": "C भाषा में 5 != 5 का मान क्या होगा?",
        "options": [
          "1",
          "0 (integer false)",
          "false (string)",
          "-1"
        ],
        "correctIndex": 1,
        "explanation": "5 != 5 is false, yielding integer 0.",
        "explanationHindi": "5 != 5 असत्य है, इसलिए पूर्णांक 0 प्राप्त होगा।"
      }
    ],
    "hard": [
      {
        "id": "op-h1",
        "question": "What is 'Short-Circuit Evaluation' in C logical expressions?",
        "questionHindi": "C भाषा में तार्किक एक्सप्रेशन्स में 'शॉर्ट-सर्किट मूल्यांकन' क्या होता है?",
        "options": [
          "In 'A && B', if A is false, B is NOT evaluated at all; in 'A || B', if A is true, B is NOT evaluated at all",
          "Hardware short-circuit in motherboard",
          "Operators skipping division by zero automatically",
          "Expressions evaluating right-to-left"
        ],
        "correctIndex": 0,
        "explanation": "C skips evaluating the second operand if the first operand already determines the truth value.",
        "explanationHindi": "यदि पहले भाग से ही परिणाम तय हो जाए (जैसे && में पहला 0 हो), तो दूसरा भाग कम्पाइलर चलाता ही नहीं।"
      },
      {
        "id": "op-h2",
        "question": "What is the output of the following code snippet?\nint a = 0, b = 5;\nif (a && ++b) {}\nprintf(\"%d\", b);",
        "questionHindi": "इस कोड का आउटपुट क्या होगा?\nint a = 0, b = 5; if (a && ++b) {} printf(\"%d\", b);",
        "options": [
          "5 (क्योंकि a=0 होने से ++b शॉर्ट-सर्किट होकर चला ही नहीं)",
          "6",
          "0",
          "1"
        ],
        "correctIndex": 0,
        "explanation": "Since 'a' is 0 (false), the logical && short-circuits; ++b is NEVER executed, leaving b as 5.",
        "explanationHindi": "क्योंकि a शून्य है, इसलिए && के कारण ++b कभी निष्पादित ही नहीं हुआ; b का मान 5 ही रहा।"
      },
      {
        "id": "op-h3",
        "question": "How does the Bitwise XOR operator '^' allow swapping two variables without any temporary variable?",
        "questionHindi": "बिटवाइज़ XOR (^) ऑपरेटर बिना तीसरे वेरिएबल के दो संख्याओं की अदला-बदली कैसे करता है?",
        "options": [
          "a ^= b; b ^= a; a ^= b; (because x ^ x = 0 and x ^ 0 = x)",
          "a = a ^ b + 2;",
          "a = ~b;",
          "a ^= a;"
        ],
        "correctIndex": 0,
        "explanation": "XORing thrice swaps values using properties A ^ A = 0 and A ^ 0 = A.",
        "explanationHindi": "a ^= b; b ^= a; a ^= b; क्योंकि XOR के गुणों से मान आपस में बदल जाते हैं।"
      },
      {
        "id": "op-h4",
        "question": "What does shifting an integer to the left by 1 bit (x << 1) mathematically accomplish?",
        "questionHindi": "किसी पूर्णांक को 1 बिट बाईं ओर खिसकाने (x << 1) से गणितीय रूप से क्या होता है?",
        "options": [
          "Multiplies the integer by 2 (x * 2)",
          "Divides the integer by 2",
          "Adds 1 to x",
          "Squares x"
        ],
        "correctIndex": 0,
        "explanation": "Left shift by n bits multiplies the number by 2^n.",
        "explanationHindi": "1 बिट लेफ्ट शिफ्ट करने से संख्या 2 से गुणा हो जाती है (x * 2)।"
      },
      {
        "id": "op-h5",
        "question": "What does shifting a positive integer to the right by 1 bit (x >> 1) mathematically accomplish?",
        "questionHindi": "किसी धनात्मक पूर्णांक को 1 बिट दाईं ओर खिसकाने (x >> 1) से गणितीय रूप से क्या होता है?",
        "options": [
          "Multiplies by 2",
          "Divides the integer by 2 (x / 2)",
          "Subtracts 1",
          "Finds square root"
        ],
        "correctIndex": 1,
        "explanation": "Right shift by n bits divides positive integers by 2^n.",
        "explanationHindi": "1 बिट राइट शिफ्ट करने से धनात्मक संख्या 2 से विभाजित हो जाती है (x / 2)।"
      },
      {
        "id": "op-h6",
        "question": "What is the value of bitwise NOT (~x) on a signed 32-bit two's complement integer x?",
        "questionHindi": "C में साइन्ड पूर्णांक x पर बिटवाइज़ NOT (~x) का गणितीय मान क्या होता है?",
        "options": [
          "-(x + 1)",
          "-x",
          "x - 1",
          "1 / x"
        ],
        "correctIndex": 0,
        "explanation": "In two's complement, ~x equals -(x + 1). For example, ~5 is -6, and ~0 is -1.",
        "explanationHindi": "टूज़ कॉम्प्लीमेंट में ~x का मान -(x + 1) होता है (जैसे ~5 का मान -6 होगा)।"
      },
      {
        "id": "op-h7",
        "question": "Why is the expression: 'if (flags & 1 == 0)' a dangerous logic bug in C?",
        "questionHindi": "C में 'if (flags & 1 == 0)' लिखना एक बहुत बड़ा लॉजिक बग क्यों बन जाता है?",
        "options": [
          "Relational '==' has higher precedence than bitwise '&', so it evaluates as 'flags & (1 == 0)', which is 'flags & 0'",
          "flags cannot be bitwise ANDed",
          "== only works on floats",
          "Compiler error is thrown"
        ],
        "correctIndex": 0,
        "explanation": "== binds tighter than &; code must be written with parentheses: if ((flags & 1) == 0).",
        "explanationHindi": "क्योंकि '==' की प्राथमिकता '&' से अधिक है, जिससे यह 'flags & (1 == 0)' बन जाता है।"
      },
      {
        "id": "op-h8",
        "question": "What is the behavior of: int i = 5; i = i++ in C according to the ISO C standard?",
        "questionHindi": "ISO C मानक के अनुसार 'int i = 5; i = i++;' का व्यवहार क्या होता है?",
        "options": [
          "Undefined Behavior (unsequenced modification of the same variable between sequence points)",
          "i is guaranteed to be 6",
          "i is guaranteed to be 5",
          "Compilation error"
        ],
        "correctIndex": 0,
        "explanation": "Modifying a scalar variable twice without an intervening sequence point is Undefined Behavior.",
        "explanationHindi": "यह अपरिभाषित व्यवहार (Undefined Behavior) है क्योंकि एक ही चर को बिना अनुक्रम के दो बार बदला गया।"
      },
      {
        "id": "op-h9",
        "question": "What does the Comma Operator ',' do in an expression like: x = (a = 2, b = 4, a + b);?",
        "questionHindi": "x = (a = 2, b = 4, a + b); में कॉमा ऑपरेटर ',' क्या परिणाम देता है?",
        "options": [
          "Evaluates each sub-expression left-to-right and returns the value of the rightmost sub-expression (a+b = 6)",
          "Causes compilation error",
          "Returns 2",
          "Returns 4"
        ],
        "correctIndex": 0,
        "explanation": "Comma operator evaluates from left to right and evaluates to the final rightmost expression: 6.",
        "explanationHindi": "यह बाएँ से दाएँ सभी को चलाता है और सबसे अंतिम (दाएँ) एक्सप्रेशन का मान लौटाता है: 6।"
      },
      {
        "id": "op-h10",
        "question": "Does the sizeof operator evaluate expressions at runtime (e.g. int i = 5; sizeof(i++);)?",
        "questionHindi": "क्या sizeof ऑपरेटर अंदर लिखे एक्सप्रेशन को रनटाइम पर चलाता है (जैसे sizeof(i++))?",
        "options": [
          "No, sizeof is evaluated at compile time; i++ is never executed, so i remains 5",
          "Yes, i becomes 6",
          "It throws runtime error",
          "Only for variable length arrays"
        ],
        "correctIndex": 0,
        "explanation": "sizeof inspects type size at compile-time without evaluating expressions (except C99 VLAs).",
        "explanationHindi": "नहीं, sizeof कम्पाइल-टाइम पर काम करता है; i++ कभी नहीं चलेगा और i का मान 5 ही रहेगा।"
      },
      {
        "id": "op-h11",
        "question": "What is the associativity direction of the Assignment operator (=, +=, etc.)?",
        "questionHindi": "असाइनमेंट ऑपरेटरों (=, +=) की साहचर्य दिशा (Associativity) क्या होती है?",
        "options": [
          "Right-to-Left (दाएँ से बाएँ)",
          "Left-to-Right (बाएँ से दाएँ)",
          "Top-to-Bottom",
          "Random"
        ],
        "correctIndex": 0,
        "explanation": "Assignment associates Right-to-Left: a = b = c = 10 sets c=10, then b=c, then a=b.",
        "explanationHindi": "दाएँ से बाएँ (Right-to-Left) होती है; जैसे a = b = c = 10 में पहले c=10, फिर b=10, फिर a=10।"
      },
      {
        "id": "op-h12",
        "question": "What is the associativity direction of the Conditional (Ternary ? :) operator?",
        "questionHindi": "कंडीशनल टर्नरी (? :) ऑपरेटर की साहचर्य दिशा क्या होती है?",
        "options": [
          "Right-to-Left",
          "Left-to-Right",
          "Non-associative",
          "Depends on condition"
        ],
        "correctIndex": 0,
        "explanation": "Ternary operator associates Right-to-Left.",
        "explanationHindi": "दाएँ से बाएँ (Right-to-Left) होती है।"
      },
      {
        "id": "op-h13",
        "question": "How do you set the N-th bit (0-indexed) of an integer 'num' to 1 using bitwise operators?",
        "questionHindi": "बिटवाइज़ ऑपरेटर द्वारा किसी संख्या 'num' की N-वीं बिट को 1 कैसे सेट किया जाता है?",
        "options": [
          "num |= (1 << N);",
          "num &= (1 << N);",
          "num ^= (1 << N);",
          "num = 1 << N;"
        ],
        "correctIndex": 0,
        "explanation": "ORing with mask (1 << N) sets the N-th bit to 1 without altering other bits.",
        "explanationHindi": "num |= (1 << N); द्वारा N-वीं बिट 1 बन जाती है और बाकी बिट्स सुरक्षित रहती हैं।"
      },
      {
        "id": "op-h14",
        "question": "How do you clear (set to 0) the N-th bit of an integer 'num' using bitwise operators?",
        "questionHindi": "संख्या 'num' की N-वीं बिट को 0 (Clear) कैसे किया जाता है?",
        "options": [
          "num &= ~(1 << N);",
          "num |= ~(1 << N);",
          "num ^= (1 << N);",
          "num = ~(1 << N);"
        ],
        "correctIndex": 0,
        "explanation": "ANDing with inverted mask ~(1 << N) clears the N-th bit to 0.",
        "explanationHindi": "num &= ~(1 << N); द्वारा N-वीं बिट 0 हो जाती है।"
      },
      {
        "id": "op-h15",
        "question": "How do you toggle (flip 0 to 1 or 1 to 0) the N-th bit of an integer 'num'?",
        "questionHindi": "संख्या 'num' की N-वीं बिट को टॉगल (उलटना: 0 से 1 या 1 से 0) कैसे किया जाता है?",
        "options": [
          "num ^= (1 << N);",
          "num |= (1 << N);",
          "num &= (1 << N);",
          "num = ~num;"
        ],
        "correctIndex": 0,
        "explanation": "XORing with (1 << N) toggles that specific bit.",
        "explanationHindi": "num ^= (1 << N); द्वारा N-वीं बिट उलट जाती है।"
      },
      {
        "id": "op-h16",
        "question": "How can you check if a non-zero positive integer 'num' is a power of 2 using bitwise operators?",
        "questionHindi": "बिटवाइज़ ऑपरेटर से यह कैसे जांचा जाता है कि धनात्मक संख्या 2 की घात (Power of 2) है?",
        "options": [
          "(num & (num - 1)) == 0",
          "(num | (num - 1)) == 0",
          "(num ^ (num - 1)) == 0",
          "(num >> 1) == 0"
        ],
        "correctIndex": 0,
        "explanation": "Powers of 2 have only a single 1 bit (e.g. 8 is 1000b; 8-1 is 0111b; 1000 & 0111 = 0000).",
        "explanationHindi": "(num & (num - 1)) == 0 सत्य होता है क्योंकि 2 की घात में केवल एक ही बिट 1 होती है।"
      },
      {
        "id": "op-h17",
        "question": "What is the precedence rank order among the three logical operators: !, &&, and ||?",
        "questionHindi": "तीन तार्किक ऑपरेटरों: !, &&, और || में प्राथमिकता (Precedence) का सही क्रम क्या है?",
        "options": [
          "! (उच्चतम) > && (मध्यम) > || (निम्नतम)",
          "|| > && > !",
          "&& > || > !",
          "तीनों की प्राथमिकता समान है"
        ],
        "correctIndex": 0,
        "explanation": "Logical NOT (!) has unary precedence; && is higher than ||.",
        "explanationHindi": "! (Unary) सबसे ऊपर है, फिर &&, और सबसे नीचे || आता है।"
      },
      {
        "id": "op-h18",
        "question": "In the ternary expression: 'condition ? expr1 : expr2', what type is the overall expression?",
        "questionHindi": "टर्नरी एक्सप्रेशन में दोनों संभावित परिणामों (expr1 और expr2) के अलग प्रकार होने पर परिणामी प्रकार क्या होगा?",
        "options": [
          "The common promoted type determined by usual arithmetic conversions (e.g. int and double yields double)",
          "Always int",
          "Always void",
          "Whichever branch executes"
        ],
        "correctIndex": 0,
        "explanation": "The type of the conditional expression is determined at compile-time by type promotion.",
        "explanationHindi": "कम्पाइल-टाइम पर दोनों प्रकारों के कॉमन प्रोमोटेड टाइप (जैसे int और double से double) में बदलता है।"
      },
      {
        "id": "op-h19",
        "question": "What is the output of the expression: 1 << 3 in C?",
        "questionHindi": "C में 1 << 3 का मान क्या होगा?",
        "options": [
          "8",
          "3",
          "1",
          "6"
        ],
        "correctIndex": 0,
        "explanation": "1 shifted left by 3 bits is 1 * 2^3 = 8 (binary 00001000).",
        "explanationHindi": "1 को 3 बिट बाईं ओर खिसकाने पर 1 * 2^3 = 8 बनता है।"
      },
      {
        "id": "op-h20",
        "question": "What does the dereference operator '*' have in common with the prefix increment operator '++' regarding precedence and associativity?",
        "questionHindi": "डिरिफ्रेंस ऑपरेटर '*' और प्रीफिक्स '++' की प्राथमिकता और साहचर्य में क्या समानता है?",
        "options": [
          "Both have identical unary precedence level and associate Right-to-Left",
          "Both associate Left-to-Right",
          "* is higher precedence than ++",
          "++ is lower precedence than +"
        ],
        "correctIndex": 0,
        "explanation": "All unary operators (*, &, ++, --, ~, !, sizeof) share the same precedence and associate Right-to-Left.",
        "explanationHindi": "दोनों यूनेरी ऑपरेटर समान प्राथमिकता रखते हैं और दाएँ से बाएँ (Right-to-Left) जुड़ते हैं।"
      }
    ]
  },
  "control-statement": {
    "easy": [
      {
        "id": "cs-e1",
        "question": "What is the purpose of Control Statements in C?",
        "questionHindi": "C भाषा में कंट्रोल स्टेटमेंट्स (Control Statements) का क्या उद्देश्य है?",
        "options": [
          "To control and alter the sequential flow of program execution based on conditions and iterations",
          "To control CPU clock voltage",
          "To format printer output",
          "To manage hard disk partitions"
        ],
        "correctIndex": 0,
        "explanation": "Control statements direct branching, decisions, and loop iterations.",
        "explanationHindi": "शर्तों और दोहराव के आधार पर प्रोग्राम के निष्पादन के प्रवाह को नियंत्रित व निर्देशित करना।"
      },
      {
        "id": "cs-e2",
        "question": "In C, what evaluates as FALSE in an 'if' condition statement?",
        "questionHindi": "C भाषा में 'if' कंडीशन में क्या असत्य (FALSE) माना जाता है?",
        "options": [
          "Only the value 0 (zero)",
          "-1",
          "Any non-zero number",
          "1"
        ],
        "correctIndex": 0,
        "explanation": "In C, strictly zero (0) is FALSE; any non-zero value (1, -5, 100) is considered TRUE.",
        "explanationHindi": "C में केवल शून्य (0) ही असत्य माना जाता है; शून्य के अलावा कोई भी मान सत्य होता है।"
      },
      {
        "id": "cs-e3",
        "question": "What is the correct syntax for a basic 'if' statement in C?",
        "questionHindi": "C में बेसिक 'if' स्टेटमेंट का सही सिंटेक्स क्या है?",
        "options": [
          "if (condition) { /* code */ }",
          "if condition then { /* code */ }",
          "if [condition]:",
          "IF (condition) THEN"
        ],
        "correctIndex": 0,
        "explanation": "if (condition) with parentheses around condition is standard syntax.",
        "explanationHindi": "if (condition) { /* कोड */ } कोष्ठक के अंदर शर्त के साथ मान्य रूप है।"
      },
      {
        "id": "cs-e4",
        "question": "Which construct allows testing multiple mutually exclusive conditions sequentially?",
        "questionHindi": "एक के बाद एक कई अलग-अलग शर्तों को जांचने के लिए कौन-सा ढांचा प्रयोग होता है?",
        "options": [
          "else-if ladder",
          "while loop",
          "break statement",
          "goto statement"
        ],
        "correctIndex": 0,
        "explanation": "The else-if ladder evaluates multiple alternative conditions in order.",
        "explanationHindi": "else-if लैडर (Ladder) क्रमिक रूप से कई शर्तों को जांचने की सुविधा देता है।"
      },
      {
        "id": "cs-e5",
        "question": "What data types are strictly permitted in a switch(expression) control statement in C?",
        "questionHindi": "C के switch(expression) स्टेटमेंट में कौन-से डेटा टाइप्स मान्य होते हैं?",
        "options": [
          "Only Integer types (int, short, long, char, enum)",
          "Floats and doubles only",
          "Strings and arrays only",
          "Any data type"
        ],
        "correctIndex": 0,
        "explanation": "switch expressions must evaluate to an integral or enumeration type; floats and strings are illegal.",
        "explanationHindi": "केवल पूर्णांक प्रकार (int, char, enum); दशमलव (float) या स्ट्रिंग्स की अनुमति नहीं है।"
      },
      {
        "id": "cs-e6",
        "question": "What must the 'case' labels in a switch statement be?",
        "questionHindi": "switch स्टेटमेंट में 'case' लेबल्स का क्या होना अनिवार्य है?",
        "options": [
          "Constant expressions or literals (e.g. case 1:, case 'A':)",
          "Variable expressions (e.g. case x:)",
          "Float numbers (case 3.14:)",
          "Function calls"
        ],
        "correctIndex": 0,
        "explanation": "Case labels must be compile-time integer constants or literals.",
        "explanationHindi": "केस लेबल्स केवल स्थिर मान (Constant या Literal) ही हो सकते हैं, वेरिएबल नहीं।"
      },
      {
        "id": "cs-e7",
        "question": "What happens if you omit the 'break;' statement inside a switch case?",
        "questionHindi": "यदि switch केस में 'break;' न लगाया जाए तो क्या होता है?",
        "options": [
          "Execution 'falls through' to execute the statements of subsequent cases until a break or end of switch is reached",
          "Compiler error immediately",
          "Program crashes",
          "Switch restarts from beginning"
        ],
        "correctIndex": 0,
        "explanation": "Omitting break causes Fall-Through into the following case blocks.",
        "explanationHindi": "कंट्रोल नीचे वाले अगले सभी केसों को भी बिना शर्त चला देता है (Fall-Through)।"
      },
      {
        "id": "cs-e8",
        "question": "Which keyword in switch provides a fallback block if no case labels match?",
        "questionHindi": "switch में कोई भी केस मैच न होने पर कौन-सा ब्लॉक चलता है?",
        "options": [
          "default:",
          "else:",
          "otherwise:",
          "catch:"
        ],
        "correctIndex": 0,
        "explanation": "The default: block executes when none of the explicit case values match.",
        "explanationHindi": "default: ब्लॉक तब निष्पादित होता है जब कोई अन्य केस मैच नहीं करता।"
      },
      {
        "id": "cs-e9",
        "question": "What is an Entry-Controlled loop?",
        "questionHindi": "एंट्री-कंट्रोल्ड (Entry-Controlled) लूप क्या होता है?",
        "options": [
          "A loop that tests the condition BEFORE entering the loop body (e.g. while, for)",
          "A loop that tests the condition at exit",
          "An infinite loop",
          "A loop without condition"
        ],
        "correctIndex": 0,
        "explanation": "while and for test conditions before executing the body; body may execute 0 times.",
        "explanationHindi": "वह लूप जो बॉडी में प्रवेश करने से पहले शर्त जांचता है (जैसे while और for)।"
      },
      {
        "id": "cs-e10",
        "question": "What is an Exit-Controlled loop?",
        "questionHindi": "एग्जिट-कंट्रोल्ड (Exit-Controlled) लूप क्या होता है?",
        "options": [
          "A loop that executes the body AT LEAST ONCE before testing the condition at the end (e.g. do-while)",
          "A loop that never exits",
          "A loop controlled by operating system",
          "A loop with 0 iterations"
        ],
        "correctIndex": 0,
        "explanation": "do-while executes the loop body first, then tests the condition at the bottom.",
        "explanationHindi": "वह लूप जो शर्त जांचने से पहले कम से कम एक बार जरूर चलता है (जैसे do-while)।"
      },
      {
        "id": "cs-e11",
        "question": "What is the mandatory punctuation at the end of a 'do-while' loop statement in C?",
        "questionHindi": "C भाषा में 'do-while' लूप के अंत में कौन-सा विराम चिह्न अनिवार्य है?",
        "options": [
          "A Semicolon (;)",
          "A Colon (:)",
          "A Period (.)",
          "No punctuation allowed"
        ],
        "correctIndex": 0,
        "explanation": "do { ... } while (condition); strictly requires a terminating semicolon.",
        "explanationHindi": "do { ... } while (condition); के अंत में सेमीकोलन (;) लगाना अनिवार्य है।"
      },
      {
        "id": "cs-e12",
        "question": "What are the three components inside a standard 'for' loop header?",
        "questionHindi": "मानक 'for' लूप के हेडर में कौन-से तीन घटक होते हैं?",
        "options": [
          "for (initialization; condition; increment/decrement)",
          "for (start, stop, step)",
          "for (variable in collection)",
          "for (check, run, stop)"
        ],
        "correctIndex": 0,
        "explanation": "for (init; condition; update) contains initialization, termination test, and update expression.",
        "explanationHindi": "for (इनिशियलाइजेशन; शर्त; इंक्रीमेंट/डिक्रीमेंट)।"
      },
      {
        "id": "cs-e13",
        "question": "What does the 'break' statement do when executed inside a loop?",
        "questionHindi": "लूप के अंदर 'break' स्टेटमेंट चलने पर क्या होता है?",
        "options": [
          "Immediately terminates the loop and jumps to the statement following the loop",
          "Pauses the loop for 1 second",
          "Skips to the next iteration",
          "Restarts the computer"
        ],
        "correctIndex": 0,
        "explanation": "break causes an immediate early termination of the innermost enclosing loop or switch.",
        "explanationHindi": "यह तुरंत लूप को समाप्त करके लूप से बाहर निकाल देता है।"
      },
      {
        "id": "cs-e14",
        "question": "What does the 'continue' statement do when executed inside a loop?",
        "questionHindi": "लूप के अंदर 'continue' स्टेटमेंट चलने पर क्या होता है?",
        "options": [
          "Skips the remaining statements in the CURRENT iteration and jumps directly to the next iteration",
          "Terminates the entire program",
          "Exits the loop completely",
          "Prints current line"
        ],
        "correctIndex": 0,
        "explanation": "continue bypasses the rest of the current iteration body and starts the next iteration.",
        "explanationHindi": "यह वर्तमान चक्कर के बाकी कोड को छोड़कर तुरंत अगले चक्कर (Iteration) पर पहुँच जाता है।"
      },
      {
        "id": "cs-e15",
        "question": "Which of the following creates a clean Infinite Loop in C?",
        "questionHindi": "C में अनंत लूप (Infinite Loop) बनाने का मान्य तरीका कौन-सा है?",
        "options": [
          "while (1) { } or for (;;) { }",
          "loop forever;",
          "repeat 100;",
          "while (0) { }"
        ],
        "correctIndex": 0,
        "explanation": "while(1) and for(;;) both create non-terminating infinite loops.",
        "explanationHindi": "while (1) { } या for (;;) { } दोनों अनंत लूप बनाते हैं।"
      },
      {
        "id": "cs-e16",
        "question": "What does the 'goto' statement do in C?",
        "questionHindi": "C भाषा में 'goto' स्टेटमेंट क्या करता है?",
        "options": [
          "Unconditionally jumps program control to a labeled statement within the same function",
          "Calls an external website",
          "Opens a new file",
          "Terminates the operating system"
        ],
        "correctIndex": 0,
        "explanation": "goto transfers control unconditionally to a named label (e.g. goto my_label;).",
        "explanationHindi": "यह बिना किसी शर्त के कंट्रोल को उसी फंक्शन के किसी लेबल वाले स्थान पर भेज देता है।"
      },
      {
        "id": "cs-e17",
        "question": "Why is the use of 'goto' widely discouraged in modern structured programming?",
        "questionHindi": "आधुनिक प्रोग्रामिंग में 'goto' का उपयोग करने से क्यों मना किया जाता है?",
        "options": [
          "It creates unreadable, hard-to-maintain, and error-prone 'Spaghetti Code'",
          "It is not supported by compilers",
          "It consumes 100% of CPU memory",
          "It only works on numbers"
        ],
        "correctIndex": 0,
        "explanation": "Uncontrolled jumps produce chaotic spaghetti control flow that is difficult to trace and debug.",
        "explanationHindi": "यह कोड को उलझाकर 'स्पेगेटी कोड' बना देता है जिसे समझना और सुधारना बहुत कठिन होता है।"
      },
      {
        "id": "cs-e18",
        "question": "What is the output of the following code snippet?\nint i = 0;\nwhile (i < 3) {\n    printf(\"%d \", i);\n    i++;\n}",
        "questionHindi": "इस कोड का आउटपुट क्या होगा?\nint i = 0; while (i < 3) { printf(\"%d \", i); i++; }",
        "options": [
          "0 1 2 ",
          "0 1 2 3 ",
          "1 2 3 ",
          "0 0 0 "
        ],
        "correctIndex": 0,
        "explanation": "Loop runs for i = 0, 1, 2; when i reaches 3, condition (3 < 3) is false: '0 1 2 '.",
        "explanationHindi": "i=0, 1, 2 के लिए चलेगा; जब i=3 होगा तो लूप रुक जाएगा: '0 1 2 '।"
      },
      {
        "id": "cs-e19",
        "question": "What will be printed by: do { printf(\"Hello\"); } while (0);?",
        "questionHindi": "do { printf(\"Hello\"); } while (0); द्वारा क्या प्रिंट होगा?",
        "options": [
          "Hello (exactly once, because do-while runs the body once before testing condition)",
          "Nothing",
          "Hello infinitely",
          "Compiler error"
        ],
        "correctIndex": 0,
        "explanation": "do-while body runs first, prints Hello, then while(0) terminates the loop after 1 run.",
        "explanationHindi": "Hello ठीक एक बार प्रिंट होगा क्योंकि do-while में शर्त बाद में जांची जाती है।"
      },
      {
        "id": "cs-e20",
        "question": "What happens if a semicolon is mistakenly placed after an if statement: if (x > 5); { printf(\"A\"); }?",
        "questionHindi": "यदि if के बाद गलती से सेमीकोलन लगा दिया जाए: if (x > 5); { printf(\"A\"); }, तो क्या होगा?",
        "options": [
          "The if condition treats the semicolon as an empty statement; the block { printf(\"A\"); } executes UNCONDITIONALLY every time",
          "Compiler error halts build",
          "Nothing is ever printed",
          "x becomes 0"
        ],
        "correctIndex": 0,
        "explanation": "The semicolon ends the if statement as an empty null statement; { printf(\"A\"); } runs unconditionally.",
        "explanationHindi": "सेमीकोलन if को वहीं समाप्त कर देता है, जिससे { printf(\"A\"); } हमेशा बिना शर्त चल जाता है।"
      }
    ],
    "hard": [
      {
        "id": "cs-h1",
        "question": "What is the 'Dangling Else Problem' in nested conditional statements in C?",
        "questionHindi": "C में नेस्टेड कंडीशन्स में 'डैंगलिंग एल्स' (Dangling Else) समस्या क्या होती है?",
        "options": [
          "An ambiguity where an 'else' binds to the closest preceding unmatched 'if' unless curly braces { } are used",
          "An else statement without code",
          "A missing semicolon in else",
          "An else with a condition"
        ],
        "correctIndex": 0,
        "explanation": "In standard C grammar, an 'else' always attaches to the nearest preceding unmatched 'if'.",
        "explanationHindi": "'else' हमेशा अपने सबसे नजदीकी अधूरे 'if' से जुड़ जाता है, जब तक कि कर्ली ब्रेसेस न लगाए जाएं।"
      },
      {
        "id": "cs-h2",
        "question": "What is 'Duff's Device' in C programming?",
        "questionHindi": "C प्रोग्रामिंग में 'डफ्स डिवाइस' (Duff's Device) क्या प्रसिद्ध तकनीक है?",
        "options": [
          "An unrolled loop construct intertwining a 'switch' statement with a 'do-while' loop for fast memory block copying",
          "A hardware debugger",
          "A USB driver in Linux",
          "A type of memory allocation"
        ],
        "correctIndex": 0,
        "explanation": "Tom Duff's optimization interleaves switch and do-while to unroll loops with partial chunk handling.",
        "explanationHindi": "switch और do-while को मिलाकर लूप अनरोलिंग द्वारा तेज मेमोरी कॉपी करने की तकनीक।"
      },
      {
        "id": "cs-h3",
        "question": "What happens if you declare and initialize a variable immediately after a case label without enclosing braces (e.g. case 1: int x = 10;)?",
        "questionHindi": "switch केस के तुरंत बाद बिना ब्रेसेस के वेरिएबल बनाने पर (case 1: int x = 10;) क्या होता है?",
        "options": [
          "Compilation error in standard C, because declarations cannot immediately follow labels without an enclosing block or statement",
          "Runs without issues",
          "x becomes a static variable",
          "Switch jumps over the variable"
        ],
        "correctIndex": 0,
        "explanation": "Labels cannot precede declarations directly in C90/C99 without an enclosing block { } or empty statement.",
        "explanationHindi": "कम्पाइलर एरर देता है क्योंकि लेबल के तुरंत बाद बिना ब्लॉक { } के डिक्लेरेशन मान्य नहीं है।"
      },
      {
        "id": "cs-h4",
        "question": "What is the exact chronological execution order of expressions in: for (E1; E2; E3) { S; }?",
        "questionHindi": "for (E1; E2; E3) { S; } के घटकों का सही क्रमिक निष्पादन क्रम क्या है?",
        "options": [
          "E1 once -> E2 check -> if true run S -> run E3 -> repeat from E2",
          "E1 -> E2 -> E3 -> S",
          "E1 -> S -> E2 -> E3",
          "E2 -> E1 -> S -> E3"
        ],
        "correctIndex": 0,
        "explanation": "Init (E1) -> Condition test (E2) -> Body (S) -> Update (E3) -> Loop back to E2.",
        "explanationHindi": "पहले E1 (एक बार) -> फिर E2 जांच -> सत्य होने पर S चलेगा -> फिर E3 चलेगा -> वापस E2 पर जांच।"
      },
      {
        "id": "cs-h5",
        "question": "In a 'for' loop, where does a 'continue;' statement jump to?",
        "questionHindi": "'for' लूप में 'continue;' चलने पर कंट्रोल सीधे कहाँ कूदता है?",
        "options": [
          "Directly to the increment/update expression (E3), before re-testing the condition",
          "To the condition test (E2) directly",
          "To the initialization (E1)",
          "Out of the loop"
        ],
        "correctIndex": 0,
        "explanation": "In a for-loop, continue jumps directly to the update expression (E3), not the condition.",
        "explanationHindi": "सीधे इंक्रीमेंट/अपडेट वाले हिस्से पर जाता है, उसके बाद दोबारा शर्त जांची जाती है।"
      },
      {
        "id": "cs-h6",
        "question": "In a 'do-while' loop, where does a 'continue;' statement jump to?",
        "questionHindi": "'do-while' लूप में 'continue;' चलने पर कंट्रोल कहाँ जाता है?",
        "options": [
          "Directly to the while (condition); test at the bottom of the loop",
          "To the 'do' at top",
          "Exits the loop",
          "Repeats the previous line"
        ],
        "correctIndex": 0,
        "explanation": "In do-while, continue jumps straight to evaluating the bottom while condition.",
        "explanationHindi": "सीधे नीचे लिखी हुई while (कंडीशन); की जांच पर पहुँचता है।"
      },
      {
        "id": "cs-h7",
        "question": "How does an optimizing C compiler implement a 'switch-case' statement containing numerous contiguous integer cases?",
        "questionHindi": "ऑप्टिमाइजिंग C कम्पाइलर कई लगातार केसों वाले switch स्टेटमेंट को कैसे लागू करता है?",
        "options": [
          "Generates an O(1) Jump Table (branch table) in assembly for constant-time dispatch",
          "Converts to a linear series of 100 if-else statements",
          "Runs a bubble sort on the cases",
          "Executes all cases sequentially"
        ],
        "correctIndex": 0,
        "explanation": "Compilers generate O(1) branch/jump tables for dense contiguous switch cases.",
        "explanationHindi": "कम्पाइलर असेंबली में जम्प टेबल (Jump Table) बनाता है जिससे O(1) समय में सीधा जम्प होता है।"
      },
      {
        "id": "cs-h8",
        "question": "Why is using a floating-point variable as a loop counter (e.g. for (float f=0.0; f!=1.0; f+=0.1)) considered a critical bug?",
        "questionHindi": "लूप काउंटर के रूप में फ्लोट (float f=0.0; f!=1.0; f+=0.1) का उपयोग करना गंभीर बग क्यों है?",
        "options": [
          "Floating point rounding errors mean f may never exactly equal 1.0 (e.g. 0.999999 -> 1.099999), causing an infinite loop",
          "Floats cannot be incremented",
          "The compiler will reject floats in for loops",
          "It burns CPU hardware"
        ],
        "correctIndex": 0,
        "explanation": "Due to binary representation error, f != 1.0 may skip exact 1.0, triggering an infinite loop.",
        "explanationHindi": "दशमलव राउंडिंग अशुद्धि के कारण f का मान 1.000000 कभी ठीक बराबर नहीं होगा और लूप कभी नहीं रुकेगा।"
      },
      {
        "id": "cs-h9",
        "question": "Can a 'switch' statement be used with character variables in C?",
        "questionHindi": "क्या C में कैरेक्टर वेरिएबल्स (char) के साथ switch स्टेटमेंट का उपयोग किया जा सकता है?",
        "options": [
          "Yes, because 'char' is an integral type represented by its integer ASCII value internally",
          "No, only integers are allowed",
          "Only with string pointers",
          "Only on Linux"
        ],
        "correctIndex": 0,
        "explanation": "Chars are promoted to integers and represent valid discrete integral case labels.",
        "explanationHindi": "हाँ, क्योंकि char आंतरिक रूप से अपने ASCII पूर्णांक मान द्वारा ही पहचाना जाता है।"
      },
      {
        "id": "cs-h10",
        "question": "In C99, what is the scope of a variable declared within a 'for' loop header (e.g. for (int i = 0; i < 10; i++))?",
        "questionHindi": "C99 में 'for' लूप के हेडर में घोषित (int i = 0) चर का स्कोप क्या होता है?",
        "options": [
          "Restricted to the 'for' loop body only; 'i' does not exist outside the loop",
          "Global across the entire function",
          "Accessible by all functions",
          "Static across iterations"
        ],
        "correctIndex": 0,
        "explanation": "C99 loop-header declared variables have block scope confined strictly to that loop.",
        "explanationHindi": "केवल उसी for लूप की बॉडी तक सीमित रहता है; लूप खत्म होते ही 'i' समाप्त हो जाता है।"
      },
      {
        "id": "cs-h11",
        "question": "What is 'Loop Invariant Code Motion' performed by optimizing compilers?",
        "questionHindi": "ऑप्टिमाइजिंग कम्पाइलर द्वारा 'लूप इनवेरिएंट कोड मोशन' क्या किया जाता है?",
        "options": [
          "Moving calculations inside a loop that produce the same result every iteration to OUTSIDE the loop",
          "Converting for loops to while loops",
          "Unrolling loops 4 times",
          "Deleting empty loops"
        ],
        "correctIndex": 0,
        "explanation": "Calculations unaffected by loop variables are hoisted outside the loop to avoid redundant computation.",
        "explanationHindi": "जो गणनाएं लूप के हर चक्कर में एक जैसा परिणाम देती हैं, उन्हें लूप से बाहर निकाल देना।"
      },
      {
        "id": "cs-h12",
        "question": "When is the use of 'goto' considered legitimate and acceptable in production systems code (e.g. Linux Kernel)?",
        "questionHindi": "उत्पादन स्तर के सिस्टम कोड (जैसे लिनक्स कर्नेल) में 'goto' का उपयोग कब स्वीकार्य माना जाता है?",
        "options": [
          "For centralized multi-step error handling and resource cleanup to prevent deeply nested cleanup blocks",
          "To create infinite loops",
          "To replace all while loops",
          "To call network sockets"
        ],
        "correctIndex": 0,
        "explanation": "Linux kernel idiomatically uses goto for centralized error unwinding (freeing allocated resources).",
        "explanationHindi": "गहरी नेस्टिंग से बचने और एरर आने पर सभी खुली फाइलों/मेमोरी को एक जगह साफ (Cleanup) करने के लिए।"
      },
      {
        "id": "cs-h13",
        "question": "What is the output of the following code snippet?\nint x = 1;\nswitch (x) {\n    case 1: printf(\"A \");\n    case 2: printf(\"B \");\n    default: printf(\"C \");\n}",
        "questionHindi": "इस कोड का आउटपुट क्या होगा?\nint x = 1; switch(x) { case 1: printf(\"A \"); case 2: printf(\"B \"); default: printf(\"C \"); }",
        "options": [
          "A B C (due to fall-through because 'break;' is missing in every case)",
          "A",
          "A B",
          "C"
        ],
        "correctIndex": 0,
        "explanation": "Without break statements, execution falls through case 1 into case 2 and default: 'A B C '.",
        "explanationHindi": "break न होने से कंट्रोल केस 1 से शुरू होकर नीचे तक बहता चला जाएगा: 'A B C '।"
      },
      {
        "id": "cs-h14",
        "question": "What is the output of the following loop?\nint i = 0;\nfor (; i < 5; i++);\nprintf(\"%d\", i);",
        "questionHindi": "इस लूप का आउटपुट क्या होगा?\nint i = 0; for (; i < 5; i++); printf(\"%d\", i);",
        "options": [
          "5 (the trailing semicolon makes the for loop body empty; it loops until i=5, then prints i)",
          "0 1 2 3 4",
          "4",
          "0"
        ],
        "correctIndex": 0,
        "explanation": "The semicolon terminates the loop body; it iterates until i reaches 5, then prints 5.",
        "explanationHindi": "सेमीकोलन के कारण लूप खाली चला और i=5 होने पर बाहर आकर केवल '5' प्रिंट करेगा।"
      },
      {
        "id": "cs-h15",
        "question": "Can multiple loop control variables be initialized and updated in a single 'for' loop header using the comma operator?",
        "questionHindi": "क्या एक ही 'for' लूप में कॉमा ऑपरेटर से एक साथ दो चरों को इनिशियलाइज और अपडेट किया जा सकता है?",
        "options": [
          "Yes: for (i = 0, j = 10; i < j; i++, j--)",
          "No, only one variable is allowed in a for loop header",
          "Only with while loops",
          "Only with GCC extensions"
        ],
        "correctIndex": 0,
        "explanation": "The comma operator allows multiple expressions in the init and update clauses of a for loop.",
        "explanationHindi": "हाँ: for (i = 0, j = 10; i < j; i++, j--) जैसे रूप में कॉमा ऑपरेटर मान्य है।"
      },
      {
        "id": "cs-h16",
        "question": "What happens if the condition in a 'for' loop is omitted entirely: 'for (int i = 0; ; i++)'?",
        "questionHindi": "यदि 'for' लूप की शर्त को खाली छोड़ दिया जाए: 'for (int i = 0; ; i++)', तो क्या होगा?",
        "options": [
          "The omitted condition defaults to constant TRUE (non-zero), resulting in an infinite loop unless broken internally",
          "The loop terminates immediately after 0 runs",
          "Compiler syntax error",
          "i stops at 100"
        ],
        "correctIndex": 0,
        "explanation": "An omitted for-loop condition is treated by the compiler as non-zero (always true).",
        "explanationHindi": "खाली शर्त को कम्पाइलर स्वतः हमेशा सत्य (TRUE) मान लेता है, जिससे अनंत लूप बनता है।"
      },
      {
        "id": "cs-h17",
        "question": "What is the time complexity of a loop nested three levels deep: for(i..N) for(j..N) for(k..N)?",
        "questionHindi": "तीन स्तर गहरे नेस्टेड लूप (प्रत्येक N बार) की टाइम कॉम्प्लेक्सिटी क्या होगी?",
        "options": [
          "O(N^3)",
          "O(3N)",
          "O(N log N)",
          "O(N^2)"
        ],
        "correctIndex": 0,
        "explanation": "Triply nested loops iterating N times each execute N * N * N = O(N^3) total iterations.",
        "explanationHindi": "N * N * N चक्कर चलने के कारण टाइम कॉम्प्लेक्सिटी O(N^3) होगी।"
      },
      {
        "id": "cs-h18",
        "question": "Can a 'switch' statement be nested inside another 'switch' statement in C?",
        "questionHindi": "क्या C भाषा में एक switch स्टेटमेंट के अंदर दूसरा switch स्टेटमेंट (नेस्टेड switch) लिखा जा सकता है?",
        "options": [
          "Yes, switch statements can be freely nested inside one another",
          "No, nested switch is illegal in C",
          "Only if the inner switch uses characters",
          "Only up to 1 level"
        ],
        "correctIndex": 0,
        "explanation": "C allows nested switch statements; case labels of inner switch belong only to their enclosing switch.",
        "explanationHindi": "हाँ, एक switch के केस के अंदर दूसरा switch पूरी तरह मान्य होता है।"
      },
      {
        "id": "cs-h19",
        "question": "What is 'Loop Unrolling' (Loop Unwinding)?",
        "questionHindi": "कम्पाइलर ऑप्टिमाइजेशन में 'लूप अनरोलिंग' (Loop Unrolling) क्या है?",
        "options": [
          "A code transformation that replicates the loop body multiple times to decrease loop control branch overhead and increase instruction-level parallelism",
          "Deleting loops entirely",
          "Converting while to do-while",
          "Printing loop contents"
        ],
        "correctIndex": 0,
        "explanation": "Replicating loop iterations reduces branching tests and increases pipeline throughput.",
        "explanationHindi": "लूप की बॉडी को कई बार दोहराकर लूप जांचने के समय को कम करना और स्पीड बढ़ाना।"
      },
      {
        "id": "cs-h20",
        "question": "What is the effect of putting 'break;' inside an 'if' statement that is NOT inside any loop or switch?",
        "questionHindi": "बिना किसी लूप या switch के अकेले 'if' स्टेटमेंट के अंदर 'break;' लिखने पर क्या होगा?",
        "options": [
          "Compilation error: 'break statement not within loop or switch'",
          "It exits main()",
          "It reboots system",
          "It is ignored quietly"
        ],
        "correctIndex": 0,
        "explanation": "break is strictly syntactically valid only within loops (while, for, do-while) and switch statements.",
        "explanationHindi": "कम्पाइलर एरर देगा: 'break statement not within loop or switch'।"
      }
    ]
  },
  "array": {
    "easy": [
      {
        "id": "arr-e1",
        "question": "What is an Array in C?",
        "questionHindi": "C भाषा में ऐरे (Array) क्या होता है?",
        "options": [
          "A collection of elements of the same data type stored in contiguous memory locations",
          "A collection of mixed different data types",
          "A function that returns multiple integers",
          "A dynamic pointer"
        ],
        "correctIndex": 0,
        "explanation": "An array is a fixed-size homogeneous collection of elements stored sequentially in memory.",
        "explanationHindi": "समान डेटा प्रकार के तत्वों का एक संग्रह जो मेमोरी में लगातार (Contiguous) स्थानों पर स्टोर होता है।"
      },
      {
        "id": "arr-e2",
        "question": "What is the index of the FIRST element in any C array?",
        "questionHindi": "C भाषा में किसी भी ऐरे के पहले तत्व का इंडेक्स क्या होता है?",
        "options": [
          "0 (zero-based indexing)",
          "1",
          "-1",
          "Depends on array size"
        ],
        "correctIndex": 0,
        "explanation": "C uses 0-based indexing; the first element is always at index 0.",
        "explanationHindi": "C में 0-बेस्ड इंडेक्सिंग होती है; पहला तत्व हमेशा इंडेक्स 0 पर होता है।"
      },
      {
        "id": "arr-e3",
        "question": "In an array declared as 'int arr[10];', what is the index of the LAST element?",
        "questionHindi": "'int arr[10];' ऐरे में अंतिम तत्व का इंडेक्स क्या होगा?",
        "options": [
          "10",
          "9",
          "11",
          "0"
        ],
        "correctIndex": 1,
        "explanation": "For an array of size N, valid indices run from 0 to N - 1 (here 0 to 9).",
        "explanationHindi": "N आकार के ऐरे में इंडेक्स 0 से N-1 तक होते हैं, इसलिए अंतिम इंडेक्स 9 होगा।"
      },
      {
        "id": "arr-e4",
        "question": "How do you access the third element of an array named 'marks'?",
        "questionHindi": "'marks' नामक ऐरे के तीसरे तत्व को कैसे एक्सेस किया जाएगा?",
        "options": [
          "marks[2]",
          "marks[3]",
          "marks(2)",
          "marks.3"
        ],
        "correctIndex": 0,
        "explanation": "Due to 0-indexing: element 1 is marks[0], element 2 is marks[1], element 3 is marks[2].",
        "explanationHindi": "0-इंडेक्सिंग के कारण: पहला [0], दूसरा [1], तीसरा तत्व marks[2] होगा।"
      },
      {
        "id": "arr-e5",
        "question": "What happens if an array is partially initialized, e.g.: int arr[5] = {10, 20};?",
        "questionHindi": "यदि ऐरे को आंशिक मान दिए जाएं (int arr[5] = {10, 20};), तो बाकी तत्वों का क्या होगा?",
        "options": [
          "The remaining uninitialized elements are automatically set to 0",
          "They contain garbage values",
          "Compiler error",
          "They repeat 10 and 20"
        ],
        "correctIndex": 0,
        "explanation": "If any initializer is provided, uninitialized remaining elements are zeroed out automatically.",
        "explanationHindi": "यदि कम से कम एक मान दिया गया हो, तो बाकी बचे सभी तत्व अपने आप 0 से भर दिए जाते हैं।"
      },
      {
        "id": "arr-e6",
        "question": "How can you dynamically determine the number of elements in an array 'arr' in C?",
        "questionHindi": "C में ऐरे 'arr' के तत्वों की कुल संख्या ज्ञात करने का मानक फॉर्मूला क्या है?",
        "options": [
          "sizeof(arr) / sizeof(arr[0])",
          "length(arr)",
          "arr.length",
          "count(arr)"
        ],
        "correctIndex": 0,
        "explanation": "Dividing total array bytes by the byte size of one element yields total element count.",
        "explanationHindi": "कुल ऐरे बाइट्स को एक तत्व के बाइट्स से भाग देकर: sizeof(arr) / sizeof(arr[0])।"
      },
      {
        "id": "arr-e7",
        "question": "Does standard C perform runtime Array Bounds Checking (e.g. accessing arr[15] when size is 10)?",
        "questionHindi": "क्या C भाषा रनटाइम पर ऐरे बाउंड्स चेकिंग (Array Bounds Checking) करती है?",
        "options": [
          "No, C never checks array bounds at runtime; accessing out-of-bounds causes Undefined Behavior / memory corruption",
          "Yes, it throws an ArrayIndexOutOfBoundsException",
          "Yes, it caps the index at 9",
          "Only in debug mode"
        ],
        "correctIndex": 0,
        "explanation": "C gives direct memory access without bounds checking, leading to potential buffer overflows.",
        "explanationHindi": "नहीं, C कभी सीमा जांच नहीं करता; बाहर जाने पर अपरिभाषित व्यवहार या क्रैश होता है।"
      },
      {
        "id": "arr-e8",
        "question": "How is a 2D array (Matrix) with 3 rows and 4 columns declared in C?",
        "questionHindi": "3 पंक्तियों (Rows) और 4 कॉलम (Columns) वाला 2D मैट्रिक्स ऐरे कैसे घोषित किया जाता है?",
        "options": [
          "int mat[3][4];",
          "int mat[4][3];",
          "int mat[3, 4];",
          "matrix 3x4 mat;"
        ],
        "correctIndex": 0,
        "explanation": "int mat[rows][cols]; specifies row and column dimensions.",
        "explanationHindi": "int mat[3][4]; पहले पंक्ति (3) और फिर कॉलम (4) की संख्या दर्शाता है।"
      },
      {
        "id": "arr-e9",
        "question": "How many total elements are present in a 2D array declared as: float matrix[4][5];?",
        "questionHindi": "float matrix[4][5]; ऐरे में कुल कितने तत्व उपस्थित होंगे?",
        "options": [
          "9",
          "20 (4 * 5)",
          "40",
          "16"
        ],
        "correctIndex": 1,
        "explanation": "Total elements = rows * cols = 4 * 5 = 20 elements.",
        "explanationHindi": "कुल तत्व = 4 * 5 = 20 तत्व।"
      },
      {
        "id": "arr-e10",
        "question": "How is a string represented in standard C?",
        "questionHindi": "C भाषा में स्ट्रिंग (String) को किस रूप में दर्शाया जाता है?",
        "options": [
          "As an array of characters terminated by a null character ('\\0')",
          "As a built-in 'string' primitive data type",
          "As a linked list of integers",
          "As a binary file"
        ],
        "correctIndex": 0,
        "explanation": "C strings are 1D character arrays ending with the null terminator character '\\0' (ASCII 0).",
        "explanationHindi": "अक्षर ऐरे (char array) के रूप में जिसके अंत में एक नल कैरेक्टर ('\\0') होता है।"
      },
      {
        "id": "arr-e11",
        "question": "What is the ASCII value of the string terminating Null Character ('\\0') in C?",
        "questionHindi": "C भाषा में नल कैरेक्टर ('\\0') का ASCII मान क्या होता है?",
        "options": [
          "0",
          "32",
          "48",
          "-1"
        ],
        "correctIndex": 0,
        "explanation": "The null character '\\0' has an integer ASCII value of 0.",
        "explanationHindi": "नल कैरेक्टर '\\0' का ASCII मान बिल्कुल 0 होता है।"
      },
      {
        "id": "arr-e12",
        "question": "Which standard library header file contains string manipulation functions like strlen, strcpy, and strcmp?",
        "questionHindi": "strlen, strcpy और strcmp जैसे स्ट्रिंग फंक्शन्स किस हेडर फाइल में होते हैं?",
        "options": [
          "<string.h>",
          "<strings.h>",
          "<stdlib.h>",
          "<stdio.h>"
        ],
        "correctIndex": 0,
        "explanation": "<string.h> provides standard C string functions.",
        "explanationHindi": "<string.h> हेडर फाइल में स्ट्रिंग फंक्शन्स परिभाषित हैं।"
      },
      {
        "id": "arr-e13",
        "question": "What does the strlen(\"Hello\") function return?",
        "questionHindi": "strlen(\"Hello\") फंक्शन क्या मान लौटाता है?",
        "options": [
          "5 (the count of characters EXCLUDING the null terminator)",
          "6",
          "4",
          "sizeof(char)"
        ],
        "correctIndex": 0,
        "explanation": "strlen counts characters up to, but not including, the terminating null character: 5.",
        "explanationHindi": "यह नल कैरेक्टर को छोड़कर केवल अक्षरों की संख्या (5) लौटाता है।"
      },
      {
        "id": "arr-e14",
        "question": "What does the Linear Search algorithm do to find a target value in an array?",
        "questionHindi": "लीनियर सर्च (Linear Search) एल्गोरिदम ऐरे में तत्व खोजने के लिए क्या करता है?",
        "options": [
          "Sequentially checks every element from index 0 to N-1 until a match is found or the end is reached",
          "Divides the array in half",
          "Sorts the array first",
          "Jumps in powers of 2"
        ],
        "correctIndex": 0,
        "explanation": "Linear search scans each element sequentially in O(N) time.",
        "explanationHindi": "इंडेक्स 0 से शुरू करके एक-एक करके क्रम से सभी तत्वों की तुलना करता है।"
      },
      {
        "id": "arr-e15",
        "question": "What is the strict prerequisite before Binary Search can be performed on an array?",
        "questionHindi": "ऐरे पर बाइनरी सर्च (Binary Search) लगाने की अनिवार्य पूर्व-शर्त क्या है?",
        "options": [
          "The array MUST be sorted (ascending or descending)",
          "The array must have an even size",
          "The array must contain only positive numbers",
          "The array must be 2D"
        ],
        "correctIndex": 0,
        "explanation": "Binary search divides search space in half at each step and strictly requires sorted data.",
        "explanationHindi": "ऐरे का पहले से सॉर्ट (क्रमबद्ध) होना अनिवार्य है।"
      },
      {
        "id": "arr-e16",
        "question": "What is the primary mechanism of the Bubble Sort algorithm?",
        "questionHindi": "बबल सॉर्ट (Bubble Sort) एल्गोरिदम का मूल सिद्धांत क्या है?",
        "options": [
          "Repeatedly stepping through the array, comparing adjacent elements and swapping them if they are in the wrong order",
          "Inserting elements into a binary tree",
          "Selecting a random pivot element",
          "Splitting array into buckets"
        ],
        "correctIndex": 0,
        "explanation": "Bubble sort bubbles the largest unsorted element to the end through adjacent swaps.",
        "explanationHindi": "पास-पास वाले तत्वों की तुलना करके यदि वे गलत क्रम में हों तो उन्हें आपस में बदलना।"
      },
      {
        "id": "arr-e17",
        "question": "How are 2D arrays traversed using loops in C?",
        "questionHindi": "C में 2D ऐरे को लूप्स द्वारा कैसे ट्रेवर्स (घूमा) किया जाता है?",
        "options": [
          "Using nested loops: an outer loop for rows and an inner loop for columns",
          "Using a single while loop with no condition",
          "Using recursion only",
          "Using printf() without loop"
        ],
        "correctIndex": 0,
        "explanation": "Nested loops: outer loop iterates through rows, inner loop iterates columns of each row.",
        "explanationHindi": "नेस्टेड लूप्स द्वारा: बाहरी लूप पंक्तियों (Rows) के लिए और अंदरूनी लूप कॉलम (Cols) के लिए।"
      },
      {
        "id": "arr-e18",
        "question": "What happens if you assign one array to another directly using the assignment operator (e.g. arr1 = arr2;)?",
        "questionHindi": "यदि एक ऐरे को सीधे दूसरे ऐरे में असाइन किया जाए (arr1 = arr2;), तो क्या होगा?",
        "options": [
          "Compilation error: array name is a non-modifiable constant pointer (invalid L-value)",
          "All elements copy over automatically",
          "Both arrays swap sizes",
          "Memory deletes"
        ],
        "correctIndex": 0,
        "explanation": "Array names are non-modifiable L-values; you must copy elements individually or use memcpy().",
        "explanationHindi": "कम्पाइलर एरर देगा क्योंकि ऐरे का नाम एक स्थिर पॉइंटर होता है जिसे असाइन नहीं किया जा सकता।"
      },
      {
        "id": "arr-e19",
        "question": "What function copies the contents of source string 'src' into destination string 'dest'?",
        "questionHindi": "सोर्स स्ट्रिंग को डेस्टिनेशन स्ट्रिंग में कॉपी करने वाला फंक्शन कौन-सा है?",
        "options": [
          "strcpy(dest, src)",
          "strcat(dest, src)",
          "strcmp(dest, src)",
          "copy(dest, src)"
        ],
        "correctIndex": 0,
        "explanation": "strcpy(dest, src) copies src including the null terminator into dest.",
        "explanationHindi": "strcpy(dest, src) फंक्शन स्ट्रिंग को कॉपी करता है।"
      },
      {
        "id": "arr-e20",
        "question": "What function concatenates (appends) source string 'src' to the end of string 'dest'?",
        "questionHindi": "एक स्ट्रिंग के अंत में दूसरी स्ट्रिंग को जोड़ने वाला फंक्शन कौन-सा है?",
        "options": [
          "strcat(dest, src)",
          "strcpy(dest, src)",
          "strrev(dest)",
          "append(dest, src)"
        ],
        "correctIndex": 0,
        "explanation": "strcat appends src to dest, overwriting dest's null terminator and adding a new one at end.",
        "explanationHindi": "strcat(dest, src) स्ट्रिंग्स को आपस में जोड़ता है (Concatenation)।"
      }
    ],
    "hard": [
      {
        "id": "arr-h1",
        "question": "What is the memory order in which multi-dimensional arrays are stored in C?",
        "questionHindi": "C भाषा में बहु-आयामी (2D/3D) ऐरे मेमोरी में किस क्रम में स्टोर होते हैं?",
        "options": [
          "Row-Major Order (Row 0 elements stored sequentially, followed immediately by Row 1, Row 2, etc.)",
          "Column-Major Order",
          "Diagonal Order",
          "Scattered random allocation"
        ],
        "correctIndex": 0,
        "explanation": "C strictly uses Row-Major Order for contiguous multi-dimensional storage.",
        "explanationHindi": "रो-मेजर ऑर्डर (Row-Major Order): पहले पहली पंक्ति के सभी तत्व, फिर दूसरी पंक्ति के, इत्यादि।"
      },
      {
        "id": "arr-h2",
        "question": "What is the address calculation formula for element arr[i][j] in a 2D array with C columns?",
        "questionHindi": "C कॉलम वाले 2D ऐरे में तत्व arr[i][j] का मेमोरी पता निकालने का फॉर्मूला क्या है?",
        "options": [
          "Address = Base_Address + (i * C + j) * sizeof(element)",
          "Address = Base_Address + (j * C + i) * sizeof(element)",
          "Address = Base_Address + i + j",
          "Address = (Base_Address * i) + j"
        ],
        "correctIndex": 0,
        "explanation": "Row-major addressing: skip 'i' complete rows of size C, plus column offset 'j': Base + (i*C + j)*size.",
        "explanationHindi": "Base_Address + (i * C + j) * sizeof(element)।"
      },
      {
        "id": "arr-h3",
        "question": "Why does passing an array to a function result in 'Array Decay'?",
        "questionHindi": "फंक्शन में ऐरे पास करने पर 'ऐरे डिके' (Array Decay) क्यों होता है?",
        "options": [
          "The array name automatically decays (converts) into a pointer to its first element (&arr[0])",
          "The array memory is erased",
          "The array size shrinks to zero",
          "Elements convert to characters"
        ],
        "correctIndex": 0,
        "explanation": "Arrays passed by value decay into pointers; sizeof(arr) inside the function yields pointer size (8 bytes).",
        "explanationHindi": "ऐरे का नाम अपने आप पहले तत्व के पॉइंटर (&arr[0]) में बदल जाता है, जिससे उसका कुल आकार खो जाता है।"
      },
      {
        "id": "arr-h4",
        "question": "What is a Variable Length Array (VLA) introduced in C99?",
        "questionHindi": "C99 में प्रस्तुत 'वेरिएबल लेंथ ऐरे' (VLA) क्या होता है?",
        "options": [
          "An array whose dimension size is determined at runtime based on a variable value and allocated on the Stack",
          "A dynamically resizable heap array like vector",
          "An array with unlimited elements",
          "An array stored on hard drive"
        ],
        "correctIndex": 0,
        "explanation": "VLAs are automatic stack-allocated arrays whose sizes are evaluated at runtime (e.g. int arr[n];).",
        "explanationHindi": "रनटाइम पर तय आकार वाला ऐरे जो स्टैक पर बनता है (C11 में यह वैकल्पिक कर दिया गया)।"
      },
      {
        "id": "arr-h5",
        "question": "Why is traversing a 2D matrix row-by-row (mat[i][j]) drastically faster than column-by-column (mat[j][i])?",
        "questionHindi": "2D मैट्रिक्स को पंक्ति अनुसार (mat[i][j]) पढ़ना कॉलम अनुसार (mat[j][i]) पढ़ने से बहुत तेज क्यों होता है?",
        "options": [
          "Spatial Locality and CPU Cache Lines: contiguous memory loads into fast CPU cache; column traversal causes constant cache misses",
          "C compilers only support row loops",
          "Columns take double RAM",
          "Rows are sorted automatically"
        ],
        "correctIndex": 0,
        "explanation": "Row-major layout matches spatial cache line loading, maximizing cache hits.",
        "explanationHindi": "मेमोरी में लगातार होने से सीपीयू कैश (CPU Cache) का पूरा फायदा मिलता है और कैश मिस नहीं होते।"
      },
      {
        "id": "arr-h6",
        "question": "Why is 'strncpy()' safer than 'strcpy()'?",
        "questionHindi": "'strcpy()' की तुलना में 'strncpy()' अधिक सुरक्षित क्यों है?",
        "options": [
          "It accepts a maximum byte count parameter 'n' to prevent destination buffer overflow",
          "It automatically encrypts strings",
          "It is 5x faster",
          "It converts text to uppercase"
        ],
        "correctIndex": 0,
        "explanation": "strncpy(dest, src, n) caps the copy length to prevent buffer overflow.",
        "explanationHindi": "यह अधिकतम 'n' अक्षरों की सीमा तय करता है जिससे डेस्टिनेशन बफर ओवरफ्लो नहीं होता।"
      },
      {
        "id": "arr-h7",
        "question": "What does strcmp(str1, str2) return when str1 is lexicographically less than str2?",
        "questionHindi": "जब str1 वर्णमाला क्रम में str2 से छोटी होती है, तो strcmp(str1, str2) क्या लौटाता है?",
        "options": [
          "A negative integer (< 0)",
          "0",
          "A positive integer (> 0)",
          "false"
        ],
        "correctIndex": 0,
        "explanation": "strcmp returns < 0 if str1 < str2, 0 if str1 == str2, and > 0 if str1 > str2.",
        "explanationHindi": "एक ऋणात्मक संख्या (< 0) लौटाता है।"
      },
      {
        "id": "arr-h8",
        "question": "What is the mathematical condition for Matrix Multiplication (A * B) to be valid?",
        "questionHindi": "दो मैट्रिसेस (A * B) के गुणा के लिए क्या गणितीय शर्त अनिवार्य है?",
        "options": [
          "The number of Columns in Matrix A must strictly equal the number of Rows in Matrix B",
          "Both matrices must be square",
          "Both must have identical dimensions",
          "All elements must be positive"
        ],
        "correctIndex": 0,
        "explanation": "Columns of A must equal Rows of B; resulting matrix has dimensions Rows_A x Cols_B.",
        "explanationHindi": "मैट्रिक्स A के कॉलमों की संख्या मैट्रिक्स B की पंक्तियों के बिल्कुल बराबर होनी चाहिए।"
      },
      {
        "id": "arr-h9",
        "question": "What is the time complexity of multiplying two N x N square matrices using standard nested loops?",
        "questionHindi": "मानक नेस्टेड लूप्स द्वारा दो N x N मैट्रिसेस के गुणा की टाइम कॉम्प्लेक्सिटी क्या होती है?",
        "options": [
          "O(N^3)",
          "O(N^2)",
          "O(N log N)",
          "O(N)"
        ],
        "correctIndex": 0,
        "explanation": "Standard 3 nested loops (i, j, k) for N x N matrix multiplication require O(N^3) time.",
        "explanationHindi": "तीन नेस्टेड लूप्स चलने के कारण समय जटिलता O(N^3) होती है।"
      },
      {
        "id": "arr-h10",
        "question": "In multidimensional array parameter declarations, which dimension size CAN be omitted in C?",
        "questionHindi": "फंक्शन में 2D ऐरे पैरामीटर पास करते समय कौन-सा आयाम खाली छोड़ा जा सकता है?",
        "options": [
          "Only the FIRST dimension (e.g. void func(int mat[][4]))",
          "Only the second dimension",
          "Both dimensions",
          "Neither dimension can be omitted"
        ],
        "correctIndex": 0,
        "explanation": "Compiler needs column width for pointer arithmetic step calculation: int mat[][4] is valid.",
        "explanationHindi": "केवल पहला आयाम (Rows) छोड़ा जा सकता है; कॉलम की चौड़ाई देना अनिवार्य है।"
      },
      {
        "id": "arr-h11",
        "question": "What is the output of the following pointer expression on an array: *(arr + 3)?",
        "questionHindi": "ऐरे पर पॉइंटर एक्सप्रेशन *(arr + 3) का मान किसके बिल्कुल बराबर होता है?",
        "options": [
          "arr[3]",
          "arr[0] + 3",
          "&arr[3]",
          "3"
        ],
        "correctIndex": 0,
        "explanation": "Array indexing arr[i] is syntactically defined as *(arr + i).",
        "explanationHindi": "*(arr + 3) बिल्कुल arr[3] के समान होता है (इंडेक्स 3 का मान)।"
      },
      {
        "id": "arr-h12",
        "question": "Can negative array indexing ever be valid in C (e.g. p[-1])?",
        "questionHindi": "क्या C में नकारात्मक इंडेक्सिंग (जैसे p[-1]) कभी मान्य हो सकती है?",
        "options": [
          "Yes, if 'p' is a pointer pointing into an array past index 0 (e.g. int *p = &arr[2]; p[-1] accesses arr[1])",
          "No, negative indices cause compilation error",
          "Negative index accesses from end of array like Python",
          "Only in C++"
        ],
        "correctIndex": 0,
        "explanation": "p[-1] means *(p - 1); valid if p points after index 0.",
        "explanationHindi": "हाँ, यदि पॉइंटर ऐरे के बीच में हो, तो p[-1] पीछे वाले तत्व को एक्सेस कर सकता है।"
      },
      {
        "id": "arr-h13",
        "question": "What is the worst-case time complexity of the Bubble Sort algorithm on an array of size N?",
        "questionHindi": "N तत्वों के ऐरे पर बबल सॉर्ट की वर्स्ट-केस (Worst-case) टाइम कॉम्प्लेक्सिटी क्या होती है?",
        "options": [
          "O(N^2)",
          "O(N log N)",
          "O(N)",
          "O(1)"
        ],
        "correctIndex": 0,
        "explanation": "In worst case (reverse sorted array), bubble sort makes N*(N-1)/2 comparisons: O(N^2).",
        "explanationHindi": "उल्टे क्रम में होने पर बबल सॉर्ट को O(N^2) समय लगता है।"
      },
      {
        "id": "arr-h14",
        "question": "How can Bubble Sort be optimized to achieve O(N) best-case time complexity on an already sorted array?",
        "questionHindi": "पहले से सॉर्ट किए गए ऐरे पर बबल सॉर्ट को O(N) में पूरा करने के लिए क्या ऑप्टिमाइजेशन किया जाता है?",
        "options": [
          "Use a 'swapped' boolean flag; if a full pass completes with 0 swaps, break out of the loop early",
          "Divide array in half",
          "Run backwards",
          "Use recursion"
        ],
        "correctIndex": 0,
        "explanation": "If no swaps occurred in a pass, the array is already sorted and sorting terminates early.",
        "explanationHindi": "एक फ्लैग (swapped) रखकर; यदि किसी राउंड में कोई अदला-बदली न हो तो लूप को तुरंत रोक देना।"
      },
      {
        "id": "arr-h15",
        "question": "What is the time complexity of Binary Search on a sorted array of N elements?",
        "questionHindi": "सॉर्ट किए गए N तत्वों पर बाइनरी सर्च की टाइम कॉम्प्लेक्सिटी क्या होती है?",
        "options": [
          "O(log N)",
          "O(N)",
          "O(N^2)",
          "O(1)"
        ],
        "correctIndex": 0,
        "explanation": "Binary search halves the search space each step: log2(N) steps = O(log N).",
        "explanationHindi": "हर कदम पर खोज का क्षेत्र आधा होने के कारण O(log N) समय लगता है।"
      },
      {
        "id": "arr-h16",
        "question": "What is an Array of Pointers to Strings (char *names[]) useful for compared to a 2D char array (char names[][20])?",
        "questionHindi": "2D चार ऐरे की तुलना में पॉइंटर्स के ऐरे (char *names[]) का क्या बड़ा लाभ है?",
        "options": [
          "Prevents wasting memory on fixed row widths for short strings (Jagged array memory efficiency)",
          "It is 10x slower",
          "Strings cannot be printed",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Pointer arrays point to variable-length string literals without fixed rectangular padding.",
        "explanationHindi": "अलग-अलग लंबाई की स्ट्रिंग्स के लिए खाली जगह बर्बाद नहीं होती (मेमोरी की बचत)।"
      },
      {
        "id": "arr-h17",
        "question": "What is the memory size of: char str[] = \"Code\";?",
        "questionHindi": "char str[] = \"Code\"; का मेमोरी आकार (sizeof) कितना होगा?",
        "options": [
          "5 bytes (4 letters + 1 null terminator '\\0')",
          "4 bytes",
          "8 bytes",
          "1 byte"
        ],
        "correctIndex": 0,
        "explanation": "'C','o','d','e' + '\\0' occupies 5 bytes in memory.",
        "explanationHindi": "4 अक्षर + 1 नल कैरेक्टर ('\\0') = कुल 5 बाइट्स।"
      },
      {
        "id": "arr-h18",
        "question": "What is the difference between: char a[] = \"Hello\"; and char *p = \"Hello\";?",
        "questionHindi": "char a[] = \"Hello\"; और char *p = \"Hello\"; में क्या महत्वपूर्ण अंतर है?",
        "options": [
          "'a[]' is a modifiable array on the stack; '*p' points to a read-only string literal in the text segment (modifying p[0] causes crash)",
          "Both are modifiable",
          "'*p' is stored on heap",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "String literals are read-only; modifying char* literal pointer causes Segmentation Fault.",
        "explanationHindi": "a[] स्टैक पर परिवर्तनीय ऐरे है; *p केवल पढ़ने योग्य लिटरल की ओर इशारा करता है जिसे बदलना क्रैश करेगा।"
      },
      {
        "id": "arr-h19",
        "question": "What is the result of expression: 2[arr] in C?",
        "questionHindi": "C भाषा में एक्सप्रेशन 2[arr] का क्या मान होगा?",
        "options": [
          "Exactly identical to arr[2] (because both translate to *(2 + arr) == *(arr + 2))",
          "Syntax error",
          "Multiplies array by 2",
          "Accesses index 0 twice"
        ],
        "correctIndex": 0,
        "explanation": "Array subscripting is commutative: arr[i] == *(arr + i) == *(i + arr) == i[arr].",
        "explanationHindi": "यह arr[2] के बिल्कुल समान है क्योंकि दोनों का अर्थ *(arr + 2) ही होता है।"
      },
      {
        "id": "arr-h20",
        "question": "What does the function 'strtok()' in <string.h> do?",
        "questionHindi": "<string.h> में 'strtok()' फंक्शन क्या कार्य करता है?",
        "options": [
          "Splits a string into a sequence of tokens separated by specified delimiter characters",
          "Calculates string checksum",
          "Converts string to uppercase",
          "Encrypts string"
        ],
        "correctIndex": 0,
        "explanation": "strtok breaks strings into tokens based on delimiters by replacing delimiters with '\\0'.",
        "explanationHindi": "निर्धारित विभाजक (Delimiters) के आधार पर स्ट्रिंग को छोटे-छोटे टुकड़ों (Tokens) में तोड़ता है।"
      }
    ]
  },
  "pointer": {
    "easy": [
      {
        "id": "ptr-e1",
        "question": "What is a Pointer in C?",
        "questionHindi": "C भाषा में पॉइंटर (Pointer) क्या होता है?",
        "options": [
          "A variable that stores the memory address of another variable",
          "A variable that only stores decimal fractions",
          "A special keyboard key",
          "A monitor cursor position"
        ],
        "correctIndex": 0,
        "explanation": "A pointer variable holds the direct hexadecimal memory address of another variable in RAM.",
        "explanationHindi": "एक ऐसा वेरिएबल जो किसी दूसरे वेरिएबल का मेमोरी एड्रेस (पता) स्टोर करता है।"
      },
      {
        "id": "ptr-e2",
        "question": "Which operator is used to obtain the Memory Address of a variable in C?",
        "questionHindi": "किसी वेरिएबल का मेमोरी एड्रेस (पता) प्राप्त करने के लिए कौन-सा ऑपरेटर उपयोग होता है?",
        "options": [
          "& (Address-of operator)",
          "* (Asterisk)",
          "-> (Arrow)",
          "% (Modulus)"
        ],
        "correctIndex": 0,
        "explanation": "& (ampersand) is the address-of operator.",
        "explanationHindi": "& (Address-of) ऑपरेटर किसी वेरिएबल का मेमोरी पता लौटाता है।"
      },
      {
        "id": "ptr-e3",
        "question": "Which operator is used to access the Value at the address pointed to by a pointer (Dereference)?",
        "questionHindi": "पॉइंटर द्वारा इंगित पते पर मौजूद मान को प्राप्त करने (Dereference) के लिए कौन-सा ऑपरेटर है?",
        "options": [
          "* (Dereference / Indirection operator)",
          "& (Address-of)",
          ". (Dot)",
          "# (Hash)"
        ],
        "correctIndex": 0,
        "explanation": "* (asterisk) dereferences a pointer to access the value at the target memory location.",
        "explanationHindi": "* (डिरिफ्रेंस ऑपरेटर) पॉइंटर के पते पर मौजूद वास्तविक डेटा को पढ़ता या बदलता है।"
      },
      {
        "id": "ptr-e4",
        "question": "How do you declare a pointer to an integer named 'ptr' in C?",
        "questionHindi": "C में 'ptr' नाम का इंटीजर पॉइंटर कैसे घोषित किया जाता है?",
        "options": [
          "int *ptr;",
          "int ptr*;",
          "pointer int ptr;",
          "int &ptr;"
        ],
        "correctIndex": 0,
        "explanation": "int *ptr; declares ptr as a pointer to an integer.",
        "explanationHindi": "int *ptr; पूर्णांक पॉइंटर की मानक घोषणा है।"
      },
      {
        "id": "ptr-e5",
        "question": "If int x = 25; int *p = &x; what does '*p' evaluate to?",
        "questionHindi": "यदि int x = 25; int *p = &x; हो, तो '*p' का मान क्या होगा?",
        "options": [
          "25 (the value of x)",
          "The memory address of x",
          "0",
          "NULL"
        ],
        "correctIndex": 0,
        "explanation": "*p dereferences the address of x and evaluates to x's value (25).",
        "explanationHindi": "*p उस पते पर रखी x की वैल्यू यानी 25 को दर्शाएगा।"
      },
      {
        "id": "ptr-e6",
        "question": "What is a NULL Pointer in C?",
        "questionHindi": "C भाषा में NULL पॉइंटर क्या होता है?",
        "options": [
          "A pointer explicitly assigned to point to nothing / address 0 ((void *)0)",
          "A broken corrupted pointer",
          "A pointer containing random garbage",
          "A pointer to the screen"
        ],
        "correctIndex": 0,
        "explanation": "A NULL pointer does not point to any valid object or function.",
        "explanationHindi": "एक ऐसा पॉइंटर जो किसी भी मान्य मेमोरी पते की ओर इशारा नहीं करता (पता 0)।"
      },
      {
        "id": "ptr-e7",
        "question": "What is a 'Wild Pointer' in C?",
        "questionHindi": "C भाषा में 'वाइल्ड पॉइंटर' (Wild Pointer) किसे कहते हैं?",
        "options": [
          "An uninitialized pointer variable containing a random unpredictable garbage address",
          "A pointer that points to animals",
          "A pointer declared inside a loop",
          "A pointer that changes types"
        ],
        "correctIndex": 0,
        "explanation": "An uninitialized pointer holds random memory garbage; dereferencing it causes crashes.",
        "explanationHindi": "बिना इनिशियलाइज किया गया पॉइंटर जो किसी भी अज्ञात कचरा पते की ओर इशारा करता है।"
      },
      {
        "id": "ptr-e8",
        "question": "What is a 'Dangling Pointer' in C?",
        "questionHindi": "C में 'डैंगलिंग पॉइंटर' (Dangling Pointer) क्या होता है?",
        "options": [
          "A pointer that continues to point to a memory location that has already been deallocated or freed",
          "A pointer hanging in infinite loop",
          "A pointer to another pointer",
          "A NULL pointer"
        ],
        "correctIndex": 0,
        "explanation": "A dangling pointer points to memory that was deallocated (via free() or popped stack).",
        "explanationHindi": "वह पॉइंटर जो उस मेमोरी की ओर इशारा करता रहता है जिसे पहले ही डिलीट/मुक्त किया जा चुका है।"
      },
      {
        "id": "ptr-e9",
        "question": "What is a 'Pointer to Pointer' (Double Pointer) in C?",
        "questionHindi": "C में डबल पॉइंटर (Pointer to Pointer) क्या होता है?",
        "options": [
          "A pointer that stores the memory address of another pointer variable (e.g. int **pptr;)",
          "Two pointers added together",
          "A pointer to a 2D array",
          "A pointer twice as large in bytes"
        ],
        "correctIndex": 0,
        "explanation": "A double pointer holds the address of a pointer variable.",
        "explanationHindi": "एक ऐसा पॉइंटर जो किसी दूसरे पॉइंटर वेरिएबल का मेमोरी एड्रेस स्टोर करता है।"
      },
      {
        "id": "ptr-e10",
        "question": "What is the difference between Call by Value and Call by Reference (Address) in C?",
        "questionHindi": "कॉल बाय वैल्यू और कॉल बाय रेफरेंस में क्या अंतर है?",
        "options": [
          "Call by Value passes copies (caller variables unaffected); Call by Reference passes pointers so the function can directly modify caller variables",
          "Call by Value is for pointers only",
          "Call by Reference is in Python only",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "C natively passes by value; passing pointers simulates call by reference to modify originals.",
        "explanationHindi": "कॉल बाय वैल्यू कॉपी भेजता है; कॉल बाय रेफरेंस पॉइंटर भेजकर मूल वेरिएबल्स को बदलने की अनुमति देता है।"
      },
      {
        "id": "ptr-e11",
        "question": "In the classic swap function 'void swap(int *a, int *b)', how are variables swapped in main()?",
        "questionHindi": "swap(&x, &y) फंक्शन में पॉइंटर्स के जरिए x और y का मान कैसे बदला जाता है?",
        "options": [
          "int temp = *a; *a = *b; *b = temp;",
          "int temp = a; a = b; b = temp;",
          "a = b;",
          "*a = &b;"
        ],
        "correctIndex": 0,
        "explanation": "Dereferencing *a and *b directly swaps the values at x and y's memory locations.",
        "explanationHindi": "temp = *a; *a = *b; *b = temp; द्वारा सीधे मूल पतों पर रखे मान बदल दिए जाते हैं।"
      },
      {
        "id": "ptr-e12",
        "question": "What is the size of an 'int*' pointer versus a 'char*' pointer on a 64-bit operating system?",
        "questionHindi": "64-बिट सिस्टम पर 'int*' और 'char*' पॉइंटर्स के आकार में क्या अंतर होता है?",
        "options": [
          "Both are exactly 8 bytes (all memory addresses on 64-bit systems are 64 bits)",
          "int* is 4 bytes; char* is 1 byte",
          "int* is 8 bytes; char* is 2 bytes",
          "char* is larger"
        ],
        "correctIndex": 0,
        "explanation": "All pointers store addresses; on 64-bit architectures, every pointer is 8 bytes regardless of type.",
        "explanationHindi": "दोनों का आकार ठीक 8 बाइट्स होता है क्योंकि 64-बिट में सभी मेमोरी पते 8 बाइट्स के होते हैं।"
      },
      {
        "id": "ptr-e13",
        "question": "What does a 'void*' pointer represent in C?",
        "questionHindi": "C भाषा में 'void*' पॉइंटर क्या होता है?",
        "options": [
          "A generic pointer that can point to any data type without type-specific awareness",
          "A broken pointer",
          "A pointer to zero",
          "A pointer that takes zero bytes"
        ],
        "correctIndex": 0,
        "explanation": "void* is a generic raw memory address pointer, returned by functions like malloc().",
        "explanationHindi": "एक जेनेरिक (सामान्य) पॉइंटर जो किसी भी डेटा प्रकार के मेमोरी पते को रख सकता है।"
      },
      {
        "id": "ptr-e14",
        "question": "Can you directly dereference a 'void*' pointer (e.g. *vptr) without typecasting?",
        "questionHindi": "क्या बिना टाइपकास्ट किए 'void*' पॉइंटर को सीधे डिरिफ्रेंस (*vptr) किया जा सकता है?",
        "options": [
          "No, compilation error: the compiler has no knowledge of how many bytes to read or what type it is",
          "Yes, always",
          "Only for integers",
          "Only in GCC"
        ],
        "correctIndex": 0,
        "explanation": "Compiler cannot know the target object's size; void* must be cast to a concrete type pointer first.",
        "explanationHindi": "नहीं, कम्पाइलर को पता नहीं होता कि कितने बाइट्स पढ़ने हैं; पहले टाइपकास्ट करना अनिवार्य है।"
      },
      {
        "id": "ptr-e15",
        "question": "If 'ptr' points to arr[0], what element does '*(ptr + 2)' access?",
        "questionHindi": "यदि ptr ऐरे के पहले तत्व (arr[0]) पर है, तो '*(ptr + 2)' किसे एक्सेस करेगा?",
        "options": [
          "arr[2]",
          "arr[0] + 2",
          "arr[3]",
          "arr[1]"
        ],
        "correctIndex": 0,
        "explanation": "Pointer arithmetic offsets by element size; ptr + 2 points to arr[2].",
        "explanationHindi": "यह arr[2] (तीसरे तत्व) को एक्सेस करेगा।"
      },
      {
        "id": "ptr-e16",
        "question": "What happens when an integer pointer 'ptr' is incremented using 'ptr++'?",
        "questionHindi": "जब इंटीजर पॉइंटर (int *ptr) पर 'ptr++' किया जाता है, तो मेमोरी एड्रेस कितना आगे बढ़ता है?",
        "options": [
          "Advances by sizeof(int) bytes (typically 4 bytes), NOT by 1 byte",
          "Advances by strictly 1 byte",
          "Advances by 8 bytes always",
          "Does not advance"
        ],
        "correctIndex": 0,
        "explanation": "Pointer arithmetic scales by sizeof(type); ptr++ adds sizeof(*ptr) to the address.",
        "explanationHindi": "एड्रेस 1 बाइट नहीं बल्कि उस डेटा टाइप के आकार (int के लिए 4 बाइट्स) आगे बढ़ता है।"
      },
      {
        "id": "ptr-e17",
        "question": "Can you perform addition between TWO pointers in C (e.g. ptr1 + ptr2)?",
        "questionHindi": "क्या C में दो पॉइंटर्स को आपस में जोड़ा जा सकता है (ptr1 + ptr2)?",
        "options": [
          "No, adding two pointers is completely meaningless and is a compilation error in C",
          "Yes, it adds the memory addresses",
          "Only for char pointers",
          "Only in 64-bit systems"
        ],
        "correctIndex": 0,
        "explanation": "Adding two memory addresses makes no sense; pointer addition is forbidden.",
        "explanationHindi": "नहीं, दो मेमोरी पतों को जोड़ना अर्थहीन है और C में सिंटेक्स एरर देता है।"
      },
      {
        "id": "ptr-e18",
        "question": "Can you subtract two pointers that point to elements of the same array (ptr2 - ptr1)?",
        "questionHindi": "क्या एक ही ऐरे के दो पॉइंटर्स को आपस में घटाया जा सकता है (ptr2 - ptr1)?",
        "options": [
          "Yes, it returns the count of elements between them (of type ptrdiff_t)",
          "No, subtraction is illegal",
          "It gives byte address sum",
          "It deletes the elements"
        ],
        "correctIndex": 0,
        "explanation": "Subtracting two pointers to the same array yields the number of elements between them.",
        "explanationHindi": "हाँ, यह उनके बीच मौजूद तत्वों की संख्या (ptrdiff_t) लौटाता है।"
      },
      {
        "id": "ptr-e19",
        "question": "What is the relationship between an array name 'arr' and pointers in C?",
        "questionHindi": "C में ऐरे नाम 'arr' और पॉइंटर्स के बीच क्या संबंध होता है?",
        "options": [
          "The array name acts as a constant pointer to its first element (arr == &arr[0])",
          "Array name is a variable that can be reassigned",
          "There is no relationship",
          "Array name is a void pointer"
        ],
        "correctIndex": 0,
        "explanation": "An array name acts as a constant pointer to its base address &arr[0].",
        "explanationHindi": "ऐरे का नाम अपने पहले तत्व के पते (&arr[0]) के स्थिर पॉइंटर की तरह काम करता है।"
      },
      {
        "id": "ptr-e20",
        "question": "How do you safely avoid a Dangling Pointer after calling free(ptr)?",
        "questionHindi": "free(ptr) कॉल करने के बाद डैंगलिंग पॉइंटर से बचने का सबसे सुरक्षित तरीका क्या है?",
        "options": [
          "Immediately assign ptr = NULL; after freeing",
          "Delete the source file",
          "Turn off computer",
          "Declare ptr again"
        ],
        "correctIndex": 0,
        "explanation": "Setting ptr = NULL guarantees that any subsequent check (if (ptr != NULL)) will detect it.",
        "explanationHindi": "मेमोरी खाली करते ही तुरंत 'ptr = NULL;' कर देना चाहिए ताकि वह अमान्य पते पर न रहे।"
      }
    ],
    "hard": [
      {
        "id": "ptr-h1",
        "question": "What is the difference between 'int *arr[5]' and 'int (*ptr)[5]' in C?",
        "questionHindi": "C में 'int *arr[5]' और 'int (*ptr)[5]' में क्या बड़ा अंतर है?",
        "options": [
          "'int *arr[5]' is an array of 5 integer pointers; 'int (*ptr)[5]' is a pointer to an array of 5 integers",
          "Both are identical",
          "'int (*ptr)[5]' is an array of pointers",
          "Neither is valid syntax"
        ],
        "correctIndex": 0,
        "explanation": "Brackets bind tighter than *; parentheses (*ptr)[5] make ptr a pointer to an array of 5 ints.",
        "explanationHindi": "int *arr[5] पाँच पॉइंटर्स का ऐरे है; int (*ptr)[5] पाँच पूर्णांकों के एक पूरे ऐरे का पॉइंटर है।"
      },
      {
        "id": "ptr-h2",
        "question": "What is a Function Pointer in C and how is it declared for a function returning int and taking two ints?",
        "questionHindi": "फंक्शन पॉइंटर क्या है और int func(int, int) के लिए इसे कैसे घोषित किया जाता है?",
        "options": [
          "int (*func_ptr)(int, int);",
          "int *func_ptr(int, int);",
          "func_ptr*(int, int);",
          "int func_ptr*(int, int);"
        ],
        "correctIndex": 0,
        "explanation": "int (*func_ptr)(int, int) holds the entry memory address of an executable function.",
        "explanationHindi": "int (*func_ptr)(int, int); कोड मेमोरी में फंक्शन का निष्पादन पता स्टोर करता है।"
      },
      {
        "id": "ptr-h3",
        "question": "What is the 'Strict Aliasing Rule' in C99 regarding pointer types?",
        "questionHindi": "C99 में पॉइंटर टाइप्स से संबंधित 'स्ट्रिक्ट एलियासिंग नियम' क्या है?",
        "options": [
          "Two pointers of different types (e.g. int* and float*) are assumed not to point to the same memory location, enabling aggressive compiler optimization",
          "Pointers must have strict English names",
          "Pointers cannot point to structs",
          "Aliasing is strictly forbidden for chars"
        ],
        "correctIndex": 0,
        "explanation": "Strict aliasing permits compilers to optimize assuming incompatible types do not alias the same memory.",
        "explanationHindi": "कम्पाइलर यह मानकर ऑप्टिमाइज़ करता है कि अलग-अलग टाइप के दो पॉइंटर्स एक ही मेमोरी को नहीं दर्शाते।"
      },
      {
        "id": "ptr-h4",
        "question": "Why is 'char*' allowed to alias any other data type pointer without violating the strict aliasing rule?",
        "questionHindi": "'char*' को स्ट्रिक्ट एलियासिंग नियम तोड़े बिना किसी भी प्रकार की मेमोरी पढ़ने की अनुमति क्यों है?",
        "options": [
          "ISO C explicitly permits character types (char*, unsigned char*) to inspect the raw byte representation of any object",
          "char is 4 bytes",
          "char has no pointers",
          "It is a compiler bug"
        ],
        "correctIndex": 0,
        "explanation": "C standard explicitly carves out an exception for character types to allow byte-level inspection.",
        "explanationHindi": "क्योंकि C मानक स्पष्ट अनुमति देता है कि char* किसी भी ऑब्जेक्ट की कच्ची बाइट्स को देख सकता है।"
      },
      {
        "id": "ptr-h5",
        "question": "What is 'Memory Endianness' and how can a pointer verify whether a machine is Little Endian or Big Endian?",
        "questionHindi": "मेमोरी एंडियननेस क्या है और पॉइंटर से लिटल-एंडियन या बिग-एंडियन की जांच कैसे की जाती है?",
        "options": [
          "int x = 1; char *c = (char*)&x; if (*c == 1) it is Little Endian (least significant byte stored at lowest address)",
          "By checking sizeof(int)",
          "By checking if float is 4 bytes",
          "By running a loop"
        ],
        "correctIndex": 0,
        "explanation": "Little Endian stores the lowest byte (0x01) at the lowest memory address.",
        "explanationHindi": "int x = 1; का char* बनाकर यदि *c == 1 मिले तो मशीन लिटल-एंडियन (Little Endian) है।"
      },
      {
        "id": "ptr-h6",
        "question": "Why does attempting to modify a string literal via a pointer cause a Segmentation Fault (e.g. char *s = \"hello\"; s[0] = 'H';)?",
        "questionHindi": "char *s = \"hello\"; s[0] = 'H'; करने पर सेगमेंटेशन फॉल्ट (Crash) क्यों आता है?",
        "options": [
          "String literals are stored in the Read-Only Data/Text Segment (.rodata) of process memory; writing to it triggers a CPU hardware protection fault",
          "The letter 'H' is too large",
          "Pointers cannot index arrays",
          "s is a NULL pointer"
        ],
        "correctIndex": 0,
        "explanation": "String literals are placed in read-only pages; modifying them causes an OS SIGSEGV signal.",
        "explanationHindi": "स्ट्रिंग लिटरल्स केवल पढ़ने योग्य (.rodata) मेमोरी में होते हैं; उन पर लिखना सीपीयू क्रैश कर देता है।"
      },
      {
        "id": "ptr-h7",
        "question": "Why must you pass a Pointer to a Pointer (Double Pointer) when a function dynamically allocates memory for the caller?",
        "questionHindi": "फंक्शन द्वारा कॉलर के लिए डायनामिक मेमोरी आवंटित करते समय डबल पॉइंटर (int **p) क्यों पास करना पड़ता है?",
        "options": [
          "In C, all arguments are passed by value; to modify the caller's pointer variable itself, you must pass its address (&ptr)",
          "malloc requires double pointers",
          "Double pointers allocate twice as much RAM",
          "Single pointers cannot hold addresses"
        ],
        "correctIndex": 0,
        "explanation": "To change what a caller's pointer points to inside a helper function, you must pass the pointer's address.",
        "explanationHindi": "क्योंकि पॉइंटर के अपने पते को बदलने के लिए उसका भी पता (डबल पॉइंटर) पास करना अनिवार्य है।"
      },
      {
        "id": "ptr-h8",
        "question": "What is the output of the following pointer code?\nint a[] = {10, 20, 30, 40};\nint *p = a;\nprintf(\"%d \", *p++);\nprintf(\"%d\", *p);",
        "questionHindi": "इस कोड का आउटपुट क्या होगा?\nint a[] = {10, 20, 30, 40}; int *p = a; printf(\"%d \", *p++); printf(\"%d\", *p);",
        "options": [
          "10 20",
          "20 20",
          "11 20",
          "10 10"
        ],
        "correctIndex": 0,
        "explanation": "*p++ dereferences current value (10) first, then increments pointer 'p' to point to next element (20): '10 20'.",
        "explanationHindi": "*p++ पहले पुराना मान (10) प्रिंट करेगा, फिर पॉइंटर आगे बढ़कर a[1] (20) पर पहुँच जाएगा: '10 20'।"
      },
      {
        "id": "ptr-h9",
        "question": "What does (*p)++ do compared to *p++?",
        "questionHindi": "(*p)++ और *p++ में क्या अंतर होता है?",
        "options": [
          "(*p)++ increments the VALUE at the memory address pointed to; *p++ advances the POINTER address to the next element",
          "Both are identical",
          "(*p)++ advances the pointer by 2 bytes",
          "(*p)++ causes syntax error"
        ],
        "correctIndex": 0,
        "explanation": "Parentheses enforce dereferencing first; (*p)++ increments the actual integer data value.",
        "explanationHindi": "(*p)++ उस पते पर रखी संख्या को बढ़ाता है; जबकि *p++ पॉइंटर के पते को आगे खिसकाता है।"
      },
      {
        "id": "ptr-h10",
        "question": "What does ++*p do in C?",
        "questionHindi": "C में ++*p क्या कार्य करता है?",
        "options": [
          "Dereferences the pointer and increments the pointed-to value (pre-increment of value)",
          "Increments pointer address then dereferences",
          "Syntax error",
          "Squares the pointer"
        ],
        "correctIndex": 0,
        "explanation": "Unary operators associate Right-to-Left: *p is dereferenced, then its value is pre-incremented.",
        "explanationHindi": "दाएँ से बाएँ प्राथमिकता के कारण पहले *p से मान मिलेगा फिर वह मान 1 बढ़ जाएगा।"
      },
      {
        "id": "ptr-h11",
        "question": "What does *++p do in C?",
        "questionHindi": "C में *++p क्या कार्य करता है?",
        "options": [
          "Advances the pointer to the next element FIRST, then dereferences and returns that new element's value",
          "Increments the current value",
          "Syntax error",
          "Doubles the pointer"
        ],
        "correctIndex": 0,
        "explanation": "++p advances the pointer address first, then * dereferences the new address.",
        "explanationHindi": "पहले पॉइंटर अगले तत्व के पते पर जाता है, फिर वहाँ का मान निकालता है।"
      },
      {
        "id": "ptr-h12",
        "question": "What is 'Memory Alignment' and why can misaligned pointer dereferencing crash on RISC architectures?",
        "questionHindi": "मेमोरी अलाइनमेंट क्या है और गैर-अलाइन पॉइंटर को डिरिफ्रेंस करने पर क्रैश क्यों हो सकता है?",
        "options": [
          "CPUs read memory in word-sized chunks (e.g. 4 or 8 bytes); accessing an int at an odd address causes a hardware Bus Error (SIGBUS)",
          "Misaligned pointers delete RAM",
          "Pointers must be sorted in alphabetical order",
          "It only applies to hard disks"
        ],
        "correctIndex": 0,
        "explanation": "Processors require types to be aligned at multiples of their size; misaligned access triggers hardware exceptions.",
        "explanationHindi": "हार्डवेयर 4 या 8 के गुणकों में डेटा पढ़ता है; गलत पते से पढ़ने पर बस एरर (SIGBUS) क्रैश होता है।"
      },
      {
        "id": "ptr-h13",
        "question": "What is the difference between NULL, '\\0', and 0 in C?",
        "questionHindi": "C भाषा में NULL, '\\0', और 0 में क्या वैचारिक अंतर है?",
        "options": [
          "NULL is a pointer constant ((void*)0); '\\0' is a character literal with ASCII value 0; 0 is an integer literal 0",
          "All three have completely different binary bit patterns in RAM",
          "NULL is for floats; '\\0' is for strings; 0 is for doubles",
          "There is zero difference"
        ],
        "correctIndex": 0,
        "explanation": "All evaluate to 0, but they represent different types: pointer, character, and integer respectively.",
        "explanationHindi": "NULL पॉइंटर स्थिरांक है, '\\0' कैरेक्टर लिटरल है, और 0 एक पूर्णांक है (यद्यपि तीनों का मान 0 है)।"
      },
      {
        "id": "ptr-h14",
        "question": "What does 'ptrdiff_t' represent in the C standard library (<stddef.h>)?",
        "questionHindi": "<stddef.h> में 'ptrdiff_t' क्या दर्शाता है?",
        "options": [
          "A signed integer type used to represent the result of subtracting two pointers",
          "An unsigned byte count",
          "A floating-point address",
          "A time delay in pointer operations"
        ],
        "correctIndex": 0,
        "explanation": "ptrdiff_t is the signed integer type returned when subtracting two pointers.",
        "explanationHindi": "दो पॉइंटर्स को आपस में घटाने पर प्राप्त होने वाला साइन्ड पूर्णांक डेटा टाइप।"
      },
      {
        "id": "ptr-h15",
        "question": "Can two pointers pointing to DIFFERENT unrelated arrays be safely subtracted or compared with '<' in C?",
        "questionHindi": "क्या दो अलग-अलग ऐरे के पॉइंटर्स की आपस में तुलना (<) या घटाव किया जा सकता है?",
        "options": [
          "No, relational comparisons (<, >) and subtraction between pointers to different objects is Undefined Behavior in ISO C",
          "Yes, always works",
          "Only on Windows",
          "Only if types match"
        ],
        "correctIndex": 0,
        "explanation": "C standard states pointer comparisons (<, <=, >, >=) are only valid within the same array or one past the end.",
        "explanationHindi": "नहीं, अलग-अलग ऐरे के पॉइंटर्स की तुलना अपरिभाषित व्यवहार (Undefined Behavior) होती है।"
      },
      {
        "id": "ptr-h16",
        "question": "What is a 'Callback Function' implemented using function pointers?",
        "questionHindi": "फंक्शन पॉइंटर्स द्वारा लागू किया जाने वाला 'कॉल Mosca' (Callback Function) क्या है?",
        "options": [
          "A function passed as a pointer argument to another function (e.g. qsort comparison function) to be called back at a specific moment",
          "A function that calls itself recursively",
          "A function that rings a phone",
          "A function that restarts main()"
        ],
        "correctIndex": 0,
        "explanation": "Function pointers enable passing executable routines into libraries (like custom comparator in qsort).",
        "explanationHindi": "किसी दूसरे फंक्शन में पैरामीटर के रूप में भेजा जाने वाला फंक्शन जिसे जरूरत पड़ने पर कॉल किया जाता है।"
      },
      {
        "id": "ptr-h17",
        "question": "What is the signature of the comparison function required by the C standard library 'qsort()'?",
        "questionHindi": "मानक लाइब्रेरी के 'qsort()' को आवश्यक तुलना फंक्शन का सिग्नेचर क्या होता है?",
        "options": [
          "int (*compar)(const void *, const void *)",
          "void (*compar)(int, int)",
          "bool (*compar)(void *, void *)",
          "int (*compar)(char *, char *)"
        ],
        "correctIndex": 0,
        "explanation": "qsort expects int (*compar)(const void *a, const void *b) returning <0, 0, or >0.",
        "explanationHindi": "int (*compar)(const void *, const void *) जो दो जेनेरिक पॉइंटर्स की तुलना करता है।"
      },
      {
        "id": "ptr-h18",
        "question": "What is a 'Pointer to Constant Pointer to Constant' in C?",
        "questionHindi": "C भाषा में 'const int * const ptr' क्या दर्शाता है?",
        "options": [
          "A constant pointer where neither the target address can be changed nor the pointed-to integer value modified",
          "A standard pointer",
          "A pointer stored on heap",
          "An invalid declaration"
        ],
        "correctIndex": 0,
        "explanation": "Both the pointer itself and the data it points to are strictly read-only constants.",
        "explanationHindi": "एक ऐसा पॉइंटर जहाँ न तो उसका पता बदला जा सकता है और न ही वहाँ रखा मान बदला जा सकता है।"
      },
      {
        "id": "ptr-h19",
        "question": "What happens if you free a pointer twice in C (Double Free bug)?",
        "questionHindi": "एक ही पॉइंटर को दो बार free() करने पर (Double Free Bug) क्या होता है?",
        "options": [
          "Heap memory corruption leading to crashes, abort traps, and serious remote code execution security exploits",
          "Nothing, free is idempotent",
          "Memory frees twice as fast",
          "The pointer becomes 0"
        ],
        "correctIndex": 0,
        "explanation": "Double-free corrupts internal heap allocators metadata, causing crashes and security vulnerabilities.",
        "explanationHindi": "हीप मेमोरी की आंतरिक संरचना भ्रष्ट हो जाती है, जिससे प्रोग्राम क्रैश होता है और सुरक्षा खतरे बनते हैं।"
      },
      {
        "id": "ptr-h20",
        "question": "What is 'Type Punning' using pointers in C?",
        "questionHindi": "C भाषा में पॉइंटर्स द्वारा 'टाइप पनिंग' (Type Punning) क्या होती है?",
        "options": [
          "Accessing the raw memory bytes of an object of one type through a pointer of a different type",
          "A joke in C syntax",
          "Converting integers to characters",
          "Printing with %p"
        ],
        "correctIndex": 0,
        "explanation": "Type punning reinterprets the bit pattern of one type as another (e.g. viewing float bits as int).",
        "explanationHindi": "किसी एक प्रकार के डेटा की मेमोरी बाइट्स को दूसरे प्रकार के पॉइंटर से सीधे पढ़ना (जैसे फ्लोट की बिट्स को int से देखना)।"
      }
    ]
  },
  "user-defined-data-type": {
    "easy": [
      {
        "id": "udt-e1",
        "question": "Why are User-Defined Data Types needed in C?",
        "questionHindi": "C भाषा में यूजर-डिफाइंड डेटा टाइप्स की आवश्यकता क्यों होती है?",
        "options": [
          "To group related heterogeneous data members of different types together into a single meaningful entity",
          "Because C has no integers",
          "To speed up compiler",
          "To replace pointers"
        ],
        "correctIndex": 0,
        "explanation": "Structures and user types allow creating composite entities like Student, Book, or Employee.",
        "explanationHindi": "अलग-अलग प्रकार के संबंधित डेटा को एक इकाई (जैसे Student, Employee) में संगठित करने के लिए।"
      },
      {
        "id": "udt-e2",
        "question": "Which keyword is used to define a Structure in C?",
        "questionHindi": "C भाषा में स्ट्रक्चर (Structure) बनाने के लिए किस कीवर्ड का उपयोग होता है?",
        "options": [
          "struct",
          "structure",
          "class",
          "record"
        ],
        "correctIndex": 0,
        "explanation": "'struct' keyword defines user-defined structures.",
        "explanationHindi": "'struct' कीवर्ड का उपयोग स्ट्रक्चर परिभाषित करने के लिए किया जाता है।"
      },
      {
        "id": "udt-e3",
        "question": "Which operator is used to access individual members of a structure variable?",
        "questionHindi": "स्ट्रक्चर वेरिएबल के किसी सदस्य (Member) को एक्सेस करने के लिए कौन-सा ऑपरेटर प्रयोग होता है?",
        "options": [
          ". (Dot operator / Member access operator)",
          "-> (Arrow)",
          ": (Colon)",
          "# (Hash)"
        ],
        "correctIndex": 0,
        "explanation": "Dot (.) operator accesses members of a direct structure variable (e.g. s1.roll_no).",
        "explanationHindi": "डॉट (.) ऑपरेटर द्वारा स्ट्रक्चर के सदस्यों को एक्सेस किया जाता है (जैसे s1.roll_no)।"
      },
      {
        "id": "udt-e4",
        "question": "Which operator is used to access structure members through a POINTER to a structure?",
        "questionHindi": "स्ट्रक्चर पॉइंटर के माध्यम से सदस्यों को एक्सेस करने के लिए कौन-सा ऑपरेटर प्रयोग होता है?",
        "options": [
          "-> (Arrow operator)",
          ". (Dot)",
          "* (Asterisk)",
          ":: (Scope)"
        ],
        "correctIndex": 0,
        "explanation": "Arrow (->) operator dereferences and accesses members via pointers (ptr->marks == (*ptr).marks).",
        "explanationHindi": "एरो (->) ऑपरेटर का उपयोग स्ट्रक्चर पॉइंटर के साथ किया जाता है (ptr->marks)।"
      },
      {
        "id": "udt-e5",
        "question": "What is the equivalent of 'ptr->name' using the dereference and dot operators?",
        "questionHindi": "डिरिफ्रेंस और डॉट ऑपरेटर का उपयोग करके 'ptr->name' का समतुल्य रूप क्या है?",
        "options": [
          "(*ptr).name",
          "*ptr.name",
          "&ptr->name",
          "ptr.(name)"
        ],
        "correctIndex": 0,
        "explanation": "(*ptr).name dereferences ptr first, then accesses member 'name'. Dot has higher precedence than *.",
        "explanationHindi": "(*ptr).name बिल्कुल ptr->name के बराबर होता है।"
      },
      {
        "id": "udt-e6",
        "question": "What is the fundamental difference in Memory Allocation between 'struct' and 'union' in C?",
        "questionHindi": "C में 'struct' और 'union' के मेमोरी आवंटन में क्या मूलभूत अंतर है?",
        "options": [
          "In 'struct', every member gets its own separate memory; in 'union', all members share the exact SAME memory location",
          "struct has no memory",
          "union cannot hold floats",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Struct members have distinct addresses; union members share one common overlapping address.",
        "explanationHindi": "struct में हर सदस्य को अलग मेमोरी मिलती है; union में सभी सदस्य एक ही साझा मेमोरी साझा करते हैं।"
      },
      {
        "id": "udt-e7",
        "question": "What is the total size of a 'union' in C?",
        "questionHindi": "C भाषा में 'union' का कुल आकार कितना होता है?",
        "options": [
          "Equal to the size of its largest member (plus any padding alignment)",
          "The sum of all its members",
          "Always 4 bytes",
          "Always 100 bytes"
        ],
        "correctIndex": 0,
        "explanation": "A union's size accommodates its largest member, since only one member can be stored at a time.",
        "explanationHindi": "यूनियन का आकार उसके सबसे बड़े सदस्य के आकार के बराबर होता है।"
      },
      {
        "id": "udt-e8",
        "question": "Can multiple members of a 'union' hold valid, independent values at the exact same moment?",
        "questionHindi": "क्या एक 'union' के कई सदस्य एक ही समय पर अलग-अलग मान्य मान रख सकते हैं?",
        "options": [
          "No, only ONE member can hold a valid value at any given time (writing to one overwrites all others)",
          "Yes, always",
          "Only if they are integers",
          "Only on 64-bit systems"
        ],
        "correctIndex": 0,
        "explanation": "Since all union members share memory, assigning to one member overwrites whatever was there.",
        "explanationHindi": "नहीं, एक समय में केवल एक ही सदस्य मान्य मान रख सकता है; नए मान से पुराना मान मिट जाता है।"
      },
      {
        "id": "udt-e9",
        "question": "Which keyword is used to create an Enumeration (named integer constants) in C?",
        "questionHindi": "C में इन्यूमरेशन (Enumeration) बनाने के लिए किस कीवर्ड का उपयोग होता है?",
        "options": [
          "enum",
          "enumerate",
          "list",
          "symbols"
        ],
        "correctIndex": 0,
        "explanation": "'enum' creates a user-defined enumeration type.",
        "explanationHindi": "'enum' कीवर्ड से नामित पूर्णांक स्थिरांकों का समूह बनाया जाता है।"
      },
      {
        "id": "udt-e10",
        "question": "What is the default integer value assigned to the FIRST member of an 'enum' if not specified?",
        "questionHindi": "यदि मान न दिया जाए, तो 'enum' के पहले सदस्य का डिफ़ॉल्ट मान क्या होता है?",
        "options": [
          "0",
          "1",
          "-1",
          "NULL"
        ],
        "correctIndex": 0,
        "explanation": "Enum constants start at 0 by default and increment by 1 for each subsequent member.",
        "explanationHindi": "पहले सदस्य का मान डिफ़ॉल्ट रूप से 0 होता है, और अगले सदस्यों का मान 1-1 बढ़ता जाता है।"
      },
      {
        "id": "udt-e11",
        "question": "If 'enum Days { MON = 1, TUE, WED };', what is the integer value of 'WED'?",
        "questionHindi": "यदि enum Days { MON = 1, TUE, WED }; हो, तो 'WED' का मान क्या होगा?",
        "options": [
          "3",
          "2",
          "1",
          "0"
        ],
        "correctIndex": 0,
        "explanation": "MON is 1, TUE increments to 2, and WED increments to 3.",
        "explanationHindi": "MON=1 है, इसलिए TUE=2 और WED=3 होगा।"
      },
      {
        "id": "udt-e12",
        "question": "What does the 'typedef' keyword do in C?",
        "questionHindi": "C भाषा में 'typedef' कीवर्ड क्या कार्य करता है?",
        "options": [
          "Creates an alias (synonym/nickname) for an existing data type to simplify declarations",
          "Allocates dynamic heap RAM",
          "Creates a pointer",
          "Defines a constant variable"
        ],
        "correctIndex": 0,
        "explanation": "typedef gives an existing type a new alias name (e.g. typedef struct Student Student;).",
        "explanationHindi": "मौजूदा डेटा टाइप का नया उपनाम (Alias) बनाता है ताकि बार-बार लंबा नाम न लिखना पड़े।"
      },
      {
        "id": "udt-e13",
        "question": "Can an array of structures be created in C (e.g. struct Student classroom[50];)?",
        "questionHindi": "क्या C में स्ट्रक्चर्स का ऐरे बनाया जा सकता है (जैसे struct Student list[50];)?",
        "options": [
          "Yes, arrays of structures are completely standard and widely used for databases and lists",
          "No, structures cannot be arrays",
          "Only up to 5 elements",
          "Only with unions"
        ],
        "correctIndex": 0,
        "explanation": "Arrays of structs hold multiple composite records in contiguous memory.",
        "explanationHindi": "हाँ, स्ट्रक्चर्स का ऐरे बनाना पूरी तरह मान्य है और छात्रों/कर्मचारियों की सूची बनाने में काम आता है।"
      },
      {
        "id": "udt-e14",
        "question": "Can a structure contain another structure as a member (Nested Structure)?",
        "questionHindi": "क्या एक स्ट्रक्चर के अंदर दूसरा स्ट्रक्चर सदस्य के रूप में रखा जा सकता है (Nested Structure)?",
        "options": [
          "Yes, nested structures are fully supported in C",
          "No, structures cannot be nested",
          "Only with pointers",
          "Only 1 level deep"
        ],
        "correctIndex": 0,
        "explanation": "Nested structures allow composition (e.g. struct Date inside struct Employee).",
        "explanationHindi": "हाँ, नेस्टेड स्ट्रक्चर पूरी तरह मान्य हैं (जैसे Employee के अंदर Date of Birth का स्ट्रक्चर)।"
      },
      {
        "id": "udt-e15",
        "question": "Can a structure contain an instance of ITSELF directly (not a pointer)?",
        "questionHindi": "क्या कोई स्ट्रक्चर बिना पॉइंटर के सीधे अपने आप को ही अपने अंदर सदस्य बना सकता है?",
        "options": [
          "No, compilation error: a structure cannot contain an instance of itself because its size would be infinite",
          "Yes, always",
          "Only if named Node",
          "Only in C99"
        ],
        "correctIndex": 0,
        "explanation": "A struct cannot contain itself by value (infinite size recursion); it must contain a POINTER to itself.",
        "explanationHindi": "नहीं, क्योंकि इससे अनंत आकार की पुनरावृत्ति होगी; केवल अपना पॉइंटर (*next) ही रखा जा सकता है।"
      },
      {
        "id": "udt-e16",
        "question": "What is a 'Self-Referential Structure' in C?",
        "questionHindi": "C भाषा में 'सेल्फ-रेफरेंशियल स्ट्रक्चर' (Self-Referential Structure) क्या होता है?",
        "options": [
          "A structure containing a pointer pointing to the same structure type (used for Linked Lists, Trees)",
          "A structure that prints itself",
          "A structure with no members",
          "A union"
        ],
        "correctIndex": 0,
        "explanation": "Structures with self-referencing pointers (struct Node *next;) form dynamic data structures like linked lists.",
        "explanationHindi": "वह स्ट्रक्चर जिसमें अपने ही प्रकार के स्ट्रक्चर का एक पॉइंटर सदस्य हो (जैसे लिंक्ड लिस्ट नोड)।"
      },
      {
        "id": "udt-e17",
        "question": "Can two structure variables of the same type be directly copied using '=' (e.g. s1 = s2;)?",
        "questionHindi": "क्या समान प्रकार के दो स्ट्रक्चर वेरिएबल्स को सीधे '=' से कॉपी किया जा सकता है (s1 = s2;)?",
        "options": [
          "Yes, C performs a shallow member-by-member bitwise copy of all fields",
          "No, compilation error",
          "Only with memcpy()",
          "Only if size is 4 bytes"
        ],
        "correctIndex": 0,
        "explanation": "Direct assignment s1 = s2 copies all member values from s2 to s1.",
        "explanationHindi": "हाँ, s1 = s2 लिखने से s2 के सभी सदस्यों के मान s1 में स्वतः कॉपी हो जाते हैं।"
      },
      {
        "id": "udt-e18",
        "question": "Can two structure variables be directly compared using '==' (e.g. if (s1 == s2))?",
        "questionHindi": "क्या दो स्ट्रक्चर वेरिएबल्स की सीधे '==' से तुलना की जा सकती है (if (s1 == s2))?",
        "options": [
          "No, C does NOT support '==' comparison on structures; you must compare members individually",
          "Yes, always works",
          "Only if typedef is used",
          "Only in Linux"
        ],
        "correctIndex": 0,
        "explanation": "Because of structure padding bytes containing garbage, direct bitwise equality is not allowed in C.",
        "explanationHindi": "नहीं, C स्ट्रक्चर्स पर '==' की अनुमति नहीं देता; सदस्यों की अलग-अलग तुलना करनी पड़ती है।"
      },
      {
        "id": "udt-e19",
        "question": "What must follow the closing curly brace of a structure or union definition?",
        "questionHindi": "स्ट्रक्चर या यूनियन की परिभाषा के बंद कर्ली ब्रेस '}' के तुरंत बाद क्या लगाना अनिवार्य है?",
        "options": [
          "A Semicolon (;)",
          "A Colon (:)",
          "A Period (.)",
          "Nothing"
        ],
        "correctIndex": 0,
        "explanation": "struct MyStruct { ... }; strictly requires a closing semicolon.",
        "explanationHindi": "परिभाषा समाप्त करने के लिए सेमीकोलन (;) लगाना अनिवार्य होता है।"
      },
      {
        "id": "udt-e20",
        "question": "What is the memory size of an 'enum' variable in standard C?",
        "questionHindi": "C भाषा में एक 'enum' वेरिएबल का मेमोरी आकार कितना होता है?",
        "options": [
          "Same as sizeof(int) (typically 4 bytes)",
          "1 byte",
          "8 bytes",
          "Zero bytes"
        ],
        "correctIndex": 0,
        "explanation": "Enums in C are represented internally by the integer data type.",
        "explanationHindi": "सामान्यतः sizeof(int) के बराबर यानी 4 बाइट्स।"
      }
    ],
    "hard": [
      {
        "id": "udt-h1",
        "question": "What is 'Structure Padding' and memory alignment in C?",
        "questionHindi": "C भाषा में 'स्ट्रक्चर पैडिंग' (Structure Padding) और मेमोरी अलाइनमेंट क्या होता है?",
        "options": [
          "Compilers insert unused padding bytes between structure members so fields align on 4 or 8-byte word boundaries for CPU efficiency",
          "Encrypting structure data",
          "Deleting unused structure variables",
          "Adding zeroes to strings"
        ],
        "correctIndex": 0,
        "explanation": "Processors fetch data faster on aligned memory addresses; compilers pad gaps between smaller and larger fields.",
        "explanationHindi": "सीपीयू की गति तेज करने के लिए कम्पाइलर सदस्यों के बीच खाली पैडिंग बाइट्स जोड़ देता है।"
      },
      {
        "id": "udt-h2",
        "question": "What is sizeof(struct Test) on a 32/64-bit architecture for: struct Test { char c; int i; };?",
        "questionHindi": "struct Test { char c; int i; }; का कुल आकार sizeof(struct Test) कितना होगा?",
        "options": [
          "8 bytes (1 byte for char + 3 padding bytes + 4 bytes for int)",
          "5 bytes",
          "4 bytes",
          "16 bytes"
        ],
        "correctIndex": 0,
        "explanation": "char takes 1 byte, but int requires a 4-byte boundary, so 3 padding bytes are added: 1+3+4 = 8 bytes.",
        "explanationHindi": "8 बाइट्स (char 1 बाइट + 3 बाइट पैडिंग + int 4 बाइट = कुल 8 बाइट्स)।"
      },
      {
        "id": "udt-h3",
        "question": "How can you tell the compiler to eliminate all structure padding bytes for packed network packets?",
        "questionHindi": "नेटवर्क पैकेट्स के लिए सभी पैडिंग बाइट्स हटाने हेतु कम्पाइलर को क्या निर्देश दिया जाता है?",
        "options": [
          "#pragma pack(1) or __attribute__((packed))",
          "#pragma nopadding",
          "typedef pack struct",
          "remove_padding()"
        ],
        "correctIndex": 0,
        "explanation": "#pragma pack(1) or GCC __attribute__((packed)) enforces 1-byte packing with zero padding.",
        "explanationHindi": "#pragma pack(1) या __attribute__((packed)) से पैडिंग समाप्त होकर ठीक 5 बाइट्स बनती है।"
      },
      {
        "id": "udt-h4",
        "question": "What is a 'Bit-field' in a C structure?",
        "questionHindi": "C स्ट्रक्चर में 'बिट-फील्ड' (Bit-field) क्या होती है?",
        "options": [
          "A structure member explicitly allocated a specific number of binary bits (e.g. unsigned int flag : 1;)",
          "A field containing bitwise operators",
          "A binary file pointer",
          "A float member"
        ],
        "correctIndex": 0,
        "explanation": "Bit-fields pack members tightly into exact bit counts to save memory in hardware registers and protocols.",
        "explanationHindi": "निश्चित संख्या में बिट्स आवंटित करने की सुविधा (जैसे unsigned int flag : 1; केवल 1 बिट लेता है)।"
      },
      {
        "id": "udt-h5",
        "question": "Can you take the memory address using '&' of a bit-field member (e.g. &my_struct.flag)?",
        "questionHindi": "क्या किसी बिट-फील्ड सदस्य का एड्रेस '&' ऑपरेटर से लिया जा सकता है?",
        "options": [
          "No, bit-fields do not have individual byte addresses in RAM; attempting &causes a compilation error",
          "Yes, always",
          "Only for 8-bit fields",
          "Only in C99"
        ],
        "correctIndex": 0,
        "explanation": "Memory addresses reference whole bytes, not sub-byte bit offsets; taking &bitfield is illegal.",
        "explanationHindi": "नहीं, क्योंकि मेमोरी एड्रेस बाइट्स के होते हैं, सिंगल बिट्स के नहीं; कम्पाइलर एरर देगा।"
      },
      {
        "id": "udt-h6",
        "question": "Why is passing a large structure by POINTER (const struct S *ptr) preferred over passing by VALUE (struct S s)?",
        "questionHindi": "बड़ा स्ट्रक्चर वैल्यू के बजाय पॉइंटर (const struct S *ptr) द्वारा पास करना क्यों बेहतर है?",
        "options": [
          "Passing by value copies the entire structure onto the call stack (wasting CPU cycles and stack space); passing a pointer copies only 8 bytes",
          "Pointers use zero memory",
          "Passing by value crashes the compiler",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Passing a pointer avoids copying hundreds of bytes on every function invocation.",
        "explanationHindi": "वैल्यू पास करने से पूरे स्ट्रक्चर की कॉपी स्टैक पर बनती है; पॉइंटर केवल 8 बाइट्स का पता कॉपी करता है।"
      },
      {
        "id": "udt-h7",
        "question": "What is a 'Flexible Array Member' introduced in C99 structures?",
        "questionHindi": "C99 में प्रस्तुत 'फ्लेक्सिबल ऐरे मेंबर' (Flexible Array Member) क्या होता है?",
        "options": [
          "An unsized array declared as the LAST member of a struct (e.g. char data[];) that can dynamically grow with malloc()",
          "An array with flexible data types",
          "A 2D array inside a union",
          "A pointer to an array"
        ],
        "correctIndex": 0,
        "explanation": "struct Packet { int len; char data[]; }; allows single-allocation dynamic payload buffers.",
        "explanationHindi": "स्ट्रक्चर के सबसे अंत में बिना आकार का ऐरे (char data[];) जो malloc के साथ गतिशील रूप से बढ़ता है।"
      },
      {
        "id": "udt-h8",
        "question": "What is a 'Tagged Union' (Discriminated Union) in C?",
        "questionHindi": "C प्रोग्रामिंग में 'टैग्ड यूनियन' (Tagged Union) क्या पैटर्न है?",
        "options": [
          "A structure containing an 'enum' tag that tracks which union member is currently valid and active",
          "A union with name tags",
          "An encrypted union",
          "A union with 5 members"
        ],
        "correctIndex": 0,
        "explanation": "Wrapping a union with an enum type tag ensures safe access by tracking the active field type.",
        "explanationHindi": "स्ट्रक्चर में एक enum टैग रखना जो बताता है कि इस समय यूनियन का कौन-सा सदस्य सक्रिय है।"
      },
      {
        "id": "udt-h9",
        "question": "What are 'Anonymous Structures and Unions' supported in C11?",
        "questionHindi": "C11 में 'अनाम स्ट्रक्चर और यूनियन' (Anonymous Structs/Unions) क्या सुविधा है?",
        "options": [
          "Nested structs or unions without a tag name whose members can be accessed directly as if they were outer members",
          "Unions without memory",
          "Hidden data structures",
          "Deleted structs"
        ],
        "correctIndex": 0,
        "explanation": "Anonymous unions let inner members be accessed directly without an intermediate member name.",
        "explanationHindi": "बिना नाम के नेस्टेड स्ट्रक्चर/यूनियन जिनके सदस्यों को सीधे बाहरी स्तर से एक्सेस किया जा सकता है।"
      },
      {
        "id": "udt-h10",
        "question": "What is a 'Forward Declaration' of a structure in C (e.g. struct Node;)?",
        "questionHindi": "C में स्ट्रक्चर का 'फॉरवर्ड डिक्लेरेशन' (struct Node;) क्यों किया जाता है?",
        "options": [
          "Declares a structure type name before its full definition to allow mutually recursive pointer declarations",
          "Deletes the structure",
          "Allocates heap memory early",
          "Imports a header"
        ],
        "correctIndex": 0,
        "explanation": "Forward declaration allows declaring pointers to incomplete types before full body definition.",
        "explanationHindi": "पूरी परिभाषा से पहले उसका नाम घोषित करना ताकि दो स्ट्रक्चर्स एक-दूसरे के पॉइंटर रख सकें।"
      },
      {
        "id": "udt-h11",
        "question": "What is the memory size of a union containing: union Data { int i; float f; char str[20]; }; on a 64-bit system?",
        "questionHindi": "union Data { int i; float f; char str[20]; }; का आकार कितना होगा?",
        "options": [
          "20 bytes (plus word padding up to 20 or 24 bytes)",
          "28 bytes (sum of all)",
          "4 bytes",
          "8 bytes"
        ],
        "correctIndex": 0,
        "explanation": "Largest member is str[20] (20 bytes); total union size matches largest member (20 or 24 bytes with alignment).",
        "explanationHindi": "सबसे बड़ा सदस्य str[20] है (20 बाइट्स), इसलिए कुल आकार 20 (या अलाइनमेंट से 24) बाइट्स होगा।"
      },
      {
        "id": "udt-h12",
        "question": "Can a structure in C contain function code directly inside its body like a C++ class?",
        "questionHindi": "क्या C भाषा का स्ट्रक्चर C++ क्लास की तरह सीधे अपने अंदर फंक्शन का कोड रख सकता है?",
        "options": [
          "No, C structures can only contain data members and FUNCTION POINTERS, not function definitions",
          "Yes, always",
          "Only in C99",
          "Only with static methods"
        ],
        "correctIndex": 0,
        "explanation": "C structures hold data; object-oriented behavior in C is achieved using function pointers.",
        "explanationHindi": "नहीं, C स्ट्रक्चर केवल डेटा और फंक्शन पॉइंटर्स ही रख सकते हैं, फंक्शन की बॉडी नहीं।"
      },
      {
        "id": "udt-h13",
        "question": "How do you achieve Encapsulation / Opaque Data Types in C using incomplete structure pointers?",
        "questionHindi": "C में अपूर्ण स्ट्रक्चर पॉइंटर्स (Opaque Pointers) से डेटा एन्कैप्सुलेशन कैसे प्राप्त किया जाता है?",
        "options": [
          "Declare 'typedef struct Context Context;' in the public header file without body, and define the full body only in the private .c file",
          "Use private keyword",
          "Encrypt memory with password",
          "Use const structs"
        ],
        "correctIndex": 0,
        "explanation": "Clients only see pointer handle Context*; internal members cannot be inspected or modified directly.",
        "explanationHindi": "हेडर में केवल नाम देकर पूरी बॉडी को .c फाइल में छिपाकर रखना ताकि यूजर अंदरूनी डेटा न बदल सके।"
      },
      {
        "id": "udt-h14",
        "question": "What is the difference between a Shallow Copy and a Deep Copy of a structure that contains pointer members?",
        "questionHindi": "पॉइंटर सदस्य वाले स्ट्रक्चर की शैलो कॉपी और डीप कॉपी में क्या अंतर होता है?",
        "options": [
          "Shallow copy copies only the pointer addresses (both structs point to the same memory); Deep copy duplicates the pointed-to memory contents as well",
          "Shallow copy is 10x slower",
          "Deep copy deletes the original",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Default '=' copy is shallow; deep copy requires manually allocating new memory and copying data.",
        "explanationHindi": "शैलो कॉपी केवल पता कॉपी करती है (दोनों एक ही मेमोरी देखते हैं); डीप कॉपी नई मेमोरी बनाकर डेटा नकल करती है।"
      },
      {
        "id": "udt-h15",
        "question": "What is the result of using 'offsetof(struct S, member)' from <stddef.h>?",
        "questionHindi": "<stddef.h> का 'offsetof(struct S, member)' मैक्रो क्या लौटाता है?",
        "options": [
          "The offset in bytes of the member from the beginning of the structure",
          "The memory address of the member",
          "The size of the member in bits",
          "The count of members"
        ],
        "correctIndex": 0,
        "explanation": "offsetof yields byte offset of a field from struct start, used in kernels and serialization.",
        "explanationHindi": "स्ट्रक्चर की शुरुआत से उस सदस्य की दूरी (बाइट्स में ऑफसेट)।"
      },
      {
        "id": "udt-h16",
        "question": "Can an 'enum' constant be assigned a negative integer in C (e.g. enum Status { FAILED = -1, OK = 0 });?",
        "questionHindi": "क्या C भाषा में enum सदस्य को ऋणात्मक मान (-1) दिया जा सकता है?",
        "options": [
          "Yes, enum constants can take any signed integer value",
          "No, only positive integers are allowed",
          "Only in C11",
          "Causes compiler error"
        ],
        "correctIndex": 0,
        "explanation": "Enum constants are signed integers in standard C and can be negative.",
        "explanationHindi": "हाँ, enum के स्थिरांक ऋणात्मक (Negative) पूर्णांक मान भी ले सकते हैं।"
      },
      {
        "id": "udt-h17",
        "question": "What happens if two enum constants inside the same enum have the same integer value?",
        "questionHindi": "यदि एक ही enum के दो अलग-अलग सदस्यों का मान समान हो (A = 5, B = 5), तो क्या होगा?",
        "options": [
          "Completely valid in C; both constants simply evaluate to the same numerical integer value",
          "Compiler error: duplicate constant",
          "First constant is deleted",
          "Program crashes"
        ],
        "correctIndex": 0,
        "explanation": "Multiple enum names can share the same integer value as aliases.",
        "explanationHindi": "यह पूरी तरह मान्य है; दोनों नाम एक ही संख्यात्मक मान का प्रतिनिधित्व करेंगे।"
      },
      {
        "id": "udt-h18",
        "question": "Can you use 'typedef' to define a clean shorthand for a complex function pointer signature?",
        "questionHindi": "क्या जटिल फंक्शन पॉइंटर के लिए 'typedef' से सरल नाम बनाया जा सकता है?",
        "options": [
          "Yes: typedef int (*MathFunc)(int, int); simplifies function pointer usage",
          "No, typedef only works on structs",
          "Only in C++",
          "Syntax error"
        ],
        "correctIndex": 0,
        "explanation": "typedef int (*MathFunc)(int, int); makes declaring function pointers as simple as MathFunc fp = add;.",
        "explanationHindi": "हाँ: typedef int (*MathFunc)(int, int); से फंक्शन पॉइंटर को साधारण वेरिएबल जैसा लिखा जा सकता है।"
      },
      {
        "id": "udt-h19",
        "question": "In what order are structure members guaranteed to be arranged in memory in C?",
        "questionHindi": "C भाषा में स्ट्रक्चर के सदस्य मेमोरी में किस क्रम में व्यवस्थित होने की गारंटी है?",
        "options": [
          "In strictly the order of their declaration with non-decreasing memory addresses",
          "Alphabetical order",
          "Largest data type first",
          "Compiler can rearrange them randomly"
        ],
        "correctIndex": 0,
        "explanation": "C standard guarantees members appear in memory in exact declaration order (first declared is at lowest address).",
        "explanationHindi": "घोषणा के बिल्कुल उसी क्रम में; पहले लिखा गया सदस्य हमेशा सबसे निचले पते पर होता है।"
      },
      {
        "id": "udt-h20",
        "question": "How does casting a structure pointer to another structure pointer that shares the same initial members work in C?",
        "questionHindi": "समान प्रारंभिक सदस्यों वाले स्ट्रक्चर पॉइंटर्स की परस्पर कास्टिंग C में कैसे काम करती है?",
        "options": [
          "Guaranteed valid: if two structs share a common initial sequence of members, pointers can inspect that common sequence",
          "Always undefined behavior",
          "Compiler throws syntax error",
          "Memory leaks"
        ],
        "correctIndex": 0,
        "explanation": "Common Initial Sequence rule in C standard allows inspecting shared prefix members across structures.",
        "explanationHindi": "कॉमन इनिशियल सीक्वेंस नियम के तहत शुरूआती समान सदस्यों को सुरक्षित रूप से पढ़ा जा सकता है।"
      }
    ]
  },
  "error": {
    "easy": [
      {
        "id": "err-e1",
        "question": "What is a 'Bug' or 'Error' in computer programming?",
        "questionHindi": "कंप्यूटर प्रोग्रामिंग में बग (Bug) या एरर (त्रुटि) क्या होती है?",
        "options": [
          "A flaw, fault, or failure in a computer program that causes it to produce incorrect results or behave unexpectedly",
          "A physical insect inside the keyboard",
          "A fast CPU feature",
          "A new programming language"
        ],
        "correctIndex": 0,
        "explanation": "A bug is an error in code that prevents correct compilation, execution, or results.",
        "explanationHindi": "प्रोग्राम में कोई गलती जिससे वह गलत परिणाम देता है या क्रैश हो जाता है।"
      },
      {
        "id": "err-e2",
        "question": "What is a 'Syntax Error' in C?",
        "questionHindi": "C भाषा में सिंटेक्स एरर (Syntax Error) क्या होता है?",
        "options": [
          "A violation of the formal grammar and syntax rules of the C language, caught at compile-time",
          "A wrong math calculation that runs fine",
          "A power cut during execution",
          "A broken monitor"
        ],
        "correctIndex": 0,
        "explanation": "Syntax errors violate language rules (missing semicolon, unmatched braces) and prevent compilation.",
        "explanationHindi": "C भाषा के व्याकरण के नियमों का उल्लंघन, जिसे कम्पाइलर कोडिंग के समय ही पकड़ लेता है।"
      },
      {
        "id": "err-e3",
        "question": "When are Syntax Errors detected in C?",
        "questionHindi": "C में सिंटेक्स एरर्स की पहचान कब होती है?",
        "options": [
          "At Compile-Time by the compiler before the program can run",
          "At Run-Time while user is using the program",
          "After 1 year",
          "Only when uploading to internet"
        ],
        "correctIndex": 0,
        "explanation": "Compiler detects syntax errors and halts compilation without producing an executable.",
        "explanationHindi": "कम्पाइल-टाइम पर, यानी प्रोग्राम चलने से पहले ही कम्पाइलर द्वारा।"
      },
      {
        "id": "err-e4",
        "question": "Which of the following is a classic example of a Syntax Error?",
        "questionHindi": "इनमें से कौन-सा एक सिंटेक्स एरर का क्लासिक उदाहरण है?",
        "options": [
          "Missing a semicolon ';' at the end of a statement (e.g. int a = 10)",
          "Dividing a number by zero",
          "Writing a + b instead of a * b",
          "Forgetting to save the file"
        ],
        "correctIndex": 0,
        "explanation": "Missing semicolon violates grammatical syntax; caught immediately by compiler.",
        "explanationHindi": "स्टेटमेंट के अंत में सेमीकोलन (;) भूल जाना (जैसे int a = 10)।"
      },
      {
        "id": "err-e5",
        "question": "What is a 'Run-Time Error' in C?",
        "questionHindi": "C भाषा में रन-टाइम एरर (Run-Time Error) क्या होता है?",
        "options": [
          "An error that occurs while the compiled program is actively executing, causing it to crash or abort",
          "A spelling mistake in comments",
          "A compiler warning",
          "A missing header file"
        ],
        "correctIndex": 0,
        "explanation": "Runtime errors happen during program execution (e.g. division by zero, null pointer crash).",
        "explanationHindi": "वह त्रुटि जो प्रोग्राम के चलने के दौरान उत्पन्न होती है और प्रोग्राम को क्रैश कर देती है।"
      },
      {
        "id": "err-e6",
        "question": "What happens at runtime if your C code attempts to divide an integer by ZERO (e.g. x = 10 / 0;)?",
        "questionHindi": "यदि C कोड में किसी संख्या को शून्य से भाग दिया जाए (10 / 0), तो क्या होगा?",
        "options": [
          "Runtime crash (Arithmetic Exception / Floating point exception SIGFPE)",
          "It quietly prints infinity",
          "The compiler replaces it with 0",
          "Computer restarts"
        ],
        "correctIndex": 0,
        "explanation": "Division by zero triggers a CPU hardware fault, terminating the process.",
        "explanationHindi": "रनटाइम क्रैश होगा (SIGFPE एरर) और प्रोग्राम तुरंत बंद हो जाएगा।"
      },
      {
        "id": "err-e7",
        "question": "What is a 'Logical Error' in C?",
        "questionHindi": "C भाषा में लॉजिकल एरर (Logical Error) क्या होता है?",
        "options": [
          "A bug where the code compiles and runs without crashing, but produces WRONG or unexpected output",
          "A syntax mistake with braces",
          "A missing library function",
          "A virus infection"
        ],
        "correctIndex": 0,
        "explanation": "Logical errors are flaws in programmer's reasoning; the program executes but gives incorrect answers.",
        "explanationHindi": "कोड बिना किसी एरर के चलता है लेकिन परिणाम (Output) गलत या अप्रत्याशित आता है।"
      },
      {
        "id": "err-e8",
        "question": "Which of the following is a classic example of a Logical Error?",
        "questionHindi": "इनमें से कौन-सा एक लॉजिकल एरर का उदाहरण है?",
        "options": [
          "Using '=' instead of '==' in an if statement: if (x = 5)",
          "Forgetting #include <stdio.h>",
          "Misspelling printf as prntf",
          "Unclosed curly brace"
        ],
        "correctIndex": 0,
        "explanation": "if (x = 5) assigns 5 to x and always evaluates to true, causing a subtle logical bug.",
        "explanationHindi": "if में तुलना '==' के बजाय गलती से '=' लिख देना: if (x = 5)।"
      },
      {
        "id": "err-e9",
        "question": "What is a 'Linker Error' in C?",
        "questionHindi": "C भाषा में लिंकर एरर (Linker Error) क्या होता है?",
        "options": [
          "An error that occurs during the linking phase when the linker cannot find the definition of a declared function or variable",
          "A broken internet connection",
          "A missing mouse",
          "A damaged RAM chip"
        ],
        "correctIndex": 0,
        "explanation": "Linker errors occur when referenced symbols cannot be resolved (e.g. undefined reference to main).",
        "explanationHindi": "लिंकिंग चरण में आने वाली त्रुटि जब किसी फंक्शन या वेरिएबल की परिभाषा नहीं मिल पाती।"
      },
      {
        "id": "err-e10",
        "question": "What causes the famous linker error: 'undefined reference to main'?",
        "questionHindi": "प्रसिद्ध लिंकर एरर 'undefined reference to main' किस कारण से आता है?",
        "options": [
          "The program does not contain a main() function, or main is misspelled (e.g. Main or mian)",
          "The computer has no RAM",
          "Missing semicolon after main",
          "Too many comments"
        ],
        "correctIndex": 0,
        "explanation": "Linker cannot find the entry point symbol 'main'.",
        "explanationHindi": "प्रोग्राम में main() फंक्शन नहीं मिलता या उसका नाम गलत (Main या mian) लिख दिया गया हो।"
      },
      {
        "id": "err-e11",
        "question": "What is the difference between a Compiler Warning and a Compiler Error?",
        "questionHindi": "कम्पाइलर वॉर्निंग (Warning) और कम्पाइलर एरर (Error) में क्या अंतर है?",
        "options": [
          "An Error halts compilation and produces NO executable; a Warning cautions the programmer about suspicious code but still creates the executable",
          "Warnings crash the program",
          "Errors are ignored",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "Errors prevent build completion; warnings highlight potentially risky code while allowing build.",
        "explanationHindi": "एरर आने पर प्रोग्राम नहीं बनता; वॉर्निंग केवल चेतावनी देती है लेकिन प्रोग्राम बन जाता है।"
      },
      {
        "id": "err-e12",
        "question": "What is a 'Semantic Error' in C?",
        "questionHindi": "C में सिमेंटिक एरर (Semantic Error) क्या होता है?",
        "options": [
          "Statements that follow grammatical syntax rules but make no logical or type sense (e.g. 5 = x; or incompatible pointer assignment)",
          "Missing comments",
          "Indentation errors",
          "File extension error"
        ],
        "correctIndex": 0,
        "explanation": "Semantic errors violate meaning and type rules, even if tokens are grammatically ordered.",
        "explanationHindi": "वाक्य विन्यास सही दिखने पर भी अर्थ और टाइप नियमों का उल्लंघन (जैसे 5 = x;)।"
      },
      {
        "id": "err-e13",
        "question": "What is 'Print Debugging' (printf tracing)?",
        "questionHindi": "प्रिंट डीबगिंग (printf Tracing) तकनीक क्या होती है?",
        "options": [
          "Strategically inserting printf() statements to print variable values and track execution flow to pinpoint bugs",
          "Printing code on a physical paper printer",
          "Taking screenshot of errors",
          "Using colored fonts"
        ],
        "correctIndex": 0,
        "explanation": "Inserting printf markers displays state changes and locates exactly where logic goes wrong.",
        "explanationHindi": "कोड में जगह-जगह printf लगाकर वेरिएबल्स के मान देखना ताकि पता चले कि गलती कहाँ हो रही है।"
      },
      {
        "id": "err-e14",
        "question": "What is a 'Segmentation Fault' (SIGSEGV) in C?",
        "questionHindi": "C भाषा में 'सेगमेंटेशन फॉल्ट' (Segmentation Fault) क्या होता है?",
        "options": [
          "A runtime crash occurring when a program tries to access an unauthorized or unmapped region of memory RAM",
          "A disk full error",
          "A syntax error with brackets",
          "A missing header"
        ],
        "correctIndex": 0,
        "explanation": "SIGSEGV happens when dereferencing NULL, wild pointers, or reading protected memory.",
        "explanationHindi": "अवैध या अनधिकृत मेमोरी पते को एक्सेस करने का प्रयास करने पर होने वाला रनटाइम क्रैश।"
      },
      {
        "id": "err-e15",
        "question": "Which of the following directly triggers a Segmentation Fault?",
        "questionHindi": "इनमें से कौन-सा कार्य सीधे सेगमेंटेशन फॉल्ट का कारण बनता है?",
        "options": [
          "Dereferencing a NULL pointer: int *p = NULL; *p = 50;",
          "Adding two integers: int a = 5 + 10;",
          "Printing a number: printf(\"%d\", 10);",
          "Using a while loop"
        ],
        "correctIndex": 0,
        "explanation": "Accessing address 0 (NULL) violates memory segmentation and crashes with SIGSEGV.",
        "explanationHindi": "NULL पॉइंटर को डिरिफ्रेंस करना (*p = 50;) तुरंत सेगमेंटेशन फॉल्ट देता है।"
      },
      {
        "id": "err-e16",
        "question": "What is an 'Off-by-One Error' (Fencepost Error)?",
        "questionHindi": "'ऑफ-बाई-वन एरर' (Off-by-One Error) क्या होता है?",
        "options": [
          "A boundary condition logical error where a loop iterates one time too many or one time too few (e.g. i <= 10 instead of i < 10)",
          "A computer clock error",
          "Adding 1 to every number",
          "Skipping main()"
        ],
        "correctIndex": 0,
        "explanation": "Iterating 1 too many times can access array out of bounds (arr[10] for array of size 10).",
        "explanationHindi": "लूप की सीमा में एक बार कम या एक बार अधिक चलने की गलती (जैसे < 10 के बजाय <= 10 लिखना)।"
      },
      {
        "id": "err-e17",
        "question": "What tool in the GNU toolchain is the standard interactive debugger for C?",
        "questionHindi": "C प्रोग्रामों की डीबगिंग के लिए GNU का मानक डीबगर टूल कौन-सा है?",
        "options": [
          "GDB (GNU Debugger)",
          "GCC",
          "Make",
          "Git"
        ],
        "correctIndex": 0,
        "explanation": "GDB allows stepping through code line-by-line, setting breakpoints, and inspecting memory.",
        "explanationHindi": "GDB (GNU Debugger) कोड को लाइन-दर-लाइन चलाकर गलतियाँ खोजने का टूल है।"
      },
      {
        "id": "err-e18",
        "question": "What is a 'Breakpoint' in interactive debugging?",
        "questionHindi": "डीबगिंग में 'ब्रेकपॉइंट' (Breakpoint) क्या होता है?",
        "options": [
          "An intentional pausing place in a program set by the programmer to inspect variable values at that moment",
          "A hardware crash point",
          "A comment in code",
          "A break statement"
        ],
        "correctIndex": 0,
        "explanation": "Breakpoints pause execution so developers can inspect state before continuing.",
        "explanationHindi": "प्रोग्राम में एक ऐसा बिंदु जहाँ निष्पादन रुक जाता है ताकि उस समय के मानों की जांच की जा सके।"
      },
      {
        "id": "err-e19",
        "question": "What is a 'Memory Leak' in C?",
        "questionHindi": "C भाषा में 'मेमोरी लीक' (Memory Leak) क्या होता है?",
        "options": [
          "Allocating dynamic memory using malloc() but forgetting to release it using free(), consuming RAM indefinitely",
          "Liquid leaking from RAM chip",
          "Deleting files accidentally",
          "Slow keyboard typing"
        ],
        "correctIndex": 0,
        "explanation": "Memory leaks waste heap space because unused allocations are never returned to the OS.",
        "explanationHindi": "malloc से मेमोरी लेकर उसे free() न करना, जिससे रैम भरती चली जाती है।"
      },
      {
        "id": "err-e20",
        "question": "What tool is widely used on Linux to automatically detect memory leaks and invalid memory accesses in C?",
        "questionHindi": "लिनक्स पर मेमोरी लीक्स और अमान्य मेमोरी एक्सेस पकड़ने के लिए कौन-सा टूल प्रसिद्ध है?",
        "options": [
          "Valgrind",
          "Vim",
          "Nano",
          "Python"
        ],
        "correctIndex": 0,
        "explanation": "Valgrind (Memcheck) detects memory leaks, buffer overruns, and use-after-free bugs.",
        "explanationHindi": "Valgrind टूल मेमोरी लीक्स और पॉइंटर गलतियों को पकड़ने के लिए उपयोग किया जाता है।"
      }
    ],
    "hard": [
      {
        "id": "err-h1",
        "question": "Which GCC/Clang compiler flag enables all standard compiler warnings to catch potential bugs early?",
        "questionHindi": "शुरू में ही गलतियाँ पकड़ने के लिए सभी मानक वॉर्निंग्स चालू करने वाला GCC फ्लैग कौन-सा है?",
        "options": [
          "-Wall -Wextra",
          "-O3",
          "-g",
          "-std=c89"
        ],
        "correctIndex": 0,
        "explanation": "-Wall and -Wextra enable comprehensive diagnostic compiler warnings.",
        "explanationHindi": "-Wall -Wextra कम्पाइलर को सभी संदिग्ध कोड पर चेतावनी देने का निर्देश देता है।"
      },
      {
        "id": "err-h2",
        "question": "Which compiler flag treats all compiler warnings as fatal compilation errors?",
        "questionHindi": "सभी वॉर्निंग्स को अनिवार्य एरर में बदलने वाला कम्पाइलर फ्लैग कौन-सा है?",
        "options": [
          "-Werror",
          "-Wall",
          "-Wpedantic",
          "-Wfatal"
        ],
        "correctIndex": 0,
        "explanation": "-Werror forces the build to halt on any warning, ensuring zero warning tolerance.",
        "explanationHindi": "-Werror कम्पाइलर को निर्देश देता है कि किसी भी चेतावनी पर कोड को कम्पाइल न करे।"
      },
      {
        "id": "err-h3",
        "question": "What is 'Undefined Behavior' (UB) in the ISO C standard?",
        "questionHindi": "ISO C मानक में 'अपरिभाषित व्यवहार' (Undefined Behavior - UB) क्या होता है?",
        "options": [
          "Code behavior for which the C standard imposes no requirements; the compiler is free to crash, produce garbage, or optimize assuming the condition never occurs",
          "A standard syntax error",
          "A standard warning",
          "A comment style"
        ],
        "correctIndex": 0,
        "explanation": "UB grants compilers freedom to optimize aggressively, which can delete security checks.",
        "explanationHindi": "वह स्थिति जिसके लिए C मानक में कोई नियम नहीं है; कम्पाइलर क्रैश कर सकता है या कोड हटा सकता है।"
      },
      {
        "id": "err-h4",
        "question": "What is the difference between Undefined Behavior (UB), Implementation-Defined Behavior, and Unspecified Behavior?",
        "questionHindi": "UB, इम्प्लीमेंटेशन-डिफाइंड, और अनस्पेसिफाइड व्यवहार में क्या अंतर है?",
        "options": [
          "Implementation-defined must be documented by compiler (e.g. sizeof int); Unspecified chooses among valid options; UB has zero rules or guarantees",
          "All three are identical",
          "Implementation-defined causes crashes",
          "Unspecified is a syntax error"
        ],
        "correctIndex": 0,
        "explanation": "Implementation-defined behavior must be documented (like endianness); UB is completely wild.",
        "explanationHindi": "इम्प्लीमेंटेशन-डिफाइंड को कम्पाइलर दस्तावेज में लिखता है; UB का कोई नियम नहीं होता।"
      },
      {
        "id": "err-h5",
        "question": "What causes a 'Stack Overflow' runtime error in C?",
        "questionHindi": "C भाषा में 'स्टैक ओवरफ्लो' (Stack Overflow) रनटाइम एरर किस कारण से आता है?",
        "options": [
          "Exhausting call stack memory, typically caused by infinite recursion without a valid base case or allocating huge arrays on stack",
          "Hard drive running out of space",
          "Division by zero",
          "Too many printf calls"
        ],
        "correctIndex": 0,
        "explanation": "Unbounded recursion pushes infinite stack frames until the stack limit is exceeded, crashing with SIGSEGV.",
        "explanationHindi": "अनंत रिकर्शन या स्टैक पर बहुत बड़े ऐरे बनाने से कॉल स्टैक की मेमोरी भर जाना।"
      },
      {
        "id": "err-h6",
        "question": "What does a 'Core Dump' file contain after a fatal program crash in Linux?",
        "questionHindi": "लिनक्स में प्रोग्राम क्रैश होने के बाद बनने वाली 'कोर डंप' (Core Dump) फाइल में क्या होता है?",
        "options": [
          "A snapshot recording the exact memory image and CPU registers of the process at the moment of crash, inspectable via GDB",
          "The program's source code",
          "A list of comments",
          "A backup executable"
        ],
        "correctIndex": 0,
        "explanation": "Core dump records RAM state and registers, loaded into gdb (gdb myprog core) to trace crash line.",
        "explanationHindi": "क्रैश के समय की पूरी रैम मेमोरी और सीपीयू रजिस्टर्स का स्नैपशॉट जिसे GDB में जांचा जा सकता है।"
      },
      {
        "id": "err-h7",
        "question": "What does the GDB command 'backtrace' (or 'bt') display during post-mortem debugging?",
        "questionHindi": "GDB में 'backtrace' (या 'bt') कमांड क्या दिखाती है?",
        "options": [
          "The call stack history of active function calls showing exactly what sequence led to the crash point",
          "The source code backwards",
          "The compile log",
          "Variable types"
        ],
        "correctIndex": 0,
        "explanation": "backtrace prints the active stack frames from current crash point back to main().",
        "explanationHindi": "फंक्शन कॉल्स का पूरा इतिहास (कॉल स्टैक) जो दिखाता है कि कौन-से फंक्शन से क्रैश हुआ।"
      },
      {
        "id": "err-h8",
        "question": "What does the 'assert()' macro from <assert.h> do?",
        "questionHindi": "<assert.h> में 'assert()' मैक्रो क्या कार्य करता है?",
        "options": [
          "Tests an assumption; if the condition is false (0), it prints file name, line number, and aborts the program immediately",
          "Fixes syntax errors automatically",
          "Replaces if statements",
          "Enables compiler optimizations"
        ],
        "correctIndex": 0,
        "explanation": "assert(ptr != NULL) verifies invariant assumptions during development and testing.",
        "explanationHindi": "यदि दी गई शर्त असत्य हो, तो फाइल का नाम और लाइन नंबर दिखाकर प्रोग्राम को तुरंत बंद कर देता है।"
      },
      {
        "id": "err-h9",
        "question": "How can all assert() checks be completely disabled for production release builds without deleting code?",
        "questionHindi": "कोड हटाए बिना प्रोडक्शन रिलीज के लिए सभी assert() जांचों को कैसे निष्क्रिय किया जाता है?",
        "options": [
          "Define the macro '#define NDEBUG' before including <assert.h> (or compile with -DNDEBUG)",
          "Remove stdio.h",
          "Use -O3 flag",
          "Replace assert with printf"
        ],
        "correctIndex": 0,
        "explanation": "NDEBUG turns all assert() statements into no-ops, eliminating runtime overhead in production.",
        "explanationHindi": "<assert.h> से पहले '#define NDEBUG' लिखकर या कम्पाइलर में -DNDEBUG फ्लैग लगाकर।"
      },
      {
        "id": "err-h10",
        "question": "What is a 'Buffer Overflow' (Buffer Overrun) error?",
        "questionHindi": "बफर ओवरफ्लो (Buffer Overflow) त्रुटि क्या होती है?",
        "options": [
          "Writing data past the allocated boundary of a buffer array, overwriting adjacent memory variables or return addresses on stack",
          "When output buffer prints too slowly",
          "A full hard disk",
          "A memory leak"
        ],
        "correctIndex": 0,
        "explanation": "Buffer overflow overwrites adjacent memory, causing corrupted state and security exploits.",
        "explanationHindi": "ऐरे की सीमा से बाहर डेटा लिख देना, जिससे पास की दूसरी मेमोरी या स्टैक एड्रेस बदल जाते हैं।"
      },
      {
        "id": "err-h11",
        "question": "What is a 'Use-After-Free' security vulnerability in C?",
        "questionHindi": "'यूज़-आफ्टर-फ्री' (Use-After-Free) सुरक्षा खामी क्या होती है?",
        "options": [
          "Accessing or modifying dynamic memory through a pointer after calling free() on that pointer",
          "Using free software",
          "Calling free() without malloc",
          "Calling malloc() with 0"
        ],
        "correctIndex": 0,
        "explanation": "Accessing deallocated memory can read malicious reallocated payload data, creating severe exploits.",
        "explanationHindi": "मेमोरी को free() करने के बाद भी पॉइंटर द्वारा उस पते को पढ़ना या बदलना।"
      },
      {
        "id": "err-h12",
        "question": "What compiler instrumentation flag in modern GCC/Clang detects memory errors (ASan)?",
        "questionHindi": "GCC/Clang में मेमोरी गलतियों को पकड़ने के लिए कौन-सा एड्रेस सैनिटाइज़र फ्लैग है?",
        "options": [
          "-fsanitize=address",
          "-fmem-check",
          "-g-debug-mem",
          "-Wall"
        ],
        "correctIndex": 0,
        "explanation": "AddressSanitizer (-fsanitize=address) detects out-of-bounds, use-after-free, and leaks at runtime.",
        "explanationHindi": "-fsanitize=address (ASan) रनटाइम पर बफर ओवरफ्लो और डैंगलिंग पॉइंटर्स को तुरंत पकड़ता है।"
      },
      {
        "id": "err-h13",
        "question": "What is a 'Static Analysis Tool' (like Cppcheck, Clang-Tidy)?",
        "questionHindi": "स्टैटिक एनालिसिस टूल (Cppcheck, Clang-Tidy) क्या होता है?",
        "options": [
          "A tool that inspects source code without executing it, flagging potential bugs, style violations, and security flaws",
          "A compiler that runs code in simulation",
          "A hardware benchmark tool",
          "A disk cleanup utility"
        ],
        "correctIndex": 0,
        "explanation": "Static analyzers analyze AST and control flow paths without needing test execution.",
        "explanationHindi": "वह सॉफ्टवेयर जो कोड को बिना चलाए पढ़कर उसमें संभावित गलतियों और सुरक्षा खामियों को खोजता है।"
      },
      {
        "id": "err-h14",
        "question": "Why can compiler optimizations (like -O2 or -O3) sometimes make a hidden bug suddenly appear or disappear?",
        "questionHindi": "कम्पाइलर ऑप्टिमाइजेशन (-O2) चालू करने पर कोई छिपा हुआ बग अचानक क्यों सामने आ जाता है?",
        "options": [
          "Optimizers assume code contains zero Undefined Behavior; if UB exists, code reordering or dead-store elimination can break unwritten assumptions",
          "Optimizers add random code",
          "Optimizers change variable names",
          "Optimizers disable loops"
        ],
        "correctIndex": 0,
        "explanation": "Optimizers rely on language rules; existing UB allows the compiler to make transformations that expose bugs.",
        "explanationHindi": "ऑप्टिमाइज़र मानकर चलते हैं कि कोड में UB नहीं है; यदि गलती हो तो वे कोड का क्रम बदल देते हैं।"
      },
      {
        "id": "err-h15",
        "question": "What happens if a non-void function reaches its closing brace without an explicit 'return' statement in C?",
        "questionHindi": "यदि गैर-शून्य फंक्शन में 'return' स्टेटमेंट न हो और फंक्शन खत्म हो जाए तो क्या होगा?",
        "options": [
          "Undefined Behavior if the caller attempts to use the returned value (except for main in C99)",
          "Always returns 0",
          "Always returns -1",
          "Compiler error strictly required"
        ],
        "correctIndex": 0,
        "explanation": "Flowing off the end of a value-returning function causes UB when caller accesses result.",
        "explanationHindi": "यदि कॉलर लौटाए गए मान का उपयोग करता है तो अपरिभाषित व्यवहार (UB) होता है।"
      },
      {
        "id": "err-h16",
        "question": "What is a 'Race Condition' in multi-threaded C programming?",
        "questionHindi": "मल्टी-थ्रेडेड C प्रोग्रामिंग में 'रेस कंडीशन' (Race Condition) क्या होती है?",
        "options": [
          "When multiple threads concurrently access shared memory without synchronization and at least one access is a write",
          "A competition between two algorithms",
          "CPU clock overclocking",
          "Fastest loop execution"
        ],
        "correctIndex": 0,
        "explanation": "Unsynchronized concurrent access produces unpredictable output based on non-deterministic thread timing.",
        "explanationHindi": "जब दो थ्रेड्स बिना लॉक के एक ही मेमोरी को एक साथ बदलते हैं, जिससे परिणाम गलत हो जाता है।"
      },
      {
        "id": "err-h17",
        "question": "What is a 'Deadlock' in concurrent C programs?",
        "questionHindi": "कन्करेंट C प्रोग्राम्स में 'डेडलॉक' (Deadlock) क्या होता है?",
        "options": [
          "A situation where two or more threads are permanently blocked, each waiting for a mutex lock held by the other",
          "A crashed computer",
          "A deleted file",
          "An infinite loop in main"
        ],
        "correctIndex": 0,
        "explanation": "Circular wait on mutex locks freezes all involved threads permanently.",
        "explanationHindi": "ऐसी स्थिति जहाँ दो थ्रेड्स एक-दूसरे के ताले (Lock) खुलने का हमेशा इंतजार करते रहते हैं और अटक जाते हैं।"
      },
      {
        "id": "err-h18",
        "question": "What does GDB command 'step' ('s') do differently compared to 'next' ('n')?",
        "questionHindi": "GDB में 'step' ('s') और 'next' ('n') कमांड में क्या अंतर है?",
        "options": [
          "'step' steps INTO a function call to trace inside it; 'next' steps OVER the function call, executing it as a single line",
          "'step' runs backwards",
          "'next' terminates program",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "step enters into function definitions; next treats function calls as a single step.",
        "explanationHindi": "'step' फंक्शन के अंदर जाकर एक-एक लाइन दिखाता है; 'next' पूरे फंक्शन को एक साथ चलाकर अगली लाइन पर जाता है।"
      },
      {
        "id": "err-h19",
        "question": "What is 'Rubber Duck Debugging' in software engineering?",
        "questionHindi": "सॉफ्टवेयर इंजीनियरिंग में 'रबर डक डीबगिंग' (Rubber Duck Debugging) क्या तकनीक है?",
        "options": [
          "Explaining the code line-by-line in simple words to an inanimate object (like a rubber duck) to realize logical flaws",
          "Using yellow colored terminal",
          "Testing on water devices",
          "Automated AI testing"
        ],
        "correctIndex": 0,
        "explanation": "Verbalizing each line forces deliberate cognitive review, frequently exposing hidden logic assumptions.",
        "explanationHindi": "किसी वस्तु या खिलौने को बोलकर कोड का एक-एक कदम समझाने की तकनीक, जिससे अपनी गलती खुद समझ आ जाती है।"
      },
      {
        "id": "err-h20",
        "question": "What does errno and perror() in <errno.h> and <stdio.h> do?",
        "questionHindi": "<errno.h> में 'errno' और 'perror()' क्या करते हैं?",
        "options": [
          "errno stores integer error codes from failed system calls; perror() prints a human-readable English explanation of the error",
          "perror() reboots the computer",
          "errno counts syntax errors",
          "Both are obsolete"
        ],
        "correctIndex": 0,
        "explanation": "perror prints descriptive system error messages (e.g. \"File open error: No such file or directory\").",
        "explanationHindi": "errno सिस्टम एरर कोड रखता है और perror() उसका इंसानों के समझने योग्य विवरण प्रिंट करता है।"
      }
    ]
  },
  "file-handling": {
    "easy": [
      {
        "id": "fh-e1",
        "question": "Why is File Handling essential in C programming?",
        "questionHindi": "C प्रोग्रामिंग में फाइल हैंडलिंग (File Handling) क्यों जरूरी है?",
        "options": [
          "To permanently store data on secondary storage (hard drive/SSD) so data persists after the program terminates",
          "To speed up CPU clock",
          "Because RAM is permanent",
          "To avoid using variables"
        ],
        "correctIndex": 0,
        "explanation": "Variables in RAM disappear when a program terminates; files preserve data persistently on disk.",
        "explanationHindi": "हार्ड डिस्क पर डेटा को स्थायी रूप से सुरक्षित रखने के लिए ताकि प्रोग्राम बंद होने पर भी डेटा न मिटे।"
      },
      {
        "id": "fh-e2",
        "question": "Which standard header file must be included for File Handling functions in C?",
        "questionHindi": "C में फाइल हैंडलिंग फंक्शन्स के लिए कौन-सी हेडर फाइल शामिल करना जरूरी है?",
        "options": [
          "<stdio.h>",
          "<file.h>",
          "<stdlib.h>",
          "<io.h>"
        ],
        "correctIndex": 0,
        "explanation": "FILE type and all file functions (fopen, fclose, etc.) are declared in <stdio.h>.",
        "explanationHindi": "<stdio.h> हेडर फाइल में फाइल हैंडलिंग के सभी मानक फंक्शन्स उपलब्ध होते हैं।"
      },
      {
        "id": "fh-e3",
        "question": "What is the data type of a File Pointer in C?",
        "questionHindi": "C भाषा में फाइल पॉइंटर का डेटा प्रकार क्या होता है?",
        "options": [
          "FILE *",
          "file *",
          "int *",
          "STREAM *"
        ],
        "correctIndex": 0,
        "explanation": "FILE * is a pointer to the FILE structure defined in <stdio.h>.",
        "explanationHindi": "FILE * (कैपिटल अक्षरों में) फाइल पॉइंटर का प्रकार है।"
      },
      {
        "id": "fh-e4",
        "question": "Which function is used to Open an existing or new file in C?",
        "questionHindi": "C में किसी फाइल को खोलने के लिए कौन-सा फंक्शन उपयोग किया जाता है?",
        "options": [
          "fopen()",
          "open_file()",
          "file_open()",
          "read()"
        ],
        "correctIndex": 0,
        "explanation": "fopen(filename, mode) opens a file and returns a FILE pointer.",
        "explanationHindi": "fopen(filename, mode) फंक्शन फाइल को खोलने के लिए उपयोग होता है।"
      },
      {
        "id": "fh-e5",
        "question": "Which function is used to Close an open file in C?",
        "questionHindi": "C में खुली हुई फाइल को बंद करने के लिए कौन-सा फंक्शन उपयोग किया जाता है?",
        "options": [
          "fclose()",
          "close_file()",
          "file_exit()",
          "terminate()"
        ],
        "correctIndex": 0,
        "explanation": "fclose(fp) closes the file and flushes unwritten buffer data to disk.",
        "explanationHindi": "fclose(fp) फाइल को बंद करके बफर को डिस्क पर सुरक्षित करता है।"
      },
      {
        "id": "fh-e6",
        "question": "What does fopen() return if a file CANNOT be opened (e.g. file does not exist in read mode)?",
        "questionHindi": "यदि फाइल न खुले (जैसे फाइल मौजूद न हो), तो fopen() क्या मान लौटाता है?",
        "options": [
          "NULL",
          "0",
          "-1",
          "EOF"
        ],
        "correctIndex": 0,
        "explanation": "fopen returns NULL on failure; code must always check 'if (fp == NULL)'.",
        "explanationHindi": "fopen विफल होने पर NULL लौटाता है; इसलिए 'if (fp == NULL)' जांचना अनिवार्य है।"
      },
      {
        "id": "fh-e7",
        "question": "What does file mode \"r\" (read mode) do?",
        "questionHindi": "फाइल मोड \"r\" (रीड मोड) क्या कार्य करता है?",
        "options": [
          "Opens an existing file for reading only; if the file does not exist, fopen() fails and returns NULL",
          "Creates a new file if not found",
          "Overwrites existing file",
          "Appends to end of file"
        ],
        "correctIndex": 0,
        "explanation": "Mode \"r\" opens existing file for input only; returns NULL if file is missing.",
        "explanationHindi": "केवल पढ़ने के लिए खोलता है; यदि फाइल नहीं मिलती तो NULL लौटाता है।"
      },
      {
        "id": "fh-e8",
        "question": "What does file mode \"w\" (write mode) do if the file ALREADY exists?",
        "questionHindi": "यदि फाइल पहले से मौजूद हो, तो मोड \"w\" (राइट मोड) क्या करता है?",
        "options": [
          "Completely overwrites/truncates the existing file to zero length, erasing all previous contents",
          "Appends to the end",
          "Throws an error",
          "Makes it read-only"
        ],
        "correctIndex": 0,
        "explanation": "Mode \"w\" creates a new file or completely wipes existing file content.",
        "explanationHindi": "पुराने सारे डेटा को मिटाकर (Overwrite) नई खाली फाइल बना देता है।"
      },
      {
        "id": "fh-e9",
        "question": "What does file mode \"a\" (append mode) do?",
        "questionHindi": "फाइल मोड \"a\" (अपेंड मोड) क्या कार्य करता है?",
        "options": [
          "Opens file to write data at the END of the file without erasing previous contents",
          "Overwrites from beginning",
          "Deletes all text",
          "Reads from bottom"
        ],
        "correctIndex": 0,
        "explanation": "Mode \"a\" writes new data exclusively at the end of the existing file.",
        "explanationHindi": "पुराने डेटा को मिटाए बिना फाइल के सबसे अंत में नया डेटा जोड़ता है।"
      },
      {
        "id": "fh-e10",
        "question": "Which function writes a single character to a file stream in C?",
        "questionHindi": "फाइल में एक सिंगल कैरेक्टर लिखने के लिए कौन-सा फंक्शन उपयोग होता है?",
        "options": [
          "fputc()",
          "fgetc()",
          "fputs()",
          "putchar()"
        ],
        "correctIndex": 0,
        "explanation": "fputc(ch, fp) writes one character to the file pointed by fp.",
        "explanationHindi": "fputc(ch, fp) फाइल में एक अक्षर लिखता है।"
      },
      {
        "id": "fh-e11",
        "question": "Which function reads a single character from an open file stream in C?",
        "questionHindi": "फाइल से एक सिंगल कैरेक्टर पढ़ने के लिए कौन-सा फंक्शन है?",
        "options": [
          "fgetc()",
          "fputc()",
          "fgets()",
          "getchar()"
        ],
        "correctIndex": 0,
        "explanation": "fgetc(fp) reads the next character from the file.",
        "explanationHindi": "fgetc(fp) फाइल से अगला अक्षर पढ़ता है।"
      },
      {
        "id": "fh-e12",
        "question": "What does EOF stand for in file handling in C, and what integer value does it typically have?",
        "questionHindi": "फाइल हैंडलिंग में EOF का क्या अर्थ है और इसका संख्यात्मक मान क्या होता है?",
        "options": [
          "End Of File, constant value -1",
          "End Of Function, value 0",
          "Error On File, value 1",
          "Exit Open File, value 255"
        ],
        "correctIndex": 0,
        "explanation": "EOF indicates End of File sentinel, defined as integer -1 in <stdio.h>.",
        "explanationHindi": "End Of File (फाइल की समाप्ति), जिसका मानक मान -1 होता है।"
      },
      {
        "id": "fh-e13",
        "question": "Which function writes formatted text data to a file (like printf does for screen)?",
        "questionHindi": "फाइल में फॉर्मेटेड टेक्स्ट लिखने के लिए कौन-सा फंक्शन उपयोग होता है?",
        "options": [
          "fprintf()",
          "fscanf()",
          "fputs()",
          "sprintf()"
        ],
        "correctIndex": 0,
        "explanation": "fprintf(fp, \"format\", args...) writes formatted output to a file.",
        "explanationHindi": "fprintf(fp, ...) फाइल में फॉर्मेटेड डेटा लिखने के काम आता है।"
      },
      {
        "id": "fh-e14",
        "question": "Which function reads formatted data from a file (like scanf does for keyboard)?",
        "questionHindi": "फाइल से फॉर्मेटेड डेटा पढ़ने के लिए कौन-सा फंक्शन उपयोग होता है?",
        "options": [
          "fscanf()",
          "fprintf()",
          "fgets()",
          "sscanf()"
        ],
        "correctIndex": 0,
        "explanation": "fscanf(fp, \"format\", &args...) reads formatted input from a file stream.",
        "explanationHindi": "fscanf(fp, ...) फाइल से फॉर्मेटेड डेटा पढ़ता है।"
      },
      {
        "id": "fh-e15",
        "question": "Which function safely reads an entire string / line from a file including spaces?",
        "questionHindi": "फाइल से स्पेस सहित पूरी लाइन सुरक्षित रूप से पढ़ने वाला फंक्शन कौन-सा है?",
        "options": [
          "fgets(str, size, fp)",
          "fputs(str, fp)",
          "fscanf(fp, \"%s\", str)",
          "fgetc()"
        ],
        "correctIndex": 0,
        "explanation": "fgets reads up to size-1 characters or newline from the file safely.",
        "explanationHindi": "fgets(str, size, fp) अधिकतम साइज की सीमा के साथ पूरी पंक्ति पढ़ता है।"
      },
      {
        "id": "fh-e16",
        "question": "Which function writes an entire string to a file without formatting?",
        "questionHindi": "फाइल में पूरी स्ट्रिंग लिखने वाला सरल फंक्शन कौन-सा है?",
        "options": [
          "fputs(str, fp)",
          "fgets(str, size, fp)",
          "puts()",
          "fwrite_line()"
        ],
        "correctIndex": 0,
        "explanation": "fputs writes a null-terminated string to the file stream.",
        "explanationHindi": "fputs(str, fp) फाइल में स्ट्रिंग लिखने का कार्य करता है।"
      },
      {
        "id": "fh-e17",
        "question": "What happens if a program forgets to call fclose(fp) before terminating?",
        "questionHindi": "यदि प्रोग्राम बंद होने से पहले fclose(fp) कॉल करना भूल जाए तो क्या हो सकता है?",
        "options": [
          "Buffered data in RAM may not be written to disk (data loss) and OS file descriptors leak",
          "The computer crashes immediately",
          "The file is deleted",
          "No problem at all"
        ],
        "correctIndex": 0,
        "explanation": "Unclosed files risk data loss from unwritten output buffers and waste system descriptors.",
        "explanationHindi": "बफर में रुका हुआ डेटा गायब हो सकता है (डेटा नष्ट होना) और सिस्टम रिसोर्स लीक होते हैं।"
      },
      {
        "id": "fh-e18",
        "question": "What are the two primary categories of files handled in C?",
        "questionHindi": "C भाषा में मुख्य रूप से कौन-सी दो प्रकार की फाइलें हैंडल की जाती हैं?",
        "options": [
          "Text Files (ASCII/UTF plain text) and Binary Files (raw bytes)",
          "Audio files and video files",
          "C files and Java files",
          "Hard files and soft files"
        ],
        "correctIndex": 0,
        "explanation": "Text files store human-readable characters; Binary files store exact in-memory byte representations.",
        "explanationHindi": "टेक्स्ट फाइलें (अक्षरों वाली) और बाइनरी फाइलें (कच्ची 0 और 1 बाइट्स वाली)।"
      },
      {
        "id": "fh-e19",
        "question": "Which mode suffix indicates binary file mode on platforms like Windows?",
        "questionHindi": "बाइनरी फाइल मोड दर्शाने के लिए मोड में कौन-सा अक्षर जोड़ा जाता है?",
        "options": [
          "'b' (e.g. \"rb\", \"wb\", \"ab\")",
          "'bin'",
          "'x'",
          "'raw'"
        ],
        "correctIndex": 0,
        "explanation": "The 'b' flag prevents translation of carriage return newline characters \\r\\n.",
        "explanationHindi": "'b' अक्षर जोड़ा जाता है (जैसे \"rb\", \"wb\", \"ab\") ताकि न्यूलाइन ट्रांसलेशन न हो।"
      },
      {
        "id": "fh-e20",
        "question": "Which function resets the file position indicator to the very BEGINNING of the file?",
        "questionHindi": "फाइल पॉइंटर को वापस फाइल की शुरुआत (शून्य स्थान) पर ले जाने वाला फंक्शन कौन-सा है?",
        "options": [
          "rewind(fp)",
          "reset(fp)",
          "fstart(fp)",
          "seek_zero(fp)"
        ],
        "correctIndex": 0,
        "explanation": "rewind(fp) resets the file pointer to the beginning of the file.",
        "explanationHindi": "rewind(fp) फाइल पॉइंटर को सीधे फाइल की शुरुआत में वापस ले आता है।"
      }
    ],
    "hard": [
      {
        "id": "fh-h1",
        "question": "What does mode \"r+\" do in C fopen()?",
        "questionHindi": "C fopen() में \"r+\" मोड क्या कार्य करता है?",
        "options": [
          "Opens an existing file for BOTH Reading and Writing; file must exist (returns NULL if missing)",
          "Creates new file for reading",
          "Overwrites file completely",
          "Appends only"
        ],
        "correctIndex": 0,
        "explanation": "\"r+\" allows both reading and writing from an existing file without truncating it.",
        "explanationHindi": "पढ़ने और लिखने दोनों के लिए खोलता है; फाइल का पहले से मौजूद होना अनिवार्य है।"
      },
      {
        "id": "fh-h2",
        "question": "What is the crucial difference between \"w+\" and \"r+\" file modes?",
        "questionHindi": "\"w+\" और \"r+\" फाइल मोड में क्या महत्वपूर्ण अंतर है?",
        "options": [
          "\"w+\" TRUNCATES existing file to zero bytes (wiping previous data); \"r+\" preserves existing file contents",
          "\"w+\" cannot read",
          "\"r+\" cannot write",
          "There is no difference"
        ],
        "correctIndex": 0,
        "explanation": "\"w+\" wipes the file if it exists, while \"r+\" preserves existing content for update.",
        "explanationHindi": "\"w+\" पुराने डेटा को तुरंत मिटा देता है; जबकि \"r+\" पुराने डेटा को सुरक्षित रखता है।"
      },
      {
        "id": "fh-h3",
        "question": "What function is used for writing binary blocks of memory (e.g. structures) to disk in C?",
        "questionHindi": "डिस्क पर मेमोरी के बाइनरी ब्लॉक (जैसे स्ट्रक्चर) लिखने के लिए कौन-सा फंक्शन उपयोग होता है?",
        "options": [
          "fwrite(buffer, size, count, fp)",
          "fread(buffer, size, count, fp)",
          "fprintf(fp, buffer)",
          "write_bytes(fp, buffer)"
        ],
        "correctIndex": 0,
        "explanation": "fwrite writes count items, each of 'size' bytes, from buffer into the file.",
        "explanationHindi": "fwrite(buffer, size, count, fp) बाइनरी डेटा लिखने का मानक फंक्शन है।"
      },
      {
        "id": "fh-h4",
        "question": "What function is used for reading binary blocks of data directly into a structure or array?",
        "questionHindi": "डिस्क से बाइनरी ब्लॉक सीधे स्ट्रक्चर या ऐरे में पढ़ने वाला फंक्शन कौन-सा है?",
        "options": [
          "fread(buffer, size, count, fp)",
          "fwrite(buffer, size, count, fp)",
          "fscanf()",
          "read_all()"
        ],
        "correctIndex": 0,
        "explanation": "fread reads count objects of size bytes into memory buffer.",
        "explanationHindi": "fread(buffer, size, count, fp) बाइनरी डेटा पढ़ने का फंक्शन है।"
      },
      {
        "id": "fh-h5",
        "question": "Why is the loop: 'while (!feof(fp)) { fscanf(fp, ...); }' a well-known critical bug in C?",
        "questionHindi": "'while (!feof(fp))' का उपयोग करके फाइल पढ़ना एक प्रसिद्ध बग क्यों माना जाता है?",
        "options": [
          "feof() returns true only AFTER a read attempt fails past the end; this causes the last line to be processed or printed TWICE",
          "feof() deletes files",
          "It loops only 1 time",
          "feof() is not standard"
        ],
        "correctIndex": 0,
        "explanation": "feof() flags EOF only after a failed read; checking read return status directly avoids duplicate last records.",
        "explanationHindi": "feof केवल फाइल खत्म होने के बाद पढ़ने की कोशिश पर सत्य होता है, जिससे आखिरी लाइन दो बार प्रोसेस हो जाती है।"
      },
      {
        "id": "fh-h6",
        "question": "What is the correct idiom to loop through a text file character-by-character until EOF?",
        "questionHindi": "टेक्स्ट फाइल को एक-एक अक्षर करके EOF तक पढ़ने का सही मानक कोड क्या है?",
        "options": [
          "int ch; while ((ch = fgetc(fp)) != EOF) { /* process ch */ }",
          "char ch; while (!feof(fp)) { ch = fgetc(fp); }",
          "while (fgetc(fp))",
          "while (1) { fgetc(fp); }"
        ],
        "correctIndex": 0,
        "explanation": "'ch' must be 'int' (not char) because EOF is -1, which an unsigned char cannot represent.",
        "explanationHindi": "int ch; while ((ch = fgetc(fp)) != EOF) सही तरीका है (ch का int होना जरूरी है)।"
      },
      {
        "id": "fh-h7",
        "question": "Why must the variable holding the result of fgetc() be declared as 'int' rather than 'char'?",
        "questionHindi": "fgetc() का परिणाम रखने वाले चर को 'char' के बजाय 'int' घोषित करना क्यों अनिवार्य है?",
        "options": [
          "EOF is an integer constant (-1); on platforms where char is unsigned, an unsigned char can NEVER equal -1, creating an infinite loop",
          "int is faster than char",
          "char cannot store letters",
          "fgetc only reads numbers"
        ],
        "correctIndex": 0,
        "explanation": "Unsigned char cannot represent negative -1; declaring as int prevents infinite EOF loop bugs.",
        "explanationHindi": "EOF का मान -1 होता है; यदि char अनसाइन्ड हो तो वह कभी -1 नहीं बनेगा और लूप कभी नहीं रुकेगा।"
      },
      {
        "id": "fh-h8",
        "question": "What function allows random access positioning within a file stream?",
        "questionHindi": "फाइल में किसी भी मनचाहे स्थान पर कर्सर ले जाने के लिए कौन-सा फंक्शन उपयोग होता है?",
        "options": [
          "fseek(fp, offset, origin)",
          "ftell(fp)",
          "rewind(fp)",
          "goto_file(fp, pos)"
        ],
        "correctIndex": 0,
        "explanation": "fseek sets file position indicator to offset relative to origin (SEEK_SET, SEEK_CUR, SEEK_END).",
        "explanationHindi": "fseek(fp, offset, origin) फाइल में कर्सर को मनचाहे स्थान पर ले जाता है।"
      },
      {
        "id": "fh-h9",
        "question": "What are the three standard origin constants used in fseek()?",
        "questionHindi": "fseek() में उपयोग होने वाले तीन मानक ओरिजिन स्थिरांक कौन-से हैं?",
        "options": [
          "SEEK_SET (beginning), SEEK_CUR (current position), SEEK_END (end of file)",
          "START, CURRENT, FINISH",
          "FILE_BEGIN, FILE_MID, FILE_END",
          "TOP, CENTER, BOTTOM"
        ],
        "correctIndex": 0,
        "explanation": "SEEK_SET = start, SEEK_CUR = current, SEEK_END = end of file.",
        "explanationHindi": "SEEK_SET (फाइल की शुरुआत), SEEK_CUR (वर्तमान स्थान), SEEK_END (फाइल का अंत)।"
      },
      {
        "id": "fh-h10",
        "question": "What function returns the CURRENT byte position indicator in a file stream?",
        "questionHindi": "फाइल में वर्तमान बाइट स्थान (कर्सर कहाँ है) बताने वाला फंक्शन कौन-सा है?",
        "options": [
          "ftell(fp)",
          "fseek(fp)",
          "fpos(fp)",
          "get_byte(fp)"
        ],
        "correctIndex": 0,
        "explanation": "ftell(fp) returns the current offset in bytes from the start of the file.",
        "explanationHindi": "ftell(fp) शुरुआत से वर्तमान बाइट स्थिति (Offset) लौटाता है।"
      },
      {
        "id": "fh-h11",
        "question": "How do you find the total size of a file in bytes using fseek() and ftell() in C?",
        "questionHindi": "fseek और ftell की मदद से किसी फाइल का कुल आकार (Bytes में) कैसे ज्ञात किया जाता है?",
        "options": [
          "fseek(fp, 0, SEEK_END); long size = ftell(fp); rewind(fp);",
          "ftell(fp, SEEK_END);",
          "fseek(fp, 0, SEEK_SET);",
          "sizeof(fp)"
        ],
        "correctIndex": 0,
        "explanation": "Seek to end, tell the offset byte count, then rewind back to start.",
        "explanationHindi": "fseek(fp, 0, SEEK_END); फिर ftell(fp) से साइज पढ़ें, और rewind(fp) से वापस शुरुआत में आएं।"
      },
      {
        "id": "fh-h12",
        "question": "What does the function ferror(fp) check for?",
        "questionHindi": "ferror(fp) फंक्शन किस बात की जांच करता है?",
        "options": [
          "Checks whether an I/O read or write error has occurred on the file stream",
          "Checks if syntax errors exist",
          "Checks if file name is valid",
          "Checks if disk has virus"
        ],
        "correctIndex": 0,
        "explanation": "ferror returns non-zero if the error indicator for the stream is set.",
        "explanationHindi": "यह जांचता है कि क्या फाइल स्ट्रीम में पढ़ने या लिखने में कोई हार्डवेयर/सिस्टम त्रुटि हुई है।"
      },
      {
        "id": "fh-h13",
        "question": "What does clearerr(fp) do to a file stream?",
        "questionHindi": "clearerr(fp) फंक्शन फाइल स्ट्रीम पर क्या प्रभाव डालता है?",
        "options": [
          "Clears the end-of-file (EOF) and error indicators for the given file stream",
          "Deletes the file contents",
          "Closes the file",
          "Clears the terminal screen"
        ],
        "correctIndex": 0,
        "explanation": "clearerr resets both EOF and error flags on the stream.",
        "explanationHindi": "यह फाइल स्ट्रीम के EOF और एरर फ्लैग्स को रीसेट कर देता है।"
      },
      {
        "id": "fh-h14",
        "question": "Which function configures the internal buffer size and buffering mode of a file stream?",
        "questionHindi": "फाइल स्ट्रीम के आंतरिक बफर का आकार और मोड निर्धारित करने वाला फंक्शन कौन-सा है?",
        "options": [
          "setvbuf() or setbuf()",
          "buffer_alloc()",
          "fbuffer()",
          "make_buffer()"
        ],
        "correctIndex": 0,
        "explanation": "setvbuf(fp, buf, mode, size) sets buffering (_IOFBF full, _IOLBF line, _IONBF none).",
        "explanationHindi": "setvbuf() या setbuf() द्वारा फाइल की बफरिंग रणनीति निर्धारित की जाती है।"
      },
      {
        "id": "fh-h15",
        "question": "What is the difference between Text Mode and Binary Mode carriage return handling on Windows?",
        "questionHindi": "विंडोज पर टेक्स्ट मोड और बाइनरी मोड में कैरिज रिटर्न handling में क्या अंतर होता है?",
        "options": [
          "In text mode, '\\n' is translated to/from '\\r\\n' on disk; in binary mode, bytes are written exactly as-is with zero translation",
          "Binary mode deletes newlines",
          "Text mode deletes letters",
          "There is no difference on Windows"
        ],
        "correctIndex": 0,
        "explanation": "Text mode translates \\n to \\r\\n on write and back on read; binary mode preserves raw bytes.",
        "explanationHindi": "टेक्स्ट मोड में '\\n' को '\\r\\n' में बदल दिया जाता है; बाइनरी मोड में बिना किसी बदलाव के सटीक बाइट्स लिखी जाती हैं।"
      },
      {
        "id": "fh-h16",
        "question": "How do you rename an existing file on disk in standard C (<stdio.h>)?",
        "questionHindi": "C भाषा में डिस्क पर किसी फाइल का नाम बदलने (Rename) के लिए कौन-सा फंक्शन है?",
        "options": [
          "rename(old_name, new_name)",
          "file_rename()",
          "mv()",
          "change_name()"
        ],
        "correctIndex": 0,
        "explanation": "rename(old_path, new_path) renames or moves a file on disk.",
        "explanationHindi": "rename(old_name, new_name) फंक्शन फाइल का नाम बदलता है।"
      },
      {
        "id": "fh-h17",
        "question": "How do you delete/remove an existing file from disk in standard C (<stdio.h>)?",
        "questionHindi": "C भाषा में डिस्क से किसी फाइल को हमेशा के लिए हटाने (Delete) का फंक्शन कौन-सा है?",
        "options": [
          "remove(filename)",
          "delete(filename)",
          "unlink_all()",
          "rm_file()"
        ],
        "correctIndex": 0,
        "explanation": "remove(filename) deletes the file from the filesystem.",
        "explanationHindi": "remove(filename) फंक्शन फाइल को डिस्क से मिटा देता है।"
      },
      {
        "id": "fh-h18",
        "question": "What does tmpfile() do in C file handling?",
        "questionHindi": "C भाषा में 'tmpfile()' फंक्शन क्या कार्य करता है?",
        "options": [
          "Creates a temporary binary file opened in \"wb+\" mode that is automatically deleted when closed or on program exit",
          "Deletes all temporary files",
          "Reads Windows temp folder",
          "Creates an empty text file"
        ],
        "correctIndex": 0,
        "explanation": "tmpfile generates a unique temporary file auto-deleted upon fclose.",
        "explanationHindi": "एक अस्थायी फाइल बनाता है जो फाइल बंद होते ही अपने आप डिस्क से मिट जाती है।"
      },
      {
        "id": "fh-h19",
        "question": "Why is storing raw pointer addresses inside a binary file on disk a major error?",
        "questionHindi": "डिस्क की बाइनरी फाइल में पॉइंटर एड्रेस सेव करना एक गंभीर गलती क्यों है?",
        "options": [
          "RAM addresses change every execution run (ASLR and new heap addresses); reading them back loads invalid dangling pointers",
          "Pointers cannot be written to files",
          "Pointers take 100 bytes",
          "File size doubles"
        ],
        "correctIndex": 0,
        "explanation": "Pointers only have meaning within the active memory space of that single run.",
        "explanationHindi": "क्योंकि अगली बार प्रोग्राम चलने पर रैम के पते बदल जाते हैं, जिससे डैंगलिंग पॉइंटर्स क्रैश करेंगे।"
      },
      {
        "id": "fh-h20",
        "question": "What is the recommended atomic pattern for safely updating a critical file without data loss during a power failure?",
        "questionHindi": "बिजली गुल होने पर भी डेटा सुरक्षित रखने के लिए फाइल अपडेट करने का सुरक्षित तरीका क्या है?",
        "options": [
          "Write new data to a temporary file (e.g. data.tmp), flush and close it, then call rename(\"data.tmp\", \"data.dat\")",
          "Directly overwrite with \"w\"",
          "Never close the file",
          "Use \"a+\" only"
        ],
        "correctIndex": 0,
        "explanation": "Writing to temp and atomic renaming prevents corrupting the original file if a crash occurs midway.",
        "explanationHindi": "पहले अस्थायी फाइल में लिखकर बंद करें, फिर rename द्वारा परमाणु (Atomic) रूप से बदलें।"
      }
    ]
  }
};


/**
 * Universal question provider that returns all 40 questions for any given topic
 * (20 Easy + 20 Hard) with complete explanations and authentic Hindi.
 */
export function getTopicQuestionBank(topicId: string, topicTitle?: string, topicCategory?: string): QuizQuestion[] {
  const repo = TOPIC_RAW_BANKS[topicId];
  if (repo && repo.easy.length >= 20 && repo.hard.length >= 20) {
    const easyList: QuizQuestion[] = repo.easy.slice(0, 20).map((q) => ({ ...q, difficulty: 'easy' }));
    const hardList: QuizQuestion[] = repo.hard.slice(0, 20).map((q) => ({ ...q, difficulty: 'hard' }));
    return [...easyList, ...hardList];
  }

  // Fallback in case an unknown topic ID is requested
  const fallbackList: QuizQuestion[] = [];
  for (let i = 1; i <= 20; i++) {
    fallbackList.push({
      id: `${topicId}-e${i}`,
      difficulty: 'easy',
      question: `[Fundamental Q${i}] Which statement about ${topicTitle || topicId} is correct?`,
      questionHindi: `[सरल प्रश्न ${i}] ${topicTitle || topicId} के संबंध में कौन-सा कथन सत्य है?`,
      options: [
        'Syntax rules are validated strictly by the C compiler',
        'Variables occupy infinite memory',
        'Functions cannot be used',
        'Semicolons are prohibited'
      ],
      correctIndex: 0,
      explanation: 'Fundamental concept ensures memory safety and correct behavior.',
      explanationHindi: 'यह C भाषा का मौलिक नियम है जो प्रोग्राम की सही कार्यप्रणाली सुनिश्चित करता है।'
    });
  }
  for (let i = 1; i <= 20; i++) {
    fallbackList.push({
      id: `${topicId}-h${i}`,
      difficulty: 'hard',
      question: `[Advanced Q${i}] In an advanced scenario with ${topicTitle || topicId}, what memory behavior occurs?`,
      questionHindi: `[कठिन प्रश्न ${i}] ${topicTitle || topicId} के जटिल उपयोग में क्या प्रभाव पड़ेगा?`,
      options: [
        'Memory alignment and precedence apply according to ISO C specification',
        'Automatic garbage collection occurs',
        'CPU hardware fault occurs immediately',
        'OS replaces code with assembly'
      ],
      correctIndex: 0,
      explanation: 'Advanced C execution adheres strictly to standard memory alignment rules.',
      explanationHindi: 'C मानक के अनुसार मेमोरी अलाइनमेंट और ऑपरेटर नियमों का कड़ाई से पालन होता है।'
    });
  }
  return fallbackList;
}

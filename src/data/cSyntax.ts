import { SyntaxItem } from '../types';

export const C_SYNTAX_DATA: SyntaxItem[] = [
  {
    id: 'syn-main-structure',
    title: 'Program Entry & printf()',
    titleHindi: 'प्रोग्राम की संरचना और printf()',
    category: 'Basics',
    syntaxTemplate: `#include <stdio.h>\n\nint main() {\n    printf("Format %d\\n", value);\n    return 0;\n}`,
    description: 'Every C program starts execution from main(). stdio.h provides standard console input/output functions.',
    descriptionHindi: 'हर C प्रोग्राम main() फ़ंक्शन से शुरू होता है। stdio.h कंसोल इनपुट/आउटपुट प्रदान करता है।',
    exampleSnippet: `#include <stdio.h>\n\nint main() {\n    int year = 2026;\n    printf("C-Guru %d\\n", year);\n    return 0;\n}`,
    notes: 'Always terminate C statements with a semicolon (;) and return 0 to signal clean termination.'
  },
  {
    id: 'syn-scanf',
    title: 'User Input with scanf()',
    titleHindi: 'scanf() द्वारा यूज़र इनपुट',
    category: 'Basics',
    syntaxTemplate: `scanf("%d %f %c", &intVar, &floatVar, &charVar);`,
    description: 'Reads formatted input from keyboard into memory addresses using the address-of operator (&).',
    descriptionHindi: 'कीबोर्ड से इनपुट लेकर वेरिएबल के मेमोरी एड्रेस (&) में मान स्टोर करता है।',
    exampleSnippet: `#include <stdio.h>\n\nint main() {\n    int age = 20;\n    printf("Age = %d\\n", age);\n    return 0;\n}`,
    notes: 'Strings (%s) do not require & in scanf because an array name already decays to a pointer.'
  },
  {
    id: 'syn-if-else',
    title: 'if - else if - else Branching',
    titleHindi: 'if - else if - else निर्णय संरचना',
    category: 'Conditionals',
    syntaxTemplate: `if (condition1) {\n    // block 1\n} else if (condition2) {\n    // block 2\n} else {\n    // fallback\n}`,
    description: 'Executes a specific block based on boolean evaluation (non-zero is true, 0 is false).',
    descriptionHindi: 'शर्त के सत्य (non-zero) या असत्य (0) होने के आधार पर कोड ब्लॉक चलाता है।',
    exampleSnippet: `#include <stdio.h>\n\nint main() {\n    int marks = 86;\n    if (marks >= 75) printf("Distinction\\n");\n    else if (marks >= 40) printf("Pass\\n");\n    else printf("Retry\\n");\n    return 0;\n}`,
    notes: 'Use == for comparison, never = (assignment) inside an if condition.'
  },
  {
    id: 'syn-switch',
    title: 'switch-case Multi-Branch',
    titleHindi: 'switch-case बहु-विकल्प कथन',
    category: 'Conditionals',
    syntaxTemplate: `switch (expr) {\n    case 1:\n        // code\n        break;\n    default:\n        // fallback\n}`,
    description: 'Cleanly dispatches integer or char expressions to matching constant case labels.',
    descriptionHindi: 'integer या char मान के अनुसार सीधे संबंधित case पर जंप करता है।',
    exampleSnippet: `#include <stdio.h>\n\nint main() {\n    int day = 2;\n    switch (day) {\n        case 1: printf("Mon\\n"); break;\n        case 2: printf("Tue\\n"); break;\n        default: printf("Other\\n");\n    }\n    return 0;\n}`,
    notes: 'Missing break causes fall-through into subsequent case statements.'
  },
  {
    id: 'syn-for-loop',
    title: 'for Loop Iteration',
    titleHindi: 'for लूप सिंटैक्स',
    category: 'Loops',
    syntaxTemplate: `for (init; condition; update) {\n    // repeated body\n}`,
    description: 'Ideal count-controlled loop combining initialization, condition test, and increment/decrement in one header.',
    descriptionHindi: 'निश्चित गिनती के लिए उपयुक्त लूप जिसमें प्रारंभ, शर्त और बदलाव एक ही पंक्ति में होते हैं।',
    exampleSnippet: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        printf("%d ", i * i);\n    }\n    return 0;\n}`,
    notes: 'Any of the three clauses in for(;;) can be omitted, though semicolons remain mandatory.'
  },
  {
    id: 'syn-while-do',
    title: 'while & do-while Loops',
    titleHindi: 'while और do-while लूप',
    category: 'Loops',
    syntaxTemplate: `while (cond) { /* 0+ times */ }\n\ndo {\n    /* 1+ times */\n} while (cond);`,
    description: 'while tests condition before entering the body; do-while guarantees at least one execution.',
    descriptionHindi: 'while पहले शर्त जांचता है; do-while कम से कम एक बार कोड अवश्य चलाता है।',
    exampleSnippet: `#include <stdio.h>\n\nint main() {\n    int n = 1;\n    do {\n        printf("Step %d\\n", n);\n        n++;\n    } while (n <= 3);\n    return 0;\n}`,
    notes: 'Notice the trailing semicolon required at the end of do { ... } while (cond);'
  },
  {
    id: 'syn-functions',
    title: 'Function Prototype & Definition',
    titleHindi: 'फ़ंक्शन प्रोटोटाइप और परिभाषा',
    category: 'Functions',
    syntaxTemplate: `returnType funcName(type1 param1, type2 param2);\n\nreturnType funcName(type1 param1, type2 param2) {\n    return value;\n}`,
    description: 'Modularizes programs into reusable units with clear parameter types and return type.',
    descriptionHindi: 'प्रोग्राम को छोटे, पुनः उपयोग योग्य भागों में बांटता है जिससे कोड साफ रहता है।',
    exampleSnippet: `#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\n\nint main() {\n    printf("Sum = %d\\n", add(12, 18));\n    return 0;\n}`,
    notes: 'Declare prototypes above main() if the function definition appears below main().'
  },
  {
    id: 'syn-pointers',
    title: 'Pointer Declaration & Dereference',
    titleHindi: 'पॉइंटर घोषणा और डीरेफरेंस (*)',
    category: 'Pointers',
    syntaxTemplate: `int x = 10;\nint *ptr = &x;   // store address\n*ptr = 25;       // modify via address`,
    description: 'Pointers store memory addresses of variables and allow indirect read/write and pass-by-reference.',
    descriptionHindi: 'पॉइंटर किसी वेरिएबल का मेमोरी एड्रेस रखता है और *ptr से उसका मान सीधा बदल सकता है।',
    exampleSnippet: `#include <stdio.h>\n\nint main() {\n    int val = 40;\n    int *p = &val;\n    *p = 99;\n    printf("Updated val = %d\\n", val);\n    return 0;\n}`,
    notes: 'Initialize unpointed pointers to NULL to prevent wild pointer dereferences.'
  },
  {
    id: 'syn-struct',
    title: 'struct User-Defined Type',
    titleHindi: 'struct (स्ट्रक्चर) सिंटैक्स',
    category: 'Structures',
    syntaxTemplate: `struct Student {\n    int roll;\n    char name[32];\n    float cgpa;\n};`,
    description: 'Groups variables of different data types under one cohesive record type.',
    descriptionHindi: 'अलग-अलग डेटा प्रकार के वेरिएबल्स को एक ही रिकॉर्ड यूनिट में समूहबद्ध करता है।',
    exampleSnippet: `#include <stdio.h>\n\nstruct Point { int x; int y; };\n\nint main() {\n    struct Point p = {10, 20};\n    printf("(%d, %d)\\n", p.x, p.y);\n    return 0;\n}`,
    notes: 'Use dot (.) with struct variables and arrow (->) with struct pointers.'
  },
  {
    id: 'syn-malloc-file',
    title: 'Dynamic Memory & File I/O',
    titleHindi: 'डायनामिक मेमोरी (malloc) और फ़ाइल I/O',
    category: 'Memory & Files',
    syntaxTemplate: `int *arr = (int *)malloc(n * sizeof(int));\nfree(arr);\n\nFILE *fp = fopen("data.txt", "w");\nfprintf(fp, "Saved");\nfclose(fp);`,
    description: 'Allocates heap arrays dynamically at runtime and persists output safely to disk files.',
    descriptionHindi: 'रनटाइम पर हीप मेमोरी आवंटित करता है और डेटा को स्थायी फ़ाइल में सुरक्षित लिखता है।',
    exampleSnippet: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *p = (int *)malloc(sizeof(int));\n    if (p != NULL) {\n        *p = 55;\n        printf("Heap value: %d\\n", *p);\n        free(p);\n    }\n    return 0;\n}`,
    notes: 'Always pair malloc/calloc with free() and fopen() with NULL check + fclose().'
  }
];

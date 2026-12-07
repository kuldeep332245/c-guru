import { FlowchartDiagram } from '../types';

export const FLOWCHARTS_DATA: FlowchartDiagram[] = [
  {
    id: 'fc-even-odd',
    title: 'Check Even or Odd Number',
    titleHindi: 'सम (Even) या विषम (Odd) संख्या की जांच',
    category: 'Control Logic',
    summary: 'Uses modulo operator (%) to test divisibility by 2 and branch into Even or Odd output.',
    summaryHindi: 'मॉड्यूलो ऑपरेटर (%) से 2 के भागफल शेषफल की जांच कर सम या विषम परिणाम देता है।',
    nodes: [
      {
        id: 'n1',
        shape: 'oval',
        label: 'Start',
        labelHindi: 'प्रारंभ (Start)',
        detail: 'Begin program execution',
        detailHindi: 'प्रोग्राम की शुरुआत',
        next: 'n2'
      },
      {
        id: 'n2',
        shape: 'parallelogram',
        label: 'Read Integer N',
        labelHindi: 'संख्या N पढ़ें',
        detail: 'scanf("%d", &n)',
        detailHindi: 'यूज़र से संख्या N इनपुट लें',
        next: 'n3'
      },
      {
        id: 'n3',
        shape: 'diamond',
        label: 'Is N % 2 == 0 ?',
        labelHindi: 'क्या N % 2 == 0 ?',
        detail: 'Check remainder when divided by 2',
        detailHindi: '2 से भाग देने पर शेषफल जांचें',
        yesNext: 'n4',
        noNext: 'n5'
      },
      {
        id: 'n4',
        shape: 'rectangle',
        label: 'Print "EVEN"',
        labelHindi: '"EVEN (सम)" प्रिंट करें',
        detail: 'Remainder is 0',
        detailHindi: 'शेषफल 0 है',
        next: 'n6'
      },
      {
        id: 'n5',
        shape: 'rectangle',
        label: 'Print "ODD"',
        labelHindi: '"ODD (विषम)" प्रिंट करें',
        detail: 'Remainder is non-zero',
        detailHindi: 'शेषफल 1 है',
        next: 'n6'
      },
      {
        id: 'n6',
        shape: 'oval',
        label: 'Stop',
        labelHindi: 'समाप्त (Stop)',
        detail: 'return 0;',
        detailHindi: 'प्रोग्राम समाप्त'
      }
    ],
    cCode: `#include <stdio.h>\n\nint main() {\n    int n = 14;\n    if (n % 2 == 0) {\n        printf("%d is EVEN\\n", n);\n    } else {\n        printf("%d is ODD\\n", n);\n    }\n    return 0;\n}`,
    explanationEn: 'When N % 2 equals 0, N divides evenly by 2 and takes the True branch; otherwise it takes the False branch.',
    explanationHindi: 'जब N % 2 == 0 होता है तो संख्या सम (Even) होती है, अन्यथा विषम (Odd) प्रिंट होती है।'
  },
  {
    id: 'fc-factorial',
    title: 'Factorial of N (Loop Logic)',
    titleHindi: 'N का फैक्टोरियल (लूप लॉजिक)',
    category: 'Loops',
    summary: 'Demonstrates cumulative multiplication inside a for loop from 1 up to N.',
    summaryHindi: '1 से N तक क्रमिक गुणा करके फैक्टोरियल (N!) निकालने का लूप फ्लो।',
    nodes: [
      {
        id: 'n1',
        shape: 'oval',
        label: 'Start',
        labelHindi: 'प्रारंभ',
        detail: 'Initialize',
        detailHindi: 'शुरुआत',
        next: 'n2'
      },
      {
        id: 'n2',
        shape: 'parallelogram',
        label: 'Input N',
        labelHindi: 'N इनपुट लें',
        detail: 'Set fact = 1, i = 1',
        detailHindi: 'fact = 1 और i = 1 सेट करें',
        next: 'n3'
      },
      {
        id: 'n3',
        shape: 'diamond',
        label: 'Is i <= N ?',
        labelHindi: 'क्या i <= N ?',
        detail: 'Loop boundary condition',
        detailHindi: 'लूप की शर्त जांचें',
        yesNext: 'n4',
        noNext: 'n5'
      },
      {
        id: 'n4',
        shape: 'rectangle',
        label: 'fact = fact * i; i++',
        labelHindi: 'fact = fact * i; i++',
        detail: 'Multiply and increment counter',
        detailHindi: 'गुणा करें और i बढ़ाएं',
        next: 'n3'
      },
      {
        id: 'n5',
        shape: 'parallelogram',
        label: 'Print fact',
        labelHindi: 'fact प्रिंट करें',
        detail: 'Display final result',
        detailHindi: 'अंतिम मान दिखाएं',
        next: 'n6'
      },
      {
        id: 'n6',
        shape: 'oval',
        label: 'Stop',
        labelHindi: 'समाप्त',
        detail: 'return 0;',
        detailHindi: 'प्रोग्राम समाप्त'
      }
    ],
    cCode: `#include <stdio.h>\n\nint main() {\n    int n = 5;\n    long long fact = 1;\n    for (int i = 1; i <= n; i++) {\n        fact *= i;\n    }\n    printf("Factorial of %d = %lld\\n", n, fact);\n    return 0;\n}`,
    explanationEn: 'Each loop iteration multiplies fact by i until i exceeds N, then exits to print the factorial.',
    explanationHindi: 'हर चक्र में fact को i से गुणा किया जाता है जब तक i <= N हो, उसके बाद परिणाम प्रिंट होता है।'
  },
  {
    id: 'fc-fibonacci',
    title: 'Fibonacci Sequence Generation',
    titleHindi: 'फिबोनैचि श्रृंखला (Fibonacci Series)',
    category: 'Series',
    summary: 'Generates the next term by adding the previous two terms iteratively.',
    summaryHindi: 'पिछले दो पदों को जोड़कर श्रृंखला का अगला पद तैयार करने की प्रक्रिया।',
    nodes: [
      {
        id: 'n1',
        shape: 'oval',
        label: 'Start',
        labelHindi: 'प्रारंभ',
        detail: 'a = 0, b = 1',
        detailHindi: 'a = 0, b = 1 मान सेट करें',
        next: 'n2'
      },
      {
        id: 'n2',
        shape: 'parallelogram',
        label: 'Read Terms Count N',
        labelHindi: 'पदों की संख्या N पढ़ें',
        detail: 'Set i = 1',
        detailHindi: 'i = 1 सेट करें',
        next: 'n3'
      },
      {
        id: 'n3',
        shape: 'diamond',
        label: 'Is i <= N ?',
        labelHindi: 'क्या i <= N ?',
        detail: 'Check remaining terms',
        detailHindi: 'शेष पद जांचें',
        yesNext: 'n4',
        noNext: 'n5'
      },
      {
        id: 'n4',
        shape: 'rectangle',
        label: 'Print a; next = a+b; a=b; b=next',
        labelHindi: 'a प्रिंट करें; next=a+b; आगे बढ़ाएं',
        detail: 'Shift pair forward and i++',
        detailHindi: 'a, b को अगले मान से बदलें',
        next: 'n3'
      },
      {
        id: 'n5',
        shape: 'oval',
        label: 'Stop',
        labelHindi: 'समाप्त',
        detail: 'Series complete',
        detailHindi: 'श्रृंखला पूर्ण'
      }
    ],
    cCode: `#include <stdio.h>\n\nint main() {\n    int n = 7, a = 0, b = 1;\n    for (int i = 1; i <= n; i++) {\n        printf("%d ", a);\n        int next = a + b;\n        a = b;\n        b = next;\n    }\n    return 0;\n}`,
    explanationEn: 'Tracks two rolling variables a and b, advancing them each iteration to emit the Fibonacci series.',
    explanationHindi: 'दो वेरिएबल्स a और b के मान को हर स्टेप में जोड़कर और शिफ्ट करके फिबोनैचि श्रृंखला बनती है।'
  },
  {
    id: 'fc-palindrome',
    title: 'Reverse & Palindrome Number Check',
    titleHindi: 'संख्या रिवर्स और पैलिंड्रोम जांच',
    category: 'Number Theory',
    summary: 'Extracts digits using % 10 and / 10 to reverse an integer and compare with original.',
    summaryHindi: '% 10 और / 10 से अंकों को उल्टा करके मूल संख्या से तुलना करना।',
    nodes: [
      {
        id: 'n1',
        shape: 'oval',
        label: 'Start',
        labelHindi: 'प्रारंभ',
        detail: 'rev = 0',
        detailHindi: 'rev = 0',
        next: 'n2'
      },
      {
        id: 'n2',
        shape: 'parallelogram',
        label: 'Input N, copy temp = N',
        labelHindi: 'N इनपुट लें, temp = N',
        detail: 'Preserve original value',
        detailHindi: 'मूल मान सुरक्षित रखें',
        next: 'n3'
      },
      {
        id: 'n3',
        shape: 'diamond',
        label: 'While N > 0 ?',
        labelHindi: 'जब तक N > 0 ?',
        detail: 'Extract each digit',
        detailHindi: 'हर अंक अलग करें',
        yesNext: 'n4',
        noNext: 'n5'
      },
      {
        id: 'n4',
        shape: 'rectangle',
        label: 'rev = rev*10 + (N%10); N /= 10',
        labelHindi: 'rev = rev*10 + (N%10); N /= 10',
        detail: 'Append last digit to rev',
        detailHindi: 'अंतिम अंक जोड़ें और N घटाएं',
        next: 'n3'
      },
      {
        id: 'n5',
        shape: 'diamond',
        label: 'Is rev == temp ?',
        labelHindi: 'क्या rev == temp ?',
        detail: 'Compare reversed with original',
        detailHindi: 'उल्टी संख्या की तुलना करें',
        yesNext: 'n6',
        noNext: 'n6'
      },
      {
        id: 'n6',
        shape: 'oval',
        label: 'Print Result & Stop',
        labelHindi: 'परिणाम प्रिंट कर समाप्त करें',
        detail: 'return 0;',
        detailHindi: 'प्रोग्राम समाप्त'
      }
    ],
    cCode: `#include <stdio.h>\n\nint main() {\n    int n = 121, temp = n, rev = 0;\n    while (n > 0) {\n        rev = rev * 10 + (n % 10);\n        n /= 10;\n    }\n    printf(temp == rev ? "Palindrome\\n" : "Not Palindrome\\n");\n    return 0;\n}`,
    explanationEn: 'Digit extraction rebuilds the reversed integer; matching temp confirms a palindrome.',
    explanationHindi: '% 10 से अंतिम अंक निकालकर rev बनाया जाता है; दोनों बराबर हों तो संख्या पैलिंड्रोम है।'
  }
];

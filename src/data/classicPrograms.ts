import { ClassicProgram } from '../types';

export const CLASSIC_PROGRAMS: ClassicProgram[] = [
  {
    id: 'prog-fibonacci',
    title: 'Fibonacci Series Generator',
    titleHindi: 'फिबोनैचि श्रृंखला (Fibonacci Series)',
    category: 'Series',
    difficulty: 'Easy',
    description: 'Prints the classic Fibonacci sequence where each number is the sum of the two preceding ones.',
    descriptionHindi: 'क्लासिक फिबोनैचि श्रृंखला प्रिंट करता है जहाँ हर पद पिछले दो पदों का योग होता है।',
    logicPoints: {
      en: [
        'Initialize a = 0 and b = 1 as the first two terms.',
        'Repeat N times: print a, compute next = a + b, then shift a = b and b = next.'
      ],
      hi: [
        'प्रारंभिक दो पद a = 0 और b = 1 सेट करें।',
        'N बार दोहराएं: a प्रिंट करें, next = a + b निकालें, फिर a = b और b = next करें।'
      ]
    },
    code: `#include <stdio.h>

int main() {
    int n = 8, a = 0, b = 1, next;
    printf("Fibonacci (%d terms): ", n);
    for (int i = 1; i <= n; i++) {
        printf("%d ", a);
        next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
    return 0;
}`,
    output: 'Fibonacci (8 terms): 0 1 1 2 3 5 8 13',
    flowchartId: 'fc-fibonacci'
  },
  {
    id: 'prog-prime-check',
    title: 'Prime Number Checker',
    titleHindi: 'अभाज्य संख्या (Prime Number) जांच',
    category: 'Prime & Factors',
    difficulty: 'Easy',
    description: 'Checks whether a given integer is prime using O(sqrt(n)) trial division.',
    descriptionHindi: 'O(sqrt(n)) विधि द्वारा जांचता है कि दी गई संख्या अभाज्य (Prime) है या नहीं।',
    logicPoints: {
      en: [
        'Numbers <= 1 are not prime.',
        'Check divisors from i = 2 up to i * i <= n; if any divides evenly, break early.'
      ],
      hi: [
        '1 या उससे छोटी संख्या अभाज्य नहीं होती।',
        'i = 2 से i * i <= n तक भाजक जांचें; भाग लगने पर लूप रोक दें।'
      ]
    },
    code: `#include <stdio.h>

int main() {
    int n = 29, isPrime = 1;
    if (n <= 1) isPrime = 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            isPrime = 0;
            break;
        }
    }
    printf("%d is %s\\n", n, isPrime ? "PRIME" : "NOT PRIME");
    return 0;
}`,
    output: '29 is PRIME'
  },
  {
    id: 'prog-palindrome',
    title: 'Palindrome Number Check',
    titleHindi: 'पैलिंड्रोम संख्या की जांच',
    category: 'Number Logic',
    difficulty: 'Easy',
    description: 'Reverses the digits of an integer and checks if it equals the original value.',
    descriptionHindi: 'संख्या के अंकों को उल्टा करके मूल संख्या से मिलान करता है।',
    logicPoints: {
      en: [
        'Store original number in temp.',
        'Extract last digit via n % 10, build rev = rev * 10 + digit, divide n by 10.'
      ],
      hi: [
        'मूल संख्या को temp में सुरक्षित रखें।',
        'n % 10 से अंतिम अंक निकालकर rev बनाएं और मूल संख्या से तुलना करें।'
      ]
    },
    code: `#include <stdio.h>

int main() {
    int n = 12321, temp = n, rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    printf("%d is %s\\n", temp, temp == rev ? "Palindrome" : "Not Palindrome");
    return 0;
}`,
    output: '12321 is Palindrome',
    flowchartId: 'fc-palindrome'
  },
  {
    id: 'prog-armstrong',
    title: 'Armstrong Number Check (3-Digit)',
    titleHindi: 'आर्मस्ट्रांग संख्या (Armstrong Number)',
    category: 'Number Logic',
    difficulty: 'Medium',
    description: 'Verifies if the sum of cubes of a 3-digit number equals the number itself (e.g., 153 = 1^3 + 5^3 + 3^3).',
    descriptionHindi: 'जांचता है कि तीन अंकों की संख्या के अंकों के घनों का योग मूल संख्या के बराबर है या नहीं।',
    logicPoints: {
      en: [
        'Extract each digit d = n % 10.',
        'Accumulate sum += d * d * d until n becomes 0.'
      ],
      hi: [
        'प्रत्येक अंक d = n % 10 अलग करें।',
        'sum += d * d * d जोड़ते जाएं और अंत में तुलना करें।'
      ]
    },
    code: `#include <stdio.h>

int main() {
    int n = 153, temp = n, sum = 0;
    while (n > 0) {
        int d = n % 10;
        sum += d * d * d;
        n /= 10;
    }
    printf("%d -> %s\\n", temp, sum == temp ? "Armstrong Number" : "Not Armstrong");
    return 0;
}`,
    output: '153 -> Armstrong Number'
  },
  {
    id: 'prog-pyramid',
    title: 'Star Pyramid Pattern',
    titleHindi: 'स्टार पिरामिड पैटर्न',
    category: 'Patterns',
    difficulty: 'Medium',
    description: 'Uses nested loops for leading spaces and symmetric stars.',
    descriptionHindi: 'नेस्टेड लूप्स की मदद से स्पेस और तारे (*) का सममित पिरामिड बनाता है।',
    logicPoints: {
      en: [
        'Outer loop controls row number i from 1 to rows.',
        'First inner loop prints (rows - i) spaces; second prints (2 * i - 1) stars.'
      ],
      hi: [
        'बाहरी लूप पंक्तियों (1 से rows) को नियंत्रित करता है।',
        'पहला आंतरिक लूप स्पेस और दूसरा (2 * i - 1) तारे प्रिंट करता है।'
      ]
    },
    code: `#include <stdio.h>

int main() {
    int rows = 4;
    for (int i = 1; i <= rows; i++) {
        for (int s = 1; s <= rows - i; s++) printf(" ");
        for (int k = 1; k <= 2 * i - 1; k++) printf("*");
        printf("\\n");
    }
    return 0;
}`,
    output: '   *\n  ***\n *****\n*******'
  },
  {
    id: 'prog-factorial-rec',
    title: 'Factorial Using Recursion',
    titleHindi: 'रिकर्शन द्वारा फैक्टोरियल',
    category: 'Series',
    difficulty: 'Medium',
    description: 'Computes N! recursively using base condition n <= 1.',
    descriptionHindi: 'रिकर्सिव फ़ंक्शन और बेस कंडीशन (n <= 1) की सहायता से फैक्टोरियल निकालता है।',
    logicPoints: {
      en: [
        'Base case returns 1 when n <= 1.',
        'Recursive step returns n * factorial(n - 1).'
      ],
      hi: [
        'बेस केस n <= 1 पर 1 लौटाता है।',
        'रिकर्सिव कॉल n * factorial(n - 1) की गणना करता है।'
      ]
    },
    code: `#include <stdio.h>

long long fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main() {
    int n = 6;
    printf("%d! = %lld\\n", n, fact(n));
    return 0;
}`,
    output: '6! = 720',
    flowchartId: 'fc-factorial'
  },
  {
    id: 'prog-string-reverse',
    title: 'Reverse String In-Place (Pointers)',
    titleHindi: 'पॉइंटर्स से स्ट्रिंग रिवर्स करना',
    category: 'Strings & Math',
    difficulty: 'Hard',
    description: 'Swaps characters from both ends toward the center without allocating a second buffer.',
    descriptionHindi: 'अतिरिक्त मेमोरी के बिना स्ट्रिंग के दोनों सिरों के अक्षरों की अदला-बदली करता है।',
    logicPoints: {
      en: [
        'Find string length using pointer or strlen().',
        'Swap s[left] and s[right] while left < right.'
      ],
      hi: [
        'स्ट्रिंग की लंबाई ज्ञात करें।',
        'left < right तक दोनों सिरों के कैरेक्टर स्वैप करें।'
      ]
    },
    code: `#include <stdio.h>
#include <string.h>

int main() {
    char str[] = "C-GURU";
    int left = 0, right = (int)strlen(str) - 1;
    while (left < right) {
        char tmp = str[left];
        str[left++] = str[right];
        str[right--] = tmp;
    }
    printf("Reversed: %s\\n", str);
    return 0;
}`,
    output: 'Reversed: URUG-C'
  },
  {
    id: 'prog-bubble-sort',
    title: 'Bubble Sort Array Ascending',
    titleHindi: 'बबल सॉर्ट (Bubble Sort) एल्गोरिदम',
    category: 'Strings & Math',
    difficulty: 'Medium',
    description: 'Sorts an integer array in ascending order by repeatedly swapping adjacent out-of-order elements.',
    descriptionHindi: 'आसन्न तत्वों की तुलना और स्वैप करके ऐरे को बढ़ते क्रम में व्यवस्थित करता है।',
    logicPoints: {
      en: [
        'Compare arr[j] > arr[j + 1] in inner loop.',
        'Largest unsorted value bubbles to the end on each pass.'
      ],
      hi: [
        'आंतरिक लूप में arr[j] > arr[j + 1] की तुलना करें।',
        'हर पास में सबसे बड़ा तत्व अंत में पहुंच जाता है।'
      ]
    },
    code: `#include <stdio.h>

int main() {
    int a[] = {34, 12, 5, 67, 21};
    int n = 5;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
            }
        }
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
    output: '5 12 21 34 67'
  }
];

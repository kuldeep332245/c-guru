import { BugQuestion } from '../types';

export const BUG_QUESTIONS: BugQuestion[] = [
  {
    id: 'bug-1',
    title: 'Assignment Inside Condition',
    titleHindi: 'शर्त के अंदर तुलना (==) की जगह असाइनमेंट (=)',
    difficulty: 'Beginner',
    bugType: 'Logical Error',
    buggyCode: `#include <stdio.h>

int main() {
    int x = 5;
    if (x = 10) {
        printf("x is 10\\n");
    }
    return 0;
}`,
    hint: 'Look closely at the operator used inside if (x = 10).',
    hintHindi: 'if (x = 10) के अंदर प्रयुक्त ऑपरेटर को ध्यान से देखें।',
    options: [
      'Missing semicolon after if',
      'Used assignment (=) instead of equality comparison (==)',
      'printf needs %d specifier',
      'int x cannot be 10'
    ],
    optionsHindi: [
      'if के बाद सेमीकॉलन (;) छूट गया है',
      'समानता जांच (==) की जगह असाइनमेंट (=) का उपयोग किया गया',
      'printf में %d स्पेसिफ़ायर लगाना आवश्यक है',
      'int x का मान 10 नहीं हो सकता'
    ],
    correctOptionIndex: 1,
    fixedCode: `#include <stdio.h>

int main() {
    int x = 5;
    if (x == 10) {
        printf("x is 10\\n");
    } else {
        printf("x is not 10\\n");
    }
    return 0;
}`,
    explanation: 'x = 10 assigns 10 to x and evaluates to 10 (truthy), so the block always runs. Use x == 10 for equality.',
    explanationHindi: 'x = 10 वेरिएबल में 10 स्टोर कर देता है और हमेशा सत्य मान देता है। तुलना के लिए x == 10 का उपयोग करें।'
  },
  {
    id: 'bug-2',
    title: 'Missing Address-Of (&) in scanf',
    titleHindi: 'scanf में & (एड्रेस ऑपरेटर) छूट जाना',
    difficulty: 'Beginner',
    bugType: 'Runtime / Crash',
    buggyCode: `#include <stdio.h>

int main() {
    int num;
    scanf("%d", num);
    printf("%d", num);
    return 0;
}`,
    hint: 'scanf needs the memory address of num to store user input.',
    hintHindi: 'scanf को इनपुट स्टोर करने के लिए वेरिएबल का मेमोरी एड्रेस चाहिए।',
    options: [
      'Use &num in scanf("%d", &num)',
      'Change %d to %s',
      'Remove return 0',
      'Add void inside main'
    ],
    optionsHindi: [
      'scanf("%d", &num) में &num का उपयोग करें',
      '%d को बदलकर %s लिखें',
      'return 0 को हटा दें',
      'main के अंदर void जोड़ें'
    ],
    correctOptionIndex: 0,
    fixedCode: `#include <stdio.h>

int main() {
    int num = 0;
    scanf("%d", &num);
    printf("%d\\n", num);
    return 0;
}`,
    explanation: 'Passing num by value instead of &num passes an uninitialized integer as a memory address, causing a segmentation fault.',
    explanationHindi: '&num के बिना scanf को गलत मेमोरी एड्रेस मिलता है, जिससे प्रोग्राम क्रैश (Segmentation Fault) हो जाता है।'
  },
  {
    id: 'bug-3',
    title: 'Array Out-Of-Bounds Access',
    titleHindi: 'ऐरे इंडेक्स की सीमा से बाहर जाना',
    difficulty: 'Intermediate',
    bugType: 'Runtime / Crash',
    buggyCode: `#include <stdio.h>

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    for (int i = 0; i <= 5; i++) {
        printf("%d ", arr[i]);
    }
    return 0;
}`,
    hint: 'For an array of size 5, valid indices are 0 through 4.',
    hintHindi: '5 आकार वाले ऐरे में वैध इंडेक्स 0 से 4 तक ही होते हैं।',
    options: [
      'Initialize arr with 6 elements',
      'Loop condition should be i < 5 instead of i <= 5',
      'Use while instead of for',
      'Print &arr[i] instead of arr[i]'
    ],
    optionsHindi: [
      'arr को 6 मानों से प्रारंभ करें',
      'लूप की शर्त i <= 5 की जगह i < 5 होनी चाहिए',
      'for की जगह while लूप का उपयोग करें',
      'arr[i] के स्थान पर &arr[i] प्रिंट करें'
    ],
    correctOptionIndex: 1,
    fixedCode: `#include <stdio.h>

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr[i]);
    }
    return 0;
}`,
    explanation: 'arr[5] accesses memory beyond the allocated 5 elements (indices 0..4), causing undefined behavior.',
    explanationHindi: 'i <= 5 होने पर arr[5] पढ़ा जाता है जो ऐरे की सीमा से बाहर है और गार्बेज वैल्यू या क्रैश देता है।'
  },
  {
    id: 'bug-4',
    title: 'Integer Division Truncation',
    titleHindi: 'इंटीजर डिवीजन से दशमलव मान खोना',
    difficulty: 'Intermediate',
    bugType: 'Logical Error',
    buggyCode: `#include <stdio.h>

int main() {
    float avg = 5 / 2;
    printf("Avg = %.1f\\n", avg);
    return 0;
}`,
    hint: '5 and 2 are both integers before assignment to float avg.',
    hintHindi: '5 और 2 दोनों int हैं, इसलिए भाग पहले ही पूर्णांक बन जाता है।',
    options: [
      'Use %d in printf',
      'Divide as 5.0f / 2 or (float)5 / 2',
      'Change avg to int',
      'Use double instead of float'
    ],
    optionsHindi: [
      'printf में %d का उपयोग करें',
      'भाग 5.0f / 2 या (float)5 / 2 के रूप में करें',
      'avg को int प्रकार का बनाएं',
      'float की जगह double का उपयोग करें'
    ],
    correctOptionIndex: 1,
    fixedCode: `#include <stdio.h>

int main() {
    float avg = 5.0f / 2;
    printf("Avg = %.1f\\n", avg);
    return 0;
}`,
    explanation: '5 / 2 performs integer division and yields 2 before converting to float 2.0. Making at least one operand float produces 2.5.',
    explanationHindi: '5 / 2 पहले इंटीजर भाग होकर 2 देता है। सही 2.5 पाने के लिए 5.0f / 2 या (float)5 / 2 लिखें।'
  },
  {
    id: 'bug-5',
    title: 'Stray Semicolon After Loop',
    titleHindi: 'for लूप के ठीक बाद अनावश्यक सेमीकॉलन (;)',
    difficulty: 'Beginner',
    bugType: 'Logical Error',
    buggyCode: `#include <stdio.h>

int main() {
    int i;
    for (i = 1; i <= 5; i++);
    {
        printf("%d ", i);
    }
    return 0;
}`,
    hint: 'Notice what ends line 5 right after for(...)',
    hintHindi: 'पंक्ति 5 में for(...) के तुरंत बाद लगे चिह्न को देखें।',
    options: [
      'Remove the semicolon at the end of for (i = 1; i <= 5; i++);',
      'Move int i inside printf',
      'Replace i++ with ++i',
      'Use %c instead of %d'
    ],
    optionsHindi: [
      'for (i = 1; i <= 5; i++); के अंत में लगा सेमीकॉलन हटाएं',
      'int i को printf के अंदर ले जाएं',
      'i++ को बदलकर ++i लिखें',
      '%d की जगह %c का उपयोग करें'
    ],
    correctOptionIndex: 0,
    fixedCode: `#include <stdio.h>

int main() {
    int i;
    for (i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    return 0;
}`,
    explanation: 'The semicolon terminates the loop with an empty body; the printf block executes only once afterwards with i == 6.',
    explanationHindi: 'for के बाद लगा सेमीकॉलन लूप को खाली समाप्त कर देता है और printf केवल एक बार 6 प्रिंट करता है।'
  },
  {
    id: 'bug-6',
    title: 'Dereferencing NULL Pointer',
    titleHindi: 'NULL पॉइंटर को डीरेफरेंस करना',
    difficulty: 'Advanced',
    bugType: 'Runtime / Crash',
    buggyCode: `#include <stdio.h>

int main() {
    int *ptr = NULL;
    *ptr = 42;
    printf("%d", *ptr);
    return 0;
}`,
    hint: 'ptr does not point to any valid variable or allocated memory yet.',
    hintHindi: 'ptr अभी किसी वैध मेमोरी एड्रेस या वेरिएबल की ओर इशारा नहीं कर रहा है।',
    options: [
      'Assign ptr = &someVar or allocate via malloc before *ptr = 42',
      'Change int *ptr to char *ptr',
      'Use printf("%p", ptr)',
      'Remove = NULL'
    ],
    optionsHindi: [
      '*ptr = 42 से पहले ptr = &val या malloc से वैध मेमोरी दें',
      'int *ptr को बदलकर char *ptr करें',
      'printf("%p", ptr) का उपयोग करें',
      '= NULL को हटा दें'
    ],
    correctOptionIndex: 0,
    fixedCode: `#include <stdio.h>

int main() {
    int val = 0;
    int *ptr = &val;
    *ptr = 42;
    printf("%d\\n", *ptr);
    return 0;
}`,
    explanation: 'Writing to *ptr when ptr is NULL triggers an immediate segmentation fault.',
    explanationHindi: 'NULL पॉइंटर पर मान लिखने की कोशिश करने पर प्रोग्राम तुरंत क्रैश हो जाता है। पहले वैध एड्रेस असाइन करें।'
  },
  {
    id: 'bug-7',
    title: 'Memory Leak & Unchecked File Pointer',
    titleHindi: 'मेमोरी लीक और अनचेक्ड फ़ाइल पॉइंटर',
    difficulty: 'Advanced',
    bugType: 'Memory Leak',
    buggyCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *buf = (int *)malloc(10 * sizeof(int));
    buf[0] = 7;
    return 0;
}`,
    hint: 'Heap memory allocated with malloc must be checked and released.',
    hintHindi: 'malloc से ली गई हीप मेमोरी की जांच करना और free() करना आवश्यक है।',
    options: [
      'Check buf != NULL and call free(buf) before returning',
      'Use sizeof(char) instead of sizeof(int)',
      'Declare buf as float *',
      'Include <string.h>'
    ],
    optionsHindi: [
      'return से पहले buf != NULL जांचें और free(buf) कॉल करें',
      'sizeof(int) की जगह sizeof(char) लिखें',
      'buf को float * के रूप में घोषित करें',
      '<string.h> शामिल करें'
    ],
    correctOptionIndex: 0,
    fixedCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *buf = (int *)malloc(10 * sizeof(int));
    if (buf != NULL) {
        buf[0] = 7;
        printf("%d\\n", buf[0]);
        free(buf);
    }
    return 0;
}`,
    explanation: 'Failing to free dynamically allocated memory leaks heap space, and failing to check NULL risks a crash if allocation fails.',
    explanationHindi: 'malloc मेमोरी को उपयोग के बाद free() न करने से Memory Leak होता है।'
  },
  {
    id: 'bug-8',
    title: 'Missing Semicolon After Struct',
    titleHindi: 'struct परिभाषा के बाद सेमीकॉलन छूटना',
    difficulty: 'Intermediate',
    bugType: 'Syntax Error',
    buggyCode: `#include <stdio.h>

struct Box {
    int width;
}

int main() {
    struct Box b = {10};
    printf("%d", b.width);
    return 0;
}`,
    hint: 'Check the closing brace of struct Box.',
    hintHindi: 'struct Box के बंद होने वाले } ब्रैकेट के बाद देखें।',
    options: [
      'Add semicolon (;) after struct Box closing brace }',
      'Remove int width',
      'Use class instead of struct',
      'Initialize b = 10'
    ],
    optionsHindi: [
      'struct Box के } ब्रैकेट के बाद सेमीकॉलन (;) जोड़ें',
      'int width को हटा दें',
      'struct की जगह class का उपयोग करें',
      'b = 10 से प्रारंभ करें'
    ],
    correctOptionIndex: 0,
    fixedCode: `#include <stdio.h>

struct Box {
    int width;
};

int main() {
    struct Box b = {10};
    printf("%d\\n", b.width);
    return 0;
}`,
    explanation: 'In C, struct declarations must end with a semicolon after the closing brace.',
    explanationHindi: 'C में struct की परिभाषा के अंत में } के बाद सेमीकॉलन (;) लगाना अनिवार्य है।'
  }
];

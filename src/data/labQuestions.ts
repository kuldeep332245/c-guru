import { LabQuestion } from '../types';

export const LAB_QUESTIONS: LabQuestion[] = [
  {
    id: 'lab-01',
    number: 1,
    title: 'Swap Two Numbers Using Pointers (Call by Reference)',
    titleHindi: 'पॉइंटर्स (Call by Reference) द्वारा दो संख्याएं स्वैप करना',
    category: 'Pointers & Functions',
    difficulty: 'Easy',
    objective: 'Write a C program to swap two integer values using a user-defined function and pointers.',
    objectiveHindi: 'पॉइंटर्स और यूज़र-डिफ़ाइंड फ़ंक्शन की सहायता से दो संख्याओं का मान आपस में बदलना।',
    theoryExplanationEn: 'In Call by Value, a function only receives copies of variables, so changes do not reflect in main(). Using pointers (Call by Reference), the function receives memory addresses and modifies the original variables directly.',
    theoryExplanationHi: 'Call by Value में केवल मान की कॉपी जाती है, इसलिए मूल वेरिएबल नहीं बदलते। पॉइंटर्स (Call by Reference) से फ़ंक्शन को सीधे मेमोरी एड्रेस मिलता है जिससे मूल मान बदल जाते हैं।',
    algorithmEn: [
      'Start and declare two integers a and b.',
      'Pass addresses &a and &b to swap(int *x, int *y).',
      'Use a temporary variable temp = *x; *x = *y; *y = temp;.',
      'Print swapped values in main() and Stop.'
    ],
    algorithmHi: [
      'दो पूर्णांक a और b घोषित करें।',
      'swap(&a, &b) फ़ंक्शन को दोनों के मेमोरी एड्रेस भेजें।',
      'अस्थायी वेरिएबल temp से *x और *y का मान स्वैप करें।',
      'main() में बदला हुआ मान प्रिंट कर प्रोग्राम समाप्त करें।'
    ],
    cCode: `#include <stdio.h>

void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}

int main() {
    int a = 15, b = 30;
    printf("Before: a = %d, b = %d\\n", a, b);
    swap(&a, &b);
    printf("After:  a = %d, b = %d\\n", a, b);
    return 0;
}`,
    sampleInput: '15 30',
    sampleOutput: 'Before: a = 15, b = 30\nAfter:  a = 30, b = 15',
    vivaQuestions: [
      {
        qEn: 'Why is Call by Reference needed for swapping?',
        qHi: 'स्वैपिंग के लिए Call by Reference क्यों ज़रूरी है?',
        aEn: 'Because C functions can only return a single value; pointers allow modifying multiple variables in the caller.',
        aHi: 'क्योंकि C फ़ंक्शन एक बार में एक ही मान लौटा सकता है, इसलिए एक साथ दो वेरिएबल बदलने हेतु पॉइंटर्स आवश्यक हैं।'
      },
      {
        qEn: 'What does *x represent inside swap()?',
        qHi: 'swap() के अंदर *x क्या दर्शाता है?',
        aEn: 'Dereferencing x accesses the value stored at the memory address held by pointer x.',
        aHi: '*x पॉइंटर x में रखे एड्रेस पर मौजूद वास्तविक मान को दर्शाता है।'
      }
    ]
  },
  {
    id: 'lab-02',
    number: 2,
    title: 'Matrix Addition (2D Array)',
    titleHindi: 'दो मैट्रिक्स का योग (2D ऐरे)',
    category: 'Arrays & Matrices',
    difficulty: 'Medium',
    objective: 'Read two 2x2 matrices and compute their element-wise sum matrix.',
    objectiveHindi: 'दो 2x2 मैट्रिक्स लेकर उनके प्रत्येक संगत तत्व का योग निकालना।',
    theoryExplanationEn: 'A 2D array in C is stored in row-major order. Two matrices of identical dimensions (R x C) are added by summing corresponding elements C[i][j] = A[i][j] + B[i][j].',
    theoryExplanationHi: 'C में 2D ऐरे row-major क्रम में स्टोर होता है। समान आकार की दो मैट्रिक्स को C[i][j] = A[i][j] + B[i][j] द्वारा जोड़ा जाता है।',
    algorithmEn: [
      'Declare 2D arrays A[2][2], B[2][2], and Sum[2][2].',
      'Use nested loops (i for rows, j for columns) to compute Sum[i][j] = A[i][j] + B[i][j].',
      'Print the resulting Sum matrix.'
    ],
    algorithmHi: [
      'तीन 2D ऐरे A[2][2], B[2][2] और Sum[2][2] घोषित करें।',
      'नेस्टेड लूप से Sum[i][j] = A[i][j] + B[i][j] की गणना करें।',
      'परिणामी मैट्रिक्स प्रिंट करें।'
    ],
    cCode: `#include <stdio.h>

int main() {
    int A[2][2] = {{1, 2}, {3, 4}};
    int B[2][2] = {{5, 6}, {7, 8}};
    int Sum[2][2];

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            Sum[i][j] = A[i][j] + B[i][j];
            printf("%d ", Sum[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`,
    sampleInput: 'A={{1,2},{3,4}}, B={{5,6},{7,8}}',
    sampleOutput: '6 8\n10 12',
    vivaQuestions: [
      {
        qEn: 'How are 2D arrays stored in C memory?',
        qHi: 'C मेमोरी में 2D ऐरे किस क्रम में स्टोर होते हैं?',
        aEn: 'Contiguously in row-major order (all elements of row 0 followed by row 1).',
        aHi: 'Row-major क्रम में लगातार मेमोरी ब्लॉक में स्टोर होते हैं।'
      }
    ]
  },
  {
    id: 'lab-03',
    number: 3,
    title: 'Student Record Using Structures',
    titleHindi: 'स्ट्रक्चर (struct) द्वारा विद्यार्थी रिकॉर्ड',
    category: 'Structures',
    difficulty: 'Easy',
    objective: 'Define a Student struct holding roll number, name, and marks, and display the record.',
    objectiveHindi: 'रोल नंबर, नाम और अंकों वाला Student स्ट्रक्चर बनाकर डेटा प्रदर्शित करना।',
    theoryExplanationEn: 'Unlike arrays that hold homogeneous elements, a struct groups heterogeneous fields (int, char[], float) into one logical record.',
    theoryExplanationHi: 'ऐरे के विपरीत struct अलग-अलग डेटा प्रकार के वेरिएबल्स (int, char[], float) को एक रिकॉर्ड में जोड़ता है।',
    algorithmEn: [
      'Define struct Student with roll, name, marks.',
      'Initialize a Student variable s in main().',
      'Access and print members using the dot operator (s.roll, s.name, s.marks).'
    ],
    algorithmHi: [
      'roll, name और marks वाला struct Student बनाएं।',
      'main() में वेरिएबल s इनिशियलाइज़ करें।',
      'डॉट ऑपरेटर (.) से मान प्रिंट करें।'
    ],
    cCode: `#include <stdio.h>

struct Student {
    int roll;
    char name[30];
    float marks;
};

int main() {
    struct Student s = {101, "Aarav", 91.5f};
    printf("Roll: %d | Name: %s | Marks: %.1f\\n", s.roll, s.name, s.marks);
    return 0;
}`,
    sampleInput: '101 Aarav 91.5',
    sampleOutput: 'Roll: 101 | Name: Aarav | Marks: 91.5',
    vivaQuestions: [
      {
        qEn: 'What is the key difference between struct and union?',
        qHi: 'struct और union में मुख्य अंतर क्या है?',
        aEn: 'struct allocates separate memory for each member; union shares one common memory block equal to its largest member.',
        aHi: 'struct में हर सदस्य को अलग मेमोरी मिलती है, जबकि union में सभी सदस्य एक ही मेमोरी साझा करते हैं।'
      }
    ]
  },
  {
    id: 'lab-04',
    number: 4,
    title: 'Dynamic Memory Allocation Using malloc()',
    titleHindi: 'malloc() द्वारा डायनामिक मेमोरी आवंटन',
    category: 'Dynamic Memory',
    difficulty: 'Medium',
    objective: 'Allocate an integer array dynamically at runtime, compute sum, and free memory cleanly.',
    objectiveHindi: 'रनटाइम पर malloc() से ऐरे बनाकर योग निकालना और free() से मेमोरी मुक्त करना।',
    theoryExplanationEn: 'malloc(bytes) allocates contiguous memory on the heap and returns a void* pointer (or NULL on failure). Calling free() prevents memory leaks.',
    theoryExplanationHi: 'malloc() हीप मेमोरी में रनटाइम पर स्थान आवंटित करता है। उपयोग के बाद free() कॉल करना अनिवार्य है ताकि मेमोरी लीक न हो।',
    algorithmEn: [
      'Allocate N integers using (int *)malloc(n * sizeof(int)).',
      'Verify pointer != NULL.',
      'Populate values, calculate sum, print result, and call free(arr).'
    ],
    algorithmHi: [
      'malloc(n * sizeof(int)) से मेमोरी आवंटित करें।',
      'जांचें कि पॉइंटर NULL नहीं है।',
      'योग निकालकर प्रिंट करें और अंत में free(arr) करें।'
    ],
    cCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 4, sum = 0;
    int *arr = (int *)malloc(n * sizeof(int));
    if (arr == NULL) return 1;

    for (int i = 0; i < n; i++) {
        arr[i] = (i + 1) * 10;
        sum += arr[i];
    }
    printf("Dynamic Array Sum = %d\\n", sum);
    free(arr);
    return 0;
}`,
    sampleInput: 'n=4 -> {10,20,30,40}',
    sampleOutput: 'Dynamic Array Sum = 100',
    vivaQuestions: [
      {
        qEn: 'How does calloc() differ from malloc()?',
        qHi: 'calloc() और malloc() में क्या अंतर है?',
        aEn: 'malloc leaves allocated bytes uninitialized (garbage), whereas calloc zero-initializes every byte.',
        aHi: 'malloc मेमोरी को खाली/गार्बेज छोड़ता है, जबकि calloc सभी बाइट्स को 0 से इनिशियलाइज़ करता है।'
      }
    ]
  },
  {
    id: 'lab-05',
    number: 5,
    title: 'File Write & Read Using FILE Pointer',
    titleHindi: 'FILE पॉइंटर से फ़ाइल में डेटा लिखना और पढ़ना',
    category: 'File Handling',
    difficulty: 'Medium',
    objective: 'Open a text file in write mode, save data with fprintf(), close it, and read back content.',
    objectiveHindi: 'फ़ाइल को "w" मोड में खोलकर fprintf() से डेटा लिखना और सुरक्षित बंद करना।',
    theoryExplanationEn: 'File handling uses the FILE * stream pointer via fopen(), fprintf()/fscanf(), and fclose(). Always verify fp != NULL to avoid crashing on missing/protected paths.',
    theoryExplanationHi: 'फ़ाइल हैंडलिंग में fopen(), fprintf()/fgets() और fclose() फ़ंक्शन्स FILE * पॉइंटर के साथ उपयोग किए जाते हैं।',
    algorithmEn: [
      'Open file via fopen("notes.txt", "w").',
      'Check if fp == NULL.',
      'Write formatted text using fprintf(fp, ...).',
      'Flush and close file via fclose(fp).'
    ],
    algorithmHi: [
      'fopen("notes.txt", "w") से फ़ाइल खोलें।',
      'fp != NULL की जांच करें।',
      'fprintf(fp, ...) से डेटा लिखें और fclose(fp) से बंद करें।'
    ],
    cCode: `#include <stdio.h>

int main() {
    FILE *fp = fopen("notes.txt", "w");
    if (fp == NULL) {
        printf("Cannot open file\\n");
        return 1;
    }
    fprintf(fp, "C-Guru Lab File Record\\n");
    fclose(fp);
    printf("File saved cleanly!\\n");
    return 0;
}`,
    sampleInput: 'notes.txt',
    sampleOutput: 'File saved cleanly!',
    vivaQuestions: [
      {
        qEn: 'What is the difference between "w" and "a" mode in fopen()?',
        qHi: 'fopen() में "w" और "a" मोड में क्या अंतर है?',
        aEn: '"w" overwrites existing file contents from the start, whereas "a" appends new writes to the end of the file.',
        aHi: '"w" पुरानी सामग्री को मिटाकर नया लिखता है, जबकि "a" पुराने डेटा के अंत में नया डेटा जोड़ता है।'
      }
    ]
  },
  {
    id: 'lab-06',
    number: 6,
    title: 'Linear & Binary Search in Array',
    titleHindi: 'ऐरे में बाइनरी सर्च (Binary Search)',
    category: 'Searching & Sorting',
    difficulty: 'Hard',
    objective: 'Find the index of a target element in a sorted array in O(log n) steps.',
    objectiveHindi: 'सॉर्टेड ऐरे में O(log n) समय में किसी तत्व की स्थिति (index) खोजना।',
    theoryExplanationEn: 'Binary search repeatedly halves the search interval [low, high] by comparing target against arr[mid]. Requires the array to be sorted beforehand.',
    theoryExplanationHi: 'बाइनरी सर्च सॉर्ट किए हुए ऐरे के मध्य तत्व (mid) से तुलना करके खोज क्षेत्र को हर बार आधा कर देता है।',
    algorithmEn: [
      'Set low = 0, high = n - 1.',
      'While low <= high, compute mid = low + (high - low) / 2.',
      'If arr[mid] == target return mid; adjust low or high otherwise.'
    ],
    algorithmHi: [
      'low = 0 और high = n - 1 सेट करें।',
      'जब तक low <= high, mid की गणना करें।',
      'लक्ष्य मिलने पर इंडेक्स लौटाएं, अन्यथा low या high बदलें।'
    ],
    cCode: `#include <stdio.h>

int main() {
    int arr[] = {10, 22, 35, 48, 60, 75};
    int target = 48, low = 0, high = 5, found = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) { found = mid; break; }
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    printf("Index of %d = %d\\n", target, found);
    return 0;
}`,
    sampleInput: 'target=48',
    sampleOutput: 'Index of 48 = 3',
    vivaQuestions: [
      {
        qEn: 'Why use low + (high - low) / 2 instead of (low + high) / 2?',
        qHi: '(low + high) / 2 की जगह low + (high - low) / 2 क्यों बेहतर है?',
        aEn: 'It prevents integer overflow when low + high exceeds INT_MAX on huge arrays.',
        aHi: 'बड़े इंडेक्स पर low + high के कारण होने वाले Integer Overflow से बचने के लिए।'
      }
    ]
  }
];

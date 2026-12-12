import { CExercise } from "@/types/codelab";

export const cExercises: CExercise[] = [
  // =========================================================
  // BASICS
  // =========================================================
  {
    id: "c-intro",
    order: 1,
    title: "Introduction to C: Welcome Builder",
    topic: "Introduction to C",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program using standard output (printf) to print KRE8ECH CodeLab's two-line welcome banner so you understand program structure, headers, and main().",
    inputFormat: "No input is required for this introductory exercise.",
    outputFormat:
      "Line 1: Welcome to KRE8ECH CodeLab!\nLine 2: Learn. Build. Innovate.",
    examples: [
      {
        input: "(none)",
        output: "Welcome to KRE8ECH CodeLab!\nLearn. Build. Innovate.",
        explanation: "Use two printf statements or \\n to print two exact lines."
      }
    ],
    constraints: [
      "Must include <stdio.h>",
      "Program must return 0 from main()",
      "Exact capitalization and punctuation required"
    ],
    starterCode: `#include <stdio.h>

int main() {
    // Print the two welcome lines below
    printf("Welcome to KRE8ECH CodeLab!\\n");
    
    return 0;
}
`,
    defaultInput: "",
    testCases: [
      {
        id: "tc-c-intro-1",
        label: "Standard Output Check",
        stdin: "",
        expectedStdout: "Welcome to KRE8ECH CodeLab!\nLearn. Build. Innovate."
      }
    ],
    hints: [
      "Remember to end each statement with a semicolon (;).",
      "Use \\n inside quotes to move to a new line before printing 'Learn. Build. Innovate.'."
    ],
    solutionExplanation:
      "Every C program starts running inside main(). We use #include <stdio.h> so we can call printf to print text on the screen, and \\n moves the cursor to the next line.",
    sampleSolution: `#include <stdio.h>

int main() {
    // Print each line of the welcome banner using \\n to move to a new line
    printf("Welcome to KRE8ECH CodeLab!\\n");
    printf("Learn. Build. Innovate.\\n");

    return 0;
}
`
  },
  {
    id: "c-variables",
    order: 2,
    title: "Variables & Data Types: Student Score Card",
    topic: "Variables and Data Types",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read a student's roll number (integer), grade letter (character), and CGPA (floating-point number), then print them cleanly formatted on three separate lines.",
    inputFormat:
      "Three space-separated values: an integer roll, a character grade, and a float cgpa.",
    outputFormat:
      "Line 1: Roll: <roll>\nLine 2: Grade: <grade>\nLine 3: CGPA: <cgpa rounded to 2 decimal places>",
    examples: [
      {
        input: "104 A 8.75",
        output: "Roll: 104\nGrade: A\nCGPA: 8.75",
        explanation: "Notice the space before %c in scanf(\"%d %c %f\") to skip whitespace."
      }
    ],
    constraints: ["1 <= roll <= 100000", "grade is A-F", "0.0 <= cgpa <= 10.0"],
    starterCode: `#include <stdio.h>

int main() {
    int roll;
    char grade;
    float cgpa;

    // Read input values
    scanf("%d %c %f", &roll, &grade, &cgpa);

    // Print Roll, Grade, and CGPA (%.2f) below
    
    return 0;
}
`,
    defaultInput: "104 A 8.75",
    testCases: [
      {
        id: "tc-c-var-1",
        label: "Sample Student",
        stdin: "104 A 8.75",
        expectedStdout: "Roll: 104\nGrade: A\nCGPA: 8.75"
      },
      {
        id: "tc-c-var-2",
        label: "Rounding Check",
        stdin: "25 B 9.1",
        expectedStdout: "Roll: 25\nGrade: B\nCGPA: 9.10"
      }
    ],
    hints: [
      "Use `%.2f` in `printf` so floating-point values always show two decimals.",
      "Double-check the exact prefixes: `Roll: `, `Grade: `, and `CGPA: `."
    ],
    solutionExplanation:
      "We use int for whole numbers, char for a single letter, and float for decimal numbers. Adding a space before %c in scanf skips spaces or Enter keys. Using %.2f prints 2 digits after the decimal point.",
    sampleSolution: `#include <stdio.h>

int main() {
    int rollNumber;
    char studentGrade;
    float studentCgpa;

    // Leading space before %c skips any whitespace before reading the grade character
    if (scanf("%d %c %f", &rollNumber, &studentGrade, &studentCgpa) == 3) {
        printf("Roll: %d\\n", rollNumber);
        printf("Grade: %c\\n", studentGrade);
        printf("CGPA: %.2f\\n", studentCgpa);
    }

    return 0;
}
`
  },
  {
    id: "c-io",
    order: 3,
    title: "Input and Output: Sum & Average Calculator",
    topic: "Input and Output",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Given three integer marks scored by a student in Math, Physics, and Programming, compute and display their total sum and exact average up to 2 decimal places.",
    inputFormat: "Three integers separated by spaces: m1 m2 m3.",
    outputFormat: "Single line: Sum=<total> Avg=<average with 2 decimals>",
    examples: [
      {
        input: "80 90 85",
        output: "Sum=255 Avg=85.00"
      },
      {
        input: "70 75 82",
        output: "Sum=227 Avg=75.67"
      }
    ],
    constraints: ["0 <= m1, m2, m3 <= 100"],
    starterCode: `#include <stdio.h>

int main() {
    int m1, m2, m3;
    scanf("%d %d %d", &m1, &m2, &m3);

    // Compute sum and average (hint: divide by 3.0 for float division)
    
    return 0;
}
`,
    defaultInput: "80 90 85",
    testCases: [
      {
        id: "tc-c-io-1",
        label: "Exact Average",
        stdin: "80 90 85",
        expectedStdout: "Sum=255 Avg=85.00"
      },
      {
        id: "tc-c-io-2",
        label: "Decimal Average",
        stdin: "70 75 82",
        expectedStdout: "Sum=227 Avg=75.67"
      },
      {
        id: "tc-c-io-3",
        label: "Zero Edge Case",
        stdin: "0 100 50",
        expectedStdout: "Sum=150 Avg=50.00",
        isHidden: true
      }
    ],
    hints: [
      "Dividing an `int` by `3` performs integer division and drops decimals! Divide by `3.0` instead.",
      "Match spacing carefully: `Sum=%d Avg=%.2f`."
    ],
    solutionExplanation:
      "First add the three marks into totalSum. Then divide by 3.0 (not 3) so C keeps the decimal part instead of cutting it off. Format the final output cleanly as Sum=... Avg=...",
    sampleSolution: `#include <stdio.h>

int main() {
    int mark1, mark2, mark3;

    // Read three subject marks
    if (scanf("%d %d %d", &mark1, &mark2, &mark3) == 3) {
        int totalSum = mark1 + mark2 + mark3;

        // Divide by 3.0 (floating-point) so fractional decimals are preserved
        double averageMarks = totalSum / 3.0;

        printf("Sum=%d Avg=%.2f\\n", totalSum, averageMarks);
    }

    return 0;
}
`,
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int mark1, mark2, mark3;\n\n    // Ask the user clearly for three marks\n    printf(\"Enter three subject marks: \");\n    if (scanf(\"%d %d %d\", &mark1, &mark2, &mark3) != 3) {\n        printf(\"Please enter three whole numbers.\\n\");\n        return 1;\n    }\n\n    int totalSum = mark1 + mark2 + mark3;\n    double average = totalSum / 3.0;\n\n    // Print easy-to-read beginner labels\n    printf(\"Sum is: %d\\n\", totalSum);\n    printf(\"Average marks: %.2f\\n\", average);\n    return 0;\n}\n"
  },
  {
    id: "c-operators",
    order: 4,
    title: "Operators: Quotient, Remainder & Parity",
    topic: "Operators",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read two integers A and B (B > 0). Use arithmetic and modulo operators to print the integer quotient (A / B), remainder (A % B), and whether A is Even or Odd.",
    inputFormat: "Two integers A and B separated by space.",
    outputFormat:
      "Quotient=<val> Remainder=<val> Parity=<Even or Odd>",
    examples: [
      {
        input: "17 5",
        output: "Quotient=3 Remainder=2 Parity=Odd"
      }
    ],
    constraints: ["0 <= A <= 100000", "1 <= B <= 1000"],
    starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    // Use /, %, and ternary or if-else for parity
    
    return 0;
}
`,
    defaultInput: "17 5",
    testCases: [
      {
        id: "tc-c-op-1",
        label: "Odd Dividend",
        stdin: "17 5",
        expectedStdout: "Quotient=3 Remainder=2 Parity=Odd"
      },
      {
        id: "tc-c-op-2",
        label: "Even Dividend",
        stdin: "24 4",
        expectedStdout: "Quotient=6 Remainder=0 Parity=Even"
      }
    ],
    hints: [
      "Use `a % 2 == 0` to check if A is Even.",
      "In C, `a / b` performs integer division when both operands are integers."
    ],
    solutionExplanation:
      "The / sign gives the whole-number answer when dividing, and % gives the remainder left over. If a number % 2 equals 0, it is Even; otherwise it is Odd.",
    sampleSolution: `#include <stdio.h>

int main() {
    int dividend, divisor;

    // Read both numbers and guard against division by zero
    if (scanf("%d %d", &dividend, &divisor) == 2 && divisor != 0) {
        int quotient = dividend / divisor;
        int remainder = dividend % divisor;
        const char *parityLabel = (dividend % 2 == 0) ? "Even" : "Odd";

        printf("Quotient=%d Remainder=%d Parity=%s\\n", quotient, remainder, parityLabel);
    }

    return 0;
}
`,
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int firstNumber, secondNumber;\n\n    printf(\"Enter two integers: \");\n    if (scanf(\"%d %d\", &firstNumber, &secondNumber) != 2 || secondNumber == 0) {\n        printf(\"Please enter two numbers (second number must not be 0).\\n\");\n        return 1;\n    }\n\n    printf(\"Quotient is: %d\\n\", firstNumber / secondNumber);\n    printf(\"Remainder is: %d\\n\", firstNumber % secondNumber);\n    printf(\"Parity of %d is: %s\\n\", firstNumber, (firstNumber % 2 == 0) ? \"Even\" : \"Odd\");\n    return 0;\n}\n"
  },
  {
    id: "c-conditionals",
    order: 5,
    title: "Conditional Statements: Hackathon Eligibility & Grade",
    topic: "Conditional Statements",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Given a student's percentage score (integer 0 to 100), output their evaluation tier using if / else if / else:\n- 90 to 100: Grade A+\n- 75 to 89: Grade A\n- 60 to 74: Grade B\n- 40 to 59: Pass\n- Below 40: Needs Practice",
    inputFormat: "Single integer score S.",
    outputFormat: "Print only the matching label (e.g. Grade A).",
    examples: [
      { input: "82", output: "Grade A" },
      { input: "35", output: "Needs Practice" }
    ],
    constraints: ["0 <= S <= 100"],
    starterCode: `#include <stdio.h>

int main() {
    int s;
    scanf("%d", &s);

    // Implement conditional ladder below
    
    return 0;
}
`,
    defaultInput: "82",
    testCases: [
      { id: "tc-c-cond-1", label: "Top Score", stdin: "94", expectedStdout: "Grade A+" },
      { id: "tc-c-cond-2", label: "Distinction", stdin: "82", expectedStdout: "Grade A" },
      { id: "tc-c-cond-3", label: "Merit", stdin: "65", expectedStdout: "Grade B" },
      { id: "tc-c-cond-4", label: "Borderline", stdin: "39", expectedStdout: "Needs Practice", isHidden: true }
    ],
    hints: [
      "Order conditions from highest threshold (`>= 90`) downward (`>= 75`, `>= 60`, `>= 40`).",
      "Double check exact text casing (`Grade A+`, `Needs Practice`)."
    ],
    solutionExplanation:
      "Check conditions from highest score down to lowest score. As soon as one if or else if condition matches, C skips all the lower checks and prints that exact label.",
    sampleSolution: `#include <stdio.h>

int main() {
    int score;

    // Read student percentage score and classify from highest tier down
    if (scanf("%d", &score) == 1) {
        if (score >= 90) {
            printf("Grade A+\\n");
        } else if (score >= 75) {
            printf("Grade A\\n");
        } else if (score >= 60) {
            printf("Grade B\\n");
        } else if (score >= 40) {
            printf("Pass\\n");
        } else {
            printf("Needs Practice\\n");
        }
    }

    return 0;
}
`
  },
  {
    id: "c-loops",
    order: 6,
    title: "Loops: Factorial & Sum of Even Numbers",
    topic: "Loops",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Given a positive integer N, use a loop to calculate:\n1. The sum of all even integers from 1 to N.\n2. N factorial (N!).",
    inputFormat: "Single integer N.",
    outputFormat: "EvenSum=<sum> Factorial=<fact>",
    examples: [
      {
        input: "5",
        output: "EvenSum=6 Factorial=120",
        explanation: "Even numbers in 1..5 are 2 and 4 (sum=6). 5! = 120."
      }
    ],
    constraints: ["1 <= N <= 12 (fits in 64-bit long long)"],
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    // Loop from 1 to n to accumulate evenSum and factorial
    
    return 0;
}
`,
    defaultInput: "5",
    testCases: [
      { id: "tc-c-loop-1", label: "N = 5", stdin: "5", expectedStdout: "EvenSum=6 Factorial=120" },
      { id: "tc-c-loop-2", label: "N = 1", stdin: "1", expectedStdout: "EvenSum=0 Factorial=1" },
      { id: "tc-c-loop-3", label: "N = 10", stdin: "10", expectedStdout: "EvenSum=30 Factorial=3628800", isHidden: true }
    ],
    hints: [
      "Initialize `long long fact = 1;` and `int evenSum = 0;` before the loop.",
      "Inside `for (int i = 1; i <= n; i++)`, multiply `fact *= i;` and if `i % 2 == 0`, add `i` to `evenSum`."
    ],
    solutionExplanation:
      "Start with factorial = 1 and evenSum = 0. Loop from 1 up to n: multiply each number into factorial, and if the number is even, add it to evenSum.",
    sampleSolution: `#include <stdio.h>

int main() {
    int limitN;

    if (scanf("%d", &limitN) == 1) {
        int evenSum = 0;
        long long factorial = 1; // Use 64-bit integer so factorials up to 12! fit safely

        for (int num = 1; num <= limitN; num++) {
            factorial *= num;
            if (num % 2 == 0) {
                evenSum += num;
            }
        }

        printf("EvenSum=%d Factorial=%lld\\n", evenSum, factorial);
    }

    return 0;
}
`,
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int limit;\n\n    printf(\"Enter a number N (1 to 12): \");\n    if (scanf(\"%d\", &limit) != 1 || limit < 1) {\n        printf(\"Please enter a positive whole number.\\n\");\n        return 1;\n    }\n\n    int evenSum = 0;\n    long long factorial = 1;\n    for (int i = 1; i <= limit; i++) {\n        factorial *= i;\n        if (i % 2 == 0) evenSum += i;\n    }\n\n    printf(\"Sum of even numbers from 1 to %d is: %d\\n\", limit, evenSum);\n    printf(\"Factorial is: %lld\\n\", factorial);\n    return 0;\n}\n"
  },

  // =========================================================
  // INTERMEDIATE
  // =========================================================
  {
    id: "c-functions",
    order: 7,
    title: "Functions: Prime Range Analyzer",
    topic: "Functions",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a helper function `int isPrime(int x)` that returns 1 if `x` is prime and 0 otherwise. Given two integers L and R, count how many prime numbers exist between L and R (inclusive).",
    inputFormat: "Two space-separated integers L and R.",
    outputFormat: "A single integer representing the count of prime numbers in [L, R].",
    examples: [
      {
        input: "1 10",
        output: "4",
        explanation: "Primes between 1 and 10 are 2, 3, 5, 7."
      }
    ],
    constraints: ["1 <= L <= R <= 10000"],
    starterCode: `#include <stdio.h>

int isPrime(int x) {
    // Return 1 if x is prime, else 0
    return 0;
}

int main() {
    int l, r;
    scanf("%d %d", &l, &r);

    // Count primes from l to r using isPrime()
    
    return 0;
}
`,
    defaultInput: "1 10",
    testCases: [
      { id: "tc-c-fn-1", label: "Range 1 to 10", stdin: "1 10", expectedStdout: "4" },
      { id: "tc-c-fn-2", label: "Range 10 to 30", stdin: "10 30", expectedStdout: "6" },
      { id: "tc-c-fn-3", label: "Single Prime", stdin: "17 17", expectedStdout: "1", isHidden: true }
    ],
    hints: [
      "Numbers <= 1 are NOT prime (`if (x <= 1) return 0;`).",
      "Check divisors `i` from 2 up to `i * i <= x` for O(sqrt(x)) efficiency."
    ],
    solutionExplanation:
      "A separate helper function isPrime(x) checks if a number has any divisor from 2 up to its square root. Calling this helper inside a loop keeps main() neat and easy to read.",
    sampleSolution: `#include <stdio.h>

int isPrime(int x) {
    if (x <= 1) return 0;
    for (int i = 2; i * i <= x; i++) {
        if (x % i == 0) return 0;
    }
    return 1;
}

int main() {
    int l, r, count = 0;
    if (scanf("%d %d", &l, &r) == 2) {
        for (int num = l; num <= r; num++) {
            if (isPrime(num)) count++;
        }
        printf("%d\\n", count);
    }
    return 0;
}
`
  },
  {
    id: "c-arrays",
    order: 8,
    title: "Arrays: Second Largest Element",
    topic: "Arrays",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Given an integer N and an array of N integers, find both the Maximum value and the Minimum value in the array.",
    inputFormat: "Line 1: N\nLine 2: N space-separated integers.",
    outputFormat: "Max=<max> Min=<min>",
    examples: [
      {
        input: "5\n12 45 7 89 23",
        output: "Max=89 Min=7"
      }
    ],
    constraints: ["1 <= N <= 1000", "-100000 <= arr[i] <= 100000"],
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int arr[1000];
    for (int i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }

    // Find max and min elements in arr
    
    return 0;
}
`,
    defaultInput: "5\n12 45 7 89 23",
    testCases: [
      { id: "tc-c-arr-1", label: "Standard Array", stdin: "5\n12 45 7 89 23", expectedStdout: "Max=89 Min=7" },
      { id: "tc-c-arr-2", label: "Negative Numbers", stdin: "4\n-10 -3 -50 -1", expectedStdout: "Max=-1 Min=-50" }
    ],
    hints: [
      "Never initialize `max = 0` or `min = 0`—negative arrays will fail! Always initialize both to `arr[0]`."
    ],
    solutionExplanation:
      "Start by setting both max and min to the first item arr[0]. Then loop through the remaining items: update max whenever you see a bigger number, and update min for a smaller one.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    int arr[1000];
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    int maxVal = arr[0], minVal = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > maxVal) maxVal = arr[i];
        if (arr[i] < minVal) minVal = arr[i];
    }
    printf("Max=%d Min=%d\\n", maxVal, minVal);
    return 0;
}
`,
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int n, arr[100];\n\n    printf(\"Enter how many elements: \");\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 1;\n\n    printf(\"Enter %d numbers: \", n);\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n\n    int maxVal = arr[0], minVal = arr[0];\n    printf(\"Elements of the array are: \");\n    for (int i = 0; i < n; i++) {\n        printf(\"%d \", arr[i]);\n        if (arr[i] > maxVal) maxVal = arr[i];\n        if (arr[i] < minVal) minVal = arr[i];\n    }\n    printf(\"\\nLargest element is: %d\\n\", maxVal);\n    printf(\"Smallest element is: %d\\n\", minVal);\n    return 0;\n}\n"
  },
  {
    id: "c-strings",
    order: 9,
    title: "Strings: Vowel Counter & Uppercase Transform",
    topic: "Strings",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read a single word (no spaces) up to 100 characters. Count the total vowels (`a, e, i, o, u` case-insensitive) and print the vowel count along with the string reversed.",
    inputFormat: "A single string S without spaces.",
    outputFormat: "Vowels=<count> Reversed=<reversed_string>",
    examples: [
      {
        input: "Kre8ech",
        output: "Vowels=2 Reversed=hce8erK",
        explanation: "The vowels in 'Kre8ech' are 'e' and 'e' (count = 2)."
      }
    ],
    constraints: ["1 <= length(S) <= 100"],
    starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char s[105];
    scanf("%100s", s);

    // Count vowels and print reversed string
    
    return 0;
}
`,
    defaultInput: "Kre8ech",
    testCases: [
      { id: "tc-c-str-1", label: "Kre8ech", stdin: "Kre8ech", expectedStdout: "Vowels=2 Reversed=hce8erK" },
      { id: "tc-c-str-2", label: "Uppercase Mix", stdin: "Education", expectedStdout: "Vowels=5 Reversed=noitacudE" }
    ],
    hints: [
      "Use `strlen(s)` from `<string.h>` to get the string length.",
      "Normalize uppercase letters with `tolower((unsigned char)s[i])` from `<ctype.h>` or check both cases."
    ],
    solutionExplanation:
      "Go letter by letter from index 0 until the string ends to count vowels (a, e, i, o, u). To print the word in reverse, loop backward from the last letter down to index 0.",
    sampleSolution: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char s[105];
    if (scanf("%100s", s) == 1) {
        int len = (int)strlen(s);
        int vowels = 0;
        for (int i = 0; i < len; i++) {
            char c = (char)tolower((unsigned char)s[i]);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                vowels++;
            }
        }
        printf("Vowels=%d Reversed=", vowels);
        for (int i = len - 1; i >= 0; i--) {
            putchar(s[i]);
        }
        putchar('\\n');
    }
    return 0;
}
`
  },
  {
    id: "c-pointers",
    order: 10,
    title: "Pointers: Call-by-Reference Swap & Order",
    topic: "Pointers",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Implement `void sortPair(int *a, int *b)` using pointers so that after calling `sortPair(&x, &y)`, `x` always holds the smaller integer and `y` holds the larger integer.",
    inputFormat: "Two space-separated integers X and Y.",
    outputFormat: "<smaller> <larger>",
    examples: [
      { input: "42 15", output: "15 42" },
      { input: "10 99", output: "10 99" }
    ],
    constraints: ["-100000 <= X, Y <= 100000"],
    starterCode: `#include <stdio.h>

void sortPair(int *a, int *b) {
    // Swap values via dereferencing if *a > *b
}

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    sortPair(&x, &y);
    printf("%d %d\\n", x, y);
    return 0;
}
`,
    defaultInput: "42 15",
    testCases: [
      { id: "tc-c-ptr-1", label: "Needs Swap", stdin: "42 15", expectedStdout: "15 42" },
      { id: "tc-c-ptr-2", label: "Already Ordered", stdin: "10 99", expectedStdout: "10 99" }
    ],
    hints: [
      "Inside `sortPair`, check `if (*a > *b)` and swap using a temporary integer `int temp = *a; *a = *b; *b = temp;`."
    ],
    solutionExplanation:
      "Passing the addresses &x and &y lets the helper function reach the original variables in main(). If the first number is bigger than the second, swap them so the smaller value comes first.",
    sampleSolution: `#include <stdio.h>

void sortPair(int *a, int *b) {
    if (*a > *b) {
        int temp = *a;
        *a = *b;
        *b = temp;
    }
}

int main() {
    int x, y;
    if (scanf("%d %d", &x, &y) == 2) {
        sortPair(&x, &y);
        printf("%d %d\\n", x, y);
    }
    return 0;
}
`,
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int first, second;\n\n    printf(\"Enter two integers: \");\n    if (scanf(\"%d %d\", &first, &second) != 2) return 1;\n\n    int *p1 = &first;\n    int *p2 = &second;\n\n    printf(\"Values before ordering: first = %d, second = %d\\n\", *p1, *p2);\n    if (*p1 > *p2) {\n        int temp = *p1;\n        *p1 = *p2;\n        *p2 = temp;\n    }\n    printf(\"Ordered values via pointers: smaller = %d, larger = %d\\n\", first, second);\n    return 0;\n}\n"
  },
  {
    id: "c-recursion",
    order: 11,
    title: "Recursion: Nth Fibonacci Number",
    topic: "Recursion",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a recursive function `int fib(int n)` that returns the Nth Fibonacci number where `fib(0) = 0`, `fib(1) = 1`, and `fib(n) = fib(n - 1) + fib(n - 2)`.",
    inputFormat: "Single integer N.",
    outputFormat: "Fib(N)=<value>",
    examples: [
      { input: "6", output: "Fib(6)=8", explanation: "0, 1, 1, 2, 3, 5, 8." }
    ],
    constraints: ["0 <= N <= 30"],
    starterCode: `#include <stdio.h>

int fib(int n) {
    // Base cases and recursive return
    return 0;
}

int main() {
    int n;
    scanf("%d", &n);
    printf("Fib(%d)=%d\\n", n, fib(n));
    return 0;
}
`,
    defaultInput: "6",
    testCases: [
      { id: "tc-c-rec-1", label: "Fib(6)", stdin: "6", expectedStdout: "Fib(6)=8" },
      { id: "tc-c-rec-2", label: "Base Case 0", stdin: "0", expectedStdout: "Fib(0)=0" },
      { id: "tc-c-rec-3", label: "Fib(10)", stdin: "10", expectedStdout: "Fib(10)=55", isHidden: true }
    ],
    hints: [
      "Handle both base cases cleanly: `if (n <= 0) return 0; if (n == 1) return 1;`."
    ],
    solutionExplanation:
      "Recursion means a function calls itself on a smaller number. For Fibonacci, stop at 0 or 1, and for larger n return fib(n - 1) + fib(n - 2).",
    sampleSolution: `#include <stdio.h>

int fib(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        printf("Fib(%d)=%d\\n", n, fib(n));
    }
    return 0;
}
`
  },
  {
    id: "c-structures",
    order: 12,
    title: "Structures: Student Record Topper",
    topic: "Structures",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Define a `struct Student` containing `char name[50]` and `int score`. Given N students, find and print the topper's name and score (if tied, keep the first one encountered).",
    inputFormat: "Line 1: N\nNext N lines: <name> <score>",
    outputFormat: "Topper: <name> (<score>)",
    examples: [
      {
        input: "3\nAarav 88\nRohan 95\nPriya 91",
        output: "Topper: Rohan (95)"
      }
    ],
    constraints: ["1 <= N <= 50", "name has no spaces", "0 <= score <= 100"],
    starterCode: `#include <stdio.h>

struct Student {
    char name[50];
    int score;
};

int main() {
    int n;
    scanf("%d", &n);
    struct Student list[50];

    for (int i = 0; i < n; i++) {
        scanf("%49s %d", list[i].name, &list[i].score);
    }

    // Find topper index and print: Topper: <name> (<score>)
    
    return 0;
}
`,
    defaultInput: "3\nAarav 88\nRohan 95\nPriya 91",
    testCases: [
      {
        id: "tc-c-struct-1",
        label: "3 Students",
        stdin: "3\nAarav 88\nRohan 95\nPriya 91",
        expectedStdout: "Topper: Rohan (95)"
      },
      {
        id: "tc-c-struct-2",
        label: "Tie Breaker First",
        stdin: "2\nAnanya 90\nVikram 90",
        expectedStdout: "Topper: Ananya (90)"
      }
    ],
    hints: [
      "Track `int bestIdx = 0;` and only update `if (list[i].score > list[bestIdx].score)` so ties preserve the earliest student."
    ],
    solutionExplanation:
      "A struct lets us group a student's name and score together as one unit. Read each student record into an array, and keep track of who has the highest score.",
    sampleSolution: `#include <stdio.h>

struct Student {
    char name[50];
    int score;
};

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    struct Student list[50];

    for (int i = 0; i < n; i++) {
        scanf("%49s %d", list[i].name, &list[i].score);
    }

    int best = 0;
    for (int i = 1; i < n; i++) {
        if (list[i].score > list[best].score) {
            best = i;
        }
    }
    printf("Topper: %s (%d)\\n", list[best].name, list[best].score);
    return 0;
}
`,
    friendlyDemoCode: "#include <stdio.h>\n\nstruct Student {\n    char name[50];\n    int score;\n};\n\nint main() {\n    int count;\n    printf(\"Enter number of students: \");\n    if (scanf(\"%d\", &count) != 1 || count <= 0) return 1;\n\n    struct Student list[50];\n    int bestIdx = 0;\n    for (int i = 0; i < count; i++) {\n        printf(\"Enter student %d name and score: \", i + 1);\n        scanf(\"%49s %d\", list[i].name, &list[i].score);\n        if (list[i].score > list[bestIdx].score) bestIdx = i;\n    }\n\n    printf(\"Topper Name: %s\\n\", list[bestIdx].name);\n    printf(\"Topper Score: %d\\n\", list[bestIdx].score);\n    return 0;\n}\n"
  },

  // =========================================================
  // ADVANCED
  // =========================================================
  {
    id: "c-file-handling",
    order: 13,
    title: "File Handling: Write & Read Lab Log",
    topic: "File Handling",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read N integers from stdin and write them into a file named `numbers.txt` using `fopen(..., \"w\")`. Close the file, reopen `numbers.txt` in read mode (`\"r\"`), read back all integers from the file, and print their sum and count.",
    inputFormat: "Line 1: N\nLine 2: N integers.",
    outputFormat: "FileCount=<n> FileSum=<sum>",
    examples: [
      {
        input: "4\n10 20 30 40",
        output: "FileCount=4 FileSum=100"
      }
    ],
    constraints: ["1 <= N <= 100", "Use fopen, fprintf/fscanf, and fclose properly"],
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    // Step 1: Open "numbers.txt" in "w" mode, read each input and fprintf it
    
    // Step 2: Reopen "numbers.txt" in "r" mode, read values until EOF and compute sum

    return 0;
}
`,
    defaultInput: "4\n10 20 30 40",
    testCases: [
      {
        id: "tc-c-file-1",
        label: "4 File Records",
        stdin: "4\n10 20 30 40",
        expectedStdout: "FileCount=4 FileSum=100"
      },
      {
        id: "tc-c-file-2",
        label: "Negative Values in File",
        stdin: "3\n-5 15 20",
        expectedStdout: "FileCount=3 FileSum=30"
      }
    ],
    hints: [
      "Check `if (fp == NULL)` before reading or writing to avoid null pointer crashes.",
      "Always call `fclose(fp)` after writing so buffered data flushes to disk before reopening for reading."
    ],
    solutionExplanation:
      "Open the file with fopen(..., \"w\") to write numbers, then call fclose so the data is saved safely. Reopen with \"r\" and keep reading numbers with fscanf until the file ends.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n, val;
    if (scanf("%d", &n) != 1) return 0;

    FILE *fp = fopen("numbers.txt", "w");
    if (!fp) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &val) == 1) fprintf(fp, "%d\\n", val);
    }
    fclose(fp);

    fp = fopen("numbers.txt", "r");
    if (!fp) return 1;
    int count = 0, sum = 0;
    while (fscanf(fp, "%d", &val) == 1) {
        count++;
        sum += val;
    }
    fclose(fp);

    printf("FileCount=%d FileSum=%d\\n", count, sum);
    return 0;
}
`,
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int n, val, sum = 0;\n    printf(\"Enter how many numbers to save: \");\n    if (scanf(\"%d\", &n) != 1) return 1;\n\n    FILE *fp = fopen(\"numbers.txt\", \"w\");\n    if (fp == NULL) {\n        printf(\"Error: could not open file for writing.\\n\");\n        return 1;\n    }\n    printf(\"Enter %d numbers: \", n);\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &val);\n        fprintf(fp, \"%d\\n\", val);\n    }\n    fclose(fp);\n    printf(\"File saved successfully.\\n\");\n\n    fp = fopen(\"numbers.txt\", \"r\");\n    if (fp == NULL) {\n        printf(\"Error: could not open file for reading.\\n\");\n        return 1;\n    }\n    int readCount = 0;\n    while (fscanf(fp, \"%d\", &val) == 1) {\n        sum += val;\n        readCount++;\n    }\n    fclose(fp);\n    printf(\"Numbers read from file: %d\\n\", readCount);\n    printf(\"Total sum in file is: %d\\n\", sum);\n    return 0;\n}\n"
  },
  {
    id: "c-malloc",
    order: 14,
    title: "Dynamic Memory Allocation: Resizable Array Filter",
    topic: "Dynamic Memory Allocation",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Allocate an integer array dynamically at runtime using `malloc(n * sizeof(int))`, read N elements, calculate the average of positive elements (> 0), and free the allocated memory using `free()`.",
    inputFormat: "Line 1: N\nLine 2: N space-separated integers.",
    outputFormat:
      "PositiveCount=<count> PositiveSum=<sum> (Note: if count is 0, print PositiveCount=0 PositiveSum=0)",
    examples: [
      {
        input: "5\n-3 10 0 25 -8",
        output: "PositiveCount=2 PositiveSum=35"
      }
    ],
    constraints: ["1 <= N <= 10000", "Must use <stdlib.h> malloc and free"],
    starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);

    int *arr = (int *)malloc(n * sizeof(int));
    if (arr == NULL) return 1;

    // Read N items, sum strictly positive items, then free(arr)
    
    free(arr);
    return 0;
}
`,
    defaultInput: "5\n-3 10 0 25 -8",
    testCases: [
      {
        id: "tc-c-malloc-1",
        label: "Mixed Integers",
        stdin: "5\n-3 10 0 25 -8",
        expectedStdout: "PositiveCount=2 PositiveSum=35"
      },
      {
        id: "tc-c-malloc-2",
        label: "No Positives",
        stdin: "3\n-1 0 -9",
        expectedStdout: "PositiveCount=0 PositiveSum=0"
      }
    ],
    hints: [
      "Zero (`0`) is neither positive nor negative, so only count `arr[i] > 0`.",
      "Always pair every `malloc` with a `free(arr)` before returning to prevent memory leaks."
    ],
    solutionExplanation:
      "malloc asks the computer for enough memory to hold n integers while the program runs. After adding up all positive numbers, always call free() to return the memory.",
    sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n <= 0) return 0;

    int *arr = (int *)malloc((size_t)n * sizeof(int));
    if (!arr) return 1;

    int count = 0;
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
        if (arr[i] > 0) {
            count++;
            sum += arr[i];
        }
    }

    printf("PositiveCount=%d PositiveSum=%lld\\n", count, sum);
    free(arr);
    return 0;
}
`
  },
  {
    id: "c-adv-pointers",
    order: 15,
    title: "Advanced Pointers: In-Place Pointer Arithmetic Reverse",
    topic: "Advanced Pointers",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Given N integers, reverse the array strictly in-place using two pointers (`int *left` starting at `arr` and `int *right` starting at `arr + n - 1`), without creating a second array.",
    inputFormat: "Line 1: N\nLine 2: N integers.",
    outputFormat: "Space-separated reversed integers on one line.",
    examples: [
      {
        input: "5\n1 2 3 4 5",
        output: "5 4 3 2 1"
      }
    ],
    constraints: ["1 <= N <= 500", "In-place O(1) extra space"],
    starterCode: `#include <stdio.h>

void reverseInPlace(int *arr, int n) {
    int *left = arr;
    int *right = arr + n - 1;
    // Use while (left < right) with pointer arithmetic
}

int main() {
    int n, arr[500];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    reverseInPlace(arr, n);

    for (int i = 0; i < n; i++) {
        printf("%s%d", i ? " " : "", *(arr + i));
    }
    printf("\\n");
    return 0;
}
`,
    defaultInput: "5\n1 2 3 4 5",
    testCases: [
      { id: "tc-c-aptr-1", label: "Odd Length", stdin: "5\n1 2 3 4 5", expectedStdout: "5 4 3 2 1" },
      { id: "tc-c-aptr-2", label: "Even Length", stdin: "4\n10 20 30 40", expectedStdout: "40 30 20 10" }
    ],
    hints: [
      "Increment `left++` and decrement `right--` inside `while (left < right)` after swapping `*left` and `*right`."
    ],
    solutionExplanation:
      "Use two pointers: left at the first item and right at the last item. Swap the values they point to, move left forward and right backward, and stop when they meet.",
    sampleSolution: `#include <stdio.h>

void reverseInPlace(int *arr, int n) {
    int *left = arr;
    int *right = arr + n - 1;
    while (left < right) {
        int tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }
}

int main() {
    int n, arr[500];
    if (scanf("%d", &n) != 1 || n <= 0) return 0;
    for (int i = 0; i < n; i++) scanf("%d", arr + i);

    reverseInPlace(arr, n);

    for (int i = 0; i < n; i++) {
        printf("%s%d", i ? " " : "", *(arr + i));
    }
    printf("\\n");
    return 0;
}
`
  },
  {
    id: "c-ds",
    order: 16,
    title: "Data Structures Fundamentals: Stack Operations Simulator",
    topic: "Data Structures Fundamentals",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Implement a Stack of capacity 100 in C supporting three operations over Q commands:\n- `PUSH x`: Push integer x onto stack.\n- `POP`: Pop top element if non-empty (if empty, print `EMPTY`).\n- `TOP`: Print top element (or `EMPTY` if stack is empty).",
    inputFormat:
      "Line 1: Q (number of operations)\nNext Q lines: PUSH x, POP, or TOP.",
    outputFormat:
      "Print the output line for every TOP command (and 'EMPTY' on POP/TOP if stack is empty).",
    examples: [
      {
        input: "6\nPUSH 10\nPUSH 25\nTOP\nPOP\nTOP\nPOP",
        output: "25\n10"
      }
    ],
    constraints: ["1 <= Q <= 200", "Stack capacity is 100"],
    starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    int q;
    scanf("%d", &q);

    int stack[100];
    int top = -1;
    char op[16];

    for (int i = 0; i < q; i++) {
        scanf("%15s", op);
        // Handle PUSH, POP, TOP using stack and top index
    }
    return 0;
}
`,
    defaultInput: "6\nPUSH 10\nPUSH 25\nTOP\nPOP\nTOP\nPOP",
    testCases: [
      {
        id: "tc-c-ds-1",
        label: "Push / Top / Pop",
        stdin: "6\nPUSH 10\nPUSH 25\nTOP\nPOP\nTOP\nPOP",
        expectedStdout: "25\n10"
      },
      {
        id: "tc-c-ds-2",
        label: "Underflow Empty Check",
        stdin: "4\nTOP\nPOP\nPUSH 99\nTOP",
        expectedStdout: "EMPTY\nEMPTY\n99"
      }
    ],
    hints: [
      "Use `strcmp(op, \"PUSH\") == 0` to match the command string, then read `val` with `scanf(\"%d\", &val)`.",
      "Stack is empty when `top == -1`."
    ],
    solutionExplanation:
      "A stack works like a pile of plates: the last item put in (PUSH) is the first one taken out (POP). Keep an index top starting at -1 to track the top plate.",
    sampleSolution: `#include <stdio.h>
#include <string.h>

int main() {
    int q;
    if (scanf("%d", &q) != 1) return 0;

    int stack[100];
    int top = -1;
    char op[16];

    for (int i = 0; i < q; i++) {
        scanf("%15s", op);
        if (strcmp(op, "PUSH") == 0) {
            int x;
            scanf("%d", &x);
            if (top < 99) stack[++top] = x;
        } else if (strcmp(op, "POP") == 0) {
            if (top == -1) printf("EMPTY\\n");
            else top--;
        } else if (strcmp(op, "TOP") == 0) {
            if (top == -1) printf("EMPTY\\n");
            else printf("%d\\n", stack[top]);
        }
    }
    return 0;
}
`
  },
  // =========================================================
  // SKILL BUILDER UPGRADES (Easy / Medium / Hard Logic & Debugging)
  // =========================================================
  {
    id: "c-sb-digit-sum",
    order: 17,
    topic: "Loops & Digit Manipulation",
    conceptTested: "Modulo/division digit extraction, reversing integers, and 0/negative edge cases",
    title: "Digit Sum & Reverse (Edge Cases)",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read an integer n (which may be positive, zero, or negative). Use its absolute value to compute the sum of its digits and its reversed integer (preserving the negative sign if n < 0).",
    inputFormat: "A single integer n.",
    outputFormat: "Line 1: Digit Sum: <sum>\nLine 2: Reversed: <rev>",
    examples: [
      {
        input: "-1204",
        output: "Digit Sum: 7\nReversed: -4021",
        explanation: "Digits of 1204 sum to 7; reversed is 4021, with negative sign restored."
      }
    ],
    constraints: ["-1000000000 <= n <= 1000000000"],
    starterCode: `#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);

    // Handle sign, extract digits using % 10 and / 10
    
    return 0;
}
`,
    defaultInput: "-1204",
    testCases: [
      {
        id: "tc-sb-dig-1",
        label: "Negative with Zero",
        stdin: "-1204",
        expectedStdout: "Digit Sum: 7\nReversed: -4021"
      },
      {
        id: "tc-sb-dig-2",
        label: "Zero Edge Case",
        stdin: "0",
        expectedStdout: "Digit Sum: 0\nReversed: 0",
        isHidden: true
      },
      {
        id: "tc-sb-dig-3",
        label: "Trailing Zeros",
        stdin: "1200",
        expectedStdout: "Digit Sum: 3\nReversed: 21",
        isHidden: true
      }
    ],
    hints: [
      "Remember the sign separately (`int neg = n < 0;`) and work on positive `x = neg ? -n : n;`.",
      "Build `rev = rev * 10 + (x % 10);` inside `while (x > 0)`."
    ],
    solutionExplanation:
      "We record whether n is negative, then peel off each last digit using % 10 and shrink the number using / 10. Finally, if n was negative, we put the minus sign back on the reversed number.",
    sampleSolution: `#include <stdio.h>

int main() {
    long long n;
    if (scanf("%lld", &n) != 1) return 1;

    int neg = n < 0;
    long long x = neg ? -n : n;
    long long sum = 0, rev = 0;

    while (x > 0) {
        long long d = x % 10;
        sum += d;
        rev = rev * 10 + d;
        x /= 10;
    }

    if (neg) rev = -rev;
    printf("Digit Sum: %lld\\n", sum);
    printf("Reversed: %lld\\n", rev);
    return 0;
}
`
  },
  {
    id: "c-sb-grade-slab",
    order: 18,
    topic: "Conditional Logic & Slabs",
    conceptTested: "Progressive tiered slab billing using if-else-if chains",
    title: "Electricity Bill Slab Calculator",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Calculate a progressive electricity bill from units consumed: first 100 units at ₹5/unit, next 100 units (101–200) at ₹7/unit, and units above 200 at ₹10/unit. Add a ₹50 fixed meter charge. Reject negative units.",
    inputFormat: "A single integer units.",
    outputFormat: "Print \"Total Bill: <amount with 2 decimals>\" or \"Invalid units\".",
    examples: [
      {
        input: "250",
        output: "Total Bill: 1750.00",
        explanation: "100*5 + 100*7 + 50*10 + 50 fixed = 500 + 700 + 500 + 50 = 1750.00."
      }
    ],
    constraints: ["-100 <= units <= 100000"],
    starterCode: `#include <stdio.h>

int main() {
    int units;
    scanf("%d", &units);

    // Apply tiered rates + 50 fixed charge
    
    return 0;
}
`,
    defaultInput: "250",
    testCases: [
      {
        id: "tc-sb-bill-1",
        label: "250 Units (All 3 Slabs)",
        stdin: "250",
        expectedStdout: "Total Bill: 1750.00"
      },
      {
        id: "tc-sb-bill-2",
        label: "Boundary 100 Units",
        stdin: "100",
        expectedStdout: "Total Bill: 550.00",
        isHidden: true
      },
      {
        id: "tc-sb-bill-3",
        label: "Negative Edge Case",
        stdin: "-10",
        expectedStdout: "Invalid units",
        isHidden: true
      }
    ],
    hints: [
      "Do not multiply ALL 250 units by 10 — only the units ABOVE 200 cost 10!",
      "Add the 50 fixed meter charge at the end."
    ],
    solutionExplanation:
      "Tiered billing charges each band of units at its own rate. After adding the correct slab charges, we add the flat ₹50 meter fee.",
    sampleSolution: `#include <stdio.h>

int main() {
    int units;
    if (scanf("%d", &units) != 1) return 1;

    if (units < 0) {
        printf("Invalid units\\n");
        return 0;
    }

    double bill = 50.0;
    if (units <= 100) {
        bill += units * 5.0;
    } else if (units <= 200) {
        bill += 100 * 5.0 + (units - 100) * 7.0;
    } else {
        bill += 100 * 5.0 + 100 * 7.0 + (units - 200) * 10.0;
    }

    printf("Total Bill: %.2f\\n", bill);
    return 0;
}
`
  },
  {
    id: "c-sb-matrix-transpose",
    order: 19,
    topic: "2D Arrays & Matrices",
    conceptTested: "Computing matrix transpose and checking symmetry (A[i][j] == A[j][i])",
    title: "Matrix Transpose & Symmetry Check",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read an n × n square matrix, print its transpose (rows become columns), and report whether the matrix is Symmetric (A[i][j] == A[j][i] for all i, j).",
    inputFormat: "First line: integer n. Next n lines: n space-separated integers.",
    outputFormat: "n lines showing the transposed matrix, followed by \"Symmetric\" or \"Not Symmetric\".",
    examples: [
      {
        input: "2\n1 4\n4 9",
        output: "1 4\n4 9\nSymmetric",
        explanation: "The matrix equals its own transpose."
      }
    ],
    constraints: ["1 <= n <= 15"],
    starterCode: `#include <stdio.h>

int main() {
    int n, a[15][15];
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            scanf("%d", &a[i][j]);

    // Print transpose and check if symmetric
    
    return 0;
}
`,
    defaultInput: "2\n1 4\n4 9",
    testCases: [
      {
        id: "tc-sb-mat-1",
        label: "Symmetric 2x2",
        stdin: "2\n1 4\n4 9",
        expectedStdout: "1 4\n4 9\nSymmetric"
      },
      {
        id: "tc-sb-mat-2",
        label: "Non-Symmetric 3x3",
        stdin: "3\n1 2 3\n4 5 6\n7 8 9",
        expectedStdout: "1 4 7\n2 5 8\n3 6 9\nNot Symmetric",
        isHidden: true
      }
    ],
    hints: [
      "The transpose at row i, column j is simply a[j][i].",
      "Check symmetry by starting `isSym = 1` and setting `isSym = 0` if any `a[i][j] != a[j][i]`."
    ],
    solutionExplanation:
      "Printing a[j][i] swaps rows and columns directly without needing a second matrix. We also compare a[i][j] against a[j][i] to check symmetry.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 15) return 1;

    int a[15][15];
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &a[i][j]);
        }
    }

    int isSym = 1;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (j > 0) printf(" ");
            printf("%d", a[j][i]);
            if (a[i][j] != a[j][i]) {
                isSym = 0;
            }
        }
        printf("\\n");
    }

    printf("%s\\n", isSym ? "Symmetric" : "Not Symmetric");
    return 0;
}
`
  },
  {
    id: "c-sb-palindrome-str",
    order: 20,
    topic: "Strings & Two Pointers",
    conceptTested: "Two-pointer string traversal ignoring case and non-alphanumeric characters",
    title: "Case-Insensitive Palindrome Phrase",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read a line of text and check whether it is a palindrome when ignoring letter case, spaces, and punctuation (using two pointers from both ends).",
    inputFormat: "A single line of text (up to 199 characters).",
    outputFormat: "Print \"Palindrome\" or \"Not Palindrome\".",
    examples: [
      {
        input: "A man, a plan, a canal: Panama",
        output: "Palindrome",
        explanation: "Ignoring spaces, commas, and case gives amanaplanacanalpanama."
      }
    ],
    constraints: ["1 <= length <= 199", "Use fgets() to safely read spaces"],
    starterCode: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char s[200];
    if (!fgets(s, sizeof(s), stdin)) return 0;

    // Use left and right pointers skipping non-alphanumeric chars
    
    return 0;
}
`,
    defaultInput: "A man, a plan, a canal: Panama",
    testCases: [
      {
        id: "tc-sb-pal-1",
        label: "Classic Phrase",
        stdin: "A man, a plan, a canal: Panama",
        expectedStdout: "Palindrome"
      },
      {
        id: "tc-sb-pal-2",
        label: "Not Palindrome",
        stdin: "Kre8ech CodeLab",
        expectedStdout: "Not Palindrome",
        isHidden: true
      },
      {
        id: "tc-sb-pal-3",
        label: "Alphanumeric Palindrome",
        stdin: "12a3b3A21",
        expectedStdout: "Palindrome",
        isHidden: true
      }
    ],
    hints: [
      "Cast chars to `(unsigned char)` before passing them to `isalnum()` and `tolower()`.",
      "Move `left++` while not alphanumeric, and `right--` while not alphanumeric."
    ],
    solutionExplanation:
      "Two pointers move inward from the start and end of the string. Any space or punctuation is skipped, and matching letters are compared in lowercase.",
    sampleSolution: `#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main() {
    char s[200];
    if (!fgets(s, sizeof(s), stdin)) return 0;

    int l = 0;
    int r = (int)strlen(s) - 1;
    int isPal = 1;

    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) {
            isPal = 0;
            break;
        }
        l++;
        r--;
    }

    printf("%s\\n", isPal ? "Palindrome" : "Not Palindrome");
    return 0;
}
`
  },
  {
    id: "c-sb-debug-offbyone",
    order: 21,
    topic: "Debugging & Boundary Fixes",
    conceptTested: "Finding and fixing off-by-one loop bounds and modulo k rotation bugs",
    title: "Debugging Lab: Fix Array Left Rotation",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "The starter code attempts to left-rotate an array of n integers by k positions, but it has boundary/indexing bugs (including k >= n and off-by-one printing). Fix the bugs so it prints the rotated array correctly.",
    inputFormat: "Line 1: n and k. Line 2: n space-separated integers.",
    outputFormat: "n space-separated integers after left rotation by k positions.",
    examples: [
      {
        input: "5 7\n10 20 30 40 50",
        output: "30 40 50 10 20",
        explanation: "k = 7 is equivalent to k % 5 = 2 left rotations."
      }
    ],
    constraints: ["1 <= n <= 100", "0 <= k <= 1000000"],
    starterCode: `#include <stdio.h>

int main() {
    int n, k, a[100];
    scanf("%d %d", &n, &k);
    for (int i = 0; i <= n; i++) { // BUG 1: off-by-one
        scanf("%d", &a[i]);
    }
    // BUG 2: k can be >= n or negative
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i + k]); // BUG 3: missing wrap-around
    }
    printf("\\n");
    return 0;
}
`,
    defaultInput: "5 7\n10 20 30 40 50",
    testCases: [
      {
        id: "tc-sb-rot-1",
        label: "k > n Wrap-Around",
        stdin: "5 7\n10 20 30 40 50",
        expectedStdout: "30 40 50 10 20"
      },
      {
        id: "tc-sb-rot-2",
        label: "k == 0 No Rotation",
        stdin: "4 0\n1 2 3 4",
        expectedStdout: "1 2 3 4",
        isHidden: true
      },
      {
        id: "tc-sb-rot-3",
        label: "Single Element",
        stdin: "1 99\n42",
        expectedStdout: "42",
        isHidden: true
      }
    ],
    hints: [
      "Change `i <= n` to `i < n`.",
      "Normalize `k = k % n;` and print `a[(i + k) % n]`."
    ],
    solutionExplanation:
      "Arrays of size n use indices 0 to n - 1, so `i <= n` reads one item too many. Taking `k % n` handles large rotations, and `(i + k) % n` wraps indices back to the start cleanly.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2 || n < 1 || n > 100) return 1;

    int a[100];
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    k = ((k % n) + n) % n;
    for (int i = 0; i < n; i++) {
        if (i > 0) printf(" ");
        printf("%d", a[(i + k) % n]);
    }
    printf("\\n");
    return 0;
}
`
  },
  {
    id: "c-sb-output-pred-ptr",
    order: 22,
    topic: "Output Prediction & Pointers",
    conceptTested: "static local variables, pointer arithmetic, and post-increment precedence",
    title: "Pointer & Static Storage Output Challenge",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Trace and implement a function step(int *p) containing a static variable count (starts at 1). Each call adds count to *p, multiplies count by 2, and returns the old count. Given an integer x, call step(&x) three times and print the three returned values plus final x.",
    inputFormat: "A single integer x.",
    outputFormat: "Line 1: Returns: <r1> <r2> <r3>\nLine 2: Final x: <final_x>",
    examples: [
      {
        input: "10",
        output: "Returns: 1 2 4\nFinal x: 17",
        explanation: "static count persists across calls: 10 + 1 + 2 + 4 = 17."
      }
    ],
    constraints: ["Use a static int count = 1 inside step(int *p)", "Modify x via pointer dereference *p"],
    starterCode: `#include <stdio.h>

int step(int *p) {
    static int count = 1;
    // Update *p, double count, and return old count
    return 0;
}

int main() {
    int x;
    scanf("%d", &x);

    int r1 = step(&x);
    int r2 = step(&x);
    int r3 = step(&x);
    printf("Returns: %d %d %d\\n", r1, r2, r3);
    printf("Final x: %d\\n", x);
    return 0;
}
`,
    defaultInput: "10",
    testCases: [
      {
        id: "tc-sb-ptr-1",
        label: "x = 10",
        stdin: "10",
        expectedStdout: "Returns: 1 2 4\nFinal x: 17"
      },
      {
        id: "tc-sb-ptr-2",
        label: "Negative x = -5",
        stdin: "-5",
        expectedStdout: "Returns: 1 2 4\nFinal x: 2",
        isHidden: true
      }
    ],
    hints: [
      "A `static` local variable is initialized only ONCE and remembers its value across calls.",
      "Save `int old = count;`, update `*p += count; count *= 2;`, then `return old;`."
    ],
    solutionExplanation:
      "Because count is static, it does not reset to 1 on the next call — it grows 1 -> 2 -> 4 -> 8. Using pointer *p lets step() change main()'s variable x directly.",
    sampleSolution: `#include <stdio.h>

int step(int *p) {
    static int count = 1;
    int old = count;
    *p += count;
    count *= 2;
    return old;
}

int main() {
    int x;
    if (scanf("%d", &x) != 1) return 1;

    int r1 = step(&x);
    int r2 = step(&x);
    int r3 = step(&x);

    printf("Returns: %d %d %d\\n", r1, r2, r3);
    printf("Final x: %d\\n", x);
    return 0;
}
`
  }
];

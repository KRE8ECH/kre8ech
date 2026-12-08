import { CollegeSyllabusUnit } from "@/types/codelab";

export const unit1Data: CollegeSyllabusUnit = {
  id: "unit-1",
  unitNumber: 1,
  unitCode: "UNIT I",
  title: "Introduction to Programming and Basics of C",
  topics: [
    // =========================================================================
    // TOPIC 1: Idea of Algorithm (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t1",
      topicNumber: 1,
      title: "Idea of Algorithm",
      summary:
        "Characteristics of an algorithm (finiteness, definiteness, input, output, effectiveness), step-by-step problem decomposition, and comparing iterative vs. direct mathematical complexity.",
      questions: [
        {
          id: "esc-u1-t1-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t1",
          topicTitle: "Idea of Algorithm",
          title: "Identify Essential Algorithm Properties",
          questionType: "conceptual",
          difficulty: "Beginner",
          problemDescription:
            "An algorithm must satisfy 5 classic criteria defined in computer science (Input, Output, Definiteness, Finiteness, Effectiveness). An infinite loop violates Finiteness, and an ambiguous instruction violates Definiteness.\n\nComplete the C program to check a given step-limit M and ambiguity flag (1 = clear, 0 = ambiguous): print \"VALID_ALGO\" if steps terminate within finite M > 0 and instructions are unambiguous (flag == 1), otherwise print \"INVALID_ALGO\".",
          inputFormat: "Two integers: step_limit M and clarity_flag F (0 or 1).",
          outputFormat: "Print VALID_ALGO or INVALID_ALGO.",
          examples: [
            { input: "10 1", output: "VALID_ALGO", explanation: "Finite positive steps and unambiguous." },
            { input: "-1 1", output: "INVALID_ALGO", explanation: "Non-finite/invalid step bound violates finiteness." }
          ],
          constraints: ["-100 <= M <= 1000", "F in {0, 1}"],
          starterCode: `#include <stdio.h>

int main() {
    int m, f;
    scanf("%d %d", &m, &f);
    // Print VALID_ALGO only when finiteness (m > 0) and definiteness (f == 1) both hold
    
    return 0;
}
`,
          defaultInput: "10 1",
          testCases: [
            { id: "tc-u1-t1-q1-1", label: "Finite & Definite", stdin: "10 1", expectedStdout: "VALID_ALGO" },
            { id: "tc-u1-t1-q1-2", label: "Violates Finiteness", stdin: "0 1", expectedStdout: "INVALID_ALGO" },
            { id: "tc-u1-t1-q1-3", label: "Violates Definiteness", stdin: "5 0", expectedStdout: "INVALID_ALGO" }
          ],
          hints: [
            "Both conditions must hold simultaneously using logical AND (`&&`).",
            "Condition: `if (m > 0 && f == 1)`."
          ],
          sampleSolution: `// A good algorithm must stop after a clear number of steps (m > 0) and give clear instructions (f == 1). Check both rules with && and print the exact required word.
#include <stdio.h>

int main() {
    int m, f;
    // Read input values
    if (scanf("%d %d", &m, &f) == 2) {
        if (m > 0 && f == 1) printf("VALID_ALGO\\n");
        else printf("INVALID_ALGO\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "A good algorithm must stop after a clear number of steps (m > 0) and give clear instructions (f == 1). Check both rules with && and print the exact required word."
        },
        {
          id: "esc-u1-t1-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t1",
          topicTitle: "Idea of Algorithm",
          title: "Predict Algorithm Step Count (Linear Scan)",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "A sequential search checks elements at index 0, 1, 2, ..., N-1 until it finds target X at 0-based index P (or returns -1 if absent). Write a C program reading N elements and target X, and output the exact number of element comparisons performed by the algorithm.",
          inputFormat: "Line 1: N and X\nLine 2: N integers.",
          outputFormat: "Single integer: comparisons performed.",
          examples: [
            { input: "5 30\n10 20 30 40 50", output: "3", explanation: "Checked 10 (1), 20 (2), 30 (3) -> match found!" }
          ],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, x, arr[100];
    scanf("%d %d", &n, &x);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);

    // Count exact comparisons until x is found or array ends
    
    return 0;
}
`,
          defaultInput: "5 30\n10 20 30 40 50",
          testCases: [
            { id: "tc-u1-t1-q2-1", label: "Found at Index 2", stdin: "5 30\n10 20 30 40 50", expectedStdout: "3" },
            { id: "tc-u1-t1-q2-2", label: "Worst Case Absent", stdin: "4 99\n5 6 7 8", expectedStdout: "4" }
          ],
          hints: [
            "Increment `comps++` inside the loop BEFORE checking `if (arr[i] == x) break;`.",
            "If absent, all `n` elements are compared once."
          ],
          sampleSolution: `// Loop through the list from start to end and add 1 to a counter on every check. Stop the loop with break as soon as you find the target value, then print the total checks.
#include <stdio.h>

int main() {
    int n, x, arr[100];
    // Read input values
    if (scanf("%d %d", &n, &x) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    int comps = 0;
    for (int i = 0; i < n; i++) {
        comps++;
        if (arr[i] == x) break;
    }
    printf("%d\\n", comps);
    return 0;
}
`,
          solutionExplanation:
            "Loop through the list from start to end and add 1 to a counter on every check. Stop the loop with break as soon as you find the target value, then print the total checks."
        },
        {
          id: "esc-u1-t1-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t1",
          topicTitle: "Idea of Algorithm",
          title: "Compare Direct Formula vs Iterative Loop",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "To sum numbers 1..N, Algorithm A loops N times (`O(N)` steps), whereas Algorithm B uses Gauss's formula `N * (N + 1) / 2` (`1` arithmetic step). Implement Algorithm B using `long long` and output both the sum and constant step count `1`.",
          inputFormat: "Single positive integer N.",
          outputFormat: "Sum=<value> Steps=1",
          examples: [{ input: "100", output: "Sum=5050 Steps=1" }],
          constraints: ["1 <= N <= 1000000"],
          starterCode: `#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    // Compute sum without any loop using O(1) formula
    
    return 0;
}
`,
          defaultInput: "100",
          testCases: [
            { id: "tc-u1-t1-q3-1", label: "N = 100", stdin: "100", expectedStdout: "Sum=5050 Steps=1" },
            { id: "tc-u1-t1-q3-2", label: "Large N", stdin: "100000", expectedStdout: "Sum=5000050000 Steps=1" }
          ],
          hints: [
            "Use `long long` everywhere so `n * (n + 1)` never overflows 32-bit `int`."
          ],
          sampleSolution: `#include <stdio.h>

int main() {
    long long n;
    if (scanf("%lld", &n) == 1) {
        long long sum = n * (n + 1) / 2;
        printf("Sum=%lld Steps=1\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "Instead of looping n times, use the math shortcut n * (n + 1) / 2 to find the sum in 1 step. Use long long so big answers do not overflow."
        },
        {
          id: "esc-u1-t1-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t1",
          topicTitle: "Idea of Algorithm",
          title: "Euclidean GCD Algorithm Optimization",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Repeated subtraction for GCD can take up to `max(A, B)` steps, whereas Euclid's modulo algorithm `gcd(a, b) -> gcd(b, a % b)` converges logarithmically. Compute the GCD of two integers A and B along with how many modulo iterations Euclid's algorithm took.",
          inputFormat: "Two positive integers A and B.",
          outputFormat: "GCD=<gcd> Steps=<iterations>",
          examples: [{ input: "48 18", output: "GCD=6 Steps=3", explanation: "(48,18)->(18,12)->(12,6)->(6,0)" }],
          constraints: ["1 <= A, B <= 1000000"],
          starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    // Run Euclidean modulo loop and track step counter
    
    return 0;
}
`,
          defaultInput: "48 18",
          testCases: [
            { id: "tc-u1-t1-q4-1", label: "48 and 18", stdin: "48 18", expectedStdout: "GCD=6 Steps=3" },
            { id: "tc-u1-t1-q4-2", label: "Coprime Pair", stdin: "17 5", expectedStdout: "GCD=1 Steps=3" }
          ],
          hints: [
            "In each `while (b != 0)` loop iteration: increment `steps++`, compute `int rem = a % b; a = b; b = rem;`."
          ],
          sampleSolution: `#include <stdio.h>

int main() {
    int a, b, steps = 0;
    if (scanf("%d %d", &a, &b) == 2) {
        while (b != 0) {
            int rem = a % b;
            a = b;
            b = rem;
            steps++;
        }
        printf("GCD=%d Steps=%d\\n", a, steps);
    }
    return 0;
}
`,
          solutionExplanation:
            "To find the Greatest Common Divisor fast, keep replacing (a, b) with (b, a % b) while b is not zero, counting each loop step. When b reaches 0, a holds the GCD."
        },
        {
          id: "esc-u1-t1-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t1",
          topicTitle: "Idea of Algorithm",
          title: "ATM Currency Note Greedy Algorithm",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Design a minimal-note dispensing algorithm for a campus kiosk holding unlimited denominations of 500, 100, and 10 rupee notes. Given a multiple-of-10 withdrawal amount W, output exact counts of 500, 100, and 10 notes minimizing total physical notes.",
          inputFormat: "Single non-negative integer W (multiple of 10).",
          outputFormat: "500:<c500> 100:<c100> 10:<c10>",
          examples: [{ input: "1230", output: "500:2 100:2 10:3" }],
          constraints: ["0 <= W <= 100000", "W % 10 == 0"],
          starterCode: `#include <stdio.h>

int main() {
    int w;
    scanf("%d", &w);
    // Greedily compute notes from largest to smallest denomination
    
    return 0;
}
`,
          defaultInput: "1230",
          testCases: [
            { id: "tc-u1-t1-q5-1", label: "1230 INR", stdin: "1230", expectedStdout: "500:2 100:2 10:3" },
            { id: "tc-u1-t1-q5-2", label: "Exact 1000", stdin: "1000", expectedStdout: "500:2 100:0 10:0" }
          ],
          hints: [
            "Compute `c500 = w / 500; w %= 500;` then repeat for 100 and 10."
          ],
          sampleSolution: `#include <stdio.h>

int main() {
    int w;
    if (scanf("%d", &w) == 1) {
        int n500 = w / 500; w %= 500;
        int n100 = w / 100; w %= 100;
        int n10 = w / 10;
        printf("500:%d 100:%d 10:%d\\n", n500, n100, n10);
    }
    return 0;
}
`,
          solutionExplanation:
            "We start with the biggest currency note. First divide by 500 to get 500 notes and keep the leftover money with % 500. Repeat for 100 and 10 notes. Output follows exact test format 500:.. 100:.. 10:..",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int amount;\n    printf(\"Enter withdrawal amount (multiple of 10): \");\n    if (scanf(\"%d\", &amount) != 1 || amount < 0) {\n        printf(\"Invalid amount entered.\\n\");\n        return 1;\n    }\n\n    int remaining = amount;\n    int notes500 = remaining / 500;\n    remaining %= 500;\n    int notes100 = remaining / 100;\n    remaining %= 100;\n    int notes10 = remaining / 10;\n\n    printf(\"500 Notes: %d\\n\", notes500);\n    printf(\"100 Notes: %d\\n\", notes100);\n    printf(\"10 Notes: %d\\n\", notes10);\n    return 0;\n}\n"
        }
      ]
    },

    // =========================================================================
    // TOPIC 2: Flowchart and Pseudocode (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t2",
      topicNumber: 2,
      title: "Flowchart and Pseudocode",
      summary:
        "Standard ANSI flowchart shapes (Terminal Oval, Input/Output Parallelogram, Process Rectangle, Decision Diamond, Connectors) and translating structured pseudocode into deterministic C logic.",
      questions: [
        {
          id: "esc-u1-t2-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t2",
          topicTitle: "Flowchart and Pseudocode",
          title: "Map Flowchart Step Type to Standard Symbol",
          questionType: "conceptual",
          difficulty: "Beginner",
          problemDescription:
            "Given a step category code from a flowchart (`1` = Start/Stop, `2` = Read/Print Data, `3` = Compute Arithmetic, `4` = Check Condition), output the correct standard ANSI flowchart shape name (`Oval`, `Parallelogram`, `Rectangle`, or `Diamond`).",
          inputFormat: "Single integer code C (1 to 4).",
          outputFormat: "Print Oval, Parallelogram, Rectangle, or Diamond.",
          examples: [{ input: "4", output: "Diamond" }],
          constraints: ["1 <= C <= 4"],
          starterCode: `#include <stdio.h>

int main() {
    int c;
    scanf("%d", &c);
    // Print matching flowchart symbol name
    
    return 0;
}
`,
          defaultInput: "4",
          testCases: [
            { id: "tc-u1-t2-q1-1", label: "Decision", stdin: "4", expectedStdout: "Diamond" },
            { id: "tc-u1-t2-q1-2", label: "I/O Shape", stdin: "2", expectedStdout: "Parallelogram" },
            { id: "tc-u1-t2-q1-3", label: "Terminal", stdin: "1", expectedStdout: "Oval" }
          ],
          hints: ["Match codes 1->Oval, 2->Parallelogram, 3->Rectangle, 4->Diamond."],
          sampleSolution: `// Flowcharts use standard shapes: Oval starts or ends, Parallelogram takes input or shows output, Rectangle does work, and Diamond makes yes/no choices.
#include <stdio.h>

int main() {
    int c;
    // Read input values
    if (scanf("%d", &c) == 1) {
        if (c == 1) printf("Oval\\n");
        else if (c == 2) printf("Parallelogram\\n");
        else if (c == 3) printf("Rectangle\\n");
        else if (c == 4) printf("Diamond\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Flowcharts use standard shapes: Oval starts or ends, Parallelogram takes input or shows output, Rectangle does work, and Diamond makes yes/no choices."
        },
        {
          id: "esc-u1-t2-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t2",
          topicTitle: "Flowchart and Pseudocode",
          title: "Trace Pseudocode Swap Without Temporary Variable",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Read the pseudocode below carefully:\n```\nSET A = input1, B = input2\nA = A + B\nB = A - B\nA = A - B\nPRINT A, B\n```\nTranslate this exact pseudocode into C so two integers swap without a third temporary variable.",
          inputFormat: "Two integers A and B.",
          outputFormat: "Swapped A and B separated by a space.",
          examples: [{ input: "15 40", output: "40 15" }],
          constraints: ["-10000 <= A, B <= 10000"],
          starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    // Translate the arithmetic pseudocode lines here
    
    printf("%d %d\\n", a, b);
    return 0;
}
`,
          defaultInput: "15 40",
          testCases: [
            { id: "tc-u1-t2-q2-1", label: "Positive Swap", stdin: "15 40", expectedStdout: "40 15" },
            { id: "tc-u1-t2-q2-2", label: "Negative Swap", stdin: "-5 22", expectedStdout: "22 -5" }
          ],
          hints: ["Step 1: `a = a + b;` Step 2: `b = a - b;` Step 3: `a = a - b;`."],
          sampleSolution: `// You can swap two numbers without a third variable: store a + b inside a, subtract b to recover the old a into b, then subtract the new b to get the old b into a.
#include <stdio.h>

int main() {
    int a, b;
    // Read input values
    if (scanf("%d %d", &a, &b) == 2) {
        a = a + b;
        b = a - b;
        a = a - b;
        printf("%d %d\\n", a, b);
    }
    return 0;
}
`,
          solutionExplanation:
            "You can swap two numbers without a third variable: store a + b inside a, subtract b to recover the old a into b, then subtract the new b to get the old b into a."
        },
        {
          id: "esc-u1-t2-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t2",
          topicTitle: "Flowchart and Pseudocode",
          title: "Fix Off-By-One Pseudocode Loop Flow",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "The starter code implements pseudocode meant to print the sum of digits of integer N (`WHILE N > 0`). However, it contains a bug skipping the final most-significant digit (`while (n > 9)` instead of `while (n > 0)`). Fix the flowchart decision boundary so all digits are summed.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Single integer: digit sum.",
          examples: [{ input: "472", output: "13", explanation: "4 + 7 + 2 = 13." }],
          constraints: ["0 <= N <= 1000000000"],
          starterCode: `#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    while (n > 9) { // BUG: stops one digit too early!
        sum += n % 10;
        n /= 10;
    }
    printf("%d\\n", sum);
    return 0;
}
`,
          defaultInput: "472",
          testCases: [
            { id: "tc-u1-t2-q3-1", label: "3-Digit Sum", stdin: "472", expectedStdout: "13" },
            { id: "tc-u1-t2-q3-2", label: "Single Digit", stdin: "9", expectedStdout: "9" },
            { id: "tc-u1-t2-q3-3", label: "Zero", stdin: "0", expectedStdout: "0" }
          ],
          hints: ["Change the decision diamond condition from `n > 9` to `n > 0`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int n, sum = 0;
    if (scanf("%d", &n) == 1) {
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        printf("%d\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "To add every digit of a number, keep dividing by 10 until n > 0 becomes false. If the loop stopped at n > 9, the very last single digit would get skipped."
        },
        {
          id: "esc-u1-t2-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t2",
          topicTitle: "Flowchart and Pseudocode",
          title: "Nested Decision Diamond: Largest of Three",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Convert this multi-decision flowchart pseudocode into C:\n- Read A, B, C\n- Branch `A >= B`: if true check `A >= C` -> Max is A else C; if false check `B >= C` -> Max is B else C.",
          inputFormat: "Three space-separated integers A B C.",
          outputFormat: "Single integer: the maximum of A, B, C.",
          examples: [{ input: "12 45 27", output: "45" }],
          constraints: ["-100000 <= A, B, C <= 100000"],
          starterCode: `#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    // Implement nested decision branches
    
    return 0;
}
`,
          defaultInput: "12 45 27",
          testCases: [
            { id: "tc-u1-t2-q4-1", label: "Middle Max", stdin: "12 45 27", expectedStdout: "45" },
            { id: "tc-u1-t2-q4-2", label: "Equal Negatives", stdin: "-5 -5 -12", expectedStdout: "-5" }
          ],
          hints: ["Always handle equality (`>=`) so duplicate maximums output the correct value."],
          sampleSolution: `#include <stdio.h>

int main() {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) == 3) {
        int maxVal;
        if (a >= b) {
            maxVal = (a >= c) ? a : c;
        } else {
            maxVal = (b >= c) ? b : c;
        }
        printf("%d\\n", maxVal);
    }
    return 0;
}
`,
          solutionExplanation:
            "Check if a is bigger than both b and c, otherwise compare b and c. Using nested if-else picks the largest of three numbers cleanly."
        },
        {
          id: "esc-u1-t2-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t2",
          topicTitle: "Flowchart and Pseudocode",
          title: "E-Commerce Parcel Shipping Pseudocode",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Implement an order-shipping flowchart:\n1. Read weight `W` (kg) and express flag `E` (`1` = express, `0` = standard).\n2. Base fee: if `W <= 5`, base = 50; else base = 50 + (W - 5) * 15.\n3. Decision diamond: if `E == 1`, add express surcharge 40.\nPrint final fee in rupees.",
          inputFormat: "Two integers: weight W and express flag E.",
          outputFormat: "Fee=<total>",
          examples: [{ input: "8 1", output: "Fee=135", explanation: "50 + (8-5)*15 + 40 = 135." }],
          constraints: ["1 <= W <= 500", "E in {0, 1}"],
          starterCode: `#include <stdio.h>

int main() {
    int w, e;
    scanf("%d %d", &w, &e);
    // Translate shipping workflow into C
    
    return 0;
}
`,
          defaultInput: "8 1",
          testCases: [
            { id: "tc-u1-t2-q5-1", label: "Heavy Express", stdin: "8 1", expectedStdout: "Fee=135" },
            { id: "tc-u1-t2-q5-2", label: "Light Standard", stdin: "3 0", expectedStdout: "Fee=50" }
          ],
          hints: ["Start with `int fee = (w <= 5) ? 50 : 50 + (w - 5) * 15;` then `if (e == 1) fee += 40;`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int w, e;
    if (scanf("%d %d", &w, &e) == 2) {
        int fee = (w <= 5) ? 50 : (50 + (w - 5) * 15);
        if (e == 1) fee += 40;
        printf("Fee=%d\\n", fee);
    }
    return 0;
}
`,
          solutionExplanation:
            "Follow the flowchart step by step: pick the base shipping price from the weight range first, then add the express fee if express is 1."
        }
      ]
    },

    // =========================================================================
    // TOPIC 3: Keywords, Variables and Data Types (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t3",
      topicNumber: 3,
      title: "Keywords, Variables and Data Types",
      summary:
        "32 C keywords, identifier naming rules, memory footprints via sizeof(), signed vs unsigned ranges, and choosing between char, int, long long, float, and double.",
      questions: [
        {
          id: "esc-u1-t3-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t3",
          topicTitle: "Keywords, Variables and Data Types",
          title: "Measure Primitive Type Footprints (sizeof)",
          questionType: "conceptual",
          difficulty: "Beginner",
          problemDescription:
            "Different C data types allocate different numbers of bytes depending on architecture. Write a C program using `sizeof(...)` to print the byte sizes of `char`, `int`, `float`, and `double` on this GCC 64-bit sandbox.",
          inputFormat: "No input required.",
          outputFormat: "char:<bytes> int:<bytes> float:<bytes> double:<bytes>",
          examples: [{ input: "(none)", output: "char:1 int:4 float:4 double:8" }],
          constraints: ["Must use sizeof operator with %zu"],
          starterCode: `#include <stdio.h>

int main() {
    // Print byte sizes of char, int, float, double
    
    return 0;
}
`,
          defaultInput: "",
          testCases: [
            {
              id: "tc-u1-t3-q1-1",
              label: "Verify Type Sizes",
              stdin: "",
              expectedStdout: "char:1 int:4 float:4 double:8"
            }
          ],
          hints: ["`sizeof` returns `size_t`, so format it cleanly with `%zu` in `printf`."],
          sampleSolution: `// The sizeof operator tells you how many bytes a data type uses in memory. On 64-bit systems, char is 1 byte, int and float are 4 bytes, and double is 8 bytes.
#include <stdio.h>

int main() {
    printf("char:%zu int:%zu float:%zu double:%zu\\n",
           sizeof(char), sizeof(int), sizeof(float), sizeof(double));
    return 0;
}
`,
          solutionExplanation:
            "The sizeof operator tells you how many bytes a data type uses in memory. On 64-bit systems, char is 1 byte, int and float are 4 bytes, and double is 8 bytes."
        },
        {
          id: "esc-u1-t3-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t3",
          topicTitle: "Keywords, Variables and Data Types",
          title: "Fix Reserved Keyword & Identifier Errors",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter code fails compilation because it attempts to name a variable `float` (a reserved C keyword) and another starting with a digit `2ndValue` (invalid identifier). Rename both identifiers cleanly so the program prints the sum of the integer and double.",
          inputFormat: "Two values: int A and double B.",
          outputFormat: "Sum=<value rounded to 2 decimals>",
          examples: [{ input: "5 2.75", output: "Sum=7.75" }],
          constraints: ["Do not use reserved C keywords or leading digits in variable names"],
          starterCode: `#include <stdio.h>

int main() {
    int float = 0; // ERROR: keyword used as identifier!
    double 2ndValue = 0.0; // ERROR: identifier cannot start with a digit!
    scanf("%d %lf", &float, &2ndValue);
    printf("Sum=%.2f\\n", float + 2ndValue);
    return 0;
}
`,
          defaultInput: "5 2.75",
          testCases: [
            { id: "tc-u1-t3-q2-1", label: "Valid Identifiers", stdin: "5 2.75", expectedStdout: "Sum=7.75" },
            { id: "tc-u1-t3-q2-2", label: "Zero Sum", stdin: "0 0.5", expectedStdout: "Sum=0.50" }
          ],
          hints: [
            "Rename `float` to `firstVal` and `2ndValue` to `secondVal`.",
            "C identifiers may only begin with letters or underscores (`_`)"
          ],
          sampleSolution: `// C does not allow variable names that are reserved words (like float) or start with a digit (like 2num). Rename them cleanly, then add them and print with %.2f.
#include <stdio.h>

int main() {
    int firstVal = 0;
    double secondVal = 0.0;
    // Read input values
    if (scanf("%d %lf", &firstVal, &secondVal) == 2) {
        printf("Sum=%.2f\\n", firstVal + secondVal);
    }
    return 0;
}
`,
          solutionExplanation:
            "C does not allow variable names that are reserved words (like float) or start with a digit (like 2num). Rename them cleanly, then add them and print with %.2f.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    double firstNumber, secondNumber;\n    printf(\"Enter two numbers to add: \");\n    if (scanf(\"%lf %lf\", &firstNumber, &secondNumber) != 2) return 1;\n\n    double totalSum = firstNumber + secondNumber;\n    printf(\"Sum is: %.2f\\n\", totalSum);\n    return 0;\n}\n"
        },
        {
          id: "esc-u1-t3-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t3",
          topicTitle: "Keywords, Variables and Data Types",
          title: "Prevent 32-Bit Integer Overflow Using long long",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Multiplying two 32-bit `int` values such as `100000 * 100000` overflows standard `int` (max ~2.14e9). Read two integers A and B, compute their product safely in `long long`, and print it.",
          inputFormat: "Two integers A and B.",
          outputFormat: "Single 64-bit integer product.",
          examples: [{ input: "100000 100000", output: "10000000000" }],
          constraints: ["0 <= A, B <= 1000000000"],
          starterCode: `#include <stdio.h>

int main() {
    long long a, b;
    scanf("%lld %lld", &a, &b);
    // Print exact 64-bit product
    
    return 0;
}
`,
          defaultInput: "100000 100000",
          testCases: [
            { id: "tc-u1-t3-q3-1", label: "Overflow Prevention", stdin: "100000 100000", expectedStdout: "10000000000" },
            { id: "tc-u1-t3-q3-2", label: "Small Product", stdin: "12 11", expectedStdout: "132" }
          ],
          hints: ["Print `long long` using `%lld`."],
          sampleSolution: `#include <stdio.h>

int main() {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) == 2) {
        printf("%lld\\n", a * b);
    }
    return 0;
}
`,
          solutionExplanation:
            "A regular int overflows when numbers multiply past about 2 billion. Convert or store values as long long so large 64-bit products print correctly with %lld."
        },
        {
          id: "esc-u1-t3-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t3",
          topicTitle: "Keywords, Variables and Data Types",
          title: "Predict ASCII Character & Digit Behavior",
          questionType: "output-prediction",
          difficulty: "Intermediate",
          problemDescription:
            "In C, `char` stores an ASCII integer code. Given an uppercase letter `ch` (`'A'`-`'Z'`), convert it to lowercase without `<ctype.h>` using `'a' - 'A'` offset arithmetic, and print both the lowercase char and its numeric ASCII code.",
          inputFormat: "Single uppercase character C.",
          outputFormat: "Char:<lower> ASCII:<code>",
          examples: [{ input: "K", output: "Char:k ASCII:107" }],
          constraints: ["'A' <= C <= 'Z'"],
          starterCode: `#include <stdio.h>

int main() {
    char ch;
    scanf(" %c", &ch);
    // Compute lowercase char and print ASCII code
    
    return 0;
}
`,
          defaultInput: "K",
          testCases: [
            { id: "tc-u1-t3-q4-1", label: "Letter K", stdin: "K", expectedStdout: "Char:k ASCII:107" },
            { id: "tc-u1-t3-q4-2", label: "Letter A", stdin: "A", expectedStdout: "Char:a ASCII:97" }
          ],
          hints: ["`char lower = ch + ('a' - 'A');` shifts any uppercase letter cleanly by 32."],
          sampleSolution: `#include <stdio.h>

int main() {
    char ch;
    if (scanf(" %c", &ch) == 1) {
        char lower = ch + ('a' - 'A');
        printf("Char:%c ASCII:%d\\n", lower, (int)lower);
    }
    return 0;
}
`,
          solutionExplanation:
            "Characters are stored as numbers in ASCII code ('A' is 65 and 'a' is 97). Adding 32 to an uppercase letter turns it lowercase; subtracting 32 turns lowercase into uppercase."
        },
        {
          id: "esc-u1-t3-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t3",
          topicTitle: "Keywords, Variables and Data Types",
          title: "Precision Sensor Calibration (double vs float)",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "A physics sensor records base voltage `V` and tiny micro-drift `D` (`0.000001`). Store both in `double` (15-digit precision) rather than `float` (~7 digits), add them, and display 6 decimal places accurately.",
          inputFormat: "Two double values V and D.",
          outputFormat: "Calibrated=<V + D formatted with %.6f>",
          examples: [{ input: "1000000.0 0.000025", output: "Calibrated=1000000.000025" }],
          constraints: ["Must use double and %lf in scanf"],
          starterCode: `#include <stdio.h>

int main() {
    double v, d;
    scanf("%lf %lf", &v, &d);
    // Print Calibrated=<sum> with 6 decimals
    
    return 0;
}
`,
          defaultInput: "1000000.0 0.000025",
          testCases: [
            { id: "tc-u1-t3-q5-1", label: "Tiny Drift on 1e6", stdin: "1000000.0 0.000025", expectedStdout: "Calibrated=1000000.000025" },
            { id: "tc-u1-t3-q5-2", label: "Zero Drift", stdin: "5.5 0.0", expectedStdout: "Calibrated=5.500000" }
          ],
          hints: ["Use `double` variables and `%.6f` inside `printf`."],
          sampleSolution: `#include <stdio.h>

int main() {
    double v, d;
    if (scanf("%lf %lf", &v, &d) == 2) {
        printf("Calibrated=%.6f\\n", v + d);
    }
    return 0;
}
`,
          solutionExplanation:
            "double stores roughly twice as many accurate decimal digits as float. When adding a tiny decimal to a million, double keeps the small change intact."
        }
      ]
    },

    // =========================================================================
    // TOPIC 4: Type Conversions (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t4",
      topicNumber: 4,
      title: "Type Conversions",
      summary:
        "Implicit type promotions (integer promotion, usual arithmetic conversions) vs explicit type casting `(double)a / b`, truncation pitfalls, and safe numeric conversions.",
      questions: [
        {
          id: "esc-u1-t4-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t4",
          topicTitle: "Type Conversions",
          title: "Explicit Casting in Integer Division",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Given two integers `numerator` and `denominator` (denominator != 0), compute BOTH the truncated integer quotient AND the exact decimal quotient using explicit `(double)` casting.",
          inputFormat: "Two integers num and den.",
          outputFormat: "IntDiv=<int_quotient> FloatDiv=<double_quotient to 2 decimals>",
          examples: [{ input: "7 2", output: "IntDiv=3 FloatDiv=3.50" }],
          constraints: ["1 <= den <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int num, den;
    scanf("%d %d", &num, &den);
    // Compute integer quotient and explicit (double) cast quotient
    
    return 0;
}
`,
          defaultInput: "7 2",
          testCases: [
            { id: "tc-u1-t4-q1-1", label: "7 / 2", stdin: "7 2", expectedStdout: "IntDiv=3 FloatDiv=3.50" },
            { id: "tc-u1-t4-q1-2", label: "10 / 3", stdin: "10 3", expectedStdout: "IntDiv=3 FloatDiv=3.33" }
          ],
          hints: ["Writing `(double)(num / den)` casts AFTER truncation; write `(double)num / den` instead!"],
          sampleSolution: `// Dividing two integers drops the decimal part (7 / 2 gives 3). Writing (double)num tells C to treat num as a decimal so division keeps the fraction (3.50).
#include <stdio.h>

int main() {
    int num, den;
    // Read input values
    if (scanf("%d %d", &num, &den) == 2 && den != 0) {
        printf("IntDiv=%d FloatDiv=%.2f\\n", num / den, (double)num / den);
    }
    return 0;
}
`,
          solutionExplanation:
            "Dividing two integers drops the decimal part (7 / 2 gives 3). Writing (double)num tells C to treat num as a decimal so division keeps the fraction (3.50)."
        },
        {
          id: "esc-u1-t4-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t4",
          topicTitle: "Type Conversions",
          title: "Predict Implicit Float-to-Int Truncation",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "When a floating-point value is assigned to an `int` variable, C truncates toward zero (it does NOT round). Read a positive float `val`, store `(int)val` into `truncated`, and print both `truncated` and the lost fractional remainder `(val - truncated)` to 2 decimals.",
          inputFormat: "Single positive double val.",
          outputFormat: "Trunc=<int> Lost=<2 decimals>",
          examples: [{ input: "9.89", output: "Trunc=9 Lost=0.89" }],
          constraints: ["0.0 <= val <= 10000.0"],
          starterCode: `#include <stdio.h>

int main() {
    double val;
    scanf("%lf", &val);
    // Capture truncated int part and lost fractional part
    
    return 0;
}
`,
          defaultInput: "9.89",
          testCases: [
            { id: "tc-u1-t4-q2-1", label: "9.89", stdin: "9.89", expectedStdout: "Trunc=9 Lost=0.89" },
            { id: "tc-u1-t4-q2-2", label: "4.00", stdin: "4.0", expectedStdout: "Trunc=4 Lost=0.00" }
          ],
          hints: ["`int t = (int)val;` discards `.89` cleanly toward zero."],
          sampleSolution: `// Saving a decimal double into an int chops off everything after the dot without rounding. Subtracting the int part from the original decimal shows the lost fraction.
#include <stdio.h>

int main() {
    double val;
    // Read input values
    if (scanf("%lf", &val) == 1) {
        int t = (int)val;
        printf("Trunc=%d Lost=%.2f\\n", t, val - t);
    }
    return 0;
}
`,
          solutionExplanation:
            "Saving a decimal double into an int chops off everything after the dot without rounding. Subtracting the int part from the original decimal shows the lost fraction."
        },
        {
          id: "esc-u1-t4-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t4",
          topicTitle: "Type Conversions",
          title: "Fix Cast Precedence Bug in Percentage Calc",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "The starter program calculates a student's percentage (`score * 100 / maxMarks`), but casts AFTER integer division: `(double)(score / maxMarks) * 100`, resulting in `0.00%` whenever `score < maxMarks`. Fix the cast order.",
          inputFormat: "Two integers: score and maxMarks.",
          outputFormat: "Percentage=<2 decimals>%",
          examples: [{ input: "45 60", output: "Percentage=75.00%" }],
          constraints: ["0 <= score <= maxMarks", "1 <= maxMarks <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int score, maxMarks;
    scanf("%d %d", &score, &maxMarks);
    // BUG: score / maxMarks truncates to 0 before double cast!
    double pct = (double)(score / maxMarks) * 100;
    printf("Percentage=%.2f%%\\n", pct);
    return 0;
}
`,
          defaultInput: "45 60",
          testCases: [
            { id: "tc-u1-t4-q3-1", label: "45 / 60", stdin: "45 60", expectedStdout: "Percentage=75.00%" },
            { id: "tc-u1-t4-q3-2", label: "33 / 40", stdin: "33 40", expectedStdout: "Percentage=82.50%" }
          ],
          hints: ["Cast `score` first: `((double)score / maxMarks) * 100`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int score, maxMarks;
    if (scanf("%d %d", &score, &maxMarks) == 2 && maxMarks > 0) {
        double pct = ((double)score / maxMarks) * 100.0;
        printf("Percentage=%.2f%%\\n", pct);
    }
    return 0;
}
`,
          solutionExplanation:
            "Cast one of the integers to double BEFORE dividing, otherwise integer division happens first and turns 33 / 40 into 0."
        },
        {
          id: "esc-u1-t4-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t4",
          topicTitle: "Type Conversions",
          title: "Numeric Char Digit to Integer Sum",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Convert a 3-digit numeric string (like `\"582\"`) into actual integers using char-to-int offset conversion (`ch - '0'`) and compute the product of its 3 digits.",
          inputFormat: "3-character digit string S.",
          outputFormat: "Single integer product.",
          examples: [{ input: "582", output: "80", explanation: "5 * 8 * 2 = 80." }],
          constraints: ["Exactly 3 digit characters '0'-'9'"],
          starterCode: `#include <stdio.h>

int main() {
    char s[10];
    scanf("%9s", s);
    // Convert s[0], s[1], s[2] to digits using - '0' and multiply
    
    return 0;
}
`,
          defaultInput: "582",
          testCases: [
            { id: "tc-u1-t4-q4-1", label: "582", stdin: "582", expectedStdout: "80" },
            { id: "tc-u1-t4-q4-2", label: "Contains Zero", stdin: "907", expectedStdout: "0" }
          ],
          hints: ["Notice `(int)'5'` is ASCII 53, whereas `'5' - '0'` yields integer `5`."],
          sampleSolution: `#include <stdio.h>

int main() {
    char s[10];
    if (scanf("%9s", s) == 1) {
        int d0 = s[0] - '0';
        int d1 = s[1] - '0';
        int d2 = s[2] - '0';
        printf("%d\\n", d0 * d1 * d2);
    }
    return 0;
}
`,
          solutionExplanation:
            "Digit characters '0' through '9' sit side by side in ASCII. Subtracting '0' from a digit char gives its real number value (0 to 9)."
        },
        {
          id: "esc-u1-t4-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t4",
          topicTitle: "Type Conversions",
          title: "Fahrenheit to Celsius Temperature Converter",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "A weather logger receives Fahrenheit readings as integers and converts them to Celsius via `C = (F - 32) * 5 / 9`. Avoid the famous C bug `5 / 9 == 0` using proper floating-point promotion and output to 2 decimals.",
          inputFormat: "Integer temperature F.",
          outputFormat: "Celsius=<value to 2 decimals>",
          examples: [{ input: "98", output: "Celsius=36.67" }],
          constraints: ["-100 <= F <= 500"],
          starterCode: `#include <stdio.h>

int main() {
    int f;
    scanf("%d", &f);
    // Avoid 5/9 integer zero truncation!
    
    return 0;
}
`,
          defaultInput: "98",
          testCases: [
            { id: "tc-u1-t4-q5-1", label: "98 F", stdin: "98", expectedStdout: "Celsius=36.67" },
            { id: "tc-u1-t4-q5-2", label: "Freezing 32 F", stdin: "32", expectedStdout: "Celsius=0.00" }
          ],
          hints: ["Write `(f - 32) * 5.0 / 9.0`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int f;
    if (scanf("%d", &f) == 1) {
        double c = (f - 32) * 5.0 / 9.0;
        printf("Celsius=%.2f\\n", c);
    }
    return 0;
}
`,
          solutionExplanation:
            "Always write 5.0 / 9.0 instead of 5 / 9, because integer division 5 / 9 equals 0 and would turn every Celsius answer into 0."
        }
      ]
    },

    // =========================================================================
    // TOPIC 5: Header Files and Basic Input/Output Functions (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t5",
      topicNumber: 5,
      title: "Header Files and Basic Input/Output Functions",
      summary:
        "Standard headers (<stdio.h>, <math.h>, <limits.h>), formatted I/O specifiers (%d, %f, %lf, %c, %s), width/precision specifiers, and safe getchar/scanf whitespace handling.",
      questions: [
        {
          id: "esc-u1-t5-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t5",
          topicTitle: "Header Files and Basic Input/Output Functions",
          title: "Include Proper Header for Math Functions",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter code calls `sqrt()` without including `<math.h>` (or checking `-lm` / declaration warnings). Include the right header file so it computes the integer square root cleanly.",
          inputFormat: "Perfect square integer N.",
          outputFormat: "Sqrt=<integer value>",
          examples: [{ input: "144", output: "Sqrt=12" }],
          constraints: ["1 <= N <= 1000000"],
          starterCode: `#include <stdio.h>
// Include the missing standard math header here

int main() {
    double n;
    scanf("%lf", &n);
    printf("Sqrt=%.0f\\n", sqrt(n));
    return 0;
}
`,
          defaultInput: "144",
          testCases: [
            { id: "tc-u1-t5-q1-1", label: "144", stdin: "144", expectedStdout: "Sqrt=12" },
            { id: "tc-u1-t5-q1-2", label: "81", stdin: "81", expectedStdout: "Sqrt=9" }
          ],
          hints: ["Add `#include <math.h>` at the top of the file."],
          sampleSolution: `// Include <math.h> before using math functions like sqrt(). Then read the number, compute its square root, and print the result in exact output format.
#include <stdio.h>
#include <math.h>

int main() {
    double n;
    // Read input values
    if (scanf("%lf", &n) == 1) {
        printf("Sqrt=%.0f\\n", sqrt(n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Include <math.h> before using math functions like sqrt(). Then read the number, compute its square root, and print the result in exact output format."
        },
        {
          id: "esc-u1-t5-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t5",
          topicTitle: "Header Files and Basic Input/Output Functions",
          title: "Fix scanf Whitespace & Format Specifier Bug",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "When reading an integer ID followed by a single char section (`101 A`), `scanf(\"%d%c\", &id, &sec)` accidentally captures the separating SPACE `' '` into `sec`! Fix the format specifier so `sec` captures the actual letter.",
          inputFormat: "Integer ID followed by space and section letter.",
          outputFormat: "ID=<id> Sec=<sec>",
          examples: [{ input: "101 B", output: "ID=101 Sec=B" }],
          constraints: ["sec is A-Z"],
          starterCode: `#include <stdio.h>

int main() {
    int id;
    char sec;
    // BUG: %c reads the space character!
    scanf("%d%c", &id, &sec);
    printf("ID=%d Sec=%c\\n", id, sec);
    return 0;
}
`,
          defaultInput: "101 B",
          testCases: [
            { id: "tc-u1-t5-q2-1", label: "Space Separated", stdin: "101 B", expectedStdout: "ID=101 Sec=B" },
            { id: "tc-u1-t5-q2-2", label: "Newline Separated", stdin: "205\nA", expectedStdout: "ID=205 Sec=A" }
          ],
          hints: ["Place a literal space before `%c` in `scanf(\"%d %c\", &id, &sec);` to skip whitespace."],
          sampleSolution: `// Unlike %d, %c reads spaces and newlines if you do not skip them. Putting a space before %c inside scanf("%d %c") reads the letter cleanly.
#include <stdio.h>

int main() {
    int id;
    char sec;
    // Read input values
    if (scanf("%d %c", &id, &sec) == 2) {
        printf("ID=%d Sec=%c\\n", id, sec);
    }
    return 0;
}
`,
          solutionExplanation:
            "Unlike %d, %c reads spaces and newlines if you do not skip them. Putting a space before %c inside scanf(\"%d %c\") reads the letter cleanly.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int rollNumber;\n    char section;\n    printf(\"Enter student Roll Number and Section (e.g. 101 A): \");\n    if (scanf(\"%d %c\", &rollNumber, &section) != 2) return 1;\n\n    printf(\"Student Roll Number is: %d\\n\", rollNumber);\n    printf(\"Student Section is: %c\\n\", section);\n    return 0;\n}\n"
        },
        {
          id: "esc-u1-t5-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t5",
          topicTitle: "Header Files and Basic Input/Output Functions",
          title: "Zero-Padded & Aligned Formatted Output",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Read a roll serial integer (e.g. `42`) and amount (`150.5`). Format output cleanly using `printf` width flags so roll prints zero-padded to 4 digits (`0042`) and amount prints with exactly 2 decimal places (`150.50`).",
          inputFormat: "Integer R and float Amt.",
          outputFormat: "Roll:<4-digit-zero-padded> Fee:<2-decimal>",
          examples: [{ input: "42 150.5", output: "Roll:0042 Fee:150.50" }],
          constraints: ["1 <= R <= 9999"],
          starterCode: `#include <stdio.h>

int main() {
    int r;
    double amt;
    scanf("%d %lf", &r, &amt);
    // Use %04d and %.2f format specifiers
    
    return 0;
}
`,
          defaultInput: "42 150.5",
          testCases: [
            { id: "tc-u1-t5-q3-1", label: "2-digit Roll", stdin: "42 150.5", expectedStdout: "Roll:0042 Fee:150.50" },
            { id: "tc-u1-t5-q3-2", label: "4-digit Roll", stdin: "1205 99", expectedStdout: "Roll:1205 Fee:99.00" }
          ],
          hints: ["Use `%04d` to pad integers with leading zeros up to 4 digits."],
          sampleSolution: `#include <stdio.h>

int main() {
    int r;
    double amt;
    if (scanf("%d %lf", &r, &amt) == 2) {
        printf("Roll:%04d Fee:%.2f\\n", r, amt);
    }
    return 0;
}
`,
          solutionExplanation:
            "Inside printf, %04d prints an integer padded with leading zeros up to 4 digits, and %.2f prints 2 digits after the decimal point."
        },
        {
          id: "esc-u1-t5-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t5",
          topicTitle: "Header Files and Basic Input/Output Functions",
          title: "Use scanf Return Value to Count Valid Inputs",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "`scanf` returns the count of successfully parsed items (or `EOF` when input ends). Write a loop reading unknown numbers of integers until EOF (`while (scanf(\"%d\", &x) == 1)`) and print their count and total sum.",
          inputFormat: "Arbitrary stream of integers separated by whitespace until EOF.",
          outputFormat: "Count=<n> Total=<sum>",
          examples: [{ input: "10 20 30", output: "Count=3 Total=60" }],
          constraints: ["0 to 1000 integers in stdin"],
          starterCode: `#include <stdio.h>

int main() {
    int x, count = 0;
    long long sum = 0;
    // Loop until scanf returns != 1 (EOF)
    
    printf("Count=%d Total=%lld\\n", count, sum);
    return 0;
}
`,
          defaultInput: "10 20 30",
          testCases: [
            { id: "tc-u1-t5-q4-1", label: "3 Integers", stdin: "10 20 30", expectedStdout: "Count=3 Total=60" },
            { id: "tc-u1-t5-q4-2", label: "Empty Stream", stdin: "", expectedStdout: "Count=0 Total=0" }
          ],
          hints: ["Use `while (scanf(\"%d\", &x) == 1) { count++; sum += x; }`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int x, count = 0;
    long long sum = 0;
    while (scanf("%d", &x) == 1) {
        count++;
        sum += x;
    }
    printf("Count=%d Total=%lld\\n", count, sum);
    return 0;
}
`,
          solutionExplanation:
            "scanf returns how many items it successfully read. Looping while (scanf(\"%d\", &val) == 1) keeps reading numbers cleanly until no more input remains."
        },
        {
          id: "esc-u1-t5-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t5",
          topicTitle: "Header Files and Basic Input/Output Functions",
          title: "Multi-Token Receipt & Escape Character Generator",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Read a single-word item name, quantity, and unit price. Print a single-line CSV-quoted summary wrapped cleanly inside double quotes using escape sequences (`\\\"`) and a formatted total price (`qty * unitPrice`).",
          inputFormat: "item_name qty unit_price",
          outputFormat: "\"<item>\" x <qty> = <total to 2 decimals>",
          examples: [{ input: "Notebook 3 45.50", output: "\"Notebook\" x 3 = 136.50" }],
          constraints: ["item_name has no spaces", "1 <= qty <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    char item[50];
    int qty;
    double price;
    scanf("%49s %d %lf", item, &qty, &price);
    // Print formatted receipt line with literal quotes \\"
    
    return 0;
}
`,
          defaultInput: "Notebook 3 45.50",
          testCases: [
            { id: "tc-u1-t5-q5-1", label: "Notebook Receipt", stdin: "Notebook 3 45.50", expectedStdout: "\"Notebook\" x 3 = 136.50" },
            { id: "tc-u1-t5-q5-2", label: "Pen Receipt", stdin: "Pen 10 12", expectedStdout: "\"Pen\" x 10 = 120.00" }
          ],
          hints: ["Escape double quotes inside C strings as `\\\"`."],
          sampleSolution: `#include <stdio.h>

int main() {
    char item[50];
    int qty;
    double price;
    if (scanf("%49s %d %lf", item, &qty, &price) == 3) {
        printf("\\"%s\\" x %d = %.2f\\n", item, qty, qty * price);
    }
    return 0;
}
`,
          solutionExplanation:
            "To print double quotes inside a string, write \\\". Combine %s, %d, and %.2f inside printf to format the receipt cleanly."
        }
      ]
    },

    // =========================================================================
    // TOPIC 6: Compilation Process, Syntax Errors and Logical Errors (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t6",
      topicNumber: 6,
      title: "Compilation Process, Syntax Errors and Logical Errors",
      summary:
        "Four C build phases (Preprocessing, Compilation, Assembly, Linking) plus distinguishing Compile-Time Syntax Errors from silent Run-Time Logical Errors.",
      questions: [
        {
          id: "esc-u1-t6-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t6",
          topicTitle: "Compilation Process, Syntax Errors and Logical Errors",
          title: "Repair Compilation Syntax Errors",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "Try clicking Run Code right now—GCC will reject the program with Compilation Errors due to a missing semicolon and mismatched parenthesis. Fix the syntax errors so the square of input integer N prints cleanly.",
          inputFormat: "Single integer N.",
          outputFormat: "Square=<n*n>",
          examples: [{ input: "9", output: "Square=81" }],
          constraints: ["-1000 <= N <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int n
    scanf("%d", &n);
    printf("Square=%d\\n", n * n;
    return 0;
}
`,
          defaultInput: "9",
          testCases: [
            { id: "tc-u1-t6-q1-1", label: "9 squared", stdin: "9", expectedStdout: "Square=81" },
            { id: "tc-u1-t6-q1-2", label: "-4 squared", stdin: "-4", expectedStdout: "Square=16" }
          ],
          hints: [
            "Line 4 is missing `;` after `int n`.",
            "Line 6 is missing `)` before the semicolon in `printf(...)`."
          ],
          sampleSolution: `// Syntax errors are grammar mistakes like a missing semicolon ; or wrong quotes. Fix the syntax so the program compiles, then print Square=<n*n>.
#include <stdio.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        printf("Square=%d\\n", n * n);
    }
    return 0;
}
`,
          solutionExplanation:
            "Syntax errors are grammar mistakes like a missing semicolon ; or wrong quotes. Fix the syntax so the program compiles, then print Square=<n*n>."
        },
        {
          id: "esc-u1-t6-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t6",
          topicTitle: "Compilation Process, Syntax Errors and Logical Errors",
          title: "Fix Assignment vs Equality Logical Bug (= vs ==)",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter program compiles with ZERO syntax errors, yet outputs `EXACT_100` for EVERY non-zero input! Why? It wrote `if (n = 100)` (assignment!) instead of `if (n == 100)` (comparison). Fix this classic logical error.",
          inputFormat: "Single integer N.",
          outputFormat: "EXACT_100 if N equals 100, else OTHER.",
          examples: [
            { input: "100", output: "EXACT_100" },
            { input: "45", output: "OTHER" }
          ],
          constraints: ["0 <= N <= 500"],
          starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n = 100) { // LOGICAL BUG: assigns 100 (truthy) instead of comparing!
        printf("EXACT_100\\n");
    } else {
        printf("OTHER\\n");
    }
    return 0;
}
`,
          defaultInput: "45",
          testCases: [
            { id: "tc-u1-t6-q2-1", label: "Matches 100", stdin: "100", expectedStdout: "EXACT_100" },
            { id: "tc-u1-t6-q2-2", label: "Not 100", stdin: "45", expectedStdout: "OTHER" }
          ],
          hints: ["Replace `n = 100` with `n == 100`."],
          sampleSolution: `// Using a single = changes a variable instead of comparing it. Always write == when checking if two values are equal inside an if statement.
#include <stdio.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        if (n == 100) printf("EXACT_100\\n");
        else printf("OTHER\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Using a single = changes a variable instead of comparing it. Always write == when checking if two values are equal inside an if statement."
        },
        {
          id: "esc-u1-t6-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t6",
          topicTitle: "Compilation Process, Syntax Errors and Logical Errors",
          title: "Resolve Stranded Semicolon Logical Loop Bug",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Notice the subtle bug in `for (i = 1; i <= n; i++);` — the trailing semicolon turns the loop body into an empty statement! Fix it so the loop accumulates `sum = 1 + 2 + ... + n` properly.",
          inputFormat: "Single integer N.",
          outputFormat: "Sum=<value>",
          examples: [{ input: "5", output: "Sum=15" }],
          constraints: ["1 <= N <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int n, i, sum = 0;
    scanf("%d", &n);
    for (i = 1; i <= n; i++); { // BUG: empty loop ends at semicolon!
        sum += i;
    }
    printf("Sum=%d\\n", sum);
    return 0;
}
`,
          defaultInput: "5",
          testCases: [
            { id: "tc-u1-t6-q3-1", label: "Sum to 5", stdin: "5", expectedStdout: "Sum=15" },
            { id: "tc-u1-t6-q3-2", label: "Sum to 1", stdin: "1", expectedStdout: "Sum=1" }
          ],
          hints: ["Delete the `;` immediately after `for (i = 1; i <= n; i++)`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int n, i, sum = 0;
    if (scanf("%d", &n) == 1) {
        for (i = 1; i <= n; i++) {
            sum += i;
        }
        printf("Sum=%d\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "A semicolon right after for(...) creates an empty loop body, so the loop finishes doing nothing and the sum block runs only once afterward. Remove that stray semicolon."
        },
        {
          id: "esc-u1-t6-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t6",
          topicTitle: "Compilation Process, Syntax Errors and Logical Errors",
          title: "Classify 4 Build Stages (Preprocessor -> Linker)",
          questionType: "conceptual",
          difficulty: "Intermediate",
          problemDescription:
            "GCC compiles a `.c` program in 4 distinct stages (`1`: strips comments & expands `#include`/`#define`, `2`: translates C to assembly `.s`, `3`: converts assembly to machine object `.o`, `4`: merges libraries like `printf` into executable). Read stage number `S` (1..4) and print exact stage name: `Preprocessing`, `Compilation`, `Assembly`, or `Linking`.",
          inputFormat: "Stage number S (1 to 4).",
          outputFormat: "Stage name string.",
          examples: [{ input: "1", output: "Preprocessing" }],
          constraints: ["1 <= S <= 4"],
          starterCode: `#include <stdio.h>

int main() {
    int s;
    scanf("%d", &s);
    // Output exact build stage name
    
    return 0;
}
`,
          defaultInput: "1",
          testCases: [
            { id: "tc-u1-t6-q4-1", label: "Stage 1", stdin: "1", expectedStdout: "Preprocessing" },
            { id: "tc-u1-t6-q4-2", label: "Stage 3", stdin: "3", expectedStdout: "Assembly" },
            { id: "tc-u1-t6-q4-3", label: "Stage 4", stdin: "4", expectedStdout: "Linking" }
          ],
          hints: ["1->Preprocessing, 2->Compilation, 3->Assembly, 4->Linking."],
          sampleSolution: `#include <stdio.h>

int main() {
    int s;
    if (scanf("%d", &s) == 1) {
        if (s == 1) printf("Preprocessing\\n");
        else if (s == 2) printf("Compilation\\n");
        else if (s == 3) printf("Assembly\\n");
        else if (s == 4) printf("Linking\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "C builds a program in 4 stages: 1 Preprocessing, 2 Compilation, 3 Assembly, and 4 Linking. Match the input number 1..4 to print the exact stage name."
        },
        {
          id: "esc-u1-t6-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t6",
          topicTitle: "Compilation Process, Syntax Errors and Logical Errors",
          title: "Fix Division-By-Zero Guard Logic",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Runtime errors happen when valid compiled C code hits illegal operations like dividing by `0`. Write a safe billing per-person splitter reading `totalAmount` and `numPeople`: if `numPeople <= 0`, print `ERR_INVALID_COUNT`, else print exact share per person to 2 decimals.",
          inputFormat: "Two integers totalAmount and numPeople.",
          outputFormat: "Share=<value to 2 decimals> or ERR_INVALID_COUNT",
          examples: [
            { input: "500 4", output: "Share=125.00" },
            { input: "500 0", output: "ERR_INVALID_COUNT" }
          ],
          constraints: ["Guard against division by zero before evaluating quotient"],
          starterCode: `#include <stdio.h>

int main() {
    int total, people;
    scanf("%d %d", &total, &people);
    // Validate people > 0 before dividing!
    
    return 0;
}
`,
          defaultInput: "500 4",
          testCases: [
            { id: "tc-u1-t6-q5-1", label: "Valid Split", stdin: "500 4", expectedStdout: "Share=125.00" },
            { id: "tc-u1-t6-q5-2", label: "Zero Guard", stdin: "500 0", expectedStdout: "ERR_INVALID_COUNT" }
          ],
          hints: ["Check `if (people <= 0)` BEFORE computing `(double)total / people`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int total, people;
    if (scanf("%d %d", &total, &people) == 2) {
        if (people <= 0) {
            printf("ERR_INVALID_COUNT\\n");
        } else {
            printf("Share=%.2f\\n", (double)total / people);
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Dividing by zero crashes a program. Check if count <= 0 first: print ERR_INVALID_COUNT when unsafe, otherwise divide safely."
        }
      ]
    },

    // =========================================================================
    // TOPIC 7: Object Code and Executable Code (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t7",
      topicNumber: 7,
      title: "Object Code and Executable Code",
      summary:
        "Contrast intermediate relocatable Object Files (.o/.obj) created per source file against final Linked Executables (a.out/.exe) resolved across modules.",
      questions: [
        {
          id: "esc-u1-t7-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t7",
          topicTitle: "Object Code and Executable Code",
          title: "Identify Intermediate File Artifacts by Stage Flag",
          questionType: "conceptual",
          difficulty: "Beginner",
          problemDescription:
            "In GCC (`gcc -E`, `gcc -S`, `gcc -c`, or default `gcc main.c`), each step creates a specific file extension: `1` -> `.i` (preprocessed), `2` -> `.s` (assembly), `3` -> `.o` (object code), `4` -> `a.out` (executable code). Read N (1..4) and output the file extension/name.",
          inputFormat: "Integer N (1 to 4).",
          outputFormat: "Print .i, .s, .o, or a.out.",
          examples: [{ input: "3", output: ".o" }],
          constraints: ["1 <= N <= 4"],
          starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // Output matching file artifact extension
    
    return 0;
}
`,
          defaultInput: "3",
          testCases: [
            { id: "tc-u1-t7-q1-1", label: "Object Code", stdin: "3", expectedStdout: ".o" },
            { id: "tc-u1-t7-q1-2", label: "Executable", stdin: "4", expectedStdout: "a.out" }
          ],
          hints: ["`gcc -c main.c` produces `main.o` (relocatable object code, not directly runnable)."],
          sampleSolution: `// Each GCC compile flag stops at a step: -E gives .i, -S gives assembly .s, -c gives object code .o, and linking creates executable a.out.
#include <stdio.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        if (n == 1) printf(".i\\n");
        else if (n == 2) printf(".s\\n");
        else if (n == 3) printf(".o\\n");
        else if (n == 4) printf("a.out\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Each GCC compile flag stops at a step: -E gives .i, -S gives assembly .s, -c gives object code .o, and linking creates executable a.out."
        },
        {
          id: "esc-u1-t7-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t7",
          topicTitle: "Object Code and Executable Code",
          title: "Fix Linker Missing Definition Error",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter code declares prototype `int computeCube(int x);` (compiler accepts it cleanly!), so compilation to object code would succeed—yet linking fails with `undefined reference to computeCube` because its function body was never defined! Implement `computeCube` cleanly.",
          inputFormat: "Integer X.",
          outputFormat: "Cube=<x^3>",
          examples: [{ input: "4", output: "Cube=64" }],
          constraints: ["-1000 <= X <= 1000"],
          starterCode: `#include <stdio.h>

int computeCube(int x); // Prototype declared, body missing -> Linker error!

int main() {
    int x;
    scanf("%d", &x);
    printf("Cube=%d\\n", computeCube(x));
    return 0;
}
// Define computeCube below!
`,
          defaultInput: "4",
          testCases: [
            { id: "tc-u1-t7-q2-1", label: "Cube of 4", stdin: "4", expectedStdout: "Cube=64" },
            { id: "tc-u1-t7-q2-2", label: "Negative Cube", stdin: "-3", expectedStdout: "Cube=-27" }
          ],
          hints: ["Add `int computeCube(int x) { return x * x * x; }` after `main()`."],
          sampleSolution: `// A function declaration promises the function exists, while the linker needs its full body code. Add the missing function body so the linker can finish building.
#include <stdio.h>

int computeCube(int x);

int main() {
    int x;
    // Read input values
    if (scanf("%d", &x) == 1) {
        printf("Cube=%d\\n", computeCube(x));
    }
    return 0;
}

int computeCube(int x) {
    return x * x * x;
}
`,
          solutionExplanation:
            "A function declaration promises the function exists, while the linker needs its full body code. Add the missing function body so the linker can finish building."
        },
        {
          id: "esc-u1-t7-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t7",
          topicTitle: "Object Code and Executable Code",
          title: "Fix Duplicate Symbol Linker Conflict",
          questionType: "output-prediction",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Two modules compiled into separate `.o` files collide at link time if both define the exact same global symbol name. Here `int rate = 10;` is defined twice in global scope. Fix the starter code so `rate` is uniquely defined once and `rate * hours` outputs accurately.",
          inputFormat: "Integer hours.",
          outputFormat: "Pay=<hours * 10>",
          examples: [{ input: "8", output: "Pay=80" }],
          constraints: ["0 <= hours <= 1000"],
          starterCode: `#include <stdio.h>

int rate = 10;
int rate = 10; // LINKER/REDEFINITION ERROR: duplicate global definition!

int main() {
    int hours;
    scanf("%d", &hours);
    printf("Pay=%d\\n", rate * hours);
    return 0;
}
`,
          defaultInput: "8",
          testCases: [
            { id: "tc-u1-t7-q3-1", label: "8 Hours", stdin: "8", expectedStdout: "Pay=80" },
            { id: "tc-u1-t7-q3-2", label: "0 Hours", stdin: "0", expectedStdout: "Pay=0" }
          ],
          hints: ["Remove the duplicate `int rate = 10;` definition."],
          sampleSolution: `#include <stdio.h>

int rate = 10;

int main() {
    int hours;
    if (scanf("%d", &hours) == 1) {
        printf("Pay=%d\\n", rate * hours);
    }
    return 0;
}
`,
          solutionExplanation:
            "Two files cannot both define the same global variable with a value, or the linker gets confused. Keep only one definition and mark declarations extern."
        },
        {
          id: "esc-u1-t7-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t7",
          topicTitle: "Object Code and Executable Code",
          title: "Simulate Multi-Module Build Dependency Tracker",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "In multi-file C builds (`main.o`, `utils.o`, `io.o`), modifying 1 file means only that `.c` file recompiles to `.o`, while unchanged `.o` files are reused by the linker! Given total modules `T` and modified files `M` (`0 <= M <= T`), print how many `.o` files must recompile vs reuse (`Recompile=<M> Reuse=<T-M>`).",
          inputFormat: "Two integers T and M.",
          outputFormat: "Recompile=<M> Reuse=<T-M>",
          examples: [{ input: "12 2", output: "Recompile=2 Reuse=10" }],
          constraints: ["0 <= M <= T <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int t, m;
    scanf("%d %d", &t, &m);
    // Print incremental build counts
    
    return 0;
}
`,
          defaultInput: "12 2",
          testCases: [
            { id: "tc-u1-t7-q4-1", label: "Incremental Change", stdin: "12 2", expectedStdout: "Recompile=2 Reuse=10" },
            { id: "tc-u1-t7-q4-2", label: "Zero Changes", stdin: "5 0", expectedStdout: "Recompile=0 Reuse=5" }
          ],
          hints: ["Compute `t - m` for unchanged reusable object modules."],
          sampleSolution: `#include <stdio.h>

int main() {
    int t, m;
    if (scanf("%d %d", &t, &m) == 2) {
        printf("Recompile=%d Reuse=%d\\n", m, t - m);
    }
    return 0;
}
`,
          solutionExplanation:
            "Only modified .c files need to be recompiled into .o object files; unchanged files are simply reused and linked together."
        },
        {
          id: "esc-u1-t7-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t7",
          topicTitle: "Object Code and Executable Code",
          title: "Cross-File Program Entry Point Verification",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Every standalone hosted C executable requires an entry function `main()` returning exit status `0` for OS success. Simulate reading `hasMain` (0/1) and `unresolvedSymbols` count `U`: output `EXECUTABLE_READY` only when `hasMain == 1 && U == 0`, else output `LINK_FAILED`.",
          inputFormat: "Two integers hasMain and unresolvedSymbols.",
          outputFormat: "EXECUTABLE_READY or LINK_FAILED",
          examples: [
            { input: "1 0", output: "EXECUTABLE_READY" },
            { input: "1 2", output: "LINK_FAILED" }
          ],
          constraints: ["hasMain in {0, 1}", "U >= 0"],
          starterCode: `#include <stdio.h>

int main() {
    int hasMain, u;
    scanf("%d %d", &hasMain, &u);
    // Validate executable readiness
    
    return 0;
}
`,
          defaultInput: "1 0",
          testCases: [
            { id: "tc-u1-t7-q5-1", label: "Clean Link", stdin: "1 0", expectedStdout: "EXECUTABLE_READY" },
            { id: "tc-u1-t7-q5-2", label: "Missing main", stdin: "0 0", expectedStdout: "LINK_FAILED" },
            { id: "tc-u1-t7-q5-3", label: "Unresolved Symbol", stdin: "1 3", expectedStdout: "LINK_FAILED" }
          ],
          hints: ["Only `hasMain == 1 && u == 0` yields a runnable binary."],
          sampleSolution: `#include <stdio.h>

int main() {
    int hasMain, u;
    if (scanf("%d %d", &hasMain, &u) == 2) {
        if (hasMain == 1 && u == 0) printf("EXECUTABLE_READY\\n");
        else printf("LINK_FAILED\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "The linker creates a runnable program only if main() exists and there are zero missing function names."
        }
      ]
    },

    // =========================================================================
    // TOPIC 8: Storage Classes (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t8",
      topicNumber: 8,
      title: "Storage Classes",
      summary:
        "Scope, lifetime, default initial values, and memory placement of `auto`, `static`, `extern`, and `register` storage class specifiers in C.",
      questions: [
        {
          id: "esc-u1-t8-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t8",
          topicTitle: "Storage Classes",
          title: "Predict Static Variable Persistence Across Calls",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "A local `auto` variable resets on every function call, whereas a `static` local variable initializes ONCE to `0` and retains its value across calls. Write `int nextTicket()` using a `static int count = 0;` counter and call it `N` times, printing all space-separated ticket IDs `1..N`.",
          inputFormat: "Positive integer N.",
          outputFormat: "Space-separated sequence 1 2 ... N",
          examples: [{ input: "4", output: "1 2 3 4" }],
          constraints: ["1 <= N <= 50"],
          starterCode: `#include <stdio.h>

int nextTicket() {
    // Declare static counter and increment before returning
    return 0;
}

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        printf("%s%d", i ? " " : "", nextTicket());
    }
    printf("\\n");
    return 0;
}
`,
          defaultInput: "4",
          testCases: [
            { id: "tc-u1-t8-q1-1", label: "4 Calls", stdin: "4", expectedStdout: "1 2 3 4" },
            { id: "tc-u1-t8-q1-2", label: "1 Call", stdin: "1", expectedStdout: "1" }
          ],
          hints: ["Write `static int count = 0; count++; return count;` inside `nextTicket()`."],
          sampleSolution: `// A normal local variable disappears when its function finishes, but a static variable keeps its value for the next time the function is called.
#include <stdio.h>

int nextTicket() {
    static int count = 0;
    count++;
    return count;
}

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) {
            printf("%s%d", i ? " " : "", nextTicket());
        }
        printf("\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "A normal local variable disappears when its function finishes, but a static variable keeps its value for the next time the function is called."
        },
        {
          id: "esc-u1-t8-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t8",
          topicTitle: "Storage Classes",
          title: "Compare auto Default vs static Default Zero Init",
          questionType: "conceptual",
          difficulty: "Beginner",
          problemDescription:
            "In C, an uninitialized `static` variable defaults strictly to `0`, while an uninitialized local `auto` variable holds indeterminate garbage! Implement a clean program printing an uninitialized `static int s;` alongside an explicitly initialized `auto` variable (`int a = input`).",
          inputFormat: "Integer A.",
          outputFormat: "StaticDefault=0 AutoInit=<A>",
          examples: [{ input: "25", output: "StaticDefault=0 AutoInit=25" }],
          constraints: ["Must declare `static int s;` without `= 0`"],
          starterCode: `#include <stdio.h>

int main() {
    static int s; // Uninitialized static defaults to 0!
    int a = 0;
    scanf("%d", &a);
    // Print StaticDefault=%d AutoInit=%d
    
    return 0;
}
`,
          defaultInput: "25",
          testCases: [
            { id: "tc-u1-t8-q2-1", label: "Check Zero Init", stdin: "25", expectedStdout: "StaticDefault=0 AutoInit=25" },
            { id: "tc-u1-t8-q2-2", label: "Negative Auto", stdin: "-9", expectedStdout: "StaticDefault=0 AutoInit=-9" }
          ],
          hints: ["Print `s` and `a` directly using `%d`."],
          sampleSolution: `// An uninitialized static variable automatically starts at 0. A regular local (auto) variable should always be given a starting value before use.
#include <stdio.h>

int main() {
    static int s;
    int a = 0;
    // Read input values
    if (scanf("%d", &a) == 1) {
        printf("StaticDefault=%d AutoInit=%d\\n", s, a);
    }
    return 0;
}
`,
          solutionExplanation:
            "An uninitialized static variable automatically starts at 0. A regular local (auto) variable should always be given a starting value before use."
        },
        {
          id: "esc-u1-t8-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t8",
          topicTitle: "Storage Classes",
          title: "Fix Illegal Address-Of (&) on register Variable",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "In C, `register int r` advises the compiler to store `r` inside a CPU register rather than RAM—so taking its RAM address (`&r`) causes a compile error! Fix the starter code so `scanf` reads into a regular `int`, transfers it to `register int`, and sums `1..n`.",
          inputFormat: "Positive integer N.",
          outputFormat: "Sum=<value>",
          examples: [{ input: "6", output: "Sum=21" }],
          constraints: ["1 <= N <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    register int n = 0;
    scanf("%d", &n); // COMPILE ERROR: address of register variable requested!
    register int sum = 0;
    for (register int i = 1; i <= n; i++) sum += i;
    printf("Sum=%d\\n", sum);
    return 0;
}
`,
          defaultInput: "6",
          testCases: [
            { id: "tc-u1-t8-q3-1", label: "N = 6", stdin: "6", expectedStdout: "Sum=21" },
            { id: "tc-u1-t8-q3-2", label: "N = 10", stdin: "10", expectedStdout: "Sum=55" }
          ],
          hints: ["Read input into `int tmp; scanf(\"%d\", &tmp);` and assign `register int n = tmp;`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int tmp = 0;
    if (scanf("%d", &tmp) == 1) {
        register int n = tmp;
        register int sum = 0;
        for (register int i = 1; i <= n; i++) sum += i;
        printf("Sum=%d\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "Variables marked register may live directly inside CPU hardware rather than RAM, so C does not let you take their memory address with &."
        },
        {
          id: "esc-u1-t8-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t8",
          topicTitle: "Storage Classes",
          title: "Demonstrate extern Declaration & Variable Shadowing",
          questionType: "output-prediction",
          difficulty: "Intermediate",
          problemDescription:
            "A local block variable shadows an `extern` global variable of the same name while inside that block, leaving the global unchanged outside! Declare `extern int globalTax;` referencing `int globalTax = 18;` below `main`, add `bonus` inside a block shadow (`int globalTax = 5`), and output `Local=5+bonus Global=18`.",
          inputFormat: "Integer bonus B.",
          outputFormat: "Inner=<5+B> Outer=<18>",
          examples: [{ input: "3", output: "Inner=8 Outer=18" }],
          constraints: ["Must declare `extern int globalTax;` inside main before defining it below"],
          starterCode: `#include <stdio.h>

int main() {
    extern int globalTax; // Refers to global variable defined below main()
    int bonus = 0;
    scanf("%d", &bonus);

    // Create an inner block shadowing globalTax with 5, compute Inner, then print Outer
    
    return 0;
}

int globalTax = 18;
`,
          defaultInput: "3",
          testCases: [
            { id: "tc-u1-t8-q4-1", label: "Bonus 3", stdin: "3", expectedStdout: "Inner=8 Outer=18" },
            { id: "tc-u1-t8-q4-2", label: "Bonus 0", stdin: "0", expectedStdout: "Inner=5 Outer=18" }
          ],
          hints: [
            "Open a block `{ int globalTax = 5; inner = globalTax + bonus; }` so the outer `globalTax` stays 18."
          ],
          sampleSolution: `#include <stdio.h>

int main() {
    extern int globalTax;
    int bonus = 0;
    if (scanf("%d", &bonus) == 1) {
        int inner = 0;
        {
            int globalTax = 5;
            inner = globalTax + bonus;
        }
        printf("Inner=%d Outer=%d\\n", inner, globalTax);
    }
    return 0;
}

int globalTax = 18;
`,
          solutionExplanation:
            "extern lets code use a global variable defined elsewhere. A variable declared inside { ... } hides the outer variable of the same name only inside that inner block."
        },
        {
          id: "esc-u1-t8-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t8",
          topicTitle: "Storage Classes",
          title: "Running Moving-Average Accumulator via static",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Build `double addReading(double x)` using `static` state variables (`static double sum = 0; static int count = 0;`) so every time a new sensor sample arrives, it returns the running cumulative average without any global variables! Read N samples and print the final running average.",
          inputFormat: "Line 1: N\nLine 2: N floating-point readings.",
          outputFormat: "FinalAvg=<2 decimals>",
          examples: [{ input: "3\n10.0 20.0 30.0", output: "FinalAvg=20.00" }],
          constraints: ["1 <= N <= 100", "Must use static locals inside addReading()"],
          starterCode: `#include <stdio.h>

double addReading(double x) {
    // Accumulate into static sum and static count
    return 0.0;
}

int main() {
    int n;
    double val, avg = 0.0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%lf", &val);
        avg = addReading(val);
    }
    printf("FinalAvg=%.2f\\n", avg);
    return 0;
}
`,
          defaultInput: "3\n10.0 20.0 30.0",
          testCases: [
            { id: "tc-u1-t8-q5-1", label: "3 Readings", stdin: "3\n10.0 20.0 30.0", expectedStdout: "FinalAvg=20.00" },
            { id: "tc-u1-t8-q5-2", label: "4 Readings", stdin: "4\n2.5 3.5 4.0 6.0", expectedStdout: "FinalAvg=4.00" }
          ],
          hints: ["`static double sum = 0; static int count = 0; sum += x; count++; return sum / count;`."],
          sampleSolution: `#include <stdio.h>

double addReading(double x) {
    static double sum = 0.0;
    static int count = 0;
    sum += x;
    count++;
    return sum / count;
}

int main() {
    int n;
    double val, avg = 0.0;
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) {
            scanf("%lf", &val);
            avg = addReading(val);
        }
        printf("FinalAvg=%.2f\\n", avg);
    }
    return 0;
}
`,
          solutionExplanation:
            "Because static local variables keep their values between calls, addReading() can remember the running total and count without needing global variables."
        }
      ]
    },

    // =========================================================================
    // TOPIC 9: Arithmetic Expressions and Operator Precedence (5 distinct questions)
    // =========================================================================
    {
      id: "u1-t9",
      topicNumber: 9,
      title: "Arithmetic Expressions and Operator Precedence",
      summary:
        "Precedence & associativity rules (`* / %` before `+ -`, left-to-right vs right-to-left unary/assignment), prefix vs postfix increment (`++i` vs `i++`), and compound expressions.",
      questions: [
        {
          id: "esc-u1-t9-q1",
          questionNumber: 1,
          unitId: "unit-1",
          topicId: "u1-t9",
          topicTitle: "Arithmetic Expressions and Operator Precedence",
          title: "Evaluate Multi-Operator Precedence Expression",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Given integers `a, b, c`, evaluate `result = a + b * c - a % c` (assuming `c > 0`) following C operator precedence (`*` and `%` before `+` and `-`, left-to-right), then print `result`.",
          inputFormat: "Three integers a, b, c.",
          outputFormat: "Single integer result.",
          examples: [{ input: "10 3 4", output: "20", explanation: "10 + (3 * 4) - (10 % 4) = 10 + 12 - 2 = 20." }],
          constraints: ["1 <= c <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    // Evaluate a + b * c - a % c cleanly
    
    return 0;
}
`,
          defaultInput: "10 3 4",
          testCases: [
            { id: "tc-u1-t9-q1-1", label: "10 3 4", stdin: "10 3 4", expectedStdout: "20" },
            { id: "tc-u1-t9-q1-2", label: "15 2 5", stdin: "15 2 5", expectedStdout: "25" }
          ],
          hints: ["Multiplicative operators (`*`, `/`, `%`) share higher precedence than additive (`+`, `-`)."],
          sampleSolution: `// Multiply (*) and remainder (%) happen before add (+) and subtract (-). C evaluates operators of equal priority from left to right.
#include <stdio.h>

int main() {
    int a, b, c;
    // Read input values
    if (scanf("%d %d %d", &a, &b, &c) == 3 && c != 0) {
        int res = a + b * c - a % c;
        printf("%d\\n", res);
    }
    return 0;
}
`,
          solutionExplanation:
            "Multiply (*) and remainder (%) happen before add (+) and subtract (-). C evaluates operators of equal priority from left to right."
        },
        {
          id: "esc-u1-t9-q2",
          questionNumber: 2,
          unitId: "unit-1",
          topicId: "u1-t9",
          topicTitle: "Arithmetic Expressions and Operator Precedence",
          title: "Trace Pre-Increment (++x) vs Post-Increment (y++)",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Given starting integer `start`, set `x = start` and `y = start`. Compute `r1 = ++x * 2;` (increment first, then multiply) and `r2 = y++ * 2;` (multiply current value first, then increment `y`). Print `r1`, `r2`, and final `y`.",
          inputFormat: "Single integer start.",
          outputFormat: "r1=<r1> r2=<r2> finalY=<y>",
          examples: [{ input: "5", output: "r1=12 r2=10 finalY=6" }],
          constraints: ["-1000 <= start <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int start;
    scanf("%d", &start);
    int x = start, y = start;
    // Compute r1 using ++x and r2 using y++
    
    return 0;
}
`,
          defaultInput: "5",
          testCases: [
            { id: "tc-u1-t9-q2-1", label: "Start 5", stdin: "5", expectedStdout: "r1=12 r2=10 finalY=6" },
            { id: "tc-u1-t9-q2-2", label: "Start 0", stdin: "0", expectedStdout: "r1=2 r2=0 finalY=1" }
          ],
          hints: ["`++x` evaluates to `x + 1`; `y++` evaluates to original `y` before adding 1."],
          sampleSolution: `// ++x adds 1 before using the number in an expression. y++ uses the current number first and adds 1 afterward.
#include <stdio.h>

int main() {
    int start;
    // Read input values
    if (scanf("%d", &start) == 1) {
        int x = start, y = start;
        int r1 = ++x * 2;
        int r2 = y++ * 2;
        printf("r1=%d r2=%d finalY=%d\\n", r1, r2, y);
    }
    return 0;
}
`,
          solutionExplanation:
            "++x adds 1 before using the number in an expression. y++ uses the current number first and adds 1 afterward."
        },
        {
          id: "esc-u1-t9-q3",
          questionNumber: 3,
          unitId: "unit-1",
          topicId: "u1-t9",
          topicTitle: "Arithmetic Expressions and Operator Precedence",
          title: "Fix Missing Parentheses in Compound Formula",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "The starter code attempts to compute `(a + b) / (c + d)` with floating-point division, but forgot parentheses around `a + b` and `c + d`, computing `a + (b / c) + d` instead! Add the missing parentheses cleanly.",
          inputFormat: "Four integers a b c d (c + d != 0).",
          outputFormat: "Result rounded to 2 decimal places.",
          examples: [{ input: "4 6 2 3", output: "2.00", explanation: "(4+6)/(2+3) = 10/5 = 2.00" }],
          constraints: ["c + d != 0"],
          starterCode: `#include <stdio.h>

int main() {
    double a, b, c, d;
    scanf("%lf %lf %lf %lf", &a, &b, &c, &d);
    // BUG: missing parentheses changes operator precedence completely!
    double ans = a + b / c + d;
    printf("%.2f\\n", ans);
    return 0;
}
`,
          defaultInput: "4 6 2 3",
          testCases: [
            { id: "tc-u1-t9-q3-1", label: "(4+6)/(2+3)", stdin: "4 6 2 3", expectedStdout: "2.00" },
            { id: "tc-u1-t9-q3-2", label: "(5+5)/(1+3)", stdin: "5 5 1 3", expectedStdout: "2.50" }
          ],
          hints: ["Wrap both numerator and denominator: `(a + b) / (c + d)`."],
          sampleSolution: `#include <stdio.h>

int main() {
    double a, b, c, d;
    if (scanf("%lf %lf %lf %lf", &a, &b, &c, &d) == 4 && (c + d) != 0) {
        double ans = (a + b) / (c + d);
        printf("%.2f\\n", ans);
    }
    return 0;
}
`,
          solutionExplanation:
            "Add parentheses around (a + b) and (c + d) so both sums are calculated before dividing them."
        },
        {
          id: "esc-u1-t9-q4",
          questionNumber: 4,
          unitId: "unit-1",
          topicId: "u1-t9",
          topicTitle: "Arithmetic Expressions and Operator Precedence",
          title: "Chained Right-To-Left Compound Assignment",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Assignment operators (`=`, `+=`, `*=`) associate RIGHT-TO-LEFT! Starting with integer `k`, update `m` and `n` via single statement `m = n = k += 5;`, then evaluate `m *= 2;`. Print `k`, `m`, and `n`.",
          inputFormat: "Single integer k.",
          outputFormat: "k=<k> m=<m> n=<n>",
          examples: [{ input: "10", output: "k=15 m=30 n=15" }],
          constraints: ["-1000 <= k <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int k, m, n;
    scanf("%d", &k);
    // Apply chained assignment m = n = k += 5; then double m
    
    printf("k=%d m=%d n=%d\\n", k, m, n);
    return 0;
}
`,
          defaultInput: "10",
          testCases: [
            { id: "tc-u1-t9-q4-1", label: "k = 10", stdin: "10", expectedStdout: "k=15 m=30 n=15" },
            { id: "tc-u1-t9-q4-2", label: "k = -5", stdin: "-5", expectedStdout: "k=0 m=0 n=0" }
          ],
          hints: ["Right-to-left associativity computes `k += 5` -> assigns `n` -> assigns `m`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int k, m = 0, n = 0;
    if (scanf("%d", &k) == 1) {
        m = n = k += 5;
        m *= 2;
        printf("k=%d m=%d n=%d\\n", k, m, n);
    }
    return 0;
}
`,
          solutionExplanation:
            "Assignments in C work from right to left. So k += 5 updates k first, and then copies the updated value into n and m."
        },
        {
          id: "esc-u1-t9-q5",
          questionNumber: 5,
          unitId: "unit-1",
          topicId: "u1-t9",
          topicTitle: "Arithmetic Expressions and Operator Precedence",
          title: "Simple & Compound EMI Expression Calculator",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Given principal `P`, annual percentage rate `R`, and years `T`, evaluate two standard banking formulas carefully preserving precedence:\n1. Simple Interest: `SI = (P * R * T) / 100.0`\n2. Compounded Balance (1x/year): `Amount = P * pow(1.0 + R / 100.0, T)` (requires `<math.h>`).\nPrint both formatted to 2 decimals.",
          inputFormat: "double P, double R, int T.",
          outputFormat: "SI=<2 decimals> Compound=<2 decimals>",
          examples: [{ input: "1000 10 2", output: "SI=200.00 Compound=1210.00" }],
          constraints: ["1 <= P <= 1000000", "0 <= R <= 50", "1 <= T <= 30"],
          starterCode: `#include <stdio.h>
#include <math.h>

int main() {
    double p, r;
    int t;
    scanf("%lf %lf %d", &p, &r, &t);
    // Compute Simple Interest and Compounded Total
    
    return 0;
}
`,
          defaultInput: "1000 10 2",
          testCases: [
            { id: "tc-u1-t9-q5-1", label: "1000 at 10% for 2y", stdin: "1000 10 2", expectedStdout: "SI=200.00 Compound=1210.00" },
            { id: "tc-u1-t9-q5-2", label: "5000 at 5% for 1y", stdin: "5000 5 1", expectedStdout: "SI=250.00 Compound=5250.00" }
          ],
          hints: ["Use `1.0 + r / 100.0` (division binds before `+`) inside `pow(..., t)`."],
          sampleSolution: `#include <stdio.h>
#include <math.h>

int main() {
    double p, r;
    int t;
    if (scanf("%lf %lf %d", &p, &r, &t) == 3) {
        double si = (p * r * t) / 100.0;
        double comp = p * pow(1.0 + r / 100.0, t);
        printf("SI=%.2f Compound=%.2f\\n", si, comp);
    }
    return 0;
}
`,
          solutionExplanation:
            "Compute Simple Interest as (P * R * T) / 100.0, and Compound Balance using pow(1.0 + R / 100.0, T) from <math.h>."
        }
      ]
    }
  ]
};

import { CollegeSyllabusUnit } from "@/types/codelab";

export const unit2Data: CollegeSyllabusUnit = {
  id: "unit-2",
  unitNumber: 2,
  unitCode: "UNIT II",
  title: "Control Flow and Statements",
  topics: [
    // =========================================================================
    // TOPIC 1: Preprocessor Directives (5 distinct questions)
    // =========================================================================
    {
      id: "u2-t1",
      topicNumber: 1,
      title: "Preprocessor Directives",
      summary:
        "`#define` object-like & function-like macros, `#ifdef`/`#ifndef`/`#else`/`#endif` conditional compilation guards, and parenthesizing macro parameters safely.",
      questions: [
        {
          id: "esc-u2-t1-q1",
          questionNumber: 1,
          unitId: "unit-2",
          topicId: "u2-t1",
          topicTitle: "Preprocessor Directives",
          title: "Define Symbolic Constants Using #define",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Define an object-like preprocessor constant `#define PI 3.14159` and compute the circumference (`2 * PI * r`) and area (`PI * r * r`) of a circle with floating-point radius `r`.",
          inputFormat: "Single double radius R.",
          outputFormat: "Circ=<2 decimals> Area=<2 decimals>",
          examples: [{ input: "5", output: "Circ=31.42 Area=78.54" }],
          constraints: ["0 < R <= 1000", "Must use #define PI 3.14159"],
          starterCode: `#include <stdio.h>
// Define PI symbolic constant below using #define

int main() {
    double r;
    scanf("%lf", &r);
    // Compute Circ and Area using PI
    
    return 0;
}
`,
          defaultInput: "5",
          testCases: [
            { id: "tc-u2-t1-q1-1", label: "Radius 5", stdin: "5", expectedStdout: "Circ=31.42 Area=78.54" },
            { id: "tc-u2-t1-q1-2", label: "Radius 1", stdin: "1", expectedStdout: "Circ=6.28 Area=3.14" }
          ],
          hints: ["Write `#define PI 3.14159` cleanly at file top without a trailing semicolon!"],
          sampleSolution: `// #define gives a clear name to a fixed number (like PI) before compilation. Do not put an = sign or a semicolon ; at the end of a #define line.
#include <stdio.h>
#define PI 3.14159

int main() {
    double r;
    // Read input values
    if (scanf("%lf", &r) == 1) {
        printf("Circ=%.2f Area=%.2f\\n", 2 * PI * r, PI * r * r);
    }
    return 0;
}
`,
          solutionExplanation:
            "#define gives a clear name to a fixed number (like PI) before compilation. Do not put an = sign or a semicolon ; at the end of a #define line."
        },
        {
          id: "esc-u2-t1-q2",
          questionNumber: 2,
          unitId: "unit-2",
          topicId: "u2-t1",
          topicTitle: "Preprocessor Directives",
          title: "Fix Unparenthesized Macro Precedence Bug",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "Because C macros perform literal text substitution, `#define SQR(x) x * x` expands `SQR(a + 1)` into `a + 1 * a + 1` instead of `(a + 1) * (a + 1)`! Fix `#define SQR(x)` using proper outer and parameter parentheses.",
          inputFormat: "Integer A.",
          outputFormat: "Squared=(a+1)*(a+1)",
          examples: [{ input: "4", output: "25", explanation: "(4 + 1)^2 = 25 (broken macro prints 4 + 1*4 + 1 = 9!)" }],
          constraints: ["-500 <= A <= 500"],
          starterCode: `#include <stdio.h>
#define SQR(x) x * x // MACRO BUG: missing parentheses!

int main() {
    int a;
    scanf("%d", &a);
    printf("%d\\n", SQR(a + 1));
    return 0;
}
`,
          defaultInput: "4",
          testCases: [
            { id: "tc-u2-t1-q2-1", label: "SQR(4+1)", stdin: "4", expectedStdout: "25" },
            { id: "tc-u2-t1-q2-2", label: "SQR(-2+1)", stdin: "-2", expectedStdout: "1" }
          ],
          hints: ["Rewrite the macro as `#define SQR(x) ((x) * (x))`."],
          sampleSolution: `// Always wrap macro inputs in parentheses like ((x) * (x)). Otherwise SQR(a + 1) expands to a + 1 * a + 1 and multiplies before adding.
#include <stdio.h>
#define SQR(x) ((x) * (x))

int main() {
    int a;
    // Read input values
    if (scanf("%d", &a) == 1) {
        printf("%d\\n", SQR(a + 1));
    }
    return 0;
}
`,
          solutionExplanation:
            "Always wrap macro inputs in parentheses like ((x) * (x)). Otherwise SQR(a + 1) expands to a + 1 * a + 1 and multiplies before adding."
        },
        {
          id: "esc-u2-t1-q3",
          questionNumber: 3,
          unitId: "unit-2",
          topicId: "u2-t1",
          topicTitle: "Preprocessor Directives",
          title: "Conditional Compilation With #ifdef and #else",
          questionType: "output-prediction",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Use `#define MODE_RELEASE 1` and `#ifdef MODE_RELEASE ... #else ... #endif` conditional preprocessor directives so GCC compiles only the Release pricing code (discount 10% when total >= 500, else no discount). Read purchase `total` and output exact payable integer.",
          inputFormat: "Integer purchase total.",
          outputFormat: "Payable=<amount>",
          examples: [{ input: "1000", output: "Payable=900" }],
          constraints: ["0 <= total <= 100000"],
          starterCode: `#include <stdio.h>
#define MODE_RELEASE 1

int main() {
    int total;
    scanf("%d", &total);
#ifdef MODE_RELEASE
    // Apply 10% discount when total >= 500
#else
    printf("Payable=%d\\n", total);
#endif
    return 0;
}
`,
          defaultInput: "1000",
          testCases: [
            { id: "tc-u2-t1-q3-1", label: "Eligible Discount", stdin: "1000", expectedStdout: "Payable=900" },
            { id: "tc-u2-t1-q3-2", label: "Under Threshold", stdin: "400", expectedStdout: "Payable=400" }
          ],
          hints: ["Inside `#ifdef MODE_RELEASE`, compute `int pay = (total >= 500) ? total - total / 10 : total;` and print it."],
          sampleSolution: `#include <stdio.h>
#define MODE_RELEASE 1

int main() {
    int total;
    if (scanf("%d", &total) == 1) {
#ifdef MODE_RELEASE
        int pay = (total >= 500) ? (total - total / 10) : total;
        printf("Payable=%d\\n", pay);
#else
        printf("Payable=%d\\n", total);
#endif
    }
    return 0;
}
`,
          solutionExplanation:
            "#ifdef checks if a macro name is defined. Only the matching block gets compiled into the final program."
        },
        {
          id: "esc-u2-t1-q4",
          questionNumber: 4,
          unitId: "unit-2",
          topicId: "u2-t1",
          topicTitle: "Preprocessor Directives",
          title: "Function-Like MAX2 and CLAMP Macros",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Implement `#define MAX2(a, b)` and `#define MIN2(a, b)` function-like macros safely, then read integer X and clamp it into inclusive bounds `[0, 100]` (`MIN2(100, MAX2(0, x))`).",
          inputFormat: "Single integer X.",
          outputFormat: "Clamped=<value in 0..100>",
          examples: [
            { input: "145", output: "Clamped=100" },
            { input: "-12", output: "Clamped=0" }
          ],
          constraints: ["-10000 <= X <= 10000"],
          starterCode: `#include <stdio.h>
// Define safe MAX2(a, b) and MIN2(a, b) ternary macros

int main() {
    int x;
    scanf("%d", &x);
    // Clamp x into [0, 100] using MAX2 and MIN2
    
    return 0;
}
`,
          defaultInput: "145",
          testCases: [
            { id: "tc-u2-t1-q4-1", label: "Above 100", stdin: "145", expectedStdout: "Clamped=100" },
            { id: "tc-u2-t1-q4-2", label: "Below 0", stdin: "-12", expectedStdout: "Clamped=0" },
            { id: "tc-u2-t1-q4-3", label: "Inside Range", stdin: "64", expectedStdout: "Clamped=64" }
          ],
          hints: ["`#define MAX2(a, b) (((a) > (b)) ? (a) : (b))`."],
          sampleSolution: `#include <stdio.h>
#define MAX2(a, b) (((a) > (b)) ? (a) : (b))
#define MIN2(a, b) (((a) < (b)) ? (a) : (b))

int main() {
    int x;
    if (scanf("%d", &x) == 1) {
        int clamped = MIN2(100, MAX2(0, x));
        printf("Clamped=%d\\n", clamped);
    }
    return 0;
}
`,
          solutionExplanation:
            "Small helper macros like CLAMP use conditional checks to force any out-of-range score cleanly inside 0..100."
        },
        {
          id: "esc-u2-t1-q5",
          questionNumber: 5,
          unitId: "unit-2",
          topicId: "u2-t1",
          topicTitle: "Preprocessor Directives",
          title: "Fallback Defaults via #ifndef Config Guard",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Embedded C firmware frequently provides default buffer sizes using `#ifndef MAX_RETRY #define MAX_RETRY 3 #endif`. Ensure `#ifndef` sets `DEFAULT_RATE` to `50` cleanly when undefined, read units `U`, and print `Total = U * DEFAULT_RATE`.",
          inputFormat: "Integer units U.",
          outputFormat: "Total=<U * 50>",
          examples: [{ input: "6", output: "Total=300" }],
          constraints: ["0 <= U <= 10000"],
          starterCode: `#include <stdio.h>
// Add #ifndef DEFAULT_RATE guard defining DEFAULT_RATE as 50

int main() {
    int u;
    scanf("%d", &u);
    printf("Total=%d\\n", u * DEFAULT_RATE);
    return 0;
}
`,
          defaultInput: "6",
          testCases: [
            { id: "tc-u2-t1-q5-1", label: "6 Units", stdin: "6", expectedStdout: "Total=300" },
            { id: "tc-u2-t1-q5-2", label: "0 Units", stdin: "0", expectedStdout: "Total=0" }
          ],
          hints: ["Wrap `#define DEFAULT_RATE 50` inside `#ifndef DEFAULT_RATE ... #endif`."],
          sampleSolution: `#include <stdio.h>
#ifndef DEFAULT_RATE
#define DEFAULT_RATE 50
#endif

int main() {
    int u;
    if (scanf("%d", &u) == 1) {
        printf("Total=%d\\n", u * DEFAULT_RATE);
    }
    return 0;
}
`,
          solutionExplanation:
            "#ifndef defines a backup default value only when the macro has not already been defined earlier."
        }
      ]
    },

    // =========================================================================
    // TOPIC 2: Conditional Statements (if) (5 distinct questions)
    // =========================================================================
    {
      id: "u2-t2",
      topicNumber: 2,
      title: "Conditional Statements (if)",
      summary:
        "Single-branch `if` guards, truthiness of zero vs non-zero expressions, relational operators, and sequential independent `if` checks.",
      questions: [
        {
          id: "esc-u2-t2-q1",
          questionNumber: 1,
          unitId: "unit-2",
          topicId: "u2-t2",
          topicTitle: "Conditional Statements (if)",
          title: "Absolute Magnitude via Single if Guard",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Convert any integer `n` into its non-negative absolute magnitude using a single `if (n < 0)` statement (`n = -n;`) without `<stdlib.h>`.",
          inputFormat: "Single integer N.",
          outputFormat: "Abs=<magnitude>",
          examples: [
            { input: "-42", output: "Abs=42" },
            { input: "19", output: "Abs=19" }
          ],
          constraints: ["-100000 <= N <= 100000"],
          starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // Negate n if n < 0
    
    printf("Abs=%d\\n", n);
    return 0;
}
`,
          defaultInput: "-42",
          testCases: [
            { id: "tc-u2-t2-q1-1", label: "Negative", stdin: "-42", expectedStdout: "Abs=42" },
            { id: "tc-u2-t2-q1-2", label: "Positive", stdin: "19", expectedStdout: "Abs=19" },
            { id: "tc-u2-t2-q1-3", label: "Zero", stdin: "0", expectedStdout: "Abs=0" }
          ],
          hints: ["Simply add `if (n < 0) n = -n;` before `printf`."],
          sampleSolution: `// If n is negative (n < 0), flip its sign using n = -n. Positive numbers stay unchanged because the if condition is skipped.
#include <stdio.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        if (n < 0) n = -n;
        printf("Abs=%d\\n", n);
    }
    return 0;
}
`,
          solutionExplanation:
            "If n is negative (n < 0), flip its sign using n = -n. Positive numbers stay unchanged because the if condition is skipped."
        },
        {
          id: "esc-u2-t2-q2",
          questionNumber: 2,
          unitId: "unit-2",
          topicId: "u2-t2",
          topicTitle: "Conditional Statements (if)",
          title: "Fix Unbraced Multi-Statement if Body Bug",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "Notice the classic indentation trap: the starter code intends BOTH `bonus += 50;` and `tag = 'Y';` to execute ONLY when `sales >= 1000`, yet forgot `{ ... }` braces around the `if` body—so `tag = 'Y'` ALWAYS runs! Add proper braces `{}`.",
          inputFormat: "Integer sales.",
          outputFormat: "Bonus=<bonus> Tag=<Y or N>",
          examples: [
            { input: "1200", output: "Bonus=50 Tag=Y" },
            { input: "600", output: "Bonus=0 Tag=N" }
          ],
          constraints: ["0 <= sales <= 100000"],
          starterCode: `#include <stdio.h>

int main() {
    int sales, bonus = 0;
    char tag = 'N';
    scanf("%d", &sales);
    if (sales >= 1000) // BUG: missing braces only guards the first statement!
        bonus += 50;
        tag = 'Y';
    printf("Bonus=%d Tag=%c\\n", bonus, tag);
    return 0;
}
`,
          defaultInput: "600",
          testCases: [
            { id: "tc-u2-t2-q2-1", label: "Below Target", stdin: "600", expectedStdout: "Bonus=0 Tag=N" },
            { id: "tc-u2-t2-q2-2", label: "Meets Target", stdin: "1200", expectedStdout: "Bonus=50 Tag=Y" }
          ],
          hints: ["C ignores indentation! Wrap multiple statements inside `{ bonus += 50; tag = 'Y'; }`."],
          sampleSolution: `// Always put curly braces { } around an if body with more than one line. Without braces, the second line always runs even when the if test is false.
#include <stdio.h>

int main() {
    int sales, bonus = 0;
    char tag = 'N';
    // Read input values
    if (scanf("%d", &sales) == 1) {
        if (sales >= 1000) {
            bonus += 50;
            tag = 'Y';
        }
        printf("Bonus=%d Tag=%c\\n", bonus, tag);
    }
    return 0;
}
`,
          solutionExplanation:
            "Always put curly braces { } around an if body with more than one line. Without braces, the second line always runs even when the if test is false."
        },
        {
          id: "esc-u2-t2-q3",
          questionNumber: 3,
          unitId: "unit-2",
          topicId: "u2-t2",
          topicTitle: "Conditional Statements (if)",
          title: "Independent Sequential if Divisibility Checks",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Unlike `else if` (which stops after one match), sequential independent `if` blocks can trigger MULTIPLE times! Given integer N, print `[Div3]` if divisible by 3, followed by `[Div5]` if divisible by 5 (and `NONE` if neither).",
          inputFormat: "Positive integer N.",
          outputFormat: "[Div3], [Div5], [Div3][Div5], or NONE",
          examples: [
            { input: "15", output: "[Div3][Div5]" },
            { input: "9", output: "[Div3]" },
            { input: "7", output: "NONE" }
          ],
          constraints: ["1 <= N <= 10000"],
          starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // Use independent if statements plus printed flag
    
    return 0;
}
`,
          defaultInput: "15",
          testCases: [
            { id: "tc-u2-t2-q3-1", label: "Both 3 and 5", stdin: "15", expectedStdout: "[Div3][Div5]" },
            { id: "tc-u2-t2-q3-2", label: "Only 5", stdin: "20", expectedStdout: "[Div5]" },
            { id: "tc-u2-t2-q3-3", label: "Neither", stdin: "7", expectedStdout: "NONE" }
          ],
          hints: ["Track `int hit = 0;` and set `hit = 1` inside either `if`; at end `if (!hit) printf(\"NONE\");`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        int hit = 0;
        if (n % 3 == 0) { printf("[Div3]"); hit = 1; }
        if (n % 5 == 0) { printf("[Div5]"); hit = 1; }
        if (!hit) printf("NONE");
        printf("\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Using separate if statements (instead of else if) lets both checks run independently when a number is divisible by 3 and also by 5."
        },
        {
          id: "esc-u2-t2-q4",
          questionNumber: 4,
          unitId: "unit-2",
          topicId: "u2-t2",
          topicTitle: "Conditional Statements (if)",
          title: "Boolean Truthiness of Non-Zero Values in C",
          questionType: "output-prediction",
          difficulty: "Intermediate",
          problemDescription:
            "In C (without `<stdbool.h>`), `0` evaluates to False and ANY non-zero integer (even `-5`!) evaluates to True! Given integers `a` and `b`, count how many of `a`, `b`, and `(a - b)` evaluate as Truthy (`if (expr)`) inside single `if` conditions.",
          inputFormat: "Two integers a and b.",
          outputFormat: "TruthyCount=<0..3>",
          examples: [
            { input: "-5 -5", output: "TruthyCount=2", explanation: "-5 (true), -5 (true), (-5 - -5 = 0 -> false)." }
          ],
          constraints: ["-1000 <= a, b <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int a, b, cnt = 0;
    scanf("%d %d", &a, &b);
    // Test truthiness of a, b, and (a - b) directly
    
    printf("TruthyCount=%d\\n", cnt);
    return 0;
}
`,
          defaultInput: "-5 -5",
          testCases: [
            { id: "tc-u2-t2-q4-1", label: "Equal Negatives", stdin: "-5 -5", expectedStdout: "TruthyCount=2" },
            { id: "tc-u2-t2-q4-2", label: "Distinct Non-Zero", stdin: "3 7", expectedStdout: "TruthyCount=3" },
            { id: "tc-u2-t2-q4-3", label: "All Zeros", stdin: "0 0", expectedStdout: "TruthyCount=0" }
          ],
          hints: ["Write `if (a) cnt++; if (b) cnt++; if (a - b) cnt++;`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int a, b, cnt = 0;
    if (scanf("%d %d", &a, &b) == 2) {
        if (a) cnt++;
        if (b) cnt++;
        if (a - b) cnt++;
        printf("TruthyCount=%d\\n", cnt);
    }
    return 0;
}
`,
          solutionExplanation:
            "In C conditions, 0 means false and any non-zero number (positive or negative) counts as true."
        },
        {
          id: "esc-u2-t2-q5",
          questionNumber: 5,
          unitId: "unit-2",
          topicId: "u2-t2",
          topicTitle: "Conditional Statements (if)",
          title: "University Exam Eligibility Guard Rules",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "To sit for final exams, a student needs attendance >= 75% OR valid medical clearance (`med == 1` when attendance >= 65%), AND zero fee dues (`dues == 0`). Implement this eligibility check and print `ELIGIBLE` or `DEBARRED`.",
          inputFormat: "Three integers: attendancePct, medFlag (0/1), feeDues (0/1).",
          outputFormat: "ELIGIBLE or DEBARRED",
          examples: [
            { input: "70 1 0", output: "ELIGIBLE" },
            { input: "80 0 1", output: "DEBARRED" }
          ],
          constraints: ["0 <= attendancePct <= 100", "medFlag, feeDues in {0, 1}"],
          starterCode: `#include <stdio.h>

int main() {
    int att, med, dues;
    scanf("%d %d %d", &att, &med, &dues);
    // Group OR and AND precedence carefully inside if()
    
    return 0;
}
`,
          defaultInput: "70 1 0",
          testCases: [
            { id: "tc-u2-t2-q5-1", label: "Medical Waiver No Dues", stdin: "70 1 0", expectedStdout: "ELIGIBLE" },
            { id: "tc-u2-t2-q5-2", label: "Pending Dues", stdin: "80 0 1", expectedStdout: "DEBARRED" },
            { id: "tc-u2-t2-q5-3", label: "Too Low Even With Med", stdin: "60 1 0", expectedStdout: "DEBARRED" }
          ],
          hints: ["Always parenthesize OR inside AND: `dues == 0 && (att >= 75 || (att >= 65 && med == 1))`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int att, med, dues;
    if (scanf("%d %d %d", &att, &med, &dues) == 3) {
        if (dues == 0 && (att >= 75 || (att >= 65 && med == 1))) {
            printf("ELIGIBLE\\n");
        } else {
            printf("DEBARRED\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Use parentheses around OR conditions when combining with AND so attendance OR medical exemption is checked together properly."
        }
      ]
    },

    // =========================================================================
    // TOPIC 3: if-else and Branching Statements (5 distinct questions)
    // =========================================================================
    {
      id: "u2-t3",
      topicNumber: 3,
      title: "if-else and Branching Statements",
      summary:
        "Binary `if-else`, multi-way `if-else if-else` ladders, nested branching, dangling-else resolution, and ternary conditional expressions.",
      questions: [
        {
          id: "esc-u2-t3-q1",
          questionNumber: 1,
          unitId: "unit-2",
          topicId: "u2-t3",
          topicTitle: "if-else and Branching Statements",
          title: "Positive, Negative, or Zero Classifier",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Classify an integer N into exactly one of three mutually exclusive labels using an `if / else if / else` ladder: `POSITIVE`, `NEGATIVE`, or `ZERO`.",
          inputFormat: "Single integer N.",
          outputFormat: "POSITIVE, NEGATIVE, or ZERO",
          examples: [{ input: "-14", output: "NEGATIVE" }],
          constraints: ["-1000000 <= N <= 1000000"],
          starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // Print POSITIVE, NEGATIVE, or ZERO
    
    return 0;
}
`,
          defaultInput: "-14",
          testCases: [
            { id: "tc-u2-t3-q1-1", label: "Negative", stdin: "-14", expectedStdout: "NEGATIVE" },
            { id: "tc-u2-t3-q1-2", label: "Zero", stdin: "0", expectedStdout: "ZERO" },
            { id: "tc-u2-t3-q1-3", label: "Positive", stdin: "99", expectedStdout: "POSITIVE" }
          ],
          hints: ["Check `n > 0`, `else if (n < 0)`, `else`."],
          sampleSolution: `// Check if n > 0 first, else if n < 0, otherwise it must be 0. Only one branch runs.
#include <stdio.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        if (n > 0) printf("POSITIVE\\n");
        else if (n < 0) printf("NEGATIVE\\n");
        else printf("ZERO\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Check if n > 0 first, else if n < 0, otherwise it must be 0. Only one branch runs."
        },
        {
          id: "esc-u2-t3-q2",
          questionNumber: 2,
          unitId: "unit-2",
          topicId: "u2-t3",
          topicTitle: "if-else and Branching Statements",
          title: "Determine Leap Year Rules Properly",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "A Gregorian calendar year Y is a Leap Year if it is divisible by 400, OR (divisible by 4 AND NOT divisible by 100). Print `LEAP` or `COMMON`.",
          inputFormat: "Positive integer year Y.",
          outputFormat: "LEAP or COMMON",
          examples: [
            { input: "2000", output: "LEAP" },
            { input: "1900", output: "COMMON", explanation: "Divisible by 100 but not 400 -> NOT leap." }
          ],
          constraints: ["1 <= Y <= 9999"],
          starterCode: `#include <stdio.h>

int main() {
    int y;
    scanf("%d", &y);
    // Apply full Gregorian leap-year rule
    
    return 0;
}
`,
          defaultInput: "1900",
          testCases: [
            { id: "tc-u2-t3-q2-1", label: "Century Non-Leap", stdin: "1900", expectedStdout: "COMMON" },
            { id: "tc-u2-t3-q2-2", label: "400 Century Leap", stdin: "2000", expectedStdout: "LEAP" },
            { id: "tc-u2-t3-q2-3", label: "Regular Leap", stdin: "2024", expectedStdout: "LEAP" }
          ],
          hints: ["Condition: `(y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)`."],
          sampleSolution: `// A year is leap if divisible by 400, OR if divisible by 4 and NOT divisible by 100.
#include <stdio.h>

int main() {
    int y;
    // Read input values
    if (scanf("%d", &y) == 1) {
        if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)) {
            printf("LEAP\\n");
        } else {
            printf("COMMON\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "A year is leap if divisible by 400, OR if divisible by 4 and NOT divisible by 100."
        },
        {
          id: "esc-u2-t3-q3",
          questionNumber: 3,
          unitId: "unit-2",
          topicId: "u2-t3",
          topicTitle: "if-else and Branching Statements",
          title: "Resolve Dangling-Else Ambiguity With Braces",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "In C, an unmatched `else` ALWAYS binds to the nearest inner `if`! In the starter code, indentation suggests `else printf(\"ACCESS_DENIED\");` belongs to the outer `if (userOk == 1)`, yet C pairs it to inner `if (pinOk == 1)`—meaning wrong user ID prints NOTHING! Add `{ }` braces so wrong user ID prints `ACCESS_DENIED` while valid user + wrong pin prints `BAD_PIN`.",
          inputFormat: "Two flags userOk (0/1) and pinOk (0/1).",
          outputFormat: "LOGIN_OK, BAD_PIN, or ACCESS_DENIED",
          examples: [
            { input: "0 1", output: "ACCESS_DENIED" },
            { input: "1 0", output: "BAD_PIN" }
          ],
          constraints: ["userOk, pinOk in {0, 1}"],
          starterCode: `#include <stdio.h>

int main() {
    int userOk, pinOk;
    scanf("%d %d", &userOk, &pinOk);
    if (userOk == 1)
        if (pinOk == 1)
            printf("LOGIN_OK\\n");
    else
        printf("ACCESS_DENIED\\n"); // DANGLING ELSE BUG!
    return 0;
}
`,
          defaultInput: "0 1",
          testCases: [
            { id: "tc-u2-t3-q3-1", label: "Bad User", stdin: "0 1", expectedStdout: "ACCESS_DENIED" },
            { id: "tc-u2-t3-q3-2", label: "Valid User Bad Pin", stdin: "1 0", expectedStdout: "BAD_PIN" },
            { id: "tc-u2-t3-q3-3", label: "Both Valid", stdin: "1 1", expectedStdout: "LOGIN_OK" }
          ],
          hints: ["Wrap `if (pinOk == 1) ... else printf(\"BAD_PIN\\n\");` inside `{ ... }` braces of the outer `if`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int userOk, pinOk;
    if (scanf("%d %d", &userOk, &pinOk) == 2) {
        if (userOk == 1) {
            if (pinOk == 1) printf("LOGIN_OK\\n");
            else printf("BAD_PIN\\n");
        } else {
            printf("ACCESS_DENIED\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Step through electricity bill slabs in order: bill the first 100 units, then the next 100, and finally any units above 200."
        },
        {
          id: "esc-u2-t3-q4",
          questionNumber: 4,
          unitId: "unit-2",
          topicId: "u2-t3",
          topicTitle: "if-else and Branching Statements",
          title: "Vowel, Consonant, Digit, or Symbol Classifier",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Read a single non-whitespace character `ch` and classify it cleanly without `<ctype.h>`: `VOWEL`, `CONSONANT`, `DIGIT`, or `SYMBOL`.",
          inputFormat: "Single character ch.",
          outputFormat: "VOWEL, CONSONANT, DIGIT, or SYMBOL",
          examples: [
            { input: "E", output: "VOWEL" },
            { input: "7", output: "DIGIT" }
          ],
          constraints: ["Printable ASCII character"],
          starterCode: `#include <stdio.h>

int main() {
    char ch;
    scanf(" %c", &ch);
    // Classify character using ASCII range branching
    
    return 0;
}
`,
          defaultInput: "E",
          testCases: [
            { id: "tc-u2-t3-q4-1", label: "Vowel E", stdin: "E", expectedStdout: "VOWEL" },
            { id: "tc-u2-t3-q4-2", label: "Consonant z", stdin: "z", expectedStdout: "CONSONANT" },
            { id: "tc-u2-t3-q4-3", label: "Digit 7", stdin: "7", expectedStdout: "DIGIT" },
            { id: "tc-u2-t3-q4-4", label: "Symbol #", stdin: "#", expectedStdout: "SYMBOL" }
          ],
          hints: ["Check letter range `('a'<=ch && ch<='z') || ('A'<=ch && ch<='Z')` first, then nested vowel check!"],
          sampleSolution: `#include <stdio.h>

int main() {
    char ch;
    if (scanf(" %c", &ch) == 1) {
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
            char lc = (ch >= 'A' && ch <= 'Z') ? (ch + 32) : ch;
            if (lc == 'a' || lc == 'e' || lc == 'i' || lc == 'o' || lc == 'u') printf("VOWEL\\n");
            else printf("CONSONANT\\n");
        } else if (ch >= '0' && ch <= '9') {
            printf("DIGIT\\n");
        } else {
            printf("SYMBOL\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Check boundaries from top to bottom cleanly using else if so each score falls into exactly one bracket."
        },
        {
          id: "esc-u2-t3-q5",
          questionNumber: 5,
          unitId: "unit-2",
          topicId: "u2-t3",
          topicTitle: "if-else and Branching Statements",
          title: "Tiered Electricity Tariff Calculator",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Calculate a domestic electricity bill from integer units `U` using progressive slab tiers:\n- First 100 units (1..100): ₹3/unit\n- Next 100 units (101..200): ₹5/unit\n- Above 200 units: ₹8/unit\nAdd flat ₹50 meter charge ONLY if `U > 0`.",
          inputFormat: "Non-negative integer units U.",
          outputFormat: "Bill=<total_rupees>",
          examples: [{ input: "250", output: "Bill=1250", explanation: "100*3 + 100*5 + 50*8 + 50 = 300+500+400+50 = 1250" }],
          constraints: ["0 <= U <= 10000"],
          starterCode: `#include <stdio.h>

int main() {
    int u;
    scanf("%d", &u);
    // Compute slab-wise progressive bill
    
    return 0;
}
`,
          defaultInput: "250",
          testCases: [
            { id: "tc-u2-t3-q5-1", label: "250 Units", stdin: "250", expectedStdout: "Bill=1250" },
            { id: "tc-u2-t3-q5-2", label: "150 Units", stdin: "150", expectedStdout: "Bill=600" },
            { id: "tc-u2-t3-q5-3", label: "0 Units", stdin: "0", expectedStdout: "Bill=0" }
          ],
          hints: ["Slab 3 applies ₹3 to the first 100 (`300`), ₹5 to the next 100 (`500`), and ₹8 only to `(u - 200)`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int u;
    if (scanf("%d", &u) == 1) {
        int bill = 0;
        if (u > 0) {
            if (u <= 100) bill = u * 3;
            else if (u <= 200) bill = 100 * 3 + (u - 100) * 5;
            else bill = 100 * 3 + 100 * 5 + (u - 200) * 8;
            bill += 50;
        }
        printf("Bill=%d\\n", bill);
    }
    return 0;
}
`,
          solutionExplanation:
            "Check age and membership rules step-by-step using if / else if to decide the correct ticket price.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int units;\n    printf(\"Enter electricity units used: \");\n    if (scanf(\"%d\", &units) != 1 || units < 0) {\n        printf(\"Please enter valid electricity units.\\n\");\n        return 1;\n    }\n\n    int totalBill = 0;\n    if (units > 0) {\n        if (units <= 100) totalBill = units * 3;\n        else if (units <= 200) totalBill = 100 * 3 + (units - 100) * 5;\n        else totalBill = 100 * 3 + 100 * 5 + (units - 200) * 8;\n        totalBill += 50; // Flat meter charge\n    }\n    printf(\"Units Consumed: %d\\n\", units);\n    printf(\"Total Electricity Bill: Rs %d\\n\", totalBill);\n    return 0;\n}\n"
        }
      ]
    },

    // =========================================================================
    // TOPIC 4: Switch Case (5 distinct questions)
    // =========================================================================
    {
      id: "u2-t4",
      topicNumber: 4,
      title: "Switch Case",
      summary:
        "Integral multi-way dispatch with `switch (expr)`, mandatory `break;` control, intentional case fallthrough grouping, and `default:` fallback.",
      questions: [
        {
          id: "esc-u2-t4-q1",
          questionNumber: 1,
          unitId: "unit-2",
          topicId: "u2-t4",
          topicTitle: "Switch Case",
          title: "Simple Arithmetic Menu With Switch Case",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Read two integers `a`, `b` and operator char `op` (`+`, `-`, `*`, `/`). Use `switch (op)` to output the integer result (or `DIV_ZERO` if `op == '/'` and `b == 0`, and `INVALID_OP` via `default:`).",
          inputFormat: "a op b (e.g. 12 * 4)",
          outputFormat: "Integer result, DIV_ZERO, or INVALID_OP",
          examples: [{ input: "12 * 4", output: "48" }],
          constraints: ["op is single char"],
          starterCode: `#include <stdio.h>

int main() {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);
    // Switch on op (+, -, *, /, default)
    
    return 0;
}
`,
          defaultInput: "12 * 4",
          testCases: [
            { id: "tc-u2-t4-q1-1", label: "Multiply", stdin: "12 * 4", expectedStdout: "48" },
            { id: "tc-u2-t4-q1-2", label: "Divide Zero", stdin: "10 / 0", expectedStdout: "DIV_ZERO" },
            { id: "tc-u2-t4-q1-3", label: "Unknown Op", stdin: "5 ^ 2", expectedStdout: "INVALID_OP" }
          ],
          hints: ["Always end every `case` block with `break;`!"],
          sampleSolution: `// switch jumps straight to the matching operator (+, -, *, /). Add break after every case so C stops after running the matched option.
#include <stdio.h>

int main() {
    int a, b;
    char op;
    // Read input values
    if (scanf("%d %c %d", &a, &op, &b) == 3) {
        switch (op) {
            case '+': printf("%d\\n", a + b); break;
            case '-': printf("%d\\n", a - b); break;
            case '*': printf("%d\\n", a * b); break;
            case '/':
                if (b == 0) printf("DIV_ZERO\\n");
                else printf("%d\\n", a / b);
                break;
            default: printf("INVALID_OP\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "switch jumps straight to the matching operator (+, -, *, /). Add break after every case so C stops after running the matched option.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int a, b;\n    char op;\n    printf(\"Enter calculation (example: 12 * 4): \");\n    if (scanf(\"%d %c %d\", &a, &op, &b) != 3) return 1;\n\n    switch (op) {\n        case '+': printf(\"Sum is: %d\\n\", a + b); break;\n        case '-': printf(\"Difference is: %d\\n\", a - b); break;\n        case '*': printf(\"Product is: %d\\n\", a * b); break;\n        case '/':\n            if (b == 0) printf(\"Cannot divide by zero.\\n\");\n            else printf(\"Quotient is: %d\\n\", a / b);\n            break;\n        default: printf(\"Unknown operator entered.\\n\");\n    }\n    return 0;\n}\n"
        },
        {
          id: "esc-u2-t4-q2",
          questionNumber: 2,
          unitId: "unit-2",
          topicId: "u2-t4",
          topicTitle: "Switch Case",
          title: "Fix Unintended Switch Fallthrough Missing break Bug",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter code prints BOTH `Two` AND `Three` AND `Other` when input is `2` because `break;` was omitted! Add missing `break;` statements so each day 1..3 prints strictly its own label.",
          inputFormat: "Integer day 1..3 (or other).",
          outputFormat: "Day1, Day2, Day3, or Other",
          examples: [{ input: "2", output: "Day2" }],
          constraints: ["1 <= day <= 7"],
          starterCode: `#include <stdio.h>

int main() {
    int d;
    scanf("%d", &d);
    switch (d) {
        case 1: printf("Day1\\n");
        case 2: printf("Day2\\n");
        case 3: printf("Day3\\n");
        default: printf("Other\\n");
    }
    return 0;
}
`,
          defaultInput: "2",
          testCases: [
            { id: "tc-u2-t4-q2-1", label: "Case 2", stdin: "2", expectedStdout: "Day2" },
            { id: "tc-u2-t4-q2-2", label: "Default", stdin: "6", expectedStdout: "Other" }
          ],
          hints: ["Add `break;` after each `case` `printf`."],
          sampleSolution: `// Without break, switch keeps falling down and running the next case too. Adding break at the end of each case fixes the bug.
#include <stdio.h>

int main() {
    int d;
    // Read input values
    if (scanf("%d", &d) == 1) {
        switch (d) {
            case 1: printf("Day1\\n"); break;
            case 2: printf("Day2\\n"); break;
            case 3: printf("Day3\\n"); break;
            default: printf("Other\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Without break, switch keeps falling down and running the next case too. Adding break at the end of each case fixes the bug."
        },
        {
          id: "esc-u2-t4-q3",
          questionNumber: 3,
          unitId: "unit-2",
          topicId: "u2-t4",
          topicTitle: "Switch Case",
          title: "Intentional Fallthrough: Days in a Month",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Use intentional case-grouping fallthrough in `switch (month)` (1..12) to print how many days that month has (`31`, `30`, or `28` for Feb—ignoring leap years, and `INVALID` outside 1..12).",
          inputFormat: "Integer month M.",
          outputFormat: "31, 30, 28, or INVALID",
          examples: [{ input: "4", output: "30" }],
          constraints: ["Group months sharing equal day counts via stacked case labels"],
          starterCode: `#include <stdio.h>

int main() {
    int m;
    scanf("%d", &m);
    // Stack cases for 31 days and 30 days using switch fallthrough
    
    return 0;
}
`,
          defaultInput: "4",
          testCases: [
            { id: "tc-u2-t4-q3-1", label: "April", stdin: "4", expectedStdout: "30" },
            { id: "tc-u2-t4-q3-2", label: "July", stdin: "7", expectedStdout: "31" },
            { id: "tc-u2-t4-q3-3", label: "Feb", stdin: "2", expectedStdout: "28" },
            { id: "tc-u2-t4-q3-4", label: "Invalid", stdin: "13", expectedStdout: "INVALID" }
          ],
          hints: ["`case 4: case 6: case 9: case 11: printf(\"30\\n\"); break;`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int m;
    if (scanf("%d", &m) == 1) {
        switch (m) {
            case 1: case 3: case 5: case 7: case 8: case 10: case 12:
                printf("31\\n"); break;
            case 4: case 6: case 9: case 11:
                printf("30\\n"); break;
            case 2:
                printf("28\\n"); break;
            default:
                printf("INVALID\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Stacking multiple case labels together (like case 1: case 3: ...) lets months with 31 days share the same code without repeating it."
        },
        {
          id: "esc-u2-t4-q4",
          questionNumber: 4,
          unitId: "unit-2",
          topicId: "u2-t4",
          topicTitle: "Switch Case",
          title: "Grade Band Dispatch via Score / 10 Trick",
          questionType: "output-prediction",
          difficulty: "Intermediate",
          problemDescription:
            "`switch` only accepts exact integer constants—not ranges like `case 90..100:` in standard C. Instead, divide integer score `s` (0..100) by `10` and `switch (s / 10)` so `10` and `9` -> `O`, `8` -> `A+`, `7` -> `A`, `6` -> `B`, `5` -> `C`, `4` -> `P`, and `0..3` -> `F`.",
          inputFormat: "Integer score S (0 to 100).",
          outputFormat: "Single grade code (O, A+, A, B, C, P, or F)",
          examples: [{ input: "86", output: "A+" }],
          constraints: ["0 <= S <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int s;
    scanf("%d", &s);
    // Switch on s / 10
    
    return 0;
}
`,
          defaultInput: "86",
          testCases: [
            { id: "tc-u2-t4-q4-1", label: "86 -> A+", stdin: "86", expectedStdout: "A+" },
            { id: "tc-u2-t4-q4-2", label: "100 -> O", stdin: "100", expectedStdout: "O" },
            { id: "tc-u2-t4-q4-3", label: "35 -> F", stdin: "35", expectedStdout: "F" }
          ],
          hints: ["`case 10: case 9: printf(\"O\\n\"); break;` merges 90..100 cleanly."],
          sampleSolution: `#include <stdio.h>

int main() {
    int s;
    if (scanf("%d", &s) == 1) {
        switch (s / 10) {
            case 10:
            case 9: printf("O\\n"); break;
            case 8: printf("A+\\n"); break;
            case 7: printf("A\\n"); break;
            case 6: printf("B\\n"); break;
            case 5: printf("C\\n"); break;
            case 4: printf("P\\n"); break;
            default: printf("F\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Dividing score by 10 turns 0..100 into simple integers 0..10 so switch can pick the matching letter grade cleanly."
        },
        {
          id: "esc-u2-t4-q5",
          questionNumber: 5,
          unitId: "unit-2",
          topicId: "u2-t4",
          topicTitle: "Switch Case",
          title: "Finite-State Vending Machine Controller",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "A campus vending kiosk holds fixed prices: Item `1` (Water ₹20), Item `2` (Coffee ₹35), Item `3` (Sandwich ₹60). Read item `code` and inserted `cash`: print `DISPENSED Change=<cash-price>` if code in 1..3 and cash >= price, `INSUFFICIENT` if cash < price, or `INVALID_ITEM` via `default`.",
          inputFormat: "Two integers: code and cash.",
          outputFormat: "DISPENSED Change=<amt>, INSUFFICIENT, or INVALID_ITEM",
          examples: [{ input: "2 50", output: "DISPENSED Change=15" }],
          constraints: ["0 <= cash <= 500"],
          starterCode: `#include <stdio.h>

int main() {
    int code, cash;
    scanf("%d %d", &code, &cash);
    // Look up price via switch(code), then check cash
    
    return 0;
}
`,
          defaultInput: "2 50",
          testCases: [
            { id: "tc-u2-t4-q5-1", label: "Coffee Paid", stdin: "2 50", expectedStdout: "DISPENSED Change=15" },
            { id: "tc-u2-t4-q5-2", label: "Short Cash", stdin: "3 40", expectedStdout: "INSUFFICIENT" },
            { id: "tc-u2-t4-q5-3", label: "Bad Code", stdin: "9 100", expectedStdout: "INVALID_ITEM" }
          ],
          hints: ["Assign `int price = -1;` inside `switch`, then handle checkout afterward."],
          sampleSolution: `#include <stdio.h>

int main() {
    int code, cash, price = -1;
    if (scanf("%d %d", &code, &cash) == 2) {
        switch (code) {
            case 1: price = 20; break;
            case 2: price = 35; break;
            case 3: price = 60; break;
            default: price = -1;
        }
        if (price < 0) printf("INVALID_ITEM\\n");
        else if (cash < price) printf("INSUFFICIENT\\n");
        else printf("DISPENSED Change=%d\\n", cash - price);
    }
    return 0;
}
`,
          solutionExplanation:
            "Use switch to look up the item price cleanly from its code, then check if enough money was inserted."
        }
      ]
    },

    // =========================================================================
    // TOPIC 5: For Loop (5 distinct questions)
    // =========================================================================
    {
      id: "u2-t5",
      topicNumber: 5,
      title: "For Loop",
      summary:
        "Counter-controlled `for (init; condition; step)` loops, step increments (`i += 2`), countdown loops (`i--`), and nested 2D pattern iteration.",
      questions: [
        {
          id: "esc-u2-t5-q1",
          questionNumber: 1,
          unitId: "unit-2",
          topicId: "u2-t5",
          topicTitle: "For Loop",
          title: "Print Multiplication Table Rows",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Given integer `N` and rows `K`, print the first `K` entries of `N`'s multiplication table cleanly formatted one per line (`N x i = product`).",
          inputFormat: "Two integers N and K.",
          outputFormat: "K lines formatted as `<N> x <i> = <N*i>`",
          examples: [{ input: "5 3", output: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15" }],
          constraints: ["1 <= K <= 20"],
          starterCode: `#include <stdio.h>

int main() {
    int n, k;
    scanf("%d %d", &n, &k);
    // Loop i from 1 to k
    
    return 0;
}
`,
          defaultInput: "5 3",
          testCases: [
            { id: "tc-u2-t5-q1-1", label: "5 x 1..3", stdin: "5 3", expectedStdout: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15" },
            { id: "tc-u2-t5-q1-2", label: "7 x 1", stdin: "7 1", expectedStdout: "7 x 1 = 7" }
          ],
          hints: ["Use `for (int i = 1; i <= k; i++)`."],
          sampleSolution: `// The for loop repeats i from 1 to k, printing one row of N x i = N*i on each step.
#include <stdio.h>

int main() {
    int n, k;
    // Read input values
    if (scanf("%d %d", &n, &k) == 2) {
        for (int i = 1; i <= k; i++) {
            printf("%d x %d = %d\\n", n, i, n * i);
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "The for loop repeats i from 1 to k, printing one row of N x i = N*i on each step.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int tableNum, rows;\n    printf(\"Enter table number and how many rows: \");\n    if (scanf(\"%d %d\", &tableNum, &rows) != 2) return 1;\n\n    printf(\"Multiplication table of %d:\\n\", tableNum);\n    for (int i = 1; i <= rows; i++) {\n        printf(\"%d x %d = %d\\n\", tableNum, i, tableNum * i);\n    }\n    return 0;\n}\n"
        },
        {
          id: "esc-u2-t5-q2",
          questionNumber: 2,
          unitId: "unit-2",
          topicId: "u2-t5",
          topicTitle: "For Loop",
          title: "Trace Multiple Variables in One For Loop",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "A single `for` loop header supports comma-separated expressions (`for (int i = 1, j = n; i <= n; i++, j--)`). Given N, loop simultaneously with ascending `i` and descending `j` and accumulate `sum += i * j` (`1*n + 2*(n-1) + ... + n*1`). Print `sum`.",
          inputFormat: "Positive integer N.",
          outputFormat: "Single integer sum.",
          examples: [{ input: "3", output: "10", explanation: "1*3 + 2*2 + 3*1 = 3 + 4 + 3 = 10" }],
          constraints: ["1 <= N <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    long long sum = 0;
    // Use comma operator inside for header for (i, j)
    
    printf("%lld\\n", sum);
    return 0;
}
`,
          defaultInput: "3",
          testCases: [
            { id: "tc-u2-t5-q2-1", label: "N = 3", stdin: "3", expectedStdout: "10" },
            { id: "tc-u2-t5-q2-2", label: "N = 5", stdin: "5", expectedStdout: "35" }
          ],
          hints: ["`for (int i = 1, j = n; i <= n; i++, j--) sum += (long long)i * j;`."],
          sampleSolution: `// A single for loop can update two variables together—such as one counting up from left and one counting down from right.
#include <stdio.h>

int main() {
    int n;
    long long sum = 0;
    // Read input values
    if (scanf("%d", &n) == 1) {
        for (int i = 1, j = n; i <= n; i++, j--) {
            sum += (long long)i * j;
        }
        printf("%lld\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "A single for loop can update two variables together—such as one counting up from left and one counting down from right."
        },
        {
          id: "esc-u2-t5-q3",
          questionNumber: 3,
          unitId: "unit-2",
          topicId: "u2-t5",
          topicTitle: "For Loop",
          title: "Nested For Loops: Right-Aligned Number Triangle",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Given height H (`1 <= H <= 10`), use nested `for` loops to print H rows where row `r` (`1..H`) prints ascending digits `1` to `r` with no extra trailing spaces.",
          inputFormat: "Integer H.",
          outputFormat: "H rows: row 1 prints `1`, row 2 prints `1 2`, etc.",
          examples: [{ input: "3", output: "1\n1 2\n1 2 3" }],
          constraints: ["1 <= H <= 10"],
          starterCode: `#include <stdio.h>

int main() {
    int h;
    scanf("%d", &h);
    // Outer loop r=1..h, inner loop c=1..r
    
    return 0;
}
`,
          defaultInput: "3",
          testCases: [
            { id: "tc-u2-t5-q3-1", label: "Height 3", stdin: "3", expectedStdout: "1\n1 2\n1 2 3" },
            { id: "tc-u2-t5-q3-2", label: "Height 1", stdin: "1", expectedStdout: "1" }
          ],
          hints: ["Print `printf(\"%s%d\", c > 1 ? \" \" : \"\", c);` inside the inner loop."],
          sampleSolution: `#include <stdio.h>

int main() {
    int h;
    if (scanf("%d", &h) == 1) {
        for (int r = 1; r <= h; r++) {
            for (int c = 1; c <= r; c++) {
                printf("%s%d", c > 1 ? " " : "", c);
            }
            printf("\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "The outer for loop moves row by row, while the inner for loop prints the numbers 1 through r across that row."
        },
        {
          id: "esc-u2-t5-q4",
          questionNumber: 4,
          unitId: "unit-2",
          topicId: "u2-t5",
          topicTitle: "For Loop",
          title: "Alternating Harmonic Series Using Loop Step",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Compute the alternating sum of N terms: `S = 1/1 - 1/2 + 1/3 - 1/4 + ... + (-1)^(N+1) * 1/N`. Print S rounded to 4 decimal places.",
          inputFormat: "Positive integer N.",
          outputFormat: "Single floating-point value (%.4f).",
          examples: [{ input: "2", output: "0.5000", explanation: "1.0 - 0.5 = 0.5000" }],
          constraints: ["1 <= N <= 10000"],
          starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    double sum = 0.0;
    // Loop i from 1 to n, add 1.0/i on odd i and subtract 1.0/i on even i
    
    printf("%.4f\\n", sum);
    return 0;
}
`,
          defaultInput: "2",
          testCases: [
            { id: "tc-u2-t5-q4-1", label: "2 Terms", stdin: "2", expectedStdout: "0.5000" },
            { id: "tc-u2-t5-q4-2", label: "4 Terms", stdin: "4", expectedStdout: "0.5833" }
          ],
          hints: ["Check `(i % 2 == 1)` to add vs subtract `1.0 / i`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int n;
    double sum = 0.0;
    if (scanf("%d", &n) == 1) {
        for (int i = 1; i <= n; i++) {
            if (i % 2 == 1) sum += 1.0 / i;
            else sum -= 1.0 / i;
        }
        printf("%.4f\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "Use 1.0 / i so C keeps decimals, adding when i is odd and subtracting when i is even."
        },
        {
          id: "esc-u2-t5-q5",
          questionNumber: 5,
          unitId: "unit-2",
          topicId: "u2-t5",
          topicTitle: "For Loop",
          title: "Compound Depreciation Asset Schedule",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "A lab workstation initially worth `V` rupees depreciates by `D%` annually at the end of each year for `Y` years (`value = value * (1.0 - D / 100.0)`). Use a `for` loop across years `1..Y` and output its residual value after Y years rounded to 2 decimal places.",
          inputFormat: "double V, double D, int Y.",
          outputFormat: "Residual=<2 decimals>",
          examples: [{ input: "10000 10 2", output: "Residual=8100.00" }],
          constraints: ["1 <= Y <= 50", "0 <= D <= 90"],
          starterCode: `#include <stdio.h>

int main() {
    double v, d;
    int y;
    scanf("%lf %lf %d", &v, &d, &y);
    // Apply yearly depreciation using a for loop
    
    return 0;
}
`,
          defaultInput: "10000 10 2",
          testCases: [
            { id: "tc-u2-t5-q5-1", label: "10000 at 10% x 2y", stdin: "10000 10 2", expectedStdout: "Residual=8100.00" },
            { id: "tc-u2-t5-q5-2", label: "5000 at 20% x 3y", stdin: "5000 20 3", expectedStdout: "Residual=2560.00" }
          ],
          hints: ["Update `v *= (1.0 - d / 100.0);` in each iteration of `for (int i = 0; i < y; i++)`."],
          sampleSolution: `#include <stdio.h>

int main() {
    double v, d;
    int y;
    if (scanf("%lf %lf %d", &v, &d, &y) == 3) {
        for (int i = 0; i < y; i++) {
            v *= (1.0 - d / 100.0);
        }
        printf("Residual=%.2f\\n", v);
    }
    return 0;
}
`,
          solutionExplanation:
            "Repeat one loop per year, multiplying the remaining value by (1 - rate / 100.0) each year."
        }
      ]
    },

    // =========================================================================
    // TOPIC 6: While Loop (5 distinct questions)
    // =========================================================================
    {
      id: "u2-t6",
      topicNumber: 6,
      title: "While Loop",
      summary:
        "Entry-controlled `while (condition)` loops for unknown iteration counts, sentinel stopping conditions, integer reversal, and palindrome checks.",
      questions: [
        {
          id: "esc-u2-t6-q1",
          questionNumber: 1,
          unitId: "unit-2",
          topicId: "u2-t6",
          topicTitle: "While Loop",
          title: "Reverse an Integer Using a While Loop",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Read a non-negative integer N and extract digits repeatedly using a `while` loop (`rev = rev * 10 + n % 10; n /= 10;`) to output its reversed integer value.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Single integer: reversed N.",
          examples: [
            { input: "1234", output: "4321" },
            { input: "1200", output: "21" }
          ],
          constraints: ["0 <= N <= 100000000"],
          starterCode: `#include <stdio.h>

int main() {
    long long n, rev = 0;
    scanf("%lld", &n);
    // Reverse digits while n > 0
    
    printf("%lld\\n", rev);
    return 0;
}
`,
          defaultInput: "1234",
          testCases: [
            { id: "tc-u2-t6-q1-1", label: "1234", stdin: "1234", expectedStdout: "4321" },
            { id: "tc-u2-t6-q1-2", label: "Trailing Zeros", stdin: "1200", expectedStdout: "21" },
            { id: "tc-u2-t6-q1-3", label: "Zero", stdin: "0", expectedStdout: "0" }
          ],
          hints: ["If `n == 0`, `while (n > 0)` simply skips and prints `rev = 0` cleanly!"],
          sampleSolution: `// Repeatedly take the last digit with n % 10, append it to rev = rev * 10 + digit, and drop the last digit using n /= 10 while n > 0.
#include <stdio.h>

int main() {
    long long n, rev = 0;
    // Read input values
    if (scanf("%lld", &n) == 1) {
        while (n > 0) {
            rev = rev * 10 + (n % 10);
            n /= 10;
        }
        printf("%lld\\n", rev);
    }
    return 0;
}
`,
          solutionExplanation:
            "Repeatedly take the last digit with n % 10, append it to rev = rev * 10 + digit, and drop the last digit using n /= 10 while n > 0."
        },
        {
          id: "esc-u2-t6-q2",
          questionNumber: 2,
          unitId: "unit-2",
          topicId: "u2-t6",
          topicTitle: "While Loop",
          title: "Fix Infinite While Loop Missing Progress Step",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter `while` loop intends to count integers from `1` up to `N`, sum only multiples of 3, and stop—but forgot to increment `i++` inside the loop, causing an infinite loop timeout! Fix the loop progress update.",
          inputFormat: "Positive integer N.",
          outputFormat: "Sum3=<sum>",
          examples: [{ input: "10", output: "Sum3=18", explanation: "3 + 6 + 9 = 18" }],
          constraints: ["1 <= N <= 10000"],
          starterCode: `#include <stdio.h>

int main() {
    int n, i = 1, sum = 0;
    scanf("%d", &n);
    while (i <= n) {
        if (i % 3 == 0) sum += i;
        // BUG: i is never updated -> infinite loop!
    }
    printf("Sum3=%d\\n", sum);
    return 0;
}
`,
          defaultInput: "10",
          testCases: [
            { id: "tc-u2-t6-q2-1", label: "Up to 10", stdin: "10", expectedStdout: "Sum3=18" },
            { id: "tc-u2-t6-q2-2", label: "Up to 2", stdin: "2", expectedStdout: "Sum3=0" }
          ],
          hints: ["Add `i++;` at the bottom inside the `while` block."],
          sampleSolution: `// Every while loop needs a step inside that moves closer to stopping (such as updating the counter or dividing n). Without it, the loop runs forever.
#include <stdio.h>

int main() {
    int n, i = 1, sum = 0;
    // Read input values
    if (scanf("%d", &n) == 1) {
        while (i <= n) {
            if (i % 3 == 0) sum += i;
            i++;
        }
        printf("Sum3=%d\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "Every while loop needs a step inside that moves closer to stopping (such as updating the counter or dividing n). Without it, the loop runs forever."
        },
        {
          id: "esc-u2-t6-q3",
          questionNumber: 3,
          unitId: "unit-2",
          topicId: "u2-t6",
          topicTitle: "While Loop",
          title: "Sentinel-Controlled Sum Until -1",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Read a sequence of exam scores using a sentinel `while` loop that stops immediately upon encountering `-1` (do NOT include `-1` in the sum or count). Output `Count=<n> Total=<sum>`.",
          inputFormat: "Integers ending with sentinel -1.",
          outputFormat: "Count=<n> Total=<sum>",
          examples: [{ input: "80 90 75 -1", output: "Count=3 Total=245" }],
          constraints: ["Always ends with -1"],
          starterCode: `#include <stdio.h>

int main() {
    int x, count = 0, total = 0;
    // Priming read + while (x != -1) sentinel pattern
    
    printf("Count=%d Total=%d\\n", count, total);
    return 0;
}
`,
          defaultInput: "80 90 75 -1",
          testCases: [
            { id: "tc-u2-t6-q3-1", label: "3 Scores", stdin: "80 90 75 -1", expectedStdout: "Count=3 Total=245" },
            { id: "tc-u2-t6-q3-2", label: "Immediate -1", stdin: "-1", expectedStdout: "Count=0 Total=0" }
          ],
          hints: ["Read `while (scanf(\"%d\", &x) == 1 && x != -1)`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int x, count = 0, total = 0;
    while (scanf("%d", &x) == 1 && x != -1) {
        count++;
        total += x;
    }
    printf("Count=%d Total=%d\\n", count, total);
    return 0;
}
`,
          solutionExplanation:
            "Keep reading numbers inside while, and stop immediately with break as soon as -1 appears."
        },
        {
          id: "esc-u2-t6-q4",
          questionNumber: 4,
          unitId: "unit-2",
          topicId: "u2-t6",
          topicTitle: "While Loop",
          title: "Decimal to Binary Bit-Length Counter (Collatz / Halving)",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Count how many binary bits are needed to represent positive integer N by repeatedly dividing `n /= 2` in a `while` loop (`N >= 1`). Note: `N = 0` needs `1` bit (`0`).",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Bits=<count>",
          examples: [
            { input: "13", output: "Bits=4", explanation: "13 in binary is 1101 -> 4 bits." }
          ],
          constraints: ["0 <= N <= 1000000000"],
          starterCode: `#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    // Halve n using while loop to find bit count
    
    return 0;
}
`,
          defaultInput: "13",
          testCases: [
            { id: "tc-u2-t6-q4-1", label: "13 -> 4 bits", stdin: "13", expectedStdout: "Bits=4" },
            { id: "tc-u2-t6-q4-2", label: "0 -> 1 bit", stdin: "0", expectedStdout: "Bits=1" },
            { id: "tc-u2-t6-q4-3", label: "256 -> 9 bits", stdin: "256", expectedStdout: "Bits=9" }
          ],
          hints: ["Handle `n == 0` specially (`bits = 1`), otherwise count iterations of `while (n > 0) { bits++; n /= 2; }`."],
          sampleSolution: `#include <stdio.h>

int main() {
    long long n;
    if (scanf("%lld", &n) == 1) {
        int bits = (n == 0) ? 1 : 0;
        while (n > 0) {
            bits++;
            n /= 2;
        }
        printf("Bits=%d\\n", bits);
    }
    return 0;
}
`,
          solutionExplanation:
            "Keep dividing by 2 and counting steps until n reaches 0; this counts how many binary bits the number needs."
        },
        {
          id: "esc-u2-t6-q5",
          questionNumber: 5,
          unitId: "unit-2",
          topicId: "u2-t6",
          topicTitle: "While Loop",
          title: "Armstrong Number Integrity Check",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "A 3-digit checksum ID is valid (Armstrong) if the sum of cubes of its digits equals the original number (e.g., `153 = 1^3 + 5^3 + 3^3`). Using a `while` loop preserving the original value in `orig`, print `VALID_ARMSTRONG` or `INVALID`.",
          inputFormat: "Positive integer N.",
          outputFormat: "VALID_ARMSTRONG or INVALID",
          examples: [
            { input: "153", output: "VALID_ARMSTRONG" },
            { input: "123", output: "INVALID" }
          ],
          constraints: ["100 <= N <= 999"],
          starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // Preserve orig, cube digits in while loop, compare against orig
    
    return 0;
}
`,
          defaultInput: "153",
          testCases: [
            { id: "tc-u2-t6-q5-1", label: "153 True", stdin: "153", expectedStdout: "VALID_ARMSTRONG" },
            { id: "tc-u2-t6-q5-2", label: "370 True", stdin: "370", expectedStdout: "VALID_ARMSTRONG" },
            { id: "tc-u2-t6-q5-3", label: "123 False", stdin: "123", expectedStdout: "INVALID" }
          ],
          hints: ["Save `int orig = n;` BEFORE mutating `n /= 10;` in the `while` loop!"],
          sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        int orig = n, sum = 0;
        while (n > 0) {
            int d = n % 10;
            sum += d * d * d;
            n /= 10;
        }
        printf("%s\\n", (sum == orig) ? "VALID_ARMSTRONG" : "INVALID");
    }
    return 0;
}
`,
          solutionExplanation:
            "Save the original number before modifying n in the while loop so you can compare the digit-cube sum back to the original value."
        }
      ]
    },

    // =========================================================================
    // TOPIC 7: Do-While Loop (5 distinct questions)
    // =========================================================================
    {
      id: "u2-t7",
      topicNumber: 7,
      title: "Do-While Loop",
      summary:
        "Exit-controlled `do { ... } while (cond);` loops guaranteeing at least 1 execution pass—ideal for zero-safe digit counting and interactive retry validation.",
      questions: [
        {
          id: "esc-u2-t7-q1",
          questionNumber: 1,
          unitId: "unit-2",
          topicId: "u2-t7",
          topicTitle: "Do-While Loop",
          title: "Zero-Safe Digit Counter via do-while",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "A naive `while (n > 0)` returns `0` digits when `n == 0`! Because `do { count++; n /= 10; } while (n > 0);` executes at least ONCE before testing `n > 0`, it reports `1` digit for `0` naturally. Implement this.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Digits=<count>",
          examples: [
            { input: "0", output: "Digits=1" },
            { input: "9081", output: "Digits=4" }
          ],
          constraints: ["0 <= N <= 1000000000"],
          starterCode: `#include <stdio.h>

int main() {
    long long n;
    int digits = 0;
    scanf("%lld", &n);
    // Use do-while loop (don't forget trailing semicolon!)
    
    printf("Digits=%d\\n", digits);
    return 0;
}
`,
          defaultInput: "0",
          testCases: [
            { id: "tc-u2-t7-q1-1", label: "Zero Case", stdin: "0", expectedStdout: "Digits=1" },
            { id: "tc-u2-t7-q1-2", label: "4 Digits", stdin: "9081", expectedStdout: "Digits=4" }
          ],
          hints: ["Notice `do { ... } while (n > 0);` MUST end with a `;` semicolon."],
          sampleSolution: `// do-while runs its body once before checking the condition, so even input 0 safely counts 1 digit without an extra if statement.
#include <stdio.h>

int main() {
    long long n;
    int digits = 0;
    // Read input values
    if (scanf("%lld", &n) == 1) {
        do {
            digits++;
            n /= 10;
        } while (n > 0);
        printf("Digits=%d\\n", digits);
    }
    return 0;
}
`,
          solutionExplanation:
            "do-while runs its body once before checking the condition, so even input 0 safely counts 1 digit without an extra if statement."
        },
        {
          id: "esc-u2-t7-q2",
          questionNumber: 2,
          unitId: "unit-2",
          topicId: "u2-t7",
          topicTitle: "Do-While Loop",
          title: "Predict Output When Condition Is Initially False",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Contrast `while` vs `do-while` when starting condition `start < 0` is already FALSE for positive `start`: run `do { runs++; start--; } while (start < 0);` and verify it runs once cleanly (`Runs=1`).",
          inputFormat: "Single integer start (e.g. 5 or -2).",
          outputFormat: "Runs=<count> End=<start>",
          examples: [
            { input: "5", output: "Runs=1 End=4" },
            { input: "-2", output: "Runs=2 End=-1", explanation: "Wait: if start < 0 decrements toward overflow if unbounded—use start++ so -2 -> -1 -> 0!" }
          ],
          constraints: ["-20 <= start <= 20"],
          starterCode: `#include <stdio.h>

int main() {
    int x, runs = 0;
    scanf("%d", &x);
    do {
        runs++;
        x++;
    } while (x < 0);
    // Print Runs and final x
    
    return 0;
}
`,
          defaultInput: "5",
          testCases: [
            { id: "tc-u2-t7-q2-1", label: "Initially False (5)", stdin: "5", expectedStdout: "Runs=1 End=6" },
            { id: "tc-u2-t7-q2-2", label: "Negative -2", stdin: "-2", expectedStdout: "Runs=2 End=0" }
          ],
          hints: ["Simply add `printf(\"Runs=%d End=%d\\n\", runs, x);` cleanly after the loop."],
          sampleSolution: `// Even when the while condition is false at the start, a do-while loop always executes its body at least 1 time.
#include <stdio.h>

int main() {
    int x, runs = 0;
    // Read input values
    if (scanf("%d", &x) == 1) {
        do {
            runs++;
            x++;
        } while (x < 0);
        printf("Runs=%d End=%d\\n", runs, x);
    }
    return 0;
}
`,
          solutionExplanation:
            "Even when the while condition is false at the start, a do-while loop always executes its body at least 1 time."
        },
        {
          id: "esc-u2-t7-q3",
          questionNumber: 3,
          unitId: "unit-2",
          topicId: "u2-t7",
          topicTitle: "Do-While Loop",
          title: "Fix Missing Trailing Semicolon Syntax Error",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "A classic syntax mistake in `do { ... } while (cond)` is omitting the semicolon `;` after `while (...)`. Fix the starter code so it computes the product of inputs until `0` is entered (`1` or more positive values before `0`).",
          inputFormat: "Non-zero integers terminated by 0.",
          outputFormat: "Product=<long long value>",
          examples: [{ input: "2 5 3 0", output: "Product=30" }],
          constraints: ["At least one non-zero integer precedes 0"],
          starterCode: `#include <stdio.h>

int main() {
    int v;
    long long prod = 1;
    do {
        if (scanf("%d", &v) != 1) break;
        if (v != 0) prod *= v;
    } while (v != 0) // COMPILE ERROR: missing trailing semicolon!
    printf("Product=%lld\\n", prod);
    return 0;
}
`,
          defaultInput: "2 5 3 0",
          testCases: [
            { id: "tc-u2-t7-q3-1", label: "2 * 5 * 3", stdin: "2 5 3 0", expectedStdout: "Product=30" },
            { id: "tc-u2-t7-q3-2", label: "Single Item 7", stdin: "7 0", expectedStdout: "Product=7" }
          ],
          hints: ["Add `;` right after `while (v != 0)`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int v = 0;
    long long prod = 1;
    do {
        if (scanf("%d", &v) != 1) break;
        if (v != 0) prod *= v;
    } while (v != 0);
    printf("Product=%lld\\n", prod);
    return 0;
}
`,
          solutionExplanation:
            "Remember that do { ... } while (condition); must always end with a semicolon after the closing parenthesis."
        },
        {
          id: "esc-u2-t7-q4",
          questionNumber: 4,
          unitId: "unit-2",
          topicId: "u2-t7",
          topicTitle: "Do-While Loop",
          title: "Digital Root via Nested do-while Reduction",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "The Digital Root repeatedly sums a number's digits until strictly ONE digit (`< 10`) remains (e.g., `9875 -> 29 -> 11 -> 2`). Implement this using `do { ... } while (n >= 10);`.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Single-digit root.",
          examples: [{ input: "9875", output: "2" }],
          constraints: ["0 <= N <= 1000000000"],
          starterCode: `#include <stdio.h>

int main() {
    long long n;
    scanf("%lld", &n);
    // Repeatedly replace n with its digit sum inside do-while
    
    printf("%lld\\n", n);
    return 0;
}
`,
          defaultInput: "9875",
          testCases: [
            { id: "tc-u2-t7-q4-1", label: "9875 -> 2", stdin: "9875", expectedStdout: "2" },
            { id: "tc-u2-t7-q4-2", label: "Single Digit 8", stdin: "8", expectedStdout: "8" }
          ],
          hints: ["Inside `do { long long s = 0; while (n > 0) { s += n % 10; n /= 10; } n = s; } while (n >= 10);`."],
          sampleSolution: `#include <stdio.h>

int main() {
    long long n;
    if (scanf("%lld", &n) == 1) {
        do {
            long long s = 0;
            while (n > 0) {
                s += n % 10;
                n /= 10;
            }
            n = s;
        } while (n >= 10);
        printf("%lld\\n", n);
    }
    return 0;
}
`,
          solutionExplanation:
            "Keep adding digits inside an inner loop, and repeat in an outer do-while loop until the total shrinks down to a single digit (< 10)."
        },
        {
          id: "esc-u2-t7-q5",
          questionNumber: 5,
          unitId: "unit-2",
          topicId: "u2-t7",
          topicTitle: "Do-While Loop",
          title: "Bounded Input Retry & Audit Logger",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Menu systems use `do-while` to skip invalid entries until a valid option `1..3` arrives. Read integers until an entry falls in `1..3` (or EOF), count total rejected attempts, and print `Accepted=<val> Rejected=<count>` (or `NONE` if input stream ends without any valid entry).",
          inputFormat: "Whitespace-separated integer attempts.",
          outputFormat: "Accepted=<1..3> Rejected=<count> or NONE",
          examples: [{ input: "-1 0 9 2", output: "Accepted=2 Rejected=3" }],
          constraints: ["1..100 tokens"],
          starterCode: `#include <stdio.h>

int main() {
    int choice = -1, rejected = 0, accepted = -1;
    // Read attempts cleanly using do-while until 1 <= choice <= 3
    
    return 0;
}
`,
          defaultInput: "-1 0 9 2",
          testCases: [
            { id: "tc-u2-t7-q5-1", label: "3 Invalid Then 2", stdin: "-1 0 9 2", expectedStdout: "Accepted=2 Rejected=3" },
            { id: "tc-u2-t7-q5-2", label: "Immediate Valid 1", stdin: "1", expectedStdout: "Accepted=1 Rejected=0" },
            { id: "tc-u2-t7-q5-3", label: "All Invalid", stdin: "5 6", expectedStdout: "NONE" }
          ],
          hints: ["Check `if (scanf(\"%d\", &choice) != 1) break;` inside `do { ... } while (...)`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int choice = 0, rejected = 0, accepted = -1;
    do {
        if (scanf("%d", &choice) != 1) break;
        if (choice >= 1 && choice <= 3) {
            accepted = choice;
            break;
        }
        rejected++;
    } while (1);

    if (accepted != -1) printf("Accepted=%d Rejected=%d\\n", accepted, rejected);
    else printf("NONE\\n");
    return 0;
}
`,
          solutionExplanation:
            "do-while reads the user's choice first and keeps asking again while the input stays outside the valid range."
        }
      ]
    },

    // =========================================================================
    // TOPIC 8: Conditional and Branching Problem Solving (5 distinct questions)
    // =========================================================================
    {
      id: "u2-t8",
      topicNumber: 8,
      title: "Conditional and Branching Problem Solving",
      summary:
        "Integrating `if-else`, `switch`, `break`/`continue`, loops, and numeric invariants to solve classic engineering & exam logic problems.",
      questions: [
        {
          id: "esc-u2-t8-q1",
          questionNumber: 1,
          unitId: "unit-2",
          topicId: "u2-t8",
          topicTitle: "Conditional and Branching Problem Solving",
          title: "Triangle Validity & Type Classifier",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Given 3 positive integer side lengths `a, b, c`, first verify the triangle inequality (`a + b > c && a + c > b && b + c > a`). If invalid print `INVALID`, else classify into `EQUILATERAL`, `ISOSCELES`, or `SCALENE`.",
          inputFormat: "Three positive integers a b c.",
          outputFormat: "INVALID, EQUILATERAL, ISOSCELES, or SCALENE",
          examples: [
            { input: "3 4 5", output: "SCALENE" },
            { input: "1 2 10", output: "INVALID" }
          ],
          constraints: ["1 <= a, b, c <= 10000"],
          starterCode: `#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    // Validate triangle inequality before checking side equality
    
    return 0;
}
`,
          defaultInput: "3 4 5",
          testCases: [
            { id: "tc-u2-t8-q1-1", label: "3-4-5 Scalene", stdin: "3 4 5", expectedStdout: "SCALENE" },
            { id: "tc-u2-t8-q1-2", label: "Degenerate Invalid", stdin: "1 2 10", expectedStdout: "INVALID" },
            { id: "tc-u2-t8-q1-3", label: "Isosceles", stdin: "5 5 8", expectedStdout: "ISOSCELES" }
          ],
          hints: ["Remember to test ALL 3 pairs in triangle inequality, then check `a == b && b == c` before checking two-side equality."],
          sampleSolution: `// First test if any two sides fail the triangle rule (a + b <= c) for INVALID. Otherwise compare side lengths to print EQUILATERAL, ISOSCELES, or SCALENE.
#include <stdio.h>

int main() {
    int a, b, c;
    // Read input values
    if (scanf("%d %d %d", &a, &b, &c) == 3) {
        if (a + b <= c || a + c <= b || b + c <= a) printf("INVALID\\n");
        else if (a == b && b == c) printf("EQUILATERAL\\n");
        else if (a == b || b == c || a == c) printf("ISOSCELES\\n");
        else printf("SCALENE\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "First test if any two sides fail the triangle rule (a + b <= c) for INVALID. Otherwise compare side lengths to print EQUILATERAL, ISOSCELES, or SCALENE."
        },
        {
          id: "esc-u2-t8-q2",
          questionNumber: 2,
          unitId: "unit-2",
          topicId: "u2-t8",
          topicTitle: "Conditional and Branching Problem Solving",
          title: "Predict break vs continue Output in Loops",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Write a loop from `i = 1` to `N` that uses `continue;` to skip every multiple of 3 AND uses `break;` to halt immediately if `i` reaches `10`. Sum all remaining processed values of `i`.",
          inputFormat: "Positive integer N.",
          outputFormat: "Sum=<value>",
          examples: [{ input: "15", output: "Sum=27", explanation: "Processes 1, 2, (skip 3), 4, 5, (skip 6), 7, 8, (skip 9), breaks at 10 -> 1+2+4+5+7+8 = 27." }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        // break at 10, continue if i % 3 == 0
    }
    printf("Sum=%d\\n", sum);
    return 0;
}
`,
          defaultInput: "15",
          testCases: [
            { id: "tc-u2-t8-q2-1", label: "N = 15 (breaks at 10)", stdin: "15", expectedStdout: "Sum=27" },
            { id: "tc-u2-t8-q2-2", label: "N = 5", stdin: "5", expectedStdout: "Sum=12" }
          ],
          hints: ["Check `if (i == 10) break;` and `if (i % 3 == 0) continue;` before `sum += i;`."],
          sampleSolution: `// continue skips the rest of the current loop turn and jumps to the next step, while break exits the whole loop immediately.
#include <stdio.h>

int main() {
    int n, sum = 0;
    // Read input values
    if (scanf("%d", &n) == 1) {
        for (int i = 1; i <= n; i++) {
            if (i == 10) break;
            if (i % 3 == 0) continue;
            sum += i;
        }
        printf("Sum=%d\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "continue skips the rest of the current loop turn and jumps to the next step, while break exits the whole loop immediately."
        },
        {
          id: "esc-u2-t8-q3",
          questionNumber: 3,
          unitId: "unit-2",
          topicId: "u2-t8",
          topicTitle: "Conditional and Branching Problem Solving",
          title: "Cartesian Quadrant & Axis Locator",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Given integer point coordinates `(x, y)`, output `ORIGIN`, `X_AXIS`, `Y_AXIS`, `Q1`, `Q2`, `Q3`, or `Q4`.",
          inputFormat: "Two integers x and y.",
          outputFormat: "Exact location label.",
          examples: [
            { input: "-3 4", output: "Q2" },
            { input: "0 5", output: "Y_AXIS" }
          ],
          constraints: ["-10000 <= x, y <= 10000"],
          starterCode: `#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    // Handle Origin and Axes first before Quadrants
    
    return 0;
}
`,
          defaultInput: "-3 4",
          testCases: [
            { id: "tc-u2-t8-q3-1", label: "Q2", stdin: "-3 4", expectedStdout: "Q2" },
            { id: "tc-u2-t8-q3-2", label: "Y Axis", stdin: "0 5", expectedStdout: "Y_AXIS" },
            { id: "tc-u2-t8-q3-3", label: "Origin", stdin: "0 0", expectedStdout: "ORIGIN" }
          ],
          hints: ["Check `x == 0 && y == 0` first, then single-zero axes, then strict `>`/`<` quadrants."],
          sampleSolution: `#include <stdio.h>

int main() {
    int x, y;
    if (scanf("%d %d", &x, &y) == 2) {
        if (x == 0 && y == 0) printf("ORIGIN\\n");
        else if (y == 0) printf("X_AXIS\\n");
        else if (x == 0) printf("Y_AXIS\\n");
        else if (x > 0 && y > 0) printf("Q1\\n");
        else if (x < 0 && y > 0) printf("Q2\\n");
        else if (x < 0 && y < 0) printf("Q3\\n");
        else printf("Q4\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Check x == 0 and y == 0 before checking signs so Origin, X-Axis, and Y-Axis are detected correctly before quadrants."
        },
        {
          id: "esc-u2-t8-q4",
          questionNumber: 4,
          unitId: "unit-2",
          topicId: "u2-t8",
          topicTitle: "Conditional and Branching Problem Solving",
          title: "Quadratic Equation Discriminant & Root Classifier",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "For `ax^2 + bx + c = 0` (`a != 0`), compute `D = b*b - 4*a*c`. Output `REAL_DISTINCT` if `D > 0`, `REAL_EQUAL` if `D == 0`, or `COMPLEX` if `D < 0`.",
          inputFormat: "Three integers a, b, c (a != 0).",
          outputFormat: "REAL_DISTINCT, REAL_EQUAL, or COMPLEX",
          examples: [
            { input: "1 -4 4", output: "REAL_EQUAL" },
            { input: "1 2 5", output: "COMPLEX" }
          ],
          constraints: ["a != 0", "-1000 <= a, b, c <= 1000"],
          starterCode: `#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    // Compute discriminant D and classify roots
    
    return 0;
}
`,
          defaultInput: "1 -4 4",
          testCases: [
            { id: "tc-u2-t8-q4-1", label: "Equal Roots", stdin: "1 -4 4", expectedStdout: "REAL_EQUAL" },
            { id: "tc-u2-t8-q4-2", label: "Complex Roots", stdin: "1 2 5", expectedStdout: "COMPLEX" },
            { id: "tc-u2-t8-q4-3", label: "Distinct Real", stdin: "1 -5 6", expectedStdout: "REAL_DISTINCT" }
          ],
          hints: ["Use `long long d = (long long)b * b - 4LL * a * c;`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) == 3) {
        long long d = (long long)b * b - 4LL * a * c;
        if (d > 0) printf("REAL_DISTINCT\\n");
        else if (d == 0) printf("REAL_EQUAL\\n");
        else printf("COMPLEX\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Calculate discriminant D = b*b - 4*a*c first. Its sign tells you whether roots are real and distinct, equal, or complex."
        },
        {
          id: "esc-u2-t8-q5",
          questionNumber: 5,
          unitId: "unit-2",
          topicId: "u2-t8",
          topicTitle: "Conditional and Branching Problem Solving",
          title: "Smart Traffic Fine & License Point Simulator",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Evaluate N speeding sensors sequentially until N sensors end OR demerit points reach >= 12 (license suspended -> `break` early!). Given `speedLimit`, `N`, and `N` speeds: excess `1..20` km/h adds `2` points & ₹500 fine; excess `> 20` adds `5` points & ₹1500 fine; excess `<= 0` adds nothing. Output `Fine=<total> Points=<pts> Status=<ACTIVE or SUSPENDED>`.",
          inputFormat: "Line 1: speedLimit N\nLine 2: N speeds.",
          outputFormat: "Fine=<total> Points=<pts> Status=<ACTIVE/SUSPENDED>",
          examples: [{ input: "60 3\n90 95 70", output: "Fine=3500 Points=12 Status=SUSPENDED" }],
          constraints: ["1 <= N <= 50"],
          starterCode: `#include <stdio.h>

int main() {
    int limit, n, spd, fine = 0, pts = 0;
    scanf("%d %d", &limit, &n);
    // Process up to n sensors, break immediately when pts >= 12
    
    return 0;
}
`,
          defaultInput: "60 3\n90 95 70",
          testCases: [
            { id: "tc-u2-t8-q5-1", label: "Suspended Early", stdin: "60 3\n90 95 95", expectedStdout: "Fine=4500 Points=15 Status=SUSPENDED" },
            { id: "tc-u2-t8-q5-2", label: "Active Minor Fine", stdin: "60 2\n55 75", expectedStdout: "Fine=500 Points=2 Status=ACTIVE" }
          ],
          hints: ["Break out of the loop only AFTER checking `if (pts >= 12) break;`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int limit, n, spd, fine = 0, pts = 0;
    if (scanf("%d %d", &limit, &n) == 2) {
        for (int i = 0; i < n; i++) {
            scanf("%d", &spd);
            int over = spd - limit;
            if (over > 20) { fine += 1500; pts += 5; }
            else if (over > 0) { fine += 500; pts += 2; }
            if (pts >= 12) break;
        }
        printf("Fine=%d Points=%d Status=%s\\n",
               fine, pts, (pts >= 12) ? "SUSPENDED" : "ACTIVE");
    }
    return 0;
}
`,
          solutionExplanation:
            "Loop through each recorded violation, add the matching fine and penalty points, and stop early if the license gets suspended."
        }
      ]
    }
  ]
};

import { TutorialSectionGroup } from "@/data/codelab/tutorialTypes";
import { cExercises } from "@/data/codelab/cExercises";
import { cUniversitySyllabusExercises } from "@/data/codelab/cUniversitySyllabus";

export const cTutorialSections: TutorialSectionGroup[] = [
  {
    id: "c-basics",
    title: "C Tutorial",
    topics: [
      {
        slug: "introduction",
        title: "C Introduction",
        shortLabel: "Introduction",
        sectionTitle: "C Tutorial",
        heroSummary:
          "C is a fast, foundational systems programming language created in 1972. Nearly every modern operating system, compiler, and embedded controller builds on C concepts.",
        conceptExplanation: [
          "Every C program begins executing from the main() function and ends when main() returns 0.",
          "Understanding C builds rock-solid intuition for memory, loops, functions, and how Python and C++ work under the hood."
        ],
        syntaxHeading: "Minimal C Program Structure",
        syntaxSnippet: `#include <stdio.h>

int main() {
    printf("Hello, KRE8ECH!\\n");
    return 0;
}`,
        example: {
          title: "Your First C Program",
          description: "Includes <stdio.h> and prints a line using printf().",
          code: `#include <stdio.h>

int main() {
    printf("Welcome to KRE8ECH CodeLab!\\n");
    return 0;
}`,
          output: "Welcome to KRE8ECH CodeLab!"
        },
        importantNotes: [
          "Every statement in C must end with a semicolon (;).",
          "Keep return 0; at the end of main() to signal successful completion."
        ],
        questionRefs: [
          { source: "skill", id: "c-intro" },
          { source: "university", id: "uni-q01" }
        ]
      },
      {
        slug: "getting-started",
        title: "C Getting Started",
        shortLabel: "Getting Started",
        sectionTitle: "C Tutorial",
        heroSummary:
          "Learn the compile-and-run workflow: write readable C source code, compile cleanly with zero warnings, and test interactively inside the terminal.",
        conceptExplanation: [
          "Unlike interpreted languages, C source code is translated into machine code before execution.",
          "Our built-in KRE8ECH terminal compiles your code directly in the browser sandbox and pauses cleanly whenever scanf() asks for input."
        ],
        syntaxHeading: "Interactive Read & Print Flow",
        syntaxSnippet: `#include <stdio.h>

int main() {
    int age;
    scanf("%d", &age);
    printf("Your Age is: %d\\n", age);
    return 0;
}`,
        example: {
          title: "Interactive Greeting Demo",
          description: "Prompts for age, pauses in the terminal for input, then prints the result.",
          code: `#include <stdio.h>

int main() {
    int age;
    printf("Enter your age: ");
    scanf("%d", &age);
    printf("Your Age is: %d\\n", age);
    return 0;
}`,
          input: "18",
          output: "Enter your age: 18\nYour Age is: 18"
        },
        importantNotes: [
          "Always include & before numeric variables inside scanf().",
          "Forgetting <stdio.h> causes undeclared warnings for printf and scanf."
        ],
        questionRefs: [
          { source: "demo", id: "demo-age" },
          { source: "university", id: "uni-q01" }
        ]
      },
      {
        slug: "syntax",
        title: "C Syntax",
        shortLabel: "Syntax",
        sectionTitle: "C Tutorial",
        heroSummary:
          "C syntax defines how headers, curly braces, statements, and semicolons fit together so the GCC compiler understands your logic.",
        conceptExplanation: [
          "Curly braces { } group statements belonging to a function, loop, or condition.",
          "C is case-sensitive: main and Main are completely different identifiers."
        ],
        syntaxHeading: "Header + Block Syntax",
        syntaxSnippet: `#include <stdio.h>   // Header inclusion

int main(void) {     // Entry function
    printf("Line 1\\n");
    return 0;        // Exit status
}`,
        example: {
          title: "Multiple Statements in main()",
          description: "Prints three neatly separated lines using \\n.",
          code: `#include <stdio.h>

int main(void) {
    printf("Step 1: Write C code\\n");
    printf("Step 2: Compile cleanly\\n");
    printf("Step 3: Verify output\\n");
    return 0;
}`,
          output: "Step 1: Write C code\nStep 2: Compile cleanly\nStep 3: Verify output"
        },
        importantNotes: [
          "Never omit closing quotes \" or closing braces }.",
          "Use consistent indentation so nested blocks stay easy to debug."
        ],
        questionRefs: [
          { source: "university", id: "uni-q01" },
          { source: "demo", id: "demo-compile-error" }
        ]
      },
      {
        slug: "output",
        title: "C Output (printf)",
        shortLabel: "Output",
        sectionTitle: "C Tutorial",
        heroSummary:
          "Use printf() along with format specifiers like %d, %f, %c, and %s to display formatted values in the terminal.",
        conceptExplanation: [
          "printf() does not add a newline automatically — include \\n whenever you want to move to the next line.",
          "Match every format specifier (%d for int, %.2f for float/double) carefully with the matching variable type."
        ],
        syntaxHeading: "Format Specifiers in printf()",
        syntaxSnippet: `int score = 95;
double avg = 88.75;
printf("Score: %d, Avg: %.2f\\n", score, avg);`,
        example: {
          title: "Formatted Output Example",
          description: "Prints text, integer, and fixed-precision decimal output.",
          code: `#include <stdio.h>

int main() {
    int items = 4;
    double total = 199.5;
    printf("Items: %d | Total: %.2f\\n", items, total);
    return 0;
}`,
          output: "Items: 4 | Total: 199.50"
        },
        importantNotes: [
          "Using %d with a float causes undefined output — always match types.",
          "In judge-graded problems, match spacing and newlines exactly as specified."
        ],
        questionRefs: [
          { source: "university", id: "uni-q02" },
          { source: "demo", id: "demo-currency-notes" }
        ]
      },
      {
        slug: "comments",
        title: "C Comments",
        shortLabel: "Comments",
        sectionTitle: "C Tutorial",
        heroSummary:
          "Comments explain why a piece of code exists without affecting compiled output. Use // for single lines and /* ... */ for multi-line notes.",
        conceptExplanation: [
          "The C compiler strips comments completely before generating machine code.",
          "Good comments explain non-obvious constraints, units, or edge cases."
        ],
        syntaxHeading: "Single-Line & Multi-Line Comments",
        syntaxSnippet: `// Single-line comment explaining the next line
int rate = 5;

/* Multi-line comment
   spanning multiple lines */`,
        example: {
          title: "Annotated Program",
          description: "Shows clean comments explaining formula variables.",
          code: `#include <stdio.h>

int main() {
    // Store length and width in centimeters
    int length = 12;
    int width = 5;

    /* Compute rectangle perimeter cleanly */
    int perimeter = 2 * (length + width);
    printf("Perimeter: %d\\n", perimeter);
    return 0;
}`,
          output: "Perimeter: 34"
        },
        importantNotes: [
          "Avoid nesting /* ... */ comments inside another /* ... */ block.",
          "Keep comments accurate whenever you update the logic below them."
        ],
        questionRefs: [
          { source: "skill", id: "c-variables" },
          { source: "university", id: "uni-q03" }
        ]
      },
      {
        slug: "variables",
        title: "C Variables",
        shortLabel: "Variables",
        sectionTitle: "C Tutorial",
        heroSummary:
          "Variables are named memory boxes that store numbers, characters, or addresses while your program runs.",
        conceptExplanation: [
          "You must declare a variable's type before assigning or reading into it.",
          "Choose meaningful names like totalMarks or interestRate instead of vague single letters."
        ],
        syntaxHeading: "Declaring & Initializing Variables",
        syntaxSnippet: `int count = 10;
float price = 49.95f;
char grade = 'A';`,
        example: {
          title: "Swapping Two Variables",
          description: "Uses a temporary variable temp so neither value is lost.",
          code: `#include <stdio.h>

int main() {
    int a = 10, b = 25;
    int temp = a;
    a = b;
    b = temp;
    printf("Swapped: a = %d, b = %d\\n", a, b);
    return 0;
}`,
          output: "Swapped: a = 25, b = 10"
        },
        importantNotes: [
          "Always initialize local variables before reading them (uninitialized variables contain garbage values).",
          "Variable names cannot start with digits or match reserved C keywords like int or return."
        ],
        questionRefs: [
          { source: "skill", id: "c-variables" },
          { source: "university", id: "uni-q03" }
        ]
      },
      {
        slug: "data-types",
        title: "C Data Types",
        shortLabel: "Data Types",
        sectionTitle: "C Tutorial",
        heroSummary:
          "C data types decide how much memory a variable uses and how operations behave on it: int, long long, float, double, and char.",
        conceptExplanation: [
          "Integer division drops decimals (5 / 2 == 2), whereas double arithmetic keeps fractional accuracy.",
          "Use long long (%lld) when numbers can exceed 2 billion."
        ],
        syntaxHeading: "Common C Types & Sizes",
        syntaxSnippet: `int id = 101;
long long population = 1400000000LL;
double ratio = 5.0 / 2.0; // 2.500000
char symbol = 'K';`,
        example: {
          title: "Preventing Integer Truncation",
          description: "Cast an int to double before dividing to preserve decimals.",
          code: `#include <stdio.h>

int main() {
    int p = 1000, r = 5, t = 2;
    double si = (p * r * t) / 100.0;
    printf("Simple Interest: %.2f\\n", si);
    return 0;
}`,
          output: "Simple Interest: 100.00"
        },
        importantNotes: [
          "Dividing two ints discards the fractional part before storing in a double.",
          "Single characters use single quotes ('A'); strings use double quotes (\"A\")."
        ],
        questionRefs: [
          { source: "university", id: "uni-q04" },
          { source: "skill", id: "c-variables" }
        ]
      },
      {
        slug: "constants",
        title: "C Constants & Macros",
        shortLabel: "Constants",
        sectionTitle: "C Tutorial",
        heroSummary:
          "Use const variables or #define symbolic constants for values that must never change during program execution.",
        conceptExplanation: [
          "const enforces read-only protection inside the compiler with proper type checking.",
          "#define performs text substitution during preprocessing before compilation begins."
        ],
        syntaxHeading: "Using #define and const",
        syntaxSnippet: `#define PI 3.14159
const int MAX_MARKS = 100;`,
        example: {
          title: "Celsius to Fahrenheit Macro",
          description: "Uses a #define formula macro safely wrapped in parentheses.",
          code: `#include <stdio.h>
#define C_TO_F(c) (((c) * 9.0 / 5.0) + 32.0)

int main() {
    double c = 37.0;
    printf("Fahrenheit: %.2f\\n", C_TO_F(c));
    return 0;
}`,
          output: "Fahrenheit: 98.60"
        },
        importantNotes: [
          "Never put a semicolon at the end of a #define line.",
          "Wrap macro parameters in parentheses to avoid operator precedence bugs."
        ],
        questionRefs: [
          { source: "university", id: "uni-q05" }
        ]
      },
      {
        slug: "input",
        title: "C User Input (scanf & fgets)",
        shortLabel: "Input",
        sectionTitle: "C Tutorial",
        heroSummary:
          "Read numbers and text cleanly from the user with scanf() and fgets() inside our live interactive terminal.",
        conceptExplanation: [
          "scanf() reads formatted values separated by whitespace and needs the address operator (&) for scalar variables.",
          "fgets() safely reads a full line including spaces without risking buffer overflow."
        ],
        syntaxHeading: "Reading Numbers vs Lines",
        syntaxSnippet: `int n;
scanf("%d", &n);

char line[100];
fgets(line, sizeof(line), stdin);`,
        example: {
          title: "Two-Input Interactive Demo",
          description: "Reads two integers interactively from stdin.",
          code: `#include <stdio.h>

int main() {
    int a, b;
    printf("Enter two integers: ");
    scanf("%d %d", &a, &b);
    printf("Sum is: %d\\n", a + b);
    return 0;
}`,
          input: "14 26",
          output: "Enter two integers: 14 26\nSum is: 40"
        },
        importantNotes: [
          "Check return values of scanf() in robust programs.",
          "When mixing scanf(\"%d\", &n) followed by fgets(), consume the leftover newline first."
        ],
        questionRefs: [
          { source: "skill", id: "c-io" },
          { source: "demo", id: "demo-multiline-profile" }
        ]
      },
      {
        slug: "operators",
        title: "C Operators",
        shortLabel: "Operators",
        sectionTitle: "C Tutorial",
        heroSummary:
          "Perform arithmetic (+, -, *, /, %), comparisons (==, !=, <, >), and logical checks (&&, ||, !) with predictable precedence.",
        conceptExplanation: [
          "Multiplication, division, and modulo have higher precedence than addition and subtraction.",
          "Use parentheses whenever an expression mixes multiple operators so intent stays unmistakable."
        ],
        syntaxHeading: "Arithmetic & Logical Operators",
        syntaxSnippet: `int rem = 17 % 5;           // 2
int valid = (age >= 18 && marks >= 40);`,
        example: {
          title: "All Four Arithmetic Operations",
          description: "Computes sum, difference, product, and quotient.",
          code: `#include <stdio.h>

int main() {
    int a = 24, b = 6;
    printf("Sum: %d\\nDiff: %d\\nProd: %d\\nDiv: %d\\n", a + b, a - b, a * b, a / b);
    return 0;
}`,
          output: "Sum: 30\nDiff: 18\nProd: 144\nDiv: 4"
        },
        importantNotes: [
          "Never confuse = (assignment) with == (equality comparison).",
          "Modulo % only works on integer types, never float or double."
        ],
        questionRefs: [
          { source: "skill", id: "c-operators" },
          { source: "university", id: "uni-q02" },
          { source: "demo", id: "demo-two-numbers" }
        ]
      }
    ]
  },
  {
    id: "c-control-flow",
    title: "Control Flow",
    topics: [
      {
        slug: "if-else",
        title: "C If ... Else",
        shortLabel: "If Else",
        sectionTitle: "Control Flow",
        heroSummary:
          "Make decisions in C using if, else if, else, and nested conditions based on boolean expressions.",
        conceptExplanation: [
          "An if block executes only when its condition evaluates to non-zero (true).",
          "Chain conditions cleanly with else if so only the first matching branch runs."
        ],
        syntaxHeading: "Multi-Branch if / else if / else",
        syntaxSnippet: `if (score >= 90) {
    printf("Grade A\\n");
} else if (score >= 75) {
    printf("Grade B\\n");
} else {
    printf("Keep practicing\\n");
}`,
        example: {
          title: "Even or Odd Classifier",
          description: "Checks remainder modulo 2 cleanly.",
          code: `#include <stdio.h>

int main() {
    int n = 42;
    if (n % 2 == 0) printf("%d is Even\\n", n);
    else printf("%d is Odd\\n", n);
    return 0;
}`,
          output: "42 is Even"
        },
        importantNotes: [
          "Always test boundary values like 0, negative numbers, and leap-year edge cases (1900 vs 2000)."
        ],
        questionRefs: [
          { source: "skill", id: "c-conditionals" },
          { source: "university", id: "uni-q06" },
          { source: "university", id: "uni-q08" },
          { source: "university", id: "uni-q09" },
          { source: "skill", id: "c-sb-grade-slab" }
        ]
      },
      {
        slug: "switch",
        title: "C Switch Statement",
        shortLabel: "Switch",
        sectionTitle: "Control Flow",
        heroSummary:
          "Use switch-case to cleanly match an integer or char expression against constant case labels.",
        conceptExplanation: [
          "Every case should end with break; unless fall-through is explicitly desired.",
          "Include a default: case to handle unexpected input gracefully."
        ],
        syntaxHeading: "switch-case Pattern",
        syntaxSnippet: `switch (op) {
    case '+': printf("%d\\n", a + b); break;
    case '-': printf("%d\\n", a - b); break;
    default:  printf("Invalid operator\\n");
}`,
        example: {
          title: "Simple Switch Calculator",
          description: "Evaluates +, -, *, or / using switch.",
          code: `#include <stdio.h>

int main() {
    char op = '*';
    int a = 7, b = 6;
    switch (op) {
        case '+': printf("%d\\n", a + b); break;
        case '-': printf("%d\\n", a - b); break;
        case '*': printf("%d\\n", a * b); break;
        default: printf("Unknown\\n");
    }
    return 0;
}`,
          output: "42"
        },
        importantNotes: [
          "switch only supports integer and character types (never float, double, or strings)."
        ],
        questionRefs: [
          { source: "university", id: "uni-q07" },
          { source: "university", id: "uni-q10" }
        ]
      },
      {
        slug: "while-loop",
        title: "C While & Do-While Loops",
        shortLabel: "While Loop",
        sectionTitle: "Control Flow",
        heroSummary:
          "Repeat statements while a condition holds true, or guarantee at least one pass using do-while.",
        conceptExplanation: [
          "while checks the condition before entering the loop; ideal for digit extraction or sentinel-controlled input.",
          "do-while runs the body once before testing the condition — standard for interactive menus."
        ],
        syntaxHeading: "while vs do-while",
        syntaxSnippet: `while (n > 0) {
    sum += n % 10;
    n /= 10;
}

do {
    // runs at least once
} while (choice != 0);`,
        example: {
          title: "Digit Sum with while",
          description: "Extracts digits right to left using % 10 and / 10.",
          code: `#include <stdio.h>

int main() {
    int n = 456, sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    printf("Digit sum: %d\\n", sum);
    return 0;
}`,
          output: "Digit sum: 15"
        },
        importantNotes: [
          "Always update the loop variable inside while so you don't trigger an infinite loop."
        ],
        questionRefs: [
          { source: "university", id: "uni-q14" },
          { source: "university", id: "uni-q15" },
          { source: "university", id: "uni-q16" }
        ]
      },
      {
        slug: "for-loop",
        title: "C For Loop",
        shortLabel: "For Loop",
        sectionTitle: "Control Flow",
        heroSummary:
          "Use for loops when you know the start, stop condition, and step update up front — perfect for counting, sums, and nested grids.",
        conceptExplanation: [
          "A for header combines initialization, test condition, and increment cleanly in one line.",
          "Nest a second for loop inside to traverse rows and columns or search prime divisors."
        ],
        syntaxHeading: "Standard & Nested for Loops",
        syntaxSnippet: `for (int i = 1; i <= n; i++) {
    sum += i;
}`,
        example: {
          title: "Sum of First 10 Numbers",
          description: "Accumulates integers 1 through 10 cleanly.",
          code: `#include <stdio.h>

int main() {
    int sum = 0;
    for (int i = 1; i <= 10; i++) {
        sum += i;
    }
    printf("Sum 1..10 = %d\\n", sum);
    return 0;
}`,
          output: "Sum 1..10 = 55"
        },
        importantNotes: [
          "Watch out for off-by-one bugs (`i < n` vs `i <= n`) when indexing 0-based arrays."
        ],
        questionRefs: [
          { source: "skill", id: "c-loops" },
          { source: "university", id: "uni-q11" },
          { source: "university", id: "uni-q12" },
          { source: "university", id: "uni-q13" },
          { source: "skill", id: "c-sb-digit-sum" }
        ]
      },
      {
        slug: "break-continue",
        title: "C Break and Continue",
        shortLabel: "Break and Continue",
        sectionTitle: "Control Flow",
        heroSummary:
          "Control loop execution dynamically: break exits the enclosing loop immediately, while continue skips straight to the next iteration.",
        conceptExplanation: [
          "Use break to stop scanning as soon as a factor or target item is found.",
          "Use continue to skip invalid or unwanted entries (like skipping negative numbers or odd numbers)."
        ],
        syntaxHeading: "break & continue Control",
        syntaxSnippet: `for (int i = 1; i <= 10; i++) {
    if (i % 2 != 0) continue; // skip odds
    if (i > 6) break;         // stop past 6
    printf("%d ", i);
}`,
        example: {
          title: "Even Numbers Until 6",
          description: "Skips odd numbers with continue and stops past 6 with break.",
          code: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 10; i++) {
        if (i % 2 != 0) continue;
        if (i > 6) break;
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
          output: "2 4 6"
        },
        importantNotes: [
          "In nested loops, break exits only the innermost enclosing loop."
        ],
        questionRefs: [
          { source: "university", id: "uni-q15" },
          { source: "university", id: "uni-q13" }
        ]
      }
    ]
  },
  {
    id: "c-data-functions",
    title: "Data & Functions",
    topics: [
      {
        slug: "arrays",
        title: "C Arrays (1D & 2D Matrices)",
        shortLabel: "Arrays",
        sectionTitle: "Data & Functions",
        heroSummary:
          "Arrays store fixed-size collections of elements of the same type in contiguous memory, indexed from 0 to n - 1.",
        conceptExplanation: [
          "1D arrays hold linear lists like marks; 2D arrays represent tables and matrices using row and column indices.",
          "C does not check array bounds at runtime — always guard indices between 0 and n - 1."
        ],
        syntaxHeading: "1D Array & 2D Matrix Declaration",
        syntaxSnippet: `int marks[5] = {80, 85, 90, 75, 95};
int matrix[2][2] = {{1, 2}, {3, 4}};`,
        example: {
          title: "Array Sum Example",
          description: "Loops over 5 elements to calculate total marks.",
          code: `#include <stdio.h>

int main() {
    int a[5] = {10, 20, 30, 40, 50};
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += a[i];
    printf("Array Sum: %d\\n", sum);
    return 0;
}`,
          output: "Array Sum: 150"
        },
        importantNotes: [
          "Accessing index `n` on a size-`n` array is undefined behavior."
        ],
        questionRefs: [
          { source: "skill", id: "c-arrays" },
          { source: "university", id: "uni-q17" },
          { source: "skill", id: "c-sb-matrix-transpose" },
          { source: "demo", id: "demo-arrays" }
        ]
      },
      {
        slug: "strings",
        title: "C Strings",
        shortLabel: "Strings",
        sectionTitle: "Data & Functions",
        heroSummary:
          "In C, strings are null-terminated character arrays ending with '\\0'. Use <string.h> helpers like strlen, strcmp, and strcpy safely.",
        conceptExplanation: [
          "Every string of k characters needs at least k + 1 bytes of space to store the trailing '\\0' terminator.",
          "Use strcmp(a, b) == 0 to compare strings — `a == b` only compares memory addresses."
        ],
        syntaxHeading: "Null-Terminated Char Arrays",
        syntaxSnippet: `#include <string.h>
char word[20] = "KRE8ECH";
size_t len = strlen(word); // 7`,
        example: {
          title: "Count Characters Manually",
          description: "Walks until '\\0' without calling external helpers.",
          code: `#include <stdio.h>

int main() {
    char name[] = "CodeLab";
    int len = 0;
    while (name[len] != '\\0') len++;
    printf("Length of %s: %d\\n", name, len);
    return 0;
}`,
          output: "Length of CodeLab: 7"
        },
        importantNotes: [
          "Never forget space for '\\0' when allocating character buffers."
        ],
        questionRefs: [
          { source: "skill", id: "c-strings" },
          { source: "skill", id: "c-sb-palindrome-str" },
          { source: "demo", id: "demo-string-name" }
        ]
      },
      {
        slug: "functions",
        title: "C Functions",
        shortLabel: "Functions",
        sectionTitle: "Data & Functions",
        heroSummary:
          "Break large problems into small, reusable functions with clear parameters and return types.",
        conceptExplanation: [
          "By default, C uses Call by Value — passing a copy of each argument so the caller's variable stays unchanged.",
          "To let a function modify the caller's variables, pass pointers instead."
        ],
        syntaxHeading: "Function Declaration & Definition",
        syntaxSnippet: `int maxOfTwo(int x, int y) {
    return (x > y) ? x : y;
}`,
        example: {
          title: "Reusable Helper Function",
          description: "Calls add(a, b) from main().",
          code: `#include <stdio.h>

int add(int x, int y) { return x + y; }

int main() {
    printf("add(12, 8) = %d\\n", add(12, 8));
    return 0;
}`,
          output: "add(12, 8) = 20"
        },
        importantNotes: [
          "Declare functions above main() (or add a prototype) so the compiler knows their parameter types."
        ],
        questionRefs: [
          { source: "skill", id: "c-functions" },
          { source: "university", id: "uni-q18" }
        ]
      },
      {
        slug: "recursion",
        title: "C Recursion",
        shortLabel: "Recursion",
        sectionTitle: "Data & Functions",
        heroSummary:
          "A recursive function solves a problem by breaking it down into smaller calls to itself until reaching a clear base case.",
        conceptExplanation: [
          "Every recursive function MUST have a base case that returns directly without calling itself.",
          "Without a reaching base case, recursion overflows the call stack."
        ],
        syntaxHeading: "Base Case + Recursive Step",
        syntaxSnippet: `long long fact(int n) {
    if (n <= 1) return 1;      // base case
    return n * fact(n - 1);    // smaller subproblem
}`,
        example: {
          title: "Recursive Factorial",
          description: "Computes 5! cleanly via self-calls.",
          code: `#include <stdio.h>

long long fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main() {
    printf("5! = %lld\\n", fact(5));
    return 0;
}`,
          output: "5! = 120"
        },
        importantNotes: [
          "Iterative loops are often faster for Fibonacci unless recursion uses memoization."
        ],
        questionRefs: [
          { source: "skill", id: "c-recursion" },
          { source: "demo", id: "demo-fact-fib" }
        ]
      }
    ]
  },
  {
    id: "c-memory-advanced",
    title: "Memory & Advanced C",
    topics: [
      {
        slug: "pointers",
        title: "C Pointers & Dynamic Memory",
        shortLabel: "Pointers",
        sectionTitle: "Memory & Advanced C",
        heroSummary:
          "Pointers store memory addresses. Master `&` (address-of), `*` (dereference), pointer arithmetic, and malloc()/free().",
        conceptExplanation: [
          "`int *p = &x;` stores x's address inside p; `*p` reads or modifies x directly through that address.",
          "Dynamic memory via `malloc()` and `free()` lets arrays grow dynamically at runtime."
        ],
        syntaxHeading: "Address-Of & Dereference",
        syntaxSnippet: `int x = 10;
int *ptr = &x;
*ptr = 25; // updates x directly to 25`,
        example: {
          title: "Swap via Pointers",
          description: "Modifies both variables in main() through their addresses.",
          code: `#include <stdio.h>

void swap(int *x, int *y) {
    int tmp = *x;
    *x = *y;
    *y = tmp;
}

int main() {
    int a = 5, b = 9;
    swap(&a, &b);
    printf("a = %d, b = %d\\n", a, b);
    return 0;
}`,
          output: "a = 9, b = 5"
        },
        importantNotes: [
          "Always initialize pointers (or set to NULL) before dereferencing.",
          "Pair every malloc() call with free() when memory is no longer needed."
        ],
        questionRefs: [
          { source: "skill", id: "c-pointers" },
          { source: "skill", id: "c-malloc" },
          { source: "skill", id: "c-adv-pointers" },
          { source: "skill", id: "c-ds" },
          { source: "skill", id: "c-sb-output-pred-ptr" },
          { source: "demo", id: "demo-pointers" }
        ]
      },
      {
        slug: "structures",
        title: "C Structures (struct)",
        shortLabel: "Structures",
        sectionTitle: "Memory & Advanced C",
        heroSummary:
          "Use struct to bundle related variables of different types — like student name, roll number, and GPA — into one custom record.",
        conceptExplanation: [
          "Access members of a struct variable using dot (`.`), and members via a struct pointer using arrow (`->`)."
        ],
        syntaxHeading: "Defining & Using struct",
        syntaxSnippet: `struct Student {
    char name[40];
    int marks;
};`,
        example: {
          title: "Student Record Struct",
          description: "Stores and prints structured student fields.",
          code: `#include <stdio.h>

struct Student {
    char name[32];
    int score;
};

int main() {
    struct Student s = {"Riya", 94};
    printf("%s scored %d\\n", s.name, s.score);
    return 0;
}`,
          output: "Riya scored 94"
        },
        importantNotes: [
          "Don't forget the trailing semicolon after the closing brace of a struct definition."
        ],
        questionRefs: [
          { source: "skill", id: "c-structures" },
          { source: "demo", id: "demo-structures-files" }
        ]
      },
      {
        slug: "file-handling",
        title: "C File Handling",
        shortLabel: "File Handling",
        sectionTitle: "Memory & Advanced C",
        heroSummary:
          "Read and write persistent files using FILE* streams with fopen(), fprintf(), fscanf(), fgets(), and fclose().",
        conceptExplanation: [
          "Always check `if (fp == NULL)` after fopen() in case the file could not be opened.",
          "Always call `fclose(fp)` before exiting or reopening a file for reading."
        ],
        syntaxHeading: "Safe File Write & Read",
        syntaxSnippet: `FILE *fp = fopen("data.txt", "w");
if (fp != NULL) {
    fprintf(fp, "KRE8ECH\\n");
    fclose(fp);
}`,
        example: {
          title: "Write & Read Back File",
          description: "Writes text to a file inside the sandbox VFS and reads it back.",
          code: `#include <stdio.h>

int main() {
    FILE *fp = fopen("note.txt", "w");
    if (fp) {
        fprintf(fp, "Saved in C!\\n");
        fclose(fp);
    }
    fp = fopen("note.txt", "r");
    if (fp) {
        char buf[64];
        if (fgets(buf, sizeof(buf), fp)) printf("%s", buf);
        fclose(fp);
    }
    return 0;
}`,
          output: "Saved in C!"
        },
        importantNotes: [
          "Opening with \"w\" overwrites existing content; use \"a\" to append."
        ],
        questionRefs: [
          { source: "skill", id: "c-file-handling" },
          { source: "demo", id: "demo-structures-files" }
        ]
      },
      {
        slug: "preprocessor-directives",
        title: "C Preprocessor Directives",
        shortLabel: "Preprocessor Directives",
        sectionTitle: "Memory & Advanced C",
        heroSummary:
          "Preprocessor lines start with `#` (`#include`, `#define`, `#if`, `#ifdef`) and transform code right before the compiler runs.",
        conceptExplanation: [
          "Conditional compilation (`#if DEBUG == 1 ... #endif`) lets you enable debug logs during development and compile them out for release builds."
        ],
        syntaxHeading: "Conditional Compilation Guard",
        syntaxSnippet: `#ifndef DEBUG
#define DEBUG 0
#endif

#if DEBUG == 1
    printf("[DEBUG] Trace active\\n");
#endif`,
        example: {
          title: "Toggleable Debug Logging",
          description: "Prints extra diagnostics only when DEBUG is 1.",
          code: `#include <stdio.h>
#define DEBUG 1

int main() {
#if DEBUG == 1
    printf("[DEBUG] Checking result...\\n");
#endif
    printf("Final Value: 42\\n");
    return 0;
}`,
          output: "[DEBUG] Checking result...\nFinal Value: 42"
        },
        importantNotes: [
          "#ifndef checks whether a macro was not already passed via `-DDEBUG=0`."
        ],
        questionRefs: [
          { source: "university", id: "uni-q19" },
          { source: "skill", id: "c-sb-debug-offbyone" },
          { source: "demo", id: "demo-compile-error" }
        ]
      }
    ]
  },
  {
    id: "c-practice-tracks",
    title: "Practice Sets",
    topics: [
      {
        slug: "university-syllabus",
        title: "C University Syllabus Practice (All 19)",
        shortLabel: "University Syllabus Practice",
        sectionTitle: "Practice Sets",
        heroSummary:
          "Complete sequential collection of all 19 University Syllabus C programs across Units 1–6 — test each problem directly in the full-width editor below.",
        conceptExplanation: [
          "Covers Fundamentals, Decision Making, Loops, Matrices, Functions, and Preprocessor Directives in exact syllabus order.",
          "Passing all sample and hidden test cases marks each problem Completed in your student profile."
        ],
        syntaxHeading: "Quick Tip for Judge Evaluation",
        syntaxSnippet: `// Keep output clean — print only the exact asked format
printf("%d\\n", answer);`,
        example: {
          title: "Starter Check (#1 Hello World)",
          description: "Quick sanity test in C.",
          code: `#include <stdio.h>

int main() {
    printf("Hello World\\n");
    return 0;
}`,
          output: "Hello World"
        },
        importantNotes: [
          "Select any question from #1 to #19 below to practice it directly without leaving this workspace."
        ],
        questionRefs: cUniversitySyllabusExercises.map((e) => ({
          source: "university" as const,
          id: e.id
        }))
      },
      {
        slug: "skill-builder",
        title: "C Skill Builder Practice (All 22)",
        shortLabel: "Skill Builder Practice",
        sectionTitle: "Practice Sets",
        heroSummary:
          "22 curated Easy, Medium, and Hard exercises testing logic building, pointers, memory allocation, debugging, and data structures.",
        conceptExplanation: [
          "Builds real problem-solving speed with sample and hidden edge cases.",
          "All existing progress and saved code IDs remain 100% preserved."
        ],
        syntaxHeading: "Debugging Reminder",
        syntaxSnippet: `// Always initialize accumulators and check edge inputs like n == 0`,
        example: {
          title: "Digit Sum Edge Check",
          description: "Handles negative numbers cleanly.",
          code: `#include <stdio.h>

int main() {
    int n = -245, s = 0;
    if (n < 0) n = -n;
    while (n > 0) { s += n % 10; n /= 10; }
    printf("%d\\n", s);
    return 0;
}`,
          output: "11"
        },
        importantNotes: [
          "Switch freely between any of the 22 exercises using the selector right below."
        ],
        questionRefs: cExercises.map((e) => ({
          source: "skill" as const,
          id: e.id
        }))
      }
    ]
  }
];

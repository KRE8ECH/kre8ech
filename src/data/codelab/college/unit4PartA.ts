import { CollegeTopic } from "@/types/codelab";

export const unit4TopicsPartA: CollegeTopic[] = [
  // =========================================================================
  // TOPIC 1: Introduction to Pointers (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t1",
    topicNumber: 1,
    title: "Introduction to Pointers",
    summary:
      "Memory addresses (`&`), dereferencing indirection (`*`), `NULL` pointers, and pointer byte size invariants across data types.",
    questions: [
      {
        id: "esc-u4-t1-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t1",
        topicTitle: "Introduction to Pointers",
        title: "Verify Address Equivalence Between &x and Pointer p",
        questionType: "conceptual",
        difficulty: "Beginner",
        problemDescription:
          "Given integer `x`, declare `int *p = &x;`. Verify programmatically inside C that `(p == &x)` evaluates to True (`1`) and `*p == x` holds, then print `SameAddr=1 Deref=<*p>`.",
        inputFormat: "Single integer x.",
        outputFormat: "SameAddr=1 Deref=<x>",
        examples: [{ input: "42", output: "SameAddr=1 Deref=42" }],
        constraints: ["-100000 <= x <= 100000"],
        starterCode: `#include <stdio.h>

int main() {
    int x;
    scanf("%d", &x);
    // Point p at &x and verify (p == &x) and *p
    
    return 0;
}
`,
          defaultInput: "42",
          testCases: [
            { id: "tc-u4-t1-q1-1", label: "x = 42", stdin: "42", expectedStdout: "SameAddr=1 Deref=42" },
            { id: "tc-u4-t1-q1-2", label: "x = -7", stdin: "-7", expectedStdout: "SameAddr=1 Deref=-7" }
          ],
          hints: ["`int *p = &x; printf(\"SameAddr=%d Deref=%d\\n\", (p == &x), *p);`."],
          sampleSolution: `// A pointer stores the memory address of a variable (&x). Comparing p == &x prints 1 (true), and *p reads x's value.
#include <stdio.h>

int main() {
    int x;
    // Read input values
    if (scanf("%d", &x) == 1) {
        int *p = &x;
        printf("SameAddr=%d Deref=%d\\n", (p == &x) ? 1 : 0, *p);
    }
    return 0;
}
`,
          solutionExplanation:
            "A pointer stores the memory address of a variable (&x). Comparing p == &x prints 1 (true), and *p reads x's value.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int value;\n    printf(\"Enter a whole number: \");\n    if (scanf(\"%d\", &value) != 1) return 1;\n\n    int *ptr = &value;\n    printf(\"Variable value is: %d\\n\", value);\n    printf(\"Value read via pointer (*ptr) is: %d\\n\", *ptr);\n    printf(\"Both point to the same location? %s\\n\", (ptr == &value) ? \"Yes\" : \"No\");\n    return 0;\n}\n"
      },
      {
        id: "esc-u4-t1-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t1",
        topicTitle: "Introduction to Pointers",
        title: "Predict Uniform Pointer Sizes Across Different Pointee Types",
        questionType: "output-prediction",
        difficulty: "Beginner",
        problemDescription:
          "While `char`, `int`, and `double` occupy 1, 4, and 8 bytes respectively, pointers (`char *`, `int *`, `double *`) ALL hold memory addresses of identical architecture width (`8` bytes on 64-bit)! Use `sizeof()` to print `sizeof(char*)=<v> sizeof(int*)=<v> sizeof(double*)=<v>`.",
        inputFormat: "No input required.",
        outputFormat: "char*=8 int*=8 double*=8",
        examples: [{ input: "(none)", output: "char*=8 int*=8 double*=8" }],
        constraints: ["Use sizeof(char *), sizeof(int *), sizeof(double *)"],
        starterCode: `#include <stdio.h>

int main() {
    // Print sizeof(char *), sizeof(int *), sizeof(double *)
    
    return 0;
}
`,
        defaultInput: "",
        testCases: [
          { id: "tc-u4-t1-q2-1", label: "Pointer Sizes", stdin: "", expectedStdout: "char*=8 int*=8 double*=8" }
        ],
        hints: ["Use `%zu` for `sizeof(...)` values."],
        sampleSolution: `// Every pointer holds a memory address, so char *, int *, and double * all take the exact same size (8 bytes on 64-bit systems).
#include <stdio.h>

int main() {
    printf("char*=%zu int*=%zu double*=%zu\\n",
           sizeof(char *), sizeof(int *), sizeof(double *));
    return 0;
}
`,
        solutionExplanation:
          "Every pointer holds a memory address, so char *, int *, and double * all take the exact same size (8 bytes on 64-bit systems)."
      },
      {
        id: "esc-u4-t1-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t1",
        topicTitle: "Introduction to Pointers",
        title: "Fix Null Pointer Dereference Crash (SIGSEGV Guard)",
        questionType: "error-fix",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Dereferencing `NULL` immediately crashes C programs with Segmentation Fault! The starter code sets `int *ptr = NULL;` when input `n == 0` and recklessly prints `*ptr` anyway. Guard `if (ptr != NULL)` safely!",
        inputFormat: "Single integer n.",
        outputFormat: "Value=<n> if n != 0, else NULL_SAFE",
        examples: [
          { input: "0", output: "NULL_SAFE" },
          { input: "25", output: "Value=25" }
        ],
        constraints: ["Never dereference NULL"],
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int *ptr = (n == 0) ? NULL : &n;
    // BUG: dereferencing ptr when ptr == NULL crashes with SIGSEGV!
    printf("Value=%d\\n", *ptr);
    return 0;
}
`,
        defaultInput: "0",
        testCases: [
          { id: "tc-u4-t1-q3-1", label: "Null Case", stdin: "0", expectedStdout: "NULL_SAFE" },
          { id: "tc-u4-t1-q3-2", label: "Valid Ptr", stdin: "25", expectedStdout: "Value=25" }
        ],
        hints: ["Check `if (ptr != NULL) printf(\"Value=%d\\n\", *ptr); else printf(\"NULL_SAFE\\n\");`."],
        sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        int *ptr = (n == 0) ? NULL : &n;
        if (ptr != NULL) printf("Value=%d\\n", *ptr);
        else printf("NULL_SAFE\\n");
    }
    return 0;
}
`,
        solutionExplanation:
          "Reading *p when p is NULL crashes the program. Set p = NULL when empty and always test if (p != NULL) before using *p."
      },
      {
        id: "esc-u4-t1-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t1",
        topicTitle: "Introduction to Pointers",
        title: "Aliasing Two Pointers to the Same Variable",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Point BOTH `int *p1 = &x;` and `int *p2 = &x;` at `x`. Add `a` via `*p1 += a;` and multiply by `b` via `*p2 *= b;`. Print `x`, `*p1`, and `*p2` to observe shared aliasing.",
        inputFormat: "Three integers x, a, b.",
        outputFormat: "x=<val> p1=<val> p2=<val>",
        examples: [{ input: "5 3 2", output: "x=16 p1=16 p2=16", explanation: "(5 + 3) * 2 = 16 visible via x, *p1, and *p2" }],
        constraints: ["-100 <= x, a, b <= 100"],
        starterCode: `#include <stdio.h>

int main() {
    int x, a, b;
    scanf("%d %d %d", &x, &a, &b);
    int *p1 = &x, *p2 = &x;
    // Update *p1 and *p2 sequentially
    
    printf("x=%d p1=%d p2=%d\\n", x, *p1, *p2);
    return 0;
}
`,
        defaultInput: "5 3 2",
        testCases: [
          { id: "tc-u4-t1-q4-1", label: "5 +3 *2", stdin: "5 3 2", expectedStdout: "x=16 p1=16 p2=16" },
          { id: "tc-u4-t1-q4-2", label: "0 +10 *0", stdin: "0 10 0", expectedStdout: "x=0 p1=0 p2=0" }
        ],
        hints: ["`*p1 += a; *p2 *= b;` both mutate the same underlying `x` cell."],
        sampleSolution: `#include <stdio.h>

int main() {
    int x, a, b;
    if (scanf("%d %d %d", &x, &a, &b) == 3) {
        int *p1 = &x, *p2 = &x;
        *p1 += a;
        *p2 *= b;
        printf("x=%d p1=%d p2=%d\\n", x, *p1, *p2);
    }
    return 0;
}
`,
        solutionExplanation:
          "When two pointers p1 and p2 hold &x, changing *p1 or *p2 changes the exact same variable x."
      },
      {
        id: "esc-u4-t1-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t1",
        topicTitle: "Introduction to Pointers",
        title: "Dynamic Target Switching Between Two Sensors",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "A telemetry logger keeps ONE active pointer `int *activeSensor` pointing to either `sensorA` or `sensorB`. Given initial `sensorA`, `sensorB`, selection (`1` or `2`), and calibration delta `D`: aim `activeSensor` at the chosen sensor, apply `*activeSensor += D`, and output final values of both sensors.",
        inputFormat: "sensorA sensorB select(1/2) deltaD",
        outputFormat: "A=<valA> B=<valB>",
        examples: [{ input: "100 200 2 15", output: "A=100 B=215" }],
        constraints: ["select in {1, 2}"],
        starterCode: `#include <stdio.h>

int main() {
    int a, b, sel, d;
    scanf("%d %d %d %d", &a, &b, &sel, &d);
    int *activeSensor = NULL;
    // Aim activeSensor at &a or &b based on sel, then add delta d via *activeSensor
    
    printf("A=%d B=%d\\n", a, b);
    return 0;
}
`,
        defaultInput: "100 200 2 15",
        testCases: [
          { id: "tc-u4-t1-q5-1", label: "Adjust Sensor B", stdin: "100 200 2 15", expectedStdout: "A=100 B=215" },
          { id: "tc-u4-t1-q5-2", label: "Adjust Sensor A", stdin: "50 90 1 -10", expectedStdout: "A=40 B=90" }
        ],
        hints: ["`activeSensor = (sel == 1) ? &a : &b; if (activeSensor) *activeSensor += d;`."],
        sampleSolution: `#include <stdio.h>

int main() {
    int a, b, sel, d;
    if (scanf("%d %d %d %d", &a, &b, &sel, &d) == 4) {
        int *activeSensor = (sel == 1) ? &a : &b;
        *activeSensor += d;
        printf("A=%d B=%d\\n", a, b);
    }
    return 0;
}
`,
        solutionExplanation:
          "Point activePtr at &sensorA or &sensorB based on input, then add the boost once using *activePtr."
      }
    ]
  },

  // =========================================================================
  // TOPIC 2: Defining and Using Pointers (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t2",
    topicNumber: 2,
    title: "Defining and Using Pointers",
    summary:
      "Multi-pointer declarations (`int *p, *q`), double pointers (`int **pp`), `const int *p` vs `int *const p`, and `void *` generic pointers.",
    questions: [
      {
        id: "esc-u4-t2-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t2",
        topicTitle: "Defining and Using Pointers",
        title: "Pointer-to-Pointer (int **pp) Multi-Level Indirection",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Declare `int x`, `int *p = &x;`, and `int **pp = &p;`. Add `k` to `x` strictly via double dereferencing (`**pp += k;`) and print `x` and `**pp`.",
        inputFormat: "Two integers x and k.",
        outputFormat: "x=<val> **pp=<val>",
        examples: [{ input: "12 8", output: "x=20 **pp=20" }],
        constraints: ["-1000 <= x, k <= 1000"],
        starterCode: `#include <stdio.h>

int main() {
    int x, k;
    scanf("%d %d", &x, &k);
    int *p = &x;
    int **pp = &p;
    // Increment via **pp += k
    
    printf("x=%d **pp=%d\\n", x, **pp);
    return 0;
}
`,
        defaultInput: "12 8",
        testCases: [
          { id: "tc-u4-t2-q1-1", label: "12 + 8", stdin: "12 8", expectedStdout: "x=20 **pp=20" },
          { id: "tc-u4-t2-q1-2", label: "0 + 5", stdin: "0 5", expectedStdout: "x=5 **pp=5" }
        ],
        hints: ["`*pp` yields `p` (`&x`), and `**pp` yields `x`."],
        sampleSolution: `// p holds the address of x, and pp holds the address of p. Writing **pp follows two links to reach x's value.
#include <stdio.h>

int main() {
    int x, k;
    // Read input values
    if (scanf("%d %d", &x, &k) == 2) {
        int *p = &x;
        int **pp = &p;
        **pp += k;
        printf("x=%d **pp=%d\\n", x, **pp);
    }
    return 0;
}
`,
        solutionExplanation:
          "p holds the address of x, and pp holds the address of p. Writing **pp follows two links to reach x's value."
      },
      {
        id: "esc-u4-t2-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t2",
        topicTitle: "Defining and Using Pointers",
        title: "Fix Declaration Pitfall: int* a, b vs int *a, *b",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "In C, `int* p, q;` declares `p` as a POINTER (`int *`), yet declares `q` as a plain `int`! Assigning `q = &y;` therefore fails compilation! Fix the declaration so BOTH `p` and `q` are valid pointers.",
        inputFormat: "Two integers x and y.",
        outputFormat: "Sum=<*p + *q>",
        examples: [{ input: "15 25", output: "Sum=40" }],
        constraints: ["-10000 <= x, y <= 10000"],
        starterCode: `#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    int* p, q; // BUG: q is plain int, NOT int*!
    p = &x;
    q = &y;
    printf("Sum=%d\\n", *p + *q);
    return 0;
}
`,
        defaultInput: "15 25",
        testCases: [
          { id: "tc-u4-t2-q2-1", label: "15 + 25", stdin: "15 25", expectedStdout: "Sum=40" },
          { id: "tc-u4-t2-q2-2", label: "-3 + 10", stdin: "-3 10", expectedStdout: "Sum=7" }
        ],
        hints: ["Put `*` on EVERY declarator: `int *p, *q;`."],
        sampleSolution: `// In int* a, b; only a is a pointer while b is a plain int. Always put * before each pointer variable: int *p, *q;.
#include <stdio.h>

int main() {
    int x, y;
    // Read input values
    if (scanf("%d %d", &x, &y) == 2) {
        int *p, *q;
        p = &x;
        q = &y;
        printf("Sum=%d\\n", *p + *q);
    }
    return 0;
}
`,
        solutionExplanation:
          "In int* a, b; only a is a pointer while b is a plain int. Always put * before each pointer variable: int *p, *q;."
      },
      {
        id: "esc-u4-t2-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t2",
        topicTitle: "Defining and Using Pointers",
        title: "Cast & Dereference Generic void * Pointer",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "A `void *` holds any object address, yet CANNOT be dereferenced directly (`*vptr`) until cast to a concrete typed pointer (`*(int *)vptr`). Read flag `type` (`1` = int, `2` = double) and value: store in `void *gp` and output `Val=<int>` or `Val=<2 decimals>` via proper casting.",
        inputFormat: "type(1 or 2) followed by value",
        outputFormat: "Val=<value>",
        examples: [
          { input: "1 75", output: "Val=75" },
          { input: "2 3.14", output: "Val=3.14" }
        ],
        constraints: ["type in {1, 2}"],
        starterCode: `#include <stdio.h>

int main() {
    int t;
    scanf("%d", &t);
    void *gp = NULL;
    if (t == 1) {
        int iv; scanf("%d", &iv);
        gp = &iv;
        // Print *(int *)gp
    } else {
        double dv; scanf("%lf", &dv);
        gp = &dv;
        // Print *(double *)gp
    }
    return 0;
}
`,
        defaultInput: "2 3.14",
        testCases: [
          { id: "tc-u4-t2-q3-1", label: "Double via void*", stdin: "2 3.14", expectedStdout: "Val=3.14" },
          { id: "tc-u4-t2-q3-2", label: "Int via void*", stdin: "1 75", expectedStdout: "Val=75" }
        ],
        hints: ["Cast `*(int *)gp` for type 1 and `*(double *)gp` for type 2."],
        sampleSolution: `#include <stdio.h>

int main() {
    int t;
    if (scanf("%d", &t) == 1) {
        void *gp = NULL;
        if (t == 1) {
            int iv;
            scanf("%d", &iv);
            gp = &iv;
            printf("Val=%d\\n", *(int *)gp);
        } else {
            double dv;
            scanf("%lf", &dv);
            gp = &dv;
            printf("Val=%.2f\\n", *(double *)gp);
        }
    }
    return 0;
}
`,
        solutionExplanation:
          "A void * pointer can hold any address, but you must cast it back (like *(int *)ptr or *(double *)ptr) before reading its value."
      },
      {
        id: "esc-u4-t2-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t2",
        topicTitle: "Defining and Using Pointers",
        title: "Read-Only Data via const int *p Pointer Reassignment",
        questionType: "output-prediction",
        difficulty: "Intermediate",
        problemDescription:
          "`const int *p` forbids writing `*p = ...` (read-only target), while STILL allowing `p = &other;` (reassigning the pointer itself!). Initialize `const int *p = &a;`, read `valA = *p`, then repoint `p = &b;` and read `valB = *p` to compute `*p + valA`.",
        inputFormat: "Two integers a and b.",
        outputFormat: "First=<a_val> Second=<b_val> Sum=<a+b>",
        examples: [{ input: "10 35", output: "First=10 Second=35 Sum=45" }],
        constraints: ["Must declare `const int *p`"],
        starterCode: `#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    const int *p = &a;
    // Capture *p, reassign p = &b, then print summary
    
    return 0;
}
`,
        defaultInput: "10 35",
        testCases: [
          { id: "tc-u4-t2-q4-1", label: "10 and 35", stdin: "10 35", expectedStdout: "First=10 Second=35 Sum=45" },
          { id: "tc-u4-t2-q4-2", label: "-5 and 12", stdin: "-5 12", expectedStdout: "First=-5 Second=12 Sum=7" }
        ],
        hints: ["Notice `const int *p` protects data read via `*p`, while allowing `p = &b;`."],
        sampleSolution: `#include <stdio.h>

int main() {
    int a, b;
    if (scanf("%d %d", &a, &b) == 2) {
        const int *p = &a;
        int first = *p;
        p = &b;
        int second = *p;
        printf("First=%d Second=%d Sum=%d\\n", first, second, first + second);
    }
    return 0;
}
`,
        solutionExplanation:
          "const int *p means you cannot change the number using *p, though you can still aim p at a different variable."
      },
      {
        id: "esc-u4-t2-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t2",
        topicTitle: "Defining and Using Pointers",
        title: "Redirect Pointer Handle Via int ** To Max Variable",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Write `void pickMaxPtr(int **targetPtr, int *candA, int *candB)` that points `*targetPtr` (in caller) to whichever variable (`candA` or `candB`) currently holds the larger integer. Then double the winning variable in `main()` via `*chosen *= 2`!",
        inputFormat: "Two integers a and b.",
        outputFormat: "A=<a> B=<b>",
        examples: [{ input: "10 25", output: "A=10 B=50" }],
        constraints: ["Mutate the larger variable in-place via chosen pointer"],
        starterCode: `#include <stdio.h>

void pickMaxPtr(int **targetPtr, int *candA, int *candB) {
    // Point *targetPtr at candA or candB
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    int *chosen = NULL;
    pickMaxPtr(&chosen, &a, &b);
    if (chosen) *chosen *= 2;
    printf("A=%d B=%d\\n", a, b);
    return 0;
}
`,
        defaultInput: "10 25",
        testCases: [
          { id: "tc-u4-t2-q5-1", label: "B Larger", stdin: "10 25", expectedStdout: "A=10 B=50" },
          { id: "tc-u4-t2-q5-2", label: "A Larger", stdin: "30 12", expectedStdout: "A=60 B=12" }
        ],
        hints: ["`*targetPtr = (*candA >= *candB) ? candA : candB;`."],
        sampleSolution: `#include <stdio.h>

void pickMaxPtr(int **targetPtr, int *candA, int *candB) {
    *targetPtr = (*candA >= *candB) ? candA : candB;
}

int main() {
    int a, b;
    if (scanf("%d %d", &a, &b) == 2) {
        int *chosen = NULL;
        pickMaxPtr(&chosen, &a, &b);
        if (chosen) *chosen *= 2;
        printf("A=%d B=%d\\n", a, b);
    }
    return 0;
}
`,
        solutionExplanation:
          "Passing &target (which has type int **) lets a helper re-aim caller pointer target to point at whichever variable is larger."
      }
    ]
  },

  // =========================================================================
  // TOPIC 3: Pointers in Self-Referential Structures (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t3",
    topicNumber: 3,
    title: "Pointers in Self-Referential Structures",
    summary:
      "`struct Node { int data; struct Node *next; };`, why a struct can contain a pointer to itself (but NOT a direct value member of itself), linking nodes, and walking `cur = cur->next`.",
    questions: [
      {
        id: "esc-u4-t3-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t3",
        topicTitle: "Pointers in Self-Referential Structures",
        title: "Link Two Self-Referential Stack Nodes & Traverse",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Define `struct Node { int data; struct Node *next; };`. Create `n1` and `n2`, read two values into `n1.data` and `n2.data`, link `n1.next = &n2; n2.next = NULL;`, and walk from `head = &n1` with `while (cur != NULL)` printing `data -> ...`.",
        inputFormat: "Two integers v1 and v2.",
        outputFormat: "<v1> -> <v2> -> NULL",
        examples: [{ input: "10 20", output: "10 -> 20 -> NULL" }],
        constraints: ["Link using struct Node *next pointer"],
        starterCode: `#include <stdio.h>

struct Node {
    int data;
    struct Node *next;
};

int main() {
    struct Node n1, n2;
    scanf("%d %d", &n1.data, &n2.data);
    // Link n1 -> n2 -> NULL and traverse via cur = cur->next
    
    return 0;
}
`,
        defaultInput: "10 20",
        testCases: [
          { id: "tc-u4-t3-q1-1", label: "Link 10 -> 20", stdin: "10 20", expectedStdout: "10 -> 20 -> NULL" },
          { id: "tc-u4-t3-q1-2", label: "Link 5 -> 99", stdin: "5 99", expectedStdout: "5 -> 99 -> NULL" }
        ],
        hints: ["Use `->` on pointers (`cur->data`, `cur = cur->next`) and `.` on struct values (`n1.next = &n2`)."],
        sampleSolution: `// Each Node holds data plus a pointer next to another Node. Walk from cur = head until cur == NULL, printing each step.
#include <stdio.h>

struct Node {
    int data;
    struct Node *next;
};

int main() {
    struct Node n1, n2;
    // Read input values
    if (scanf("%d %d", &n1.data, &n2.data) == 2) {
        n1.next = &n2;
        n2.next = NULL;
        struct Node *cur = &n1;
        while (cur != NULL) {
            printf("%d -> ", cur->data);
            cur = cur->next;
        }
        printf("NULL\\n");
    }
    return 0;
}
`,
        solutionExplanation:
          "Each Node holds data plus a pointer next to another Node. Walk from cur = head until cur == NULL, printing each step."
      },
      {
        id: "esc-u4-t3-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t3",
        topicTitle: "Pointers in Self-Referential Structures",
        title: "Fix Incomplete Type Self-Value Struct Compile Error",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "A struct CANNOT contain a direct non-pointer value of itself (`struct Box next;`) because its size would be infinite! Make `next` a self-referential pointer (`struct Box *next;`) and traverse from `b1` to `b2` to print the sum.",
        inputFormat: "Two integers x and y.",
        outputFormat: "ChainSum=<x + y>",
        examples: [{ input: "14 26", output: "ChainSum=40" }],
        constraints: ["Fix incomplete type inside struct Box"],
        starterCode: `#include <stdio.h>

struct Box {
    int val;
    struct Box next; // COMPILE ERROR: field 'next' has incomplete type!
};

int main() {
    struct Box b1, b2;
    scanf("%d %d", &b1.val, &b2.val);
    b1.next = &b2;
    b2.next = NULL;
    printf("ChainSum=%d\\n", b1.val + b1.next->val);
    return 0;
}
`,
        defaultInput: "14 26",
        testCases: [
          { id: "tc-u4-t3-q2-1", label: "14 + 26", stdin: "14 26", expectedStdout: "ChainSum=40" },
          { id: "tc-u4-t3-q2-2", label: "-5 + 15", stdin: "-5 15", expectedStdout: "ChainSum=10" }
        ],
        hints: ["Change `struct Box next;` to `struct Box *next;`."],
        sampleSolution: `// A struct cannot contain a copy of itself directly by value, because its size would be endless. Use a pointer struct Box *next; instead.
#include <stdio.h>

struct Box {
    int val;
    struct Box *next;
};

int main() {
    struct Box b1, b2;
    // Read input values
    if (scanf("%d %d", &b1.val, &b2.val) == 2) {
        b1.next = &b2;
        b2.next = NULL;
        printf("ChainSum=%d\\n", b1.val + b1.next->val);
    }
    return 0;
}
`,
        solutionExplanation:
          "A struct cannot contain a copy of itself directly by value, because its size would be endless. Use a pointer struct Box *next; instead."
      },
      {
        id: "esc-u4-t3-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t3",
        topicTitle: "Pointers in Self-Referential Structures",
        title: "Build & Sum a Dynamic Head-Inserted Singly Linked List",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Read N integers and dynamically allocate (`malloc`) N nodes, prepending or appending into a singly linked list. Traverse via `cur = cur->next` to compute count and sum, then free all nodes!",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "Count=<n> ListSum=<sum>",
        examples: [{ input: "3\n10 20 30", output: "Count=3 ListSum=60" }],
        constraints: ["1 <= N <= 100"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node *next;
} Node;

int main() {
    int n, x;
    scanf("%d", &n);
    Node *head = NULL;
    // Allocate N nodes linking each node->next = head; head = node;
    
    return 0;
}
`,
        defaultInput: "3\n10 20 30",
        testCases: [
          { id: "tc-u4-t3-q3-1", label: "3 Nodes", stdin: "3\n10 20 30", expectedStdout: "Count=3 ListSum=60" },
          { id: "tc-u4-t3-q3-2", label: "Negative Nodes", stdin: "2\n-15 40", expectedStdout: "Count=2 ListSum=25" }
        ],
        hints: ["Save `Node *tmp = cur->next; free(cur); cur = tmp;` when freeing list nodes."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node *next;
} Node;

int main() {
    int n, x;
    if (scanf("%d", &n) == 1) {
        Node *head = NULL;
        for (int i = 0; i < n; i++) {
            scanf("%d", &x);
            Node *nd = (Node *)malloc(sizeof(Node));
            nd->val = x;
            nd->next = head;
            head = nd;
        }
        int cnt = 0, sum = 0;
        Node *cur = head;
        while (cur != NULL) {
            cnt++;
            sum += cur->val;
            Node *nxt = cur->next;
            free(cur);
            cur = nxt;
        }
        printf("Count=%d ListSum=%d\\n", cnt, sum);
    }
    return 0;
}
`,
        solutionExplanation:
          "Allocate each new Node with malloc(), point newNode->next to head, move head to newNode, then loop cleanly to count and sum."
      },
      {
        id: "esc-u4-t3-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t3",
        topicTitle: "Pointers in Self-Referential Structures",
        title: "Search Linked Chain & Count Matching Keys",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Append N integers in order using `head` and `tail` pointers into a linked list, then walk with `struct Node *cur` to check whether key `K` exists (`FOUND` or `MISSING`) and free the list.",
        inputFormat: "Line 1: N K\nLine 2: N integers.",
        outputFormat: "FOUND or MISSING",
        examples: [{ input: "4 25\n10 25 40 55", output: "FOUND" }],
        constraints: ["1 <= N <= 100"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node *next;
} Node;

int main() {
    int n, k, x;
    scanf("%d %d", &n, &k);
    Node *head = NULL, *tail = NULL;
    // Build tail-linked list and search for key k
    
    return 0;
}
`,
        defaultInput: "4 25\n10 25 40 55",
        testCases: [
          { id: "tc-u4-t3-q4-1", label: "Found 25", stdin: "4 25\n10 25 40 55", expectedStdout: "FOUND" },
          { id: "tc-u4-t3-q4-2", label: "Missing 99", stdin: "3 99\n1 2 3", expectedStdout: "MISSING" }
        ],
        hints: ["On tail append: `if (!head) head = tail = nd; else { tail->next = nd; tail = nd; }`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node *next;
} Node;

int main() {
    int n, k, x;
    if (scanf("%d %d", &n, &k) == 2) {
        Node *head = NULL, *tail = NULL;
        for (int i = 0; i < n; i++) {
            scanf("%d", &x);
            Node *nd = (Node *)malloc(sizeof(Node));
            nd->val = x;
            nd->next = NULL;
            if (!head) head = tail = nd;
            else { tail->next = nd; tail = nd; }
        }
        int found = 0;
        Node *cur = head;
        while (cur) {
            if (cur->val == k) found = 1;
            Node *nxt = cur->next;
            free(cur);
            cur = nxt;
        }
        printf("%s\\n", found ? "FOUND" : "MISSING");
    }
    return 0;
}
`,
        solutionExplanation:
          "Append nodes to a linked list in arrival order using tail, then walk from head checking whether key matches any node."
      },
      {
        id: "esc-u4-t3-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t3",
        topicTitle: "Pointers in Self-Referential Structures",
        title: "Doubly Linked Browser Back-and-Forward Node Hop",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Browser history uses a doubly self-referential node (`struct PageNode *prev, *next;`). Connect 3 integer Page IDs `p1 <-> p2 <-> p3`, read a command (`B` = step back from p2 to `p2.prev`, `F` = step forward from p2 to `p2.next`), and print the resulting Page ID.",
        inputFormat: "p1 p2 p3 command(B or F)",
        outputFormat: "CurrentPage=<id>",
        examples: [{ input: "101 102 103 B", output: "CurrentPage=101" }],
        constraints: ["command in {'B', 'F'}"],
        starterCode: `#include <stdio.h>

typedef struct PageNode {
    int pageId;
    struct PageNode *prev;
    struct PageNode *next;
} PageNode;

int main() {
    PageNode p1, p2, p3;
    char cmd;
    scanf("%d %d %d %c", &p1.pageId, &p2.pageId, &p3.pageId, &cmd);
    // Wire bidirectional prev/next pointers across p1, p2, p3
    
    return 0;
}
`,
        defaultInput: "101 102 103 B",
        testCases: [
          { id: "tc-u4-t3-q5-1", label: "Back to 101", stdin: "101 102 103 B", expectedStdout: "CurrentPage=101" },
          { id: "tc-u4-t3-q5-2", label: "Forward to 103", stdin: "101 102 103 F", expectedStdout: "CurrentPage=103" }
        ],
        hints: ["`p1.prev = NULL; p1.next = &p2; p2.prev = &p1; p2.next = &p3; p3.prev = &p2; p3.next = NULL;`."],
        sampleSolution: `#include <stdio.h>

typedef struct PageNode {
    int pageId;
    struct PageNode *prev;
    struct PageNode *next;
} PageNode;

int main() {
    PageNode p1, p2, p3;
    char cmd;
    if (scanf("%d %d %d %c", &p1.pageId, &p2.pageId, &p3.pageId, &cmd) == 4) {
        p1.prev = NULL; p1.next = &p2;
        p2.prev = &p1;  p2.next = &p3;
        p3.prev = &p2;  p3.next = NULL;
        PageNode *cur = &p2;
        if (cmd == 'B' && cur->prev) cur = cur->prev;
        else if (cmd == 'F' && cur->next) cur = cur->next;
        printf("CurrentPage=%d\\n", cur->pageId);
    }
    return 0;
}
`,
        solutionExplanation:
          "Doubly linked nodes have both prev and next pointers so moving backward (p2.prev) or forward (p2.next) takes one step."
      }
    ]
  },

  // =========================================================================
  // TOPIC 4: Dynamic Memory Allocation (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t4",
    topicNumber: 4,
    title: "Dynamic Memory Allocation",
    summary:
      "Stack vs Heap lifecycle, `<stdlib.h>` runtime memory sizing, NULL failure checking, and preventing memory leaks.",
    questions: [
      {
        id: "esc-u4-t4-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t4",
        topicTitle: "Dynamic Memory Allocation",
        title: "Runtime-Sized Heap Array Computation",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Instead of declaring a fixed array size at compile time, read `n` at runtime, allocate exact heap space `n * sizeof(int)` using `<stdlib.h>`, read N values, compute their sum, and `free()` the heap memory cleanly.",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "HeapSum=<sum>",
        examples: [{ input: "4\n10 20 30 40", output: "HeapSum=100" }],
        constraints: ["1 <= N <= 10000"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    // Allocate n integers dynamically on heap, sum them, and free!
    
    return 0;
}
`,
        defaultInput: "4\n10 20 30 40",
        testCases: [
          { id: "tc-u4-t4-q1-1", label: "4 Heap Items", stdin: "4\n10 20 30 40", expectedStdout: "HeapSum=100" },
          { id: "tc-u4-t4-q1-2", label: "Negative Items", stdin: "3\n-5 -5 20", expectedStdout: "HeapSum=10" }
        ],
        hints: ["Check `if (!arr) return 1;` before using dynamically allocated memory."],
        sampleSolution: `// Allocate an array of exact size n using malloc(n * sizeof(int)), read numbers, sum them up, and finish with free(arr).
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1 && n > 0) {
        int *arr = (int *)malloc((size_t)n * sizeof(int));
        if (!arr) return 1;
        long long sum = 0;
        for (int i = 0; i < n; i++) {
            scanf("%d", &arr[i]);
            sum += arr[i];
        }
        printf("HeapSum=%lld\\n", sum);
        free(arr);
    }
    return 0;
}
`,
        solutionExplanation:
          "Allocate an array of exact size n using malloc(n * sizeof(int)), read numbers, sum them up, and finish with free(arr)."
      },
      {
        id: "esc-u4-t4-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t4",
        topicTitle: "Dynamic Memory Allocation",
        title: "Avoid Returning Local Stack Pointer (Use Heap Allocation)",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "Returning the address of a local stack array (`int localArr[2]`) produces Undefined Behavior because the stack frame vanishes when the function returns! Fix `createPair(int a, int b)` by allocating the 2-integer buffer on the HEAP via `malloc`.",
        inputFormat: "Two integers a and b.",
        outputFormat: "<a+10> <b+10>",
        examples: [{ input: "5 8", output: "15 18" }],
        constraints: ["Caller must free returned heap pointer"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int *createPair(int a, int b) {
    int localArr[2]; // BUG: stack frame vanishes upon return! Use malloc!
    localArr[0] = a + 10;
    localArr[1] = b + 10;
    return localArr;
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    int *pair = createPair(a, b);
    printf("%d %d\\n", pair[0], pair[1]);
    return 0;
}
`,
        defaultInput: "5 8",
        testCases: [
          { id: "tc-u4-t4-q2-1", label: "5 and 8", stdin: "5 8", expectedStdout: "15 18" },
          { id: "tc-u4-t4-q2-2", label: "0 and -10", stdin: "0 -10", expectedStdout: "10 0" }
        ],
        hints: ["Allocate `int *buf = (int *)malloc(2 * sizeof(int));` inside `createPair` and `free(pair);` inside `main`."],
        sampleSolution: `// Local variables inside a function disappear when it returns. Allocate memory with malloc() so the pair stays valid back in main().
#include <stdio.h>
#include <stdlib.h>

int *createPair(int a, int b) {
    int *buf = (int *)malloc(2 * sizeof(int));
    if (!buf) return NULL;
    buf[0] = a + 10;
    buf[1] = b + 10;
    return buf;
}

int main() {
    int a, b;
    // Read input values
    if (scanf("%d %d", &a, &b) == 2) {
        int *pair = createPair(a, b);
        if (pair) {
            printf("%d %d\\n", pair[0], pair[1]);
            free(pair);
        }
    }
    return 0;
}
`,
        solutionExplanation:
          "Local variables inside a function disappear when it returns. Allocate memory with malloc() so the pair stays valid back in main()."
      },
      {
        id: "esc-u4-t4-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t4",
        topicTitle: "Dynamic Memory Allocation",
        title: "Verify Allocation Failure Guard When Size <= 0",
        questionType: "conceptual",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Write `int *allocChecked(int count)` rejecting `count <= 0` safely (returning `NULL` without leaking), returning a valid heap block otherwise. Given `N`: if `allocChecked(N)` returns `NULL`, print `ALLOC_SKIPPED`, else print `ALLOC_OK` and `free()` it.",
        inputFormat: "Integer N.",
        outputFormat: "ALLOC_OK or ALLOC_SKIPPED",
        examples: [
          { input: "-5", output: "ALLOC_SKIPPED" },
          { input: "10", output: "ALLOC_OK" }
        ],
        constraints: ["-100 <= N <= 10000"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int *allocChecked(int count) {
    // Reject count <= 0 cleanly returning NULL
    return NULL;
}

int main() {
    int n;
    scanf("%d", &n);
    int *p = allocChecked(n);
    if (p) {
        printf("ALLOC_OK\\n");
        free(p);
    } else {
        printf("ALLOC_SKIPPED\\n");
    }
    return 0;
}
`,
        defaultInput: "-5",
        testCases: [
          { id: "tc-u4-t4-q3-1", label: "Reject -5", stdin: "-5", expectedStdout: "ALLOC_SKIPPED" },
          { id: "tc-u4-t4-q3-2", label: "Reject 0", stdin: "0", expectedStdout: "ALLOC_SKIPPED" },
          { id: "tc-u4-t4-q3-3", label: "Allow 10", stdin: "10", expectedStdout: "ALLOC_OK" }
        ],
        hints: ["`if (count <= 0) return NULL; return (int *)malloc((size_t)count * sizeof(int));`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int *allocChecked(int count) {
    if (count <= 0) return NULL;
    return (int *)malloc((size_t)count * sizeof(int));
}

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        int *p = allocChecked(n);
        if (p) {
            printf("ALLOC_OK\\n");
            free(p);
        } else {
            printf("ALLOC_SKIPPED\\n");
        }
    }
    return 0;
}
`,
        solutionExplanation:
          "Check if n <= 0 before calling malloc() so invalid or zero sizes are skipped safely instead of allocating unusable memory."
      },
      {
        id: "esc-u4-t4-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t4",
        topicTitle: "Dynamic Memory Allocation",
        title: "Allocate Dynamic 2D Matrix (Array of Row Pointers)",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Allocate an `R x C` matrix dynamically on the heap using `int **mat = malloc(R * sizeof(int *))` with each row `mat[i] = malloc(C * sizeof(int))`. Sum all matrix elements and properly free EVERY row BEFORE freeing `mat`!",
        inputFormat: "Line 1: R C\nNext R lines: C integers.",
        outputFormat: "MatrixSum=<sum>",
        examples: [{ input: "2 3\n1 2 3\n4 5 6", output: "MatrixSum=21" }],
        constraints: ["1 <= R, C <= 50"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int r, c;
    scanf("%d %d", &r, &c);
    // Allocate int **mat, read values, sum them, then free every row + mat
    
    return 0;
}
`,
        defaultInput: "2 3\n1 2 3\n4 5 6",
        testCases: [
          { id: "tc-u4-t4-q4-1", label: "2x3 Matrix", stdin: "2 3\n1 2 3\n4 5 6", expectedStdout: "MatrixSum=21" },
          { id: "tc-u4-t4-q4-2", label: "1x2 Matrix", stdin: "1 2\n-10 25", expectedStdout: "MatrixSum=15" }
        ],
        hints: ["Reverse allocation order when cleaning up: `for (int i = 0; i < r; i++) free(mat[i]); free(mat);`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int r, c;
    if (scanf("%d %d", &r, &c) == 2 && r > 0 && c > 0) {
        int **mat = (int **)malloc((size_t)r * sizeof(int *));
        for (int i = 0; i < r; i++) mat[i] = (int *)malloc((size_t)c * sizeof(int));
        long long sum = 0;
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                scanf("%d", &mat[i][j]);
                sum += mat[i][j];
            }
        }
        printf("MatrixSum=%lld\\n", sum);
        for (int i = 0; i < r; i++) free(mat[i]);
        free(mat);
    }
    return 0;
}
`,
        solutionExplanation:
          "Allocate an array of row pointers, then allocate each row inside a loop. Remember to free every row before freeing the outer pointer array."
      },
      {
        id: "esc-u4-t4-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t4",
        topicTitle: "Dynamic Memory Allocation",
        title: "Dynamic Even-Number Compact Filter Array",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Read N integers into temporary buffer `src`, count how many are EVEN (`evenCnt`), dynamically `malloc` an exact-fit array `evens` of size `evenCnt`, copy only even values preserving order, print them (or `NONE` if `evenCnt == 0`), and free everything.",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "Space-separated even values or NONE.",
        examples: [{ input: "5\n1 4 7 8 2", output: "4 8 2" }],
        constraints: ["1 <= N <= 100"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    // Read inputs, count evens, allocate exact-fit heap array, print & free
    
    return 0;
}
`,
        defaultInput: "5\n1 4 7 8 2",
        testCases: [
          { id: "tc-u4-t4-q5-1", label: "3 Evens", stdin: "5\n1 4 7 8 2", expectedStdout: "4 8 2" },
          { id: "tc-u4-t4-q5-2", label: "No Evens", stdin: "3\n1 3 5", expectedStdout: "NONE" }
        ],
        hints: ["If `evenCnt == 0`, skip `malloc(0)` and print `NONE\\n` directly."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    if (scanf("%d", &n) == 1 && n > 0) {
        int *src = (int *)malloc((size_t)n * sizeof(int));
        int evenCnt = 0;
        for (int i = 0; i < n; i++) {
            scanf("%d", &src[i]);
            if (src[i] % 2 == 0) evenCnt++;
        }
        if (evenCnt == 0) {
            printf("NONE\\n");
        } else {
            int *evens = (int *)malloc((size_t)evenCnt * sizeof(int));
            int k = 0;
            for (int i = 0; i < n; i++) {
                if (src[i] % 2 == 0) evens[k++] = src[i];
            }
            for (int i = 0; i < evenCnt; i++) printf("%s%d", i ? " " : "", evens[i]);
            printf("\\n");
            free(evens);
        }
        free(src);
    }
    return 0;
}
`,
        solutionExplanation:
          "First count how many even numbers appear, allocate an exact-sized array with malloc(), copy only even values into it, then free it."
      }
    ]
  },

  // =========================================================================
  // TOPIC 5: malloc() (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t5",
    topicNumber: 5,
    title: "malloc()",
    summary:
      "`void *malloc(size_t bytes)`: uninitialized contiguous byte allocation, multiplying `n * sizeof(*ptr)` safely, and manual initialization.",
    questions: [
      {
        id: "esc-u4-t5-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t5",
        topicTitle: "malloc()",
        title: "Allocate Single Struct or Scalar Block via malloc()",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Allocate a single `double` on the heap using `double *dp = (double *)malloc(sizeof(double));`, read a decimal number into `dp`, square it in place, print `Sq=<2 decimals>`, and `free(dp)`.",
        inputFormat: "Single double value X.",
        outputFormat: "Sq=<X*X to 2 decimals>",
        examples: [{ input: "3.5", output: "Sq=12.25" }],
        constraints: ["Must allocate via malloc(sizeof(double))"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    // Allocate one double via malloc, read into it, square, print, free
    
    return 0;
}
`,
        defaultInput: "3.5",
        testCases: [
          { id: "tc-u4-t5-q1-1", label: "3.5^2", stdin: "3.5", expectedStdout: "Sq=12.25" },
          { id: "tc-u4-t5-q1-2", label: "2.0^2", stdin: "2.0", expectedStdout: "Sq=4.00" }
        ],
        hints: ["`scanf(\"%lf\", dp)` writes directly to pointer `dp` without needing `&`!"],
        sampleSolution: `// Call malloc(sizeof(double)) to reserve memory for one double, store the input via *dp, print *dp * *dp, and call free(dp).
#include <stdio.h>
#include <stdlib.h>

int main() {
    double *dp = (double *)malloc(sizeof(double));
    if (!dp) return 1;
    // Read input values
    if (scanf("%lf", dp) == 1) {
        *dp = (*dp) * (*dp);
        printf("Sq=%.2f\\n", *dp);
    }
    free(dp);
    return 0;
}
`,
        solutionExplanation:
          "Call malloc(sizeof(double)) to reserve memory for one double, store the input via *dp, print *dp * *dp, and call free(dp)."
      },
      {
        id: "esc-u4-t5-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t5",
        topicTitle: "malloc()",
        title: "Fix Wrong Byte Count Bug (malloc(n) vs n * sizeof(int))",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "The starter code calls `malloc(n)` instead of `malloc(n * sizeof(int))`! Because each `int` takes `4` bytes, allocating only `n` bytes overflows memory as soon as `i >= n/4`! Fix the byte multiplier cleanly.",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "Last=<arr[n-1]>",
        examples: [{ input: "5\n1 2 3 4 99", output: "Last=99" }],
        constraints: ["1 <= N <= 500"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    int *arr = (int *)malloc(n); // BUG: allocates n bytes instead of n * sizeof(int)!
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    printf("Last=%d\\n", arr[n - 1]);
    free(arr);
    return 0;
}
`,
        defaultInput: "5\n1 2 3 4 99",
        testCases: [
          { id: "tc-u4-t5-q2-1", label: "5 Ints", stdin: "5\n1 2 3 4 99", expectedStdout: "Last=99" },
          { id: "tc-u4-t5-q2-2", label: "10 Ints", stdin: "10\n1 2 3 4 5 6 7 8 9 77", expectedStdout: "Last=77" }
        ],
        hints: ["Change `malloc(n)` to `malloc((size_t)n * sizeof(*arr))`."],
        sampleSolution: `// Passing malloc(n) gives only n bytes instead of n integers! Always multiply by sizeof(int): malloc((size_t)n * sizeof(int)).
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1 && n > 0) {
        int *arr = (int *)malloc((size_t)n * sizeof(*arr));
        if (!arr) return 1;
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        printf("Last=%d\\n", arr[n - 1]);
        free(arr);
    }
    return 0;
}
`,
        solutionExplanation:
          "Passing malloc(n) gives only n bytes instead of n integers! Always multiply by sizeof(int): malloc((size_t)n * sizeof(int))."
      },
      {
        id: "esc-u4-t5-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t5",
        topicTitle: "malloc()",
        title: "Explicit Initialization After malloc() Uninitialized Block",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "`malloc` leaves raw bytes UNINITIALIZED (unlike `calloc`). Allocate `freq = malloc(10 * sizeof(int))`, explicitly initialize indices `0..9` to `0` using a loop, count occurrences of digits from `N` values (`0..9`), and print counts for digits `0..9`!",
        inputFormat: "Line 1: N\nLine 2: N digits (0 to 9).",
        outputFormat: "10 space-separated frequency counts for digits 0..9.",
        examples: [{ input: "5\n2 0 2 9 2", output: "1 0 3 0 0 0 0 0 0 1" }],
        constraints: ["Digits 0..9 only"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, d;
    scanf("%d", &n);
    int *freq = (int *)malloc(10 * sizeof(int));
    // IMPORTANT: initialize freq[0..9] to 0 explicitly after malloc!
    
    free(freq);
    return 0;
}
`,
        defaultInput: "5\n2 0 2 9 2",
        testCases: [
          { id: "tc-u4-t5-q3-1", label: "Digit Counts", stdin: "5\n2 0 2 9 2", expectedStdout: "1 0 3 0 0 0 0 0 0 1" },
          { id: "tc-u4-t5-q3-2", label: "Single Zero", stdin: "1\n0", expectedStdout: "1 0 0 0 0 0 0 0 0 0" }
        ],
        hints: ["Run `for (int i = 0; i < 10; i++) freq[i] = 0;` BEFORE incrementing `freq[d]++`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, d;
    if (scanf("%d", &n) == 1) {
        int *freq = (int *)malloc(10 * sizeof(int));
        if (!freq) return 1;
        for (int i = 0; i < 10; i++) freq[i] = 0;
        for (int i = 0; i < n; i++) {
            scanf("%d", &d);
            if (d >= 0 && d <= 9) freq[d]++;
        }
        for (int i = 0; i < 10; i++) printf("%s%d", i ? " " : "", freq[i]);
        printf("\\n");
        free(freq);
    }
    return 0;
}
`,
        solutionExplanation:
          "malloc() does not clear old leftover bytes in memory, so always loop and set every count bucket to 0 before using it."
      },
      {
        id: "esc-u4-t5-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t5",
        topicTitle: "malloc()",
        title: "Allocate Dynamic Exact-Length String Duplicate (+1 Byte Rule)",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Reimplement `strdup`-style copying: given a word in buffer `tmp`, allocate `strlen(tmp) + 1` bytes using `malloc` (accounting for the mandatory `'\\0'` byte!), copy characters over, reverse in place, print it, and free it.",
        inputFormat: "Single word S.",
        outputFormat: "Reversed dynamic string.",
        examples: [{ input: "Memory", output: "yromeM" }],
        constraints: ["Allocate strlen(tmp) + 1 bytes with malloc"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char tmp[201];
    scanf("%200s", tmp);
    // malloc (strlen(tmp) + 1), copy reversed chars, null-terminate, print & free
    
    return 0;
}
`,
        defaultInput: "Memory",
        testCases: [
          { id: "tc-u4-t5-q4-1", label: "Memory", stdin: "Memory", expectedStdout: "yromeM" },
          { id: "tc-u4-t5-q4-2", label: "C", stdin: "C", expectedStdout: "C" }
        ],
        hints: ["Allocate `size_t len = strlen(tmp); char *copy = malloc(len + 1);` and terminate `copy[len] = '\\0';`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    char tmp[201];
    if (scanf("%200s", tmp) == 1) {
        size_t len = strlen(tmp);
        char *copy = (char *)malloc(len + 1);
        if (!copy) return 1;
        for (size_t i = 0; i < len; i++) {
            copy[i] = tmp[len - 1 - i];
        }
        copy[len] = '\\0';
        printf("%s\\n", copy);
        free(copy);
    }
    return 0;
}
`,
        solutionExplanation:
          "Request strlen(s) + 1 bytes from malloc() so there is room for the ending '\\0' character, copy reversed characters, and free afterward."
      },
      {
        id: "esc-u4-t5-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t5",
        topicTitle: "malloc()",
        title: "Merge Two Sorted Heap Arrays Into Dynamic Result",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Read two sorted integer arrays A (length N) and B (length M) via `malloc`, dynamically `malloc` a merged array C of size `N + M`, merge them in O(N + M) sorted order, output C, and free A, B, and C cleanly.",
        inputFormat: "Line 1: N M\nLine 2: N ascending ints\nLine 3: M ascending ints",
        outputFormat: "Space-separated merged ascending elements.",
        examples: [{ input: "3 2\n1 4 9\n2 6", output: "1 2 4 6 9" }],
        constraints: ["1 <= N, M <= 500"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    // Allocate A, B, and merged array C of size (n + m) via malloc
    
    return 0;
}
`,
        defaultInput: "3 2\n1 4 9\n2 6",
        testCases: [
          { id: "tc-u4-t5-q5-1", label: "3 + 2 Merge", stdin: "3 2\n1 4 9\n2 6", expectedStdout: "1 2 4 6 9" },
          { id: "tc-u4-t5-q5-2", label: "Interleaved", stdin: "2 2\n1 3\n2 4", expectedStdout: "1 2 3 4" }
        ],
        hints: ["Two-finger merge uses indices `i` (A), `j` (B), and `k` (C) comparing `a[i] <= b[j]`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, m;
    if (scanf("%d %d", &n, &m) == 2 && n > 0 && m > 0) {
        int *a = (int *)malloc((size_t)n * sizeof(int));
        int *b = (int *)malloc((size_t)m * sizeof(int));
        int *c = (int *)malloc((size_t)(n + m) * sizeof(int));
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        for (int j = 0; j < m; j++) scanf("%d", &b[j]);
        int i = 0, j = 0, k = 0;
        while (i < n && j < m) {
            c[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
        }
        while (i < n) c[k++] = a[i++];
        while (j < m) c[k++] = b[j++];
        for (int idx = 0; idx < n + m; idx++) printf("%s%d", idx ? " " : "", c[idx]);
        printf("\\n");
        free(a); free(b); free(c);
    }
    return 0;
}
`,
        solutionExplanation:
          "Allocate a new array of size n + m with malloc(), merge two already-sorted arrays in order, print the result, and call free()."
      }
    ]
  },

  // =========================================================================
  // TOPIC 6: calloc() (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t6",
    topicNumber: 6,
    title: "calloc()",
    summary:
      "`void *calloc(size_t nmemb, size_t size)`: contiguous array allocation with automatic zero-initialization and built-in integer-overflow check (`nmemb * size`).",
    questions: [
      {
        id: "esc-u4-t6-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t6",
        topicTitle: "calloc()",
        title: "Verify Automatic Zero-Initialization of calloc()",
        questionType: "conceptual",
        difficulty: "Beginner",
        problemDescription:
          "Allocate `int *arr = (int *)calloc((size_t)n, sizeof(int));` and verify directly BEFORE assigning anything that all `n` slots start strictly at `0`, then add input `x` to `arr[0]` and print total sum.",
        inputFormat: "Two integers n and x.",
        outputFormat: "InitZero=YES Sum=<x>",
        examples: [{ input: "5 42", output: "InitZero=YES Sum=42" }],
        constraints: ["1 <= n <= 100", "Use calloc(n, sizeof(int))"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, x;
    scanf("%d %d", &n, &x);
    int *arr = (int *)calloc((size_t)n, sizeof(int));
    // Verify all slots equal 0, then add x to arr[0] and sum
    
    free(arr);
    return 0;
}
`,
        defaultInput: "5 42",
        testCases: [
          { id: "tc-u4-t6-q1-1", label: "5 Slots Zeroed", stdin: "5 42", expectedStdout: "InitZero=YES Sum=42" },
          { id: "tc-u4-t6-q1-2", label: "1 Slot Zeroed", stdin: "1 9", expectedStdout: "InitZero=YES Sum=9" }
        ],
        hints: ["Check `int allZero = 1; for (int i = 0; i < n; i++) if (arr[i] != 0) allZero = 0;`."],
        sampleSolution: `// calloc(n, sizeof(int)) allocates n integers and automatically clears every slot to 0 before you write into it.
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, x;
    // Read input values
    if (scanf("%d %d", &n, &x) == 2 && n > 0) {
        int *arr = (int *)calloc((size_t)n, sizeof(int));
        if (!arr) return 1;
        int allZero = 1;
        for (int i = 0; i < n; i++) if (arr[i] != 0) allZero = 0;
        arr[0] += x;
        long long sum = 0;
        for (int i = 0; i < n; i++) sum += arr[i];
        printf("InitZero=%s Sum=%lld\\n", allZero ? "YES" : "NO", sum);
        free(arr);
    }
    return 0;
}
`,
        solutionExplanation:
          "calloc(n, sizeof(int)) allocates n integers and automatically clears every slot to 0 before you write into it."
      },
      {
        id: "esc-u4-t6-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t6",
        topicTitle: "calloc()",
        title: "Fix Argument Count Syntax Mistake in calloc()",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "Remember `malloc` takes ONE argument (`totalBytes`), whereas `calloc` takes TWO arguments (`numElements, bytesPerElement`)! The starter code multiplied `n * sizeof(int)` as 1 argument into `calloc(...)`, causing a compiler error (`too few arguments`). Fix the `calloc` call.",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "Sum=<sum>",
        examples: [{ input: "3\n10 20 30", output: "Sum=60" }],
        constraints: ["Use calloc with 2 separate arguments"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    int *a = (int *)calloc(n * sizeof(int)); // COMPILE ERROR: calloc expects 2 arguments!
    long long s = 0;
    for (int i = 0; i < n; i++) { scanf("%d", &a[i]); s += a[i]; }
    printf("Sum=%lld\\n", s);
    free(a);
    return 0;
}
`,
        defaultInput: "3\n10 20 30",
        testCases: [
          { id: "tc-u4-t6-q2-1", label: "Sum 60", stdin: "3\n10 20 30", expectedStdout: "Sum=60" },
          { id: "tc-u4-t6-q2-2", label: "Single Item", stdin: "1\n-9", expectedStdout: "Sum=-9" }
        ],
        hints: ["Pass `(size_t)n, sizeof(int)` separated by a comma `,`."],
        sampleSolution: `// calloc expects two separate inputs: how many items, and the size of each item: calloc(n, sizeof(int)).
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1 && n > 0) {
        int *a = (int *)calloc((size_t)n, sizeof(int));
        if (!a) return 1;
        long long s = 0;
        for (int i = 0; i < n; i++) { scanf("%d", &a[i]); s += a[i]; }
        printf("Sum=%lld\\n", s);
        free(a);
    }
    return 0;
}
`,
        solutionExplanation:
          "calloc expects two separate inputs: how many items, and the size of each item: calloc(n, sizeof(int))."
      },
      {
        id: "esc-u4-t6-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t6",
        topicTitle: "calloc()",
        title: "Zero-Initialized Sparse Bucket Histogram via calloc()",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Read `M` items with IDs in `[1, maxId]`. Allocate `int *counts = calloc((size_t)(maxId + 1), sizeof(int))`, increment `counts[id]++` without any manual clear loop, and find the mode (most frequent ID; ties keep lowest ID).",
        inputFormat: "Line 1: maxId M\nLine 2: M IDs.",
        outputFormat: "Mode=<id> Count=<freq>",
        examples: [{ input: "5 6\n2 4 2 5 4 2", output: "Mode=2 Count=3" }],
        constraints: ["1 <= maxId <= 1000", "1 <= M <= 1000"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int maxId, m, id;
    scanf("%d %d", &maxId, &m);
    // Use calloc so counts start cleanly at 0
    
    return 0;
}
`,
        defaultInput: "5 6\n2 4 2 5 4 2",
        testCases: [
          { id: "tc-u4-t6-q3-1", label: "Mode 2", stdin: "5 6\n2 4 2 5 4 2", expectedStdout: "Mode=2 Count=3" },
          { id: "tc-u4-t6-q3-2", label: "Tie Keep Lowest", stdin: "4 4\n3 1 3 1", expectedStdout: "Mode=1 Count=2" }
        ],
        hints: ["Loop `i = 1..maxId` with strict `if (counts[i] > bestFreq)` so ties preserve lower `i`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int maxId, m, id;
    if (scanf("%d %d", &maxId, &m) == 2 && maxId > 0) {
        int *counts = (int *)calloc((size_t)(maxId + 1), sizeof(int));
        if (!counts) return 1;
        for (int i = 0; i < m; i++) {
            scanf("%d", &id);
            if (id >= 1 && id <= maxId) counts[id]++;
        }
        int bestId = 1, bestFreq = -1;
        for (int i = 1; i <= maxId; i++) {
            if (counts[i] > bestFreq) {
                bestFreq = counts[i];
                bestId = i;
            }
        }
        printf("Mode=%d Count=%d\\n", bestId, bestFreq);
        free(counts);
    }
    return 0;
}
`,
        solutionExplanation:
          "Using calloc() gives an already zeroed frequency array ready for counting IDs without needing a separate zeroing loop."
      },
      {
        id: "esc-u4-t6-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t6",
        topicTitle: "calloc()",
        title: "Compare Contiguous calloc() Allocation for Char Buffers",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Allocate a char array `buf = calloc((size_t)(n + 1), sizeof(char))`. Fill only even indices `0, 2, 4, ...` (< n) with `'#'` and odd indices with `'-'`—notice `buf[n]` is ALREADY `'\\0'` thanks to `calloc`! Print `buf`.",
        inputFormat: "Positive integer N.",
        outputFormat: "Alternating #- string of length N.",
        examples: [{ input: "5", output: "#-#-#" }],
        constraints: ["1 <= N <= 100"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    char *buf = (char *)calloc((size_t)(n + 1), sizeof(char));
    // Fill 0..n-1 with '#' on even and '-' on odd; buf[n] is already '\\0'!
    
    free(buf);
    return 0;
}
`,
        defaultInput: "5",
        testCases: [
          { id: "tc-u4-t6-q4-1", label: "Length 5", stdin: "5", expectedStdout: "#-#-#" },
          { id: "tc-u4-t6-q4-2", label: "Length 2", stdin: "2", expectedStdout: "#-" }
        ],
        hints: ["`buf[i] = (i % 2 == 0) ? '#' : '-';`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    if (scanf("%d", &n) == 1 && n > 0) {
        char *buf = (char *)calloc((size_t)(n + 1), sizeof(char));
        if (!buf) return 1;
        for (int i = 0; i < n; i++) buf[i] = (i % 2 == 0) ? '#' : '-';
        printf("%s\\n", buf);
        free(buf);
    }
    return 0;
}
`,
        solutionExplanation:
          "Because calloc sets every byte to zero, a char buffer starts pre-filled with '\\0' terminators cleanly."
      },
      {
        id: "esc-u4-t6-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t6",
        topicTitle: "calloc()",
        title: "Club Attendance Bitset Tracker Using calloc()",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "A workshop tracks `S` enrolled roll IDs (`0`..`S-1`) initialized to absent (`0`) via `calloc(S, sizeof(int))`. Next come `K` check-in roll IDs marking `present[id] = 1` (duplicates ignored cleanly!). Output `Present=<cnt> Absent=<S-cnt>`.",
        inputFormat: "Line 1: S K\nLine 2: K check-in roll IDs.",
        outputFormat: "Present=<cnt> Absent=<S-cnt>",
        examples: [{ input: "6 4\n0 2 2 5", output: "Present=3 Absent=3", explanation: "Unique present IDs are 0, 2, 5 -> count 3." }],
        constraints: ["1 <= S <= 1000", "0 <= K <= 1000"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int s, k, id;
    scanf("%d %d", &s, &k);
    // Use calloc(s, sizeof(int)) to track unique attendance flags
    
    return 0;
}
`,
        defaultInput: "6 4\n0 2 2 5",
        testCases: [
          { id: "tc-u4-t6-q5-1", label: "Duplicate Check-Ins", stdin: "6 4\n0 2 2 5", expectedStdout: "Present=3 Absent=3" },
          { id: "tc-u4-t6-q5-2", label: "No Check-Ins", stdin: "5 0", expectedStdout: "Present=0 Absent=5" }
        ],
        hints: ["Set `present[id] = 1;` so duplicate scans still count only once when summing `0..s-1`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int s, k, id;
    if (scanf("%d %d", &s, &k) == 2 && s > 0) {
        int *present = (int *)calloc((size_t)s, sizeof(int));
        if (!present) return 1;
        for (int i = 0; i < k; i++) {
            scanf("%d", &id);
            if (id >= 0 && id < s) present[id] = 1;
        }
        int pCnt = 0;
        for (int i = 0; i < s; i++) pCnt += present[i];
        printf("Present=%d Absent=%d\\n", pCnt, s - pCnt);
        free(present);
    }
    return 0;
}
`,
        solutionExplanation:
          "Mark attended[id] = 1 in a calloc()-zeroed array so repeated attendance logs for the same student are counted only once."
      }
    ]
  },

  // =========================================================================
  // TOPIC 7: realloc() (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t7",
    topicNumber: 7,
    title: "realloc()",
    summary:
      "`void *realloc(void *ptr, size_t newBytes)`: dynamically expanding/shrinking heap buffers while preserving existing data, plus safe temp-pointer reassignment.",
    questions: [
      {
        id: "esc-u4-t7-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t7",
        topicTitle: "realloc()",
        title: "Expand Heap Array From Size N to N + M With realloc()",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Allocate `arr` of initial size `N` via `malloc`, read `N` integers, resize `arr` cleanly via `realloc` to size `N + M`, append `M` more integers (`N..N+M-1`), and print all `N + M` integers confirming original values stayed intact!",
        inputFormat: "Line 1: N M\nLine 2: N integers\nLine 3: M integers",
        outputFormat: "All N + M space-separated integers.",
        examples: [{ input: "2 3\n10 20\n30 40 50", output: "10 20 30 40 50" }],
        constraints: ["1 <= N, M <= 200"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    int *arr = (int *)malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    // Resize arr safely to (n + m) * sizeof(int) via realloc()
    
    free(arr);
    return 0;
}
`,
        defaultInput: "2 3\n10 20\n30 40 50",
        testCases: [
          { id: "tc-u4-t7-q1-1", label: "Expand 2 -> 5", stdin: "2 3\n10 20\n30 40 50", expectedStdout: "10 20 30 40 50" },
          { id: "tc-u4-t7-q1-2", label: "Expand 1 -> 2", stdin: "1 1\n5\n9", expectedStdout: "5 9" }
        ],
        hints: ["Assign `int *tmp = realloc(arr, (size_t)(n + m) * sizeof(int)); if (!tmp) { free(arr); return 1; } arr = tmp;`."],
        sampleSolution: `// realloc(arr, newSize) grows your existing heap array to hold n + m items while keeping the original n numbers intact.
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, m;
    // Read input values
    if (scanf("%d %d", &n, &m) == 2 && n > 0 && m >= 0) {
        int *arr = (int *)malloc((size_t)n * sizeof(int));
        if (!arr) return 1;
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        int *tmp = (int *)realloc(arr, (size_t)(n + m) * sizeof(int));
        if (!tmp) { free(arr); return 1; }
        arr = tmp;
        for (int i = n; i < n + m; i++) scanf("%d", &arr[i]);
        for (int i = 0; i < n + m; i++) printf("%s%d", i ? " " : "", arr[i]);
        printf("\\n");
        free(arr);
    }
    return 0;
}
`,
        solutionExplanation:
          "realloc(arr, newSize) grows your existing heap array to hold n + m items while keeping the original n numbers intact."
      },
      {
        id: "esc-u4-t7-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t7",
        topicTitle: "realloc()",
        title: "Safe Temporary Pointer Pattern & Leak Prevention",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "Writing `ptr = realloc(ptr, ...);` directly risks losing the original pointer and leaking memory if `realloc` ever fails and returns `NULL`! Also fix the missing `sizeof(int)` multiplier in the starter `realloc` call cleanly using `int *tmp`.",
        inputFormat: "Initial x1, x2, and appended x3.",
        outputFormat: "<x1> <x2> <x3>",
        examples: [{ input: "7 14 21", output: "7 14 21" }],
        constraints: ["Use safe tmp = realloc(...) pattern with sizeof(int)"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *p = (int *)malloc(2 * sizeof(int));
    scanf("%d %d", &p[0], &p[1]);
    // BUG: overwrites p directly AND forgot sizeof(int) on realloc!
    p = (int *)realloc(p, 3);
    scanf("%d", &p[2]);
    printf("%d %d %d\\n", p[0], p[1], p[2]);
    free(p);
    return 0;
}
`,
        defaultInput: "7 14 21",
        testCases: [
          { id: "tc-u4-t7-q2-1", label: "7 14 21", stdin: "7 14 21", expectedStdout: "7 14 21" },
          { id: "tc-u4-t7-q2-2", label: "Negatives", stdin: "-1 -2 -3", expectedStdout: "-1 -2 -3" }
        ],
        hints: ["`int *tmp = (int *)realloc(p, 3 * sizeof(int)); if (!tmp) { free(p); return 1; } p = tmp;`."],
        sampleSolution: `// Save realloc's return value in a temporary pointer first. Only overwrite arr after checking tmp != NULL so you do not lose your data on failure.
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *p = (int *)malloc(2 * sizeof(int));
    if (!p) return 1;
    // Read input values
    scanf("%d %d", &p[0], &p[1]);
    int *tmp = (int *)realloc(p, 3 * sizeof(int));
    if (!tmp) {
        free(p);
        return 1;
    }
    p = tmp;
    scanf("%d", &p[2]);
    printf("%d %d %d\\n", p[0], p[1], p[2]);
    free(p);
    return 0;
}
`,
        solutionExplanation:
          "Save realloc's return value in a temporary pointer first. Only overwrite arr after checking tmp != NULL so you do not lose your data on failure."
      },
      {
        id: "esc-u4-t7-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t7",
        topicTitle: "realloc()",
        title: "Shrink Oversized Buffer Down to Active Count",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Read integers until `-1` (up to 100 max) into an initial buffer of capacity 100, count actual items `len`, then shrink the buffer down cleanly with `realloc(arr, len * sizeof(int))` (if `len > 0`) and print `ShrunkCount=<len> Last=<val>`.",
        inputFormat: "Integers ending with -1.",
        outputFormat: "ShrunkCount=<len> Last=<val> (or ShrunkCount=0)",
        examples: [{ input: "10 25 40 -1", output: "ShrunkCount=3 Last=40" }],
        constraints: ["Ends with -1; max 100 values before -1"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = (int *)malloc(100 * sizeof(int));
    int x, len = 0;
    while (len < 100 && scanf("%d", &x) == 1 && x != -1) arr[len++] = x;
    // Shrink via realloc if len > 0, else free(arr)
    
    return 0;
}
`,
        defaultInput: "10 25 40 -1",
        testCases: [
          { id: "tc-u4-t7-q3-1", label: "Shrink to 3", stdin: "10 25 40 -1", expectedStdout: "ShrunkCount=3 Last=40" },
          { id: "tc-u4-t7-q3-2", label: "Zero Items", stdin: "-1", expectedStdout: "ShrunkCount=0" }
        ],
        hints: ["If `len == 0`, call `free(arr)` directly and print `ShrunkCount=0\\n`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = (int *)malloc(100 * sizeof(int));
    if (!arr) return 1;
    int x, len = 0;
    while (len < 100 && scanf("%d", &x) == 1 && x != -1) arr[len++] = x;
    if (len == 0) {
        free(arr);
        printf("ShrunkCount=0\\n");
    } else {
        int *shrunk = (int *)realloc(arr, (size_t)len * sizeof(int));
        if (shrunk) arr = shrunk;
        printf("ShrunkCount=%d Last=%d\\n", len, arr[len - 1]);
        free(arr);
    }
    return 0;
}
`,
        solutionExplanation:
          "After keeping only valid items, call realloc(arr, count * sizeof(int)) to trim away unused extra memory."
      },
      {
        id: "esc-u4-t7-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t7",
        topicTitle: "realloc()",
        title: "Verify realloc(NULL, size) Behaves Like malloc()",
        questionType: "conceptual",
        difficulty: "Intermediate",
        problemDescription:
          "By the ISO C standard, calling `realloc(NULL, bytes)` behaves identically to `malloc(bytes)`! Initialize `int *vec = NULL;` and read integers in chunks until EOF, growing capacity using `realloc(vec, ...)` cleanly from `NULL`.",
        inputFormat: "Arbitrary stream of integers until EOF.",
        outputFormat: "Read=<len> Sum=<total>",
        examples: [{ input: "3 7 10 5", output: "Read=4 Sum=25" }],
        constraints: ["Start strictly with `int *vec = NULL` (never call malloc!)"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *vec = NULL;
    int len = 0, x;
    // Grow vec from NULL using realloc() for each scanned integer
    
    free(vec);
    return 0;
}
`,
        defaultInput: "3 7 10 5",
        testCases: [
          { id: "tc-u4-t7-q4-1", label: "4 Items", stdin: "3 7 10 5", expectedStdout: "Read=4 Sum=25" },
          { id: "tc-u4-t7-q4-2", label: "Empty Stream", stdin: "", expectedStdout: "Read=0 Sum=0" }
        ],
        hints: ["Notice `free(NULL)` is also guaranteed to be a safe no-op by standard C!"],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *vec = NULL;
    int len = 0, x;
    long long sum = 0;
    while (scanf("%d", &x) == 1) {
        int *tmp = (int *)realloc(vec, (size_t)(len + 1) * sizeof(int));
        if (!tmp) { free(vec); return 1; }
        vec = tmp;
        vec[len++] = x;
        sum += x;
    }
    printf("Read=%d Sum=%lld\\n", len, sum);
    free(vec);
    return 0;
}
`,
        solutionExplanation:
          "Calling realloc(NULL, size) behaves identically to malloc(size), so one growing loop handles both the first allocation and later expansions."
      },
      {
        id: "esc-u4-t7-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t7",
        topicTitle: "realloc()",
        title: "Doubling-Capacity Dynamic Vector Growth Simulation",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Growing by `+1` on every append costs O(N^2) copies, whereas doubling capacity (`cap = (cap == 0) ? 2 : cap * 2`) achieves O(1) amortized append! Start at `cap = 2` via `malloc`, read `N` integers doubling `cap` via `realloc` whenever `len == cap`, and output `Size=<N> Cap=<final_cap> Sum=<total>`.",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "Size=<N> Cap=<power_of_2_cap> Sum=<total>",
        examples: [{ input: "5\n1 2 3 4 5", output: "Size=5 Cap=8 Sum=15", explanation: "Starts cap=2 -> doubles to 4 at index 2 -> doubles to 8 at index 4." }],
        constraints: ["1 <= N <= 1000"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, x;
    scanf("%d", &n);
    int cap = 2, len = 0;
    int *arr = (int *)malloc((size_t)cap * sizeof(int));
    // Loop n times, double cap with realloc whenever len == cap
    
    free(arr);
    return 0;
}
`,
        defaultInput: "5\n1 2 3 4 5",
        testCases: [
          { id: "tc-u4-t7-q5-1", label: "5 -> Cap 8", stdin: "5\n1 2 3 4 5", expectedStdout: "Size=5 Cap=8 Sum=15" },
          { id: "tc-u4-t7-q5-2", label: "2 -> Cap 2", stdin: "2\n10 20", expectedStdout: "Size=2 Cap=2 Sum=30" }
        ],
        hints: ["Before writing `arr[len++] = x`, test `if (len == cap) { cap *= 2; arr = realloc(arr, cap * sizeof(int)); }`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n, x;
    if (scanf("%d", &n) == 1 && n > 0) {
        int cap = 2, len = 0;
        long long sum = 0;
        int *arr = (int *)malloc((size_t)cap * sizeof(int));
        if (!arr) return 1;
        for (int i = 0; i < n; i++) {
            scanf("%d", &x);
            if (len == cap) {
                cap *= 2;
                int *tmp = (int *)realloc(arr, (size_t)cap * sizeof(int));
                if (!tmp) { free(arr); return 1; }
                arr = tmp;
            }
            arr[len++] = x;
            sum += x;
        }
        printf("Size=%d Cap=%d Sum=%lld\\n", len, cap, sum);
        free(arr);
    }
    return 0;
}
`,
        solutionExplanation:
          "When an array fills up, double its capacity with realloc() (cap *= 2) to reduce how often memory needs to be copied."
      }
    ]
  }
];

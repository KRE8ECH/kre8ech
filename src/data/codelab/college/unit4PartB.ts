import { CollegeTopic } from "@/types/codelab";

export const unit4TopicsPartB: CollegeTopic[] = [
  // =========================================================================
  // TOPIC 8: free() (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t8",
    topicNumber: 8,
    title: "free()",
    summary:
      "Returning heap allocations with `free(ptr)`, setting `ptr = NULL;` afterward to prevent dangling pointers, avoiding double-free bugs, and why `free(NULL)` is safe.",
    questions: [
      {
        id: "esc-u4-t8-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t8",
        topicTitle: "free()",
        title: "Release Heap Pointer & Nullify Dangling Reference",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Allocate a dynamic integer via `malloc`, read integer `v` into `*p`, store `saved = *p`, then call `free(p); p = NULL;` so `p` never becomes a dangling pointer! Print `Saved=<saved> PtrIsNull=<1>`.",
        inputFormat: "Single integer v.",
        outputFormat: "Saved=<v> PtrIsNull=1",
        examples: [{ input: "88", output: "Saved=88 PtrIsNull=1" }],
        constraints: ["Set p = NULL after calling free(p)"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *p = (int *)malloc(sizeof(int));
    scanf("%d", p);
    int saved = *p;
    // Free p and reset p = NULL to eliminate dangling pointer
    
    printf("Saved=%d PtrIsNull=%d\\n", saved, p == NULL);
    return 0;
}
`,
        defaultInput: "88",
        testCases: [
          { id: "tc-u4-t8-q1-1", label: "v = 88", stdin: "88", expectedStdout: "Saved=88 PtrIsNull=1" },
          { id: "tc-u4-t8-q1-2", label: "v = -3", stdin: "-3", expectedStdout: "Saved=-3 PtrIsNull=1" }
        ],
        hints: ["Add `free(p); p = NULL;` cleanly."],
        sampleSolution: `// Always free(p) when done, and set p = NULL right afterward so you can safely see the pointer is no longer active.
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *p = (int *)malloc(sizeof(int));
    if (!p) return 1;
    // Read input values
    if (scanf("%d", p) == 1) {
        int saved = *p;
        free(p);
        p = NULL;
        printf("Saved=%d PtrIsNull=%d\\n", saved, p == NULL ? 1 : 0);
    } else {
        free(p);
    }
    return 0;
}
`,
        solutionExplanation:
          "Always free(p) when done, and set p = NULL right afterward so you can safely see the pointer is no longer active."
      },
      {
        id: "esc-u4-t8-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t8",
        topicTitle: "free()",
        title: "Verify Safe No-Op Semantics of free(NULL)",
        questionType: "conceptual",
        difficulty: "Beginner",
        problemDescription:
          "The C standard guarantees `free(NULL)` performs zero work cleanly without crashing! Test this by allocating `p` ONLY when flag `allocFlag == 1` (leaving `p = NULL` when `0`), doing arithmetic if non-NULL, and calling `free(p)` unconditionally at exit.",
        inputFormat: "Two integers allocFlag (0/1) and value X.",
        outputFormat: "Out=<X*2> if flag == 1, else NO_ALLOC_SAFE_FREE",
        examples: [
          { input: "0 10", output: "NO_ALLOC_SAFE_FREE" },
          { input: "1 10", output: "Out=20" }
        ],
        constraints: ["allocFlag in {0, 1}"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int flag, x;
    scanf("%d %d", &flag, &x);
    int *p = NULL;
    // Allocate p only when flag == 1, compute, then call free(p) unconditionally
    
    free(p);
    return 0;
}
`,
        defaultInput: "0 10",
        testCases: [
          { id: "tc-u4-t8-q2-1", label: "flag 0 -> free(NULL)", stdin: "0 10", expectedStdout: "NO_ALLOC_SAFE_FREE" },
          { id: "tc-u4-t8-q2-2", label: "flag 1 -> allocated", stdin: "1 10", expectedStdout: "Out=20" }
        ],
        hints: ["`if (flag == 1) { p = malloc(sizeof(int)); *p = x * 2; printf(\"Out=%d\\n\", *p); } else printf(\"NO_ALLOC_SAFE_FREE\\n\");`."],
        sampleSolution: `// Calling free(NULL) is completely safe in C and does nothing, making cleanup logic simple and safe.
#include <stdio.h>
#include <stdlib.h>

int main() {
    int flag, x;
    // Read input values
    if (scanf("%d %d", &flag, &x) == 2) {
        int *p = NULL;
        if (flag == 1) {
            p = (int *)malloc(sizeof(int));
            if (p) {
                *p = x * 2;
                printf("Out=%d\\n", *p);
            }
        } else {
            printf("NO_ALLOC_SAFE_FREE\\n");
        }
        free(p);
    }
    return 0;
}
`,
        solutionExplanation:
          "Calling free(NULL) is completely safe in C and does nothing, making cleanup logic simple and safe."
      },
      {
        id: "esc-u4-t8-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t8",
        topicTitle: "free()",
        title: "Eliminate Double-Free Heap Corruption Crash",
        questionType: "error-fix",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Calling `free(buf)` TWICE on the same heap address corrupts allocator metadata and triggers `double free or corruption` runtime crashes! Look at the starter code calling `free(buf)` inside `process()` AND again inside `main()`! Fix cleanup ownership so `buf` is freed strictly once and set `NULL`.",
        inputFormat: "Three integers a b c.",
        outputFormat: "Max=<max_value>",
        examples: [{ input: "10 45 22", output: "Max=45" }],
        constraints: ["Free heap pointer strictly once"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int getMaxAndPrint(int *buf, int n) {
    int m = buf[0];
    for (int i = 1; i < n; i++) if (buf[i] > m) m = buf[i];
    free(buf); // BUG: frees caller's buffer silently while caller ALSO calls free(buf)!
    return m;
}

int main() {
    int *buf = (int *)malloc(3 * sizeof(int));
    scanf("%d %d %d", &buf[0], &buf[1], &buf[2]);
    printf("Max=%d\\n", getMaxAndPrint(buf, 3));
    free(buf); // DOUBLE FREE CRASH!
    return 0;
}
`,
        defaultInput: "10 45 22",
        testCases: [
          { id: "tc-u4-t8-q3-1", label: "10 45 22", stdin: "10 45 22", expectedStdout: "Max=45" },
          { id: "tc-u4-t8-q3-2", label: "-9 -1 -5", stdin: "-9 -1 -5", expectedStdout: "Max=-1" }
        ],
        hints: ["Rule of thumb: whoever allocates (`main`) should be the single owner calling `free()`! Remove `free(buf)` from `getMaxAndPrint`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int getMaxAndPrint(const int *buf, int n) {
    int m = buf[0];
    for (int i = 1; i < n; i++) if (buf[i] > m) m = buf[i];
    return m;
}

int main() {
    int *buf = (int *)malloc(3 * sizeof(int));
    if (!buf) return 1;
    if (scanf("%d %d %d", &buf[0], &buf[1], &buf[2]) == 3) {
        printf("Max=%d\\n", getMaxAndPrint(buf, 3));
    }
    free(buf);
    buf = NULL;
    return 0;
}
`,
        solutionExplanation:
          "Never call free() twice on the same address. Release memory once at the end after reading all items."
      },
      {
        id: "esc-u4-t8-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t8",
        topicTitle: "free()",
        title: "Clean Teardown Order for Nested Dynamic Struct Fields",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Define `struct Packet { int id; char *payload; };`. Allocate BOTH `Packet *pkt = malloc(sizeof(Packet))` AND `pkt->payload = malloc(50)`. Read `id` and word into `payload`, print `ID=<id> Payload=<payload>`, then free inner `pkt->payload` BEFORE freeing outer `pkt`!",
        inputFormat: "Integer id followed by single-word payload.",
        outputFormat: "ID=<id> Payload=<word>",
        examples: [{ input: "701 PingOK", output: "ID=701 Payload=PingOK" }],
        constraints: ["Must allocate and free payload BEFORE freeing pkt!"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    char *payload;
} Packet;

int main() {
    // Allocate pkt, allocate pkt->payload, read, print, free inner THEN outer
    
    return 0;
}
`,
        defaultInput: "701 PingOK",
        testCases: [
          { id: "tc-u4-t8-q4-1", label: "Packet 701", stdin: "701 PingOK", expectedStdout: "ID=701 Payload=PingOK" },
          { id: "tc-u4-t8-q4-2", label: "Packet 404", stdin: "404 Retry", expectedStdout: "ID=404 Payload=Retry" }
        ],
        hints: ["If you call `free(pkt)` first, reading `pkt->payload` afterward becomes Use-After-Free! Always `free(pkt->payload); free(pkt);`."],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    char *payload;
} Packet;

int main() {
    Packet *pkt = (Packet *)malloc(sizeof(Packet));
    if (!pkt) return 1;
    pkt->payload = (char *)malloc(50 * sizeof(char));
    if (!pkt->payload) { free(pkt); return 1; }
    if (scanf("%d %49s", &pkt->id, pkt->payload) == 2) {
        printf("ID=%d Payload=%s\\n", pkt->id, pkt->payload);
    }
    free(pkt->payload);
    pkt->payload = NULL;
    free(pkt);
    pkt = NULL;
    return 0;
}
`,
        solutionExplanation:
          "When a struct owns a dynamically allocated field, free the inner pointer field first, then free the struct itself."
      },
      {
        id: "esc-u4-t8-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t8",
        topicTitle: "free()",
        title: "Zero-Leak Multi-Batch Buffer Reset Loop",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "A telemetry service processes `B` independent batches inside a loop; each batch allocates `k` integers via `malloc`, finds that batch's minimum, and MUST `free()` its heap block before starting the next batch! Output `Min_1 Min_2 ... Min_B`.",
        inputFormat: "Line 1: B\nFor each batch: first integer k, followed by k integers.",
        outputFormat: "Space-separated minimum of each batch.",
        examples: [{ input: "2\n3 10 4 8\n2 99 12", output: "4 12" }],
        constraints: ["1 <= B <= 20", "1 <= k <= 100"],
        starterCode: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int b, k;
    scanf("%d", &b);
    // For each batch: allocate k ints, compute min, print, and free immediately!
    
    return 0;
}
`,
        defaultInput: "2\n3 10 4 8\n2 99 12",
        testCases: [
          { id: "tc-u4-t8-q5-1", label: "2 Batches", stdin: "2\n3 10 4 8\n2 99 12", expectedStdout: "4 12" },
          { id: "tc-u4-t8-q5-2", label: "3 Batches", stdin: "3\n1 -5\n2 10 20\n3 3 2 1", expectedStdout: "-5 10 1" }
        ],
        hints: ["Never overwrite `int *buf` across loop iterations before calling `free(buf)` on the previous batch!"],
        sampleSolution: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int b, k;
    if (scanf("%d", &b) == 1) {
        for (int t = 0; t < b; t++) {
            scanf("%d", &k);
            int *buf = (int *)malloc((size_t)k * sizeof(int));
            for (int i = 0; i < k; i++) scanf("%d", &buf[i]);
            int mn = buf[0];
            for (int i = 1; i < k; i++) if (buf[i] < mn) mn = buf[i];
            printf("%s%d", t ? " " : "", mn);
            free(buf);
        }
        printf("\\n");
    }
    return 0;
}
`,
        solutionExplanation:
          "If a loop calls malloc() for each batch, it must call free() before starting the next batch so memory does not leak."
      }
    ]
  },

  // =========================================================================
  // TOPIC 9: Structures (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t9",
    topicNumber: 9,
    title: "Structures",
    summary:
      "`struct` composite types, dot `.` vs arrow `->` member access, nested structures, `typedef struct`, and struct padding awareness.",
    questions: [
      {
        id: "esc-u4-t9-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t9",
        topicTitle: "Structures",
        title: "Define & Populate Book struct Using Dot Operator",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Define `struct Book { int id; char title[50]; float price; };`. Read `id`, single-word `title`, and `price`, apply 10% discount (`b.price *= 0.9f`), and print `ID=<id> Title=<title> Discounted=<2 decimals>`.",
        inputFormat: "id title price",
        outputFormat: "ID=<id> Title=<title> Discounted=<2 decimals>",
        examples: [{ input: "105 CPrimer 500", output: "ID=105 Title=CPrimer Discounted=450.00" }],
        constraints: ["title has no spaces"],
        starterCode: `#include <stdio.h>

struct Book {
    int id;
    char title[50];
    float price;
};

int main() {
    struct Book b;
    scanf("%d %49s %f", &b.id, b.title, &b.price);
    // Apply 10% discount and print cleanly
    
    return 0;
}
`,
        defaultInput: "105 CPrimer 500",
        testCases: [
          { id: "tc-u4-t9-q1-1", label: "Book 105", stdin: "105 CPrimer 500", expectedStdout: "ID=105 Title=CPrimer Discounted=450.00" },
          { id: "tc-u4-t9-q1-2", label: "Book 202", stdin: "202 Algorithms 250", expectedStdout: "ID=202 Title=Algorithms Discounted=225.00" }
        ],
        hints: ["Access direct struct fields with `.` (`b.price *= 0.9f;`)."],
        sampleSolution: `// Define a Book struct to bundle id, title, and price together, fill each field with the dot operator (.), apply the 10% discount, and print.
#include <stdio.h>

struct Book {
    int id;
    char title[50];
    float price;
};

int main() {
    struct Book b;
    // Read input values
    if (scanf("%d %49s %f", &b.id, b.title, &b.price) == 3) {
        b.price *= 0.9f;
        printf("ID=%d Title=%s Discounted=%.2f\\n", b.id, b.title, b.price);
    }
    return 0;
}
`,
        solutionExplanation:
          "Define a Book struct to bundle id, title, and price together, fill each field with the dot operator (.), apply the 10% discount, and print.",
    friendlyDemoCode: "#include <stdio.h>\n\nstruct Book {\n    int id;\n    char title[50];\n    double price;\n};\n\nint main() {\n    struct Book b;\n    printf(\"Enter Book ID, Title, and Price: \");\n    if (scanf(\"%d %49s %lf\", &b.id, b.title, &b.price) != 3) return 1;\n\n    double discounted = b.price * 0.90;\n    printf(\"Book ID: %d\\n\", b.id);\n    printf(\"Book Title: %s\\n\", b.title);\n    printf(\"Discounted Price: %.2f\\n\", discounted);\n    return 0;\n}\n"
      },
      {
        id: "esc-u4-t9-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t9",
        topicTitle: "Structures",
        title: "Fix Arrow (->) vs Dot (.) Struct Member Mistake",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "When accessing a struct via a VALUE variable, use `.`; when accessing via a POINTER (`struct Point *pt`), use `->` (or `(*pt).x`). Notice `pt.x` and `pt.y` fail compilation because `pt` is a pointer! Fix `translatePoint` using `->`.",
        inputFormat: "x y dx dy",
        outputFormat: "(<x+dx>, <y+dy>)",
        examples: [{ input: "3 4 5 -2", output: "(8, 2)" }],
        constraints: ["Fix pointer member access inside translatePoint"],
        starterCode: `#include <stdio.h>

typedef struct {
    int x;
    int y;
} Point;

void translatePoint(Point *pt, int dx, int dy) {
    pt.x += dx; // COMPILE ERROR: pt is a pointer! Use ->
    pt.y += dy;
}

int main() {
    Point p;
    int dx, dy;
    scanf("%d %d %d %d", &p.x, &p.y, &dx, &dy);
    translatePoint(&p, dx, dy);
    printf("(%d, %d)\\n", p.x, p.y);
    return 0;
}
`,
        defaultInput: "3 4 5 -2",
        testCases: [
          { id: "tc-u4-t9-q2-1", label: "Translate Point", stdin: "3 4 5 -2", expectedStdout: "(8, 2)" },
          { id: "tc-u4-t9-q2-2", label: "Zero Shift", stdin: "0 0 10 20", expectedStdout: "(10, 20)" }
        ],
        hints: ["Change `pt.x` -> `pt->x` and `pt.y` -> `pt->y`."],
        sampleSolution: `// Use the dot (.) operator on struct variables, and use the arrow (->) operator whenever accessing fields through a struct pointer.
#include <stdio.h>

typedef struct {
    int x;
    int y;
} Point;

void translatePoint(Point *pt, int dx, int dy) {
    pt->x += dx;
    pt->y += dy;
}

int main() {
    Point p;
    int dx, dy;
    // Read input values
    if (scanf("%d %d %d %d", &p.x, &p.y, &dx, &dy) == 4) {
        translatePoint(&p, dx, dy);
        printf("(%d, %d)\\n", p.x, p.y);
    }
    return 0;
}
`,
        solutionExplanation:
          "Use the dot (.) operator on struct variables, and use the arrow (->) operator whenever accessing fields through a struct pointer."
      },
      {
        id: "esc-u4-t9-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t9",
        topicTitle: "Structures",
        title: "Nested Structures: Student With Embedded Date of Joining",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Embed `struct Date { int day, month, year; }` inside `struct Member { int id; struct Date joined; }`. Read `id day month year` and format output cleanly with zero-padded date (`ID=<id> Joined=DD/MM/YYYY`).",
        inputFormat: "id day month year",
        outputFormat: "ID=<id> Joined=%02d/%02d/%04d",
        examples: [{ input: "12 5 9 2026", output: "ID=12 Joined=05/09/2026" }],
        constraints: ["Access nested fields using m.joined.day etc."],
        starterCode: `#include <stdio.h>

struct Date {
    int day, month, year;
};

struct Member {
    int id;
    struct Date joined;
};

int main() {
    struct Member m;
    // Read into m.id and m.joined.day/month/year and print formatted date
    
    return 0;
}
`,
        defaultInput: "12 5 9 2026",
        testCases: [
          { id: "tc-u4-t9-q3-1", label: "Member 12", stdin: "12 5 9 2026", expectedStdout: "ID=12 Joined=05/09/2026" },
          { id: "tc-u4-t9-q3-2", label: "Double-Digit Date", stdin: "99 25 12 2025", expectedStdout: "ID=99 Joined=25/12/2025" }
        ],
        hints: ["Chain dot operators: `scanf(\"%d %d %d %d\", &m.id, &m.joined.day, &m.joined.month, &m.joined.year)`."],
        sampleSolution: `#include <stdio.h>

struct Date {
    int day, month, year;
};

struct Member {
    int id;
    struct Date joined;
};

int main() {
    struct Member m;
    if (scanf("%d %d %d %d", &m.id, &m.joined.day, &m.joined.month, &m.joined.year) == 4) {
        printf("ID=%d Joined=%02d/%02d/%04d\\n",
               m.id, m.joined.day, m.joined.month, m.joined.year);
    }
    return 0;
}
`,
        solutionExplanation:
          "A struct can contain another struct as a field (such as JoiningDate inside Student), letting you reach fields cleanly with s.doj.day."
      },
      {
        id: "esc-u4-t9-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t9",
        topicTitle: "Structures",
        title: "Compare Complex Numbers & Multiply Via Struct Return",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Define `typedef struct { double re, im; } Complex;`. Implement `Complex multiplyComplex(Complex a, Complex b)` using `(ac - bd) + (ad + bc)i`, returning the resulting `Complex` struct by value! Print `Prod=<re>+<i>i` (`%.2f%+.2fi`).",
        inputFormat: "a.re a.im b.re b.im",
        outputFormat: "<re to 2 dec><+/-im to 2 dec>i",
        examples: [{ input: "2 3 1 -4", output: "14.00-5.00i", explanation: "(2*1 - 3*(-4)) + (2*(-4) + 3*1)i = 14 - 5i" }],
        constraints: ["Must return Complex struct cleanly"],
        starterCode: `#include <stdio.h>

typedef struct {
    double re;
    double im;
} Complex;

Complex multiplyComplex(Complex a, Complex b) {
    Complex res = {0.0, 0.0};
    // Formula: re = a.re*b.re - a.im*b.im, im = a.re*b.im + a.im*b.re
    return res;
}

int main() {
    Complex a, b;
    scanf("%lf %lf %lf %lf", &a.re, &a.im, &b.re, &b.im);
    Complex p = multiplyComplex(a, b);
    printf("%.2f%+.2fi\\n", p.re, p.im);
    return 0;
}
`,
        defaultInput: "2 3 1 -4",
        testCases: [
          { id: "tc-u4-t9-q4-1", label: "(2+3i)*(1-4i)", stdin: "2 3 1 -4", expectedStdout: "14.00-5.00i" },
          { id: "tc-u4-t9-q4-2", label: "i * i = -1", stdin: "0 1 0 1", expectedStdout: "-1.00+0.00i" }
        ],
        hints: ["Assign `res.re = a.re * b.re - a.im * b.im;` and `res.im = a.re * b.im + a.im * b.re;`."],
        sampleSolution: `#include <stdio.h>

typedef struct {
    double re;
    double im;
} Complex;

Complex multiplyComplex(Complex a, Complex b) {
    Complex res;
    res.re = a.re * b.re - a.im * b.im;
    res.im = a.re * b.im + a.im * b.re;
    return res;
}

int main() {
    Complex a, b;
    if (scanf("%lf %lf %lf %lf", &a.re, &a.im, &b.re, &b.im) == 4) {
        Complex p = multiplyComplex(a, b);
        printf("%.2f%+.2fi\\n", p.re, p.im);
    }
    return 0;
}
`,
        solutionExplanation:
          "Functions can accept struct values cleanly and return a combined Complex result struct with both real and imaginary parts."
      },
      {
        id: "esc-u4-t9-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t9",
        topicTitle: "Structures",
        title: "Inspect Memory Alignment Padding vs Optimal Field Order",
        questionType: "conceptual",
        difficulty: "Application-based",
        problemDescription:
          "Compilers insert padding bytes inside `struct`s to align multi-byte members! `struct Unpacked { char a; int b; char c; };` takes **12 bytes**, whereas reordering fields largest-to-smallest `struct Packed { int b; char a; char c; };` shrinks it cleanly to **8 bytes**! Verify BOTH using `sizeof()`.",
        inputFormat: "No input required.",
        outputFormat: "Unpacked=12 Compact=8",
        examples: [{ input: "(none)", output: "Unpacked=12 Compact=8" }],
        constraints: ["Inspect exact sizeof() of both structs"],
        starterCode: `#include <stdio.h>

struct Unpacked {
    char a;
    int b;
    char c;
};

struct Compact {
    // Reorder int b, char a, char c to minimize padding!
    char a;
    int b;
    char c;
};

int main() {
    printf("Unpacked=%zu Compact=%zu\\n",
           sizeof(struct Unpacked), sizeof(struct Compact));
    return 0;
}
`,
        defaultInput: "",
        testCases: [
          { id: "tc-u4-t9-q5-1", label: "Alignment Padding 12 vs 8", stdin: "", expectedStdout: "Unpacked=12 Compact=8" }
        ],
        hints: ["Place `int b;` first inside `struct Compact`, followed by `char a; char c;`."],
        sampleSolution: `#include <stdio.h>

struct Unpacked {
    char a;
    int b;
    char c;
};

struct Compact {
    int b;
    char a;
    char c;
};

int main() {
    printf("Unpacked=%zu Compact=%zu\\n",
           sizeof(struct Unpacked), sizeof(struct Compact));
    return 0;
}
`,
        solutionExplanation:
          "Grouping fields from largest size to smallest lets the compiler pack struct fields tightly without wasting padding bytes."
      }
    ]
  },

  // =========================================================================
  // TOPIC 10: Unions (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t10",
    topicNumber: 10,
    title: "Unions",
    summary:
      "`union` shared overlapping memory semantics, `sizeof(union) == max(member_sizes)`, active-member overwrite behavior, and Tagged Unions (`struct` + `enum`/tag).",
    questions: [
      {
        id: "esc-u4-t10-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t10",
        topicTitle: "Unions",
        title: "Compare sizeof(struct) vs sizeof(union) Memory Footprint",
        questionType: "conceptual",
        difficulty: "Beginner",
        problemDescription:
          "A `struct` sums space for ALL members simultaneously, whereas a `union` overlays ALL members at offset 0 so `sizeof(union)` equals ONLY its largest member (`double` = 8 bytes vs `4 + 8 + 8` struct = 20 or 24 bytes!). Define equivalent `struct SRec` and `union URec` containing `(int i; double d; char tag;)` and print their sizes.",
        inputFormat: "No input required.",
        outputFormat: "Struct=<size> Union=8",
        examples: [{ input: "(none)", output: "Struct=24 Union=8" }],
        constraints: ["Compare identical member list in struct vs union"],
        starterCode: `#include <stdio.h>

struct SRec { int i; double d; char c; };
// Define equivalent union URec below

int main() {
    // Print Struct=%zu Union=%zu
    
    return 0;
}
`,
        defaultInput: "",
        testCases: [
          { id: "tc-u4-t10-q1-1", label: "Struct 24 vs Union 8", stdin: "", expectedStdout: "Struct=24 Union=8" }
        ],
        hints: ["`union URec { int i; double d; char c; };` yields `sizeof(union URec) == 8`."],
        sampleSolution: `// A struct reserves separate memory for every field, while a union shares one block of memory sized for its biggest member.
#include <stdio.h>

struct SRec { int i; double d; char c; };
union URec { int i; double d; char c; };

int main() {
    printf("Struct=%zu Union=%zu\\n", sizeof(struct SRec), sizeof(union URec));
    return 0;
}
`,
        solutionExplanation:
          "A struct reserves separate memory for every field, while a union shares one block of memory sized for its biggest member."
      },
      {
        id: "esc-u4-t10-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t10",
        topicTitle: "Unions",
        title: "Verify Union Shared Offset Overwrite Behavior",
        questionType: "output-prediction",
        difficulty: "Beginner",
        problemDescription:
          "Inside `union Data { int num; char byte0; };`, check `&u.num == (void *)&u.byte0` (identical starting address!), assign `u.num = val;`, then overwrite ONLY the lowest byte with `u.byte0 = newLowByte;` (`0x00`..`0xFF`)—demonstrating how writing one member overwrites the shared union bytes!",
        inputFormat: "Two integers: val (e.g. 256) and newByte (e.g. 42).",
        outputFormat: "SameAddr=1 UpdatedNum=<u.num>",
        examples: [{ input: "256 42", output: "SameAddr=1 UpdatedNum=298", explanation: "256 (0x0100) + low byte 42 -> 0x012A = 298 on little-endian CPU!" }],
        constraints: ["0 <= newByte <= 127"],
        starterCode: `#include <stdio.h>

union Data {
    int num;
    unsigned char byte0;
};

int main() {
    int val, nb;
    scanf("%d %d", &val, &nb);
    union Data u;
    u.num = val;
    u.byte0 = (unsigned char)nb;
    // Print SameAddr and resulting u.num
    
    return 0;
}
`,
        defaultInput: "256 42",
        testCases: [
          { id: "tc-u4-t10-q2-1", label: "256 + byte 42", stdin: "256 42", expectedStdout: "SameAddr=1 UpdatedNum=298" },
          { id: "tc-u4-t10-q2-2", label: "512 + byte 5", stdin: "512 5", expectedStdout: "SameAddr=1 UpdatedNum=517" }
        ],
        hints: ["Check `(void *)&u.num == (void *)&u.byte0` -> evaluates to `1`."],
        sampleSolution: `// Every member inside a union shares the exact same starting memory address, so updating byte0 changes the lowest byte of num.
#include <stdio.h>

union Data {
    int num;
    unsigned char byte0;
};

int main() {
    int val, nb;
    // Read input values
    if (scanf("%d %d", &val, &nb) == 2) {
        union Data u;
        u.num = val;
        u.byte0 = (unsigned char)nb;
        int same = ((void *)&u.num == (void *)&u.byte0) ? 1 : 0;
        printf("SameAddr=%d UpdatedNum=%d\\n", same, u.num);
    }
    return 0;
}
`,
        solutionExplanation:
          "Every member inside a union shares the exact same starting memory address, so updating byte0 changes the lowest byte of num."
      },
      {
        id: "esc-u4-t10-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t10",
        topicTitle: "Unions",
        title: "Implement a Tagged Union (Discriminated Variant)",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "A raw `union` does NOT remember which member was written last! Wrap `union Payload { int count; float score; };` inside `struct Variant { int kind; union Payload val; };` (`kind = 1` -> int count, `kind = 2` -> float score) so you always read safely matching `kind`!",
        inputFormat: "kind (1 or 2) followed by matching value",
        outputFormat: "Int:<count> or Float:<2 decimals>",
        examples: [
          { input: "1 42", output: "Int:42" },
          { input: "2 9.75", output: "Float:9.75" }
        ],
        constraints: ["kind in {1, 2}"],
        starterCode: `#include <stdio.h>

typedef struct {
    int kind; // 1 = int, 2 = float
    union {
        int count;
        float score;
    } val;
} Variant;

int main() {
    Variant v;
    scanf("%d", &v.kind);
    // Read into v.val.count or v.val.score matching v.kind, then print safely
    
    return 0;
}
`,
        defaultInput: "2 9.75",
        testCases: [
          { id: "tc-u4-t10-q3-1", label: "Float Variant", stdin: "2 9.75", expectedStdout: "Float:9.75" },
          { id: "tc-u4-t10-q3-2", label: "Int Variant", stdin: "1 42", expectedStdout: "Int:42" }
        ],
        hints: ["Switch or `if (v.kind == 1)` before scanning and printing."],
        sampleSolution: `#include <stdio.h>

typedef struct {
    int kind;
    union {
        int count;
        float score;
    } val;
} Variant;

int main() {
    Variant v;
    if (scanf("%d", &v.kind) == 1) {
        if (v.kind == 1) {
            scanf("%d", &v.val.count);
            printf("Int:%d\\n", v.val.count);
        } else {
            scanf("%f", &v.val.score);
            printf("Float:%.2f\\n", v.val.score);
        }
    }
    return 0;
}
`,
        solutionExplanation:
          "Keep a type tag alongside a union so the program always remembers whether the shared space currently holds an int or a float."
      },
      {
        id: "esc-u4-t10-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t10",
        topicTitle: "Unions",
        title: "Inspect All 4 Bytes of a 32-Bit Integer via Union",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Overlay `uint32_t word` (or `unsigned int`) with `unsigned char bytes[4]` inside a `union`. Read an unsigned integer X and print its 4 hex bytes from index `0` to `3` formatted as `%02X %02X %02X %02X`.",
        inputFormat: "Unsigned integer X.",
        outputFormat: "4 space-separated 2-digit uppercase hex bytes.",
        examples: [{ input: "305419896", output: "78 56 34 12", explanation: "0x12345678 in little-endian RAM stores byte 0x78 first." }],
        constraints: ["0 <= X <= 4294967295"],
        starterCode: `#include <stdio.h>

union WordBytes {
    unsigned int word;
    unsigned char bytes[4];
};

int main() {
    union WordBytes wb;
    scanf("%u", &wb.word);
    // Print wb.bytes[0..3] with %02X
    
    return 0;
}
`,
        defaultInput: "305419896",
        testCases: [
          { id: "tc-u4-t10-q4-1", label: "0x12345678", stdin: "305419896", expectedStdout: "78 56 34 12" },
          { id: "tc-u4-t10-q4-2", label: "255 -> FF 00 00 00", stdin: "255", expectedStdout: "FF 00 00 00" }
        ],
        hints: ["Simply print `%02X %02X %02X %02X\\n` for `wb.bytes[0]`..`wb.bytes[3]`."],
        sampleSolution: `#include <stdio.h>

union WordBytes {
    unsigned int word;
    unsigned char bytes[4];
};

int main() {
    union WordBytes wb;
    if (scanf("%u", &wb.word) == 1) {
        printf("%02X %02X %02X %02X\\n",
               wb.bytes[0], wb.bytes[1], wb.bytes[2], wb.bytes[3]);
    }
    return 0;
}
`,
        solutionExplanation:
          "A union pairing one uint32_t with unsigned char bytes[4] lets you inspect each individual byte cleanly."
      },
      {
        id: "esc-u4-t10-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t10",
        topicTitle: "Unions",
        title: "IoT Sensor Packet Union Decoder (Temp vs Alert Code)",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "A low-memory microcontroller receives `N` telemetry packets (`struct Packet { char type; union { int errCode; double tempC; } data; }`). When `type == 'E'`, accumulate alert count; when `type == 'T'`, average `tempC`. Output `Alerts=<cnt> AvgTemp=<2 decimals>` (or `AvgTemp=0.00` if no `'T'` readings).",
        inputFormat: "Line 1: N\nNext N lines: E <errCode> or T <tempC>",
        outputFormat: "Alerts=<cnt> AvgTemp=<2 decimals>",
        examples: [{ input: "3\nT 24.5\nE 404\nT 26.5", output: "Alerts=1 AvgTemp=25.50" }],
        constraints: ["1 <= N <= 50"],
        starterCode: `#include <stdio.h>

typedef struct {
    char type;
    union {
        int errCode;
        double tempC;
    } data;
} IoTPacket;

int main() {
    int n;
    scanf("%d", &n);
    // Decode N packets into tagged union and report Alerts + AvgTemp
    
    return 0;
}
`,
        defaultInput: "3\nT 24.5\nE 404\nT 26.5",
        testCases: [
          { id: "tc-u4-t10-q5-1", label: "Mixed Packets", stdin: "3\nT 24.5\nE 404\nT 26.5", expectedStdout: "Alerts=1 AvgTemp=25.50" },
          { id: "tc-u4-t10-q5-2", label: "Alerts Only", stdin: "2\nE 101\nE 202", expectedStdout: "Alerts=2 AvgTemp=0.00" }
        ],
        hints: ["Read type with `scanf(\" %c\", &pkt.type)` before branching on `'E'` vs `'T'`."],
        sampleSolution: `#include <stdio.h>

typedef struct {
    char type;
    union {
        int errCode;
        double tempC;
    } data;
} IoTPacket;

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        int alerts = 0, tCnt = 0;
        double tSum = 0.0;
        for (int i = 0; i < n; i++) {
            IoTPacket p;
            scanf(" %c", &p.type);
            if (p.type == 'E') {
                scanf("%d", &p.data.errCode);
                alerts++;
            } else {
                scanf("%lf", &p.data.tempC);
                tSum += p.data.tempC;
                tCnt++;
            }
        }
        printf("Alerts=%d AvgTemp=%.2f\\n", alerts, tCnt ? (tSum / tCnt) : 0.0);
    }
    return 0;
}
`,
        solutionExplanation:
          "Using a union inside Packet lets each reading hold either an error code or a temperature without wasting extra memory."
      }
    ]
  },

  // =========================================================================
  // TOPIC 11: Array of Structures (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t11",
    topicNumber: 11,
    title: "Array of Structures",
    summary:
      "Managing record collections `Student list[N]`, filtering struct arrays, finding extrema across struct fields, and sorting multi-field records.",
    questions: [
      {
        id: "esc-u4-t11-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t11",
        topicTitle: "Array of Structures",
        title: "Compute Total Salary Expense Across Employee Records",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Read `N` employee records (`id`, `salary`) into `struct Emp staff[50]`, sum their salaries, and output `Count=<N> Payroll=<2 decimals>`.",
        inputFormat: "Line 1: N\nNext N lines: id salary",
        outputFormat: "Count=<N> Payroll=<2 decimals>",
        examples: [{ input: "3\n101 25000\n102 30000\n103 20000", output: "Count=3 Payroll=75000.00" }],
        constraints: ["1 <= N <= 50"],
        starterCode: `#include <stdio.h>

typedef struct {
    int id;
    double salary;
} Emp;

int main() {
    int n;
    Emp staff[50];
    scanf("%d", &n);
    // Read into staff[i].id, staff[i].salary and sum
    
    return 0;
}
`,
        defaultInput: "3\n101 25000\n102 30000\n103 20000",
        testCases: [
          { id: "tc-u4-t11-q1-1", label: "3 Employees", stdin: "3\n101 25000\n102 30000\n103 20000", expectedStdout: "Count=3 Payroll=75000.00" },
          { id: "tc-u4-t11-q1-2", label: "1 Employee", stdin: "1\n100 1250.5", expectedStdout: "Count=1 Payroll=1250.50" }
        ],
        hints: ["Sum `staff[i].salary` inside a loop `0..n-1`."],
        sampleSolution: `// Store multiple employee structs inside an array, read every record in a loop, add up all salaries, and print the total.
#include <stdio.h>

typedef struct {
    int id;
    double salary;
} Emp;

int main() {
    int n;
    Emp staff[50];
    // Read input values
    if (scanf("%d", &n) == 1) {
        double total = 0.0;
        for (int i = 0; i < n; i++) {
            scanf("%d %lf", &staff[i].id, &staff[i].salary);
            total += staff[i].salary;
        }
        printf("Count=%d Payroll=%.2f\\n", n, total);
    }
    return 0;
}
`,
        solutionExplanation:
          "Store multiple employee structs inside an array, read every record in a loop, add up all salaries, and print the total."
      },
      {
        id: "esc-u4-t11-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t11",
        topicTitle: "Array of Structures",
        title: "Filter Students Scoring Above Cutoff Marks",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Given `N` students (`name` + `marks`) and cutoff `C`, print names of ALL students scoring `>= C` separated by spaces (or `NONE` if no one passes).",
        inputFormat: "Line 1: N C\nNext N lines: name marks",
        outputFormat: "Space-separated passing names in order, or NONE",
        examples: [{ input: "3 75\nAarav 82\nRohan 65\nPriya 90", output: "Aarav Priya" }],
        constraints: ["1 <= N <= 50", "name has no spaces"],
        starterCode: `#include <stdio.h>

typedef struct {
    char name[40];
    int marks;
} Student;

int main() {
    int n, c;
    Student list[50];
    scanf("%d %d", &n, &c);
    // Filter list[i].marks >= c cleanly
    
    return 0;
}
`,
        defaultInput: "3 75\nAarav 82\nRohan 65\nPriya 90",
        testCases: [
          { id: "tc-u4-t11-q2-1", label: "2 Pass", stdin: "3 75\nAarav 82\nRohan 65\nPriya 90", expectedStdout: "Aarav Priya" },
          { id: "tc-u4-t11-q2-2", label: "0 Pass", stdin: "2 95\nA 60\nB 70", expectedStdout: "NONE" }
        ],
        hints: ["Track `int printed = 0;` so spacing works neatly without leading/trailing spaces."],
        sampleSolution: `// Loop through the student struct array and print the names of students whose marks meet or beat the cutoff.
#include <stdio.h>

typedef struct {
    char name[40];
    int marks;
} Student;

int main() {
    int n, c;
    Student list[50];
    // Read input values
    if (scanf("%d %d", &n, &c) == 2) {
        for (int i = 0; i < n; i++) scanf("%39s %d", list[i].name, &list[i].marks);
        int printed = 0;
        for (int i = 0; i < n; i++) {
            if (list[i].marks >= c) {
                printf("%s%s", printed ? " " : "", list[i].name);
                printed++;
            }
        }
        if (!printed) printf("NONE");
        printf("\\n");
    }
    return 0;
}
`,
        solutionExplanation:
          "Loop through the student struct array and print the names of students whose marks meet or beat the cutoff."
      },
      {
        id: "esc-u4-t11-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t11",
        topicTitle: "Array of Structures",
        title: "Search Record by Primary Roll Key & Update Field",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Read `N` product records (`code`, `stock`), then read query `(targetCode, addQty)`. Find the product matching `targetCode`, add `addQty` to its `stock`, and print `UpdatedStock=<stock>` (or `NOT_FOUND`).",
        inputFormat: "Line 1: N\nNext N lines: code stock\nLast line: targetCode addQty",
        outputFormat: "UpdatedStock=<val> or NOT_FOUND",
        examples: [{ input: "3\n11 5\n22 10\n33 8\n22 4", output: "UpdatedStock=14" }],
        constraints: ["1 <= N <= 50"],
        starterCode: `#include <stdio.h>

typedef struct { int code, stock; } Item;

int main() {
    int n, target, add;
    Item inv[50];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d %d", &inv[i].code, &inv[i].stock);
    scanf("%d %d", &target, &add);
    // Find target record and increment stock
    
    return 0;
}
`,
        defaultInput: "3\n11 5\n22 10\n33 8\n22 4",
        testCases: [
          { id: "tc-u4-t11-q3-1", label: "Found 22", stdin: "3\n11 5\n22 10\n33 8\n22 4", expectedStdout: "UpdatedStock=14" },
          { id: "tc-u4-t11-q3-2", label: "Missing 99", stdin: "2\n10 5\n20 7\n99 3", expectedStdout: "NOT_FOUND" }
        ],
        hints: ["Set `int found = 0;` and `inv[i].stock += add;` upon matching `inv[i].code == target`."],
        sampleSolution: `#include <stdio.h>

typedef struct { int code, stock; } Item;

int main() {
    int n, target, add;
    Item inv[50];
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) scanf("%d %d", &inv[i].code, &inv[i].stock);
        scanf("%d %d", &target, &add);
        int idx = -1;
        for (int i = 0; i < n; i++) {
            if (inv[i].code == target) { idx = i; break; }
        }
        if (idx == -1) printf("NOT_FOUND\\n");
        else {
            inv[idx].stock += add;
            printf("UpdatedStock=%d\\n", inv[idx].stock);
        }
    }
    return 0;
}
`,
        solutionExplanation:
          "Search the inventory struct array by matching item ID, then add or subtract stock directly on that matched item."
      },
      {
        id: "esc-u4-t11-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t11",
        topicTitle: "Array of Structures",
        title: "Sort Array of Leaderboard Records Descending by Score",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Read `N` players (`name`, `score`), sort the entire `Player` struct array descending by `score` (ties break ascending by `id`), and print sorted names space-separated!",
        inputFormat: "Line 1: N\nNext N lines: id name score",
        outputFormat: "Sorted player names space-separated.",
        examples: [{ input: "3\n1 Aarav 70\n2 Priya 95\n3 Rohan 85", output: "Priya Rohan Aarav" }],
        constraints: ["1 <= N <= 50"],
        starterCode: `#include <stdio.h>

typedef struct {
    int id;
    char name[40];
    int score;
} Player;

int main() {
    int n;
    Player p[50];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d %39s %d", &p[i].id, p[i].name, &p[i].score);
    // Sort structs by score descending (tie-break: id ascending) using struct swap!
    
    for (int i = 0; i < n; i++) printf("%s%s", i ? " " : "", p[i].name);
    printf("\\n");
    return 0;
}
`,
        defaultInput: "3\n1 Aarav 70\n2 Priya 95\n3 Rohan 85",
        testCases: [
          { id: "tc-u4-t11-q4-1", label: "3 Players", stdin: "3\n1 Aarav 70\n2 Priya 95\n3 Rohan 85", expectedStdout: "Priya Rohan Aarav" },
          { id: "tc-u4-t11-q4-2", label: "Score Tie Break ID", stdin: "2\n5 Zara 80\n2 Aman 80", expectedStdout: "Aman Zara" }
        ],
        hints: ["Notice you can swap ENTIRE structs in one assignment: `Player tmp = p[j]; p[j] = p[j+1]; p[j+1] = tmp;`!"],
        sampleSolution: `#include <stdio.h>

typedef struct {
    int id;
    char name[40];
    int score;
} Player;

int main() {
    int n;
    Player p[50];
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) scanf("%d %39s %d", &p[i].id, p[i].name, &p[i].score);
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                int shouldSwap = (p[j].score < p[j + 1].score) ||
                                 (p[j].score == p[j + 1].score && p[j].id > p[j + 1].id);
                if (shouldSwap) {
                    Player tmp = p[j];
                    p[j] = p[j + 1];
                    p[j + 1] = tmp;
                }
            }
        }
        for (int i = 0; i < n; i++) printf("%s%s", i ? " " : "", p[i].name);
        printf("\\n");
    }
    return 0;
}
`,
        solutionExplanation:
          "Sorting an array of structs lets you swap whole player records cleanly in one assignment without losing their names or scores."
      },
      {
        id: "esc-u4-t11-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t11",
        topicTitle: "Array of Structures",
        title: "E-Commerce Shopping Cart Total & Tax Aggregator",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Read `N` cart line items (`name`, `qty`, `unitPrice`) into an array of `CartItem` structs. Compute item subtotals `qty * unitPrice`, add 18% GST if total `>= 1000` (5% GST otherwise), and output `Subtotal=<2 dec> GrandTotal=<2 dec>`.",
        inputFormat: "Line 1: N\nNext N lines: itemName qty unitPrice",
        outputFormat: "Subtotal=<2 dec> GrandTotal=<2 dec>",
        examples: [{ input: "2\nKeyboard 1 800\nMouse 2 300", output: "Subtotal=1400.00 GrandTotal=1652.00" }],
        constraints: ["1 <= N <= 50"],
        starterCode: `#include <stdio.h>

typedef struct {
    char name[40];
    int qty;
    double price;
} CartItem;

int main() {
    int n;
    CartItem cart[50];
    scanf("%d", &n);
    // Read cart items, sum subtotals, apply 18% (>= 1000) or 5% tax
    
    return 0;
}
`,
        defaultInput: "2\nKeyboard 1 800\nMouse 2 300",
        testCases: [
          { id: "tc-u4-t11-q5-1", label: "Above 1000 (18% GST)", stdin: "2\nKeyboard 1 800\nMouse 2 300", expectedStdout: "Subtotal=1400.00 GrandTotal=1652.00" },
          { id: "tc-u4-t11-q5-2", label: "Below 1000 (5% GST)", stdin: "1\nPen 4 50", expectedStdout: "Subtotal=200.00 GrandTotal=210.00" }
        ],
        hints: ["`double tax = (sub >= 1000.0) ? 0.18 : 0.05; double grand = sub * (1.0 + tax);`."],
        sampleSolution: `#include <stdio.h>

typedef struct {
    char name[40];
    int qty;
    double price;
} CartItem;

int main() {
    int n;
    CartItem cart[50];
    if (scanf("%d", &n) == 1) {
        double sub = 0.0;
        for (int i = 0; i < n; i++) {
            scanf("%39s %d %lf", cart[i].name, &cart[i].qty, &cart[i].price);
            sub += cart[i].qty * cart[i].price;
        }
        double rate = (sub >= 1000.0) ? 0.18 : 0.05;
        printf("Subtotal=%.2f GrandTotal=%.2f\\n", sub, sub * (1.0 + rate));
    }
    return 0;
}
`,
        solutionExplanation:
          "Loop through all cart item structs, multiply price by quantity for each item, add tax, and print Subtotal and GrandTotal."
      }
    ]
  },

  // =========================================================================
  // TOPIC 12: File Handling (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t12",
    topicNumber: 12,
    title: "File Handling",
    summary:
      "`FILE *fp`, file open modes (`\"r\"`, `\"w\"`, `\"a\"`), mandatory `fp == NULL` verification, and closing buffers cleanly with `fclose(fp)`.",
    questions: [
      {
        id: "esc-u4-t12-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t12",
        topicTitle: "File Handling",
        title: "Open File Mode Lifecycle: Missing File Check With \"r\"",
        questionType: "conceptual",
        difficulty: "Beginner",
        problemDescription:
          "Opening a non-existent filename in read mode (`\"r\"`) returns `NULL`, whereas write mode (`\"w\"`) creates a new empty file. Attempt opening `\"does_not_exist_101.txt\"` with `\"r\"`: print `MISSING_FILE_NULL` if `NULL`, then create `\"session.txt\"` with `\"w\"`, verify non-NULL, close cleanly, and print `CREATED_OK`.",
        inputFormat: "No input required.",
        outputFormat: "MISSING_FILE_NULL\nCREATED_OK",
        examples: [{ input: "(none)", output: "MISSING_FILE_NULL\nCREATED_OK" }],
        constraints: ["Use fopen and fclose cleanly"],
        starterCode: `#include <stdio.h>

int main() {
    // 1) Try fopen("does_not_exist_101.txt", "r") -> print MISSING_FILE_NULL if NULL
    // 2) Create fopen("session.txt", "w"), close it, print CREATED_OK
    
    return 0;
}
`,
        defaultInput: "",
        testCases: [
          { id: "tc-u4-t12-q1-1", label: "Verify r vs w Modes", stdin: "", expectedStdout: "MISSING_FILE_NULL\nCREATED_OK" }
        ],
        hints: ["Always check `if (fp != NULL) fclose(fp);` before reassigning `fp`."],
        sampleSolution: `// Opening a missing file with "r" returns NULL safely so you do not crash. Opening with "w" creates a new file on disk.
#include <stdio.h>

int main() {
    FILE *fp = fopen("does_not_exist_101.txt", "r");
    if (fp == NULL) {
        printf("MISSING_FILE_NULL\\n");
    } else {
        fclose(fp);
    }

    fp = fopen("session.txt", "w");
    if (fp != NULL) {
        fclose(fp);
        printf("CREATED_OK\\n");
    }
    return 0;
}
`,
        solutionExplanation:
          "Opening a missing file with \"r\" returns NULL safely so you do not crash. Opening with \"w\" creates a new file on disk.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    FILE *fp = fopen(\"missing_demo.txt\", \"r\");\n    if (fp == NULL) {\n        printf(\"Could not open missing_demo.txt in read mode (returned NULL cleanly).\\n\");\n    } else {\n        fclose(fp);\n    }\n\n    fp = fopen(\"missing_demo.txt\", \"w\");\n    if (fp != NULL) {\n        fprintf(fp, \"Ready\\n\");\n        fclose(fp);\n        printf(\"File created and written successfully.\\n\");\n    } else {\n        printf(\"Error creating file.\\n\");\n    }\n    return 0;\n}\n"
      },
      {
        id: "esc-u4-t12-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t12",
        topicTitle: "File Handling",
        title: "Fix Unflushed File Handle Missing fclose() Bug",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "Because `FILE *` streams are buffered in RAM, forgetting `fclose(fp)` before reopening `" + "`\"log.txt\"` in `\"r\"` mode can leave written bytes stranded in memory instead of on disk! Add missing `fclose(fp)` and `NULL` guard cleanly.",
        inputFormat: "Integer score S.",
        outputFormat: "Stored=<S>",
        examples: [{ input: "95", output: "Stored=95" }],
        constraints: ["Close write handle before reopening read handle"],
        starterCode: `#include <stdio.h>

int main() {
    int s, readVal = -1;
    scanf("%d", &s);
    FILE *fp = fopen("log.txt", "w");
    fprintf(fp, "%d\\n", s);
    // BUG: Forgot fclose(fp)! Buffered output isn't flushed before reading!

    FILE *rp = fopen("log.txt", "r");
    if (rp) {
        fscanf(rp, "%d", &readVal);
        fclose(rp);
    }
    printf("Stored=%d\\n", readVal);
    return 0;
}
`,
        defaultInput: "95",
        testCases: [
          { id: "tc-u4-t12-q2-1", label: "Flushed 95", stdin: "95", expectedStdout: "Stored=95" },
          { id: "tc-u4-t12-q2-2", label: "Flushed 12", stdin: "12", expectedStdout: "Stored=12" }
        ],
        hints: ["Add `fclose(fp);` immediately after `fprintf(fp, ...)`."],
        sampleSolution: `// Always call fclose(fp) after writing to a file so buffered data is saved to disk before opening it again for reading.
#include <stdio.h>

int main() {
    int s, readVal = -1;
    // Read input values
    if (scanf("%d", &s) == 1) {
        FILE *fp = fopen("log.txt", "w");
        if (!fp) return 1;
        fprintf(fp, "%d\\n", s);
        fclose(fp);

        FILE *rp = fopen("log.txt", "r");
        if (rp) {
            fscanf(rp, "%d", &readVal);
            fclose(rp);
        }
        printf("Stored=%d\\n", readVal);
    }
    return 0;
}
`,
        solutionExplanation:
          "Always call fclose(fp) after writing to a file so buffered data is saved to disk before opening it again for reading."
      },
      {
        id: "esc-u4-t12-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t12",
        topicTitle: "File Handling",
        title: "Verify Append Mode (\"a\") Preserves Earlier Records vs \"w\"",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Open `\"history.txt\"` in `\"w\"` mode and write word `W1`, then close it. Next, open `\"history.txt\"` in `\"a\"` (append!) mode and add `W2` cleanly on line 2! Finally read both lines back in `\"r\"` mode to prove append kept `W1` intact.",
        inputFormat: "Two words W1 and W2.",
        outputFormat: "<W1> <W2>",
        examples: [{ input: "First Second", output: "First Second" }],
        constraints: ["Must open second write using \"a\" mode"],
        starterCode: `#include <stdio.h>

int main() {
    char w1[50], w2[50];
    scanf("%49s %49s", w1, w2);
    // Write w1 with "w", append w2 with "a", read back both with "r"
    
    return 0;
}
`,
        defaultInput: "First Second",
        testCases: [
          { id: "tc-u4-t12-q3-1", label: "Append Mode", stdin: "First Second", expectedStdout: "First Second" },
          { id: "tc-u4-t12-q3-2", label: "Log Words", stdin: "Init Ready", expectedStdout: "Init Ready" }
        ],
        hints: ["Separate `w1` and `w2` by whitespace/newline inside the file so `fscanf` reads both tokens."],
        sampleSolution: `#include <stdio.h>

int main() {
    char w1[50], w2[50], r1[50], r2[50];
    if (scanf("%49s %49s", w1, w2) == 2) {
        FILE *fp = fopen("history.txt", "w");
        if (!fp) return 1;
        fprintf(fp, "%s\\n", w1);
        fclose(fp);

        fp = fopen("history.txt", "a");
        if (!fp) return 1;
        fprintf(fp, "%s\\n", w2);
        fclose(fp);

        fp = fopen("history.txt", "r");
        if (fp) {
            fscanf(fp, "%49s %49s", r1, r2);
            fclose(fp);
            printf("%s %s\\n", r1, r2);
        }
    }
    return 0;
}
`,
        solutionExplanation:
          "Opening with \"w\" erases old content, while opening with \"a\" appends new lines at the end without deleting earlier records."
      },
      {
        id: "esc-u4-t12-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t12",
        topicTitle: "File Handling",
        title: "Copy Source File Byte-By-Byte Into Backup File",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Write input word `S` into `\"orig.txt\"`, then open `\"orig.txt\"` (`\"r\"`) and `\"backup.txt\"` (`\"w\"`), copy characters using `int ch; while ((ch = fgetc(in)) != EOF) fputc(ch, out);`, close both, and read `\"backup.txt\"` to verify exact byte copy count.",
        inputFormat: "Single word S.",
        outputFormat: "Copied=<word> Bytes=<len>",
        examples: [{ input: "Kre8File", output: "Copied=Kre8File Bytes=8" }],
        constraints: ["Use int ch (NOT char ch!) so EOF (-1) is detected properly"],
        starterCode: `#include <stdio.h>

int main() {
    char s[100];
    scanf("%99s", s);
    FILE *f = fopen("orig.txt", "w");
    fprintf(f, "%s", s);
    fclose(f);
    // Copy orig.txt -> backup.txt byte by byte using fgetc/fputc with int ch
    
    return 0;
}
`,
        defaultInput: "Kre8File",
        testCases: [
          { id: "tc-u4-t12-q4-1", label: "8 Bytes", stdin: "Kre8File", expectedStdout: "Copied=Kre8File Bytes=8" },
          { id: "tc-u4-t12-q4-2", label: "2 Bytes", stdin: "OK", expectedStdout: "Copied=OK Bytes=2" }
        ],
        hints: ["`int ch;` avoids `char` truncation bugs where valid byte `0xFF` could be confused with `EOF`."],
        sampleSolution: `#include <stdio.h>

int main() {
    char s[100], verify[100];
    if (scanf("%99s", s) == 1) {
        FILE *f = fopen("orig.txt", "w");
        fprintf(f, "%s", s);
        fclose(f);

        FILE *in = fopen("orig.txt", "r");
        FILE *out = fopen("backup.txt", "w");
        int ch, bytes = 0;
        while ((ch = fgetc(in)) != EOF) {
            fputc(ch, out);
            bytes++;
        }
        fclose(in);
        fclose(out);

        FILE *chk = fopen("backup.txt", "r");
        fscanf(chk, "%99s", verify);
        fclose(chk);
        printf("Copied=%s Bytes=%d\\n", verify, bytes);
    }
    return 0;
}
`,
        solutionExplanation:
          "Read each byte into an int (not char) using fgetc() until EOF (-1), and write each byte cleanly to the backup file with fputc()."
      },
      {
        id: "esc-u4-t12-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t12",
        topicTitle: "File Handling",
        title: "Update-Mode (\"r+\") Counter Increment Using rewind()",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Initialize `\"counter.txt\"` with input `startVal`, reopen in read+write mode `\"r+\"`, read current count, increment it by `1`, call `rewind(fp);` back to byte 0, overwrite with the updated value, close, and print the incremented value.",
        inputFormat: "Integer startVal.",
        outputFormat: "Updated=<startVal + 1>",
        examples: [{ input: "41", output: "Updated=42" }],
        constraints: ["Use rewind(fp) cleanly inside r+ update mode"],
        starterCode: `#include <stdio.h>

int main() {
    int startVal, cur = 0;
    scanf("%d", &startVal);
    FILE *fp = fopen("counter.txt", "w");
    fprintf(fp, "%d\\n", startVal);
    fclose(fp);
    // Open "counter.txt" in "r+" mode, read cur, rewind(fp), write cur + 1
    
    return 0;
}
`,
        defaultInput: "41",
        testCases: [
          { id: "tc-u4-t12-q5-1", label: "41 -> 42", stdin: "41", expectedStdout: "Updated=42" },
          { id: "tc-u4-t12-q5-2", label: "99 -> 100", stdin: "99", expectedStdout: "Updated=100" }
        ],
        hints: ["Use `fflush(fp); rewind(fp);` between reading and writing on `r+` streams before `fprintf(fp, \"%d\\n\", cur + 1);`."],
        sampleSolution: `#include <stdio.h>

int main() {
    int startVal, cur = 0;
    if (scanf("%d", &startVal) == 1) {
        FILE *fp = fopen("counter.txt", "w");
        fprintf(fp, "%d\\n", startVal);
        fclose(fp);

        fp = fopen("counter.txt", "r+");
        if (fp) {
            fscanf(fp, "%d", &cur);
            rewind(fp);
            fprintf(fp, "%d\\n", cur + 1);
            fclose(fp);
        }

        fp = fopen("counter.txt", "r");
        if (fp) {
            int finalVal = 0;
            fscanf(fp, "%d", &finalVal);
            fclose(fp);
            printf("Updated=%d\\n", finalVal);
        }
    }
    return 0;
}
`,
        solutionExplanation:
          "Open with \"r+\" to read and update the same file, read the number, call rewind(fp) to jump back to byte 0, and write the new number."
      }
    ]
  },

  // =========================================================================
  // TOPIC 13: Reading from Files (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t13",
    topicNumber: 13,
    title: "Reading from Files",
    summary:
      "Formatted parsing (`fscanf`), line-oriented reading (`fgets`), character reading (`fgetc`), proper `while (fscanf(...) == 1)` EOF loops vs the `feof()` trap.",
    questions: [
      {
        id: "esc-u4-t13-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t13",
        topicTitle: "Reading from Files",
        title: "Parse Structured Integer List Until EOF via fscanf()",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Read `N` integers from stdin into `\"nums.txt\"`, then open `\"nums.txt\"` in `\"r\"` mode WITHOUT storing `N` inside the file—use `while (fscanf(fp, \"%d\", &x) == 1)` to compute exact file minimum and maximum.",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "Min=<min> Max=<max>",
        examples: [{ input: "4\n22 8 45 19", output: "Min=8 Max=45" }],
        constraints: ["1 <= N <= 100"],
        starterCode: `#include <stdio.h>

int main() {
    int n, x;
    scanf("%d", &n);
    FILE *fp = fopen("nums.txt", "w");
    for (int i = 0; i < n; i++) { scanf("%d", &x); fprintf(fp, "%d\\n", x); }
    fclose(fp);
    // Open nums.txt in "r" mode and compute Min & Max via while (fscanf(fp, "%d", &x) == 1)
    
    return 0;
}
`,
        defaultInput: "4\n22 8 45 19",
        testCases: [
          { id: "tc-u4-t13-q1-1", label: "4 Values", stdin: "4\n22 8 45 19", expectedStdout: "Min=8 Max=45" },
          { id: "tc-u4-t13-q1-2", label: "Single Negative", stdin: "1\n-17", expectedStdout: "Min=-17 Max=-17" }
        ],
        hints: ["Initialize `mn` and `mx` from the very first `fscanf` read!"],
        sampleSolution: `// Loop while (fscanf(fp, "%d", &x) == 1) to read numbers safely until the end of the file, tracking min and max.
#include <stdio.h>

int main() {
    int n, x;
    // Read input values
    if (scanf("%d", &n) == 1) {
        FILE *fp = fopen("nums.txt", "w");
        for (int i = 0; i < n; i++) { scanf("%d", &x); fprintf(fp, "%d\\n", x); }
        fclose(fp);

        fp = fopen("nums.txt", "r");
        int first = 1, mn = 0, mx = 0;
        while (fscanf(fp, "%d", &x) == 1) {
            if (first) { mn = mx = x; first = 0; }
            else {
                if (x < mn) mn = x;
                if (x > mx) mx = x;
            }
        }
        fclose(fp);
        printf("Min=%d Max=%d\\n", mn, mx);
    }
    return 0;
}
`,
        solutionExplanation:
          "Loop while (fscanf(fp, \"%d\", &x) == 1) to read numbers safely until the end of the file, tracking min and max."
      },
      {
        id: "esc-u4-t13-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t13",
        topicTitle: "Reading from Files",
        title: "Fix Classic while (!feof(fp)) Off-By-One Double-Read Bug",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "`while (!feof(fp))` is a notorious C pitfall: `feof()` only turns true AFTER a failed read, so the last number inside `" + "`\"vals.txt\"` gets summed TWICE! Replace `while (!feof(fp))` with `while (fscanf(fp, \"%d\", &v) == 1)`.",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "Sum=<exact_sum>",
        examples: [{ input: "3\n10 20 30", output: "Sum=60", explanation: "Broken !feof loop adds 30 twice -> 90!" }],
        constraints: ["1 <= N <= 100"],
        starterCode: `#include <stdio.h>

int main() {
    int n, v;
    scanf("%d", &n);
    FILE *w = fopen("vals.txt", "w");
    for (int i = 0; i < n; i++) { scanf("%d", &v); fprintf(w, "%d\\n", v); }
    fclose(w);

    FILE *fp = fopen("vals.txt", "r");
    int sum = 0;
    while (!feof(fp)) { // BUG: reads final element twice before feof() flips true!
        fscanf(fp, "%d", &v);
        sum += v;
    }
    fclose(fp);
    printf("Sum=%d\\n", sum);
    return 0;
}
`,
        defaultInput: "3\n10 20 30",
        testCases: [
          { id: "tc-u4-t13-q2-1", label: "10+20+30 = 60", stdin: "3\n10 20 30", expectedStdout: "Sum=60" },
          { id: "tc-u4-t13-q2-2", label: "Single 50", stdin: "1\n50", expectedStdout: "Sum=50" }
        ],
        hints: ["Loop strictly on `while (fscanf(fp, \"%d\", &v) == 1) sum += v;`."],
        sampleSolution: `// Never use while (!feof(fp)) to read numbers, because it reads the last value twice. Always loop directly on fscanf(...) == 1 instead.
#include <stdio.h>

int main() {
    int n, v;
    // Read input values
    if (scanf("%d", &n) == 1) {
        FILE *w = fopen("vals.txt", "w");
        for (int i = 0; i < n; i++) { scanf("%d", &v); fprintf(w, "%d\\n", v); }
        fclose(w);

        FILE *fp = fopen("vals.txt", "r");
        int sum = 0;
        while (fscanf(fp, "%d", &v) == 1) {
            sum += v;
        }
        fclose(fp);
        printf("Sum=%d\\n", sum);
    }
    return 0;
}
`,
        solutionExplanation:
          "Never use while (!feof(fp)) to read numbers, because it reads the last value twice. Always loop directly on fscanf(...) == 1 instead."
      },
      {
        id: "esc-u4-t13-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t13",
        topicTitle: "Reading from Files",
        title: "Count Lines in Text File Using fgets()",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "Read `N` single-word tags and write each on its own line into `\"lines.txt\"`. Next, open `\"lines.txt\"` in `\"r\"` mode and count lines cleanly using `fgets(buf, sizeof(buf), fp)` (`while (fgets(...) != NULL)`).",
        inputFormat: "Line 1: N\nLine 2: N words.",
        outputFormat: "Lines=<count>",
        examples: [{ input: "3\nalpha beta gamma", output: "Lines=3" }],
        constraints: ["1 <= N <= 50"],
        starterCode: `#include <stdio.h>

int main() {
    int n;
    char w[50];
    scanf("%d", &n);
    FILE *fw = fopen("lines.txt", "w");
    for (int i = 0; i < n; i++) { scanf("%49s", w); fprintf(fw, "%s\\n", w); }
    fclose(fw);
    // Count lines using fgets()
    
    return 0;
}
`,
        defaultInput: "3\nalpha beta gamma",
        testCases: [
          { id: "tc-u4-t13-q3-1", label: "3 Lines", stdin: "3\nalpha beta gamma", expectedStdout: "Lines=3" },
          { id: "tc-u4-t13-q3-2", label: "1 Line", stdin: "1\nhello", expectedStdout: "Lines=1" }
        ],
        hints: ["`char buf[128]; int lines = 0; while (fgets(buf, sizeof(buf), fp) != NULL) lines++;`."],
        sampleSolution: `#include <stdio.h>

int main() {
    int n;
    char w[50];
    if (scanf("%d", &n) == 1) {
        FILE *fw = fopen("lines.txt", "w");
        for (int i = 0; i < n; i++) { scanf("%49s", w); fprintf(fw, "%s\\n", w); }
        fclose(fw);

        FILE *fr = fopen("lines.txt", "r");
        char buf[128];
        int lines = 0;
        while (fgets(buf, sizeof(buf), fr) != NULL) lines++;
        fclose(fr);
        printf("Lines=%d\\n", lines);
    }
    return 0;
}
`,
        solutionExplanation:
          "Use fgets() in a loop while (fgets(line, sizeof(line), fp) != NULL) to read one full line at a time safely."
      },
      {
        id: "esc-u4-t13-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t13",
        topicTitle: "Reading from Files",
        title: "Character Frequency Audit via fgetc()",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Write `N` words separated by spaces into `\"doc.txt\"`, then open `\"doc.txt\"` and inspect EVERY character via `fgetc(fp)` counting total vowels (`a,e,i,o,u` case-insensitive) and total digits (`0-9`).",
        inputFormat: "Line 1: N\nLine 2: N tokens.",
        outputFormat: "Vowels=<v> Digits=<d>",
        examples: [{ input: "2\nKre8ech Code2026", output: "Vowels=4 Digits=5" }],
        constraints: ["1 <= N <= 50"],
        starterCode: `#include <stdio.h>
#include <ctype.h>

int main() {
    int n;
    char tok[50];
    scanf("%d", &n);
    FILE *fw = fopen("doc.txt", "w");
    for (int i = 0; i < n; i++) { scanf("%49s", tok); fprintf(fw, "%s ", tok); }
    fclose(fw);
    // Open doc.txt and count vowels + digits with fgetc()
    
    return 0;
}
`,
        defaultInput: "2\nKre8ech Code2026",
        testCases: [
          { id: "tc-u4-t13-q4-1", label: "Kre8ech Code2026", stdin: "2\nKre8ech Code2026", expectedStdout: "Vowels=4 Digits=5" },
          { id: "tc-u4-t13-q4-2", label: "All Digits", stdin: "1\n12345", expectedStdout: "Vowels=0 Digits=5" }
        ],
        hints: ["Use `int ch; while ((ch = fgetc(fr)) != EOF)` and `tolower(ch)` / `isdigit(ch)`."],
        sampleSolution: `#include <stdio.h>
#include <ctype.h>

int main() {
    int n;
    char tok[50];
    if (scanf("%d", &n) == 1) {
        FILE *fw = fopen("doc.txt", "w");
        for (int i = 0; i < n; i++) { scanf("%49s", tok); fprintf(fw, "%s ", tok); }
        fclose(fw);

        FILE *fr = fopen("doc.txt", "r");
        int ch, vowels = 0, digits = 0;
        while ((ch = fgetc(fr)) != EOF) {
            if (isdigit(ch)) digits++;
            int c = tolower(ch);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;
        }
        fclose(fr);
        printf("Vowels=%d Digits=%d\\n", vowels, digits);
    }
    return 0;
}
`,
        solutionExplanation:
          "Call fgetc(fp) inside a loop until EOF to count vowels and digits character by character without needing a big buffer."
      },
      {
        id: "esc-u4-t13-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t13",
        topicTitle: "Reading from Files",
        title: "CSV Multi-Column Grade File Topper Parser",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Read `N` records (`name,score`) and write comma-separated lines `name,score` into `\"grades.csv\"`. Next, open `\"grades.csv\"` and parse comma-delimited columns using `fscanf(fr, \"%39[^,],%d\", name, &score) == 2` to identify and output the topper (`Topper=<name> Score=<score>`).",
        inputFormat: "Line 1: N\nNext N lines: name score",
        outputFormat: "Topper=<name> Score=<score>",
        examples: [{ input: "3\nAarav 85\nPriya 94\nRohan 91", output: "Topper=Priya Score=94" }],
        constraints: ["1 <= N <= 50", "Must parse comma-separated file via %[^,] scanset"],
        starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    int n, score;
    char name[40];
    scanf("%d", &n);
    FILE *fw = fopen("grades.csv", "w");
    for (int i = 0; i < n; i++) {
        scanf("%39s %d", name, &score);
        fprintf(fw, "%s,%d\\n", name, score);
    }
    fclose(fw);
    // Parse "grades.csv" using fscanf(fr, " %39[^,],%d", name, &score) == 2
    
    return 0;
}
`,
        defaultInput: "3\nAarav 85\nPriya 94\nRohan 91",
        testCases: [
          { id: "tc-u4-t13-q5-1", label: "CSV Topper Priya", stdin: "3\nAarav 85\nPriya 94\nRohan 91", expectedStdout: "Topper=Priya Score=94" },
          { id: "tc-u4-t13-q5-2", label: "Single Entry", stdin: "1\nKiran 88", expectedStdout: "Topper=Kiran Score=88" }
        ],
        hints: ["Notice leading space in `\" %39[^,],%d\"` skips the `\\n` before the next CSV row's name!"],
        sampleSolution: `#include <stdio.h>
#include <string.h>

int main() {
    int n, score;
    char name[40];
    if (scanf("%d", &n) == 1) {
        FILE *fw = fopen("grades.csv", "w");
        for (int i = 0; i < n; i++) {
            scanf("%39s %d", name, &score);
            fprintf(fw, "%s,%d\\n", name, score);
        }
        fclose(fw);

        FILE *fr = fopen("grades.csv", "r");
        char bestName[40] = "";
        int bestScore = -1;
        while (fscanf(fr, " %39[^,],%d", name, &score) == 2) {
            if (score > bestScore) {
                bestScore = score;
                strcpy(bestName, name);
            }
        }
        fclose(fr);
        printf("Topper=%s Score=%d\\n", bestName, bestScore);
    }
    return 0;
}
`,
        solutionExplanation:
          "Using %[^,] inside fscanf reads text up to the comma delimiter cleanly so you can split CSV name and score columns easily."
      }
    ]
  },

  // =========================================================================
  // TOPIC 14: Writing to Files (5 distinct questions)
  // =========================================================================
  {
    id: "u4-t14",
    topicNumber: 14,
    title: "Writing to Files",
    summary:
      "`fprintf`, `fputs`, `fputc`, binary `fwrite`/`fread` record persistence, truncation vs append safeguards, and verifying written records.",
    questions: [
      {
        id: "esc-u4-t14-q1",
        questionNumber: 1,
        unitId: "unit-4",
        topicId: "u4-t14",
        topicTitle: "Writing to Files",
        title: "Write Formatted Sequence Into Text File via fprintf()",
        questionType: "coding",
        difficulty: "Beginner",
        problemDescription:
          "Given `N`, write squares `1 4 9 ... N^2` to `\"squares.txt\"` via `fprintf`, close it cleanly, then read back all numbers from `\"squares.txt\"` to verify and print their sum.",
        inputFormat: "Positive integer N.",
        outputFormat: "SquaresSum=<sum>",
        examples: [{ input: "4", output: "SquaresSum=30", explanation: "1 + 4 + 9 + 16 = 30" }],
        constraints: ["1 <= N <= 100"],
        starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    // Write i*i for i=1..n into "squares.txt", close, read back sum
    
    return 0;
}
`,
        defaultInput: "4",
        testCases: [
          { id: "tc-u4-t14-q1-1", label: "N = 4 -> 30", stdin: "4", expectedStdout: "SquaresSum=30" },
          { id: "tc-u4-t14-q1-2", label: "N = 5 -> 55", stdin: "5", expectedStdout: "SquaresSum=55" }
        ],
        hints: ["Write `fprintf(fp, \"%d\\n\", i * i);` inside loop `1..n`."],
        sampleSolution: `// Use fprintf(fp, ...) just like printf to save formatted numbers into a file, then read them back to verify.
#include <stdio.h>

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        FILE *fp = fopen("squares.txt", "w");
        if (!fp) return 1;
        for (int i = 1; i <= n; i++) fprintf(fp, "%d\\n", i * i);
        fclose(fp);

        fp = fopen("squares.txt", "r");
        long long sum = 0;
        int val;
        while (fscanf(fp, "%d", &val) == 1) sum += val;
        fclose(fp);
        printf("SquaresSum=%lld\\n", sum);
    }
    return 0;
}
`,
        solutionExplanation:
          "Use fprintf(fp, \"%d\\n\", val) just like printf to save formatted numbers into a file, then read them back to verify."
      },
      {
        id: "esc-u4-t14-q2",
        questionNumber: 2,
        unitId: "unit-4",
        topicId: "u4-t14",
        topicTitle: "Writing to Files",
        title: "Fix Read-Only Mode Write Failure (\"r\" vs \"w\")",
        questionType: "error-fix",
        difficulty: "Beginner",
        problemDescription:
          "The starter code opens `\"out.txt\"` with `\"r\"` mode and attempts `fprintf(fp, ...)`! Either `fopen` returns `NULL` or writes silently fail on read-only handles. Change mode to `\"w\"`, write `word` safely, close, and read it back.",
        inputFormat: "Single word S.",
        outputFormat: "Wrote=<S>",
        examples: [{ input: "Success", output: "Wrote=Success" }],
        constraints: ["Use \"w\" mode for writing new files"],
        starterCode: `#include <stdio.h>

int main() {
    char s[50], out[50] = "FAILED";
    scanf("%49s", s);
    FILE *fp = fopen("out.txt", "r"); // BUG: "r" cannot create or write! Use "w"
    if (fp) {
        fprintf(fp, "%s\\n", s);
        fclose(fp);
    }
    FILE *fr = fopen("out.txt", "r");
    if (fr) { fscanf(fr, "%49s", out); fclose(fr); }
    printf("Wrote=%s\\n", out);
    return 0;
}
`,
        defaultInput: "Success",
        testCases: [
          { id: "tc-u4-t14-q2-1", label: "Write Success", stdin: "Success", expectedStdout: "Wrote=Success" },
          { id: "tc-u4-t14-q2-2", label: "Write Done", stdin: "Done", expectedStdout: "Wrote=Done" }
        ],
        hints: ["Replace `\"r\"` on the first `fopen(\"out.txt\", ...)` with `\"w\"`."],
        sampleSolution: `// You cannot write to a file opened with "r" (read-only). Use "w" when creating or writing a file.
#include <stdio.h>

int main() {
    char s[50], out[50] = "FAILED";
    // Read input values
    if (scanf("%49s", s) == 1) {
        FILE *fp = fopen("out.txt", "w");
        if (fp) {
            fprintf(fp, "%s\\n", s);
            fclose(fp);
        }
        FILE *fr = fopen("out.txt", "r");
        if (fr) { fscanf(fr, "%49s", out); fclose(fr); }
        printf("Wrote=%s\\n", out);
    }
    return 0;
}
`,
        solutionExplanation:
          "You cannot write to a file opened with \"r\" (read-only). Use \"w\" when creating or writing a file."
      },
      {
        id: "esc-u4-t14-q3",
        questionNumber: 3,
        unitId: "unit-4",
        topicId: "u4-t14",
        topicTitle: "Writing to Files",
        title: "Write Strings Cleanly Without Format-String Bugs Using fputs()",
        questionType: "coding",
        difficulty: "Easy/Intermediate",
        problemDescription:
          "`fputs(str, fp)` writes literal strings fast without interpreting `%` format characters (unlike `fprintf(fp, str)` which risks crashes if `str` contains `%`!). Write two words joined cleanly via `fputs` into `\"msg.txt\"`, read back via `fgets`, and output it.",
        inputFormat: "Two words W1 W2.",
        outputFormat: "<W1>_<W2>",
        examples: [{ input: "100% Pass", output: "100%_Pass" }],
        constraints: ["Use fputs() rather than fprintf(fp, str)"],
        starterCode: `#include <stdio.h>

int main() {
    char w1[50], w2[50];
    scanf("%49s %49s", w1, w2);
    FILE *fp = fopen("msg.txt", "w");
    // Write w1, "_", and w2 using fputs()
    fclose(fp);

    char res[120];
    fp = fopen("msg.txt", "r");
    if (fgets(res, sizeof(res), fp)) printf("%s\\n", res);
    fclose(fp);
    return 0;
}
`,
        defaultInput: "100% Pass",
        testCases: [
          { id: "tc-u4-t14-q3-1", label: "Percent Safe 100%", stdin: "100% Pass", expectedStdout: "100%_Pass" },
          { id: "tc-u4-t14-q3-2", label: "Code Lab", stdin: "Code Lab", expectedStdout: "Code_Lab" }
        ],
        hints: ["Call `fputs(w1, fp); fputs(\"_\", fp); fputs(w2, fp);`."],
        sampleSolution: `#include <stdio.h>

int main() {
    char w1[50], w2[50];
    if (scanf("%49s %49s", w1, w2) == 2) {
        FILE *fp = fopen("msg.txt", "w");
        if (!fp) return 1;
        fputs(w1, fp);
        fputs("_", fp);
        fputs(w2, fp);
        fclose(fp);

        char res[120];
        fp = fopen("msg.txt", "r");
        if (fp && fgets(res, sizeof(res), fp)) printf("%s\\n", res);
        if (fp) fclose(fp);
    }
    return 0;
}
`,
        solutionExplanation:
          "Use fputs() to write plain strings straight into a file safely without interpreting % symbols."
      },
      {
        id: "esc-u4-t14-q4",
        questionNumber: 4,
        unitId: "unit-4",
        topicId: "u4-t14",
        topicTitle: "Writing to Files",
        title: "Persist Binary Struct Array Using fwrite() & fread()",
        questionType: "coding",
        difficulty: "Intermediate",
        problemDescription:
          "Read `N` integer `(id, qty)` `Item` structs, persist the entire array directly in raw binary form via `fwrite(items, sizeof(Item), n, fp)` using `\"wb\"` mode, reopen in `\"rb\"` mode, read back via `fread`, and verify sum of `qty`!",
        inputFormat: "Line 1: N\nNext N lines: id qty",
        outputFormat: "BinaryReadCount=<N> QtySum=<sum>",
        examples: [{ input: "2\n101 5\n102 12", output: "BinaryReadCount=2 QtySum=17" }],
        constraints: ["1 <= N <= 50", "Use fwrite/fread with \"wb\" and \"rb\""],
        starterCode: `#include <stdio.h>

typedef struct { int id, qty; } Item;

int main() {
    int n;
    Item arr[50], loaded[50];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d %d", &arr[i].id, &arr[i].qty);
    // Write arr via fwrite in "wb" mode, read into loaded via fread in "rb" mode
    
    return 0;
}
`,
        defaultInput: "2\n101 5\n102 12",
        testCases: [
          { id: "tc-u4-t14-q4-1", label: "Binary Struct Write/Read", stdin: "2\n101 5\n102 12", expectedStdout: "BinaryReadCount=2 QtySum=17" },
          { id: "tc-u4-t14-q4-2", label: "3 Binary Structs", stdin: "3\n1 10\n2 20\n3 30", expectedStdout: "BinaryReadCount=3 QtySum=60" }
        ],
        hints: ["`size_t cnt = fread(loaded, sizeof(Item), (size_t)n, fr);` returns exact struct elements read."],
        sampleSolution: `#include <stdio.h>

typedef struct { int id, qty; } Item;

int main() {
    int n;
    Item arr[50], loaded[50];
    if (scanf("%d", &n) == 1 && n > 0) {
        for (int i = 0; i < n; i++) scanf("%d %d", &arr[i].id, &arr[i].qty);

        FILE *fw = fopen("store.bin", "wb");
        if (!fw) return 1;
        fwrite(arr, sizeof(Item), (size_t)n, fw);
        fclose(fw);

        FILE *fr = fopen("store.bin", "rb");
        size_t readCnt = fread(loaded, sizeof(Item), (size_t)n, fr);
        fclose(fr);

        int sum = 0;
        for (size_t i = 0; i < readCnt; i++) sum += loaded[i].qty;
        printf("BinaryReadCount=%zu QtySum=%d\\n", readCnt, sum);
    }
    return 0;
}
`,
        solutionExplanation:
          "fwrite() and fread() save and load struct arrays directly in binary format without converting numbers to text."
      },
      {
        id: "esc-u4-t14-q5",
        questionNumber: 5,
        unitId: "unit-4",
        topicId: "u4-t14",
        topicTitle: "Writing to Files",
        title: "Partition Numbers Into Even & Odd Output Files",
        questionType: "application",
        difficulty: "Application-based",
        problemDescription:
          "Read `N` integers and stream EVEN integers into `\"even.txt\"` and ODD integers into `\"odd.txt\"` simultaneously using two open output handles, close both handles, then read back counts from both files to print `EvenFile=<e> OddFile=<o>`.",
        inputFormat: "Line 1: N\nLine 2: N integers.",
        outputFormat: "EvenFile=<cntE> OddFile=<cntO>",
        examples: [{ input: "5\n10 7 4 9 2", output: "EvenFile=3 OddFile=2" }],
        constraints: ["1 <= N <= 100"],
        starterCode: `#include <stdio.h>

int main() {
    int n, x;
    scanf("%d", &n);
    FILE *fe = fopen("even.txt", "w");
    FILE *fo = fopen("odd.txt", "w");
    // Stream evens to fe and odds to fo, close both, recount via "r"
    
    return 0;
}
`,
        defaultInput: "5\n10 7 4 9 2",
        testCases: [
          { id: "tc-u4-t14-q5-1", label: "3 Even 2 Odd", stdin: "5\n10 7 4 9 2", expectedStdout: "EvenFile=3 OddFile=2" },
          { id: "tc-u4-t14-q5-2", label: "All Odd", stdin: "3\n1 3 5", expectedStdout: "EvenFile=0 OddFile=3" }
        ],
        hints: ["Use two independent `FILE *` pointers (`fe` and `fo`) and close BOTH before reopening for counting."],
        sampleSolution: `#include <stdio.h>

int main() {
    int n, x;
    if (scanf("%d", &n) == 1) {
        FILE *fe = fopen("even.txt", "w");
        FILE *fo = fopen("odd.txt", "w");
        for (int i = 0; i < n; i++) {
            scanf("%d", &x);
            if (x % 2 == 0) fprintf(fe, "%d\\n", x);
            else fprintf(fo, "%d\\n", x);
        }
        fclose(fe);
        fclose(fo);

        int cntE = 0, cntO = 0;
        fe = fopen("even.txt", "r");
        while (fscanf(fe, "%d", &x) == 1) cntE++;
        fclose(fe);

        fo = fopen("odd.txt", "r");
        while (fscanf(fo, "%d", &x) == 1) cntO++;
        fclose(fo);

        printf("EvenFile=%d OddFile=%d\\n", cntE, cntO);
    }
    return 0;
}
`,
        solutionExplanation:
          "Open two output files (even.txt and odd.txt) with \"w\", route each number into its matching file, and close both afterward."
      }
    ]
  }
];

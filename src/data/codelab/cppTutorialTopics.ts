import { TutorialSectionGroup } from "@/data/codelab/tutorialTypes";
import { cppExercises } from "@/data/codelab/cppExercises";
import { cppUniversitySyllabusExercises } from "@/data/codelab/cppUniversitySyllabus";

export const cppTutorialSections: TutorialSectionGroup[] = [
  {
    id: "cpp-basics",
    title: "C++ Fundamentals",
    topics: [
      {
        slug: "introduction",
        title: "C++ Introduction & Structure",
        shortLabel: "Introduction & Syntax",
        sectionTitle: "C++ Fundamentals",
        heroSummary:
          "C++17 combines C's raw speed with modern object-oriented features and a rich Standard Template Library (STL) like vector, string, and unordered_map.",
        conceptExplanation: [
          "Programs include `<iostream>` and stream text to the terminal with `cout << ...`.",
          "Our sandbox compiles cleanly with `-std=c++17 -O2 -Wall`."
        ],
        syntaxHeading: "Modern C++17 Hello World",
        syntaxSnippet: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++ World!" << endl;
    return 0;
}`,
        example: {
          title: "C++17 Greeting",
          description: "Uses iostream and cout cleanly.",
          code: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome to KRE8ECH C++17!" << endl;
    return 0;
}`,
          output: "Welcome to KRE8ECH C++17!"
        },
        importantNotes: [
          "Use `<<` for output (`cout <<`) and `>>` for input (`cin >>`)."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-01" },
          { source: "skill", id: "cpp-sb-01" }
        ]
      },
      {
        slug: "variables-io",
        title: "Variables & cin / cout I/O",
        shortLabel: "Variables & cin/cout",
        sectionTitle: "C++ Fundamentals",
        heroSummary:
          "Read formatted numbers with `cin >>` and multi-word strings with `getline(cin, name)`, then format cleanly with `cout`.",
        conceptExplanation: [
          "`cin >>` skips leading whitespace and stops at spaces.",
          "`getline(cin, str)` captures full lines including spaces."
        ],
        syntaxHeading: "Reading Strings & Numbers",
        syntaxSnippet: `string name;
int age;
getline(cin, name);
cin >> age;`,
        example: {
          title: "Swap Two Numbers",
          description: "Uses a temporary variable or std::swap.",
          code: `#include <iostream>
using namespace std;

int main() {
    int a = 12, b = 34;
    int temp = a; a = b; b = temp;
    cout << a << " " << b << endl;
    return 0;
}`,
          output: "34 12"
        },
        importantNotes: [
          "Use `<iomanip>` (`fixed << setprecision(2)`) for fixed decimal output."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-02" },
          { source: "university", id: "cpp-uni-03" },
          { source: "demo", id: "cpp-demo-age" }
        ]
      },
      {
        slug: "operators-casting",
        title: "Operators & static_cast",
        shortLabel: "Operators & Casting",
        sectionTitle: "C++ Fundamentals",
        heroSummary:
          "Perform exact arithmetic and prevent hidden integer truncation with explicit `static_cast<double>()` conversions.",
        conceptExplanation: [
          "Integer division like `3 / 4` yields `0` unless at least one operand is cast to `double`."
        ],
        syntaxHeading: "Safe Type Casting",
        syntaxSnippet: `double avg = static_cast<double>(a + b + c) / 3.0;`,
        example: {
          title: "Exact Percentage Calculation",
          description: "Casts before dividing so decimals stay intact.",
          code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a = 3, b = 4;
    double pct = (static_cast<double>(a) / b) * 100.0;
    cout << fixed << setprecision(2) << pct << "%\\n";
    return 0;
}`,
          output: "75.00%"
        },
        importantNotes: [
          "Prefer C++ `static_cast<T>(expr)` over C-style `(T)expr` casts for clearer compiler diagnostics."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-04" },
          { source: "university", id: "cpp-uni-05" },
          { source: "skill", id: "cpp-sb-03" },
          { source: "demo", id: "cpp-demo-calc" }
        ]
      }
    ]
  },
  {
    id: "cpp-control",
    title: "Control Flow & Loops",
    topics: [
      {
        slug: "conditionals",
        title: "If-Else, Logical Ops & Switch",
        shortLabel: "Conditionals & Switch",
        sectionTitle: "Control Flow & Loops",
        heroSummary:
          "Branch cleanly with if/else-if/else, compound && / || rules, and switch-case dispatch.",
        conceptExplanation: [
          "Always place `break;` at the end of each switch case unless intentional fall-through is needed."
        ],
        syntaxHeading: "switch-case Dispatch",
        syntaxSnippet: `switch (op) {
    case '+': cout << a + b << "\\n"; break;
    default:  cout << "Error\\n";
}`,
        example: {
          title: "Leap Year Logical Check",
          description: "Evaluates 4-year & century leap rules.",
          code: `#include <iostream>
using namespace std;

int main() {
    int year = 2000;
    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))
        cout << "Leap Year\\n";
    else
        cout << "Not a Leap Year\\n";
    return 0;
}`,
          output: "Leap Year"
        },
        importantNotes: [
          "Guard against `b == 0` inside division switch cases."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-06" },
          { source: "university", id: "cpp-uni-07" },
          { source: "university", id: "cpp-uni-08" },
          { source: "university", id: "cpp-uni-09" },
          { source: "university", id: "cpp-uni-10" },
          { source: "skill", id: "cpp-sb-04" }
        ]
      },
      {
        slug: "loops",
        title: "C++ Loops (for, while, do-while)",
        shortLabel: "Loops",
        sectionTitle: "Control Flow & Loops",
        heroSummary:
          "Master all three C++ loop forms, Floyd's pattern, prime range sieving, and `unsigned long long` factorial/Fibonacci sequences.",
        conceptExplanation: [
          "20! exceeds 32-bit `int` — use `unsigned long long` to prevent silent integer overflow."
        ],
        syntaxHeading: "For Loop & Pattern Output",
        syntaxSnippet: `for (int i = 1; i <= n; ++i) {
    for (int j = 0; j < i; ++j) cout << num++ << " ";
    cout << '\\n';
}`,
        example: {
          title: "Floyd's Triangle",
          description: "Prints sequential numbers row by row.",
          code: `#include <iostream>
using namespace std;

int main() {
    int num = 1;
    for (int i = 1; i <= 4; ++i) {
        for (int j = 0; j < i; ++j) {
            if (j > 0) cout << ' ';
            cout << num++;
        }
        cout << '\\n';
    }
    return 0;
}`,
          output: "1\n2 3\n4 5 6\n7 8 9 10"
        },
        importantNotes: [
          "Handle negative numbers carefully before looping over digits (`if (n < 0) n = -n;`)."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-11" },
          { source: "university", id: "cpp-uni-12" },
          { source: "university", id: "cpp-uni-13" },
          { source: "university", id: "cpp-uni-14" },
          { source: "university", id: "cpp-uni-15" },
          { source: "demo", id: "cpp-demo-table" }
        ]
      }
    ]
  },
  {
    id: "cpp-containers-funcs",
    title: "Arrays, Strings & Functions",
    topics: [
      {
        slug: "arrays-matrices",
        title: "Arrays, Vectors & Matrices",
        shortLabel: "Arrays & Matrices",
        sectionTitle: "Arrays, Strings & Functions",
        heroSummary:
          "Use `std::vector<int>` and 2D vectors for runtime-sized lists, matrix sums, diagonals, and transposes without manual memory leaks.",
        conceptExplanation: [
          "`vector<vector<int>> mat(r, vector<int>(c));` safely allocates any r x c matrix."
        ],
        syntaxHeading: "Two-Pointer Reverse",
        syntaxSnippet: `for (int l = 0, r = n - 1; l < r; ++l, --r) {
    swap(arr[l], arr[r]);
}`,
        example: {
          title: "Reverse Vector In-Place",
          description: "Reverses elements without extra arrays.",
          code: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> a = {1, 2, 3, 4, 5};
    for (int l = 0, r = (int)a.size() - 1; l < r; ++l, --r) swap(a[l], a[r]);
    for (int x : a) cout << x << " ";
    cout << "\\n";
    return 0;
}`,
          output: "5 4 3 2 1"
        },
        importantNotes: [
          "Never loop `i <= n` on a vector of length `n` — valid indices stop at `n - 1`."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-16" },
          { source: "university", id: "cpp-uni-17" },
          { source: "university", id: "cpp-uni-18" },
          { source: "skill", id: "cpp-sb-02" },
          { source: "skill", id: "cpp-sb-05" },
          { source: "skill", id: "cpp-sb-07" },
          { source: "skill", id: "cpp-sb-13" },
          { source: "demo", id: "cpp-demo-vector" }
        ]
      },
      {
        slug: "strings",
        title: "C++ Strings (std::string)",
        shortLabel: "Strings",
        sectionTitle: "Arrays, Strings & Functions",
        heroSummary:
          "Manipulate `std::string` objects safely using range-based loops, `<cctype>` helpers, and palindrome/anagram algorithms.",
        conceptExplanation: [
          "`std::string` manages its own memory and grows automatically."
        ],
        syntaxHeading: "Range-Based Traversal",
        syntaxSnippet: `for (char ch : s) {
    if (isalpha(static_cast<unsigned char>(ch))) { ... }
}`,
        example: {
          title: "Palindrome Check",
          description: "Compares characters symmetrically from front and back.",
          code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "racecar";
    bool ok = true;
    for (size_t l = 0, r = s.size(); l < r; ++l) {
        if (s[l] != s[--r]) { ok = false; break; }
    }
    cout << (ok ? "Palindrome" : "Not Palindrome") << "\\n";
    return 0;
}`,
          output: "Palindrome"
        },
        importantNotes: [
          "Cast `char` to `unsigned char` when calling `isalpha` or `tolower` for strict standard conformance."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-19" },
          { source: "university", id: "cpp-uni-20" },
          { source: "skill", id: "cpp-sb-09" }
        ]
      },
      {
        slug: "functions-pointers",
        title: "Functions, Overloading, References & Pointers",
        shortLabel: "Functions & Pointers",
        sectionTitle: "Arrays, Strings & Functions",
        heroSummary:
          "Write reusable functions, overload names across parameter signatures, pass by reference (`&`), walk memory with pointers, and solve recursively.",
        conceptExplanation: [
          "C++ references (`int &x`) give you safe aliasing without pointer syntax clutter.",
          "Pointer arithmetic advances by `sizeof(T)` automatically."
        ],
        syntaxHeading: "Call by Reference vs Overloading",
        syntaxSnippet: `void swapRef(int &x, int &y) {
    int tmp = x; x = y; y = tmp;
}`,
        example: {
          title: "Reference Swap Demo",
          description: "Updates variables directly through & references.",
          code: `#include <iostream>
using namespace std;

void addTen(int &x) { x += 10; }

int main() {
    int val = 15;
    addTen(val);
    cout << "Updated val: " << val << "\\n";
    return 0;
}`,
          output: "Updated val: 25"
        },
        importantNotes: [
          "Use `long long` in recursive power functions to avoid 32-bit overflow."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-21" },
          { source: "university", id: "cpp-uni-22" },
          { source: "university", id: "cpp-uni-23" },
          { source: "university", id: "cpp-uni-24" },
          { source: "university", id: "cpp-uni-25" },
          { source: "demo", id: "cpp-demo-ref" }
        ]
      }
    ]
  },
  {
    id: "cpp-oop-stl",
    title: "OOP & STL Algorithms",
    topics: [
      {
        slug: "classes",
        title: "Classes, Constructors & Encapsulation",
        shortLabel: "Classes & Encapsulation",
        sectionTitle: "OOP & STL Algorithms",
        heroSummary:
          "Design clean C++ classes with constructors, RAII destructors, and private state protected by validated public methods.",
        conceptExplanation: [
          "Keeping data members `private` guarantees invariants (like non-negative balances) hold everywhere.",
          "Destructors (`~ClassName()`) run automatically when an object leaves scope."
        ],
        syntaxHeading: "Encapsulated Class Pattern",
        syntaxSnippet: `class Rectangle {
    int w, h;
public:
    Rectangle(int width, int height) : w(width), h(height) {}
    int area() const { return w * h; }
};`,
        example: {
          title: "Rectangle Class",
          description: "Computes area and perimeter cleanly.",
          code: `#include <iostream>
using namespace std;

class Rectangle {
public:
    int w, h;
    int area() const { return w * h; }
};

int main() {
    Rectangle r{6, 4};
    cout << "Area: " << r.area() << "\\n";
    return 0;
}`,
          output: "Area: 24"
        },
        importantNotes: [
          "Mark read-only getter methods as `const` so they work on const objects too."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-26" },
          { source: "university", id: "cpp-uni-27" },
          { source: "university", id: "cpp-uni-28" },
          { source: "demo", id: "cpp-demo-oop" }
        ]
      },
      {
        slug: "inheritance-polymorphism",
        title: "Inheritance, Virtual Functions & STL",
        shortLabel: "Inheritance & Polymorphism",
        sectionTitle: "OOP & STL Algorithms",
        heroSummary:
          "Reuse code via public inheritance, achieve runtime polymorphism with `virtual` + `override`, and leverage STL containers like `stack` and `unordered_map`.",
        conceptExplanation: [
          "Always give polymorphic base classes a `virtual ~Base() = default;` destructor.",
          "Prefer `unique_ptr<Base>` over raw owning `new`/`delete` pointers."
        ],
        syntaxHeading: "Polymorphic Base & Derived",
        syntaxSnippet: `class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
};`,
        example: {
          title: "Virtual Shape Dispatch",
          description: "Calls Circle::area() through a Shape pointer.",
          code: `#include <iostream>
#include <memory>
using namespace std;

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
};

class Square : public Shape {
    double s;
public:
    explicit Square(double side) : s(side) {}
    double area() const override { return s * s; }
};

int main() {
    unique_ptr<Shape> p = make_unique<Square>(5);
    cout << "Area: " << p->area() << "\\n";
    return 0;
}`,
          output: "Area: 25"
        },
        importantNotes: [
          "Always check `!st.empty()` before calling `st.top()` on an STL stack."
        ],
        questionRefs: [
          { source: "university", id: "cpp-uni-29" },
          { source: "university", id: "cpp-uni-30" },
          { source: "skill", id: "cpp-sb-06" },
          { source: "skill", id: "cpp-sb-08" },
          { source: "skill", id: "cpp-sb-10" },
          { source: "skill", id: "cpp-sb-11" },
          { source: "skill", id: "cpp-sb-12" },
          { source: "skill", id: "cpp-sb-14" },
          { source: "skill", id: "cpp-sb-15" }
        ]
      }
    ]
  },
  {
    id: "cpp-practice-sets",
    title: "Practice Sets",
    topics: [
      {
        slug: "university-syllabus",
        title: "C++ University Syllabus Practice (All 30)",
        shortLabel: "University Syllabus Practice",
        sectionTitle: "Practice Sets",
        heroSummary:
          "Complete sequential collection of all 30 University Syllabus C++17 problems across Units 1–6.",
        conceptExplanation: [
          "Covers C++ Fundamentals, Conditionals, Loops, Arrays & Matrices, Functions & Pointers, and OOP."
        ],
        syntaxHeading: "Fast & Clean Standard Template",
        syntaxSnippet: `#include <iostream>\nusing namespace std;\nint main() { return 0; }`,
        example: {
          title: "Hello C++17",
          description: "Quick sanity test.",
          code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++ World!\\n";
    return 0;
}`,
          output: "Hello, C++ World!"
        },
        importantNotes: ["All `cpp-uni-*` question IDs and saved progress remain intact."],
        questionRefs: cppUniversitySyllabusExercises.map((e) => ({
          source: "university" as const,
          id: e.id
        }))
      },
      {
        slug: "skill-builder",
        title: "C++ Skill Builder Practice (All 15)",
        shortLabel: "Skill Builder Practice",
        sectionTitle: "Practice Sets",
        heroSummary:
          "15 curated Easy, Medium, and Hard exercises covering Debugging, Binary Search, Kadane's Subarray, Stack, Intervals, and Polymorphism.",
        conceptExplanation: [
          "Compile with GCC 14.1 (`-std=c++17`) and verify every edge case."
        ],
        syntaxHeading: "Overflow Protection",
        syntaxSnippet: `long long total = 0; // avoids 32-bit int overflow on large sums`,
        example: {
          title: "Kadane's Max Subarray",
          description: "Finds best contiguous sum in O(n).",
          code: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int a[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    int curr = a[0], best = a[0];
    for (int i = 1; i < 9; ++i) {
        curr = max(a[i], curr + a[i]);
        best = max(best, curr);
    }
    cout << best << "\\n";
    return 0;
}`,
          output: "6"
        },
        importantNotes: ["All `cpp-sb-*` progress records persist automatically."],
        questionRefs: cppExercises.map((e) => ({
          source: "skill" as const,
          id: e.id
        }))
      }
    ]
  }
];

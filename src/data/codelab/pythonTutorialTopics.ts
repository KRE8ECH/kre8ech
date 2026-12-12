import { TutorialSectionGroup } from "@/data/codelab/tutorialTypes";
import { pythonExercises } from "@/data/codelab/pythonExercises";
import { pythonUniversitySyllabusExercises } from "@/data/codelab/pythonUniversitySyllabus";

export const pythonTutorialSections: TutorialSectionGroup[] = [
  {
    id: "py-basics",
    title: "Python Basics",
    topics: [
      {
        slug: "introduction",
        title: "Python Introduction & Syntax",
        shortLabel: "Introduction & Syntax",
        sectionTitle: "Python Basics",
        heroSummary:
          "Python 3 is clean, readable, and beginner-friendly. Instead of curly braces, Python uses indentation to organize blocks cleanly.",
        conceptExplanation: [
          "No semicolons or type declarations are required to print output or store variables.",
          "Indentation (4 spaces) defines what sits inside functions, loops, and conditions."
        ],
        syntaxHeading: "Clean Python 3 Program",
        syntaxSnippet: `def greet():
    print("Hello, KRE8ECH!")

greet()`,
        example: {
          title: "First Python Script",
          description: "Prints a greeting and shows clean indentation.",
          code: `print("Hello, KRE8ECH!")
for i in range(1, 4):
    print(f"Step {i} ready")`,
          output: "Hello, KRE8ECH!\nStep 1 ready\nStep 2 ready\nStep 3 ready"
        },
        importantNotes: [
          "Keep indentation consistent (always 4 spaces) inside the same block."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-01" },
          { source: "skill", id: "py-sb-01" }
        ]
      },
      {
        slug: "variables-io",
        title: "Variables, Input & Output",
        shortLabel: "Variables & I/O",
        sectionTitle: "Python Basics",
        heroSummary:
          "Use input() to read user text, int() / float() to convert numbers, and f-strings for crisp formatted printing.",
        conceptExplanation: [
          "Python determines each variable's type dynamically from the assigned value.",
          "Tuple unpacking (`a, b = b, a`) swaps two variables in one clean line."
        ],
        syntaxHeading: "f-Strings & Swapping",
        syntaxSnippet: `name = input().strip()
age = int(input().strip())
print(f"{name} is {age} years old.")`,
        example: {
          title: "Swap Two Variables",
          description: "Swaps values cleanly without a temporary variable.",
          code: `a, b = 10, 25
a, b = b, a
print(f"Swapped: {a} {b}")`,
          output: "Swapped: 25 10"
        },
        importantNotes: [
          "input() ALWAYS returns a string — wrap in int() or float() before doing math."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-02" },
          { source: "university", id: "py-uni-03" },
          { source: "demo", id: "py-demo-age" }
        ]
      },
      {
        slug: "operators-types",
        title: "Operators & Type Conversion",
        shortLabel: "Operators & Types",
        sectionTitle: "Python Basics",
        heroSummary:
          "Understand Python arithmetic (`/` float division vs `//` floor division, `%` remainder, `**` exponent) and explicit type casting.",
        conceptExplanation: [
          "`7 / 2` evaluates to `3.5`, whereas `7 // 2` gives `3`.",
          "Use format specs like `{val:.2f}` inside f-strings for two-decimal output."
        ],
        syntaxHeading: "Division vs Floor Division",
        syntaxSnippet: `print(17 / 5)   # 3.4
print(17 // 5)  # 3
print(17 % 5)   # 2`,
        example: {
          title: "Celsius to Fahrenheit",
          description: "Converts temperature cleanly with float() and :.2f.",
          code: `c = 37.0
f = (c * 9 / 5) + 32
print(f"Fahrenheit: {f:.2f}")`,
          output: "Fahrenheit: 98.60"
        },
        importantNotes: [
          "Never divide by zero — check `b != 0` first."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-04" },
          { source: "university", id: "py-uni-05" },
          { source: "demo", id: "py-demo-sum" }
        ]
      }
    ]
  },
  {
    id: "py-flow",
    title: "Control Flow & Loops",
    topics: [
      {
        slug: "conditionals",
        title: "If, Elif, Else & Logic",
        shortLabel: "If / Elif / Else",
        sectionTitle: "Control Flow & Loops",
        heroSummary:
          "Write clear multi-way branches with if, elif, else, nested checks, and readable English boolean operators (and, or, not).",
        conceptExplanation: [
          "Order overlapping conditions carefully (check `i % 15 == 0` before `i % 3 == 0` in FizzBuzz!)."
        ],
        syntaxHeading: "Elif Branching",
        syntaxSnippet: `if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
else:
    grade = "C"`,
        example: {
          title: "Leap Year Validator",
          description: "Combines `and` and `or` in one readable rule.",
          code: `year = 2024
if (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):
    print("Leap Year")
else:
    print("Not a Leap Year")`,
          output: "Leap Year"
        },
        importantNotes: [
          "Don't forget the trailing colon `:` at the end of if, elif, and else lines."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-06" },
          { source: "university", id: "py-uni-07" },
          { source: "university", id: "py-uni-08" },
          { source: "university", id: "py-uni-09" },
          { source: "university", id: "py-uni-10" },
          { source: "skill", id: "py-sb-04" }
        ]
      },
      {
        slug: "loops",
        title: "Python Loops & Patterns",
        shortLabel: "Loops",
        sectionTitle: "Control Flow & Loops",
        heroSummary:
          "Iterate effortlessly with for + range(), while loops, break, continue, and nested pattern loops.",
        conceptExplanation: [
          "`range(1, n + 1)` generates integers 1 through `n`.",
          "Use `break` to stop early and `continue` to skip straight to the next iteration."
        ],
        syntaxHeading: "for Loop with range()",
        syntaxSnippet: `for i in range(1, 5):
    print(" ".join(str(j) for j in range(1, i + 1)))`,
        example: {
          title: "First 7 Fibonacci Terms",
          description: "Generates Fibonacci sequence in clean Python.",
          code: `a, b = 0, 1
terms = []
for _ in range(7):
    terms.append(str(a))
    a, b = b, a + b
print(" ".join(terms))`,
          output: "0 1 1 2 3 5 8"
        },
        importantNotes: [
          "Python `for ... else:` runs the `else` block only when the loop completes without hitting `break`."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-11" },
          { source: "university", id: "py-uni-12" },
          { source: "university", id: "py-uni-13" },
          { source: "university", id: "py-uni-14" },
          { source: "university", id: "py-uni-15" },
          { source: "skill", id: "py-sb-02" },
          { source: "demo", id: "py-demo-table" }
        ]
      }
    ]
  },
  {
    id: "py-structures",
    title: "Data Structures",
    topics: [
      {
        slug: "strings",
        title: "Python Strings",
        shortLabel: "Strings",
        sectionTitle: "Data Structures",
        heroSummary:
          "Slice, normalize, reverse, and search text fluently using Python string methods and `[start:stop:step]` slicing.",
        conceptExplanation: [
          "Strings are immutable in Python — methods like `.lower()`, `.strip()`, and `.replace()` return fresh strings.",
          "`text[::-1]` creates a reversed copy cleanly."
        ],
        syntaxHeading: "String Slicing & Methods",
        syntaxSnippet: `clean = text.replace(" ", "").lower()
is_pal = (clean == clean[::-1])`,
        example: {
          title: "Step Slicing & Reversal",
          description: "Extracts every 2nd character and reverses the word.",
          code: `s = "Python"
print(s[::2])
print(s[::-1])`,
          output: "Pto\nnohtyP"
        },
        importantNotes: [
          "Always strip trailing newlines when comparing user input lines."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-16" },
          { source: "skill", id: "py-sb-03" },
          { source: "skill", id: "py-sb-06" },
          { source: "skill", id: "py-sb-12" }
        ]
      },
      {
        slug: "lists",
        title: "Python Lists",
        shortLabel: "Lists",
        sectionTitle: "Data Structures",
        heroSummary:
          "Lists are ordered, mutable sequences that grow dynamically and pair naturally with slicing, sorting, and list comprehensions.",
        conceptExplanation: [
          "List comprehensions (`[x * x for x in nums]`) build transformed lists concisely.",
          "Remember `sorted(list)` returns a new list, whereas `list.sort()` modifies in place."
        ],
        syntaxHeading: "List Operations & Comprehensions",
        syntaxSnippet: `nums = [4, 1, 7, 3]
squares = [x * x for x in nums]`,
        example: {
          title: "Rotate List Right by 2",
          description: "Uses clean negative slice concatenation.",
          code: `nums = [1, 2, 3, 4, 5]
k = 2 % len(nums)
rotated = nums[-k:] + nums[:-k]
print(rotated)`,
          output: "[4, 5, 1, 2, 3]"
        },
        importantNotes: [
          "Check `if len(nums) > 0:` before computing modulo rotation `k % len(nums)`."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-17" },
          { source: "skill", id: "py-sb-05" },
          { source: "skill", id: "py-sb-08" },
          { source: "skill", id: "py-sb-10" },
          { source: "skill", id: "py-sb-13" },
          { source: "demo", id: "py-demo-list" }
        ]
      },
      {
        slug: "tuples-sets",
        title: "Python Tuples & Sets",
        shortLabel: "Tuples & Sets",
        sectionTitle: "Data Structures",
        heroSummary:
          "Use immutable tuples `(a, b)` for fixed records and hash sets `{...}` for O(1) membership checks and union/intersection math.",
        conceptExplanation: [
          "Sets remove duplicates automatically and support `&` (intersection), `|` (union), and `-` (difference)."
        ],
        syntaxHeading: "Tuple & Set Operations",
        syntaxSnippet: `a = {1, 2, 3, 4}
b = {3, 4, 5, 6}
print(sorted(a & b)) # [3, 4]`,
        example: {
          title: "Shared Items Using Sets",
          description: "Finds common unique elements between two sequences.",
          code: `a = set([1, 2, 3, 4, 4])
b = set([3, 4, 5, 6])
print(sorted(a & b))`,
          output: "[3, 4]"
        },
        importantNotes: [
          "An empty set is `set()` — `{}` creates an empty dictionary!"
        ],
        questionRefs: [
          { source: "university", id: "py-uni-18" },
          { source: "university", id: "py-uni-19" }
        ]
      },
      {
        slug: "dictionaries",
        title: "Python Dictionaries",
        shortLabel: "Dictionaries",
        sectionTitle: "Data Structures",
        heroSummary:
          "Store fast key-value mappings (`dict`) for counting word frequencies, caching seen indices, and Two-Sum lookups.",
        conceptExplanation: [
          "`freq.get(key, 0)` safely reads counts without raising `KeyError`."
        ],
        syntaxHeading: "Safe Counting Pattern",
        syntaxSnippet: `freq = {}
for word in words:
    freq[word] = freq.get(word, 0) + 1`,
        example: {
          title: "Frequency Dictionary",
          description: "Counts occurrences and prints keys alphabetically.",
          code: `words = ["code", "lab", "code"]
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1
for k in sorted(freq):
    print(f"{k}: {freq[k]}")`,
          output: "code: 2\nlab: 1"
        },
        importantNotes: [
          "Always use `.get()` or `in` when checking keys that might be missing."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-20" },
          { source: "skill", id: "py-sb-09" },
          { source: "skill", id: "py-sb-11" },
          { source: "skill", id: "py-sb-14" },
          { source: "skill", id: "py-sb-15" },
          { source: "demo", id: "py-demo-dict" }
        ]
      }
    ]
  },
  {
    id: "py-functions-oop",
    title: "Functions, Files & OOP",
    topics: [
      {
        slug: "functions-modules",
        title: "Functions, Recursion, Lambda & Modules",
        shortLabel: "Functions & Modules",
        sectionTitle: "Functions, Files & OOP",
        heroSummary:
          "Define modular functions with default arguments, write inline `lambda` sort keys, solve recursive subproblems, and import built-in modules like `math`.",
        conceptExplanation: [
          "Avoid mutable default values like `bucket=[]` — always default to `None` and create a fresh list inside the function."
        ],
        syntaxHeading: "Functions & Lambda Sort",
        syntaxSnippet: `def final_bill(amount, tax=18):
    return amount * (1 + tax / 100)

words = sorted(["python", "c", "go"], key=lambda w: (len(w), w))`,
        example: {
          title: "GCD & LCM with math",
          description: "Uses Python's built-in math module cleanly.",
          code: `import math
print("GCD:", math.gcd(12, 18), "LCM:", math.lcm(12, 18))`,
          output: "GCD: 6 LCM: 36"
        },
        importantNotes: [
          "Recursive functions need a clean stopping base case like `if n <= 1: return 1`."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-21" },
          { source: "university", id: "py-uni-22" },
          { source: "university", id: "py-uni-23" },
          { source: "university", id: "py-uni-24" },
          { source: "university", id: "py-uni-25" },
          { source: "skill", id: "py-sb-07" }
        ]
      },
      {
        slug: "files-exceptions-oop",
        title: "File Handling, Exceptions & OOP",
        shortLabel: "Files & OOP",
        sectionTitle: "Functions, Files & OOP",
        heroSummary:
          "Write safe file I/O with `with open()`, catch errors cleanly with `try/except`, and model objects using classes, constructors, and inheritance (`super()`).",
        conceptExplanation: [
          "`with open(...)` closes files automatically even if an exception occurs.",
          "`__init__` initializes each new instance, and `super().__init__(...)` reuses the parent class setup."
        ],
        syntaxHeading: "Class & Inheritance",
        syntaxSnippet: `class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, course):
        super().__init__(name)
        self.course = course`,
        example: {
          title: "Rectangle Class Example",
          description: "Computes area and perimeter via class methods.",
          code: `class Rectangle:
    def __init__(self, w, h):
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

r = Rectangle(5, 3)
print("Area:", r.area())`,
          output: "Area: 15"
        },
        importantNotes: [
          "Always catch specific exception names (ZeroDivisionError, ValueError) rather than bare `except:`."
        ],
        questionRefs: [
          { source: "university", id: "py-uni-26" },
          { source: "university", id: "py-uni-27" },
          { source: "university", id: "py-uni-28" },
          { source: "university", id: "py-uni-29" },
          { source: "university", id: "py-uni-30" },
          { source: "demo", id: "py-demo-oop" }
        ]
      }
    ]
  },
  {
    id: "py-practice-sets",
    title: "Practice Sets",
    topics: [
      {
        slug: "university-syllabus",
        title: "Python University Syllabus Practice (All 30)",
        shortLabel: "University Syllabus Practice",
        sectionTitle: "Practice Sets",
        heroSummary:
          "Complete sequential collection of all 30 University Syllabus Python problems across Units 1–6.",
        conceptExplanation: [
          "Covers Fundamentals, Conditionals, Loops, Data Structures, Functions/Modules, and File Handling & OOP."
        ],
        syntaxHeading: "Clean Input Reading",
        syntaxSnippet: `a, b = map(int, input().split())`,
        example: {
          title: "Hello KRE8ECH",
          description: "Quick Python 3 test.",
          code: `print("Hello, KRE8ECH!")`,
          output: "Hello, KRE8ECH!"
        },
        importantNotes: ["Every question preserves its unique `py-uni-*` ID for progress tracking."],
        questionRefs: pythonUniversitySyllabusExercises.map((e) => ({
          source: "university" as const,
          id: e.id
        }))
      },
      {
        slug: "skill-builder",
        title: "Python Skill Builder Practice (All 15)",
        shortLabel: "Skill Builder Practice",
        sectionTitle: "Practice Sets",
        heroSummary:
          "15 curated Easy, Medium, and Hard exercises testing debugging, slicing, Two Sum, brackets, intervals, and RPN evaluation.",
        conceptExplanation: [
          "Solve all sample and hidden test cases cleanly to boost your Python completion bar."
        ],
        syntaxHeading: "Fast Membership Lookups",
        syntaxSnippet: `seen = set()`,
        example: {
          title: "Preserve Order Unique List",
          description: "Filters duplicates while keeping original order.",
          code: `nums = [3, 1, 2, 1, 3, 4]
seen, out = set(), []
for x in nums:
    if x not in seen:
        seen.add(x)
        out.append(x)
print(out)`,
          output: "[3, 1, 2, 4]"
        },
        importantNotes: ["All `py-sb-*` progress records persist automatically."],
        questionRefs: pythonExercises.map((e) => ({
          source: "skill" as const,
          id: e.id
        }))
      }
    ]
  }
];

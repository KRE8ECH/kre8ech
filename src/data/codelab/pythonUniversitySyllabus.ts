import { CExercise } from "@/types/codelab";

export interface LanguageUnitMeta {
  unitNumber: number;
  unitCode: string;
  title: string;
}

export const PYTHON_UNIVERSITY_UNITS: LanguageUnitMeta[] = [
  { unitNumber: 1, unitCode: "Unit 1", title: "Python Fundamentals" },
  { unitNumber: 2, unitCode: "Unit 2", title: "Conditional Statements" },
  { unitNumber: 3, unitCode: "Unit 3", title: "Loops" },
  { unitNumber: 4, unitCode: "Unit 4", title: "Data Structures" },
  { unitNumber: 5, unitCode: "Unit 5", title: "Functions and Modules" },
  { unitNumber: 6, unitCode: "Unit 6", title: "File Handling and OOP" }
];

export const pythonUniversitySyllabusExercises: CExercise[] = [
  // =========================================================================
  // UNIT 1: PYTHON FUNDAMENTALS (Q1–Q5)
  // =========================================================================
  {
    id: "py-uni-01",
    order: 1,
    serialNumber: 1,
    unitNumber: 1,
    unit: "Unit 1 – Python Fundamentals",
    title: "Print Welcome Message",
    topic: "Python syntax and indentation",
    conceptTested: "print() function and clean top-level syntax",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a Python program that displays the exact greeting `Hello, KRE8ECH!` on a single line.",
    inputFormat: "No input required.",
    outputFormat: "Print exactly: Hello, KRE8ECH!",
    examples: [{ input: "", output: "Hello, KRE8ECH!" }],
    constraints: ["No leading spaces or extra blank lines."],
    starterCode: `# Print the exact message below\n`,
    defaultInput: "",
    testCases: [
      { id: "py-u1-1", label: "Exact greeting", stdin: "", expectedStdout: "Hello, KRE8ECH!" }
    ],
    hints: ["Use print() with the text wrapped inside double quotes."],
    solutionExplanation:
      "Python's print() function outputs text directly to the terminal and moves to a new line automatically.",
    sampleSolution: `print("Hello, KRE8ECH!")\n`
  },
  {
    id: "py-uni-02",
    order: 2,
    serialNumber: 2,
    unitNumber: 1,
    unit: "Unit 1 – Python Fundamentals",
    title: "Swap Two Variables",
    topic: "Variables and data types",
    conceptTested: "Tuple unpacking swap without a temporary variable",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read two integers `a` and `b`, swap their values, and print them separated by a single space.",
    inputFormat: "Two integers separated by space or newline.",
    outputFormat: "Print the swapped values as: b a",
    examples: [{ input: "10 25", output: "25 10" }],
    constraints: ["-10^6 <= a, b <= 10^6"],
    starterCode: `a, b = map(int, input().split())\n# Swap a and b, then print them\n`,
    defaultInput: "10 25",
    testCases: [
      { id: "py-u2-1", label: "Positive values", stdin: "10 25", expectedStdout: "25 10" },
      { id: "py-u2-2", label: "Negative and zero", stdin: "-7 0", expectedStdout: "0 -7", isHidden: true }
    ],
    hints: ["In Python you can swap in one line using `a, b = b, a`."],
    solutionExplanation:
      "Python packs `(b, a)` into a temporary tuple and unpacks it back into `a, b` cleanly in one statement.",
    sampleSolution: `a, b = map(int, input().split())\na, b = b, a\nprint(a, b)\n`
  },
  {
    id: "py-uni-03",
    order: 3,
    serialNumber: 3,
    unitNumber: 1,
    unit: "Unit 1 – Python Fundamentals",
    title: "Formatted Greeting Card",
    topic: "Input and output",
    conceptTested: "input() string reading and f-string formatting",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read a student's name on line 1 and age on line 2. Print: `<name> is <age> years old.`",
    inputFormat: "Line 1: name string. Line 2: integer age.",
    outputFormat: "Single formatted sentence.",
    examples: [{ input: "Aarav\n19", output: "Aarav is 19 years old." }],
    constraints: ["1 <= age <= 120"],
    starterCode: `name = input().strip()\nage = int(input().strip())\n# Print formatted message\n`,
    defaultInput: "Aarav\n19",
    testCases: [
      { id: "py-u3-1", label: "Sample student", stdin: "Aarav\n19", expectedStdout: "Aarav is 19 years old." },
      { id: "py-u3-2", label: "Multi-word name", stdin: "Diya Sharma\n21", expectedStdout: "Diya Sharma is 21 years old.", isHidden: true }
    ],
    hints: ["Use an f-string: `f\"{name} is {age} years old.\"`."],
    solutionExplanation:
      "input() reads text lines from the user. strip() removes accidental trailing spaces, int() converts the age text to a number, and f-strings embed both cleanly.",
    sampleSolution: `name = input().strip()\nage = int(input().strip())\nprint(f"{name} is {age} years old.")\n`
  },
  {
    id: "py-uni-04",
    order: 4,
    serialNumber: 4,
    unitNumber: 1,
    unit: "Unit 1 – Python Fundamentals",
    title: "Basic Arithmetic Operations",
    topic: "Operators",
    conceptTested: "+, -, *, //, and % operators",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read two integers `a` and `b` (b != 0). Print their sum, difference, product, integer quotient, and remainder on separate lines.",
    inputFormat: "Two integers separated by space.",
    outputFormat: "5 lines: sum, difference, product, floor quotient, remainder.",
    examples: [{ input: "17 5", output: "22\n12\n85\n3\n2" }],
    constraints: ["b != 0"],
    starterCode: `a, b = map(int, input().split())\n# Print +, -, *, //, % on separate lines\n`,
    defaultInput: "17 5",
    testCases: [
      { id: "py-u4-1", label: "17 and 5", stdin: "17 5", expectedStdout: "22\n12\n85\n3\n2" },
      { id: "py-u4-2", label: "Exact division", stdin: "20 4", expectedStdout: "24\n16\n80\n5\n0", isHidden: true }
    ],
    hints: ["Use `//` for integer division so Python prints `3` instead of `3.4`."],
    solutionExplanation:
      "Python's `/` returns a float, whereas `//` gives the whole-number quotient and `%` gives the remainder.",
    sampleSolution: `a, b = map(int, input().split())\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a // b)\nprint(a % b)\n`
  },
  {
    id: "py-uni-05",
    order: 5,
    serialNumber: 5,
    unitNumber: 1,
    unit: "Unit 1 – Python Fundamentals",
    title: "Celsius to Fahrenheit Converter",
    topic: "Type conversion",
    conceptTested: "float() conversion and rounded decimal output",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read a temperature in Celsius (may be decimal), convert it to Fahrenheit using `F = (C * 9 / 5) + 32`, and print it rounded to 2 decimal places.",
    inputFormat: "One floating-point number C.",
    outputFormat: "Fahrenheit value formatted to 2 decimal places.",
    examples: [{ input: "100", output: "212.00" }],
    constraints: ["-273.15 <= C <= 1000"],
    starterCode: `c = float(input().strip())\n# Convert to Fahrenheit and format to 2 decimals\n`,
    defaultInput: "100",
    testCases: [
      { id: "py-u5-1", label: "Boiling point", stdin: "100", expectedStdout: "212.00" },
      { id: "py-u5-2", label: "Freezing point", stdin: "0", expectedStdout: "32.00", isHidden: true },
      { id: "py-u5-3", label: "Negative equal point", stdin: "-40", expectedStdout: "-40.00", isHidden: true }
    ],
    hints: ["Format with `f\"{f:.2f}\"`."],
    solutionExplanation:
      "float() converts string input into a decimal number so Celsius values like `37.5` work accurately. `:.2f` ensures two digits after the decimal point.",
    sampleSolution: `c = float(input().strip())\nf = (c * 9 / 5) + 32\nprint(f"{f:.2f}")\n`
  },

  // =========================================================================
  // UNIT 2: CONDITIONAL STATEMENTS (Q6–Q10)
  // =========================================================================
  {
    id: "py-uni-06",
    order: 6,
    serialNumber: 6,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Even or Odd Checker",
    topic: "if, elif, else",
    conceptTested: "Modulo parity check with if-else",
    category: "Basics",
    difficulty: "Easy",
    problemDescription: "Read an integer `n` and print `Even` if it is divisible by 2, otherwise print `Odd`.",
    inputFormat: "One integer n.",
    outputFormat: "Even or Odd",
    examples: [{ input: "14", output: "Even" }],
    constraints: ["-10^9 <= n <= 10^9"],
    starterCode: `n = int(input().strip())\n`,
    defaultInput: "14",
    testCases: [
      { id: "py-u6-1", label: "Even number", stdin: "14", expectedStdout: "Even" },
      { id: "py-u6-2", label: "Odd number", stdin: "9", expectedStdout: "Odd", isHidden: true },
      { id: "py-u6-3", label: "Zero", stdin: "0", expectedStdout: "Even", isHidden: true }
    ],
    hints: ["Check `if n % 2 == 0:`."],
    solutionExplanation: "A number is even when dividing by 2 leaves remainder 0.",
    sampleSolution: `n = int(input().strip())\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")\n`
  },
  {
    id: "py-uni-07",
    order: 7,
    serialNumber: 7,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Grade Calculator",
    topic: "if, elif, else",
    conceptTested: "Multi-branch elif grading ladder",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read marks (0–100) and print the grade: `A` (90–100), `B` (75–89), `C` (60–74), `D` (40–59), or `F` (below 40).",
    inputFormat: "One integer mark.",
    outputFormat: "Single letter grade A, B, C, D, or F.",
    examples: [{ input: "82", output: "B" }],
    constraints: ["0 <= marks <= 100"],
    starterCode: `marks = int(input().strip())\n`,
    defaultInput: "82",
    testCases: [
      { id: "py-u7-1", label: "Grade B", stdin: "82", expectedStdout: "B" },
      { id: "py-u7-2", label: "Grade A boundary", stdin: "90", expectedStdout: "A", isHidden: true },
      { id: "py-u7-3", label: "Grade F", stdin: "35", expectedStdout: "F", isHidden: true }
    ],
    hints: ["Check from highest range (90) down to lowest (40) using elif."],
    solutionExplanation:
      "Checking top-down stops at the first matching condition, so you don't need redundant upper-bound checks on each elif.",
    sampleSolution: `marks = int(input().strip())\nif marks >= 90:\n    print("A")\nelif marks >= 75:\n    print("B")\nelif marks >= 60:\n    print("C")\nelif marks >= 40:\n    print("D")\nelse:\n    print("F")\n`
  },
  {
    id: "py-uni-08",
    order: 8,
    serialNumber: 8,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Largest of Three Numbers",
    topic: "Nested conditions",
    conceptTested: "Nested if-else comparison logic",
    category: "Basics",
    difficulty: "Easy",
    problemDescription: "Read three integers and print the largest one using nested conditions.",
    inputFormat: "Three space-separated integers a, b, c.",
    outputFormat: "Maximum integer.",
    examples: [{ input: "12 45 27", output: "45" }],
    constraints: ["-10^6 <= a, b, c <= 10^6"],
    starterCode: `a, b, c = map(int, input().split())\n`,
    defaultInput: "12 45 27",
    testCases: [
      { id: "py-u8-1", label: "Middle largest", stdin: "12 45 27", expectedStdout: "45" },
      { id: "py-u8-2", label: "All negative", stdin: "-10 -3 -20", expectedStdout: "-3", isHidden: true }
    ],
    hints: ["Compare `a >= b` first, then compare the winner against `c`."],
    solutionExplanation:
      "A nested if-else eliminates one number at each step until only the largest value remains.",
    sampleSolution: `a, b, c = map(int, input().split())\nif a >= b:\n    if a >= c:\n        print(a)\n    else:\n        print(c)\nelse:\n    if b >= c:\n        print(b)\n    else:\n        print(c)\n`
  },
  {
    id: "py-uni-09",
    order: 9,
    serialNumber: 9,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Leap Year Validator",
    topic: "Logical operators",
    conceptTested: "Compound boolean logic with and / or",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read a year and print `Leap Year` if it is divisible by 400, OR divisible by 4 and not by 100. Otherwise print `Not a Leap Year`.",
    inputFormat: "One positive integer year.",
    outputFormat: "Leap Year or Not a Leap Year",
    examples: [{ input: "2024", output: "Leap Year" }],
    constraints: ["1 <= year <= 9999"],
    starterCode: `year = int(input().strip())\n`,
    defaultInput: "2024",
    testCases: [
      { id: "py-u9-1", label: "2024 leap", stdin: "2024", expectedStdout: "Leap Year" },
      { id: "py-u9-2", label: "1900 century non-leap", stdin: "1900", expectedStdout: "Not a Leap Year", isHidden: true },
      { id: "py-u9-3", label: "2000 century leap", stdin: "2000", expectedStdout: "Leap Year", isHidden: true }
    ],
    hints: ["Group `(year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)`."],
    solutionExplanation:
      "Every 4th year is a leap year except century years like 1900, unless they are divisible by 400 like 2000.",
    sampleSolution: `year = int(input().strip())\nif (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):\n    print("Leap Year")\nelse:\n    print("Not a Leap Year")\n`
  },
  {
    id: "py-uni-10",
    order: 10,
    serialNumber: 10,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Triangle Type Classifier",
    topic: "Decision-making programs",
    conceptTested: "Triangle inequality check + classification",
    category: "Basics",
    difficulty: "Medium",
    problemDescription:
      "Read three integer side lengths `a`, `b`, `c`. Print `Invalid` if they cannot form a valid triangle; otherwise print `Equilateral`, `Isosceles`, or `Scalene`.",
    inputFormat: "Three space-separated integers.",
    outputFormat: "Invalid, Equilateral, Isosceles, or Scalene",
    examples: [{ input: "5 5 5", output: "Equilateral" }],
    constraints: ["1 <= a, b, c <= 10^4"],
    starterCode: `a, b, c = map(int, input().split())\n`,
    defaultInput: "5 5 5",
    testCases: [
      { id: "py-u10-1", label: "Equilateral", stdin: "5 5 5", expectedStdout: "Equilateral" },
      { id: "py-u10-2", label: "Isosceles", stdin: "5 5 8", expectedStdout: "Isosceles", isHidden: true },
      { id: "py-u10-3", label: "Scalene", stdin: "3 4 5", expectedStdout: "Scalene", isHidden: true },
      { id: "py-u10-4", label: "Invalid", stdin: "1 2 10", expectedStdout: "Invalid", isHidden: true }
    ],
    hints: ["First check `a + b <= c or a + c <= b or b + c <= a`."],
    solutionExplanation:
      "Checking the triangle inequality rule first prevents impossible side lengths like (1, 2, 10) from being misclassified.",
    sampleSolution: `a, b, c = map(int, input().split())\nif a + b <= c or a + c <= b or b + c <= a:\n    print("Invalid")\nelif a == b == c:\n    print("Equilateral")\nelif a == b or b == c or a == c:\n    print("Isosceles")\nelse:\n    print("Scalene")\n`
  },

  // =========================================================================
  // UNIT 3: LOOPS (Q11–Q15)
  // =========================================================================
  {
    id: "py-uni-11",
    order: 11,
    serialNumber: 11,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Sum of First N Natural Numbers",
    topic: "for and while loops",
    conceptTested: "Accumulator loop pattern with range()",
    category: "Basics",
    difficulty: "Easy",
    problemDescription: "Read a positive integer `n` and print the sum `1 + 2 + ... + n`.",
    inputFormat: "One integer n.",
    outputFormat: "Single integer sum.",
    examples: [{ input: "10", output: "55" }],
    constraints: ["1 <= n <= 10^5"],
    starterCode: `n = int(input().strip())\n`,
    defaultInput: "10",
    testCases: [
      { id: "py-u11-1", label: "n = 10", stdin: "10", expectedStdout: "55" },
      { id: "py-u11-2", label: "n = 1", stdin: "1", expectedStdout: "1", isHidden: true },
      { id: "py-u11-3", label: "n = 100", stdin: "100", expectedStdout: "5050", isHidden: true }
    ],
    hints: ["Remember `range(1, n + 1)` stops at `n`."],
    solutionExplanation: "Loop from 1 to n adding each number into `total`.",
    sampleSolution: `n = int(input().strip())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)\n`
  },
  {
    id: "py-uni-12",
    order: 12,
    serialNumber: 12,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "First Multiple Divisible by K (break/continue)",
    topic: "break and continue",
    conceptTested: "Skipping values with continue and stopping early with break",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Given `n` and `k`, scan numbers from `1` to `n`. Skip odd numbers using `continue`. Print the first even number divisible by `k` and stop immediately using `break`. If none exists, print `-1`.",
    inputFormat: "Two integers n and k separated by space.",
    outputFormat: "First matching even number, or -1.",
    examples: [{ input: "20 3", output: "6" }],
    constraints: ["1 <= n, k <= 10^4"],
    starterCode: `n, k = map(int, input().split())\n`,
    defaultInput: "20 3",
    testCases: [
      { id: "py-u12-1", label: "n=20 k=3", stdin: "20 3", expectedStdout: "6" },
      { id: "py-u12-2", label: "No match", stdin: "5 7", expectedStdout: "-1", isHidden: true }
    ],
    hints: ["Use Python's `for ... else:` clause to print `-1` if `break` never ran."],
    solutionExplanation:
      "`continue` skips odd numbers cleanly, and `break` exits the loop as soon as we find the answer.",
    sampleSolution: `n, k = map(int, input().split())\nfor i in range(1, n + 1):\n    if i % 2 != 0:\n        continue\n    if i % k == 0:\n        print(i)\n        break\nelse:\n    print(-1)\n`
  },
  {
    id: "py-uni-13",
    order: 13,
    serialNumber: 13,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Right-Angled Number Triangle",
    topic: "Number patterns",
    conceptTested: "Nested loops controlling rows and columns",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read `n` and print a right-angled triangle of numbers where row `i` prints `1 2 ... i` separated by single spaces.",
    inputFormat: "One integer n.",
    outputFormat: "n lines forming the number pattern.",
    examples: [{ input: "4", output: "1\n1 2\n1 2 3\n1 2 3 4" }],
    constraints: ["1 <= n <= 12"],
    starterCode: `n = int(input().strip())\n`,
    defaultInput: "4",
    testCases: [
      { id: "py-u13-1", label: "n = 4", stdin: "4", expectedStdout: "1\n1 2\n1 2 3\n1 2 3 4" },
      { id: "py-u13-2", label: "n = 1", stdin: "1", expectedStdout: "1", isHidden: true }
    ],
    hints: ["Join each row with `' '.join(str(j) for j in range(1, i + 1))`."],
    solutionExplanation:
      "The outer loop counts rows from 1 to n. The inner sequence builds numbers from 1 up to the current row number.",
    sampleSolution: `n = int(input().strip())\nfor i in range(1, n + 1):\n    print(" ".join(str(j) for j in range(1, i + 1)))\n`
  },
  {
    id: "py-uni-14",
    order: 14,
    serialNumber: 14,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Fibonacci Series (N Terms)",
    topic: "Factorial, Fibonacci, prime numbers",
    conceptTested: "Iterative state shifting for sequence generation",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read an integer `n` and print the first `n` terms of the Fibonacci series starting from `0 1`, separated by spaces.",
    inputFormat: "One integer n.",
    outputFormat: "First n Fibonacci numbers on one line.",
    examples: [{ input: "7", output: "0 1 1 2 3 5 8" }],
    constraints: ["1 <= n <= 40"],
    starterCode: `n = int(input().strip())\n`,
    defaultInput: "7",
    testCases: [
      { id: "py-u14-1", label: "7 terms", stdin: "7", expectedStdout: "0 1 1 2 3 5 8" },
      { id: "py-u14-2", label: "1 term", stdin: "1", expectedStdout: "0", isHidden: true },
      { id: "py-u14-3", label: "2 terms", stdin: "2", expectedStdout: "0 1", isHidden: true }
    ],
    hints: ["Update `a, b = b, a + b` on each iteration."],
    solutionExplanation:
      "Starting with a=0 and b=1, each step appends `a` to the list and shifts `(a, b)` forward to `(b, a + b)`.",
    sampleSolution: `n = int(input().strip())\na, b = 0, 1\nterms = []\nfor _ in range(n):\n    terms.append(str(a))\n    a, b = b, a + b\nprint(" ".join(terms))\n`
  },
  {
    id: "py-uni-15",
    order: 15,
    serialNumber: 15,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Prime Numbers Up to N",
    topic: "Factorial, Fibonacci, prime numbers",
    conceptTested: "Nested primality test up to sqrt(num)",
    category: "Basics",
    difficulty: "Medium",
    problemDescription:
      "Read an integer `n` and print all prime numbers from `2` to `n` separated by single spaces. If none exist, print `None`.",
    inputFormat: "One integer n.",
    outputFormat: "Space-separated primes or None.",
    examples: [{ input: "20", output: "2 3 5 7 11 13 17 19" }],
    constraints: ["1 <= n <= 1000"],
    starterCode: `n = int(input().strip())\n`,
    defaultInput: "20",
    testCases: [
      { id: "py-u15-1", label: "Up to 20", stdin: "20", expectedStdout: "2 3 5 7 11 13 17 19" },
      { id: "py-u15-2", label: "n = 1", stdin: "1", expectedStdout: "None", isHidden: true }
    ],
    hints: ["Only check divisors `d` while `d * d <= num`."],
    solutionExplanation:
      "A number has a factor larger than its square root only if it also has one smaller than its square root, making this check much faster.",
    sampleSolution: `n = int(input().strip())\nprimes = []\nfor num in range(2, n + 1):\n    is_prime = True\n    d = 2\n    while d * d <= num:\n        if num % d == 0:\n            is_prime = False\n            break\n        d += 1\n    if is_prime:\n        primes.append(str(num))\nprint(" ".join(primes) if primes else "None")\n`
  },

  // =========================================================================
  // UNIT 4: DATA STRUCTURES (Q16–Q20)
  // =========================================================================
  {
    id: "py-uni-16",
    order: 16,
    serialNumber: 16,
    unitNumber: 4,
    unit: "Unit 4 – Data Structures",
    title: "Palindrome String Checker",
    topic: "Strings",
    conceptTested: "String normalization and slicing reversal",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Read a word or phrase. Ignoring case and spaces, print `Palindrome` if it reads the same forwards and backwards; otherwise print `Not Palindrome`.",
    inputFormat: "One line of text.",
    outputFormat: "Palindrome or Not Palindrome",
    examples: [{ input: "Never odd or even", output: "Palindrome" }],
    constraints: ["1 <= length <= 500"],
    starterCode: `text = input()\n`,
    defaultInput: "Never odd or even",
    testCases: [
      { id: "py-u16-1", label: "Phrase palindrome", stdin: "Never odd or even", expectedStdout: "Palindrome" },
      { id: "py-u16-2", label: "Non-palindrome", stdin: "Python CodeLab", expectedStdout: "Not Palindrome", isHidden: true }
    ],
    hints: ["Remove spaces with `.replace(' ', '').lower()` and compare with `cleaned[::-1]`."],
    solutionExplanation:
      "Converting to lowercase and removing spaces lets us compare characters fairly. `[::-1]` reverses a string cleanly in Python.",
    sampleSolution: `text = input()\nclean = text.replace(" ", "").lower()\nprint("Palindrome" if clean == clean[::-1] else "Not Palindrome")\n`
  },
  {
    id: "py-uni-17",
    order: 17,
    serialNumber: 17,
    unitNumber: 4,
    unit: "Unit 4 – Data Structures",
    title: "Second Largest Element in List",
    topic: "Lists",
    conceptTested: "Distinct sorting and list indexing",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read a line of space-separated integers and print the second largest **distinct** value. If fewer than 2 distinct values exist, print `None`.",
    inputFormat: "Space-separated integers.",
    outputFormat: "Second largest distinct integer, or None.",
    examples: [{ input: "10 45 45 23 30", output: "30" }],
    constraints: ["1 <= list length <= 10^4"],
    starterCode: `nums = list(map(int, input().split()))\n`,
    defaultInput: "10 45 45 23 30",
    testCases: [
      { id: "py-u17-1", label: "With duplicate max", stdin: "10 45 45 23 30", expectedStdout: "30" },
      { id: "py-u17-2", label: "All identical", stdin: "7 7 7", expectedStdout: "None", isHidden: true }
    ],
    hints: ["Use `sorted(set(nums))` and check `len(unique) < 2`."],
    solutionExplanation:
      "Converting the list to a set removes duplicate maximums like two 45s. Sorting the unique values puts the second largest at index `-2`.",
    sampleSolution: `nums = list(map(int, input().split()))\nunique = sorted(set(nums))\nif len(unique) < 2:\n    print("None")\nelse:\n    print(unique[-2])\n`
  },
  {
    id: "py-uni-18",
    order: 18,
    serialNumber: 18,
    unitNumber: 4,
    unit: "Unit 4 – Data Structures",
    title: "Tuple Min, Max, and Sum",
    topic: "Tuples",
    conceptTested: "Immutable tuples and built-in aggregate functions",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Read space-separated integers into a tuple and print the minimum, maximum, and total sum separated by spaces.",
    inputFormat: "Space-separated integers.",
    outputFormat: "min max sum",
    examples: [{ input: "4 9 2 7", output: "2 9 22" }],
    constraints: ["At least 1 integer."],
    starterCode: `values = tuple(map(int, input().split()))\n`,
    defaultInput: "4 9 2 7",
    testCases: [
      { id: "py-u18-1", label: "Sample tuple", stdin: "4 9 2 7", expectedStdout: "2 9 22" },
      { id: "py-u18-2", label: "Negative values", stdin: "-5 -2 -9", expectedStdout: "-9 -2 -16", isHidden: true }
    ],
    hints: ["Use Python's built-in `min()`, `max()`, and `sum()` functions."],
    solutionExplanation:
      "Tuples store fixed sequences efficiently and support built-in summary functions like min, max, and sum directly.",
    sampleSolution: `values = tuple(map(int, input().split()))\nprint(min(values), max(values), sum(values))\n`
  },
  {
    id: "py-uni-19",
    order: 19,
    serialNumber: 19,
    unitNumber: 4,
    unit: "Unit 4 – Data Structures",
    title: "Common Elements Using Sets",
    topic: "Sets",
    conceptTested: "Set intersection and sorted output",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Read two lines of space-separated integers. Print their sorted common unique elements separated by spaces, or `None` if there are no common elements.",
    inputFormat: "Two lines of space-separated integers.",
    outputFormat: "Sorted intersection values or None.",
    examples: [{ input: "1 2 3 4 4\n3 4 5 6", output: "3 4" }],
    constraints: ["Lists may contain duplicates."],
    starterCode: `a = set(map(int, input().split()))\nb = set(map(int, input().split()))\n`,
    defaultInput: "1 2 3 4 4\n3 4 5 6",
    testCases: [
      { id: "py-u19-1", label: "Overlap exists", stdin: "1 2 3 4 4\n3 4 5 6", expectedStdout: "3 4" },
      { id: "py-u19-2", label: "Disjoint sets", stdin: "1 2\n3 4", expectedStdout: "None", isHidden: true }
    ],
    hints: ["Use `a & b` (intersection) and sort the result."],
    solutionExplanation:
      "Sets automatically eliminate duplicates and let you find shared elements in one step using `&`.",
    sampleSolution: `a = set(map(int, input().split()))\nb = set(map(int, input().split()))\ncommon = sorted(a & b)\nprint(" ".join(map(str, common)) if common else "None")\n`
  },
  {
    id: "py-uni-20",
    order: 20,
    serialNumber: 20,
    unitNumber: 4,
    unit: "Unit 4 – Data Structures",
    title: "Word Frequency Counter",
    topic: "Dictionaries",
    conceptTested: "Counting occurrences with a dictionary",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read a sentence, convert words to lowercase, count how many times each word appears, and print each `word: count` sorted alphabetically by word.",
    inputFormat: "One line containing space-separated words.",
    outputFormat: "One line per word in format `word: count`.",
    examples: [{ input: "apple banana apple cherry banana apple", output: "apple: 3\nbanana: 2\ncherry: 1" }],
    constraints: ["At least one word."],
    starterCode: `words = input().lower().split()\n`,
    defaultInput: "apple banana apple cherry banana apple",
    testCases: [
      {
        id: "py-u20-1",
        label: "Fruits sentence",
        stdin: "apple banana apple cherry banana apple",
        expectedStdout: "apple: 3\nbanana: 2\ncherry: 1"
      },
      {
        id: "py-u20-2",
        label: "Mixed case",
        stdin: "Code code LAB",
        expectedStdout: "code: 2\nlab: 1",
        isHidden: true
      }
    ],
    hints: ["Use `freq[w] = freq.get(w, 0) + 1`."],
    solutionExplanation:
      "A dictionary maps each unique word to its running count. Sorting the keys guarantees consistent alphabetical output.",
    sampleSolution: `words = input().lower().split()\nfreq = {}\nfor w in words:\n    freq[w] = freq.get(w, 0) + 1\nfor w in sorted(freq):\n    print(f"{w}: {freq[w]}")\n`
  },

  // =========================================================================
  // UNIT 5: FUNCTIONS AND MODULES (Q21–Q25)
  // =========================================================================
  {
    id: "py-uni-21",
    order: 21,
    serialNumber: 21,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Modules",
    title: "Reusable Vowel Counter Function",
    topic: "User-defined functions",
    conceptTested: "Defining and calling a function with a return value",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Write a function `count_vowels(text)` that returns the number of vowels (`a, e, i, o, u`, case-insensitive) in a string, then print the result.",
    inputFormat: "One line of text.",
    outputFormat: "Integer count of vowels.",
    examples: [{ input: "Kre8ech CodeLab", output: "5" }],
    constraints: ["0 <= length <= 500"],
    starterCode: `def count_vowels(text):\n    # Return the vowel count\n    pass\n\ns = input()\nprint(count_vowels(s))\n`,
    defaultInput: "Kre8ech CodeLab",
    testCases: [
      { id: "py-u21-1", label: "Sample text", stdin: "Kre8ech CodeLab", expectedStdout: "5" },
      { id: "py-u21-2", label: "No vowels", stdin: "rhythm", expectedStdout: "0", isHidden: true }
    ],
    hints: ["Check `if ch.lower() in 'aeiou':` inside a loop or generator expression."],
    solutionExplanation:
      "Wrapping logic inside `def count_vowels(text):` makes it reusable anywhere without duplicating code.",
    sampleSolution: `def count_vowels(text):\n    return sum(1 for ch in text.lower() if ch in "aeiou")\n\ns = input()\nprint(count_vowels(s))\n`
  },
  {
    id: "py-uni-22",
    order: 22,
    serialNumber: 22,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Modules",
    title: "Flexible Bill Calculator (Default Args)",
    topic: "Arguments and return values",
    conceptTested: "Default parameter values and keyword arguments",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Write a function `final_bill(amount, tax_percent=18)` that returns the total bill after adding tax. Read line 1 as amount, and optional line 2 as custom tax percentage (use 18 if blank/omitted). Print rounded to 2 decimal places.",
    inputFormat: "Line 1: amount. Optional Line 2: tax_percent.",
    outputFormat: "Final amount rounded to 2 decimal places.",
    examples: [{ input: "1000\n5", output: "1050.00" }],
    constraints: ["amount >= 0"],
    starterCode: `import sys\n\ndef final_bill(amount, tax_percent=18):\n    return amount + (amount * tax_percent / 100)\n\nlines = [ln.strip() for ln in sys.stdin.read().splitlines() if ln.strip()]\n# Call final_bill with 1 or 2 args\n`,
    defaultInput: "1000\n5",
    testCases: [
      { id: "py-u22-1", label: "Custom 5% tax", stdin: "1000\n5", expectedStdout: "1050.00" },
      { id: "py-u22-2", label: "Default 18% tax", stdin: "500", expectedStdout: "590.00", isHidden: true }
    ],
    hints: ["Check `if len(lines) >= 2:` before passing the second argument."],
    solutionExplanation:
      "Default arguments let callers omit optional values while keeping the function flexible for custom rates.",
    sampleSolution: `import sys\n\ndef final_bill(amount, tax_percent=18):\n    return amount + (amount * tax_percent / 100)\n\nlines = [ln.strip() for ln in sys.stdin.read().splitlines() if ln.strip()]\namount = float(lines[0])\ntotal = final_bill(amount, float(lines[1])) if len(lines) >= 2 else final_bill(amount)\nprint(f"{total:.2f}")\n`
  },
  {
    id: "py-uni-23",
    order: 23,
    serialNumber: 23,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Modules",
    title: "Factorial Using Recursion",
    topic: "Recursion",
    conceptTested: "Recursive base case and self-call",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a recursive function `factorial(n)` to compute `n!`. Read a non-negative integer `n` and print `factorial(n)`.",
    inputFormat: "One integer n (0 <= n <= 20).",
    outputFormat: "Value of n!.",
    examples: [{ input: "5", output: "120" }],
    constraints: ["0 <= n <= 20"],
    starterCode: `def factorial(n):\n    # Write base case and recursive step\n    pass\n\nn = int(input().strip())\nprint(factorial(n))\n`,
    defaultInput: "5",
    testCases: [
      { id: "py-u23-1", label: "5!", stdin: "5", expectedStdout: "120" },
      { id: "py-u23-2", label: "0! base case", stdin: "0", expectedStdout: "1", isHidden: true },
      { id: "py-u23-3", label: "10!", stdin: "10", expectedStdout: "3628800", isHidden: true }
    ],
    hints: ["Base case: `if n <= 1: return 1`."],
    solutionExplanation:
      "Each call multiplies `n` by `factorial(n - 1)` until it reaches the base case `n <= 1`, where recursion stops cleanly.",
    sampleSolution: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nn = int(input().strip())\nprint(factorial(n))\n`
  },
  {
    id: "py-uni-24",
    order: 24,
    serialNumber: 24,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Modules",
    title: "Sort Names by Length Using Lambda",
    topic: "Lambda functions",
    conceptTested: "Anonymous lambda key function in sorted()",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read a line of space-separated words and sort them by increasing length (and alphabetically when lengths tie) using a `lambda` expression.",
    inputFormat: "Space-separated words on one line.",
    outputFormat: "Sorted words separated by single spaces.",
    examples: [{ input: "python c java rust go", output: "c go java rust python" }],
    constraints: ["1 <= words <= 100"],
    starterCode: `words = input().split()\n`,
    defaultInput: "python c java rust go",
    testCases: [
      { id: "py-u24-1", label: "Languages", stdin: "python c java rust go", expectedStdout: "c go java rust python" },
      { id: "py-u24-2", label: "Tie breaking", stdin: "pear plum apple kiwi", expectedStdout: "kiwi pear plum apple", isHidden: true }
    ],
    hints: ["Pass `key=lambda w: (len(w), w)` to `sorted()`."],
    solutionExplanation:
      "Returning a tuple `(len(w), w)` tells Python to sort by length first and break ties alphabetically.",
    sampleSolution: `words = input().split()\nresult = sorted(words, key=lambda w: (len(w), w))\nprint(" ".join(result))\n`
  },
  {
    id: "py-uni-25",
    order: 25,
    serialNumber: 25,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Modules",
    title: "GCD & LCM Using math Module",
    topic: "Modules",
    conceptTested: "Importing and reusing Python's built-in math module",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Import Python's `math` module, read two positive integers `a` and `b`, and print their GCD and LCM separated by a space.",
    inputFormat: "Two positive integers a and b.",
    outputFormat: "gcd lcm",
    examples: [{ input: "12 18", output: "6 36" }],
    constraints: ["1 <= a, b <= 10^6"],
    starterCode: `import math\na, b = map(int, input().split())\n`,
    defaultInput: "12 18",
    testCases: [
      { id: "py-u25-1", label: "12 and 18", stdin: "12 18", expectedStdout: "6 36" },
      { id: "py-u25-2", label: "Coprime numbers", stdin: "7 13", expectedStdout: "1 91", isHidden: true }
    ],
    hints: ["Use `math.gcd(a, b)` and `math.lcm(a, b)` (built into Python 3.9+)."],
    solutionExplanation:
      "Python's standard `math` module gives tested, fast implementations of common math functions like `gcd` and `lcm`.",
    sampleSolution: `import math\na, b = map(int, input().split())\nprint(math.gcd(a, b), math.lcm(a, b))\n`
  },

  // =========================================================================
  // UNIT 6: FILE HANDLING AND OOP (Q26–Q30)
  // =========================================================================
  {
    id: "py-uni-26",
    order: 26,
    serialNumber: 26,
    unitNumber: 6,
    unit: "Unit 6 – File Handling and OOP",
    title: "Write & Read Notes File",
    topic: "File reading and writing",
    conceptTested: "with open() context manager for safe file I/O",
    category: "Advanced",
    difficulty: "Easy",
    problemDescription:
      "Read a line of text from stdin, write it into a file named `note.txt`, then reopen `note.txt` and print its contents in uppercase.",
    inputFormat: "One line of text.",
    outputFormat: "File content converted to uppercase.",
    examples: [{ input: "hello file io", output: "HELLO FILE IO" }],
    constraints: ["Use a `with open(...)` block."],
    starterCode: `text = input()\n# Write to note.txt, then read it back and print uppercase\n`,
    defaultInput: "hello file io",
    testCases: [
      { id: "py-u26-1", label: "Sample note", stdin: "hello file io", expectedStdout: "HELLO FILE IO" },
      { id: "py-u26-2", label: "Mixed case", stdin: "Python Rocks!", expectedStdout: "PYTHON ROCKS!", isHidden: true }
    ],
    hints: ["Open with `'w'` to write, then `'r'` to read."],
    solutionExplanation:
      "Using `with open(...)` automatically closes the file even if an error occurs, keeping file handling safe.",
    sampleSolution: `text = input()\nwith open("note.txt", "w", encoding="utf-8") as f:\n    f.write(text)\nwith open("note.txt", "r", encoding="utf-8") as f:\n    print(f.read().upper())\n`
  },
  {
    id: "py-uni-27",
    order: 27,
    serialNumber: 27,
    unitNumber: 6,
    unit: "Unit 6 – File Handling and OOP",
    title: "Safe Division with Exception Handling",
    topic: "Exception handling",
    conceptTested: "try / except for ZeroDivisionError and ValueError",
    category: "Advanced",
    difficulty: "Easy",
    problemDescription:
      "Read two lines `a` and `b`. Try dividing `float(a) / float(b)` and print the result to 2 decimal places. If `b` is 0, print `Cannot divide by zero`. If either input is not a valid number, print `Invalid number`.",
    inputFormat: "Two lines representing a and b.",
    outputFormat: "Quotient to 2 decimals, or the matching error message.",
    examples: [{ input: "10\n0", output: "Cannot divide by zero" }],
    constraints: ["Handle both ZeroDivisionError and ValueError."],
    starterCode: `a_raw = input().strip()\nb_raw = input().strip()\n`,
    defaultInput: "10\n0",
    testCases: [
      { id: "py-u27-1", label: "Division by zero", stdin: "10\n0", expectedStdout: "Cannot divide by zero" },
      { id: "py-u27-2", label: "Invalid text", stdin: "abc\n5", expectedStdout: "Invalid number", isHidden: true },
      { id: "py-u27-3", label: "Valid division", stdin: "15\n4", expectedStdout: "3.75", isHidden: true }
    ],
    hints: ["Put conversion and division inside `try:` and handle each error in its own `except:`."],
    solutionExplanation:
      "Catching specific exceptions keeps your program from crashing and shows a clear message for each mistake.",
    sampleSolution: `a_raw = input().strip()\nb_raw = input().strip()\ntry:\n    result = float(a_raw) / float(b_raw)\n    print(f"{result:.2f}")\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")\nexcept ValueError:\n    print("Invalid number")\n`
  },
  {
    id: "py-uni-28",
    order: 28,
    serialNumber: 28,
    unitNumber: 6,
    unit: "Unit 6 – File Handling and OOP",
    title: "Rectangle Class & Area",
    topic: "Classes and objects",
    conceptTested: "Defining a class with __init__ and instance methods",
    category: "Advanced",
    difficulty: "Easy",
    problemDescription:
      "Create a `Rectangle` class with `width`, `height`, `area()`, and `perimeter()` methods. Read width and height and print `area perimeter`.",
    inputFormat: "Two integers width and height.",
    outputFormat: "area perimeter",
    examples: [{ input: "5 3", output: "15 16" }],
    constraints: ["1 <= width, height <= 10^4"],
    starterCode: `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\nw, h = map(int, input().split())\n`,
    defaultInput: "5 3",
    testCases: [
      { id: "py-u28-1", label: "5x3 rectangle", stdin: "5 3", expectedStdout: "15 16" },
      { id: "py-u28-2", label: "Square 6x6", stdin: "6 6", expectedStdout: "36 24", isHidden: true }
    ],
    hints: ["`area` returns `self.width * self.height` and `perimeter` returns `2 * (self.width + self.height)`."],
    solutionExplanation:
      "A class bundles data (`width`, `height`) and the actions on that data (`area`, `perimeter`) into one reusable blueprint.",
    sampleSolution: `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n    def perimeter(self):\n        return 2 * (self.width + self.height)\n\nw, h = map(int, input().split())\nr = Rectangle(w, h)\nprint(r.area(), r.perimeter())\n`
  },
  {
    id: "py-uni-29",
    order: 29,
    serialNumber: 29,
    unitNumber: 6,
    unit: "Unit 6 – File Handling and OOP",
    title: "BankAccount Constructor & Deposit",
    topic: "Constructors",
    conceptTested: "Object state initialized by __init__ and updated via methods",
    category: "Advanced",
    difficulty: "Medium",
    problemDescription:
      "Build a `BankAccount(owner, balance)` class with `deposit(amount)` and `withdraw(amount)` methods (ignore withdrawal if balance is insufficient). Read owner, initial balance, deposit amount, and withdraw amount on 4 lines, then print `<owner>: <final_balance>`.",
    inputFormat: "4 lines: owner, initial balance, deposit, withdraw.",
    outputFormat: "<owner>: <final_balance>",
    examples: [{ input: "Riya\n1000\n500\n300", output: "Riya: 1200" }],
    constraints: ["Amounts are non-negative integers."],
    starterCode: `class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n`,
    defaultInput: "Riya\n1000\n500\n300",
    testCases: [
      { id: "py-u29-1", label: "Valid withdraw", stdin: "Riya\n1000\n500\n300", expectedStdout: "Riya: 1200" },
      { id: "py-u29-2", label: "Overdraft ignored", stdin: "Kabir\n400\n100\n900", expectedStdout: "Kabir: 500", isHidden: true }
    ],
    hints: ["Check `if amount <= self.balance:` before subtracting inside `withdraw()`."],
    solutionExplanation:
      "`__init__` sets up each account's starting state, and methods keep balance updates safe from overdrafts.",
    sampleSolution: `class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\n    def withdraw(self, amount):\n        if amount <= self.balance:\n            self.balance -= amount\n\nowner = input().strip()\ninitial = int(input().strip())\ndep = int(input().strip())\nwd = int(input().strip())\nacc = BankAccount(owner, initial)\nacc.deposit(dep)\nacc.withdraw(wd)\nprint(f"{acc.owner}: {acc.balance}")\n`
  },
  {
    id: "py-uni-30",
    order: 30,
    serialNumber: 30,
    unitNumber: 6,
    unit: "Unit 6 – File Handling and OOP",
    title: "Student Inheritance with super()",
    topic: "Inheritance",
    conceptTested: "Single inheritance and calling parent __init__ via super()",
    category: "Advanced",
    difficulty: "Medium",
    problemDescription:
      "Create a base class `Person(name)` and a subclass `Student(name, course)` that calls `super().__init__(name)` and adds a `profile()` method returning `<name> studies <course>`. Read name and course and print the profile.",
    inputFormat: "Line 1: name. Line 2: course.",
    outputFormat: "<name> studies <course>",
    examples: [{ input: "Neha\nComputer Science", output: "Neha studies Computer Science" }],
    constraints: ["Non-empty strings."],
    starterCode: `class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    pass\n`,
    defaultInput: "Neha\nComputer Science",
    testCases: [
      { id: "py-u30-1", label: "CS student", stdin: "Neha\nComputer Science", expectedStdout: "Neha studies Computer Science" },
      { id: "py-u30-2", label: "AI student", stdin: "Rohan\nAI & Data Science", expectedStdout: "Rohan studies AI & Data Science", isHidden: true }
    ],
    hints: ["Inside `Student.__init__(self, name, course):`, call `super().__init__(name)`."],
    solutionExplanation:
      "`super()` reuses the parent class constructor so `Student` inherits `name` cleanly without duplicating setup code.",
    sampleSolution: `class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(self, name, course):\n        super().__init__(name)\n        self.course = course\n\n    def profile(self):\n        return f"{self.name} studies {self.course}"\n\nname = input().strip()\ncourse = input().strip()\nprint(Student(name, course).profile())\n`
  }
];

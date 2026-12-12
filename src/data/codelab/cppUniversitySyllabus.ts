import { CExercise } from "@/types/codelab";
import { LanguageUnitMeta } from "@/data/codelab/pythonUniversitySyllabus";

export const CPP_UNIVERSITY_UNITS: LanguageUnitMeta[] = [
  { unitNumber: 1, unitCode: "Unit 1", title: "C++ Fundamentals" },
  { unitNumber: 2, unitCode: "Unit 2", title: "Conditional Statements" },
  { unitNumber: 3, unitCode: "Unit 3", title: "Loops" },
  { unitNumber: 4, unitCode: "Unit 4", title: "Arrays and Strings" },
  { unitNumber: 5, unitCode: "Unit 5", title: "Functions and Pointers" },
  { unitNumber: 6, unitCode: "Unit 6", title: "Object-Oriented Programming" }
];

export const cppUniversitySyllabusExercises: CExercise[] = [
  // =========================================================================
  // UNIT 1: C++ FUNDAMENTALS (Q1–Q5)
  // =========================================================================
  {
    id: "cpp-uni-01",
    order: 1,
    serialNumber: 1,
    unitNumber: 1,
    unit: "Unit 1 – C++ Fundamentals",
    title: "Hello C++17 Program",
    topic: "Structure of a C++ program",
    conceptTested: "#include <iostream>, main(), and std::cout",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a standard C++17 program that prints `Hello, C++ World!` on a single line.",
    inputFormat: "No input required.",
    outputFormat: "Hello, C++ World!",
    examples: [{ input: "", output: "Hello, C++ World!" }],
    constraints: ["Return 0 from main()."],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Print message here\n    return 0;\n}\n`,
    defaultInput: "",
    testCases: [
      { id: "cpp-u1-1", label: "Exact greeting", stdin: "", expectedStdout: "Hello, C++ World!" }
    ],
    hints: ["Use `cout << \"Hello, C++ World!\" << endl;`."],
    solutionExplanation:
      "`<iostream>` provides `cout`, and `return 0;` tells the system that your program finished cleanly.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, C++ World!" << endl;\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-02",
    order: 2,
    serialNumber: 2,
    unitNumber: 1,
    unit: "Unit 1 – C++ Fundamentals",
    title: "Swap Two Numbers",
    topic: "Variables and data types",
    conceptTested: "Integer variables and swapping with a temporary variable",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read two integers `a` and `b`, swap them using a third variable, and print them separated by a single space.",
    inputFormat: "Two integers a and b.",
    outputFormat: "b a",
    examples: [{ input: "12 34", output: "34 12" }],
    constraints: ["-10^9 <= a, b <= 10^9"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    return 0;\n}\n`,
    defaultInput: "12 34",
    testCases: [
      { id: "cpp-u2-1", label: "Positive values", stdin: "12 34", expectedStdout: "34 12" },
      { id: "cpp-u2-2", label: "Negative & zero", stdin: "-5 0", expectedStdout: "0 -5", isHidden: true }
    ],
    hints: ["Store `a` inside `temp`, assign `a = b`, then assign `b = temp`."],
    solutionExplanation:
      "A temporary variable safely holds `a`'s old value so it isn't overwritten when `a = b` runs.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    int temp = a;\n    a = b;\n    b = temp;\n    cout << a << " " << b << endl;\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-03",
    order: 3,
    serialNumber: 3,
    unitNumber: 1,
    unit: "Unit 1 – C++ Fundamentals",
    title: "Student Name & Age Banner",
    topic: "Input/output using cin and cout",
    conceptTested: "getline(cin, name) followed by cin >> age",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read a full name on line 1 and an integer age on line 2. Print `<name> - Age <age>`.",
    inputFormat: "Line 1: full name. Line 2: integer age.",
    outputFormat: "<name> - Age <age>",
    examples: [{ input: "Rohan Verma\n20", output: "Rohan Verma - Age 20" }],
    constraints: ["1 <= age <= 120"],
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    int age;\n    getline(cin, name);\n    cin >> age;\n    return 0;\n}\n`,
    defaultInput: "Rohan Verma\n20",
    testCases: [
      { id: "cpp-u3-1", label: "Full name", stdin: "Rohan Verma\n20", expectedStdout: "Rohan Verma - Age 20" },
      { id: "cpp-u3-2", label: "Single word", stdin: "Ananya\n18", expectedStdout: "Ananya - Age 18", isHidden: true }
    ],
    hints: ["`getline(cin, name)` reads spaces inside a name, unlike plain `cin >> name`."],
    solutionExplanation:
      "`cin >>` stops at the first space, whereas `getline` reads the entire line including spaces.",
    sampleSolution: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    int age;\n    getline(cin, name);\n    cin >> age;\n    cout << name << " - Age " << age << endl;\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-04",
    order: 4,
    serialNumber: 4,
    unitNumber: 1,
    unit: "Unit 1 – C++ Fundamentals",
    title: "Integer Arithmetic Suite",
    topic: "Operators",
    conceptTested: "+, -, *, /, and % arithmetic operators",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read two integers `a` and `b` (`b != 0`). Print `a+b`, `a-b`, `a*b`, `a/b`, and `a%b` on separate lines.",
    inputFormat: "Two integers a and b.",
    outputFormat: "5 lines of integer results.",
    examples: [{ input: "17 5", output: "22\n12\n85\n3\n2" }],
    constraints: ["b != 0"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    return 0;\n}\n`,
    defaultInput: "17 5",
    testCases: [
      { id: "cpp-u4-1", label: "17 and 5", stdin: "17 5", expectedStdout: "22\n12\n85\n3\n2" },
      { id: "cpp-u4-2", label: "20 and 4", stdin: "20 4", expectedStdout: "24\n16\n80\n5\n0", isHidden: true }
    ],
    hints: ["Print each expression followed by `\"\\n\"`."],
    solutionExplanation:
      "When both operands are `int`, C++ `/` performs integer division and `%` returns the remainder.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << (a + b) << "\\n"\n         << (a - b) << "\\n"\n         << (a * b) << "\\n"\n         << (a / b) << "\\n"\n         << (a % b) << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-05",
    order: 5,
    serialNumber: 5,
    unitNumber: 1,
    unit: "Unit 1 – C++ Fundamentals",
    title: "Exact Average Using static_cast",
    topic: "Type conversion",
    conceptTested: "Explicit static_cast<double>() to avoid integer truncation",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read three integer marks, compute their exact average using `static_cast<double>`, and print it rounded to 2 decimal places.",
    inputFormat: "Three space-separated integers.",
    outputFormat: "Average rounded to 2 decimal places.",
    examples: [{ input: "80 85 91", output: "85.33" }],
    constraints: ["0 <= marks <= 100"],
    starterCode: `#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n    return 0;\n}\n`,
    defaultInput: "80 85 91",
    testCases: [
      { id: "cpp-u5-1", label: "Repeating decimal", stdin: "80 85 91", expectedStdout: "85.33" },
      { id: "cpp-u5-2", label: "Exact integer", stdin: "70 80 90", expectedStdout: "80.00", isHidden: true }
    ],
    hints: ["Use `fixed << setprecision(2)` from `<iomanip>`."],
    solutionExplanation:
      "`static_cast<double>(a + b + c) / 3` forces floating-point division so C++ doesn't drop the decimal part.",
    sampleSolution: `#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n    double avg = static_cast<double>(a + b + c) / 3.0;\n    cout << fixed << setprecision(2) << avg << endl;\n    return 0;\n}\n`
  },

  // =========================================================================
  // UNIT 2: CONDITIONAL STATEMENTS (Q6–Q10)
  // =========================================================================
  {
    id: "cpp-uni-06",
    order: 6,
    serialNumber: 6,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Positive, Negative, or Zero",
    topic: "if-else",
    conceptTested: "Three-way if / else if / else branching",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read an integer `n` and print `Positive`, `Negative`, or `Zero`.",
    inputFormat: "One integer n.",
    outputFormat: "Positive, Negative, or Zero",
    examples: [{ input: "-12", output: "Negative" }],
    constraints: ["-10^9 <= n <= 10^9"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "-12",
    testCases: [
      { id: "cpp-u6-1", label: "Negative", stdin: "-12", expectedStdout: "Negative" },
      { id: "cpp-u6-2", label: "Zero", stdin: "0", expectedStdout: "Zero", isHidden: true },
      { id: "cpp-u6-3", label: "Positive", stdin: "42", expectedStdout: "Positive", isHidden: true }
    ],
    hints: ["Check `n > 0`, `else if (n < 0)`, `else`."],
    solutionExplanation: "Three mutually exclusive branches cover every possible integer.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    if (n > 0) cout << "Positive\\n";\n    else if (n < 0) cout << "Negative\\n";\n    else cout << "Zero\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-07",
    order: 7,
    serialNumber: 7,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Largest of Three (Nested if-else)",
    topic: "Nested if-else",
    conceptTested: "Nested conditional comparisons",
    category: "Basics",
    difficulty: "Easy",
    problemDescription: "Read three integers and print the largest using nested `if-else` statements.",
    inputFormat: "Three space-separated integers.",
    outputFormat: "Largest integer.",
    examples: [{ input: "14 9 27", output: "27" }],
    constraints: ["-10^9 <= a, b, c <= 10^9"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n    return 0;\n}\n`,
    defaultInput: "14 9 27",
    testCases: [
      { id: "cpp-u7-1", label: "Third largest", stdin: "14 9 27", expectedStdout: "27" },
      { id: "cpp-u7-2", label: "All negative", stdin: "-8 -2 -15", expectedStdout: "-2", isHidden: true }
    ],
    hints: ["Compare `a >= b` first, then compare the winner with `c`."],
    solutionExplanation: "Two nested checks reliably find the maximum of three values.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b, c;\n    cin >> a >> b >> c;\n    if (a >= b) {\n        if (a >= c) cout << a << "\\n";\n        else cout << c << "\\n";\n    } else {\n        if (b >= c) cout << b << "\\n";\n        else cout << c << "\\n";\n    }\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-08",
    order: 8,
    serialNumber: 8,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Switch-Case Mini Calculator",
    topic: "switch-case",
    conceptTested: "switch(op) with break and division-by-zero protection",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read two doubles `a`, `b` and an operator character `op` (`+`, `-`, `*`, `/`). Print the result rounded to 2 decimals. If dividing by 0, print `Error`.",
    inputFormat: "a op b (space-separated).",
    outputFormat: "Result to 2 decimal places or Error.",
    examples: [{ input: "12 * 3.5", output: "42.00" }],
    constraints: ["op is one of +, -, *, /."],
    starterCode: `#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    double a, b;\n    char op;\n    cin >> a >> op >> b;\n    return 0;\n}\n`,
    defaultInput: "12 * 3.5",
    testCases: [
      { id: "cpp-u8-1", label: "Multiply", stdin: "12 * 3.5", expectedStdout: "42.00" },
      { id: "cpp-u8-2", label: "Divide by zero", stdin: "10 / 0", expectedStdout: "Error", isHidden: true },
      { id: "cpp-u8-3", label: "Division", stdin: "7 / 2", expectedStdout: "3.50", isHidden: true }
    ],
    hints: ["Remember `break;` at the end of every `case`."],
    solutionExplanation:
      "`switch` dispatches cleanly on a single operator character, and guarding `b == 0` avoids invalid division.",
    sampleSolution: `#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    double a, b;\n    char op;\n    cin >> a >> op >> b;\n    cout << fixed << setprecision(2);\n    switch (op) {\n        case '+': cout << (a + b) << "\\n"; break;\n        case '-': cout << (a - b) << "\\n"; break;\n        case '*': cout << (a * b) << "\\n"; break;\n        case '/':\n            if (b == 0) cout << "Error\\n";\n            else cout << (a / b) << "\\n";\n            break;\n        default: cout << "Error\\n";\n    }\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-09",
    order: 9,
    serialNumber: 9,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Leap Year Check",
    topic: "Logical operators",
    conceptTested: "Compound && and || boolean expression",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read a year and print `Leap Year` or `Not a Leap Year` using compound logical operators.",
    inputFormat: "One integer year.",
    outputFormat: "Leap Year or Not a Leap Year",
    examples: [{ input: "2000", output: "Leap Year" }],
    constraints: ["1 <= year <= 9999"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int year;\n    cin >> year;\n    return 0;\n}\n`,
    defaultInput: "2000",
    testCases: [
      { id: "cpp-u9-1", label: "2000 leap", stdin: "2000", expectedStdout: "Leap Year" },
      { id: "cpp-u9-2", label: "1900 non-leap", stdin: "1900", expectedStdout: "Not a Leap Year", isHidden: true }
    ],
    hints: ["`(year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)`."],
    solutionExplanation:
      "Combining `&&` and `||` handles normal 4-year rules and century exceptions in one clear condition.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int year;\n    cin >> year;\n    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0))\n        cout << "Leap Year\\n";\n    else\n        cout << "Not a Leap Year\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-10",
    order: 10,
    serialNumber: 10,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements",
    title: "Day Name by Number (switch-case)",
    topic: "switch-case",
    conceptTested: "Mapping integer codes 1–7 with default fallback",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read an integer `1`–`7` and print the weekday name (`Monday` for 1 ... `Sunday` for 7). For any other number, print `Invalid`.",
    inputFormat: "One integer d.",
    outputFormat: "Weekday name or Invalid.",
    examples: [{ input: "3", output: "Wednesday" }],
    constraints: ["-100 <= d <= 100"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int d;\n    cin >> d;\n    return 0;\n}\n`,
    defaultInput: "3",
    testCases: [
      { id: "cpp-u10-1", label: "Day 3", stdin: "3", expectedStdout: "Wednesday" },
      { id: "cpp-u10-2", label: "Out of range", stdin: "9", expectedStdout: "Invalid", isHidden: true }
    ],
    hints: ["Always include a `default:` branch in switch statements."],
    solutionExplanation: "A `switch` maps fixed numeric codes cleanly and catches bad inputs in `default`.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int d;\n    cin >> d;\n    switch (d) {\n        case 1: cout << "Monday\\n"; break;\n        case 2: cout << "Tuesday\\n"; break;\n        case 3: cout << "Wednesday\\n"; break;\n        case 4: cout << "Thursday\\n"; break;\n        case 5: cout << "Friday\\n"; break;\n        case 6: cout << "Saturday\\n"; break;\n        case 7: cout << "Sunday\\n"; break;\n        default: cout << "Invalid\\n";\n    }\n    return 0;\n}\n`
  },

  // =========================================================================
  // UNIT 3: LOOPS (Q11–Q15)
  // =========================================================================
  {
    id: "cpp-uni-11",
    order: 11,
    serialNumber: 11,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Sum of Digits (while Loop)",
    topic: "for, while and do-while",
    conceptTested: "Digit extraction with % 10 and / 10",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read an integer `n` (may be negative or 0) and print the sum of its digits.",
    inputFormat: "One integer n.",
    outputFormat: "Single integer sum of digits.",
    examples: [{ input: "-472", output: "13" }],
    constraints: ["-10^9 <= n <= 10^9"],
    starterCode: `#include <iostream>\n#include <cstdlib>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "-472",
    testCases: [
      { id: "cpp-u11-1", label: "Negative -472", stdin: "-472", expectedStdout: "13" },
      { id: "cpp-u11-2", label: "Zero", stdin: "0", expectedStdout: "0", isHidden: true }
    ],
    hints: ["Take `if (n < 0) n = -n;` before looping."],
    solutionExplanation:
      "`n % 10` peels off the last digit, and `n /= 10` drops it until `n` reaches 0.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    long long n;\n    cin >> n;\n    if (n < 0) n = -n;\n    int sum = 0;\n    while (n > 0) {\n        sum += static_cast<int>(n % 10);\n        n /= 10;\n    }\n    cout << sum << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-12",
    order: 12,
    serialNumber: 12,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Sentinel Sum Using do-while",
    topic: "for, while and do-while",
    conceptTested: "Post-test do-while sentinel loop stopping at 0",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read integers repeatedly using a `do-while` loop until `0` is entered. Print the sum of all non-zero numbers entered.",
    inputFormat: "Integers ending with 0.",
    outputFormat: "Total sum.",
    examples: [{ input: "5 10 -3 0", output: "12" }],
    constraints: ["Terminating 0 is always present."],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x, sum = 0;\n    do {\n        cin >> x;\n        sum += x;\n    } while (x != 0);\n    cout << sum << "\\n";\n    return 0;\n}\n`,
    defaultInput: "5 10 -3 0",
    testCases: [
      { id: "cpp-u12-1", label: "Mixed values", stdin: "5 10 -3 0", expectedStdout: "12" },
      { id: "cpp-u12-2", label: "Immediate zero", stdin: "0", expectedStdout: "0", isHidden: true }
    ],
    hints: ["Adding 0 does not change the sum, so checking `x != 0` in the while condition works cleanly."],
    solutionExplanation:
      "`do-while` always reads at least one input before checking whether the sentinel `0` was entered.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 0, sum = 0;\n    do {\n        if (!(cin >> x)) break;\n        sum += x;\n    } while (x != 0);\n    cout << sum << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-13",
    order: 13,
    serialNumber: 13,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Floyd's Number Triangle",
    topic: "Number patterns",
    conceptTested: "Nested loops with a running counter",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read `n` and print Floyd's triangle with `n` rows using consecutive integers starting from 1.",
    inputFormat: "One integer n.",
    outputFormat: "n rows forming Floyd's triangle.",
    examples: [{ input: "4", output: "1\n2 3\n4 5 6\n7 8 9 10" }],
    constraints: ["1 <= n <= 10"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "4",
    testCases: [
      { id: "cpp-u13-1", label: "4 rows", stdin: "4", expectedStdout: "1\n2 3\n4 5 6\n7 8 9 10" },
      { id: "cpp-u13-2", label: "1 row", stdin: "1", expectedStdout: "1", isHidden: true }
    ],
    hints: ["Print spaces only between numbers on the same row (`if (j > 0) cout << ' ';`)."],
    solutionExplanation:
      "A single counter `num` increases every time a value is printed while the nested loops control the row widths.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, num = 1;\n    cin >> n;\n    for (int i = 1; i <= n; ++i) {\n        for (int j = 0; j < i; ++j) {\n            if (j > 0) cout << ' ';\n            cout << num++;\n        }\n        cout << '\\n';\n    }\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-14",
    order: 14,
    serialNumber: 14,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Prime Numbers in Range [L, R]",
    topic: "Prime numbers",
    conceptTested: "Nested primality test over an interval",
    category: "Basics",
    difficulty: "Medium",
    problemDescription:
      "Read two integers `L` and `R` and print all prime numbers between them (inclusive), separated by spaces. If none exist, print `None`.",
    inputFormat: "Two integers L and R.",
    outputFormat: "Space-separated primes or None.",
    examples: [{ input: "10 25", output: "11 13 17 19 23" }],
    constraints: ["1 <= L <= R <= 1000"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int L, R;\n    cin >> L >> R;\n    return 0;\n}\n`,
    defaultInput: "10 25",
    testCases: [
      { id: "cpp-u14-1", label: "10 to 25", stdin: "10 25", expectedStdout: "11 13 17 19 23" },
      { id: "cpp-u14-2", label: "No primes", stdin: "14 16", expectedStdout: "None", isHidden: true }
    ],
    hints: ["Numbers less than 2 are never prime."],
    solutionExplanation:
      "Testing divisors only up to `d * d <= num` checks primality quickly without calling `sqrt`.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int L, R;\n    cin >> L >> R;\n    bool found = false;\n    for (int num = (L < 2 ? 2 : L); num <= R; ++num) {\n        bool prime = true;\n        for (int d = 2; d * d <= num; ++d) {\n            if (num % d == 0) { prime = false; break; }\n        }\n        if (prime) {\n            if (found) cout << ' ';\n            cout << num;\n            found = true;\n        }\n    }\n    if (!found) cout << "None";\n    cout << '\\n';\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-15",
    order: 15,
    serialNumber: 15,
    unitNumber: 3,
    unit: "Unit 3 – Loops",
    title: "Factorial & Nth Fibonacci",
    topic: "Factorial and Fibonacci",
    conceptTested: "Using unsigned long long to avoid overflow",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read a non-negative integer `n` (0 <= n <= 20). Print `n!` on line 1 and the `n`th Fibonacci number (`F(0)=0, F(1)=1`) on line 2.",
    inputFormat: "One integer n.",
    outputFormat: "Line 1: factorial. Line 2: Fibonacci(n).",
    examples: [{ input: "6", output: "720\n8" }],
    constraints: ["0 <= n <= 20"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "6",
    testCases: [
      { id: "cpp-u15-1", label: "n = 6", stdin: "6", expectedStdout: "720\n8" },
      { id: "cpp-u15-2", label: "n = 0", stdin: "0", expectedStdout: "1\n0", isHidden: true },
      { id: "cpp-u15-3", label: "n = 15", stdin: "15", expectedStdout: "1307674368000\n610", isHidden: true }
    ],
    hints: ["Use `unsigned long long` because `20!` overflows a 32-bit `int`."],
    solutionExplanation:
      "Computing both iteratively keeps memory constant and handles up to `20!` accurately with 64-bit unsigned integers.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    unsigned long long fact = 1;\n    for (int i = 2; i <= n; ++i) fact *= i;\n    unsigned long long a = 0, b = 1;\n    for (int i = 0; i < n; ++i) {\n        unsigned long long next = a + b;\n        a = b;\n        b = next;\n    }\n    cout << fact << "\\n" << a << "\\n";\n    return 0;\n}\n`
  },

  // =========================================================================
  // UNIT 4: ARRAYS AND STRINGS (Q16–Q20)
  // =========================================================================
  {
    id: "cpp-uni-16",
    order: 16,
    serialNumber: 16,
    unitNumber: 4,
    unit: "Unit 4 – Arrays and Strings",
    title: "Reverse a 1D Array In-Place",
    topic: "One-dimensional arrays",
    conceptTested: "Two-pointer swap inside std::vector<int>",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Read `n`, followed by `n` integers. Reverse the array in-place and print it space-separated.",
    inputFormat: "Line 1: n. Line 2: n integers.",
    outputFormat: "Reversed elements separated by spaces.",
    examples: [{ input: "5\n1 2 3 4 5", output: "5 4 3 2 1" }],
    constraints: ["1 <= n <= 10^4"],
    starterCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> arr(n);\n    for (int i = 0; i < n; ++i) cin >> arr[i];\n    return 0;\n}\n`,
    defaultInput: "5\n1 2 3 4 5",
    testCases: [
      { id: "cpp-u16-1", label: "5 elements", stdin: "5\n1 2 3 4 5", expectedStdout: "5 4 3 2 1" },
      { id: "cpp-u16-2", label: "1 element", stdin: "1\n99", expectedStdout: "99", isHidden: true }
    ],
    hints: ["Swap `arr[l]` and `arr[r]` while `l < r`."],
    solutionExplanation:
      "Two pointers starting at the front and back move toward the middle, reversing in-place without extra memory.",
    sampleSolution: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> arr(n);\n    for (int i = 0; i < n; ++i) cin >> arr[i];\n    for (int l = 0, r = n - 1; l < r; ++l, --r) swap(arr[l], arr[r]);\n    for (int i = 0; i < n; ++i) {\n        if (i > 0) cout << ' ';\n        cout << arr[i];\n    }\n    cout << '\\n';\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-17",
    order: 17,
    serialNumber: 17,
    unitNumber: 4,
    unit: "Unit 4 – Arrays and Strings",
    title: "Sum of Square Matrix Diagonals",
    topic: "Two-dimensional arrays",
    conceptTested: "Primary and secondary diagonal indexing without double-counting center",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read `n` and an `n x n` matrix. Print the sum of its primary and secondary diagonals (counting the center element only once when `n` is odd).",
    inputFormat: "Line 1: n. Next n lines: n integers each.",
    outputFormat: "Single integer diagonal sum.",
    examples: [{ input: "3\n1 2 3\n4 5 6\n7 8 9", output: "25" }],
    constraints: ["1 <= n <= 50"],
    starterCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "3\n1 2 3\n4 5 6\n7 8 9",
    testCases: [
      { id: "cpp-u17-1", label: "3x3 matrix", stdin: "3\n1 2 3\n4 5 6\n7 8 9", expectedStdout: "25" },
      { id: "cpp-u17-2", label: "2x2 matrix", stdin: "2\n1 2\n3 4", expectedStdout: "10", isHidden: true }
    ],
    hints: ["Add `mat[i][i]`, and add `mat[i][n - 1 - i]` only when `i != n - 1 - i`."],
    solutionExplanation:
      "For an odd-sized matrix like 3x3, the center element `(1, 1)` sits on both diagonals, so checking `i != n - 1 - i` avoids adding it twice.",
    sampleSolution: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<vector<int>> mat(n, vector<int>(n));\n    for (int i = 0; i < n; ++i)\n        for (int j = 0; j < n; ++j)\n            cin >> mat[i][j];\n    int total = 0;\n    for (int i = 0; i < n; ++i) {\n        total += mat[i][i];\n        if (i != n - 1 - i) total += mat[i][n - 1 - i];\n    }\n    cout << total << '\\n';\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-18",
    order: 18,
    serialNumber: 18,
    unitNumber: 4,
    unit: "Unit 4 – Arrays and Strings",
    title: "Matrix Addition",
    topic: "Matrix operations",
    conceptTested: "Element-wise addition of two R x C matrices",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Read `r` and `c`, followed by matrix A (`r x c`) and matrix B (`r x c`). Print `A + B` row by row.",
    inputFormat: "r c, then A, then B.",
    outputFormat: "r rows of c space-separated integers.",
    examples: [{ input: "2 2\n1 2\n3 4\n5 6\n7 8", output: "6 8\n10 12" }],
    constraints: ["1 <= r, c <= 20"],
    starterCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int r, c;\n    cin >> r >> c;\n    return 0;\n}\n`,
    defaultInput: "2 2\n1 2\n3 4\n5 6\n7 8",
    testCases: [
      { id: "cpp-u18-1", label: "2x2 sum", stdin: "2 2\n1 2\n3 4\n5 6\n7 8", expectedStdout: "6 8\n10 12" },
      { id: "cpp-u18-2", label: "1x3 sum", stdin: "1 3\n1 -1 2\n4 5 -2", expectedStdout: "5 4 0", isHidden: true }
    ],
    hints: ["Read A first, then read each element of B and add directly into `A[i][j]`."],
    solutionExplanation:
      "Adding B straight into A avoids allocating a third matrix while keeping the code short and fast.",
    sampleSolution: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int r, c;\n    cin >> r >> c;\n    vector<vector<int>> A(r, vector<int>(c));\n    for (int i = 0; i < r; ++i)\n        for (int j = 0; j < c; ++j)\n            cin >> A[i][j];\n    for (int i = 0; i < r; ++i) {\n        for (int j = 0; j < c; ++j) {\n            int val;\n            cin >> val;\n            if (j > 0) cout << ' ';\n            cout << (A[i][j] + val);\n        }\n        cout << '\\n';\n    }\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-19",
    order: 19,
    serialNumber: 19,
    unitNumber: 4,
    unit: "Unit 4 – Arrays and Strings",
    title: "Count Vowels & Consonants",
    topic: "String manipulation",
    conceptTested: "std::string traversal with <cctype> helpers",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Read a line of text and print the count of English vowels and consonants as `<vowels> <consonants>`.",
    inputFormat: "One line of text.",
    outputFormat: "vowels consonants",
    examples: [{ input: "Kre8ech C++", output: "2 5" }],
    constraints: ["Ignore digits, spaces, and punctuation."],
    starterCode: `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    return 0;\n}\n`,
    defaultInput: "Kre8ech C++",
    testCases: [
      { id: "cpp-u19-1", label: "Kre8ech C++", stdin: "Kre8ech C++", expectedStdout: "2 5" },
      { id: "cpp-u19-2", label: "Vowels only", stdin: "AEIOU", expectedStdout: "5 0", isHidden: true }
    ],
    hints: ["Check `isalpha(static_cast<unsigned char>(ch))` before counting."],
    solutionExplanation:
      "`<cctype>` functions like `isalpha` and `tolower` safely classify letters while skipping digits and symbols.",
    sampleSolution: `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    int vowels = 0, consonants = 0;\n    for (char ch : s) {\n        if (isalpha(static_cast<unsigned char>(ch))) {\n            char c = static_cast<char>(tolower(static_cast<unsigned char>(ch)));\n            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vowels++;\n            else consonants++;\n        }\n    }\n    cout << vowels << " " << consonants << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-20",
    order: 20,
    serialNumber: 20,
    unitNumber: 4,
    unit: "Unit 4 – Arrays and Strings",
    title: "String Palindrome Check",
    topic: "String manipulation",
    conceptTested: "Ignoring case/non-alphanumeric characters with two pointers",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read a line of text. Ignoring case and spaces, print `Palindrome` or `Not Palindrome`.",
    inputFormat: "One line of text.",
    outputFormat: "Palindrome or Not Palindrome",
    examples: [{ input: "Was it a car or a cat I saw", output: "Palindrome" }],
    constraints: ["1 <= length <= 500"],
    starterCode: `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    return 0;\n}\n`,
    defaultInput: "Was it a car or a cat I saw",
    testCases: [
      { id: "cpp-u20-1", label: "Sentence palindrome", stdin: "Was it a car or a cat I saw", expectedStdout: "Palindrome" },
      { id: "cpp-u20-2", label: "Not palindrome", stdin: "Hello World", expectedStdout: "Not Palindrome", isHidden: true }
    ],
    hints: ["Build a cleaned lowercase string without spaces, then compare from both ends."],
    solutionExplanation:
      "Filtering spaces and lowercasing first lets the two-pointer comparison focus purely on letters.",
    sampleSolution: `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string s, clean;\n    getline(cin, s);\n    for (char ch : s) {\n        if (ch != ' ') clean.push_back(static_cast<char>(tolower(static_cast<unsigned char>(ch))));\n    }\n    bool ok = true;\n    for (size_t l = 0, r = clean.size(); l < r; ++l) {\n        --r;\n        if (clean[l] != clean[r]) { ok = false; break; }\n    }\n    cout << (ok ? "Palindrome" : "Not Palindrome") << "\\n";\n    return 0;\n}\n`
  },

  // =========================================================================
  // UNIT 5: FUNCTIONS AND POINTERS (Q21–Q25)
  // =========================================================================
  {
    id: "cpp-uni-21",
    order: 21,
    serialNumber: 21,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Pointers",
    title: "GCD Helper Function",
    topic: "User-defined functions",
    conceptTested: "Euclidean algorithm inside a reusable function",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Write a user-defined function `int computeGcd(int a, int b)` using the Euclidean algorithm and print the GCD of two positive integers.",
    inputFormat: "Two positive integers a and b.",
    outputFormat: "Single integer GCD.",
    examples: [{ input: "48 18", output: "6" }],
    constraints: ["1 <= a, b <= 10^9"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint computeGcd(int a, int b) {\n    // Write Euclidean loop\n    return 0;\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << computeGcd(a, b) << "\\n";\n    return 0;\n}\n`,
    defaultInput: "48 18",
    testCases: [
      { id: "cpp-u21-1", label: "48 and 18", stdin: "48 18", expectedStdout: "6" },
      { id: "cpp-u21-2", label: "Coprime", stdin: "17 13", expectedStdout: "1", isHidden: true }
    ],
    hints: ["While `b != 0`, set `r = a % b; a = b; b = r;`."],
    solutionExplanation:
      "Euclid's algorithm shrinks the problem by taking remainders until `b` becomes 0, leaving the GCD in `a`.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint computeGcd(int a, int b) {\n    while (b != 0) {\n        int r = a % b;\n        a = b;\n        b = r;\n    }\n    return a;\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << computeGcd(a, b) << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-22",
    order: 22,
    serialNumber: 22,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Pointers",
    title: "Overloaded area() Functions",
    topic: "Function overloading",
    conceptTested: "Same function name with different parameter lists",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Write two overloaded `area` functions: `area(int side)` for a square and `area(int len, int wid)` for a rectangle. Read `side`, `len`, and `wid`, and print both areas separated by a space.",
    inputFormat: "Three integers: side len wid.",
    outputFormat: "squareArea rectArea",
    examples: [{ input: "5 4 7", output: "25 28" }],
    constraints: ["1 <= values <= 10^4"],
    starterCode: `#include <iostream>\nusing namespace std;\n\n// Define two overloaded area() functions\n\nint main() {\n    int s, l, w;\n    cin >> s >> l >> w;\n    return 0;\n}\n`,
    defaultInput: "5 4 7",
    testCases: [
      { id: "cpp-u22-1", label: "5, 4x7", stdin: "5 4 7", expectedStdout: "25 28" },
      { id: "cpp-u22-2", label: "3, 10x2", stdin: "3 10 2", expectedStdout: "9 20", isHidden: true }
    ],
    hints: ["C++ automatically picks the overload matching the number of arguments."],
    solutionExplanation:
      "Function overloading lets you reuse a meaningful name like `area` for different shapes with different parameters.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint area(int side) {\n    return side * side;\n}\n\nint area(int len, int wid) {\n    return len * wid;\n}\n\nint main() {\n    int s, l, w;\n    cin >> s >> l >> w;\n    cout << area(s) << " " << area(l, w) << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-23",
    order: 23,
    serialNumber: 23,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Pointers",
    title: "Swap Using Call by Reference",
    topic: "Call by value and reference",
    conceptTested: "C++ reference parameters (int &x, int &y)",
    category: "Intermediate",
    difficulty: "Easy",
    problemDescription:
      "Write `void swapRef(int &x, int &y)` using reference parameters so swapping inside the function modifies the original variables in `main()`. Print the swapped values.",
    inputFormat: "Two integers a and b.",
    outputFormat: "b a",
    examples: [{ input: "10 20", output: "20 10" }],
    constraints: ["-10^9 <= a, b <= 10^9"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nvoid swapRef(int &x, int &y) {\n    // Swap x and y\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    swapRef(a, b);\n    cout << a << " " << b << "\\n";\n    return 0;\n}\n`,
    defaultInput: "10 20",
    testCases: [
      { id: "cpp-u23-1", label: "10 and 20", stdin: "10 20", expectedStdout: "20 10" },
      { id: "cpp-u23-2", label: "-3 and 9", stdin: "-3 9", expectedStdout: "9 -3", isHidden: true }
    ],
    hints: ["With `&`, `x` and `y` become aliases of `a` and `b` directly."],
    solutionExplanation:
      "Unlike call by value (which copies values), call by reference lets the function update the caller's variables directly.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nvoid swapRef(int &x, int &y) {\n    int temp = x;\n    x = y;\n    y = temp;\n}\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    swapRef(a, b);\n    cout << a << " " << b << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-24",
    order: 24,
    serialNumber: 24,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Pointers",
    title: "Sum Array Using Pointer Arithmetic",
    topic: "Pointers",
    conceptTested: "Iterating via int* pointer dereference *p",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read `n` and `n` integers into a vector/array. Use an `int*` pointer to walk through all elements and print their sum.",
    inputFormat: "Line 1: n. Line 2: n integers.",
    outputFormat: "Single integer sum.",
    examples: [{ input: "4\n10 20 30 40", output: "100" }],
    constraints: ["1 <= n <= 10^4"],
    starterCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    return 0;\n}\n`,
    defaultInput: "4\n10 20 30 40",
    testCases: [
      { id: "cpp-u24-1", label: "4 elements", stdin: "4\n10 20 30 40", expectedStdout: "100" },
      { id: "cpp-u24-2", label: "Negatives", stdin: "3\n-5 15 -10", expectedStdout: "0", isHidden: true }
    ],
    hints: ["Set `int* ptr = a.data();` and add `*(ptr + i)` for each index."],
    solutionExplanation:
      "Adding `i` to an `int*` pointer advances it by `i` integer slots automatically, and `*` reads the stored value.",
    sampleSolution: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    int* ptr = a.data();\n    long long sum = 0;\n    for (int i = 0; i < n; ++i) sum += *(ptr + i);\n    cout << sum << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-25",
    order: 25,
    serialNumber: 25,
    unitNumber: 5,
    unit: "Unit 5 – Functions and Pointers",
    title: "Fast Power Using Recursion",
    topic: "Recursion",
    conceptTested: "Recursive exponentiation a^b in O(log b)",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a recursive function `long long power(long long base, int exp)` to compute `base^exp` (`exp >= 0`) and print the result.",
    inputFormat: "Two integers base and exp.",
    outputFormat: "base^exp",
    examples: [{ input: "2 10", output: "1024" }],
    constraints: ["0 <= exp <= 30"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nlong long power(long long base, int exp) {\n    // Write base case and recursive call\n    return 1;\n}\n\nint main() {\n    long long base;\n    int exp;\n    cin >> base >> exp;\n    cout << power(base, exp) << "\\n";\n    return 0;\n}\n`,
    defaultInput: "2 10",
    testCases: [
      { id: "cpp-u25-1", label: "2^10", stdin: "2 10", expectedStdout: "1024" },
      { id: "cpp-u25-2", label: "5^0", stdin: "5 0", expectedStdout: "1", isHidden: true }
    ],
    hints: ["Compute `half = power(base, exp / 2)`; return `half * half` (times `base` if odd)."],
    solutionExplanation:
      "Halving the exponent on each step drastically reduces the number of multiplications compared to a plain loop.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nlong long power(long long base, int exp) {\n    if (exp == 0) return 1;\n    long long half = power(base, exp / 2);\n    return (exp % 2 == 0) ? half * half : half * half * base;\n}\n\nint main() {\n    long long base;\n    int exp;\n    cin >> base >> exp;\n    cout << power(base, exp) << "\\n";\n    return 0;\n}\n`
  },

  // =========================================================================
  // UNIT 6: OBJECT-ORIENTED PROGRAMMING (Q26–Q30)
  // =========================================================================
  {
    id: "cpp-uni-26",
    order: 26,
    serialNumber: 26,
    unitNumber: 6,
    unit: "Unit 6 – Object-Oriented Programming",
    title: "Rectangle Class with Methods",
    topic: "Classes and objects",
    conceptTested: "Class declaration, member variables, and member functions",
    category: "Advanced",
    difficulty: "Easy",
    problemDescription:
      "Define a `Rectangle` class with `width`, `height`, `area()`, and `perimeter()`. Read `w` and `h` and print `area perimeter`.",
    inputFormat: "Two integers w and h.",
    outputFormat: "area perimeter",
    examples: [{ input: "6 4", output: "24 20" }],
    constraints: ["1 <= w, h <= 10^4"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nclass Rectangle {\npublic:\n    int w, h;\n    int area() const { return w * h; }\n    int perimeter() const { return 2 * (w + h); }\n};\n\nint main() {\n    Rectangle r;\n    cin >> r.w >> r.h;\n    return 0;\n}\n`,
    defaultInput: "6 4",
    testCases: [
      { id: "cpp-u26-1", label: "6x4", stdin: "6 4", expectedStdout: "24 20" },
      { id: "cpp-u26-2", label: "5x5", stdin: "5 5", expectedStdout: "25 20", isHidden: true }
    ],
    hints: ["Call `r.area()` and `r.perimeter()`."],
    solutionExplanation:
      "A class keeps related data and helper functions together inside one clean type.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nclass Rectangle {\npublic:\n    int w, h;\n    int area() const { return w * h; }\n    int perimeter() const { return 2 * (w + h); }\n};\n\nint main() {\n    Rectangle r;\n    cin >> r.w >> r.h;\n    cout << r.area() << " " << r.perimeter() << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-27",
    order: 27,
    serialNumber: 27,
    unitNumber: 6,
    unit: "Unit 6 – Object-Oriented Programming",
    title: "Constructor & Destructor Lifecycle",
    topic: "Constructors and destructors",
    conceptTested: "Automatic constructor call on creation and destructor call on scope exit",
    category: "Advanced",
    difficulty: "Easy",
    problemDescription:
      "Create a class `Session` whose constructor prints `Started: <name>` and whose destructor prints `Ended: <name>`. Read a single-word name, create a `Session` object inside `main()`, and print `Working...` in between.",
    inputFormat: "One word name.",
    outputFormat: "3 lines showing Started, Working, and Ended.",
    examples: [{ input: "Lab1", output: "Started: Lab1\nWorking...\nEnded: Lab1" }],
    constraints: ["Single-word name."],
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Session {\n    string name;\npublic:\n    // Add constructor and destructor\n};\n\nint main() {\n    string name;\n    cin >> name;\n    Session s(name);\n    cout << "Working...\\n";\n    return 0;\n}\n`,
    defaultInput: "Lab1",
    testCases: [
      { id: "cpp-u27-1", label: "Lab1 lifecycle", stdin: "Lab1", expectedStdout: "Started: Lab1\nWorking...\nEnded: Lab1" },
      { id: "cpp-u27-2", label: "Build lifecycle", stdin: "Build", expectedStdout: "Started: Build\nWorking...\nEnded: Build", isHidden: true }
    ],
    hints: ["The destructor has the exact class name prefixed with `~`: `~Session()`."],
    solutionExplanation:
      "C++ calls the constructor when an object is created and automatically calls its destructor when the object goes out of scope (RAII).",
    sampleSolution: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Session {\n    string name;\npublic:\n    explicit Session(string n) : name(std::move(n)) {\n        cout << "Started: " << name << "\\n";\n    }\n    ~Session() {\n        cout << "Ended: " << name << "\\n";\n    }\n};\n\nint main() {\n    string name;\n    cin >> name;\n    Session s(name);\n    cout << "Working...\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-28",
    order: 28,
    serialNumber: 28,
    unitNumber: 6,
    unit: "Unit 6 – Object-Oriented Programming",
    title: "Encapsulated BankAccount",
    topic: "Encapsulation",
    conceptTested: "Private data member protected by public deposit/withdraw methods",
    category: "Advanced",
    difficulty: "Medium",
    problemDescription:
      "Build a `BankAccount` class with a `private` balance. Add `deposit(int amt)` (ignore negative), `withdraw(int amt)` (ignore if > balance or negative), and `getBalance()`. Read initial balance, deposit, withdraw and print final balance.",
    inputFormat: "Three integers: initial deposit withdraw.",
    outputFormat: "Final balance.",
    examples: [{ input: "1000 500 300", output: "1200" }],
    constraints: ["Balance cannot go below 0."],
    starterCode: `#include <iostream>\nusing namespace std;\n\nclass BankAccount {\nprivate:\n    int balance;\npublic:\n    explicit BankAccount(int b) : balance(b >= 0 ? b : 0) {}\n};\n\nint main() {\n    int init, dep, wd;\n    cin >> init >> dep >> wd;\n    return 0;\n}\n`,
    defaultInput: "1000 500 300",
    testCases: [
      { id: "cpp-u28-1", label: "Normal flow", stdin: "1000 500 300", expectedStdout: "1200" },
      { id: "cpp-u28-2", label: "Overdraft blocked", stdin: "200 100 500", expectedStdout: "300", isHidden: true }
    ],
    hints: ["Keep `balance` private so external code can only change it through validated methods."],
    solutionExplanation:
      "Encapsulation protects invariants like 'balance must never be negative' in one place inside the class.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nclass BankAccount {\nprivate:\n    int balance;\npublic:\n    explicit BankAccount(int b) : balance(b >= 0 ? b : 0) {}\n    void deposit(int amt) { if (amt > 0) balance += amt; }\n    void withdraw(int amt) { if (amt > 0 && amt <= balance) balance -= amt; }\n    int getBalance() const { return balance; }\n};\n\nint main() {\n    int init, dep, wd;\n    cin >> init >> dep >> wd;\n    BankAccount acc(init);\n    acc.deposit(dep);\n    acc.withdraw(wd);\n    cout << acc.getBalance() << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-29",
    order: 29,
    serialNumber: 29,
    unitNumber: 6,
    unit: "Unit 6 – Object-Oriented Programming",
    title: "Person & Student Inheritance",
    topic: "Inheritance",
    conceptTested: "Public inheritance with base constructor initializer list",
    category: "Advanced",
    difficulty: "Medium",
    problemDescription:
      "Create base class `Person(name)` and derived class `Student : public Person` adding `rollNo`. Read name and rollNo, then print `<name> (#<rollNo>)`.",
    inputFormat: "Line 1: name. Line 2: rollNo.",
    outputFormat: "<name> (#<rollNo>)",
    examples: [{ input: "Aarav\n104", output: "Aarav (#104)" }],
    constraints: ["rollNo >= 1"],
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Person {\nprotected:\n    string name;\npublic:\n    explicit Person(string n) : name(std::move(n)) {}\n};\n\nint main() {\n    string name;\n    int roll;\n    getline(cin, name);\n    cin >> roll;\n    return 0;\n}\n`,
    defaultInput: "Aarav\n104",
    testCases: [
      { id: "cpp-u29-1", label: "Aarav 104", stdin: "Aarav\n104", expectedStdout: "Aarav (#104)" },
      { id: "cpp-u29-2", label: "Diya Nair 7", stdin: "Diya Nair\n7", expectedStdout: "Diya Nair (#7)", isHidden: true }
    ],
    hints: ["Call `: Person(std::move(n)), rollNo(r)` in `Student`'s constructor initializer list."],
    solutionExplanation:
      "`protected` lets derived classes like `Student` access `name` directly while keeping it hidden from outside code.",
    sampleSolution: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Person {\nprotected:\n    string name;\npublic:\n    explicit Person(string n) : name(std::move(n)) {}\n};\n\nclass Student : public Person {\n    int rollNo;\npublic:\n    Student(string n, int r) : Person(std::move(n)), rollNo(r) {}\n    void print() const {\n        cout << name << " (#" << rollNo << ")\\n";\n    }\n};\n\nint main() {\n    string name;\n    int roll;\n    getline(cin, name);\n    cin >> roll;\n    Student s(name, roll);\n    s.print();\n    return 0;\n}\n`
  },
  {
    id: "cpp-uni-30",
    order: 30,
    serialNumber: 30,
    unitNumber: 6,
    unit: "Unit 6 – Object-Oriented Programming",
    title: "Runtime Polymorphism with Shapes",
    topic: "Polymorphism",
    conceptTested: "virtual method dispatch via base-class pointer",
    category: "Advanced",
    difficulty: "Medium",
    problemDescription:
      "Create an abstract base class `Shape` with `virtual double area() const = 0;` and two subclasses `Circle(r)` (`pi = 3.14159`) and `Square(s)`. Read type (`C` or `S`) and size, then print the area via a `Shape*` pointer rounded to 2 decimal places.",
    inputFormat: "Character (`C` or `S`) and double value.",
    outputFormat: "Area rounded to 2 decimal places.",
    examples: [{ input: "C 3", output: "28.27" }],
    constraints: ["size > 0"],
    starterCode: `#include <iostream>\n#include <iomanip>\n#include <memory>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual ~Shape() = default;\n    virtual double area() const = 0;\n};\n\nint main() {\n    char type;\n    double val;\n    cin >> type >> val;\n    return 0;\n}\n`,
    defaultInput: "C 3",
    testCases: [
      { id: "cpp-u30-1", label: "Circle r=3", stdin: "C 3", expectedStdout: "28.27" },
      { id: "cpp-u30-2", label: "Square s=5", stdin: "S 5", expectedStdout: "25.00", isHidden: true }
    ],
    hints: ["Store the subclass inside `unique_ptr<Shape>` and call `shape->area()`."],
    solutionExplanation:
      "`virtual` functions let a single `Shape*` pointer call either `Circle::area()` or `Square::area()` dynamically at runtime.",
    sampleSolution: `#include <iostream>\n#include <iomanip>\n#include <memory>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual ~Shape() = default;\n    virtual double area() const = 0;\n};\n\nclass Circle : public Shape {\n    double r;\npublic:\n    explicit Circle(double radius) : r(radius) {}\n    double area() const override { return 3.14159 * r * r; }\n};\n\nclass Square : public Shape {\n    double s;\npublic:\n    explicit Square(double side) : s(side) {}\n    double area() const override { return s * s; }\n};\n\nint main() {\n    char type;\n    double val;\n    cin >> type >> val;\n    unique_ptr<Shape> shape;\n    if (type == 'C' || type == 'c') shape = make_unique<Circle>(val);\n    else shape = make_unique<Square>(val);\n    cout << fixed << setprecision(2) << shape->area() << "\\n";\n    return 0;\n}\n`
  }
];

import { CExercise } from "@/types/codelab";

export const cppExercises: CExercise[] = [
  // ================= EASY (1–5) =================
  {
    id: "cpp-sb-01",
    order: 1,
    serialNumber: 1,
    title: "Debug: Fix Missing Semicolon & Header",
    topic: "Debugging",
    conceptTested: "Recognizing missing <iostream>, semicolon, and stream direction",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "The starter code has common C++ beginner bugs (`>>` used with `cout`, missing semicolon). Fix it to print `Sum is: <a+b>`.",
    inputFormat: "Two integers a and b.",
    outputFormat: "Sum is: <sum>",
    examples: [{ input: "8 12", output: "Sum is: 20" }],
    constraints: ["-10^6 <= a, b <= 10^6"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b\n    cin << a << b;\n    cout >> "Sum is: " >> (a + b) >> endl;\n    return 0;\n}\n`,
    defaultInput: "8 12",
    testCases: [
      { id: "cpp-sb-01-1", label: "8 + 12", stdin: "8 12", expectedStdout: "Sum is: 20" },
      { id: "cpp-sb-01-2", label: "-5 + 10", stdin: "-5 10", expectedStdout: "Sum is: 5", isHidden: true }
    ],
    hints: ["Use `>>` for `cin` (input) and `<<` for `cout` (output)."],
    solutionExplanation:
      "Think of arrows pointing where data flows: `cin >> a` moves data into `a`, while `cout << a` sends data out to the screen.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    cout << "Sum is: " << (a + b) << endl;\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-02",
    order: 2,
    serialNumber: 2,
    title: "Count Even & Odd Elements",
    topic: "Arrays",
    conceptTested: "Single-pass classification inside a loop",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read `n` and `n` integers. Print `<evenCount> <oddCount>` separated by a space.",
    inputFormat: "Line 1: n. Line 2: n integers.",
    outputFormat: "evenCount oddCount",
    examples: [{ input: "6\n1 2 3 4 5 6", output: "3 3" }],
    constraints: ["1 <= n <= 10^4"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "6\n1 2 3 4 5 6",
    testCases: [
      { id: "cpp-sb-02-1", label: "Balanced 1..6", stdin: "6\n1 2 3 4 5 6", expectedStdout: "3 3" },
      { id: "cpp-sb-02-2", label: "Zero counts as even", stdin: "3\n0 -2 -3", expectedStdout: "2 1", isHidden: true }
    ],
    hints: ["In C++, `(-3) % 2` is `-1`, which is still `!= 0` (odd)."],
    solutionExplanation:
      "Checking `x % 2 == 0` works reliably for positive numbers, negative numbers, and zero alike.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n, x, evens = 0, odds = 0;\n    cin >> n;\n    for (int i = 0; i < n; ++i) {\n        cin >> x;\n        if (x % 2 == 0) evens++;\n        else odds++;\n    }\n    cout << evens << " " << odds << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-03",
    order: 3,
    serialNumber: 3,
    title: "Integer Division Edge Case Fix",
    topic: "Output Prediction",
    conceptTested: "Preventing integer division truncation before assigning to double",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read integers `a` and `b` (`b != 0`) and print `a / b` as an exact percentage `(a / b) * 100` rounded to 2 decimal places.",
    inputFormat: "Two integers a and b.",
    outputFormat: "Percentage rounded to 2 decimal places with `%` sign.",
    examples: [{ input: "3 4", output: "75.00%" }],
    constraints: ["b != 0"],
    starterCode: `#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    double pct = (a / b) * 100; // Fix this bug!\n    cout << fixed << setprecision(2) << pct << "%\\n";\n    return 0;\n}\n`,
    defaultInput: "3 4",
    testCases: [
      { id: "cpp-sb-03-1", label: "3 / 4", stdin: "3 4", expectedStdout: "75.00%" },
      { id: "cpp-sb-03-2", label: "2 / 3", stdin: "2 3", expectedStdout: "66.67%", isHidden: true }
    ],
    hints: ["Cast `a` to `double` before dividing by `b`."],
    solutionExplanation:
      "`3 / 4` evaluates to `0` in integer math before getting multiplied by 100. Casting fixes it to `75.00%`.",
    sampleSolution: `#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cin >> a >> b;\n    double pct = (static_cast<double>(a) / b) * 100.0;\n    cout << fixed << setprecision(2) << pct << "%\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-04",
    order: 4,
    serialNumber: 4,
    title: "FizzBuzz in C++17",
    topic: "Logic Building",
    conceptTested: "Branch ordering with modulo divisibility",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read `n` and print numbers `1..n` space-separated, replacing multiples of 3 with `Fizz`, multiples of 5 with `Buzz`, and multiples of both with `FizzBuzz`.",
    inputFormat: "One integer n.",
    outputFormat: "Space-separated sequence.",
    examples: [{ input: "15", output: "1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz" }],
    constraints: ["1 <= n <= 100"],
    starterCode: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "15",
    testCases: [
      {
        id: "cpp-sb-04-1",
        label: "1 to 15",
        stdin: "15",
        expectedStdout: "1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz"
      },
      { id: "cpp-sb-04-2", label: "1 to 5", stdin: "5", expectedStdout: "1 2 Fizz 4 Buzz", isHidden: true }
    ],
    hints: ["Check `i % 15 == 0` first."],
    solutionExplanation: "Checking both 3 and 5 together first prevents 15 from matching `Fizz` too early.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    for (int i = 1; i <= n; ++i) {\n        if (i > 1) cout << ' ';\n        if (i % 15 == 0) cout << "FizzBuzz";\n        else if (i % 3 == 0) cout << "Fizz";\n        else if (i % 5 == 0) cout << "Buzz";\n        else cout << i;\n    }\n    cout << '\\n';\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-05",
    order: 5,
    serialNumber: 5,
    title: "Remove Duplicates from Sorted Array",
    topic: "Arrays",
    conceptTested: "Two-pointer unique compaction in O(n)",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read `n` and a **sorted** list of `n` integers. Print the unique elements separated by spaces.",
    inputFormat: "Line 1: n. Line 2: n sorted integers.",
    outputFormat: "Unique sorted integers.",
    examples: [{ input: "7\n1 1 2 2 2 3 4", output: "1 2 3 4" }],
    constraints: ["1 <= n <= 10^4"],
    starterCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    return 0;\n}\n`,
    defaultInput: "7\n1 1 2 2 2 3 4",
    testCases: [
      { id: "cpp-sb-05-1", label: "Sorted repeats", stdin: "7\n1 1 2 2 2 3 4", expectedStdout: "1 2 3 4" },
      { id: "cpp-sb-05-2", label: "All same", stdin: "4\n5 5 5 5", expectedStdout: "5", isHidden: true }
    ],
    hints: ["Since the array is sorted, print `a[i]` only when `i == 0 || a[i] != a[i - 1]`."],
    solutionExplanation:
      "Duplicates sit right next to each other in a sorted array, so a single neighbor check removes them all.",
    sampleSolution: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    bool first = true;\n    for (int i = 0; i < n; ++i) {\n        if (i == 0 || a[i] != a[i - 1]) {\n            if (!first) cout << ' ';\n            cout << a[i];\n            first = false;\n        }\n    }\n    cout << '\\n';\n    return 0;\n}\n`
  },

  // ================= MEDIUM (6–10) =================
  {
    id: "cpp-sb-06",
    order: 6,
    serialNumber: 6,
    title: "Second Largest Distinct Value",
    topic: "Edge Cases",
    conceptTested: "Single-pass tracking of max1 and max2",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read `n` and `n` integers. Print the second largest **distinct** integer, or `None` if fewer than 2 distinct values exist.",
    inputFormat: "Line 1: n. Line 2: n integers.",
    outputFormat: "Second largest distinct integer or None.",
    examples: [{ input: "5\n10 40 40 25 30", output: "30" }],
    constraints: ["1 <= n <= 10^4"],
    starterCode: `#include <iostream>\n#include <limits>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "5\n10 40 40 25 30",
    testCases: [
      { id: "cpp-sb-06-1", label: "Duplicate max", stdin: "5\n10 40 40 25 30", expectedStdout: "30" },
      { id: "cpp-sb-06-2", label: "All equal", stdin: "4\n7 7 7 7", expectedStdout: "None", isHidden: true },
      { id: "cpp-sb-06-3", label: "All negative", stdin: "3\n-5 -2 -9", expectedStdout: "-5", isHidden: true }
    ],
    hints: ["Track `hasFirst` / `hasSecond` flags so negative numbers work accurately."],
    solutionExplanation:
      "Whenever a new value beats `max1`, push old `max1` down into `max2`. Otherwise update `max2` only if the value is strictly smaller than `max1`.",
    sampleSolution: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    long long max1 = 0, max2 = 0;\n    bool has1 = false, has2 = false;\n    for (int i = 0; i < n; ++i) {\n        long long x;\n        cin >> x;\n        if (!has1 || x > max1) {\n            if (has1) { max2 = max1; has2 = true; }\n            max1 = x; has1 = true;\n        } else if (x < max1 && (!has2 || x > max2)) {\n            max2 = x; has2 = true;\n        }\n    }\n    if (has2) cout << max2 << "\\n";\n    else cout << "None\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-07",
    order: 7,
    serialNumber: 7,
    title: "Debug: Fix Dangling Pointer / Out-of-Bounds",
    topic: "Debugging",
    conceptTested: "Fixing <= loop bound off-by-one error",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "The starter code loops `i <= n`, causing an out-of-bounds access on the vector. Fix the bug so it prints the maximum value accurately.",
    inputFormat: "Line 1: n. Line 2: n integers.",
    outputFormat: "Maximum integer.",
    examples: [{ input: "4\n3 9 2 7", output: "9" }],
    constraints: ["1 <= n <= 10^4"],
    starterCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    int mx = 0;\n    for (int i = 1; i <= n; ++i) { // Buggy bound & init!\n        if (a[i] > mx) mx = a[i];\n    }\n    cout << mx << "\\n";\n    return 0;\n}\n`,
    defaultInput: "4\n3 9 2 7",
    testCases: [
      { id: "cpp-sb-07-1", label: "Positive array", stdin: "4\n3 9 2 7", expectedStdout: "9" },
      { id: "cpp-sb-07-2", label: "All negative", stdin: "3\n-10 -3 -7", expectedStdout: "-3", isHidden: true }
    ],
    hints: ["Initialize `mx = a[0]` and change `i <= n` to `i < n`."],
    solutionExplanation:
      "Valid indices for size `n` are `0` through `n - 1`. Initializing `mx = a[0]` also ensures all-negative arrays work properly.",
    sampleSolution: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    int mx = a[0];\n    for (int i = 1; i < n; ++i) {\n        if (a[i] > mx) mx = a[i];\n    }\n    cout << mx << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-08",
    order: 8,
    serialNumber: 8,
    title: "Binary Search on Sorted Vector",
    topic: "Logic Building",
    conceptTested: "O(log n) binary search returning 0-based index",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read `n`, a sorted array of `n` integers, and a target `t`. Print the 0-based index of `t` using binary search, or `-1` if not found.",
    inputFormat: "Line 1: n. Line 2: n sorted integers. Line 3: target t.",
    outputFormat: "Index or -1.",
    examples: [{ input: "5\n2 5 8 12 16\n12", output: "3" }],
    constraints: ["1 <= n <= 10^5"],
    starterCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    cin >> target;\n    return 0;\n}\n`,
    defaultInput: "5\n2 5 8 12 16\n12",
    testCases: [
      { id: "cpp-sb-08-1", label: "Found index 3", stdin: "5\n2 5 8 12 16\n12", expectedStdout: "3" },
      { id: "cpp-sb-08-2", label: "Not found", stdin: "5\n2 5 8 12 16\n9", expectedStdout: "-1", isHidden: true }
    ],
    hints: ["Use `int mid = l + (r - l) / 2;` to prevent integer overflow."],
    solutionExplanation:
      "Each comparison cuts the remaining search range in half, finding targets in logarithmic time.",
    sampleSolution: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    cin >> target;\n    int l = 0, r = n - 1, ans = -1;\n    while (l <= r) {\n        int mid = l + (r - l) / 2;\n        if (a[mid] == target) { ans = mid; break; }\n        else if (a[mid] < target) l = mid + 1;\n        else r = mid - 1;\n    }\n    cout << ans << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-09",
    order: 9,
    serialNumber: 9,
    title: "Anagram Check with Frequency Array",
    topic: "Strings",
    conceptTested: "Counting 26 lowercase letters in O(n)",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read two lines of text. Ignoring case and spaces, print `Anagram` if they have identical letter frequencies, else `Not Anagram`.",
    inputFormat: "Two lines of text.",
    outputFormat: "Anagram or Not Anagram",
    examples: [{ input: "Listen\nSilent", output: "Anagram" }],
    constraints: ["English letters and spaces."],
    starterCode: `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\n\nint main() {\n    string a, b;\n    getline(cin, a);\n    getline(cin, b);\n    return 0;\n}\n`,
    defaultInput: "Listen\nSilent",
    testCases: [
      { id: "cpp-sb-09-1", label: "Listen / Silent", stdin: "Listen\nSilent", expectedStdout: "Anagram" },
      { id: "cpp-sb-09-2", label: "Different strings", stdin: "hello\nworld", expectedStdout: "Not Anagram", isHidden: true }
    ],
    hints: ["Increment `freq[ch - 'a']` for string A and decrement for string B."],
    solutionExplanation:
      "If every entry in the 26-slot frequency array returns to 0, both strings contain the exact same letters.",
    sampleSolution: `#include <iostream>\n#include <string>\n#include <cctype>\n#include <array>\nusing namespace std;\n\nint main() {\n    string a, b;\n    getline(cin, a);\n    getline(cin, b);\n    array<int, 26> freq{};\n    for (char ch : a) if (isalpha(static_cast<unsigned char>(ch))) freq[tolower(static_cast<unsigned char>(ch)) - 'a']++;\n    for (char ch : b) if (isalpha(static_cast<unsigned char>(ch))) freq[tolower(static_cast<unsigned char>(ch)) - 'a']--;\n    bool ok = true;\n    for (int x : freq) if (x != 0) { ok = false; break; }\n    cout << (ok ? "Anagram" : "Not Anagram") << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-10",
    order: 10,
    serialNumber: 10,
    title: "Two Sum Using unordered_map",
    topic: "Logic Building",
    conceptTested: "Hash map lookup in C++ STL",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read `n`, `n` integers, and a `target`. Print 0-based indices `i j` (i < j) of the first pair that adds up to `target`, or `-1`.",
    inputFormat: "Line 1: n. Line 2: n integers. Line 3: target.",
    outputFormat: "i j or -1",
    examples: [{ input: "4\n2 7 11 15\n9", output: "0 1" }],
    constraints: ["2 <= n <= 10^4"],
    starterCode: `#include <iostream>\n#include <unordered_map>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    cin >> target;\n    return 0;\n}\n`,
    defaultInput: "4\n2 7 11 15\n9",
    testCases: [
      { id: "cpp-sb-10-1", label: "0 1 pair", stdin: "4\n2 7 11 15\n9", expectedStdout: "0 1" },
      { id: "cpp-sb-10-2", label: "No pair", stdin: "3\n1 2 3\n10", expectedStdout: "-1", isHidden: true }
    ],
    hints: ["Check `seen.find(target - a[i]) != seen.end()` before inserting `a[i]`."],
    solutionExplanation:
      "`unordered_map` finds each element's complement in O(1) average time instead of checking all pairs.",
    sampleSolution: `#include <iostream>\n#include <unordered_map>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n, target;\n    cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    cin >> target;\n    unordered_map<int, int> seen;\n    for (int i = 0; i < n; ++i) {\n        int need = target - a[i];\n        auto it = seen.find(need);\n        if (it != seen.end()) {\n            cout << it->second << " " << i << "\\n";\n            return 0;\n        }\n        seen[a[i]] = i;\n    }\n    cout << "-1\\n";\n    return 0;\n}\n`
  },

  // ================= HARD (11–15) =================
  {
    id: "cpp-sb-11",
    order: 11,
    serialNumber: 11,
    title: "Valid Parentheses Using std::stack",
    topic: "Logic Building",
    conceptTested: "LIFO stack matching for nested brackets",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read a string of brackets `()[]{}` and print `Balanced` or `Unbalanced`.",
    inputFormat: "One line containing bracket characters.",
    outputFormat: "Balanced or Unbalanced",
    examples: [{ input: "({[]})", output: "Balanced" }],
    constraints: ["1 <= len <= 10^4"],
    starterCode: `#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    return 0;\n}\n`,
    defaultInput: "({[]})",
    testCases: [
      { id: "cpp-sb-11-1", label: "Balanced", stdin: "({[]})", expectedStdout: "Balanced" },
      { id: "cpp-sb-11-2", label: "Mismatched", stdin: "([)]", expectedStdout: "Unbalanced", isHidden: true }
    ],
    hints: ["Check `!st.empty()` before calling `st.top()`."],
    solutionExplanation:
      "`std::stack` tracks the most recent opening bracket so every closing bracket is matched in strict reverse order.",
    sampleSolution: `#include <iostream>\n#include <stack>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    cin >> s;\n    stack<char> st;\n    bool ok = true;\n    for (char ch : s) {\n        if (ch == '(' || ch == '[' || ch == '{') st.push(ch);\n        else {\n            if (st.empty()) { ok = false; break; }\n            char top = st.top(); st.pop();\n            if ((ch == ')' && top != '(') || (ch == ']' && top != '[') || (ch == '}' && top != '{')) {\n                ok = false; break;\n            }\n        }\n    }\n    cout << (ok && st.empty() ? "Balanced" : "Unbalanced") << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-12",
    order: 12,
    serialNumber: 12,
    title: "Kadane's Maximum Subarray Sum",
    topic: "Logic Building",
    conceptTested: "Dynamic programming max subarray in O(n)",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read `n` and `n` integers (may include all negative values). Print the maximum possible sum of any non-empty contiguous subarray.",
    inputFormat: "Line 1: n. Line 2: n integers.",
    outputFormat: "Maximum subarray sum.",
    examples: [{ input: "9\n-2 1 -3 4 -1 2 1 -5 4", output: "6" }],
    constraints: ["1 <= n <= 10^5"],
    starterCode: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "9\n-2 1 -3 4 -1 2 1 -5 4",
    testCases: [
      { id: "cpp-sb-12-1", label: "Classic Kadane", stdin: "9\n-2 1 -3 4 -1 2 1 -5 4", expectedStdout: "6" },
      { id: "cpp-sb-12-2", label: "All negative", stdin: "3\n-8 -3 -5", expectedStdout: "-3", isHidden: true }
    ],
    hints: ["Initialize both `curr` and `best` to the first element, not `0`."],
    solutionExplanation:
      "At each element you decide whether to extend the previous subarray or start fresh at the current value.",
    sampleSolution: `#include <iostream>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    long long x;\n    cin >> x;\n    long long curr = x, best = x;\n    for (int i = 1; i < n; ++i) {\n        cin >> x;\n        curr = max(x, curr + x);\n        best = max(best, curr);\n    }\n    cout << best << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-13",
    order: 13,
    serialNumber: 13,
    title: "Matrix Transpose In-Place Print",
    topic: "Arrays",
    conceptTested: "Row/column index inversion",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read `r` and `c`, then an `r x c` matrix. Print its transpose (`c x r`).",
    inputFormat: "r c followed by r lines of c integers.",
    outputFormat: "c lines of r space-separated integers.",
    examples: [{ input: "2 3\n1 2 3\n4 5 6", output: "1 4\n2 5\n3 6" }],
    constraints: ["1 <= r, c <= 50"],
    starterCode: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int r, c;\n    cin >> r >> c;\n    return 0;\n}\n`,
    defaultInput: "2 3\n1 2 3\n4 5 6",
    testCases: [
      { id: "cpp-sb-13-1", label: "2x3 transpose", stdin: "2 3\n1 2 3\n4 5 6", expectedStdout: "1 4\n2 5\n3 6" },
      { id: "cpp-sb-13-2", label: "1x2 transpose", stdin: "1 2\n10 20", expectedStdout: "10\n20", isHidden: true }
    ],
    hints: ["Swap loop order: outer loop `j < c`, inner loop `i < r`."],
    solutionExplanation:
      "Reading rows into a 2D vector and printing column-by-column gives the transpose directly.",
    sampleSolution: `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int r, c;\n    cin >> r >> c;\n    vector<vector<int>> mat(r, vector<int>(c));\n    for (int i = 0; i < r; ++i)\n        for (int j = 0; j < c; ++j)\n            cin >> mat[i][j];\n    for (int j = 0; j < c; ++j) {\n        for (int i = 0; i < r; ++i) {\n            if (i > 0) cout << ' ';\n            cout << mat[i][j];\n        }\n        cout << '\\n';\n    }\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-14",
    order: 14,
    serialNumber: 14,
    title: "Merge Overlapping Intervals",
    topic: "Logic Building",
    conceptTested: "Sorting pair<int,int> and greedy merging",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read `n` followed by `n` intervals `start end`. Merge overlapping or touching intervals and print them sorted one per line.",
    inputFormat: "n, then n lines of start end.",
    outputFormat: "Merged intervals sorted by start.",
    examples: [{ input: "4\n1 3\n2 6\n8 10\n15 18", output: "1 6\n8 10\n15 18" }],
    constraints: ["1 <= n <= 1000"],
    starterCode: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "4\n1 3\n2 6\n8 10\n15 18",
    testCases: [
      { id: "cpp-sb-14-1", label: "Standard merge", stdin: "4\n1 3\n2 6\n8 10\n15 18", expectedStdout: "1 6\n8 10\n15 18" },
      { id: "cpp-sb-14-2", label: "Touching", stdin: "2\n1 4\n4 7", expectedStdout: "1 7", isHidden: true }
    ],
    hints: ["`sort(v.begin(), v.end())` orders pairs by `first` then `second` automatically."],
    solutionExplanation:
      "Sorting puts overlapping intervals adjacent so a single linear sweep merges them cleanly.",
    sampleSolution: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    vector<pair<int, int>> v(n);\n    for (int i = 0; i < n; ++i) cin >> v[i].first >> v[i].second;\n    sort(v.begin(), v.end());\n    vector<pair<int, int>> merged;\n    for (auto &iv : v) {\n        if (merged.empty() || iv.first > merged.back().second) {\n            merged.push_back(iv);\n        } else {\n            merged.back().second = max(merged.back().second, iv.second);\n        }\n    }\n    for (auto &iv : merged) cout << iv.first << " " << iv.second << "\\n";\n    return 0;\n}\n`
  },
  {
    id: "cpp-sb-15",
    order: 15,
    serialNumber: 15,
    title: "Polymorphic Payroll Total",
    topic: "OOP",
    conceptTested: "Virtual dispatch across a vector of smart pointers",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read `n`, then `n` employee records: `F <salary>` for FullTime or `P <hours> <rate>` for PartTime. Store them as `unique_ptr<Employee>` and print total payroll using a virtual `pay()` method.",
    inputFormat: "n followed by n records.",
    outputFormat: "Single integer total payroll.",
    examples: [{ input: "3\nF 5000\nP 10 200\nF 3000", output: "10000" }],
    constraints: ["All values are non-negative integers."],
    starterCode: `#include <iostream>\n#include <vector>\n#include <memory>\nusing namespace std;\n\nclass Employee {\npublic:\n    virtual ~Employee() = default;\n    virtual long long pay() const = 0;\n};\n\nint main() {\n    int n;\n    cin >> n;\n    return 0;\n}\n`,
    defaultInput: "3\nF 5000\nP 10 200\nF 3000",
    testCases: [
      { id: "cpp-sb-15-1", label: "Mixed staff", stdin: "3\nF 5000\nP 10 200\nF 3000", expectedStdout: "10000" },
      { id: "cpp-sb-15-2", label: "Part time only", stdin: "2\nP 5 100\nP 8 50", expectedStdout: "900", isHidden: true }
    ],
    hints: ["Keep `vector<unique_ptr<Employee>> staff;` and sum `e->pay()`."],
    solutionExplanation:
      "Virtual dispatch calculates salaries across mixed employee types cleanly without `if-else` checks in the summing loop.",
    sampleSolution: `#include <iostream>\n#include <vector>\n#include <memory>\nusing namespace std;\n\nclass Employee {\npublic:\n    virtual ~Employee() = default;\n    virtual long long pay() const = 0;\n};\n\nclass FullTime : public Employee {\n    long long salary;\npublic:\n    explicit FullTime(long long s) : salary(s) {}\n    long long pay() const override { return salary; }\n};\n\nclass PartTime : public Employee {\n    long long hours, rate;\npublic:\n    PartTime(long long h, long long r) : hours(h), rate(r) {}\n    long long pay() const override { return hours * rate; }\n};\n\nint main() {\n    int n;\n    cin >> n;\n    vector<unique_ptr<Employee>> staff;\n    for (int i = 0; i < n; ++i) {\n        char t;\n        cin >> t;\n        if (t == 'F') {\n            long long s; cin >> s;\n            staff.push_back(make_unique<FullTime>(s));\n        } else {\n            long long h, r; cin >> h >> r;\n            staff.push_back(make_unique<PartTime>(h, r));\n        }\n    }\n    long long total = 0;\n    for (const auto &e : staff) total += e->pay();\n    cout << total << "\\n";\n    return 0;\n}\n`
  }
];

import { CExercise } from "@/types/codelab";

export const pythonExercises: CExercise[] = [
  // ================= EASY (1–5) =================
  {
    id: "py-sb-01",
    order: 1,
    serialNumber: 1,
    title: "Debug: Fix the Broken Greeting",
    topic: "Debugging",
    conceptTested: "Spot missing quotes, colon, and indentation",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "The starter code has syntax and indentation bugs. Fix it so it reads a name and prints `Welcome, <name>!`.",
    inputFormat: "One line containing a name.",
    outputFormat: "Welcome, <name>!",
    examples: [{ input: "Maya", output: "Welcome, Maya!" }],
    constraints: ["Keep the greet(name) function."],
    starterCode: `def greet(name)\nprint(f"Welcome, {name}!)\n\nuser = input().strip()\ngreet(user)\n`,
    defaultInput: "Maya",
    testCases: [
      { id: "py-sb-01-1", label: "Maya", stdin: "Maya", expectedStdout: "Welcome, Maya!" },
      { id: "py-sb-01-2", label: "Arjun", stdin: "Arjun", expectedStdout: "Welcome, Arjun!", isHidden: true }
    ],
    hints: ["Add `:` after `def greet(name)`, indent the `print`, and close the double quote."],
    solutionExplanation:
      "Every Python `def` header needs a trailing colon, its body must be indented 4 spaces, and strings need matching quotes.",
    sampleSolution: `def greet(name):\n    print(f"Welcome, {name}!")\n\nuser = input().strip()\ngreet(user)\n`
  },
  {
    id: "py-sb-02",
    order: 2,
    serialNumber: 2,
    title: "Count Digits Safely (Including 0 & Negatives)",
    topic: "Edge Cases",
    conceptTested: "abs() and handling zero as 1 digit",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read an integer `n` (positive, negative, or zero) and print how many digits it has. The minus sign does not count as a digit.",
    inputFormat: "One integer n.",
    outputFormat: "Number of digits.",
    examples: [{ input: "-409", output: "3" }],
    constraints: ["-10^12 <= n <= 10^12"],
    starterCode: `n = int(input().strip())\n`,
    defaultInput: "-409",
    testCases: [
      { id: "py-sb-02-1", label: "Negative 3-digit", stdin: "-409", expectedStdout: "3" },
      { id: "py-sb-02-2", label: "Zero edge case", stdin: "0", expectedStdout: "1", isHidden: true },
      { id: "py-sb-02-3", label: "Large positive", stdin: "1234567", expectedStdout: "7", isHidden: true }
    ],
    hints: ["Use `len(str(abs(n)))`."],
    solutionExplanation:
      "`abs(n)` strips any minus sign, and converting to a string handles `0` naturally as length 1.",
    sampleSolution: `n = int(input().strip())\nprint(len(str(abs(n))))\n`
  },
  {
    id: "py-sb-03",
    order: 3,
    serialNumber: 3,
    title: "Predict & Verify: Slicing Output",
    topic: "Output Prediction",
    conceptTested: "Step slicing [start:stop:step] on strings",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read a string `s` and print every second character starting from index 0 (`s[::2]`), followed on a new line by the string reversed (`s[::-1]`).",
    inputFormat: "One line string s.",
    outputFormat: "Two lines: even-index characters, then reversed string.",
    examples: [{ input: "Python", output: "Pto\nnohtyP" }],
    constraints: ["1 <= len(s) <= 200"],
    starterCode: `s = input().strip()\n`,
    defaultInput: "Python",
    testCases: [
      { id: "py-sb-03-1", label: "Python", stdin: "Python", expectedStdout: "Pto\nnohtyP" },
      { id: "py-sb-03-2", label: "KRE8ECH", stdin: "KRE8ECH", expectedStdout: "KEEH\nHCE8ERK", isHidden: true }
    ],
    hints: ["Slice syntax is `sequence[start:stop:step]`."],
    solutionExplanation:
      "A step of `2` takes indices 0, 2, 4, ... while a step of `-1` walks backwards from the end.",
    sampleSolution: `s = input().strip()\nprint(s[::2])\nprint(s[::-1])\n`
  },
  {
    id: "py-sb-04",
    order: 4,
    serialNumber: 4,
    title: "FizzBuzz Sequence",
    topic: "Logic Building",
    conceptTested: "Condition ordering with divisibility checks",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read `n` and print values from `1` to `n` separated by spaces: `FizzBuzz` if divisible by both 3 and 5, `Fizz` if by 3, `Buzz` if by 5, otherwise the number.",
    inputFormat: "One integer n.",
    outputFormat: "Single line of space-separated outputs.",
    examples: [{ input: "15", output: "1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz" }],
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input().strip())\n`,
    defaultInput: "15",
    testCases: [
      {
        id: "py-sb-04-1",
        label: "1 to 15",
        stdin: "15",
        expectedStdout: "1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz"
      },
      { id: "py-sb-04-2", label: "1 to 5", stdin: "5", expectedStdout: "1 2 Fizz 4 Buzz", isHidden: true }
    ],
    hints: ["Always check divisibility by 15 (`i % 3 == 0 and i % 5 == 0`) BEFORE 3 or 5."],
    solutionExplanation:
      "Checking 3 before 15 would wrongly print `Fizz` for 15 instead of `FizzBuzz`.",
    sampleSolution: `n = int(input().strip())\nout = []\nfor i in range(1, n + 1):\n    if i % 15 == 0:\n        out.append("FizzBuzz")\n    elif i % 3 == 0:\n        out.append("Fizz")\n    elif i % 5 == 0:\n        out.append("Buzz")\n    else:\n        out.append(str(i))\nprint(" ".join(out))\n`
  },
  {
    id: "py-sb-05",
    order: 5,
    serialNumber: 5,
    title: "Remove Duplicates Preserving Order",
    topic: "Lists",
    conceptTested: "Using a seen set while preserving insertion order",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Read space-separated integers and print the unique values in the exact order they **first** appeared.",
    inputFormat: "Space-separated integers.",
    outputFormat: "Unique integers preserving first-seen order.",
    examples: [{ input: "3 1 2 1 3 4 2", output: "3 1 2 4" }],
    constraints: ["1 <= count <= 10^4"],
    starterCode: `nums = list(map(int, input().split()))\n`,
    defaultInput: "3 1 2 1 3 4 2",
    testCases: [
      { id: "py-sb-05-1", label: "Mixed repeats", stdin: "3 1 2 1 3 4 2", expectedStdout: "3 1 2 4" },
      { id: "py-sb-05-2", label: "All unique", stdin: "9 5 1", expectedStdout: "9 5 1", isHidden: true }
    ],
    hints: ["Keep a `seen = set()` and append to `result` only when `x not in seen`."],
    solutionExplanation:
      "Converting to `set()` alone loses order in general; tracking `seen` while looping guarantees both uniqueness and original order.",
    sampleSolution: `nums = list(map(int, input().split()))\nseen = set()\nresult = []\nfor x in nums:\n    if x not in seen:\n        seen.add(x)\n        result.append(str(x))\nprint(" ".join(result))\n`
  },

  // ================= MEDIUM (6–10) =================
  {
    id: "py-sb-06",
    order: 6,
    serialNumber: 6,
    title: "Anagram Detector",
    topic: "Strings",
    conceptTested: "Character frequency comparison with Counter",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read two lines of text. Ignoring spaces and letter case, print `Anagram` if they contain the exact same characters with the same counts; otherwise print `Not Anagram`.",
    inputFormat: "Two lines of text.",
    outputFormat: "Anagram or Not Anagram",
    examples: [{ input: "Dormitory\nDirty room", output: "Anagram" }],
    constraints: ["Length <= 500 per line."],
    starterCode: `a = input()\nb = input()\n`,
    defaultInput: "Dormitory\nDirty room",
    testCases: [
      { id: "py-sb-06-1", label: "Dormitory / Dirty room", stdin: "Dormitory\nDirty room", expectedStdout: "Anagram" },
      { id: "py-sb-06-2", label: "Different letters", stdin: "hello\nworld", expectedStdout: "Not Anagram", isHidden: true }
    ],
    hints: ["Normalize with `.replace(' ', '').lower()` and compare `sorted()` strings."],
    solutionExplanation:
      "Two cleaned strings are anagrams if and only if sorting their characters produces the exact same sequence.",
    sampleSolution: `a = input().replace(" ", "").lower()\nb = input().replace(" ", "").lower()\nprint("Anagram" if sorted(a) == sorted(b) else "Not Anagram")\n`
  },
  {
    id: "py-sb-07",
    order: 7,
    serialNumber: 7,
    title: "Debug: Mutable Default Argument Trap",
    topic: "Debugging",
    conceptTested: "Avoiding shared mutable list defaults in Python",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "The starter function uses `bucket=[]` as a default argument, causing items from the first call to leak into the second call. Fix it so each call starts fresh when no list is passed.",
    inputFormat: "Line 1: word A. Line 2: word B.",
    outputFormat: "Two lines: `[A]` then `[B]`.",
    examples: [{ input: "alpha\nbeta", output: "['alpha']\n['beta']" }],
    constraints: ["Use `bucket=None` inside the function signature."],
    starterCode: `def add_item(item, bucket=[]):\n    bucket.append(item)\n    return bucket\n\nfirst = input().strip()\nsecond = input().strip()\nprint(add_item(first))\nprint(add_item(second))\n`,
    defaultInput: "alpha\nbeta",
    testCases: [
      { id: "py-sb-07-1", label: "Isolated lists", stdin: "alpha\nbeta", expectedStdout: "['alpha']\n['beta']" },
      { id: "py-sb-07-2", label: "Second pair", stdin: "one\ntwo", expectedStdout: "['one']\n['two']", isHidden: true }
    ],
    hints: ["Change default to `bucket=None`, then set `if bucket is None: bucket = []`."],
    solutionExplanation:
      "Python evaluates default parameter values once at definition time. Using `None` creates a brand-new list on every call.",
    sampleSolution: `def add_item(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket\n\nfirst = input().strip()\nsecond = input().strip()\nprint(add_item(first))\nprint(add_item(second))\n`
  },
  {
    id: "py-sb-08",
    order: 8,
    serialNumber: 8,
    title: "Rotate List Right by K",
    topic: "Lists",
    conceptTested: "Modulo rotation handling K > length",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read space-separated integers on line 1 and an integer `k` on line 2. Rotate the list to the right by `k` steps and print it space-separated.",
    inputFormat: "Line 1: integers. Line 2: integer k.",
    outputFormat: "Rotated list elements separated by spaces.",
    examples: [{ input: "1 2 3 4 5\n2", output: "4 5 1 2 3" }],
    constraints: ["k can be larger than the list length."],
    starterCode: `nums = input().split()\nk = int(input().strip())\n`,
    defaultInput: "1 2 3 4 5\n2",
    testCases: [
      { id: "py-sb-08-1", label: "Rotate by 2", stdin: "1 2 3 4 5\n2", expectedStdout: "4 5 1 2 3" },
      { id: "py-sb-08-2", label: "k larger than len", stdin: "1 2 3 4 5\n7", expectedStdout: "4 5 1 2 3", isHidden: true }
    ],
    hints: ["First reduce `k = k % len(nums)`."],
    solutionExplanation:
      "Taking `k % n` skips full unnecessary rotations. Then `nums[-k:] + nums[:-k]` moves the last `k` items to the front.",
    sampleSolution: `nums = input().split()\nk = int(input().strip())\nif nums:\n    k %= len(nums)\n    if k:\n        nums = nums[-k:] + nums[:-k]\nprint(" ".join(nums))\n`
  },
  {
    id: "py-sb-09",
    order: 9,
    serialNumber: 9,
    title: "Two Sum Index Finder",
    topic: "Dictionaries",
    conceptTested: "O(n) hash-map complement lookup",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read space-separated integers on line 1 and a target integer on line 2. Print the 0-based indices `i j` (i < j) of the first pair that sums to target, or `-1` if no pair exists.",
    inputFormat: "Line 1: integers. Line 2: target.",
    outputFormat: "Two indices i j, or -1.",
    examples: [{ input: "2 7 11 15\n9", output: "0 1" }],
    constraints: ["2 <= n <= 10^4"],
    starterCode: `nums = list(map(int, input().split()))\ntarget = int(input().strip())\n`,
    defaultInput: "2 7 11 15\n9",
    testCases: [
      { id: "py-sb-09-1", label: "Found at 0 1", stdin: "2 7 11 15\n9", expectedStdout: "0 1" },
      { id: "py-sb-09-2", label: "Duplicate values", stdin: "3 3\n6", expectedStdout: "0 1", isHidden: true },
      { id: "py-sb-09-3", label: "No solution", stdin: "1 2 3\n10", expectedStdout: "-1", isHidden: true }
    ],
    hints: ["Store each seen number's index in a dictionary while checking `target - x`."],
    solutionExplanation:
      "A dictionary lets us look up the needed partner `target - x` in constant time instead of using a slow nested loop.",
    sampleSolution: `nums = list(map(int, input().split()))\ntarget = int(input().strip())\nseen = {}\nfor i, x in enumerate(nums):\n    need = target - x\n    if need in seen:\n        print(seen[need], i)\n        break\n    seen[x] = i\nelse:\n    print(-1)\n`
  },
  {
    id: "py-sb-10",
    order: 10,
    serialNumber: 10,
    unitNumber: undefined,
    title: "Matrix Transpose",
    topic: "Lists",
    conceptTested: "2D list comprehension and row/column swapping",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Read `r` and `c`, followed by `r` rows of `c` integers. Print the transposed matrix (`c` rows of `r` integers).",
    inputFormat: "Line 1: r c. Next r lines: c space-separated integers.",
    outputFormat: "c lines of r space-separated integers.",
    examples: [{ input: "2 3\n1 2 3\n4 5 6", output: "1 4\n2 5\n3 6" }],
    constraints: ["1 <= r, c <= 20"],
    starterCode: `r, c = map(int, input().split())\nmatrix = [input().split() for _ in range(r)]\n`,
    defaultInput: "2 3\n1 2 3\n4 5 6",
    testCases: [
      { id: "py-sb-10-1", label: "2x3 matrix", stdin: "2 3\n1 2 3\n4 5 6", expectedStdout: "1 4\n2 5\n3 6" },
      { id: "py-sb-10-2", label: "1x2 matrix", stdin: "1 2\n8 9", expectedStdout: "8\n9", isHidden: true }
    ],
    hints: ["Loop column index `j` from `0` to `c - 1` and print `matrix[i][j]` for all `i`."],
    solutionExplanation:
      "Transposing turns columns into rows, so iterating `j` outside and `i` inside builds each new row directly.",
    sampleSolution: `r, c = map(int, input().split())\nmatrix = [input().split() for _ in range(r)]\nfor j in range(c):\n    print(" ".join(matrix[i][j] for i in range(r)))\n`
  },

  // ================= HARD (11–15) =================
  {
    id: "py-sb-11",
    order: 11,
    serialNumber: 11,
    title: "Balanced Brackets Validator",
    topic: "Logic Building",
    conceptTested: "Stack LIFO matching for (), {}, []",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read a string containing bracket characters `()[]{}`, and print `Balanced` if every opening bracket is closed in the correct order; otherwise print `Unbalanced`.",
    inputFormat: "One line containing brackets.",
    outputFormat: "Balanced or Unbalanced",
    examples: [{ input: "{[()]}", output: "Balanced" }],
    constraints: ["Empty string is Balanced."],
    starterCode: `s = input().strip()\n`,
    defaultInput: "{[()]}",
    testCases: [
      { id: "py-sb-11-1", label: "Nested balanced", stdin: "{[()]}", expectedStdout: "Balanced" },
      { id: "py-sb-11-2", label: "Wrong order", stdin: "{[(])}", expectedStdout: "Unbalanced", isHidden: true },
      { id: "py-sb-11-3", label: "Unclosed", stdin: "((()", expectedStdout: "Unbalanced", isHidden: true }
    ],
    hints: ["Push opening brackets onto a list stack; pop and match on each closing bracket."],
    solutionExplanation:
      "A stack checks the most recently opened bracket first, ensuring nested brackets always close in LIFO order.",
    sampleSolution: `s = input().strip()\npairs = {")": "(", "]": "[", "}": "{"}\nstack = []\nok = True\nfor ch in s:\n    if ch in "([{":\n        stack.append(ch)\n    elif ch in pairs:\n        if not stack or stack.pop() != pairs[ch]:\n            ok = False\n            break\nprint("Balanced" if ok and not stack else "Unbalanced")\n`
  },
  {
    id: "py-sb-12",
    order: 12,
    serialNumber: 12,
    title: "Run-Length String Compression",
    topic: "Strings",
    conceptTested: "Sequential run counting and edge handling",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Compress a string by replacing consecutive repeated characters with `<char><count>` (e.g., `aaabbc` becomes `a3b2c1`). Print the compressed string only if it is **shorter** than the original; otherwise print the original string.",
    inputFormat: "One string s.",
    outputFormat: "Compressed string if strictly shorter, else original.",
    examples: [{ input: "aaabbbccc", output: "a3b3c3" }],
    constraints: ["1 <= len(s) <= 1000"],
    starterCode: `s = input().strip()\n`,
    defaultInput: "aaabbbccc",
    testCases: [
      { id: "py-sb-12-1", label: "Shortens", stdin: "aaabbbccc", expectedStdout: "a3b3c3" },
      { id: "py-sb-12-2", label: "No benefit", stdin: "abc", expectedStdout: "abc", isHidden: true }
    ],
    hints: ["Track `count = 1` and flush `prev + str(count)` whenever the character changes."],
    solutionExplanation:
      "Counting consecutive runs in one pass builds the compressed output in O(n) time, and comparing lengths handles strings with no repeats.",
    sampleSolution: `s = input().strip()\nif not s:\n    print("")\nelse:\n    parts = []\n    count = 1\n    for i in range(1, len(s)):\n        if s[i] == s[i - 1]:\n            count += 1\n        else:\n            parts.append(f"{s[i - 1]}{count}")\n            count = 1\n    parts.append(f"{s[-1]}{count}")\n    compressed = "".join(parts)\n    print(compressed if len(compressed) < len(s) else s)\n`
  },
  {
    id: "py-sb-13",
    order: 13,
    serialNumber: 13,
    title: "Longest Increasing Consecutive Run",
    topic: "Edge Cases",
    conceptTested: "Tracking current streak vs global maximum",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read space-separated integers and print the length of the longest **strictly increasing** contiguous subarray.",
    inputFormat: "Space-separated integers.",
    outputFormat: "Single integer length.",
    examples: [{ input: "1 3 5 4 7 8 9 10 2", output: "5" }],
    constraints: ["1 <= len <= 10^4"],
    starterCode: `nums = list(map(int, input().split()))\n`,
    defaultInput: "1 3 5 4 7 8 9 10 2",
    testCases: [
      { id: "py-sb-13-1", label: "Run of 5 (4 7 8 9 10)", stdin: "1 3 5 4 7 8 9 10 2", expectedStdout: "5" },
      { id: "py-sb-13-2", label: "Equal values break streak", stdin: "5 5 5", expectedStdout: "1", isHidden: true }
    ],
    hints: ["Reset `curr = 1` whenever `nums[i] <= nums[i - 1]`."],
    solutionExplanation:
      "Keeping both the current run length and the best run length solves this cleanly in a single pass.",
    sampleSolution: `nums = list(map(int, input().split()))\nif not nums:\n    print(0)\nelse:\n    best = curr = 1\n    for i in range(1, len(nums)):\n        if nums[i] > nums[i - 1]:\n            curr += 1\n            if curr > best:\n                best = curr\n        else:\n            curr = 1\n    print(best)\n`
  },
  {
    id: "py-sb-14",
    order: 14,
    serialNumber: 14,
    title: "Merge Overlapping Intervals",
    topic: "Logic Building",
    conceptTested: "Sorting intervals and greedy merging",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Read `n`, then `n` lines each containing `start end`. Merge all overlapping or touching intervals and print them sorted by start, one per line.",
    inputFormat: "Line 1: n. Next n lines: start end.",
    outputFormat: "Merged intervals as `start end` per line.",
    examples: [{ input: "4\n1 3\n2 6\n8 10\n15 18", output: "1 6\n8 10\n15 18" }],
    constraints: ["1 <= n <= 100"],
    starterCode: `n = int(input().strip())\nintervals = [list(map(int, input().split())) for _ in range(n)]\n`,
    defaultInput: "4\n1 3\n2 6\n8 10\n15 18",
    testCases: [
      { id: "py-sb-14-1", label: "Standard merge", stdin: "4\n1 3\n2 6\n8 10\n15 18", expectedStdout: "1 6\n8 10\n15 18" },
      { id: "py-sb-14-2", label: "Touching ranges", stdin: "2\n1 4\n4 5", expectedStdout: "1 5", isHidden: true }
    ],
    hints: ["Sort intervals first, then compare `start <= merged[-1][1]`."],
    solutionExplanation:
      "Sorting puts overlapping intervals next to each other so we only ever need to compare the current interval against the last merged one.",
    sampleSolution: `n = int(input().strip())\nintervals = sorted(list(map(int, input().split())) for _ in range(n))\nmerged = [intervals[0]]\nfor start, end in intervals[1:]:\n    if start <= merged[-1][1]:\n        merged[-1][1] = max(merged[-1][1], end)\n    else:\n        merged.append([start, end])\nfor start, end in merged:\n    print(start, end)\n`
  },
  {
    id: "py-sb-15",
    order: 15,
    serialNumber: 15,
    title: "Evaluate Simple RPN Expression",
    topic: "Logic Building",
    conceptTested: "Stack-based postfix arithmetic evaluation",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Evaluate a Reverse Polish Notation (postfix) expression containing integers and operators `+`, `-`, `*`, `/` (truncate division toward zero). Print the integer result.",
    inputFormat: "One line of space-separated tokens.",
    outputFormat: "Single integer result.",
    examples: [{ input: "2 1 + 3 *", output: "9" }],
    constraints: ["Expression is always valid."],
    starterCode: `tokens = input().split()\n`,
    defaultInput: "2 1 + 3 *",
    testCases: [
      { id: "py-sb-15-1", label: "(2 + 1) * 3", stdin: "2 1 + 3 *", expectedStdout: "9" },
      { id: "py-sb-15-2", label: "Division truncate", stdin: "7 -3 /", expectedStdout: "-2", isHidden: true }
    ],
    hints: ["Pop `b` first, then `a`, and compute `int(a / b)` for division to truncate toward zero."],
    solutionExplanation:
      "Postfix notation removes the need for parentheses: push numbers onto a stack, and apply each operator to the top two values.",
    sampleSolution: `tokens = input().split()\nstack = []\nfor t in tokens:\n    if t in {"+", "-", "*", "/"}:\n        b = stack.pop()\n        a = stack.pop()\n        if t == "+":\n            stack.append(a + b)\n        elif t == "-":\n            stack.append(a - b)\n        elif t == "*":\n            stack.append(a * b)\n        else:\n            stack.append(int(a / b))\n    else:\n        stack.append(int(t))\nprint(stack[0])\n`
  }
];

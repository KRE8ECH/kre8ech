import { CollegeSyllabusUnit } from "@/types/codelab";

export const unit3Data: CollegeSyllabusUnit = {
  id: "unit-3",
  unitNumber: 3,
  unitCode: "UNIT III",
  title: "Arrays, Functions and Recursion",
  topics: [
    // =========================================================================
    // TOPIC 1: One-Dimensional Arrays (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t1",
      topicNumber: 1,
      title: "One-Dimensional Arrays",
      summary:
        "Contiguous indexed storage (`arr[0..N-1]`), linear search, frequency/counting, out-of-bounds prevention, and element rotation.",
      questions: [
        {
          id: "esc-u3-t1-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t1",
          topicTitle: "One-Dimensional Arrays",
          title: "Print Sum of Even-Indexed Array Elements",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Given N integers stored in a 1D array `arr[0..N-1]`, calculate the sum of elements located at even 0-based indices (`i = 0, 2, 4, ...`).",
          inputFormat: "Line 1: N\nLine 2: N space-separated integers.",
          outputFormat: "Single integer sum.",
          examples: [{ input: "5\n10 5 20 7 30", output: "60", explanation: "arr[0]+arr[2]+arr[4] = 10+20+30 = 60" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, arr[100], sum = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    // Sum elements at even indices (0, 2, 4...)
    
    printf("%d\\n", sum);
    return 0;
}
`,
          defaultInput: "5\n10 5 20 7 30",
          testCases: [
            { id: "tc-u3-t1-q1-1", label: "5 Elements", stdin: "5\n10 5 20 7 30", expectedStdout: "60" },
            { id: "tc-u3-t1-q1-2", label: "1 Element", stdin: "1\n42", expectedStdout: "42" }
          ],
          hints: ["Loop `for (int i = 0; i < n; i += 2) sum += arr[i];`."],
          sampleSolution: `// Array positions start at index 0 up to n - 1. Start at index 0 and step by 2 (i += 2) to add every item at an even index.
#include <stdio.h>

int main() {
    int n, arr[100], sum = 0;
    // Read input values
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        for (int i = 0; i < n; i += 2) sum += arr[i];
        printf("%d\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "Array positions start at index 0 up to n - 1. Start at index 0 and step by 2 (i += 2) to add every item at an even index.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    int n, arr[100];\n    printf(\"Enter array size: \");\n    if (scanf(\"%d\", &n) != 1 || n <= 0) return 1;\n\n    printf(\"Enter %d array elements: \", n);\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n\n    printf(\"Elements of the array are: \");\n    for (int i = 0; i < n; i++) printf(\"%d \", arr[i]);\n    printf(\"\\n\");\n\n    int evenIndexSum = 0;\n    for (int i = 0; i < n; i += 2) evenIndexSum += arr[i];\n    printf(\"Sum of even-indexed elements is: %d\\n\", evenIndexSum);\n    return 0;\n}\n"
        },
        {
          id: "esc-u3-t1-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t1",
          topicTitle: "One-Dimensional Arrays",
          title: "Fix Off-By-One Array Out-Of-Bounds Index",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter loop writes `for (int i = 1; i <= n; i++)`, skipping `arr[0]` and reading uninitialized `arr[n]` past the end! Fix the 0-based loop bounds so it correctly counts positive elements in `arr[0..n-1]`.",
          inputFormat: "Line 1: N\nLine 2: N integers.",
          outputFormat: "Positives=<count>",
          examples: [{ input: "4\n5 -2 0 9", output: "Positives=2" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, arr[100], cnt = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    for (int i = 1; i <= n; i++) { // BUG: skips index 0 and accesses out-of-bounds arr[n]!
        if (arr[i] > 0) cnt++;
    }
    printf("Positives=%d\\n", cnt);
    return 0;
}
`,
          defaultInput: "4\n5 -2 0 9",
          testCases: [
            { id: "tc-u3-t1-q2-1", label: "First Index Positive", stdin: "4\n5 -2 0 9", expectedStdout: "Positives=2" },
            { id: "tc-u3-t1-q2-2", label: "All Negative", stdin: "3\n-5 -1 -8", expectedStdout: "Positives=0" }
          ],
          hints: ["Always iterate `for (int i = 0; i < n; i++)`."],
          sampleSolution: `// An array of size n only has positions 0 through n - 1. Reading arr[n] goes past the end of the array, so always loop while i < n.
#include <stdio.h>

int main() {
    int n, arr[100], cnt = 0;
    // Read input values
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        for (int i = 0; i < n; i++) {
            if (arr[i] > 0) cnt++;
        }
        printf("Positives=%d\\n", cnt);
    }
    return 0;
}
`,
          solutionExplanation:
            "An array of size n only has positions 0 through n - 1. Reading arr[n] goes past the end of the array, so always loop while i < n."
        },
        {
          id: "esc-u3-t1-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t1",
          topicTitle: "One-Dimensional Arrays",
          title: "Count Occurrences & First Position of Target Key",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Given N integers and search key K, output total frequency of K and its first 0-based index (or `-1` if K does not appear).",
          inputFormat: "Line 1: N K\nLine 2: N integers.",
          outputFormat: "Freq=<count> FirstIdx=<idx>",
          examples: [{ input: "5 7\n3 7 2 7 9", output: "Freq=2 FirstIdx=1" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, k, arr[100];
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    // Find frequency and first occurrence index
    
    return 0;
}
`,
          defaultInput: "5 7\n3 7 2 7 9",
          testCases: [
            { id: "tc-u3-t1-q3-1", label: "Two Matches", stdin: "5 7\n3 7 2 7 9", expectedStdout: "Freq=2 FirstIdx=1" },
            { id: "tc-u3-t1-q3-2", label: "Not Found", stdin: "3 99\n1 2 3", expectedStdout: "Freq=0 FirstIdx=-1" }
          ],
          hints: ["Initialize `int first = -1;` and set `if (first == -1) first = i;` on match."],
          sampleSolution: `#include <stdio.h>

int main() {
    int n, k, arr[100];
    if (scanf("%d %d", &n, &k) == 2) {
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        int freq = 0, first = -1;
        for (int i = 0; i < n; i++) {
            if (arr[i] == k) {
                freq++;
                if (first == -1) first = i;
            }
        }
        printf("Freq=%d FirstIdx=%d\\n", freq, first);
    }
    return 0;
}
`,
          solutionExplanation:
            "Scan the array once from index 0: add 1 to count each time the target appears, and save the first matching index when firstIdx is still -1."
        },
        {
          id: "esc-u3-t1-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t1",
          topicTitle: "One-Dimensional Arrays",
          title: "Left Rotate 1D Array by One Position",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Shift every element of a 1D array of size N left by 1 index circularly (`[10, 20, 30, 40]` -> `[20, 30, 40, 10]`) without overwriting `arr[0]` prematurely.",
          inputFormat: "Line 1: N\nLine 2: N integers.",
          outputFormat: "Space-separated rotated elements.",
          examples: [{ input: "4\n10 20 30 40", output: "20 30 40 10" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    // Save arr[0], shift indices 1..n-1 left, place saved value at arr[n-1]
    
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]);
    printf("\\n");
    return 0;
}
`,
          defaultInput: "4\n10 20 30 40",
          testCases: [
            { id: "tc-u3-t1-q4-1", label: "4 Items", stdin: "4\n10 20 30 40", expectedStdout: "20 30 40 10" },
            { id: "tc-u3-t1-q4-2", label: "Single Item", stdin: "1\n99", expectedStdout: "99" }
          ],
          hints: ["`int first = arr[0]; for (int i = 0; i < n - 1; i++) arr[i] = arr[i + 1]; arr[n - 1] = first;`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int n, arr[100];
    if (scanf("%d", &n) == 1 && n > 0) {
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        int first = arr[0];
        for (int i = 0; i < n - 1; i++) arr[i] = arr[i + 1];
        arr[n - 1] = first;
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]);
        printf("\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Save arr[0] in a temporary variable first. Then copy each item left by one place (arr[i] = arr[i + 1]) and put the saved item at the end."
        },
        {
          id: "esc-u3-t1-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t1",
          topicTitle: "One-Dimensional Arrays",
          title: "Daily Temperature Above-Average Anomaly Detector",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Given N daily campus temperature readings in a 1D array, compute the mean temperature first, then count how many days exceeded strictly above the mean (`temp[i] > avg`).",
          inputFormat: "Line 1: N\nLine 2: N integers.",
          outputFormat: "Avg=<2 decimals> AboveAvg=<count>",
          examples: [{ input: "4\n20 30 40 30", output: "Avg=30.00 AboveAvg=1" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, t[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    // Pass 1: compute double avg. Pass 2: count t[i] > avg
    
    return 0;
}
`,
          defaultInput: "4\n20 30 40 30",
          testCases: [
            { id: "tc-u3-t1-q5-1", label: "Mean 30.00", stdin: "4\n20 30 40 30", expectedStdout: "Avg=30.00 AboveAvg=1" },
            { id: "tc-u3-t1-q5-2", label: "All Equal", stdin: "3\n25 25 25", expectedStdout: "Avg=25.00 AboveAvg=0" }
          ],
          hints: ["Storing readings in an array allows two passes—Pass 1 computes mean, Pass 2 compares each element against that mean."],
          sampleSolution: `#include <stdio.h>

int main() {
    int n, t[100];
    if (scanf("%d", &n) == 1 && n > 0) {
        long long sum = 0;
        for (int i = 0; i < n; i++) {
            scanf("%d", &t[i]);
            sum += t[i];
        }
        double avg = (double)sum / n;
        int above = 0;
        for (int i = 0; i < n; i++) {
            if (t[i] > avg) above++;
        }
        printf("Avg=%.2f AboveAvg=%d\\n", avg, above);
    }
    return 0;
}
`,
          solutionExplanation:
            "First loop through all items to calculate the average. Then loop a second time to count how many values are bigger than that average."
        }
      ]
    },

    // =========================================================================
    // TOPIC 2: Two-Dimensional Arrays (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t2",
      topicNumber: 2,
      title: "Two-Dimensional Arrays",
      summary:
        "Row-major 2D matrices `mat[R][C]`, nested traversal, matrix addition/transpose, diagonal traces, and tabular aggregation.",
      questions: [
        {
          id: "esc-u3-t2-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t2",
          topicTitle: "Two-Dimensional Arrays",
          title: "Compute Main Diagonal Trace of Square Matrix",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Given an `N x N` square matrix, calculate the trace (sum of main diagonal elements where `row == col`: `mat[0][0] + mat[1][1] + ... + mat[N-1][N-1]`).",
          inputFormat: "Line 1: N\nNext N lines: N integers per row.",
          outputFormat: "Trace=<sum>",
          examples: [{ input: "3\n1 2 3\n4 5 6\n7 8 9", output: "Trace=15", explanation: "1 + 5 + 9 = 15" }],
          constraints: ["1 <= N <= 20"],
          starterCode: `#include <stdio.h>

int main() {
    int n, m[20][20], trace = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            scanf("%d", &m[i][j]);
    // Accumulate main diagonal m[i][i]
    
    printf("Trace=%d\\n", trace);
    return 0;
}
`,
          defaultInput: "3\n1 2 3\n4 5 6\n7 8 9",
          testCases: [
            { id: "tc-u3-t2-q1-1", label: "3x3 Matrix", stdin: "3\n1 2 3\n4 5 6\n7 8 9", expectedStdout: "Trace=15" },
            { id: "tc-u3-t2-q1-2", label: "2x2 Negatives", stdin: "2\n-4 9\n3 10", expectedStdout: "Trace=6" }
          ],
          hints: ["Simply loop `for (int i = 0; i < n; i++) trace += m[i][i];`."],
          sampleSolution: `// Elements on the main diagonal have equal row and column indices (m[i][i]). Sum m[i][i] for i from 0 to n - 1.
#include <stdio.h>

int main() {
    int n, m[20][20], trace = 0;
    // Read input values
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                scanf("%d", &m[i][j]);
        for (int i = 0; i < n; i++) trace += m[i][i];
        printf("Trace=%d\\n", trace);
    }
    return 0;
}
`,
          solutionExplanation:
            "Elements on the main diagonal have equal row and column indices (m[i][i]). Sum m[i][i] for i from 0 to n - 1."
        },
        {
          id: "esc-u3-t2-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t2",
          topicTitle: "Two-Dimensional Arrays",
          title: "Predict Row-Major Column-Sum Order",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Given an `R x C` matrix, compute and print the sum of each row separated by spaces (`RowSum_0 RowSum_1 ...`).",
          inputFormat: "Line 1: R C\nNext R lines: C integers.",
          outputFormat: "Space-separated row totals.",
          examples: [{ input: "2 3\n1 2 3\n4 5 6", output: "6 15" }],
          constraints: ["1 <= R, C <= 20"],
          starterCode: `#include <stdio.h>

int main() {
    int r, c, m[20][20];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            scanf("%d", &m[i][j]);
    // Sum each row i across j=0..c-1
    
    return 0;
}
`,
          defaultInput: "2 3\n1 2 3\n4 5 6",
          testCases: [
            { id: "tc-u3-t2-q2-1", label: "2x3 Matrix", stdin: "2 3\n1 2 3\n4 5 6", expectedStdout: "6 15" },
            { id: "tc-u3-t2-q2-2", label: "3x2 Matrix", stdin: "3 2\n10 20\n5 5\n-2 8", expectedStdout: "30 10 6" }
          ],
          hints: ["Reset `int rowSum = 0;` at the top of each outer `i` loop."],
          sampleSolution: `// A 2D array m[row][col] prints one full row at a time when the outer loop picks the row and the inner loop steps across columns.
#include <stdio.h>

int main() {
    int r, c, m[20][20];
    // Read input values
    if (scanf("%d %d", &r, &c) == 2) {
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                scanf("%d", &m[i][j]);
        for (int i = 0; i < r; i++) {
            int s = 0;
            for (int j = 0; j < c; j++) s += m[i][j];
            printf("%s%d", i ? " " : "", s);
        }
        printf("\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "A 2D array m[row][col] prints one full row at a time when the outer loop picks the row and the inner loop steps across columns."
        },
        {
          id: "esc-u3-t2-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t2",
          topicTitle: "Two-Dimensional Arrays",
          title: "Transpose an R x C Matrix Into C x R",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Read an `R x C` matrix and print its transpose (`C` rows by `R` columns), where `T[j][i] = M[i][j]`.",
          inputFormat: "Line 1: R C\nNext R lines: C integers.",
          outputFormat: "C lines of R space-separated integers.",
          examples: [{ input: "2 3\n1 2 3\n4 5 6", output: "1 4\n2 5\n3 6" }],
          constraints: ["1 <= R, C <= 20"],
          starterCode: `#include <stdio.h>

int main() {
    int r, c, m[20][20];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++)
            scanf("%d", &m[i][j]);
    // Output transposed layout: outer j=0..c-1, inner i=0..r-1
    
    return 0;
}
`,
          defaultInput: "2 3\n1 2 3\n4 5 6",
          testCases: [
            { id: "tc-u3-t2-q3-1", label: "2x3 -> 3x2", stdin: "2 3\n1 2 3\n4 5 6", expectedStdout: "1 4\n2 5\n3 6" },
            { id: "tc-u3-t2-q3-2", label: "1x3 -> 3x1", stdin: "1 3\n9 8 7", expectedStdout: "9\n8\n7" }
          ],
          hints: ["Outer loop iterates `j` (`0..c-1`), inner loop iterates `i` (`0..r-1`) printing `m[i][j]`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int r, c, m[20][20];
    if (scanf("%d %d", &r, &c) == 2) {
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++)
                scanf("%d", &m[i][j]);
        for (int j = 0; j < c; j++) {
            for (int i = 0; i < r; i++) {
                printf("%s%d", i ? " " : "", m[i][j]);
            }
            printf("\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Swapping row and column indices (printing m[col][row] instead of m[row][col]) flips an R x C grid cleanly into a C x R grid."
        },
        {
          id: "esc-u3-t2-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t2",
          topicTitle: "Two-Dimensional Arrays",
          title: "Matrix Addition of Two Equal Dimensions",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Given two `R x C` matrices A and B, compute `Sum[i][j] = A[i][j] + B[i][j]` and print the resulting matrix cleanly.",
          inputFormat: "Line 1: R C\nNext R lines: A\nNext R lines: B",
          outputFormat: "R lines of C integers.",
          examples: [{ input: "2 2\n1 2\n3 4\n5 6\n7 8", output: "6 8\n10 12" }],
          constraints: ["1 <= R, C <= 20"],
          starterCode: `#include <stdio.h>

int main() {
    int r, c, a[20][20], b[20][20];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) scanf("%d", &a[i][j]);
    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) scanf("%d", &b[i][j]);
    // Print a[i][j] + b[i][j]
    
    return 0;
}
`,
          defaultInput: "2 2\n1 2\n3 4\n5 6\n7 8",
          testCases: [
            { id: "tc-u3-t2-q4-1", label: "2x2 Addition", stdin: "2 2\n1 2\n3 4\n5 6\n7 8", expectedStdout: "6 8\n10 12" },
            { id: "tc-u3-t2-q4-2", label: "Cancel Inverse", stdin: "2 2\n5 -5\n2 0\n-5 5\n-2 1", expectedStdout: "0 0\n0 1" }
          ],
          hints: ["Element-wise sum prints `a[i][j] + b[i][j]` directly."],
          sampleSolution: `#include <stdio.h>

int main() {
    int r, c, a[20][20], b[20][20];
    if (scanf("%d %d", &r, &c) == 2) {
        for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) scanf("%d", &a[i][j]);
        for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) scanf("%d", &b[i][j]);
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) printf("%s%d", j ? " " : "", a[i][j] + b[i][j]);
            printf("\\n");
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Add two grids of the same size by adding each pair at the matching position: A[i][j] + B[i][j]."
        },
        {
          id: "esc-u3-t2-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t2",
          topicTitle: "Two-Dimensional Arrays",
          title: "Auditorium Seat Availability & Best Row Finder",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "A cinema booking grid stores `1` (occupied) and `0` (empty) across `R` rows and `C` columns. Count total empty seats and find the 0-based row index with the MOST empty seats (ties break to lowest row index).",
          inputFormat: "Line 1: R C\nNext R lines: C integers (0 or 1).",
          outputFormat: "Empty=<total> BestRow=<row_idx>",
          examples: [{ input: "3 4\n1 1 0 1\n0 0 0 1\n1 0 1 1", output: "Empty=5 BestRow=1" }],
          constraints: ["1 <= R, C <= 20"],
          starterCode: `#include <stdio.h>

int main() {
    int r, c, grid[20][20];
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++) for (int j = 0; j < c; j++) scanf("%d", &grid[i][j]);
    // Compute total empty seats (0s) and row with max empty seats
    
    return 0;
}
`,
          defaultInput: "3 4\n1 1 0 1\n0 0 0 1\n1 0 1 1",
          testCases: [
            { id: "tc-u3-t2-q5-1", label: "Row 1 Has 3 Free", stdin: "3 4\n1 1 0 1\n0 0 0 1\n1 0 1 1", expectedStdout: "Empty=5 BestRow=1" },
            { id: "tc-u3-t2-q5-2", label: "Full Hall", stdin: "2 2\n1 1\n1 1", expectedStdout: "Empty=0 BestRow=0" }
          ],
          hints: ["Initialize `bestEmpty = -1, bestRow = 0;` and only update when `rowEmpty > bestEmpty` (strict `>`) so ties keep earlier rows."],
          sampleSolution: `#include <stdio.h>

int main() {
    int r, c, grid[20][20];
    if (scanf("%d %d", &r, &c) == 2) {
        int totalEmpty = 0, bestRow = 0, bestEmpty = -1;
        for (int i = 0; i < r; i++) {
            int rowEmpty = 0;
            for (int j = 0; j < c; j++) {
                scanf("%d", &grid[i][j]);
                if (grid[i][j] == 0) rowEmpty++;
            }
            totalEmpty += rowEmpty;
            if (rowEmpty > bestEmpty) {
                bestEmpty = rowEmpty;
                bestRow = i;
            }
        }
        printf("Empty=%d BestRow=%d\\n", totalEmpty, bestRow);
    }
    return 0;
}
`,
          solutionExplanation:
            "Count all zeros across every row of the seating grid, and keep track of which row has the most empty seats."
        }
      ]
    },

    // =========================================================================
    // TOPIC 3: Character Arrays and Strings (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t3",
      topicNumber: 3,
      title: "Character Arrays and Strings",
      summary:
        "Null terminator `'\\0'`, manual string length calculation vs `<string.h>` (`strlen`, `strcmp`, `strcpy`), palindrome verification, and character frequency.",
      questions: [
        {
          id: "esc-u3-t3-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t3",
          topicTitle: "Character Arrays and Strings",
          title: "Manual String Length Without strlen()",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Read a single word into `char str[101]` and calculate its length WITHOUT calling `<string.h>` by counting characters in a loop until hitting the null terminator `'\\0'`.",
          inputFormat: "Single non-whitespace string S.",
          outputFormat: "Length=<count>",
          examples: [{ input: "Algorithm", output: "Length=9" }],
          constraints: ["1 <= length(S) <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    char s[101];
    scanf("%100s", s);
    int len = 0;
    // Loop until s[len] == '\\0'
    
    printf("Length=%d\\n", len);
    return 0;
}
`,
          defaultInput: "Algorithm",
          testCases: [
            { id: "tc-u3-t3-q1-1", label: "Algorithm", stdin: "Algorithm", expectedStdout: "Length=9" },
            { id: "tc-u3-t3-q1-2", label: "Single Char", stdin: "C", expectedStdout: "Length=1" }
          ],
          hints: ["Write `while (s[len] != '\\0') len++;`."],
          sampleSolution: `// Every C string ends with a hidden '\\0' zero byte. Loop index i starting at 0 and stop as soon as str[i] equals '\\0'.
#include <stdio.h>

int main() {
    char s[101];
    // Read input values
    if (scanf("%100s", s) == 1) {
        int len = 0;
        while (s[len] != '\\0') len++;
        printf("Length=%d\\n", len);
    }
    return 0;
}
`,
          solutionExplanation:
            "Every C string ends with a hidden '\\0' zero byte. Loop index i starting at 0 and stop as soon as str[i] equals '\\0'.",
    friendlyDemoCode: "#include <stdio.h>\n\nint main() {\n    char text[100];\n    printf(\"Enter a word (no spaces): \");\n    if (scanf(\"%99s\", text) != 1) return 1;\n\n    int len = 0;\n    while (text[len] != '\\0') len++;\n    printf(\"Entered word is: %s\\n\", text);\n    printf(\"Length of the string is: %d\\n\", len);\n    return 0;\n}\n"
        },
        {
          id: "esc-u3-t3-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t3",
          topicTitle: "Character Arrays and Strings",
          title: "Fix Unterminated char Array Printing Garbage",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter code manually copies uppercase chars of `src` into `dest` character-by-character, yet FORGOT to append the null terminator `'\\0'` at `dest[k]`! Add `dest[k] = '\\0';` so `printf(\"%s\", dest)` prints cleanly.",
          inputFormat: "Single mixed-case word.",
          outputFormat: "Uppercase letters only (or EMPTY if none).",
          examples: [{ input: "HeLLoWorld", output: "HLLW" }],
          constraints: ["1 <= len <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    char src[101], dest[101];
    scanf("%100s", src);
    int k = 0;
    for (int i = 0; src[i] != '\\0'; i++) {
        if (src[i] >= 'A' && src[i] <= 'Z') {
            dest[k++] = src[i];
        }
    }
    // BUG: dest is missing null terminator '\\0'!
    if (k == 0) printf("EMPTY\\n");
    else printf("%s\\n", dest);
    return 0;
}
`,
          defaultInput: "HeLLoWorld",
          testCases: [
            { id: "tc-u3-t3-q2-1", label: "HeLLoWorld", stdin: "HeLLoWorld", expectedStdout: "HLLW" },
            { id: "tc-u3-t3-q2-2", label: "No Uppercase", stdin: "coding", expectedStdout: "EMPTY" }
          ],
          hints: ["Place `dest[k] = '\\0';` immediately after the loop finishes."],
          sampleSolution: `// Strings printed with %s MUST end with '\\0'. Always write out[k] = '\\0' after filling letters into a character array.
#include <stdio.h>

int main() {
    char src[101], dest[101];
    // Read input values
    if (scanf("%100s", src) == 1) {
        int k = 0;
        for (int i = 0; src[i] != '\\0'; i++) {
            if (src[i] >= 'A' && src[i] <= 'Z') dest[k++] = src[i];
        }
        dest[k] = '\\0';
        if (k == 0) printf("EMPTY\\n");
        else printf("%s\\n", dest);
    }
    return 0;
}
`,
          solutionExplanation:
            "Strings printed with %s MUST end with '\\0'. Always write out[k] = '\\0' after filling letters into a character array."
        },
        {
          id: "esc-u3-t3-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t3",
          topicTitle: "Character Arrays and Strings",
          title: "Case-Sensitive Two-Pointer String Palindrome Check",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Check if input word S reads the same forward and backward using two symmetric indices `left = 0` and `right = strlen(s) - 1`. Print `PALINDROME` or `NOT_PALINDROME`.",
          inputFormat: "Single word S.",
          outputFormat: "PALINDROME or NOT_PALINDROME",
          examples: [
            { input: "level", output: "PALINDROME" },
            { input: "hello", output: "NOT_PALINDROME" }
          ],
          constraints: ["1 <= len(S) <= 100"],
          starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char s[101];
    scanf("%100s", s);
    // Compare s[l] vs s[r] moving inward
    
    return 0;
}
`,
          defaultInput: "level",
          testCases: [
            { id: "tc-u3-t3-q3-1", label: "level", stdin: "level", expectedStdout: "PALINDROME" },
            { id: "tc-u3-t3-q3-2", label: "hello", stdin: "hello", expectedStdout: "NOT_PALINDROME" },
            { id: "tc-u3-t3-q3-3", label: "Single Char", stdin: "a", expectedStdout: "PALINDROME" }
          ],
          hints: ["Set `int ok = 1; while (l < r) { if (s[l] != s[r]) { ok = 0; break; } l++; r--; }`."],
          sampleSolution: `#include <stdio.h>
#include <string.h>

int main() {
    char s[101];
    if (scanf("%100s", s) == 1) {
        int l = 0, r = (int)strlen(s) - 1, ok = 1;
        while (l < r) {
            if (s[l] != s[r]) { ok = 0; break; }
            l++;
            r--;
        }
        printf("%s\\n", ok ? "PALINDROME" : "NOT_PALINDROME");
    }
    return 0;
}
`,
          solutionExplanation:
            "Compare the first and last letters, then move left forward and right backward toward the center. If any pair differs, it is not a palindrome."
        },
        {
          id: "esc-u3-t3-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t3",
          topicTitle: "Character Arrays and Strings",
          title: "Compare String Equality Using strcmp() Properly",
          questionType: "output-prediction",
          difficulty: "Intermediate",
          problemDescription:
            "In C, `str1 == str2` compares MEMORY ADDRESSES, NOT string characters! Read two strings `a` and `b` and compare them lexicographically via `strcmp(a, b)` from `<string.h>`: print `EQUAL` (`0`), `FIRST_SMALLER` (`< 0`), or `FIRST_LARGER` (`> 0`).",
          inputFormat: "Two strings a and b.",
          outputFormat: "EQUAL, FIRST_SMALLER, or FIRST_LARGER",
          examples: [{ input: "apple banana", output: "FIRST_SMALLER" }],
          constraints: ["Strings <= 50 chars without spaces"],
          starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char a[51], b[51];
    scanf("%50s %50s", a, b);
    // Use strcmp(a, b) instead of ==
    
    return 0;
}
`,
          defaultInput: "apple banana",
          testCases: [
            { id: "tc-u3-t3-q4-1", label: "apple < banana", stdin: "apple banana", expectedStdout: "FIRST_SMALLER" },
            { id: "tc-u3-t3-q4-2", label: "Same Word", stdin: "kre8 kre8", expectedStdout: "EQUAL" },
            { id: "tc-u3-t3-q4-3", label: "zebra > cat", stdin: "zebra cat", expectedStdout: "FIRST_LARGER" }
          ],
          hints: ["`int cmp = strcmp(a, b);` returns `0` when equal, negative if `a` precedes `b` alphabetically."],
          sampleSolution: `#include <stdio.h>
#include <string.h>

int main() {
    char a[51], b[51];
    if (scanf("%50s %50s", a, b) == 2) {
        int cmp = strcmp(a, b);
        if (cmp == 0) printf("EQUAL\\n");
        else if (cmp < 0) printf("FIRST_SMALLER\\n");
        else printf("FIRST_LARGER\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Use strcmp(a, b) instead of a == b to compare string contents. It returns 0 when both strings match completely."
        },
        {
          id: "esc-u3-t3-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t3",
          topicTitle: "Character Arrays and Strings",
          title: "Lowercase Password Strength Character Audit",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Audit a candidate password word `pw` against 3 security rules: length >= 8, contains >= 1 digit (`0-9`), and contains >= 1 uppercase letter (`A-Z`). Print `STRONG` if all 3 rules pass, else `WEAK`.",
          inputFormat: "Single password string pw (no spaces).",
          outputFormat: "STRONG or WEAK",
          examples: [
            { input: "Kre8ech2026", output: "STRONG" },
            { input: "password123", output: "WEAK" }
          ],
          constraints: ["1 <= len(pw) <= 100"],
          starterCode: `#include <stdio.h>
#include <string.h>

int main() {
    char pw[101];
    scanf("%100s", pw);
    // Track hasDigit, hasUpper, and len >= 8
    
    return 0;
}
`,
          defaultInput: "Kre8ech2026",
          testCases: [
            { id: "tc-u3-t3-q5-1", label: "Strong Password", stdin: "Kre8ech2026", expectedStdout: "STRONG" },
            { id: "tc-u3-t3-q5-2", label: "No Uppercase", stdin: "password123", expectedStdout: "WEAK" },
            { id: "tc-u3-t3-q5-3", label: "Too Short", stdin: "K8ec", expectedStdout: "WEAK" }
          ],
          hints: ["Check length via `strlen(pw) >= 8` and scan characters for `'0'..'9'` and `'A'..'Z'`."],
          sampleSolution: `#include <stdio.h>
#include <string.h>

int main() {
    char pw[101];
    if (scanf("%100s", pw) == 1) {
        int len = (int)strlen(pw), hasDigit = 0, hasUpper = 0;
        for (int i = 0; i < len; i++) {
            if (pw[i] >= '0' && pw[i] <= '9') hasDigit = 1;
            if (pw[i] >= 'A' && pw[i] <= 'Z') hasUpper = 1;
        }
        printf("%s\\n", (len >= 8 && hasDigit && hasUpper) ? "STRONG" : "WEAK");
    }
    return 0;
}
`,
          solutionExplanation:
            "Check every character of the password one by one to make sure its length is enough and it contains both letters and digits."
        }
      ]
    },

    // =========================================================================
    // TOPIC 4: Arrays with Pointers (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t4",
      topicNumber: 4,
      title: "Arrays with Pointers",
      summary:
        "Array-to-pointer decay (`arr == &arr[0]`), pointer arithmetic `*(arr + i)`, pointer stride across `int` bytes, and array traversal via moving pointers.",
      questions: [
        {
          id: "esc-u3-t4-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t4",
          topicTitle: "Arrays with Pointers",
          title: "Access Array Elements Using Pointer Arithmetic",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Read N integers into `arr` and assign `int *p = arr;`. Print the first element `*p`, middle/last element `*(p + n - 1)`, and their sum strictly WITHOUT using square brackets `[]` after input reading.",
          inputFormat: "Line 1: N\nLine 2: N integers.",
          outputFormat: "First=<v> Last=<v> Sum=<first+last>",
          examples: [{ input: "4\n10 20 30 45", output: "First=10 Last=45 Sum=55" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);
    int *p = arr;
    // Use *p and *(p + n - 1)
    
    return 0;
}
`,
          defaultInput: "4\n10 20 30 45",
          testCases: [
            { id: "tc-u3-t4-q1-1", label: "4 Items", stdin: "4\n10 20 30 45", expectedStdout: "First=10 Last=45 Sum=55" },
            { id: "tc-u3-t4-q1-2", label: "Single Item", stdin: "1\n7", expectedStdout: "First=7 Last=7 Sum=14" }
          ],
          hints: ["`arr[i]` is syntactic sugar for `*(arr + i)` in C!"],
          sampleSolution: `// Adding an offset to a pointer *(p + k) jumps directly to element k. Read the first (*p) and last (*(p + n - 1)) elements cleanly.
#include <stdio.h>

int main() {
    int n, arr[100];
    // Read input values
    if (scanf("%d", &n) == 1 && n > 0) {
        for (int i = 0; i < n; i++) scanf("%d", arr + i);
        int *p = arr;
        int first = *p;
        int last = *(p + n - 1);
        printf("First=%d Last=%d Sum=%d\\n", first, last, first + last);
    }
    return 0;
}
`,
          solutionExplanation:
            "Adding an offset to a pointer *(p + k) jumps directly to element k. Read the first (*p) and last (*(p + n - 1)) elements cleanly."
        },
        {
          id: "esc-u3-t4-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t4",
          topicTitle: "Arrays with Pointers",
          title: "Predict Pointer Subtraction Distance (ptr2 - ptr1)",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Subtracting two pointers into the same array returns the ELEMENT distance (`(long)(endPtr - startPtr)`), NOT raw bytes! Given N items, set `int *start = arr;` and advance `int *cur = arr;` until finding key `K` (guaranteed in array), then output element index `cur - start`.",
          inputFormat: "Line 1: N K\nLine 2: N integers.",
          outputFormat: "IndexByPtrDiff=<diff>",
          examples: [{ input: "5 40\n10 20 30 40 50", output: "IndexByPtrDiff=3" }],
          constraints: ["1 <= N <= 100", "K exists in array"],
          starterCode: `#include <stdio.h>

int main() {
    int n, k, arr[100];
    scanf("%d %d", &n, &k);
    for (int i = 0; i < n; i++) scanf("%d", arr + i);
    int *start = arr, *cur = arr;
    // Advance cur while *cur != k, then print (long)(cur - start)
    
    return 0;
}
`,
          defaultInput: "5 40\n10 20 30 40 50",
          testCases: [
            { id: "tc-u3-t4-q2-1", label: "At Index 3", stdin: "5 40\n10 20 30 40 50", expectedStdout: "IndexByPtrDiff=3" },
            { id: "tc-u3-t4-q2-2", label: "At Index 0", stdin: "3 10\n10 20 30", expectedStdout: "IndexByPtrDiff=0" }
          ],
          hints: ["Pointer difference has type `ptrdiff_t`; cast `(long)(cur - start)` and print with `%ld`."],
          sampleSolution: `// Subtracting two pointers into the same array (p2 - p1) tells you how many elements apart they are, not raw bytes.
#include <stdio.h>

int main() {
    int n, k, arr[100];
    // Read input values
    if (scanf("%d %d", &n, &k) == 2) {
        for (int i = 0; i < n; i++) scanf("%d", arr + i);
        int *start = arr, *cur = arr;
        while (cur < arr + n && *cur != k) cur++;
        printf("IndexByPtrDiff=%ld\\n", (long)(cur - start));
    }
    return 0;
}
`,
          solutionExplanation:
            "Subtracting two pointers into the same array (p2 - p1) tells you how many elements apart they are, not raw bytes."
        },
        {
          id: "esc-u3-t4-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t4",
          topicTitle: "Arrays with Pointers",
          title: "Fix Uninitialized Dangling Pointer Dereference",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "The starter code declares `int *ptr;` without pointing it to `arr` before walking the array (`*ptr`), risking Segmentation Fault! Initialize `ptr = arr` cleanly so it computes the sum of all N array elements.",
          inputFormat: "Line 1: N\nLine 2: N integers.",
          outputFormat: "PtrSum=<sum>",
          examples: [{ input: "4\n3 6 9 12", output: "PtrSum=30" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    int n, arr[100], sum = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    int *ptr; // BUG: wild uninitialized pointer! Must point to arr
    for (int i = 0; i < n; i++) {
        sum += *ptr;
        ptr++;
    }
    printf("PtrSum=%d\\n", sum);
    return 0;
}
`,
          defaultInput: "4\n3 6 9 12",
          testCases: [
            { id: "tc-u3-t4-q3-1", label: "4 Items", stdin: "4\n3 6 9 12", expectedStdout: "PtrSum=30" },
            { id: "tc-u3-t4-q3-2", label: "Negative Mix", stdin: "3\n-5 10 2", expectedStdout: "PtrSum=7" }
          ],
          hints: ["Initialize `int *ptr = arr;`."],
          sampleSolution: `#include <stdio.h>

int main() {
    int n, arr[100], sum = 0;
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        int *ptr = arr;
        for (int i = 0; i < n; i++) {
            sum += *ptr;
            ptr++;
        }
        printf("PtrSum=%d\\n", sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "Always point a pointer to a valid array or variable (like int *ptr = arr;) before using *ptr to read memory."
        },
        {
          id: "esc-u3-t4-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t4",
          topicTitle: "Arrays with Pointers",
          title: "Pointer-Based String Copy Without strcpy()",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Copy a string from `src` into `dest` strictly using `char *s = src, *d = dest;` pointer dereferencing (`while ((*d++ = *s++) != '\\0');`), then print `dest`.",
          inputFormat: "Single word string S.",
          outputFormat: "Copied=<dest>",
          examples: [{ input: "PointerCopy", output: "Copied=PointerCopy" }],
          constraints: ["1 <= len(S) <= 100"],
          starterCode: `#include <stdio.h>

int main() {
    char src[101], dest[101];
    scanf("%100s", src);
    char *s = src, *d = dest;
    // Copy characters + '\\0' via *d++ = *s++
    
    printf("Copied=%s\\n", dest);
    return 0;
}
`,
          defaultInput: "PointerCopy",
          testCases: [
            { id: "tc-u3-t4-q4-1", label: "PointerCopy", stdin: "PointerCopy", expectedStdout: "Copied=PointerCopy" },
            { id: "tc-u3-t4-q4-2", label: "Single Char", stdin: "Z", expectedStdout: "Copied=Z" }
          ],
          hints: ["`while ((*d++ = *s++) != '\\0') ;` copies `'\\0'` too before terminating!"],
          sampleSolution: `#include <stdio.h>

int main() {
    char src[101], dest[101];
    if (scanf("%100s", src) == 1) {
        char *s = src, *d = dest;
        while ((*d++ = *s++) != '\\0') ;
        printf("Copied=%s\\n", dest);
    }
    return 0;
}
`,
          solutionExplanation:
            "Copy characters one by one from source pointer *s into destination pointer *d until you copy the ending '\\0' character."
        },
        {
          id: "esc-u3-t4-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t4",
          topicTitle: "Arrays with Pointers",
          title: "Array of String Pointers Week-Day Lookup",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Declare an array of 7 read-only string pointers: `const char *days[] = {\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"};`. Given `d` (`1..7`), output the matching day via `days[d - 1]` (or `INVALID` otherwise).",
          inputFormat: "Integer day index D.",
          outputFormat: "3-letter day name or INVALID",
          examples: [{ input: "5", output: "Fri" }],
          constraints: ["-10 <= D <= 20"],
          starterCode: `#include <stdio.h>

int main() {
    const char *days[] = {"Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"};
    int d;
    scanf("%d", &d);
    // Validate 1 <= d <= 7 and print days[d - 1]
    
    return 0;
}
`,
          defaultInput: "5",
          testCases: [
            { id: "tc-u3-t4-q5-1", label: "Day 5 -> Fri", stdin: "5", expectedStdout: "Fri" },
            { id: "tc-u3-t4-q5-2", label: "Invalid 9", stdin: "9", expectedStdout: "INVALID" }
          ],
          hints: ["Check `if (d >= 1 && d <= 7) printf(\"%s\\n\", days[d - 1]);`."],
          sampleSolution: `#include <stdio.h>

int main() {
    const char *days[] = {"Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"};
    int d;
    if (scanf("%d", &d) == 1) {
        if (d >= 1 && d <= 7) printf("%s\\n", days[d - 1]);
        else printf("INVALID\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "An array of string pointers const char *days[] holds ready-made day names so day 1..7 prints cleanly by index."
        }
      ]
    },

    // =========================================================================
    // TOPIC 5: Functions and Built-in Libraries (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t5",
      topicNumber: 5,
      title: "Functions and Built-in Libraries",
      summary:
        "Function prototypes, modular return values, and standard library helpers from `<math.h>` (`pow`, `sqrt`, `ceil`, `floor`), `<ctype.h>` (`toupper`, `isdigit`), and `<stdlib.h>` (`abs`).",
      questions: [
        {
          id: "esc-u3-t5-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t5",
          topicTitle: "Functions and Built-in Libraries",
          title: "Write a Modular Power Function Without Side Effects",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Implement `long long intPow(int base, int exp)` (`exp >= 0`) returning `base^exp` cleanly, then call it from `main()`.",
          inputFormat: "Two integers base and exp.",
          outputFormat: "Single integer result.",
          examples: [{ input: "2 10", output: "1024" }],
          constraints: ["0 <= exp <= 20", "-10 <= base <= 10"],
          starterCode: `#include <stdio.h>

long long intPow(int base, int exp) {
    // Multiply base exp times
    return 1;
}

int main() {
    int b, e;
    scanf("%d %d", &b, &e);
    printf("%lld\\n", intPow(b, e));
    return 0;
}
`,
          defaultInput: "2 10",
          testCases: [
            { id: "tc-u3-t5-q1-1", label: "2^10", stdin: "2 10", expectedStdout: "1024" },
            { id: "tc-u3-t5-q1-2", label: "Anything^0", stdin: "9 0", expectedStdout: "1" }
          ],
          hints: ["Initialize `long long res = 1; for (int i = 0; i < exp; i++) res *= base;`."],
          sampleSolution: `// Write a simple helper function that multiplies base by itself exp times inside a loop so whole-number answers stay exact.
#include <stdio.h>

long long intPow(int base, int exp) {
    long long res = 1;
    for (int i = 0; i < exp; i++) res *= base;
    return res;
}

int main() {
    int b, e;
    // Read input values
    if (scanf("%d %d", &b, &e) == 2) {
        printf("%lld\\n", intPow(b, e));
    }
    return 0;
}
`,
          solutionExplanation:
            "Write a simple helper function that multiplies base by itself exp times inside a loop so whole-number answers stay exact."
        },
        {
          id: "esc-u3-t5-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t5",
          topicTitle: "Functions and Built-in Libraries",
          title: "Use <ctype.h> Character Helpers Safely",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Use `<ctype.h>` built-in functions (`isalpha`, `isdigit`, `toupper`) to process input word S: convert letters to UPPERCASE, leave digits unchanged, and count how many letters vs digits appeared.",
          inputFormat: "Single token S.",
          outputFormat: "Upper=<converted> Alpha=<cnt> Digits=<cnt>",
          examples: [{ input: "Kre8ech", output: "Upper=KRE8ECH Alpha=6 Digits=1" }],
          constraints: ["1 <= len(S) <= 50"],
          starterCode: `#include <stdio.h>
#include <ctype.h>

int main() {
    char s[51];
    scanf("%50s", s);
    // Count alpha/digits and transform letters with toupper((unsigned char)s[i])
    
    return 0;
}
`,
          defaultInput: "Kre8ech",
          testCases: [
            { id: "tc-u3-t5-q2-1", label: "Kre8ech", stdin: "Kre8ech", expectedStdout: "Upper=KRE8ECH Alpha=6 Digits=1" },
            { id: "tc-u3-t5-q2-2", label: "CS101", stdin: "cs101", expectedStdout: "Upper=CS101 Alpha=2 Digits=3" }
          ],
          hints: ["Always cast `(unsigned char)s[i]` when passing `char` to `<ctype.h>` functions!"],
          sampleSolution: `// Helper functions in <ctype.h> like toupper(), isalpha(), and isdigit() safely convert letters and count characters.
#include <stdio.h>
#include <ctype.h>

int main() {
    char s[51];
    // Read input values
    if (scanf("%50s", s) == 1) {
        int alpha = 0, digits = 0;
        for (int i = 0; s[i] != '\\0'; i++) {
            unsigned char c = (unsigned char)s[i];
            if (isalpha(c)) alpha++;
            else if (isdigit(c)) digits++;
            s[i] = (char)toupper(c);
        }
        printf("Upper=%s Alpha=%d Digits=%d\\n", s, alpha, digits);
    }
    return 0;
}
`,
          solutionExplanation:
            "Helper functions in <ctype.h> like toupper(), isalpha(), and isdigit() safely convert letters and count characters."
        },
        {
          id: "esc-u3-t5-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t5",
          topicTitle: "Functions and Built-in Libraries",
          title: "Fix Implicit Return-Type & Void Mismatch Error",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "The helper `computeSum` is mistakenly declared as `void` even though `main()` assigns `int total = computeSum(a, b);` and `computeSum` attempts `return a + b;`! Fix the return type in BOTH prototype and definition.",
          inputFormat: "Two integers a and b.",
          outputFormat: "Total=<a + b>",
          examples: [{ input: "14 26", output: "Total=40" }],
          constraints: ["-10000 <= a, b <= 10000"],
          starterCode: `#include <stdio.h>

void computeSum(int a, int b) { // BUG: declared void instead of int!
    return a + b;
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    int total = computeSum(a, b);
    printf("Total=%d\\n", total);
    return 0;
}
`,
          defaultInput: "14 26",
          testCases: [
            { id: "tc-u3-t5-q3-1", label: "14 + 26", stdin: "14 26", expectedStdout: "Total=40" },
            { id: "tc-u3-t5-q3-2", label: "-5 + 8", stdin: "-5 8", expectedStdout: "Total=3" }
          ],
          hints: ["Change `void computeSum(...)` to `int computeSum(...)`."],
          sampleSolution: `#include <stdio.h>

int computeSum(int a, int b) {
    return a + b;
}

int main() {
    int a, b;
    if (scanf("%d %d", &a, &b) == 2) {
        int total = computeSum(a, b);
        printf("Total=%d\\n", total);
    }
    return 0;
}
`,
          solutionExplanation:
            "A void function cannot return a number to main(). Change void to int so return a + b works properly."
        },
        {
          id: "esc-u3-t5-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t5",
          topicTitle: "Functions and Built-in Libraries",
          title: "Use <math.h> ceil(), floor(), and <stdlib.h> abs()",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Given a positive decimal `x` (e.g. `4.3`) and signed integer `d` (e.g. `-12`), use `floor(x)`, `ceil(x)` from `<math.h>` and `abs(d)` from `<stdlib.h>` to print `Floor=4 Ceil=5 Abs=12`.",
          inputFormat: "double x, int d.",
          outputFormat: "Floor=<int> Ceil=<int> Abs=<int>",
          examples: [{ input: "4.3 -12", output: "Floor=4 Ceil=5 Abs=12" }],
          constraints: ["0.0 <= x <= 1000.0"],
          starterCode: `#include <stdio.h>
#include <math.h>
#include <stdlib.h>

int main() {
    double x;
    int d;
    scanf("%lf %d", &x, &d);
    // Print floor(x), ceil(x), and abs(d)
    
    return 0;
}
`,
          defaultInput: "4.3 -12",
          testCases: [
            { id: "tc-u3-t5-q4-1", label: "4.3 and -12", stdin: "4.3 -12", expectedStdout: "Floor=4 Ceil=5 Abs=12" },
            { id: "tc-u3-t5-q4-2", label: "Exact Integer 7.0", stdin: "7.0 5", expectedStdout: "Floor=7 Ceil=7 Abs=5" }
          ],
          hints: ["Cast `(int)floor(x)` or format with `%.0f`."],
          sampleSolution: `#include <stdio.h>
#include <math.h>
#include <stdlib.h>

int main() {
    double x;
    int d;
    if (scanf("%lf %d", &x, &d) == 2) {
        printf("Floor=%.0f Ceil=%.0f Abs=%d\\n", floor(x), ceil(x), abs(d));
    }
    return 0;
}
`,
          solutionExplanation:
            "floor() rounds down, ceil() rounds up, and abs() drops any minus sign to give a positive integer."
        },
        {
          id: "esc-u3-t5-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t5",
          topicTitle: "Functions and Built-in Libraries",
          title: "Euclidean 2D Distance Function Between Campus Buildings",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Write `double distance2D(double x1, double y1, double x2, double y2)` returning `sqrt(dx*dx + dy*dy)` using `<math.h>`. Compute exact distance between two GPS grid coordinates `(x1, y1)` and `(x2, y2)` to 2 decimals.",
          inputFormat: "Four doubles x1 y1 x2 y2.",
          outputFormat: "Dist=<2 decimals>",
          examples: [{ input: "0 0 3 4", output: "Dist=5.00" }],
          constraints: ["Coordinates within [-10000, 10000]"],
          starterCode: `#include <stdio.h>
#include <math.h>

double distance2D(double x1, double y1, double x2, double y2) {
    // Return sqrt((x2-x1)^2 + (y2-y1)^2)
    return 0.0;
}

int main() {
    double x1, y1, x2, y2;
    scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2);
    printf("Dist=%.2f\\n", distance2D(x1, y1, x2, y2));
    return 0;
}
`,
          defaultInput: "0 0 3 4",
          testCases: [
            { id: "tc-u3-t5-q5-1", label: "3-4-5 Triangle", stdin: "0 0 3 4", expectedStdout: "Dist=5.00" },
            { id: "tc-u3-t5-q5-2", label: "Same Point", stdin: "2 5 2 5", expectedStdout: "Dist=0.00" }
          ],
          hints: ["Compute `double dx = x2 - x1, dy = y2 - y1; return sqrt(dx * dx + dy * dy);`."],
          sampleSolution: `#include <stdio.h>
#include <math.h>

double distance2D(double x1, double y1, double x2, double y2) {
    double dx = x2 - x1;
    double dy = y2 - y1;
    return sqrt(dx * dx + dy * dy);
}

int main() {
    double x1, y1, x2, y2;
    if (scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2) == 4) {
        printf("Dist=%.2f\\n", distance2D(x1, y1, x2, y2));
    }
    return 0;
}
`,
          solutionExplanation:
            "Compute dx = x2 - x1 and dy = y2 - y1, then pass dx*dx + dy*dy into sqrt() inside a clean helper function."
        }
      ]
    },

    // =========================================================================
    // TOPIC 6: Parameter Passing in Functions (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t6",
      topicNumber: 6,
      title: "Parameter Passing in Functions",
      summary:
        "Formal vs actual parameters, parameter type conversion rules on function entry, evaluation order warnings, and multi-parameter design.",
      questions: [
        {
          id: "esc-u3-t6-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t6",
          topicTitle: "Parameter Passing in Functions",
          title: "Formal vs Actual Arguments: Multi-Arg Rectangle Helper",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Write `int rectArea(int length, int breadth)` taking two formal parameters and returning area (`length * breadth`), plus `int rectPerim(int length, int breadth)` returning `2 * (length + breadth)`. Call both from `main()` using actual inputs `L` and `B`.",
          inputFormat: "Two positive integers L and B.",
          outputFormat: "Area=<area> Perim=<perim>",
          examples: [{ input: "6 4", output: "Area=24 Perim=20" }],
          constraints: ["1 <= L, B <= 10000"],
          starterCode: `#include <stdio.h>

int rectArea(int length, int breadth) { return 0; }
int rectPerim(int length, int breadth) { return 0; }

int main() {
    int l, b;
    scanf("%d %d", &l, &b);
    printf("Area=%d Perim=%d\\n", rectArea(l, b), rectPerim(l, b));
    return 0;
}
`,
          defaultInput: "6 4",
          testCases: [
            { id: "tc-u3-t6-q1-1", label: "6 x 4", stdin: "6 4", expectedStdout: "Area=24 Perim=20" },
            { id: "tc-u3-t6-q1-2", label: "Square 5 x 5", stdin: "5 5", expectedStdout: "Area=25 Perim=20" }
          ],
          hints: ["Parameters match strictly by position (`l` binds to `length`, `b` binds to `breadth`)."],
          sampleSolution: `// Arguments passed to a function get copied into its parameters in the same order. Compute both area and perimeter cleanly.
#include <stdio.h>

int rectArea(int length, int breadth) {
    return length * breadth;
}

int rectPerim(int length, int breadth) {
    return 2 * (length + breadth);
}

int main() {
    int l, b;
    // Read input values
    if (scanf("%d %d", &l, &b) == 2) {
        printf("Area=%d Perim=%d\\n", rectArea(l, b), rectPerim(l, b));
    }
    return 0;
}
`,
          solutionExplanation:
            "Arguments passed to a function get copied into its parameters in the same order. Compute both area and perimeter cleanly."
        },
        {
          id: "esc-u3-t6-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t6",
          topicTitle: "Parameter Passing in Functions",
          title: "Fix Parameter Order Swapped Mismatch Bug",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "Look at `divideExact(int numerator, int denominator)`—the caller accidentally passed `(den, num)` in reversed order (`divideExact(b, a)` instead of `(a, b)`)! Fix the actual argument passing order so `a / b` computes accurately.",
          inputFormat: "Two integers a (numerator) and b (denominator != 0).",
          outputFormat: "Quotient=<a/b to 2 decimals>",
          examples: [{ input: "10 4", output: "Quotient=2.50" }],
          constraints: ["b != 0"],
          starterCode: `#include <stdio.h>

double divideExact(int numerator, int denominator) {
    return (double)numerator / denominator;
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    // BUG: actual parameters passed in swapped order!
    printf("Quotient=%.2f\\n", divideExact(b, a));
    return 0;
}
`,
          defaultInput: "10 4",
          testCases: [
            { id: "tc-u3-t6-q2-1", label: "10 / 4", stdin: "10 4", expectedStdout: "Quotient=2.50" },
            { id: "tc-u3-t6-q2-2", label: "9 / 2", stdin: "9 2", expectedStdout: "Quotient=4.50" }
          ],
          hints: ["Pass `divideExact(a, b)` cleanly."],
          sampleSolution: `// C matches arguments by their position in the list. Passing (b, a) instead of (a, b) accidentally divides the wrong way around.
#include <stdio.h>

double divideExact(int numerator, int denominator) {
    return (double)numerator / denominator;
}

int main() {
    int a, b;
    // Read input values
    if (scanf("%d %d", &a, &b) == 2 && b != 0) {
        printf("Quotient=%.2f\\n", divideExact(a, b));
    }
    return 0;
}
`,
          solutionExplanation:
            "C matches arguments by their position in the list. Passing (b, a) instead of (a, b) accidentally divides the wrong way around."
        },
        {
          id: "esc-u3-t6-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t6",
          topicTitle: "Parameter Passing in Functions",
          title: "Implicit Argument Coercion to Formal Parameter Types",
          questionType: "output-prediction",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "When a `double` value (e.g. `7.95`) is passed to `int takeInt(int x)`, C implicitly truncates it to `int` (`7`) upon entering `takeInt`! Implement `int takeInt(int x)` returning `x * 2` and `double takeDouble(double y)` returning `y * 2`, call both with input `val`, and observe the difference.",
          inputFormat: "Double val.",
          outputFormat: "AsInt=<int> AsDouble=<2 decimals>",
          examples: [{ input: "7.95", output: "AsInt=14 AsDouble=15.90" }],
          constraints: ["0.0 <= val <= 1000.0"],
          starterCode: `#include <stdio.h>

int takeInt(int x) { return x * 2; }
double takeDouble(double y) { return y * 2; }

int main() {
    double val;
    scanf("%lf", &val);
    // Call takeInt((int)val) and takeDouble(val)
    
    return 0;
}
`,
          defaultInput: "7.95",
          testCases: [
            { id: "tc-u3-t6-q3-1", label: "7.95", stdin: "7.95", expectedStdout: "AsInt=14 AsDouble=15.90" },
            { id: "tc-u3-t6-q3-2", label: "3.5", stdin: "3.5", expectedStdout: "AsInt=6 AsDouble=7.00" }
          ],
          hints: ["Print `printf(\"AsInt=%d AsDouble=%.2f\\n\", takeInt((int)val), takeDouble(val));`."],
          sampleSolution: `#include <stdio.h>

int takeInt(int x) { return x * 2; }
double takeDouble(double y) { return y * 2; }

int main() {
    double val;
    if (scanf("%lf", &val) == 1) {
        printf("AsInt=%d AsDouble=%.2f\\n", takeInt((int)val), takeDouble(val));
    }
    return 0;
}
`,
          solutionExplanation:
            "When a function expects an int or double, C converts your passed value to match the parameter type shown in the function signature."
        },
        {
          id: "esc-u3-t6-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t6",
          topicTitle: "Parameter Passing in Functions",
          title: "Compose Helper Functions via Multi-Result Output Params",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Write `void splitSeconds(int totalSec, int *hrs, int *mins, int *secs)` using output pointer parameters so `main()` receives hours, remaining minutes, and remaining seconds cleanly from one function call.",
          inputFormat: "Non-negative integer totalSec.",
          outputFormat: "HH:MM:SS formatted with 2 zero-padded digits each (%02d:%02d:%02d)",
          examples: [{ input: "3665", output: "01:01:05" }],
          constraints: ["0 <= totalSec <= 864000"],
          starterCode: `#include <stdio.h>

void splitSeconds(int totalSec, int *hrs, int *mins, int *secs) {
    // Store hours, mins, secs via pointers
}

int main() {
    int total, h = 0, m = 0, s = 0;
    scanf("%d", &total);
    splitSeconds(total, &h, &m, &s);
    printf("%02d:%02d:%02d\\n", h, m, s);
    return 0;
}
`,
          defaultInput: "3665",
          testCases: [
            { id: "tc-u3-t6-q4-1", label: "3665s -> 01:01:05", stdin: "3665", expectedStdout: "01:01:05" },
            { id: "tc-u3-t6-q4-2", label: "59s -> 00:00:59", stdin: "59", expectedStdout: "00:00:59" }
          ],
          hints: ["`*hrs = totalSec / 3600; *mins = (totalSec % 3600) / 60; *secs = totalSec % 60;`."],
          sampleSolution: `#include <stdio.h>

void splitSeconds(int totalSec, int *hrs, int *mins, int *secs) {
    *hrs = totalSec / 3600;
    *mins = (totalSec % 3600) / 60;
    *secs = totalSec % 60;
}

int main() {
    int total, h = 0, m = 0, s = 0;
    if (scanf("%d", &total) == 1) {
        splitSeconds(total, &h, &m, &s);
        printf("%02d:%02d:%02d\\n", h, m, s);
    }
    return 0;
}
`,
          solutionExplanation:
            "Because C functions return one value directly, passing pointers lets a helper fill hours, minutes, and seconds all at once."
        },
        {
          id: "esc-u3-t6-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t6",
          topicTitle: "Parameter Passing in Functions",
          title: "Salary Payroll Deductions Helper Pipeline",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Implement `double computeNetSalary(double basic, double hraPct, double taxPct)`: gross = `basic * (1 + hraPct/100.0)`, net = `gross * (1 - taxPct/100.0)`. Pass inputs to `computeNetSalary` and print result to 2 decimal places.",
          inputFormat: "Three doubles: basic hraPct taxPct.",
          outputFormat: "Net=<2 decimals>",
          examples: [{ input: "10000 20 10", output: "Net=10800.00" }],
          constraints: ["0 <= basic <= 1000000"],
          starterCode: `#include <stdio.h>

double computeNetSalary(double basic, double hraPct, double taxPct) {
    // Return net after adding HRA% and deducting Tax%
    return 0.0;
}

int main() {
    double b, h, t;
    scanf("%lf %lf %lf", &b, &h, &t);
    printf("Net=%.2f\\n", computeNetSalary(b, h, t));
    return 0;
}
`,
          defaultInput: "10000 20 10",
          testCases: [
            { id: "tc-u3-t6-q5-1", label: "10000 +20% -10%", stdin: "10000 20 10", expectedStdout: "Net=10800.00" },
            { id: "tc-u3-t6-q5-2", label: "Zero Tax", stdin: "25000 10 0", expectedStdout: "Net=27500.00" }
          ],
          hints: ["`double gross = basic * (1.0 + hraPct / 100.0); return gross * (1.0 - taxPct / 100.0);`."],
          sampleSolution: `#include <stdio.h>

double computeNetSalary(double basic, double hraPct, double taxPct) {
    double gross = basic * (1.0 + hraPct / 100.0);
    return gross * (1.0 - taxPct / 100.0);
}

int main() {
    double b, h, t;
    if (scanf("%lf %lf %lf", &b, &h, &t) == 3) {
        printf("Net=%.2f\\n", computeNetSalary(b, h, t));
    }
    return 0;
}
`,
          solutionExplanation:
            "Breaking tax and deduction steps into a clean helper function keeps salary calculations easy to read and check."
        }
      ]
    },

    // =========================================================================
    // TOPIC 7: Call by Value (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t7",
      topicNumber: 7,
      title: "Call by Value",
      summary:
        "How passing variables by value copies arguments onto a private stack frame, leaving caller originals isolated and immutable.",
      questions: [
        {
          id: "esc-u3-t7-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t7",
          topicTitle: "Call by Value",
          title: "Verify Caller Variable Isolation Under Call by Value",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Inside `int doubleCopy(int x)`, double `x = x * 2` and return it. In `main()`, read `orig`, print both `doubleCopy(orig)` and `orig` afterward to confirm `orig` remained untouched!",
          inputFormat: "Integer orig.",
          outputFormat: "Returned=<2*orig> CallerOrig=<orig>",
          examples: [{ input: "15", output: "Returned=30 CallerOrig=15" }],
          constraints: ["-10000 <= orig <= 10000"],
          starterCode: `#include <stdio.h>

int doubleCopy(int x) {
    x = x * 2;
    return x;
}

int main() {
    int orig;
    scanf("%d", &orig);
    // Call doubleCopy(orig) and print returned value + unchanged orig
    
    return 0;
}
`,
          defaultInput: "15",
          testCases: [
            { id: "tc-u3-t7-q1-1", label: "Orig 15", stdin: "15", expectedStdout: "Returned=30 CallerOrig=15" },
            { id: "tc-u3-t7-q1-2", label: "Negative -8", stdin: "-8", expectedStdout: "Returned=-16 CallerOrig=-8" }
          ],
          hints: ["`int res = doubleCopy(orig); printf(\"Returned=%d CallerOrig=%d\\n\", res, orig);`."],
          sampleSolution: `// In Call by Value, the function gets only a copy of orig. Changing that copy never alters orig inside main().
#include <stdio.h>

int doubleCopy(int x) {
    x = x * 2;
    return x;
}

int main() {
    int orig;
    // Read input values
    if (scanf("%d", &orig) == 1) {
        int res = doubleCopy(orig);
        printf("Returned=%d CallerOrig=%d\\n", res, orig);
    }
    return 0;
}
`,
          solutionExplanation:
            "In Call by Value, the function gets only a copy of orig. Changing that copy never alters orig inside main()."
        },
        {
          id: "esc-u3-t7-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t7",
          topicTitle: "Call by Value",
          title: "Predict Failed Swap Under Call by Value",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "`void trySwapByVal(int a, int b)` swaps ONLY its local copies `a` and `b` and does not affect `main`'s `x` and `y`! Call `trySwapByVal(x, y)` and print `x` and `y` in `main()` to demonstrate why Call by Value cannot swap caller variables.",
          inputFormat: "Two integers x and y.",
          outputFormat: "InsideAfterSwap=<y> <x> Caller=<x> <y>",
          examples: [{ input: "10 99", output: "Inside=<99,10> Caller=<10,99>" }],
          constraints: ["Match exact format: Inside=<%d,%d> Caller=<%d,%d>"],
          starterCode: `#include <stdio.h>

void trySwapByVal(int a, int b) {
    int tmp = a;
    a = b;
    b = tmp;
    printf("Inside=<%d,%d> ", a, b);
}

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    trySwapByVal(x, y);
    // Print Caller=<%d,%d>\\n showing x and y unchanged!
    
    return 0;
}
`,
          defaultInput: "10 99",
          testCases: [
            { id: "tc-u3-t7-q2-1", label: "10 and 99", stdin: "10 99", expectedStdout: "Inside=<99,10> Caller=<10,99>" },
            { id: "tc-u3-t7-q2-2", label: "3 and 7", stdin: "3 7", expectedStdout: "Inside=<7,3> Caller=<3,7>" }
          ],
          hints: ["Simply print `printf(\"Caller=<%d,%d>\\n\", x, y);` after calling `trySwapByVal(x, y);`."],
          sampleSolution: `// Swapping copies inside a regular function swaps only the copies; the original numbers in main() stay unchanged.
#include <stdio.h>

void trySwapByVal(int a, int b) {
    int tmp = a;
    a = b;
    b = tmp;
    printf("Inside=<%d,%d> ", a, b);
}

int main() {
    int x, y;
    // Read input values
    if (scanf("%d %d", &x, &y) == 2) {
        trySwapByVal(x, y);
        printf("Caller=<%d,%d>\\n", x, y);
    }
    return 0;
}
`,
          solutionExplanation:
            "Swapping copies inside a regular function swaps only the copies; the original numbers in main() stay unchanged."
        },
        {
          id: "esc-u3-t7-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t7",
          topicTitle: "Call by Value",
          title: "Capture Updated State Using Return Assignment",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "A student tried calling `applyBonus(score);` expecting `score` in `main()` to rise by 10, forgetting that Call by Value copies `score` and discards changes unless reassigned! Change `applyBonus` to return the new score and assign `score = applyBonus(score);`.",
          inputFormat: "Integer score.",
          outputFormat: "UpdatedScore=<score + 10>",
          examples: [{ input: "75", output: "UpdatedScore=85" }],
          constraints: ["0 <= score <= 100"],
          starterCode: `#include <stdio.h>

void applyBonus(int s) { // BUG: change disappears because s is a local copy!
    s += 10;
}

int main() {
    int score;
    scanf("%d", &score);
    applyBonus(score);
    printf("UpdatedScore=%d\\n", score);
    return 0;
}
`,
          defaultInput: "75",
          testCases: [
            { id: "tc-u3-t7-q3-1", label: "75 + 10", stdin: "75", expectedStdout: "UpdatedScore=85" },
            { id: "tc-u3-t7-q3-2", label: "0 + 10", stdin: "0", expectedStdout: "UpdatedScore=10" }
          ],
          hints: ["Make `int applyBonus(int s) { return s + 10; }` and write `score = applyBonus(score);`."],
          sampleSolution: `#include <stdio.h>

int applyBonus(int s) {
    return s + 10;
}

int main() {
    int score;
    if (scanf("%d", &score) == 1) {
        score = applyBonus(score);
        printf("UpdatedScore=%d\\n", score);
    }
    return 0;
}
`,
          solutionExplanation:
            "To keep an updated result from a Call-by-Value function, assign its return value back into a variable (score = boost(score);)."
        },
        {
          id: "esc-u3-t7-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t7",
          topicTitle: "Call by Value",
          title: "Safe Destructive Loop Inside Value-Passed Helper",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Write `int digitSum(int x)` receiving `x` BY VALUE, destroying `x` via `x /= 10` inside its loop, then in `main()` print BOTH `orig` (preserved automatically!) and `digitSum(orig)`.",
          inputFormat: "Positive integer orig.",
          outputFormat: "Orig=<orig> DigitSum=<sum>",
          examples: [{ input: "549", output: "Orig=549 DigitSum=18" }],
          constraints: ["0 <= orig <= 1000000"],
          starterCode: `#include <stdio.h>

int digitSum(int x) {
    int s = 0;
    // Safe to mutate x directly because x is Call by Value!
    return s;
}

int main() {
    int orig;
    scanf("%d", &orig);
    int sum = digitSum(orig);
    printf("Orig=%d DigitSum=%d\\n", orig, sum);
    return 0;
}
`,
          defaultInput: "549",
          testCases: [
            { id: "tc-u3-t7-q4-1", label: "549", stdin: "549", expectedStdout: "Orig=549 DigitSum=18" },
            { id: "tc-u3-t7-q4-2", label: "0", stdin: "0", expectedStdout: "Orig=0 DigitSum=0" }
          ],
          hints: ["Because `x` is a local value copy, `digitSum` doesn't even need a temporary `orig` copy inside itself!"],
          sampleSolution: `#include <stdio.h>

int digitSum(int x) {
    int s = 0;
    while (x > 0) {
        s += x % 10;
        x /= 10;
    }
    return s;
}

int main() {
    int orig;
    if (scanf("%d", &orig) == 1) {
        int sum = digitSum(orig);
        printf("Orig=%d DigitSum=%d\\n", orig, sum);
    }
    return 0;
}
`,
          solutionExplanation:
            "Because the helper receives a copy, dividing n by 10 in a loop leaves the caller's original number untouched."
        },
        {
          id: "esc-u3-t7-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t7",
          topicTitle: "Call by Value",
          title: "Sandbox Dry-Run Fee Estimator (Pure Preview Function)",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "When banking UIs preview a transaction fee before committing, `double previewBalance(double bal, double withdraw)` checks `bal -= withdraw + fee` on value copies WITHOUT mutating actual account `balance`! Given `balance` and `withdraw` (flat fee 2%), print `Preview=<remaining>` (or `Preview=INSUFFICIENT`) followed by unchanged `Actual=<balance>`.",
          inputFormat: "Two doubles balance and withdraw.",
          outputFormat: "Preview=<2 decimals or INSUFFICIENT> Actual=<balance to 2 decimals>",
          examples: [
            { input: "1000 500", output: "Preview=490.00 Actual=1000.00", explanation: "500 + 2% fee (10) = 510 -> remaining 490.00, while Actual stays 1000.00" }
          ],
          constraints: ["0 <= withdraw <= 100000"],
          starterCode: `#include <stdio.h>

double previewBalance(double bal, double withdraw) {
    double total = withdraw * 1.02;
    if (total > bal) return -1.0;
    bal -= total;
    return bal;
}

int main() {
    double bal, wd;
    scanf("%lf %lf", &bal, &wd);
    // Call previewBalance(bal, wd) and output Preview and unchanged Actual
    
    return 0;
}
`,
          defaultInput: "1000 500",
          testCases: [
            { id: "tc-u3-t7-q5-1", label: "Preview Only", stdin: "1000 500", expectedStdout: "Preview=490.00 Actual=1000.00" },
            { id: "tc-u3-t7-q5-2", label: "Insufficient Preview", stdin: "100 100", expectedStdout: "Preview=INSUFFICIENT Actual=100.00" }
          ],
          hints: ["If `res < 0`, print `Preview=INSUFFICIENT`, else `Preview=%.2f`, followed by `Actual=%.2f`."],
          sampleSolution: `#include <stdio.h>

double previewBalance(double bal, double withdraw) {
    double total = withdraw * 1.02;
    if (total > bal) return -1.0;
    bal -= total;
    return bal;
}

int main() {
    double bal, wd;
    if (scanf("%lf %lf", &bal, &wd) == 2) {
        double prev = previewBalance(bal, wd);
        if (prev < 0) printf("Preview=INSUFFICIENT Actual=%.2f\\n", bal);
        else printf("Preview=%.2f Actual=%.2f\\n", prev, bal);
    }
    return 0;
}
`,
          solutionExplanation:
            "Passing balance by value lets a preview function test a fee calculation safely without changing the real account balance."
        }
      ]
    },

    // =========================================================================
    // TOPIC 8: Call by Reference (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t8",
      topicNumber: 8,
      title: "Call by Reference",
      summary:
        "Simulating Call by Reference in C using pointer addresses (`&x`, `*p`), in-place mutations across stack frames, and multiple return outputs.",
      questions: [
        {
          id: "esc-u3-t8-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t8",
          topicTitle: "Call by Reference",
          title: "Swap Two Variables Using Pointers (Call by Reference)",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Implement `void swapRef(int *a, int *b)` so passing `&x` and `&y` swaps the caller's actual values directly in memory.",
          inputFormat: "Two integers x and y.",
          outputFormat: "<new_x> <new_y>",
          examples: [{ input: "10 25", output: "25 10" }],
          constraints: ["-100000 <= x, y <= 100000"],
          starterCode: `#include <stdio.h>

void swapRef(int *a, int *b) {
    // Swap via *a and *b
}

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    swapRef(&x, &y);
    printf("%d %d\\n", x, y);
    return 0;
}
`,
          defaultInput: "10 25",
          testCases: [
            { id: "tc-u3-t8-q1-1", label: "Swap 10 and 25", stdin: "10 25", expectedStdout: "25 10" },
            { id: "tc-u3-t8-q1-2", label: "Swap Negatives", stdin: "-7 0", expectedStdout: "0 -7" }
          ],
          hints: ["Use `int tmp = *a; *a = *b; *b = tmp;`."],
          sampleSolution: `// Pass variable addresses (&x, &y) to swap pointers (*a, *b) so the function swaps the actual variables inside main().
#include <stdio.h>

void swapRef(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main() {
    int x, y;
    // Read input values
    if (scanf("%d %d", &x, &y) == 2) {
        swapRef(&x, &y);
        printf("%d %d\\n", x, y);
    }
    return 0;
}
`,
          solutionExplanation:
            "Pass variable addresses (&x, &y) to swap pointers (*a, *b) so the function swaps the actual variables inside main()."
        },
        {
          id: "esc-u3-t8-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t8",
          topicTitle: "Call by Reference",
          title: "Fix Missing & Address-Of Operator at Call Site",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "`void incrementByTen(int *p)` expects a pointer `int *`, yet `main()` passes `val` instead of `&val` AND inside `incrementByTen` it accidentally writes `p += 10;` (shifting pointer address!) instead of `*p += 10;`! Fix BOTH errors cleanly.",
          inputFormat: "Single integer val.",
          outputFormat: "Final=<val + 10>",
          examples: [{ input: "30", output: "Final=40" }],
          constraints: ["-10000 <= val <= 10000"],
          starterCode: `#include <stdio.h>

void incrementByTen(int *p) {
    p += 10; // BUG 1: mutates pointer address instead of *p!
}

int main() {
    int val;
    scanf("%d", &val);
    incrementByTen(val); // BUG 2: passes int instead of &val!
    printf("Final=%d\\n", val);
    return 0;
}
`,
          defaultInput: "30",
          testCases: [
            { id: "tc-u3-t8-q2-1", label: "30 + 10", stdin: "30", expectedStdout: "Final=40" },
            { id: "tc-u3-t8-q2-2", label: "-5 + 10", stdin: "-5", expectedStdout: "Final=5" }
          ],
          hints: ["Dereference `*p += 10;` inside the function and call `incrementByTen(&val);`."],
          sampleSolution: `// A pointer parameter expects an address. Put & before the variable (addTen(&val)) at the function call site.
#include <stdio.h>

void incrementByTen(int *p) {
    *p += 10;
}

int main() {
    int val;
    // Read input values
    if (scanf("%d", &val) == 1) {
        incrementByTen(&val);
        printf("Final=%d\\n", val);
    }
    return 0;
}
`,
          solutionExplanation:
            "A pointer parameter expects an address. Put & before the variable (addTen(&val)) at the function call site."
        },
        {
          id: "esc-u3-t8-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t8",
          topicTitle: "Call by Reference",
          title: "Return Quotient and Remainder Together via Pointers",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Write `int divMod(int a, int b, int *quot, int *rem)` returning `1` on valid division (`b != 0`, storing `*quot = a / b` and `*rem = a % b`) or `0` on `b == 0`.",
          inputFormat: "Two integers a and b.",
          outputFormat: "Q=<q> R=<r> or DIV_ZERO",
          examples: [{ input: "29 5", output: "Q=5 R=4" }],
          constraints: ["Handle b == 0 cleanly"],
          starterCode: `#include <stdio.h>

int divMod(int a, int b, int *quot, int *rem) {
    // Guard b == 0, else populate *quot and *rem
    return 0;
}

int main() {
    int a, b, q = 0, r = 0;
    scanf("%d %d", &a, &b);
    if (divMod(a, b, &q, &r)) printf("Q=%d R=%d\\n", q, r);
    else printf("DIV_ZERO\\n");
    return 0;
}
`,
          defaultInput: "29 5",
          testCases: [
            { id: "tc-u3-t8-q3-1", label: "29 / 5", stdin: "29 5", expectedStdout: "Q=5 R=4" },
            { id: "tc-u3-t8-q3-2", label: "Zero Divisor", stdin: "10 0", expectedStdout: "DIV_ZERO" }
          ],
          hints: ["Return `0` if `b == 0`; otherwise assign `*quot = a / b; *rem = a % b; return 1;`."],
          sampleSolution: `#include <stdio.h>

int divMod(int a, int b, int *quot, int *rem) {
    if (b == 0) return 0;
    *quot = a / b;
    *rem = a % b;
    return 1;
}

int main() {
    int a, b, q = 0, r = 0;
    if (scanf("%d %d", &a, &b) == 2) {
        if (divMod(a, b, &q, &r)) printf("Q=%d R=%d\\n", q, r);
        else printf("DIV_ZERO\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Guard against zero division, then write both quotient (*q) and remainder (*r) back to main() using pointers."
        },
        {
          id: "esc-u3-t8-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t8",
          topicTitle: "Call by Reference",
          title: "Order Three Integers Ascending In-Place",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Write `void orderThree(int *a, int *b, int *c)` reusing a `swapIfGreater(int *x, int *y)` helper so after `orderThree(&x, &y, &z)`, `*a <= *b <= *c` holds.",
          inputFormat: "Three integers x y z.",
          outputFormat: "Sorted ascending space-separated values.",
          examples: [{ input: "30 10 20", output: "10 20 30" }],
          constraints: ["-10000 <= x, y, z <= 10000"],
          starterCode: `#include <stdio.h>

void swapIfGreater(int *x, int *y) {
    // Swap if *x > *y
}

void orderThree(int *a, int *b, int *c) {
    // Compare (a, b), (a, c), and (b, c)
}

int main() {
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    orderThree(&x, &y, &z);
    printf("%d %d %d\\n", x, y, z);
    return 0;
}
`,
          defaultInput: "30 10 20",
          testCases: [
            { id: "tc-u3-t8-q4-1", label: "30 10 20", stdin: "30 10 20", expectedStdout: "10 20 30" },
            { id: "tc-u3-t8-q4-2", label: "Already Sorted", stdin: "-5 0 9", expectedStdout: "-5 0 9" }
          ],
          hints: ["Three calls (`swapIfGreater(a, b); swapIfGreater(a, c); swapIfGreater(b, c);`) guarantee total order."],
          sampleSolution: `#include <stdio.h>

void swapIfGreater(int *x, int *y) {
    if (*x > *y) {
        int t = *x; *x = *y; *y = t;
    }
}

void orderThree(int *a, int *b, int *c) {
    swapIfGreater(a, b);
    swapIfGreater(a, c);
    swapIfGreater(b, c);
}

int main() {
    int x, y, z;
    if (scanf("%d %d %d", &x, &y, &z) == 3) {
        orderThree(&x, &y, &z);
        printf("%d %d %d\\n", x, y, z);
    }
    return 0;
}
`,
          solutionExplanation:
            "Pass pointers to sortPair(&a, &b) three times so a <= b <= c holds right inside main()."
        },
        {
          id: "esc-u3-t8-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t8",
          topicTitle: "Call by Reference",
          title: "Bank Account Withdraw Mutator Returning Status Code",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Implement `int withdrawAmt(double *balance, double amount)` (`balance` passed by reference): if `amount <= 0 || amount > *balance`, leave `*balance` untouched and return `0`; otherwise subtract `amount` from `*balance` and return `1`. Process 2 sequential withdrawals starting from `initBal`.",
          inputFormat: "Three doubles: initBal w1 w2.",
          outputFormat: "Bal=<2 decimals> OkCount=<0..2>",
          examples: [{ input: "500 300 250", output: "Bal=200.00 OkCount=1" }],
          constraints: ["0 <= initBal <= 1000000"],
          starterCode: `#include <stdio.h>

int withdrawAmt(double *balance, double amount) {
    // Reject invalid/overdraft, else update *balance
    return 0;
}

int main() {
    double bal, w1, w2;
    scanf("%lf %lf %lf", &bal, &w1, &w2);
    int ok = 0;
    ok += withdrawAmt(&bal, w1);
    ok += withdrawAmt(&bal, w2);
    printf("Bal=%.2f OkCount=%d\\n", bal, ok);
    return 0;
}
`,
          defaultInput: "500 300 250",
          testCases: [
            { id: "tc-u3-t8-q5-1", label: "First Succeeds Second Fails", stdin: "500 300 250", expectedStdout: "Bal=200.00 OkCount=1" },
            { id: "tc-u3-t8-q5-2", label: "Both Succeed", stdin: "500 200 150", expectedStdout: "Bal=150.00 OkCount=2" }
          ],
          hints: ["Check `if (amount <= 0 || amount > *balance) return 0;` then `*balance -= amount; return 1;`."],
          sampleSolution: `#include <stdio.h>

int withdrawAmt(double *balance, double amount) {
    if (amount <= 0.0 || amount > *balance) return 0;
    *balance -= amount;
    return 1;
}

int main() {
    double bal, w1, w2;
    if (scanf("%lf %lf %lf", &bal, &w1, &w2) == 3) {
        int ok = 0;
        ok += withdrawAmt(&bal, w1);
        ok += withdrawAmt(&bal, w2);
        printf("Bal=%.2f OkCount=%d\\n", bal, ok);
    }
    return 0;
}
`,
          solutionExplanation:
            "Return 1 on success or 0 when funds are low, and update *balance only when enough money is available."
        }
      ]
    },

    // =========================================================================
    // TOPIC 9: Passing Arrays to Functions (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t9",
      topicNumber: 9,
      title: "Passing Arrays to Functions",
      summary:
        "Why `arr` decays to a base pointer when passed to functions, always passing explicit `size n` alongside `int arr[]`, `const int arr[]` immutability, and in-place sorting.",
      questions: [
        {
          id: "esc-u3-t9-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t9",
          topicTitle: "Passing Arrays to Functions",
          title: "Pass Array and Explicit Size to Compute Mean",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Write `double arrayMean(const int arr[], int n)` returning the arithmetic mean of `n` integers in `arr`. Notice `sizeof(arr)` inside a function gives pointer size (`8`), NOT array byte size—so always use parameter `n`!",
          inputFormat: "Line 1: N\nLine 2: N integers.",
          outputFormat: "Mean=<2 decimals>",
          examples: [{ input: "4\n10 20 30 45", output: "Mean=26.25" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

double arrayMean(const int arr[], int n) {
    // Accumulate elements 0..n-1 and divide by (double)n
    return 0.0;
}

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    printf("Mean=%.2f\\n", arrayMean(arr, n));
    return 0;
}
`,
          defaultInput: "4\n10 20 30 45",
          testCases: [
            { id: "tc-u3-t9-q1-1", label: "4 Items", stdin: "4\n10 20 30 45", expectedStdout: "Mean=26.25" },
            { id: "tc-u3-t9-q1-2", label: "1 Item", stdin: "1\n18", expectedStdout: "Mean=18.00" }
          ],
          hints: ["Sum into `long long s = 0` and return `(double)s / n;`."],
          sampleSolution: `// Pass both the array and its size n into arrayMean(arr, n). Add all elements into a double sum and divide by n.
#include <stdio.h>

double arrayMean(const int arr[], int n) {
    if (n <= 0) return 0.0;
    long long sum = 0;
    for (int i = 0; i < n; i++) sum += arr[i];
    return (double)sum / n;
}

int main() {
    int n, arr[100];
    // Read input values
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        printf("Mean=%.2f\\n", arrayMean(arr, n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Pass both the array and its size n into arrayMean(arr, n). Add all elements into a double sum and divide by n."
        },
        {
          id: "esc-u3-t9-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t9",
          topicTitle: "Passing Arrays to Functions",
          title: "Fix Classic sizeof(arr) Decay Bug Inside Function",
          questionType: "error-fix",
          difficulty: "Beginner",
          problemDescription:
            "The starter `findMax(int arr[])` computes `int n = sizeof(arr) / sizeof(arr[0]);`, which evaluates to `8 / 4 = 2` on 64-bit systems regardless of actual length! Fix `findMax` to accept `int n` as a second parameter cleanly.",
          inputFormat: "Line 1: N\nLine 2: N integers.",
          outputFormat: "Max=<max_value>",
          examples: [{ input: "5\n4 9 2 77 12", output: "Max=77" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

int findMax(int arr[]) {
    // BUG: arr decayed to a pointer! sizeof(arr)/sizeof(arr[0]) is ALWAYS 2 on 64-bit!
    int n = (int)(sizeof(arr) / sizeof(arr[0]));
    int best = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > best) best = arr[i];
    }
    return best;
}

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    printf("Max=%d\\n", findMax(arr));
    return 0;
}
`,
          defaultInput: "5\n4 9 2 77 12",
          testCases: [
            { id: "tc-u3-t9-q2-1", label: "Max at Index 3", stdin: "5\n4 9 2 77 12", expectedStdout: "Max=77" },
            { id: "tc-u3-t9-q2-2", label: "All Negative", stdin: "4\n-10 -50 -3 -8", expectedStdout: "Max=-3" }
          ],
          hints: ["Update signature to `int findMax(const int arr[], int n)` and pass `findMax(arr, n)`."],
          sampleSolution: `// Inside a function parameter, sizeof(arr) measures only a pointer, not the whole array. Always pass size n as an extra parameter.
#include <stdio.h>

int findMax(const int arr[], int n) {
    int best = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > best) best = arr[i];
    }
    return best;
}

int main() {
    int n, arr[100];
    // Read input values
    if (scanf("%d", &n) == 1 && n > 0) {
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        printf("Max=%d\\n", findMax(arr, n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Inside a function parameter, sizeof(arr) measures only a pointer, not the whole array. Always pass size n as an extra parameter."
        },
        {
          id: "esc-u3-t9-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t9",
          topicTitle: "Passing Arrays to Functions",
          title: "In-Place Scale & Clamp Helper on Array Argument",
          questionType: "coding",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Write `void clampGrades(int marks[], int n, int maxCap)` that caps any mark `marks[i] > maxCap` down to `maxCap` directly in-place (possible because passing an array passes its base address!). Print updated marks in `main()`.",
          inputFormat: "Line 1: N maxCap\nLine 2: N integers.",
          outputFormat: "Space-separated updated array elements.",
          examples: [{ input: "4 100\n85 112 94 105", output: "85 100 94 100" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

void clampGrades(int marks[], int n, int maxCap) {
    // Clamp elements > maxCap directly in-place
}

int main() {
    int n, cap, marks[100];
    scanf("%d %d", &n, &cap);
    for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
    clampGrades(marks, n, cap);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", marks[i]);
    printf("\\n");
    return 0;
}
`,
          defaultInput: "4 100\n85 112 94 105",
          testCases: [
            { id: "tc-u3-t9-q3-1", label: "Cap 100", stdin: "4 100\n85 112 94 105", expectedStdout: "85 100 94 100" },
            { id: "tc-u3-t9-q3-2", label: "No Clamping", stdin: "3 50\n10 20 50", expectedStdout: "10 20 50" }
          ],
          hints: ["Simply update `if (marks[i] > maxCap) marks[i] = maxCap;` inside `for (int i = 0; i < n; i++)`."],
          sampleSolution: `#include <stdio.h>

void clampGrades(int marks[], int n, int maxCap) {
    for (int i = 0; i < n; i++) {
        if (marks[i] > maxCap) marks[i] = maxCap;
    }
}

int main() {
    int n, cap, marks[100];
    if (scanf("%d %d", &n, &cap) == 2) {
        for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
        clampGrades(marks, n, cap);
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", marks[i]);
        printf("\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Because an array parameter shares the same memory as main(), scaling or clamping arr[i] inside the helper updates the original array."
        },
        {
          id: "esc-u3-t9-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t9",
          topicTitle: "Passing Arrays to Functions",
          title: "Bubble Sort Array Function In-Place",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Implement `void sortAscending(int arr[], int n)` sorting an integer array in ascending order using nested comparison loops and in-place swapping, then print the sorted array.",
          inputFormat: "Line 1: N\nLine 2: N integers.",
          outputFormat: "Sorted ascending space-separated values.",
          examples: [{ input: "5\n42 15 8 23 16", output: "8 15 16 23 42" }],
          constraints: ["1 <= N <= 100"],
          starterCode: `#include <stdio.h>

void sortAscending(int arr[], int n) {
    // Implement in-place Bubble or Selection Sort
}

int main() {
    int n, arr[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
    sortAscending(arr, n);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]);
    printf("\\n");
    return 0;
}
`,
          defaultInput: "5\n42 15 8 23 16",
          testCases: [
            { id: "tc-u3-t9-q4-1", label: "5 Elements", stdin: "5\n42 15 8 23 16", expectedStdout: "8 15 16 23 42" },
            { id: "tc-u3-t9-q4-2", label: "Duplicates & Negs", stdin: "4\n3 -1 3 -5", expectedStdout: "-5 -1 3 3" }
          ],
          hints: ["Classic Bubble Sort compares `arr[j] > arr[j + 1]` for `j = 0 .. n - 2 - i`."],
          sampleSolution: `#include <stdio.h>

void sortAscending(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
            }
        }
    }
}

int main() {
    int n, arr[100];
    if (scanf("%d", &n) == 1) {
        for (int i = 0; i < n; i++) scanf("%d", &arr[i]);
        sortAscending(arr, n);
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", arr[i]);
        printf("\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Keep main() clean by placing the bubble sort loops inside sortAscending(arr, n), then print all sorted items separated by spaces."
        },
        {
          id: "esc-u3-t9-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t9",
          topicTitle: "Passing Arrays to Functions",
          title: "Binary Search Helper on Sorted Inventory Array",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Implement `int binarySearch(const int ids[], int n, int target)` returning the 0-based index of `target` in an ascending array of item IDs (or `-1` if absent) in O(log N) time.",
          inputFormat: "Line 1: N target\nLine 2: N ascending integers.",
          outputFormat: "Index=<idx or -1>",
          examples: [{ input: "6 35\n10 20 25 35 50 70", output: "Index=3" }],
          constraints: ["1 <= N <= 1000", "Array sorted ascending"],
          starterCode: `#include <stdio.h>

int binarySearch(const int ids[], int n, int target) {
    int low = 0, high = n - 1;
    // Halve search range [low, high] using mid
    return -1;
}

int main() {
    int n, target, ids[1000];
    scanf("%d %d", &n, &target);
    for (int i = 0; i < n; i++) scanf("%d", &ids[i]);
    printf("Index=%d\\n", binarySearch(ids, n, target));
    return 0;
}
`,
          defaultInput: "6 35\n10 20 25 35 50 70",
          testCases: [
            { id: "tc-u3-t9-q5-1", label: "Found at 3", stdin: "6 35\n10 20 25 35 50 70", expectedStdout: "Index=3" },
            { id: "tc-u3-t9-q5-2", label: "Absent", stdin: "4 15\n10 20 30 40", expectedStdout: "Index=-1" }
          ],
          hints: ["Compute `int mid = low + (high - low) / 2;`, compare `ids[mid]` vs `target`, and adjust `low = mid + 1` or `high = mid - 1`."],
          sampleSolution: `#include <stdio.h>

int binarySearch(const int ids[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (ids[mid] == target) return mid;
        else if (ids[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int n, target, ids[1000];
    if (scanf("%d %d", &n, &target) == 2) {
        for (int i = 0; i < n; i++) scanf("%d", &ids[i]);
        printf("Index=%d\\n", binarySearch(ids, n, target));
    }
    return 0;
}
`,
          solutionExplanation:
            "Binary search checks the middle element each step and cuts the remaining sorted array in half until finding the key or returning -1."
        }
      ]
    },

    // =========================================================================
    // TOPIC 10: Recursion (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t10",
      topicNumber: 10,
      title: "Recursion",
      summary:
        "Self-referential functions, mandatory base cases, call-stack unwinding order (head vs tail recursion), stack overflow hazards, and recursive divide-and-conquer.",
      questions: [
        {
          id: "esc-u3-t10-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t10",
          topicTitle: "Recursion",
          title: "Recursive Sum of First N Natural Numbers",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Write a recursive function `int sumRec(int n)` computing `1 + 2 + ... + n` where base case `n <= 0` returns `0` and recursive step returns `n + sumRec(n - 1)`.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Sum=<value>",
          examples: [{ input: "6", output: "Sum=21" }],
          constraints: ["0 <= N <= 5000"],
          starterCode: `#include <stdio.h>

int sumRec(int n) {
    // Base case + recursive case
    return 0;
}

int main() {
    int n;
    scanf("%d", &n);
    printf("Sum=%d\\n", sumRec(n));
    return 0;
}
`,
          defaultInput: "6",
          testCases: [
            { id: "tc-u3-t10-q1-1", label: "N = 6", stdin: "6", expectedStdout: "Sum=21" },
            { id: "tc-u3-t10-q1-2", label: "N = 0", stdin: "0", expectedStdout: "Sum=0" }
          ],
          hints: ["`if (n <= 0) return 0; return n + sumRec(n - 1);`."],
          sampleSolution: `// Recursion adds 1..n by stopping when n <= 0 (returning 0) and otherwise returning n + sumRec(n - 1).
#include <stdio.h>

int sumRec(int n) {
    if (n <= 0) return 0;
    return n + sumRec(n - 1);
}

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        printf("Sum=%d\\n", sumRec(n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Recursion adds 1..n by stopping when n <= 0 (returning 0) and otherwise returning n + sumRec(n - 1)."
        },
        {
          id: "esc-u3-t10-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t10",
          topicTitle: "Recursion",
          title: "Predict Pre-Order vs Post-Order Recursion Output",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Printing AFTER a recursive call (`printAsc(n - 1); printf(\"%d \", n);`) prints during stack UNWINDING (`1 2 ... N`), whereas printing BEFORE (`printf(\"%d \", n);`) prints descending! Write `void printAsc(int n)` using unwinding order to print `1..N`.",
          inputFormat: "Positive integer N.",
          outputFormat: "Space-separated numbers 1 2 ... N",
          examples: [{ input: "4", output: "1 2 3 4" }],
          constraints: ["1 <= N <= 50"],
          starterCode: `#include <stdio.h>

void printAsc(int n) {
    if (n <= 0) return;
    // Recurse down first, then print n during unwinding!
}

int main() {
    int n;
    scanf("%d", &n);
    printAsc(n);
    printf("\\n");
    return 0;
}
`,
          defaultInput: "4",
          testCases: [
            { id: "tc-u3-t10-q2-1", label: "1 to 4", stdin: "4", expectedStdout: "1 2 3 4" },
            { id: "tc-u3-t10-q2-2", label: "Single 1", stdin: "1", expectedStdout: "1" }
          ],
          hints: ["`printAsc(n - 1); printf(\"%s%d\", n > 1 ? \" \" : \"\", n);` avoids any trailing space cleanly."],
          sampleSolution: `// Code placed after the recursive call runs as each call finishes and returns, which reverses the order to 1 2 ... N.
#include <stdio.h>

void printAsc(int n) {
    if (n <= 0) return;
    printAsc(n - 1);
    printf("%s%d", n > 1 ? " " : "", n);
}

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        printAsc(n);
        printf("\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Code placed after the recursive call runs as each call finishes and returns, which reverses the order to 1 2 ... N."
        },
        {
          id: "esc-u3-t10-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t10",
          topicTitle: "Recursion",
          title: "Fix Infinite Recursion Missing Base Case Stack Overflow",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "The starter function `countDigitsRec(int n)` forgets a base case stopping when `n < 10`, crashing with Segmentation Fault (stack overflow)! Fix the base case so it accurately counts digits for any non-negative integer.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Digits=<count>",
          examples: [{ input: "4096", output: "Digits=4" }],
          constraints: ["0 <= N <= 1000000000"],
          starterCode: `#include <stdio.h>

int countDigitsRec(int n) {
    // BUG: No stopping base case -> triggers stack overflow!
    return 1 + countDigitsRec(n / 10);
}

int main() {
    int n;
    scanf("%d", &n);
    printf("Digits=%d\\n", countDigitsRec(n));
    return 0;
}
`,
          defaultInput: "4096",
          testCases: [
            { id: "tc-u3-t10-q3-1", label: "4096 -> 4", stdin: "4096", expectedStdout: "Digits=4" },
            { id: "tc-u3-t10-q3-2", label: "0 -> 1", stdin: "0", expectedStdout: "Digits=1" }
          ],
          hints: ["Add `if (n < 10) return 1;` as line 1 of `countDigitsRec`."],
          sampleSolution: `#include <stdio.h>

int countDigitsRec(int n) {
    if (n < 10) return 1;
    return 1 + countDigitsRec(n / 10);
}

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        printf("Digits=%d\\n", countDigitsRec(n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Every recursive function needs a stopping condition. Adding if (n < 10) return 1; stops recursion cleanly for single-digit numbers."
        },
        {
          id: "esc-u3-t10-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t10",
          topicTitle: "Recursion",
          title: "Fast Binary Exponentiation Using Recursion",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Compute `base^exp` in O(log exp) recursive calls by squaring halves:\n- `exp == 0` -> `1`\n- compute `half = fastPow(base, exp / 2)`\n- if `exp` is even return `half * half`, else `base * half * half`.",
          inputFormat: "Two integers base and exp.",
          outputFormat: "Single integer result.",
          examples: [{ input: "3 5", output: "243" }],
          constraints: ["0 <= exp <= 30", "Result fits in 64-bit long long"],
          starterCode: `#include <stdio.h>

long long fastPow(long long base, int exp) {
    // Divide exp in half recursively
    return 1;
}

int main() {
    long long b;
    int e;
    scanf("%lld %d", &b, &e);
    printf("%lld\\n", fastPow(b, e));
    return 0;
}
`,
          defaultInput: "3 5",
          testCases: [
            { id: "tc-u3-t10-q4-1", label: "3^5", stdin: "3 5", expectedStdout: "243" },
            { id: "tc-u3-t10-q4-2", label: "2^20", stdin: "2 20", expectedStdout: "1048576" }
          ],
          hints: ["Store `long long half = fastPow(base, exp / 2);` ONCE instead of calling `fastPow` twice!"],
          sampleSolution: `#include <stdio.h>

long long fastPow(long long base, int exp) {
    if (exp == 0) return 1;
    long long half = fastPow(base, exp / 2);
    if (exp % 2 == 0) return half * half;
    return base * half * half;
}

int main() {
    long long b;
    int e;
    if (scanf("%lld %d", &b, &e) == 2) {
        printf("%lld\\n", fastPow(b, e));
    }
    return 0;
}
`,
          solutionExplanation:
            "Split power p into half = fastPow(b, p / 2) and multiply half * half (plus * b if odd) so large powers finish fast."
        },
        {
          id: "esc-u3-t10-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t10",
          topicTitle: "Recursion",
          title: "Tower of Hanoi Move Counter & Step Count Formula",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "In Tower of Hanoi with N disks across 3 pegs (`A`, `B`, `C`), moving `N` disks requires moving `N - 1` disks recursively to helper peg, moving disk `N`, then moving `N - 1` disks to destination (`hanoiMoves(N) = 2 * hanoiMoves(N - 1) + 1`, with `hanoiMoves(0) = 0`). Implement `long long hanoiMoves(int n)` recursively and print total moves.",
          inputFormat: "Integer N (number of disks).",
          outputFormat: "Moves=<count>",
          examples: [{ input: "3", output: "Moves=7", explanation: "2*3 + 1 = 7 moves." }],
          constraints: ["0 <= N <= 30"],
          starterCode: `#include <stdio.h>

long long hanoiMoves(int n) {
    // Recursive Tower of Hanoi relation
    return 0;
}

int main() {
    int n;
    scanf("%d", &n);
    printf("Moves=%lld\\n", hanoiMoves(n));
    return 0;
}
`,
          defaultInput: "3",
          testCases: [
            { id: "tc-u3-t10-q5-1", label: "3 Disks", stdin: "3", expectedStdout: "Moves=7" },
            { id: "tc-u3-t10-q5-2", label: "5 Disks", stdin: "5", expectedStdout: "Moves=31" }
          ],
          hints: ["`if (n <= 0) return 0; return 2 * hanoiMoves(n - 1) + 1;`."],
          sampleSolution: `#include <stdio.h>

long long hanoiMoves(int n) {
    if (n <= 0) return 0;
    return 2 * hanoiMoves(n - 1) + 1;
}

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        printf("Moves=%lld\\n", hanoiMoves(n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Moving n disks requires moving n - 1 disks twice plus 1 move for the largest disk: 2 * hanoiMoves(n - 1) + 1."
        }
      ]
    },

    // =========================================================================
    // TOPIC 11: Factorial and Fibonacci Using Recursion (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t11",
      topicNumber: 11,
      title: "Factorial and Fibonacci Using Recursion",
      summary:
        "Single-branch linear recursion `fact(n)` vs tree recursion `fib(n)`, redundant call counting, memoization, and permutation/combination applications.",
      questions: [
        {
          id: "esc-u3-t11-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t11",
          topicTitle: "Factorial and Fibonacci Using Recursion",
          title: "Recursive Factorial Using 64-bit long long",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Implement `long long fact(int n)` where `fact(0) = 1` and `fact(n) = n * fact(n - 1)` for `n > 0`.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "<n>! = <fact(n)>",
          examples: [{ input: "5", output: "5! = 120" }],
          constraints: ["0 <= N <= 20"],
          starterCode: `#include <stdio.h>

long long fact(int n) {
    // Base case 0 -> 1, recursive step n * fact(n - 1)
    return 1;
}

int main() {
    int n;
    scanf("%d", &n);
    printf("%d! = %lld\\n", n, fact(n));
    return 0;
}
`,
          defaultInput: "5",
          testCases: [
            { id: "tc-u3-t11-q1-1", label: "5!", stdin: "5", expectedStdout: "5! = 120" },
            { id: "tc-u3-t11-q1-2", label: "0!", stdin: "0", expectedStdout: "0! = 1" },
            { id: "tc-u3-t11-q1-3", label: "15! (Needs 64-bit)", stdin: "15", expectedStdout: "15! = 1307674368000" }
          ],
          hints: ["Always return `1` when `n <= 1`."],
          sampleSolution: `// Use long long so factorials up to 20! fit safely. Stop at n <= 1 (return 1) and multiply n * fact(n - 1).
#include <stdio.h>

long long fact(int n) {
    if (n <= 1) return 1;
    return (long long)n * fact(n - 1);
}

int main() {
    int n;
    // Read input values
    if (scanf("%d", &n) == 1) {
        printf("%d! = %lld\\n", n, fact(n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Use long long so factorials up to 20! fit safely. Stop at n <= 1 (return 1) and multiply n * fact(n - 1).",
    friendlyDemoCode: "#include <stdio.h>\n\nlong long factorial(int n) {\n    if (n <= 1) return 1;\n    return (long long)n * factorial(n - 1);\n}\n\nint main() {\n    int n;\n    printf(\"Enter a number N (0 to 20): \");\n    if (scanf(\"%d\", &n) != 1 || n < 0) return 1;\n\n    printf(\"Factorial is: %lld\\n\", factorial(n));\n    return 0;\n}\n"
        },
        {
          id: "esc-u3-t11-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t11",
          topicTitle: "Factorial and Fibonacci Using Recursion",
          title: "Generate Fibonacci Series Term-by-Term via Recursion",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Write `int fib(int n)` (`fib(0) = 0`, `fib(1) = 1`, `fib(n) = fib(n - 1) + fib(n - 2)`), then print the first `K` Fibonacci numbers (`fib(0)` through `fib(K - 1)`) space-separated.",
          inputFormat: "Positive integer K.",
          outputFormat: "Space-separated sequence fib(0)..fib(K-1).",
          examples: [{ input: "6", output: "0 1 1 2 3 5" }],
          constraints: ["1 <= K <= 25"],
          starterCode: `#include <stdio.h>

int fib(int n) {
    // Handle n == 0 and n == 1 base cases
    return 0;
}

int main() {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) printf("%s%d", i ? " " : "", fib(i));
    printf("\\n");
    return 0;
}
`,
          defaultInput: "6",
          testCases: [
            { id: "tc-u3-t11-q2-1", label: "First 6", stdin: "6", expectedStdout: "0 1 1 2 3 5" },
            { id: "tc-u3-t11-q2-2", label: "First 1", stdin: "1", expectedStdout: "0" }
          ],
          hints: ["Check `if (n <= 0) return 0; if (n == 1) return 1;`."],
          sampleSolution: `// Start Fibonacci recursion with base answers fib(0)=0 and fib(1)=1, and add fib(n-1) + fib(n-2) for bigger terms.
#include <stdio.h>

int fib(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int k;
    // Read input values
    if (scanf("%d", &k) == 1) {
        for (int i = 0; i < k; i++) printf("%s%d", i ? " " : "", fib(i));
        printf("\\n");
    }
    return 0;
}
`,
          solutionExplanation:
            "Start Fibonacci recursion with base answers fib(0)=0 and fib(1)=1, and add fib(n-1) + fib(n-2) for bigger terms.",
    friendlyDemoCode: "#include <stdio.h>\n\nint fib(int k) {\n    if (k <= 1) return k;\n    return fib(k - 1) + fib(k - 2);\n}\n\nint main() {\n    int terms;\n    printf(\"Enter number of Fibonacci terms: \");\n    if (scanf(\"%d\", &terms) != 1 || terms <= 0) return 1;\n\n    printf(\"Fibonacci Series: \");\n    for (int i = 0; i < terms; i++) printf(\"%d \", fib(i));\n    printf(\"\\n\");\n    return 0;\n}\n"
        },
        {
          id: "esc-u3-t11-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t11",
          topicTitle: "Factorial and Fibonacci Using Recursion",
          title: "Count Total Recursive Calls Inside Fibonacci Tree",
          questionType: "output-prediction",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "Naive Fibonacci recomputes subproblems exponentially! Add a `static` or pointer counter `int *calls` inside `int fibTracked(int n, int *calls)` that increments `*calls` every time `fibTracked` enters. Output `Fib=<val> Calls=<count>`.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Fib=<val> Calls=<count>",
          examples: [{ input: "4", output: "Fib=3 Calls=9", explanation: "fib(4)->(3,2)->9 total node invocations." }],
          constraints: ["0 <= N <= 25"],
          starterCode: `#include <stdio.h>

int fibTracked(int n, int *calls) {
    (*calls)++;
    // Return fib(n) recursively passing calls
    return 0;
}

int main() {
    int n, calls = 0;
    scanf("%d", &n);
    int val = fibTracked(n, &calls);
    printf("Fib=%d Calls=%d\\n", val, calls);
    return 0;
}
`,
          defaultInput: "4",
          testCases: [
            { id: "tc-u3-t11-q3-1", label: "N = 4", stdin: "4", expectedStdout: "Fib=3 Calls=9" },
            { id: "tc-u3-t11-q3-2", label: "N = 5", stdin: "5", expectedStdout: "Fib=5 Calls=15" }
          ],
          hints: ["Call `fibTracked(n - 1, calls) + fibTracked(n - 2, calls)` recursively."],
          sampleSolution: `#include <stdio.h>

int fibTracked(int n, int *calls) {
    (*calls)++;
    if (n <= 0) return 0;
    if (n == 1) return 1;
    return fibTracked(n - 1, calls) + fibTracked(n - 2, calls);
}

int main() {
    int n, calls = 0;
    if (scanf("%d", &n) == 1) {
        int val = fibTracked(n, &calls);
        printf("Fib=%d Calls=%d\\n", val, calls);
    }
    return 0;
}
`,
          solutionExplanation:
            "Increment a counter every time fib() enters so you can see how many times plain recursion repeats the same work."
        },
        {
          id: "esc-u3-t11-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t11",
          topicTitle: "Factorial and Fibonacci Using Recursion",
          title: "Memoized Recursion Eliminating Redundant Fib Calls",
          questionType: "coding",
          difficulty: "Intermediate",
          problemDescription:
            "Cache computed results inside `long long memo[100]` (`-1` initially) so `fibMemo(n)` finishes even `N = 45` instantly in O(N) calls! Print `fibMemo(N)`.",
          inputFormat: "Non-negative integer N.",
          outputFormat: "Single 64-bit Fibonacci value.",
          examples: [{ input: "45", output: "1134903170" }],
          constraints: ["0 <= N <= 80"],
          starterCode: `#include <stdio.h>

long long memo[100];

long long fibMemo(int n) {
    // Check memo[n] != -1 before recursing, save result before returning!
    return 0;
}

int main() {
    for (int i = 0; i < 100; i++) memo[i] = -1;
    int n;
    scanf("%d", &n);
    printf("%lld\\n", fibMemo(n));
    return 0;
}
`,
          defaultInput: "45",
          testCases: [
            { id: "tc-u3-t11-q4-1", label: "N = 45 (Fast!)", stdin: "45", expectedStdout: "1134903170" },
            { id: "tc-u3-t11-q4-2", label: "N = 0", stdin: "0", expectedStdout: "0" }
          ],
          hints: ["`if (memo[n] != -1) return memo[n]; return memo[n] = fibMemo(n - 1) + fibMemo(n - 2);`."],
          sampleSolution: `#include <stdio.h>

long long memo[100];

long long fibMemo(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    if (memo[n] != -1) return memo[n];
    return memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
}

int main() {
    for (int i = 0; i < 100; i++) memo[i] = -1;
    int n;
    if (scanf("%d", &n) == 1) {
        printf("%lld\\n", fibMemo(n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Save each calculated fib(n) into an array first. If already saved, return it immediately instead of recalculating."
        },
        {
          id: "esc-u3-t11-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t11",
          topicTitle: "Factorial and Fibonacci Using Recursion",
          title: "Team Selection Combinations nCr via Factorial",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "How many distinct teams of size `r` can be chosen from `n` students? Compute `nCr = fact(n) / (fact(r) * fact(n - r))` reusing your recursive `fact()` helper (return `0` if `r < 0 || r > n`).",
          inputFormat: "Two integers n and r.",
          outputFormat: "Teams=<nCr>",
          examples: [{ input: "6 2", output: "Teams=15" }],
          constraints: ["0 <= r <= n <= 20"],
          starterCode: `#include <stdio.h>

long long fact(int n) {
    if (n <= 1) return 1;
    return (long long)n * fact(n - 1);
}

int main() {
    int n, r;
    scanf("%d %d", &n, &r);
    // Compute fact(n) / (fact(r) * fact(n - r))
    
    return 0;
}
`,
          defaultInput: "6 2",
          testCases: [
            { id: "tc-u3-t11-q5-1", label: "6C2 = 15", stdin: "6 2", expectedStdout: "Teams=15" },
            { id: "tc-u3-t11-q5-2", label: "Invalid r > n", stdin: "4 5", expectedStdout: "Teams=0" }
          ],
          hints: ["Check `if (r < 0 || r > n)` first before computing `fact(n - r)`."],
          sampleSolution: `#include <stdio.h>

long long fact(int n) {
    if (n <= 1) return 1;
    return (long long)n * fact(n - 1);
}

int main() {
    int n, r;
    if (scanf("%d %d", &n, &r) == 2) {
        if (r < 0 || r > n) printf("Teams=0\\n");
        else printf("Teams=%lld\\n", fact(n) / (fact(r) * fact(n - r)));
    }
    return 0;
}
`,
          solutionExplanation:
            "Reuse one factorial helper cleanly to calculate nCr = fact(n) / (fact(r) * fact(n - r))."
        }
      ]
    },

    // =========================================================================
    // TOPIC 12: Ackermann Function (5 distinct questions)
    // =========================================================================
    {
      id: "u3-t12",
      topicNumber: 12,
      title: "Ackermann Function",
      summary:
        "Deep nested recursion `A(m, n)` (`n + 1` when `m = 0`; `A(m - 1, 1)` when `m > 0, n = 0`; `A(m - 1, A(m, n - 1))` when `m > 0, n > 0`) and extreme growth bounds.",
      questions: [
        {
          id: "esc-u3-t12-q1",
          questionNumber: 1,
          unitId: "unit-3",
          topicId: "u3-t12",
          topicTitle: "Ackermann Function",
          title: "Implement Standard Ackermann Function A(m, n)",
          questionType: "coding",
          difficulty: "Beginner",
          problemDescription:
            "Implement the classic 3-branch Ackermann recursive function:\n1. If `m == 0`: return `n + 1`\n2. If `m > 0 && n == 0`: return `ack(m - 1, 1)`\n3. Otherwise: return `ack(m - 1, ack(m, n - 1))`",
          inputFormat: "Two small non-negative integers m and n.",
          outputFormat: "Single integer A(m, n).",
          examples: [{ input: "2 3", output: "9" }],
          constraints: ["0 <= m <= 3", "0 <= n <= 5"],
          starterCode: `#include <stdio.h>

int ack(int m, int n) {
    // Implement all 3 Ackermann recurrence cases
    return 0;
}

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    printf("%d\\n", ack(m, n));
    return 0;
}
`,
          defaultInput: "2 3",
          testCases: [
            { id: "tc-u3-t12-q1-1", label: "A(2, 3) = 9", stdin: "2 3", expectedStdout: "9" },
            { id: "tc-u3-t12-q1-2", label: "A(0, 7) = 8", stdin: "0 7", expectedStdout: "8" },
            { id: "tc-u3-t12-q1-3", label: "A(1, 4) = 6", stdin: "1 4", expectedStdout: "6" }
          ],
          hints: ["Keep small inputs (`m <= 3`)—even `A(4, 2)` overflows the entire universe's digits!"],
          sampleSolution: `// Ackermann follows 3 simple rules: if m == 0 return n + 1; else if n == 0 return ack(m - 1, 1); else return ack(m - 1, ack(m, n - 1)).
#include <stdio.h>

int ack(int m, int n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}

int main() {
    int m, n;
    // Read input values
    if (scanf("%d %d", &m, &n) == 2) {
        printf("%d\\n", ack(m, n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Ackermann follows 3 simple rules: if m == 0 return n + 1; else if n == 0 return ack(m - 1, 1); else return ack(m - 1, ack(m, n - 1))."
        },
        {
          id: "esc-u3-t12-q2",
          questionNumber: 2,
          unitId: "unit-3",
          topicId: "u3-t12",
          topicTitle: "Ackermann Function",
          title: "Trace Ackermann Invocation Count & Max Recursion Depth",
          questionType: "output-prediction",
          difficulty: "Beginner",
          problemDescription:
            "Instrument `ackTracked(m, n, depth, &calls, &maxDepth)` so you observe how quickly call count and call-stack depth grow even for tiny `(m, n)` inputs like `(2, 2)`. Output `Val=<v> Calls=<calls> MaxDepth=<maxDepth>`.",
          inputFormat: "Two small integers m and n.",
          outputFormat: "Val=<v> Calls=<calls> MaxDepth=<maxDepth>",
          examples: [{ input: "1 2", output: "Val=4 Calls=6 MaxDepth=4" }],
          constraints: ["0 <= m <= 3", "0 <= n <= 4"],
          starterCode: `#include <stdio.h>

int ackTracked(int m, int n, int depth, int *calls, int *maxDepth) {
    (*calls)++;
    if (depth > *maxDepth) *maxDepth = depth;
    // Complete 3 Ackermann branches propagating depth + 1
    return 0;
}

int main() {
    int m, n, calls = 0, maxDepth = 0;
    scanf("%d %d", &m, &n);
    int val = ackTracked(m, n, 1, &calls, &maxDepth);
    printf("Val=%d Calls=%d MaxDepth=%d\\n", val, calls, maxDepth);
    return 0;
}
`,
          defaultInput: "1 2",
          testCases: [
            { id: "tc-u3-t12-q2-1", label: "A(1, 2)", stdin: "1 2", expectedStdout: "Val=4 Calls=6 MaxDepth=4" },
            { id: "tc-u3-t12-q2-2", label: "A(2, 1)", stdin: "2 1", expectedStdout: "Val=5 Calls=14 MaxDepth=6" }
          ],
          hints: ["Pass `depth + 1` in both inner and outer calls on line 3 (`int inner = ackTracked(m, n - 1, depth + 1, ...); return ackTracked(m - 1, inner, depth + 1, ...);`)."],
          sampleSolution: `// Track current call depth on entry and exit while counting calls, showing how deeply Ackermann nests.
#include <stdio.h>

int ackTracked(int m, int n, int depth, int *calls, int *maxDepth) {
    (*calls)++;
    if (depth > *maxDepth) *maxDepth = depth;
    if (m == 0) return n + 1;
    if (n == 0) return ackTracked(m - 1, 1, depth + 1, calls, maxDepth);
    int inner = ackTracked(m, n - 1, depth + 1, calls, maxDepth);
    return ackTracked(m - 1, inner, depth + 1, calls, maxDepth);
}

int main() {
    int m, n, calls = 0, maxDepth = 0;
    // Read input values
    if (scanf("%d %d", &m, &n) == 2) {
        int val = ackTracked(m, n, 1, &calls, &maxDepth);
        printf("Val=%d Calls=%d MaxDepth=%d\\n", val, calls, maxDepth);
    }
    return 0;
}
`,
          solutionExplanation:
            "Track current call depth on entry and exit while counting calls, showing how deeply Ackermann nests."
        },
        {
          id: "esc-u3-t12-q3",
          questionNumber: 3,
          unitId: "unit-3",
          topicId: "u3-t12",
          topicTitle: "Ackermann Function",
          title: "Fix Swapped Parameter Order Inside Ackermann Branch 3",
          questionType: "error-fix",
          difficulty: "Easy/Intermediate",
          problemDescription:
            "In branch 3, a programmer accidentally wrote `ack(m, n - 1)` outside and `ack(m - 1, 1)` instead of `ack(m - 1, ack(m, n - 1))`—causing infinite self-recursion or completely wrong answers! Fix branch 3 so `A(3, 2)` equals `29`.",
          inputFormat: "Integers m and n.",
          outputFormat: "Single integer A(m, n).",
          examples: [{ input: "3 2", output: "29" }],
          constraints: ["0 <= m <= 3", "0 <= n <= 5"],
          starterCode: `#include <stdio.h>

int ack(int m, int n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m, ack(m - 1, n - 1)); // BUG: swapped m and n-1!
}

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    printf("%d\\n", ack(m, n));
    return 0;
}
`,
          defaultInput: "3 2",
          testCases: [
            { id: "tc-u3-t12-q3-1", label: "A(3, 2) = 29", stdin: "3 2", expectedStdout: "29" },
            { id: "tc-u3-t12-q3-2", label: "A(3, 3) = 61", stdin: "3 3", expectedStdout: "61" }
          ],
          hints: ["Correct line 6 is `return ack(m - 1, ack(m, n - 1));`."],
          sampleSolution: `#include <stdio.h>

int ack(int m, int n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}

int main() {
    int m, n;
    if (scanf("%d %d", &m, &n) == 2) {
        printf("%d\\n", ack(m, n));
    }
    return 0;
}
`,
          solutionExplanation:
            "Keep the order ack(m - 1, ack(m, n - 1)) exact so m shrinks toward 0 and the recursion finishes cleanly."
        },
        {
          id: "esc-u3-t12-q4",
          questionNumber: 4,
          unitId: "unit-3",
          topicId: "u3-t12",
          topicTitle: "Ackermann Function",
          title: "Verify Closed-Form Identities for Low Ackermann Tiers",
          questionType: "conceptual",
          difficulty: "Intermediate",
          problemDescription:
            "Because Ackermann has closed mathematical patterns for `m <= 3` (`A(1, n) = n + 2`, `A(2, n) = 2n + 3`, `A(3, n) = 2^(n + 3) - 3`), compute BOTH `ack(m, n)` recursively AND the direct formula `2^(n+3) - 3` when `m == 3` to verify they match identically (`Match=YES`).",
          inputFormat: "Integer n (0 to 5).",
          outputFormat: "Ack=<val> Formula=<val> Match=YES",
          examples: [{ input: "2", output: "Ack=29 Formula=29 Match=YES" }],
          constraints: ["0 <= n <= 5 (evaluates m = 3)"],
          starterCode: `#include <stdio.h>

int ack(int m, int n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}

int main() {
    int n;
    scanf("%d", &n);
    int r = ack(3, n);
    // Compute formula (1 << (n + 3)) - 3 and verify equality
    
    return 0;
}
`,
          defaultInput: "2",
          testCases: [
            { id: "tc-u3-t12-q4-1", label: "n = 2", stdin: "2", expectedStdout: "Ack=29 Formula=29 Match=YES" },
            { id: "tc-u3-t12-q4-2", label: "n = 4", stdin: "4", expectedStdout: "Ack=125 Formula=125 Match=YES" }
          ],
          hints: ["`(1 << (n + 3)) - 3` computes `2^(n + 3) - 3` cleanly via bit-shift."],
          sampleSolution: `#include <stdio.h>

int ack(int m, int n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}

int main() {
    int n;
    if (scanf("%d", &n) == 1) {
        int r = ack(3, n);
        int f = (1 << (n + 3)) - 3;
        printf("Ack=%d Formula=%d Match=%s\\n", r, f, (r == f) ? "YES" : "NO");
    }
    return 0;
}
`,
          solutionExplanation:
            "Small Ackermann cases match simple formulas like n + 1 for m = 0 and n + 2 for m = 1, letting us verify both match."
        },
        {
          id: "esc-u3-t12-q5",
          questionNumber: 5,
          unitId: "unit-3",
          topicId: "u3-t12",
          topicTitle: "Ackermann Function",
          title: "Bounded Stack-Safe Ackermann Evaluator With Overflow Guard",
          questionType: "application",
          difficulty: "Application-based",
          problemDescription:
            "Production benchmarks guard against calling `ack(m, n)` on inputs that exceed safe call-stack limits (`m >= 4 || (m == 3 && n > 6) || m < 0 || n < 0`). Write `safeAck(m, n)` checking safety bounds first: print `UNSAFE_STACK_DEPTH` if out of bounds, else compute and print `Result=<val>`.",
          inputFormat: "Two integers m and n.",
          outputFormat: "Result=<val> or UNSAFE_STACK_DEPTH",
          examples: [
            { input: "3 4", output: "Result=125" },
            { input: "4 2", output: "UNSAFE_STACK_DEPTH" }
          ],
          constraints: ["Never trigger stack overflow on large m, n inputs!"],
          starterCode: `#include <stdio.h>

int ack(int m, int n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    // Reject unsafe bounds before invoking ack(m, n)
    
    return 0;
}
`,
          defaultInput: "4 2",
          testCases: [
            { id: "tc-u3-t12-q5-1", label: "Guard A(4, 2)", stdin: "4 2", expectedStdout: "UNSAFE_STACK_DEPTH" },
            { id: "tc-u3-t12-q5-2", label: "Safe A(3, 4)", stdin: "3 4", expectedStdout: "Result=125" }
          ],
          hints: ["Check `if (m < 0 || n < 0 || m >= 4 || (m == 3 && n > 6))` first."],
          sampleSolution: `#include <stdio.h>

int ack(int m, int n) {
    if (m == 0) return n + 1;
    if (n == 0) return ack(m - 1, 1);
    return ack(m - 1, ack(m, n - 1));
}

int main() {
    int m, n;
    if (scanf("%d %d", &m, &n) == 2) {
        if (m < 0 || n < 0 || m >= 4 || (m == 3 && n > 6)) {
            printf("UNSAFE_STACK_DEPTH\\n");
        } else {
            printf("Result=%d\\n", ack(m, n));
        }
    }
    return 0;
}
`,
          solutionExplanation:
            "Check safe limits on m and n before calling Ackermann so extremely deep recursion never crashes the program."
        }
      ]
    }
  ]
};

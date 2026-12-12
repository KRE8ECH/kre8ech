import { CExercise } from "@/types/codelab";

export const UNIVERSITY_UNITS = [
  { unitNumber: 1, label: "Unit 1", title: "Unit 1 – Fundamentals of C Programming" },
  { unitNumber: 2, label: "Unit 2", title: "Unit 2 – Conditional Statements and Decision Making" },
  { unitNumber: 3, label: "Unit 3", title: "Unit 3 – Loops and Iteration" },
  { unitNumber: 4, label: "Unit 4", title: "Unit 4 – Arrays and Matrices" },
  { unitNumber: 5, label: "Unit 5", title: "Unit 5 – Functions" },
  { unitNumber: 6, label: "Unit 6", title: "Unit 6 – Preprocessor Directives" }
] as const;

export const cUniversitySyllabusExercises: CExercise[] = [
  // =========================================================
  // UNIT 1 – FUNDAMENTALS OF C PROGRAMMING (Q1–Q5)
  // =========================================================
  {
    id: "uni-q01",
    order: 1,
    serialNumber: 1,
    unitNumber: 1,
    unit: "Unit 1 – Fundamentals of C Programming",
    topic: "Basic Output",
    conceptTested: "Program structure, #include <stdio.h>, main(), and printf()",
    title: "Display Hello World",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to display \"Hello World\" on the screen using printf().",
    inputFormat: "No input is required.",
    outputFormat: "Print exactly: Hello World",
    examples: [
      {
        input: "(none)",
        output: "Hello World",
        explanation: "Use printf inside main() and return 0."
      }
    ],
    constraints: [
      "Include <stdio.h>",
      "Return 0 from main()",
      "Match exact spelling and capitalization"
    ],
    starterCode: `#include <stdio.h>

int main() {
    // Write your code to display Hello World
    
    return 0;
}
`,
    defaultInput: "",
    testCases: [
      {
        id: "tc-uni-01-1",
        label: "Sample Output",
        stdin: "",
        expectedStdout: "Hello World"
      }
    ],
    hints: [
      "Use printf(\"Hello World\\n\"); inside main().",
      "Do not forget the semicolon at the end of printf."
    ],
    solutionExplanation:
      "Every C program starts inside main(). Including <stdio.h> gives us printf() to print text on the screen. Returning 0 tells the computer the program ended cleanly.",
    sampleSolution: `#include <stdio.h>

int main() {
    printf("Hello World\\n");
    return 0;
}
`
  },
  {
    id: "uni-q02",
    order: 2,
    serialNumber: 2,
    unitNumber: 1,
    unit: "Unit 1 – Fundamentals of C Programming",
    topic: "Arithmetic Operators",
    conceptTested: "scanf(), arithmetic operators (+, -, *, /), and division-by-zero safety",
    title: "Arithmetic Operations on Two Numbers",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to read two floating-point numbers and display their addition, subtraction, multiplication, and division. If the second number is 0, print \"Division: Undefined (division by zero)\".",
    inputFormat: "Two space-separated numbers: a and b.",
    outputFormat:
      "Line 1: Addition: <sum with 2 decimals>\nLine 2: Subtraction: <diff with 2 decimals>\nLine 3: Multiplication: <prod with 2 decimals>\nLine 4: Division: <quotient with 2 decimals> (or Division: Undefined (division by zero))",
    examples: [
      {
        input: "10 4",
        output:
          "Addition: 14.00\nSubtraction: 6.00\nMultiplication: 40.00\nDivision: 2.50",
        explanation: "Using double/float ensures 10 / 4 prints 2.50 instead of 2."
      }
    ],
    constraints: ["-100000 <= a, b <= 100000", "Handle b == 0 without crashing"],
    starterCode: `#include <stdio.h>

int main() {
    double a, b;
    scanf("%lf %lf", &a, &b);

    // Compute and print Addition, Subtraction, Multiplication, and Division
    
    return 0;
}
`,
    defaultInput: "10 4",
    testCases: [
      {
        id: "tc-uni-02-1",
        label: "Sample Input (10 4)",
        stdin: "10 4",
        expectedStdout:
          "Addition: 14.00\nSubtraction: 6.00\nMultiplication: 40.00\nDivision: 2.50"
      },
      {
        id: "tc-uni-02-2",
        label: "Division by Zero Edge Case",
        stdin: "8 0",
        expectedStdout:
          "Addition: 8.00\nSubtraction: 8.00\nMultiplication: 0.00\nDivision: Undefined (division by zero)",
        isHidden: true
      },
      {
        id: "tc-uni-02-3",
        label: "Negative Decimal Numbers",
        stdin: "-5.5 2",
        expectedStdout:
          "Addition: -3.50\nSubtraction: -7.50\nMultiplication: -11.00\nDivision: -2.75",
        isHidden: true
      }
    ],
    hints: [
      "Use %.2f inside printf() to format decimal answers to two digits.",
      "Always check if (b == 0) before performing a / b."
    ],
    solutionExplanation:
      "We store both numbers as double so division keeps decimal digits. Before dividing, we check if b is zero to avoid an invalid calculation.",
    sampleSolution: `#include <stdio.h>

int main() {
    double a, b;
    if (scanf("%lf %lf", &a, &b) != 2) {
        return 1;
    }

    printf("Addition: %.2f\\n", a + b);
    printf("Subtraction: %.2f\\n", a - b);
    printf("Multiplication: %.2f\\n", a * b);

    if (b == 0) {
        printf("Division: Undefined (division by zero)\\n");
    } else {
        printf("Division: %.2f\\n", a / b);
    }

    return 0;
}
`
  },
  {
    id: "uni-q03",
    order: 3,
    serialNumber: 3,
    unitNumber: 1,
    unit: "Unit 1 – Fundamentals of C Programming",
    topic: "Variables & Swapping",
    conceptTested: "Temporary third variable assignment pattern",
    title: "Swap Two Numbers Using a Third Variable",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to read two integers a and b, swap their values using a third (temporary) variable, and print them before and after swapping.",
    inputFormat: "Two space-separated integers: a and b.",
    outputFormat:
      "Line 1: Before Swap: a = <a>, b = <b>\nLine 2: After Swap: a = <new_a>, b = <new_b>",
    examples: [
      {
        input: "5 12",
        output: "Before Swap: a = 5, b = 12\nAfter Swap: a = 12, b = 5",
        explanation: "Store a in temp, assign b to a, then assign temp to b."
      }
    ],
    constraints: ["-1000000 <= a, b <= 1000000"],
    starterCode: `#include <stdio.h>

int main() {
    int a, b, temp;
    scanf("%d %d", &a, &b);

    // Print before swap, swap using temp, then print after swap
    
    return 0;
}
`,
    defaultInput: "5 12",
    testCases: [
      {
        id: "tc-uni-03-1",
        label: "Positive Integers",
        stdin: "5 12",
        expectedStdout: "Before Swap: a = 5, b = 12\nAfter Swap: a = 12, b = 5"
      },
      {
        id: "tc-uni-03-2",
        label: "Negative and Zero",
        stdin: "-7 0",
        expectedStdout: "Before Swap: a = -7, b = 0\nAfter Swap: a = 0, b = -7",
        isHidden: true
      }
    ],
    hints: [
      "Follow the 3-step swap: temp = a; a = b; b = temp;",
      "If you do a = b directly first, the original value of a is lost."
    ],
    solutionExplanation:
      "Using a temporary variable keeps a safe copy of the first value while we replace a with b. Then we copy temp back into b so both values trade places.",
    sampleSolution: `#include <stdio.h>

int main() {
    int a, b, temp;
    if (scanf("%d %d", &a, &b) != 2) {
        return 1;
    }

    printf("Before Swap: a = %d, b = %d\\n", a, b);

    temp = a;
    a = b;
    b = temp;

    printf("After Swap: a = %d, b = %d\\n", a, b);

    return 0;
}
`
  },
  {
    id: "uni-q04",
    order: 4,
    serialNumber: 4,
    unitNumber: 1,
    unit: "Unit 1 – Fundamentals of C Programming",
    topic: "Expressions & Formulas",
    conceptTested: "Floating-point arithmetic and real-world formula evaluation",
    title: "Calculate Simple Interest",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to calculate Simple Interest using SI = (P * R * T) / 100 and also display the Total Amount (P + SI).",
    inputFormat:
      "Three space-separated numbers: Principal (P), Rate of interest per annum (R), and Time in years (T).",
    outputFormat:
      "Line 1: Simple Interest: <SI with 2 decimals>\nLine 2: Total Amount: <P + SI with 2 decimals>",
    examples: [
      {
        input: "1000 5 2",
        output: "Simple Interest: 100.00\nTotal Amount: 1100.00",
        explanation: "SI = (1000 * 5 * 2) / 100 = 100.00; Total = 1100.00."
      }
    ],
    constraints: ["0 <= P <= 10000000", "0 <= R <= 100", "0 <= T <= 100"],
    starterCode: `#include <stdio.h>

int main() {
    double principal, rate, time;
    scanf("%lf %lf %lf", &principal, &rate, &time);

    // Compute Simple Interest and Total Amount
    
    return 0;
}
`,
    defaultInput: "1000 5 2",
    testCases: [
      {
        id: "tc-uni-04-1",
        label: "Sample (1000 5 2)",
        stdin: "1000 5 2",
        expectedStdout: "Simple Interest: 100.00\nTotal Amount: 1100.00"
      },
      {
        id: "tc-uni-04-2",
        label: "Decimal Rate & Time",
        stdin: "2500 7.5 1.5",
        expectedStdout: "Simple Interest: 281.25\nTotal Amount: 2781.25",
        isHidden: true
      }
    ],
    hints: [
      "Use 100.0 so the division always preserves decimals.",
      "Total Amount equals principal + simpleInterest."
    ],
    solutionExplanation:
      "We read principal, rate, and time as doubles, multiply them together, and divide by 100.0 to get the Simple Interest. Adding SI to principal gives the final total amount.",
    sampleSolution: `#include <stdio.h>

int main() {
    double principal, rate, time;
    if (scanf("%lf %lf %lf", &principal, &rate, &time) != 3) {
        return 1;
    }

    double simpleInterest = (principal * rate * time) / 100.0;
    double totalAmount = principal + simpleInterest;

    printf("Simple Interest: %.2f\\n", simpleInterest);
    printf("Total Amount: %.2f\\n", totalAmount);

    return 0;
}
`
  },
  {
    id: "uni-q05",
    order: 5,
    serialNumber: 5,
    unitNumber: 1,
    unit: "Unit 1 – Fundamentals of C Programming",
    topic: "Macros & Constants",
    conceptTested: "#define macro substitution and parentheses safety in expressions",
    title: "Celsius to Fahrenheit Using #define Macro",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to convert a temperature from Celsius to Fahrenheit using a #define macro: F = (C * 9.0 / 5.0) + 32.0.",
    inputFormat: "A single number representing temperature in Celsius.",
    outputFormat: "Print: Fahrenheit: <F rounded to 2 decimal places>",
    examples: [
      {
        input: "100",
        output: "Fahrenheit: 212.00",
        explanation: "Boiling point of water: (100 * 9.0 / 5.0) + 32 = 212.00."
      }
    ],
    constraints: ["-273.15 <= C <= 10000", "Define and use a #define macro"],
    starterCode: `#include <stdio.h>

// Define macro C_TO_F(c) below
#define C_TO_F(c) (((c) * 9.0 / 5.0) + 32.0)

int main() {
    double celsius;
    scanf("%lf", &celsius);

    // Convert and print using C_TO_F macro
    
    return 0;
}
`,
    defaultInput: "100",
    testCases: [
      {
        id: "tc-uni-05-1",
        label: "Boiling Point (100 C)",
        stdin: "100",
        expectedStdout: "Fahrenheit: 212.00"
      },
      {
        id: "tc-uni-05-2",
        label: "Freezing Point (0 C)",
        stdin: "0",
        expectedStdout: "Fahrenheit: 32.00",
        isHidden: true
      },
      {
        id: "tc-uni-05-3",
        label: "Equal Point (-40 C)",
        stdin: "-40",
        expectedStdout: "Fahrenheit: -40.00",
        isHidden: true
      }
    ],
    hints: [
      "Wrap (c) in parentheses inside the macro so expressions like C_TO_F(a + b) evaluate safely.",
      "Use 9.0 / 5.0 (not 9 / 5) to avoid integer division returning 1."
    ],
    solutionExplanation:
      "A #define macro replaces text before compilation. Putting parentheses around (c) and the whole formula prevents operator precedence mistakes, and using 9.0 / 5.0 keeps decimals.",
    sampleSolution: `#include <stdio.h>

#define C_TO_F(c) (((c) * 9.0 / 5.0) + 32.0)

int main() {
    double celsius;
    if (scanf("%lf", &celsius) != 1) {
        return 1;
    }

    double fahrenheit = C_TO_F(celsius);
    printf("Fahrenheit: %.2f\\n", fahrenheit);

    return 0;
}
`
  },

  // =========================================================
  // UNIT 2 – CONDITIONAL STATEMENTS AND DECISION MAKING (Q6–Q10)
  // =========================================================
  {
    id: "uni-q06",
    order: 6,
    serialNumber: 6,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements and Decision Making",
    topic: "if-else Statement",
    conceptTested: "Modulo operator (%) and basic if-else branching",
    title: "Check Even or Odd",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to check whether a given integer is even or odd (works for positive, negative, and zero).",
    inputFormat: "A single integer n.",
    outputFormat: "Print \"<n> is Even\" or \"<n> is Odd\".",
    examples: [
      {
        input: "7",
        output: "7 is Odd",
        explanation: "7 % 2 is 1 (not zero), so 7 is odd."
      }
    ],
    constraints: ["-1000000000 <= n <= 1000000000"],
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    // Check if n is even or odd
    
    return 0;
}
`,
    defaultInput: "7",
    testCases: [
      {
        id: "tc-uni-06-1",
        label: "Odd Positive",
        stdin: "7",
        expectedStdout: "7 is Odd"
      },
      {
        id: "tc-uni-06-2",
        label: "Zero Edge Case",
        stdin: "0",
        expectedStdout: "0 is Even",
        isHidden: true
      },
      {
        id: "tc-uni-06-3",
        label: "Negative Even",
        stdin: "-14",
        expectedStdout: "-14 is Even",
        isHidden: true
      }
    ],
    hints: [
      "An integer is even when n % 2 == 0.",
      "This works for negative numbers too in C (e.g., -14 % 2 is 0)."
    ],
    solutionExplanation:
      "We divide the number by 2 and check the remainder using %. If the remainder is 0, the number is even; otherwise it is odd.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }

    if (n % 2 == 0) {
        printf("%d is Even\\n", n);
    } else {
        printf("%d is Odd\\n", n);
    }

    return 0;
}
`
  },
  {
    id: "uni-q07",
    order: 7,
    serialNumber: 7,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements and Decision Making",
    topic: "switch-case",
    conceptTested: "Multi-way branching with switch, break, default, and zero-division check",
    title: "Simple Calculator Using switch-case",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to design a simple calculator using switch-case supporting +, -, *, and /. Handle division by zero and invalid operators cleanly.",
    inputFormat: "Two numbers and an operator in the format: <a> <op> <b> (e.g., 12 * 3).",
    outputFormat:
      "Print \"Result: <value with 2 decimals>\", or \"Error: Division by zero\", or \"Error: Invalid operator\".",
    examples: [
      {
        input: "12 * 3",
        output: "Result: 36.00",
        explanation: "Use a space before %c in scanf(\"%lf %c %lf\") to skip spaces."
      }
    ],
    constraints: ["Supported operators: +, -, *, /", "Include break in every case"],
    starterCode: `#include <stdio.h>

int main() {
    double a, b;
    char op;
    scanf("%lf %c %lf", &a, &op, &b);

    // Use switch (op) to perform the calculation
    
    return 0;
}
`,
    defaultInput: "12 * 3",
    testCases: [
      {
        id: "tc-uni-07-1",
        label: "Multiplication",
        stdin: "12 * 3",
        expectedStdout: "Result: 36.00"
      },
      {
        id: "tc-uni-07-2",
        label: "Division by Zero",
        stdin: "9 / 0",
        expectedStdout: "Error: Division by zero",
        isHidden: true
      },
      {
        id: "tc-uni-07-3",
        label: "Invalid Operator",
        stdin: "5 ^ 2",
        expectedStdout: "Error: Invalid operator",
        isHidden: true
      }
    ],
    hints: [
      "Put a space before %c in scanf(\"%lf %c %lf\", &a, &op, &b).",
      "Always include break; at the end of each case so execution does not fall through."
    ],
    solutionExplanation:
      "switch-case matches the operator symbol directly. Inside the '/' case, we check if b is 0 before dividing. The default branch catches any unsupported operator.",
    sampleSolution: `#include <stdio.h>

int main() {
    double a, b;
    char op;
    if (scanf("%lf %c %lf", &a, &op, &b) != 3) {
        return 1;
    }

    switch (op) {
        case '+':
            printf("Result: %.2f\\n", a + b);
            break;
        case '-':
            printf("Result: %.2f\\n", a - b);
            break;
        case '*':
            printf("Result: %.2f\\n", a * b);
            break;
        case '/':
            if (b == 0) {
                printf("Error: Division by zero\\n");
            } else {
                printf("Result: %.2f\\n", a / b);
            }
            break;
        default:
            printf("Error: Invalid operator\\n");
            break;
    }

    return 0;
}
`
  },
  {
    id: "uni-q08",
    order: 8,
    serialNumber: 8,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements and Decision Making",
    topic: "Nested if-else",
    conceptTested: "Triangle inequality validation and nested conditional classification",
    title: "Classify Triangle Type Using Nested if-else",
    category: "Basics",
    difficulty: "Medium",
    problemDescription:
      "Write a C program to read three side lengths a, b, and c. First check whether they can form a valid triangle using the triangle inequality. If valid, use nested if-else to classify it as Equilateral, Isosceles, or Scalene.",
    inputFormat: "Three space-separated positive numbers: a b c.",
    outputFormat:
      "Print one of: \"Equilateral\", \"Isosceles\", \"Scalene\", or \"Invalid Triangle\".",
    examples: [
      {
        input: "5 5 8",
        output: "Isosceles",
        explanation: "Valid triangle with two equal sides."
      }
    ],
    constraints: [
      "Sides must be > 0",
      "Triangle inequality: a + b > c, a + c > b, b + c > a"
    ],
    starterCode: `#include <stdio.h>

int main() {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);

    // First verify valid triangle, then classify using nested if-else
    
    return 0;
}
`,
    defaultInput: "5 5 8",
    testCases: [
      {
        id: "tc-uni-08-1",
        label: "Isosceles",
        stdin: "5 5 8",
        expectedStdout: "Isosceles"
      },
      {
        id: "tc-uni-08-2",
        label: "Equilateral",
        stdin: "6 6 6",
        expectedStdout: "Equilateral",
        isHidden: true
      },
      {
        id: "tc-uni-08-3",
        label: "Scalene",
        stdin: "3 4 5",
        expectedStdout: "Scalene",
        isHidden: true
      },
      {
        id: "tc-uni-08-4",
        label: "Invalid Triangle Edge Case",
        stdin: "1 2 3",
        expectedStdout: "Invalid Triangle",
        isHidden: true
      }
    ],
    hints: [
      "A triangle is valid only when every side is positive AND the sum of any two sides is strictly greater than the third.",
      "Check equilateral (a == b && b == c) before isosceles (a == b || b == c || a == c)."
    ],
    solutionExplanation:
      "We first reject impossible triangles using the triangle inequality (for example 1, 2, 3 lies flat on a line). Inside the valid branch, nested if-else checks all three sides equal (Equilateral), any two equal (Isosceles), or all different (Scalene).",
    sampleSolution: `#include <stdio.h>

int main() {
    double a, b, c;
    if (scanf("%lf %lf %lf", &a, &b, &c) != 3) {
        return 1;
    }

    if (a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a) {
        if (a == b && b == c) {
            printf("Equilateral\\n");
        } else {
            if (a == b || b == c || a == c) {
                printf("Isosceles\\n");
            } else {
                printf("Scalene\\n");
            }
        }
    } else {
        printf("Invalid Triangle\\n");
    }

    return 0;
}
`
  },
  {
    id: "uni-q09",
    order: 9,
    serialNumber: 9,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements and Decision Making",
    topic: "Logical Operators",
    conceptTested: "Compound logical conditions (&&, ||) and century leap-year rules",
    title: "Check Leap Year Using Compound Conditions",
    category: "Basics",
    difficulty: "Medium",
    problemDescription:
      "Write a C program to check whether a given year is a leap year using a single compound logical condition (handling century edge cases like 1900 vs 2000).",
    inputFormat: "A single positive integer representing a year.",
    outputFormat: "Print \"<year> is a Leap Year\" or \"<year> is not a Leap Year\".",
    examples: [
      {
        input: "2000",
        output: "2000 is a Leap Year",
        explanation: "Divisible by 400, so it is a leap year."
      }
    ],
    constraints: ["1 <= year <= 9999"],
    starterCode: `#include <stdio.h>

int main() {
    int year;
    scanf("%d", &year);

    // Check leap year using (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)
    
    return 0;
}
`,
    defaultInput: "2000",
    testCases: [
      {
        id: "tc-uni-09-1",
        label: "Century Leap Year (2000)",
        stdin: "2000",
        expectedStdout: "2000 is a Leap Year"
      },
      {
        id: "tc-uni-09-2",
        label: "Century Non-Leap Year (1900)",
        stdin: "1900",
        expectedStdout: "1900 is not a Leap Year",
        isHidden: true
      },
      {
        id: "tc-uni-09-3",
        label: "Regular Leap Year (2024)",
        stdin: "2024",
        expectedStdout: "2024 is a Leap Year",
        isHidden: true
      },
      {
        id: "tc-uni-09-4",
        label: "Regular Non-Leap Year (2023)",
        stdin: "2023",
        expectedStdout: "2023 is not a Leap Year",
        isHidden: true
      }
    ],
    hints: [
      "Checking only year % 4 == 0 is wrong for 1900!",
      "Use: (year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)."
    ],
    solutionExplanation:
      "A year is a leap year if it divides by 4 and not by 100, OR if it divides by 400. That is why 2000 is a leap year while 1900 is not.",
    sampleSolution: `#include <stdio.h>

int main() {
    int year;
    if (scanf("%d", &year) != 1) {
        return 1;
    }

    if ((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)) {
        printf("%d is a Leap Year\\n", year);
    } else {
        printf("%d is not a Leap Year\\n", year);
    }

    return 0;
}
`
  },
  {
    id: "uni-q10",
    order: 10,
    serialNumber: 10,
    unitNumber: 2,
    unit: "Unit 2 – Conditional Statements and Decision Making",
    topic: "if-else-if vs switch-case",
    conceptTested: "ASCII character classification with if-else-if and equivalent switch-case rewrite",
    title: "Classify Character (if-else-if & switch-case)",
    category: "Basics",
    difficulty: "Medium",
    problemDescription:
      "Write a C program to classify a single character as a Vowel, Consonant, Digit, or Special Symbol using if-else-if. Also study/compare the equivalent switch-case rewrite provided in the reference demo.",
    inputFormat: "A single non-whitespace character ch.",
    outputFormat:
      "Print one of: \"Vowel\", \"Consonant\", \"Digit\", or \"Special Symbol\".",
    examples: [
      {
        input: "E",
        output: "Vowel",
        explanation: "Case-insensitive check handles both uppercase and lowercase vowels."
      }
    ],
    constraints: ["Handle both uppercase (A–Z) and lowercase (a–z) letters"],
    starterCode: `#include <stdio.h>

int main() {
    char ch;
    scanf(" %c", &ch);

    // Classify ch as Vowel, Consonant, Digit, or Special Symbol using if-else-if
    
    return 0;
}
`,
    defaultInput: "E",
    testCases: [
      {
        id: "tc-uni-10-1",
        label: "Uppercase Vowel",
        stdin: "E",
        expectedStdout: "Vowel"
      },
      {
        id: "tc-uni-10-2",
        label: "Lowercase Consonant",
        stdin: "k",
        expectedStdout: "Consonant",
        isHidden: true
      },
      {
        id: "tc-uni-10-3",
        label: "Digit Character",
        stdin: "9",
        expectedStdout: "Digit",
        isHidden: true
      },
      {
        id: "tc-uni-10-4",
        label: "Special Symbol",
        stdin: "@",
        expectedStdout: "Special Symbol",
        isHidden: true
      }
    ],
    hints: [
      "First check if ch is a letter ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')).",
      "Inside letters, check the 10 vowels (a,e,i,o,u,A,E,I,O,U). Otherwise check digits ('0'..'9')."
    ],
    solutionExplanation:
      "We compare the character's range using ASCII order: letters ('a'..'z' or 'A'..'Z'), digits ('0'..'9'), and everything else (Special Symbol). The alternate switch-case demo groups vowel cases together cleanly.",
    sampleSolution: `#include <stdio.h>

int main() {
    char ch;
    if (scanf(" %c", &ch) != 1) {
        return 1;
    }

    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u' ||
            ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U') {
            printf("Vowel\\n");
        } else {
            printf("Consonant\\n");
        }
    } else if (ch >= '0' && ch <= '9') {
        printf("Digit\\n");
    } else {
        printf("Special Symbol\\n");
    }

    return 0;
}
`,
    friendlyDemoCode: `#include <stdio.h>

// Equivalent rewrite using switch-case (grouped vowel fall-through cases)
int main() {
    char ch;
    printf("Enter a character: ");
    if (scanf(" %c", &ch) != 1) {
        return 1;
    }

    switch (ch) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            printf("Vowel\\n");
            break;
        default:
            if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
                printf("Consonant\\n");
            } else if (ch >= '0' && ch <= '9') {
                printf("Digit\\n");
            } else {
                printf("Special Symbol\\n");
            }
            break;
    }
    return 0;
}
`
  },

  // =========================================================
  // UNIT 3 – LOOPS AND ITERATION (Q11–Q16)
  // =========================================================
  {
    id: "uni-q11",
    order: 11,
    serialNumber: 11,
    unitNumber: 3,
    unit: "Unit 3 – Loops and Iteration",
    topic: "for Loop & Accumulator",
    conceptTested: "Accumulator loop pattern and safe integer range using long long",
    title: "Sum of First n Natural Numbers",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to calculate the sum of the first n natural numbers (1 + 2 + ... + n) using a loop.",
    inputFormat: "A single non-negative integer n.",
    outputFormat: "Print \"Sum: <result>\" (or \"Invalid input\" if n < 0).",
    examples: [
      {
        input: "10",
        output: "Sum: 55",
        explanation: "1 + 2 + 3 + ... + 10 = 55."
      }
    ],
    constraints: ["0 <= n <= 1000000"],
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    // Use a loop and long long sum to add 1..n
    
    return 0;
}
`,
    defaultInput: "10",
    testCases: [
      {
        id: "tc-uni-11-1",
        label: "n = 10",
        stdin: "10",
        expectedStdout: "Sum: 55"
      },
      {
        id: "tc-uni-11-2",
        label: "n = 0 Edge Case",
        stdin: "0",
        expectedStdout: "Sum: 0",
        isHidden: true
      },
      {
        id: "tc-uni-11-3",
        label: "Large n (100000)",
        stdin: "100000",
        expectedStdout: "Sum: 5000050000",
        isHidden: true
      }
    ],
    hints: [
      "Use long long sum = 0; so large values like n = 100000 do not overflow int.",
      "Always initialize sum to 0 before starting the loop."
    ],
    solutionExplanation:
      "We start sum at 0 and add each number from 1 up to n inside a for loop. Using long long prevents overflow when n is large.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }

    if (n < 0) {
        printf("Invalid input\\n");
        return 0;
    }

    long long sum = 0;
    for (int i = 1; i <= n; i++) {
        sum += i;
    }

    printf("Sum: %lld\\n", sum);
    return 0;
}
`
  },
  {
    id: "uni-q12",
    order: 12,
    serialNumber: 12,
    unitNumber: 3,
    unit: "Unit 3 – Loops and Iteration",
    topic: "Iterative Sequence",
    conceptTested: "Generating Fibonacci terms iteratively with sliding variables",
    title: "Fibonacci Series up to n Terms",
    category: "Basics",
    difficulty: "Easy",
    problemDescription:
      "Write a C program to display the first n terms of the Fibonacci series starting from 0 and 1, separated by single spaces.",
    inputFormat: "A single integer n (number of terms).",
    outputFormat:
      "Space-separated Fibonacci terms (or \"No terms\" if n <= 0).",
    examples: [
      {
        input: "7",
        output: "0 1 1 2 3 5 8",
        explanation: "Each term is the sum of the two previous terms."
      }
    ],
    constraints: ["0 <= n <= 50"],
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    // Print the first n Fibonacci terms separated by spaces
    
    return 0;
}
`,
    defaultInput: "7",
    testCases: [
      {
        id: "tc-uni-12-1",
        label: "7 Terms",
        stdin: "7",
        expectedStdout: "0 1 1 2 3 5 8"
      },
      {
        id: "tc-uni-12-2",
        label: "1 Term Edge Case",
        stdin: "1",
        expectedStdout: "0",
        isHidden: true
      },
      {
        id: "tc-uni-12-3",
        label: "0 Terms Edge Case",
        stdin: "0",
        expectedStdout: "No terms",
        isHidden: true
      }
    ],
    hints: [
      "Keep two variables: long long a = 0, b = 1; and update next = a + b; a = b; b = next;",
      "Print a space before every term except the first one."
    ],
    solutionExplanation:
      "We keep track of the last two Fibonacci numbers in a and b. On each loop turn, we print a, compute next = a + b, and shift a and b forward by one step.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }

    if (n <= 0) {
        printf("No terms\\n");
        return 0;
    }

    long long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%lld", a);
        long long next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
    return 0;
}
`
  },
  {
    id: "uni-q13",
    order: 13,
    serialNumber: 13,
    unitNumber: 3,
    unit: "Unit 3 – Loops and Iteration",
    topic: "Nested Loops",
    conceptTested: "Nested loops, early break optimization, and primality checking",
    title: "Prime Numbers Between 1 and 100",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a C program to print all prime numbers between 1 and 100 (inclusive) using nested loops, separated by single spaces.",
    inputFormat: "No input is required.",
    outputFormat: "All prime numbers from 2 to 97 on one line, separated by single spaces.",
    examples: [
      {
        input: "(none)",
        output:
          "2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97",
        explanation: "1 is NOT a prime number, so start checking from 2."
      }
    ],
    constraints: ["Use nested loops", "1 must be excluded"],
    starterCode: `#include <stdio.h>

int main() {
    // Use nested loops to print primes from 2 to 100
    
    return 0;
}
`,
    defaultInput: "",
    testCases: [
      {
        id: "tc-uni-13-1",
        label: "All Primes 1..100",
        stdin: "",
        expectedStdout:
          "2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97"
      }
    ],
    hints: [
      "Outer loop runs num from 2 to 100; inner loop checks divisors d from 2 while d * d <= num.",
      "Use break as soon as num % d == 0 so you stop testing unnecessary divisors."
    ],
    solutionExplanation:
      "A number greater than 1 is prime if no number from 2 up to its square root divides it evenly. The outer loop picks each candidate and the inner loop tests for factors.",
    sampleSolution: `#include <stdio.h>

int main() {
    int first = 1;
    for (int num = 2; num <= 100; num++) {
        int isPrime = 1;
        for (int d = 2; d * d <= num; d++) {
            if (num % d == 0) {
                isPrime = 0;
                break;
            }
        }
        if (isPrime) {
            if (!first) {
                printf(" ");
            }
            printf("%d", num);
            first = 0;
        }
    }
    printf("\\n");
    return 0;
}
`
  },
  {
    id: "uni-q14",
    order: 14,
    serialNumber: 14,
    unitNumber: 3,
    unit: "Unit 3 – Loops and Iteration",
    topic: "for vs while Loops",
    conceptTested: "Comparing equivalent for and while loop factorial calculations + edge cases",
    title: "Factorial Using Both for and while Loops",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a C program to calculate the factorial of a non-negative integer n using both a for loop and a while loop, and print both results so you can compare the two approaches. Handle negative input cleanly.",
    inputFormat: "A single integer n.",
    outputFormat:
      "If n >= 0:\nLine 1: Factorial (for loop): <val>\nLine 2: Factorial (while loop): <val>\nIf n < 0:\nInvalid input: negative number",
    examples: [
      {
        input: "5",
        output: "Factorial (for loop): 120\nFactorial (while loop): 120",
        explanation: "5! = 5 * 4 * 3 * 2 * 1 = 120 using both loops."
      }
    ],
    constraints: ["0 <= n <= 20 fits in unsigned long long / long long"],
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);

    // Compute factorial using both a for loop and a while loop
    
    return 0;
}
`,
    defaultInput: "5",
    testCases: [
      {
        id: "tc-uni-14-1",
        label: "5! Check",
        stdin: "5",
        expectedStdout: "Factorial (for loop): 120\nFactorial (while loop): 120"
      },
      {
        id: "tc-uni-14-2",
        label: "0! Edge Case",
        stdin: "0",
        expectedStdout: "Factorial (for loop): 1\nFactorial (while loop): 1",
        isHidden: true
      },
      {
        id: "tc-uni-14-3",
        label: "Negative Input",
        stdin: "-3",
        expectedStdout: "Invalid input: negative number",
        isHidden: true
      }
    ],
    hints: [
      "Remember 0! is defined as 1.",
      "Use long long so values up to 20! do not overflow."
    ],
    solutionExplanation:
      "Both loops multiply numbers from 1 to n and give the exact same result. A for loop keeps start, check, and increment neatly on one line (great when the count is known). A while loop separates those pieces (often clearer when waiting for a condition).",
    sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }

    if (n < 0) {
        printf("Invalid input: negative number\\n");
        return 0;
    }

    long long factFor = 1;
    for (int i = 1; i <= n; i++) {
        factFor *= i;
    }

    long long factWhile = 1;
    int j = 1;
    while (j <= n) {
        factWhile *= j;
        j++;
    }

    printf("Factorial (for loop): %lld\\n", factFor);
    printf("Factorial (while loop): %lld\\n", factWhile);
    return 0;
}
`
  },
  {
    id: "uni-q15",
    order: 15,
    serialNumber: 15,
    unitNumber: 3,
    unit: "Unit 3 – Loops and Iteration",
    topic: "Sentinel-Controlled Loop",
    conceptTested: "Indefinite while loop stopped by a negative sentinel value",
    title: "Sentinel-Controlled Sum and Count",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a sentinel-controlled C program that continuously reads integers until a negative number is entered. Do NOT include the negative sentinel in the sum or count. Display the total count and sum of valid non-negative numbers.",
    inputFormat: "Zero or more non-negative integers followed by a negative integer.",
    outputFormat: "Line 1: Count: <count>\nLine 2: Sum: <sum>",
    examples: [
      {
        input: "10 20 5 -1",
        output: "Count: 3\nSum: 35",
        explanation: "The loop stops at -1 without counting or adding -1."
      }
    ],
    constraints: ["Immediate negative input should output Count: 0 and Sum: 0"],
    starterCode: `#include <stdio.h>

int main() {
    int num, count = 0;
    long long sum = 0;

    // Read integers until a negative sentinel is entered
    
    return 0;
}
`,
    defaultInput: "10 20 5 -1",
    testCases: [
      {
        id: "tc-uni-15-1",
        label: "Three Values + Sentinel",
        stdin: "10 20 5 -1",
        expectedStdout: "Count: 3\nSum: 35"
      },
      {
        id: "tc-uni-15-2",
        label: "Immediate Sentinel",
        stdin: "-5",
        expectedStdout: "Count: 0\nSum: 0",
        isHidden: true
      },
      {
        id: "tc-uni-15-3",
        label: "Includes Zero Before Sentinel",
        stdin: "0 15 0 -2",
        expectedStdout: "Count: 3\nSum: 15",
        isHidden: true
      }
    ],
    hints: [
      "Read inside while (scanf(\"%d\", &num) == 1) and break immediately if (num < 0).",
      "Zero (0) is non-negative, so it should be counted."
    ],
    solutionExplanation:
      "A sentinel loop runs until a special stop value appears. Here we check num < 0 right after reading so the stop value is never added to sum or count.",
    sampleSolution: `#include <stdio.h>

int main() {
    int num;
    int count = 0;
    long long sum = 0;

    while (scanf("%d", &num) == 1) {
        if (num < 0) {
            break;
        }
        sum += num;
        count++;
    }

    printf("Count: %d\\n", count);
    printf("Sum: %lld\\n", sum);
    return 0;
}
`
  },
  {
    id: "uni-q16",
    order: 16,
    serialNumber: 16,
    unitNumber: 3,
    unit: "Unit 3 – Loops and Iteration",
    topic: "do-while & Menu-Driven Programs",
    conceptTested: "Repeating menu interaction using do-while and switch-case",
    title: "Menu-Driven Calculator (do-while & switch-case)",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a menu-driven C calculator using switch-case and a do-while loop. Menu choices: 1=Add, 2=Subtract, 3=Multiply, 4=Divide, 5=Exit. For choices 1–4, read two numbers a and b and print the result (with divide-by-zero protection). Repeat until the user enters 5.",
    inputFormat:
      "Repeated choice lines:\n- For choices 1–4: choice a b\n- For choice 5: 5 (exits loop)",
    outputFormat:
      "Print \"Result: <value with 2 decimals>\" for each valid operation, \"Error: Division by zero\" for divide by 0, \"Invalid choice\" for unknown menu numbers, and \"Exiting calculator.\" when 5 is entered.",
    examples: [
      {
        input: "1 10 5\n4 9 0\n5",
        output:
          "Result: 15.00\nError: Division by zero\nExiting calculator.",
        explanation: "Loop continues after each choice and stops only when choice == 5."
      }
    ],
    constraints: ["Use do-while and switch-case", "Always exit cleanly on choice 5"],
    starterCode: `#include <stdio.h>

int main() {
    int choice;
    double a, b;

    do {
        if (scanf("%d", &choice) != 1) break;
        // Handle choices 1..5 using switch-case
    } while (choice != 5);

    return 0;
}
`,
    defaultInput: "1 10 5\n4 9 0\n5",
    testCases: [
      {
        id: "tc-uni-16-1",
        label: "Add + Zero Div + Exit",
        stdin: "1 10 5\n4 9 0\n5",
        expectedStdout: "Result: 15.00\nError: Division by zero\nExiting calculator."
      },
      {
        id: "tc-uni-16-2",
        label: "Invalid Choice + Multiply + Exit",
        stdin: "9\n3 4 2.5\n5",
        expectedStdout: "Invalid choice\nResult: 10.00\nExiting calculator.",
        isHidden: true
      }
    ],
    hints: [
      "Only read a and b when choice is between 1 and 4.",
      "Keep the loop condition as while (choice != 5);."
    ],
    solutionExplanation:
      "A do-while loop guarantees the menu executes at least once before checking choice != 5. Inside, switch-case handles each arithmetic choice and prints a clear exit message on 5.",
    sampleSolution: `#include <stdio.h>

int main() {
    int choice = 5;
    double a, b;

    do {
        if (scanf("%d", &choice) != 1) {
            break;
        }

        switch (choice) {
            case 1:
                if (scanf("%lf %lf", &a, &b) == 2) {
                    printf("Result: %.2f\\n", a + b);
                }
                break;
            case 2:
                if (scanf("%lf %lf", &a, &b) == 2) {
                    printf("Result: %.2f\\n", a - b);
                }
                break;
            case 3:
                if (scanf("%lf %lf", &a, &b) == 2) {
                    printf("Result: %.2f\\n", a * b);
                }
                break;
            case 4:
                if (scanf("%lf %lf", &a, &b) == 2) {
                    if (b == 0) {
                        printf("Error: Division by zero\\n");
                    } else {
                        printf("Result: %.2f\\n", a / b);
                    }
                }
                break;
            case 5:
                printf("Exiting calculator.\\n");
                break;
            default:
                printf("Invalid choice\\n");
                break;
        }
    } while (choice != 5);

    return 0;
}
`
  },

  // =========================================================
  // UNIT 4 – ARRAYS AND MATRICES (Q17)
  // =========================================================
  {
    id: "uni-q17",
    order: 17,
    serialNumber: 17,
    unitNumber: 4,
    unit: "Unit 4 – Arrays and Matrices",
    topic: "2D Arrays & Matrices",
    conceptTested: "Square matrix indexing for primary (i == j) and secondary (i + j == n - 1) diagonals",
    title: "Sum of Diagonal Elements of a Square Matrix",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a C program to read an n × n square matrix and calculate both its Primary (main) diagonal sum and Secondary diagonal sum.",
    inputFormat:
      "First line: integer n (matrix size).\nNext n lines: n space-separated integers per row.",
    outputFormat:
      "Line 1: Primary Diagonal Sum: <primary>\nLine 2: Secondary Diagonal Sum: <secondary>",
    examples: [
      {
        input: "3\n1 2 3\n4 5 6\n7 8 9",
        output: "Primary Diagonal Sum: 15\nSecondary Diagonal Sum: 15",
        explanation: "Primary: 1 + 5 + 9 = 15. Secondary: 3 + 5 + 7 = 15."
      }
    ],
    constraints: ["1 <= n <= 20"],
    starterCode: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int mat[20][20];

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            scanf("%d", &mat[i][j]);
        }
    }

    // Calculate primary and secondary diagonal sums
    
    return 0;
}
`,
    defaultInput: "3\n1 2 3\n4 5 6\n7 8 9",
    testCases: [
      {
        id: "tc-uni-17-1",
        label: "3x3 Matrix",
        stdin: "3\n1 2 3\n4 5 6\n7 8 9",
        expectedStdout: "Primary Diagonal Sum: 15\nSecondary Diagonal Sum: 15"
      },
      {
        id: "tc-uni-17-2",
        label: "1x1 Matrix Edge Case",
        stdin: "1\n42",
        expectedStdout: "Primary Diagonal Sum: 42\nSecondary Diagonal Sum: 42",
        isHidden: true
      },
      {
        id: "tc-uni-17-3",
        label: "2x2 Matrix with Negatives",
        stdin: "2\n-3 4\n7 10",
        expectedStdout: "Primary Diagonal Sum: 7\nSecondary Diagonal Sum: 11",
        isHidden: true
      }
    ],
    hints: [
      "Primary diagonal elements are at mat[i][i].",
      "Secondary diagonal elements are at mat[i][n - 1 - i]."
    ],
    solutionExplanation:
      "In a square matrix, you only need one loop from i = 0 to n - 1 to sum both diagonals: mat[i][i] gives the top-left to bottom-right diagonal, and mat[i][n - 1 - i] gives the top-right to bottom-left diagonal.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 20) {
        return 1;
    }

    int mat[20][20];
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (scanf("%d", &mat[i][j]) != 1) {
                return 1;
            }
        }
    }

    long long primarySum = 0;
    long long secondarySum = 0;
    for (int i = 0; i < n; i++) {
        primarySum += mat[i][i];
        secondarySum += mat[i][n - 1 - i];
    }

    printf("Primary Diagonal Sum: %lld\\n", primarySum);
    printf("Secondary Diagonal Sum: %lld\\n", secondarySum);
    return 0;
}
`
  },

  // =========================================================
  // UNIT 5 – FUNCTIONS (Q18)
  // =========================================================
  {
    id: "uni-q18",
    order: 18,
    serialNumber: 18,
    unitNumber: 5,
    unit: "Unit 5 – Functions",
    topic: "Call by Value",
    conceptTested: "User-defined functions, parameter copying, and stack frame isolation",
    title: "Swap Two Numbers Using Function (Call by Value)",
    category: "Intermediate",
    difficulty: "Medium",
    problemDescription:
      "Write a C program that passes two integers a and b to a user-defined function swapByValue(int x, int y) using call by value. Print the values inside the function after swapping and back inside main() after the call to show why call by value does NOT modify the original variables.",
    inputFormat: "Two space-separated integers: a and b.",
    outputFormat:
      "Line 1: Before call (main): a = <a>, b = <b>\nLine 2: Inside function (swapped copy): x = <b>, y = <a>\nLine 3: After call (main): a = <a>, b = <b>",
    examples: [
      {
        input: "10 25",
        output:
          "Before call (main): a = 10, b = 25\nInside function (swapped copy): x = 25, y = 10\nAfter call (main): a = 10, b = 25",
        explanation: "x and y are only copies of a and b, so main's a and b stay unchanged."
      }
    ],
    constraints: ["Must define and call a separate swapByValue(int x, int y) function"],
    starterCode: `#include <stdio.h>

void swapByValue(int x, int y) {
    // Swap x and y and print inside function
}

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    // Print before call, call swapByValue(a, b), then print after call
    
    return 0;
}
`,
    defaultInput: "10 25",
    testCases: [
      {
        id: "tc-uni-18-1",
        label: "Sample (10 25)",
        stdin: "10 25",
        expectedStdout:
          "Before call (main): a = 10, b = 25\nInside function (swapped copy): x = 25, y = 10\nAfter call (main): a = 10, b = 25"
      },
      {
        id: "tc-uni-18-2",
        label: "Negative Pair",
        stdin: "-4 9",
        expectedStdout:
          "Before call (main): a = -4, b = 9\nInside function (swapped copy): x = 9, y = -4\nAfter call (main): a = -4, b = 9",
        isHidden: true
      }
    ],
    hints: [
      "Declare parameters as plain int (not int *pointers) for call by value.",
      "Notice that changing x and y does not affect a and b in main()."
    ],
    solutionExplanation:
      "In call by value, C copies the values of a and b into new local variables x and y inside the function. Swapping x and y only swaps those copies, leaving main()'s original variables unchanged.",
    sampleSolution: `#include <stdio.h>

void swapByValue(int x, int y) {
    int temp = x;
    x = y;
    y = temp;
    printf("Inside function (swapped copy): x = %d, y = %d\\n", x, y);
}

int main() {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) {
        return 1;
    }

    printf("Before call (main): a = %d, b = %d\\n", a, b);
    swapByValue(a, b);
    printf("After call (main): a = %d, b = %d\\n", a, b);

    return 0;
}
`
  },

  // =========================================================
  // UNIT 6 – PREPROCESSOR DIRECTIVES (Q19)
  // =========================================================
  {
    id: "uni-q19",
    order: 19,
    serialNumber: 19,
    unitNumber: 6,
    unit: "Unit 6 – Preprocessor Directives",
    topic: "Conditional Compilation",
    conceptTested: "#define, #ifndef, #if DEBUG == 1, #else, and #endif directives",
    title: "Conditional Compilation with DEBUG Macro",
    category: "Advanced",
    difficulty: "Hard",
    problemDescription:
      "Write a C program that reads two integers a and b, computes their sum, and uses conditional compilation (#if DEBUG == 1) to print additional debugging information ONLY when DEBUG is defined as 1. Define DEBUG as 1 by default using #ifndef DEBUG so it can also be overridden with -DDEBUG=0.",
    inputFormat: "Two space-separated integers: a and b.",
    outputFormat:
      "When DEBUG == 1:\nLine 1: [DEBUG] Input read: a = <a>, b = <b>\nLine 2: [DEBUG] Computed sum = <a+b>\nLine 3: Sum: <a+b>\nWhen DEBUG != 1:\nLine 1: Sum: <a+b>",
    examples: [
      {
        input: "8 12",
        output:
          "[DEBUG] Input read: a = 8, b = 12\n[DEBUG] Computed sum = 20\nSum: 20",
        explanation: "With #define DEBUG 1, the compiler includes the [DEBUG] printf lines."
      }
    ],
    constraints: [
      "Use #ifndef DEBUG / #define DEBUG 1 / #endif",
      "Wrap debug print statements inside #if DEBUG == 1 ... #endif"
    ],
    starterCode: `#include <stdio.h>

#ifndef DEBUG
#define DEBUG 1
#endif

int main() {
    int a, b;
    scanf("%d %d", &a, &b);

    int sum = a + b;
    // Use #if DEBUG == 1 ... #endif to print debug details

    printf("Sum: %d\\n", sum);
    return 0;
}
`,
    defaultInput: "8 12",
    testCases: [
      {
        id: "tc-uni-19-1",
        label: "DEBUG=1 Default Output",
        stdin: "8 12",
        expectedStdout:
          "[DEBUG] Input read: a = 8, b = 12\n[DEBUG] Computed sum = 20\nSum: 20"
      },
      {
        id: "tc-uni-19-2",
        label: "Negative Integers with DEBUG=1",
        stdin: "-5 9",
        expectedStdout:
          "[DEBUG] Input read: a = -5, b = 9\n[DEBUG] Computed sum = 4\nSum: 4",
        isHidden: true
      }
    ],
    hints: [
      "Use #if DEBUG == 1 (not a runtime if statement) so the preprocessor removes debug code when DEBUG is 0.",
      "Every #if must be closed with #endif."
    ],
    solutionExplanation:
      "The preprocessor runs before the compiler. With #if DEBUG == 1, those debug lines are only included in the compiled program when DEBUG is 1. When DEBUG is set to 0, those lines are completely skipped with zero runtime cost.",
    sampleSolution: `#include <stdio.h>

#ifndef DEBUG
#define DEBUG 1
#endif

int main() {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) {
        return 1;
    }

    int sum = a + b;

#if DEBUG == 1
    printf("[DEBUG] Input read: a = %d, b = %d\\n", a, b);
    printf("[DEBUG] Computed sum = %d\\n", sum);
#endif

    printf("Sum: %d\\n", sum);
    return 0;
}
`
  }
];

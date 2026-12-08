import { IntegratedCQuestionData } from "@/components/codelab/IntegratedCWorkspace";

/**
 * Beginner-oriented interactive C demonstration programs with simple input
 * prompts, descriptive printf() messages, simple variable names, and helpful
 * beginner comments covering all core topics.
 */
export const cBeginnerDemos: IntegratedCQuestionData[] = [
  {
    id: "demo-age",
    track: "c",
    title: "Age Input & Descriptive Output",
    topic: "Basic Input & Output",
    categoryLabel: "Beginner Demo • stdio.h",
    questionTypeLabel: "Demo 1 • scanf(\"%d\")",
    difficulty: "Beginner",
    problemDescription:
      "Reads a person's age and prints a clear message instead of printing only a raw number.",
    inputFormat: "Enter one integer age (for example: 18).",
    outputFormat: "Prints: Enter your age: Your Age is: 18",
    examples: [{ input: "18", output: "Enter your age: Your Age is: 18" }],
    constraints: ["1 <= age <= 120"],
    starterCode: `#include <stdio.h>

int main() {
    int age;

    // Ask the user to enter their age
    printf("Enter your age: ");

    // Read one whole number from input
    if (scanf("%d", &age) != 1) {
        printf("Please enter a valid number for age.\\n");
        return 1;
    }

    // Print the result with a clear label
    printf("Your Age is: %d\\n", age);

    return 0;
}
`,
    defaultInput: "18",
    testCases: [],
    hints: ["Click Run Code, enter 18 in the terminal prompt, and press Enter."],
    solutionExplanation:
      "First, the program asks for your age using printf. Next, scanf stores the number inside the age variable. Finally, printf shows 'Your Age is:' followed by the number so the output is easy to understand.",
    sampleSolution: `#include <stdio.h>

int main() {
    int age;

    // Ask the user to enter their age
    printf("Enter your age: ");

    if (scanf("%d", &age) != 1) {
        printf("Please enter a valid number for age.\\n");
        return 1;
    }

    // Print a clear output message
    printf("Your Age is: %d\\n", age);

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-two-numbers",
    track: "c",
    title: "Addition & Multiplication of Two Numbers",
    topic: "Operators & Expressions",
    categoryLabel: "Beginner Demo • Arithmetic",
    questionTypeLabel: "Demo 2 • scanf(\"%d %d\")",
    difficulty: "Beginner",
    problemDescription:
      "Reads two integers and prints their sum and product using simple, descriptive labels.",
    inputFormat: "Enter two integers separated by a space (for example: 12 5).",
    outputFormat: "Prints labeled Sum is and Product is lines.",
    examples: [
      {
        input: "12 5",
        output: "Enter two numbers (a b): Sum is: 17\nProduct is: 60"
      }
    ],
    constraints: ["Standard integers"],
    starterCode: `#include <stdio.h>

int main() {
    int a, b;

    // Ask for two whole numbers
    printf("Enter two numbers (a b): ");

    if (scanf("%d %d", &a, &b) != 2) {
        printf("Please enter two numbers separated by space.\\n");
        return 1;
    }

    int sum = a + b;
    int product = a * b;

    // Show clear labels so the user knows what each number means
    printf("Sum is: %d\\n", sum);
    printf("Product is: %d\\n", product);

    return 0;
}
`,
    defaultInput: "12 5",
    testCases: [],
    hints: ["Enter two numbers separated by space, like 12 5, in the terminal prompt."],
    solutionExplanation:
      "The program reads two numbers into variables a and b. It adds them into sum, multiplies them into product, and prints clear messages like 'Sum is:' and 'Product is:'.",
    sampleSolution: `#include <stdio.h>

int main() {
    int a, b;

    printf("Enter two numbers (a b): ");
    if (scanf("%d %d", &a, &b) != 2) {
        printf("Please enter two numbers separated by space.\\n");
        return 1;
    }

    int sum = a + b;
    int product = a * b;

    printf("Sum is: %d\\n", sum);
    printf("Product is: %d\\n", product);

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-string-name",
    track: "c",
    title: "Name Greeting (String Input)",
    topic: "Strings",
    categoryLabel: "Beginner Demo • Strings",
    questionTypeLabel: "Demo 3 • scanf(\"%49s\")",
    difficulty: "Beginner",
    problemDescription:
      "Reads a student's first name into a character array and prints a friendly welcome message.",
    inputFormat: "Enter one word name (for example: Aarav).",
    outputFormat: "Prints a greeting with the entered name.",
    examples: [
      {
        input: "Aarav",
        output: "Enter your first name: Hello, Aarav! Welcome to C programming."
      }
    ],
    constraints: ["Name length <= 49 characters"],
    starterCode: `#include <stdio.h>

int main() {
    char name[50];

    // Ask the user for their name
    printf("Enter your first name: ");

    // %49s keeps one extra byte free for the ending '\\0' character
    if (scanf("%49s", name) != 1) {
        printf("Please enter a valid name.\\n");
        return 1;
    }

    printf("Hello, %s! Welcome to C programming.\\n", name);

    return 0;
}
`,
    defaultInput: "Aarav",
    testCases: [],
    hints: ["Strings do not need & before the array name in scanf."],
    solutionExplanation:
      "A character array named name holds up to 49 letters. scanf reads the word, and printf prints a friendly welcome sentence with %s.",
    sampleSolution: `#include <stdio.h>

int main() {
    char name[50];

    printf("Enter your first name: ");
    if (scanf("%49s", name) != 1) {
        printf("Please enter a valid name.\\n");
        return 1;
    }

    printf("Hello, %s! Welcome to C programming.\\n", name);

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-currency-notes",
    track: "c",
    title: "ATM Currency Notes Breakdown",
    topic: "Division & Modulo",
    categoryLabel: "Beginner Demo • ATM Notes",
    questionTypeLabel: "Demo 4 • Notes Breakdown",
    difficulty: "Beginner",
    problemDescription:
      "Calculates how many 500, 100, and 10 currency notes are needed for an entered amount, with clear labels on every line.",
    inputFormat: "Enter one positive integer amount (for example: 1320).",
    outputFormat: "500 Notes: <n500>\n100 Notes: <n100>\n10 Notes: <n10>",
    examples: [
      {
        input: "1320",
        output: "Enter amount: 500 Notes: 2\n100 Notes: 3\n10 Notes: 2\nRemaining Amount: 0"
      }
    ],
    constraints: ["amount >= 0"],
    starterCode: `#include <stdio.h>

int main() {
    int amount;

    printf("Enter amount: ");
    if (scanf("%d", &amount) != 1 || amount < 0) {
        printf("Please enter a valid positive amount.\\n");
        return 1;
    }

    int left = amount;

    // Start with the biggest currency note first
    int n500 = left / 500;
    left = left % 500;

    int n100 = left / 100;
    left = left % 100;

    int n10 = left / 10;
    left = left % 10;

    // Print clear labels instead of bare numbers
    printf("500 Notes: %d\\n", n500);
    printf("100 Notes: %d\\n", n100);
    printf("10 Notes: %d\\n", n10);
    printf("Remaining Amount: %d\\n", left);

    return 0;
}
`,
    defaultInput: "1320",
    testCases: [],
    hints: ["Division (/) finds note count and modulo (%) finds the leftover money."],
    solutionExplanation:
      "We start with the biggest currency note. First, we find how many 500 notes are needed using division (/). Then we use modulo (%) to keep only the leftover money and calculate 100 and 10 notes.",
    sampleSolution: `#include <stdio.h>

int main() {
    int amount;

    printf("Enter amount: ");
    if (scanf("%d", &amount) != 1 || amount < 0) {
        printf("Please enter a valid positive amount.\\n");
        return 1;
    }

    int left = amount;

    int n500 = left / 500;
    left = left % 500;

    int n100 = left / 100;
    left = left % 100;

    int n10 = left / 10;
    left = left % 10;

    printf("500 Notes: %d\\n", n500);
    printf("100 Notes: %d\\n", n100);
    printf("10 Notes: %d\\n", n10);
    printf("Remaining Amount: %d\\n", left);

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-arrays",
    track: "c",
    title: "Print Elements of an Array",
    topic: "1D Arrays",
    categoryLabel: "Beginner Demo • Arrays",
    questionTypeLabel: "Demo 5 • Array Display",
    difficulty: "Beginner",
    problemDescription:
      "Reads N numbers into an array and prints them with a clear message: 'Elements of the array are: ...'.",
    inputFormat: "Line 1: N\nLine 2: N integers.",
    outputFormat: "Elements of the array are: <items>\nSum of array elements is: <sum>",
    examples: [
      {
        input: "4\n10 20 30 40",
        output:
          "Enter how many numbers: Enter 4 numbers: Elements of the array are: 10 20 30 40\nSum of array elements is: 100"
      }
    ],
    constraints: ["1 <= N <= 50"],
    starterCode: `#include <stdio.h>

int main() {
    int count;
    int numbers[50];
    int sum = 0;

    printf("Enter how many numbers: ");
    if (scanf("%d", &count) != 1 || count <= 0 || count > 50) {
        printf("Please enter a count between 1 and 50.\\n");
        return 1;
    }

    printf("Enter %d numbers: ", count);
    for (int i = 0; i < count; i++) {
        scanf("%d", &numbers[i]);
        sum += numbers[i];
    }

    // Print clear description before listing array values
    printf("Elements of the array are: ");
    for (int i = 0; i < count; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\\n");
    printf("Sum of array elements is: %d\\n", sum);

    return 0;
}
`,
    defaultInput: "4\n10 20 30 40",
    testCases: [],
    hints: ["Use Shift+Enter inside the terminal prompt to type N on line 1 and the numbers on line 2."],
    solutionExplanation:
      "A loop stores each input number in numbers[i] and adds it to sum. A second loop prints every element after a clear label.",
    sampleSolution: `#include <stdio.h>

int main() {
    int count;
    int numbers[50];
    int sum = 0;

    printf("Enter how many numbers: ");
    if (scanf("%d", &count) != 1 || count <= 0 || count > 50) {
        printf("Please enter a count between 1 and 50.\\n");
        return 1;
    }

    printf("Enter %d numbers: ", count);
    for (int i = 0; i < count; i++) {
        scanf("%d", &numbers[i]);
        sum += numbers[i];
    }

    printf("Elements of the array are: ");
    for (int i = 0; i < count; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\\n");
    printf("Sum of array elements is: %d\\n", sum);

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-fact-fib",
    track: "c",
    title: "Factorial & Fibonacci Series",
    topic: "Loops & Recursion Concepts",
    categoryLabel: "Beginner Demo • Loops",
    questionTypeLabel: "Demo 6 • Factorial & Fibonacci",
    difficulty: "Beginner",
    problemDescription:
      "Computes N factorial and the first N Fibonacci terms, printing clear labels: 'Factorial is:' and 'Fibonacci Series:'.",
    inputFormat: "Enter a small integer N (for example: 6).",
    outputFormat: "Factorial is: <value>\nFibonacci Series: <terms>",
    examples: [
      {
        input: "6",
        output: "Enter N: Factorial is: 720\nFibonacci Series: 0 1 1 2 3 5"
      }
    ],
    constraints: ["1 <= N <= 20"],
    starterCode: `#include <stdio.h>

int main() {
    int n;

    printf("Enter N: ");
    if (scanf("%d", &n) != 1 || n < 1 || n > 20) {
        printf("Please enter a number between 1 and 20.\\n");
        return 1;
    }

    // 1. Calculate Factorial (1 * 2 * ... * n)
    long long factorial = 1;
    for (int i = 1; i <= n; i++) {
        factorial *= i;
    }
    printf("Factorial is: %lld\\n", factorial);

    // 2. Print Fibonacci Series (each number is the sum of the previous two)
    printf("Fibonacci Series: ");
    long long first = 0, second = 1;
    for (int i = 0; i < n; i++) {
        printf("%lld ", first);
        long long next = first + second;
        first = second;
        second = next;
    }
    printf("\\n");

    return 0;
}
`,
    defaultInput: "6",
    testCases: [],
    hints: ["Keep N up to 20 so the factorial fits inside long long."],
    solutionExplanation:
      "To find the factorial, multiply all numbers from 1 up to N. For Fibonacci, start with 0 and 1 and keep adding the last two numbers to get the next one.",
    sampleSolution: `#include <stdio.h>

int main() {
    int n;

    printf("Enter N: ");
    if (scanf("%d", &n) != 1 || n < 1 || n > 20) {
        printf("Please enter a number between 1 and 20.\\n");
        return 1;
    }

    long long factorial = 1;
    for (int i = 1; i <= n; i++) {
        factorial *= i;
    }
    printf("Factorial is: %lld\\n", factorial);

    printf("Fibonacci Series: ");
    long long first = 0, second = 1;
    for (int i = 0; i < n; i++) {
        printf("%lld ", first);
        long long next = first + second;
        first = second;
        second = next;
    }
    printf("\\n");

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-pointers",
    track: "c",
    title: "Pointers Explained Clearly",
    topic: "Pointers",
    categoryLabel: "Beginner Demo • Pointers",
    questionTypeLabel: "Demo 7 • Pointers",
    difficulty: "Beginner",
    problemDescription:
      "Reads a number into variable value, points ptr to its memory address, and prints both the value through the pointer and the updated value clearly.",
    inputFormat: "Enter one integer (for example: 25).",
    outputFormat: "Prints Original value, Value using pointer, and Updated value.",
    examples: [
      {
        input: "25",
        output:
          "Enter a number: Original value is: 25\nValue using pointer (*ptr) is: 25\nAfter adding 10 through pointer, value is: 35"
      }
    ],
    constraints: ["Standard integer"],
    starterCode: `#include <stdio.h>

int main() {
    int value;

    printf("Enter a number: ");
    if (scanf("%d", &value) != 1) {
        printf("Please enter a valid number.\\n");
        return 1;
    }

    // Store the memory location (&value) inside pointer ptr
    int *ptr = &value;

    printf("Original value is: %d\\n", value);
    printf("Value using pointer (*ptr) is: %d\\n", *ptr);

    // Changing *ptr updates the original variable directly
    *ptr = *ptr + 10;
    printf("After adding 10 through pointer, value is: %d\\n", value);

    return 0;
}
`,
    defaultInput: "25",
    testCases: [],
    hints: ["&value gives the memory address; *ptr reads or changes the number at that address."],
    solutionExplanation:
      "A pointer simply stores the memory location of another variable. Using *ptr lets us read or change the value inside value directly.",
    sampleSolution: `#include <stdio.h>

int main() {
    int value;

    printf("Enter a number: ");
    if (scanf("%d", &value) != 1) {
        printf("Please enter a valid number.\\n");
        return 1;
    }

    int *ptr = &value;

    printf("Original value is: %d\\n", value);
    printf("Value using pointer (*ptr) is: %d\\n", *ptr);

    *ptr = *ptr + 10;
    printf("After adding 10 through pointer, value is: %d\\n", value);

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-structures-files",
    track: "c",
    title: "Student Structure & File Save Status",
    topic: "Structures & File Handling",
    categoryLabel: "Beginner Demo • Struct & Files",
    questionTypeLabel: "Demo 8 • Struct & File I/O",
    difficulty: "Beginner",
    problemDescription:
      "Stores a student's name and marks inside a struct, writes it to a file, reads it back, and prints clear field labels and file status messages.",
    inputFormat: "Enter Name and Marks (for example: Riya 92).",
    outputFormat: "Prints clear file write/read success messages and student fields.",
    examples: [
      {
        input: "Riya 92",
        output:
          "Enter student name and marks: File saved successfully.\nStudent Name: Riya\nStudent Marks: 92"
      }
    ],
    constraints: ["Name single word <= 49 chars"],
    starterCode: `#include <stdio.h>

struct Student {
    char name[50];
    int marks;
};

int main() {
    struct Student s;

    printf("Enter student name and marks: ");
    if (scanf("%49s %d", s.name, &s.marks) != 2) {
        printf("Invalid student input.\\n");
        return 1;
    }

    // 1. Open file to save record
    FILE *fp = fopen("student_demo.txt", "w");
    if (fp == NULL) {
        printf("Error: Could not open file for writing.\\n");
        return 1;
    }
    fprintf(fp, "%s %d\\n", s.name, s.marks);
    fclose(fp);
    printf("File saved successfully.\\n");

    // 2. Open file again to verify saved data
    struct Student loaded;
    fp = fopen("student_demo.txt", "r");
    if (fp == NULL) {
        printf("Error: Could not open file for reading.\\n");
        return 1;
    }
    fscanf(fp, "%49s %d", loaded.name, &loaded.marks);
    fclose(fp);

    printf("Student Name: %s\\n", loaded.name);
    printf("Student Marks: %d\\n", loaded.marks);

    return 0;
}
`,
    defaultInput: "Riya 92",
    testCases: [],
    hints: ["Always check if fp == NULL before writing to or reading from a file."],
    solutionExplanation:
      "A struct groups a student's name and marks together. We open a file in 'w' mode to save them, close it, and open in 'r' mode to read and print every field clearly.",
    sampleSolution: `#include <stdio.h>

struct Student {
    char name[50];
    int marks;
};

int main() {
    struct Student s;

    printf("Enter student name and marks: ");
    if (scanf("%49s %d", s.name, &s.marks) != 2) {
        printf("Invalid student input.\\n");
        return 1;
    }

    FILE *fp = fopen("student_demo.txt", "w");
    if (fp == NULL) {
        printf("Error: Could not open file for writing.\\n");
        return 1;
    }
    fprintf(fp, "%s %d\\n", s.name, s.marks);
    fclose(fp);
    printf("File saved successfully.\\n");

    struct Student loaded;
    fp = fopen("student_demo.txt", "r");
    if (fp == NULL) {
        printf("Error: Could not open file for reading.\\n");
        return 1;
    }
    fscanf(fp, "%49s %d", loaded.name, &loaded.marks);
    fclose(fp);

    printf("Student Name: %s\\n", loaded.name);
    printf("Student Marks: %d\\n", loaded.marks);

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-multiline-profile",
    track: "c",
    title: "Multi-Line Input & Multiple printf Statements",
    topic: "Multi-Line Standard Input",
    categoryLabel: "Beginner Demo • Multi-Line stdin",
    questionTypeLabel: "Demo 9 • Multi-Line Input",
    difficulty: "Beginner",
    problemDescription:
      "Demonstrates entering multiple lines in the Terminal prompt (Shift+Enter) and printing a clean multi-line student summary.",
    inputFormat: "Line 1: Name\nLine 2: Age\nLine 3: Percentage Marks",
    outputFormat: "Prints Name, Your Age is, Marks Scored, and Status.",
    examples: [
      {
        input: "Priya\n20\n88.5",
        output:
          "Name: Priya\nYour Age is: 20\nMarks Scored: 88.50%\nStatus: Eligible"
      }
    ],
    constraints: ["Use Shift+Enter in Terminal prompt for multiple lines"],
    starterCode: `#include <stdio.h>

int main() {
    char name[50];
    int age;
    float marks;

    if (scanf("%49s %d %f", name, &age, &marks) != 3) {
        printf("Please enter Name, Age, and Marks across 3 lines.\\n");
        return 1;
    }

    printf("Name: %s\\n", name);
    printf("Your Age is: %d\\n", age);
    printf("Marks Scored: %.2f%%\\n", marks);

    if (marks >= 40.0f) {
        printf("Status: Eligible\\n");
    } else {
        printf("Status: Practice Needed\\n");
    }

    return 0;
}
`,
    defaultInput: "Priya\n20\n88.5",
    testCases: [],
    hints: ["Press Shift+Enter between values in the Terminal input bar."],
    solutionExplanation:
      "scanf automatically moves past spaces and newlines when reading %s, %d, and %f, so entering values on multiple lines works smoothly.",
    sampleSolution: `#include <stdio.h>

int main() {
    char name[50];
    int age;
    float marks;

    if (scanf("%49s %d %f", name, &age, &marks) != 3) {
        printf("Please enter Name, Age, and Marks across 3 lines.\\n");
        return 1;
    }

    printf("Name: %s\\n", name);
    printf("Your Age is: %d\\n", age);
    printf("Marks Scored: %.2f%%\\n", marks);
    printf("Status: %s\\n", (marks >= 40.0f) ? "Eligible" : "Practice Needed");

    return 0;
}
`,
    isDemoOnly: true
  },
  {
    id: "demo-compile-error",
    track: "c",
    title: "Compilation Error Diagnostics Sandbox",
    topic: "Syntax Errors",
    categoryLabel: "Beginner Demo • Compiler Errors",
    questionTypeLabel: "Demo 10 • Compiler Diagnostics",
    difficulty: "Beginner",
    problemDescription:
      "Contains a missing semicolon on purpose so you can practice reading compiler errors in the Terminal and Compilation Errors tab.",
    inputFormat: "No input required.",
    outputFormat: "Once fixed, prints: Score is: 95 and Compilation succeeded.",
    examples: [
      {
        input: "(none)",
        output: "Score is: 95\nCompilation succeeded."
      }
    ],
    constraints: ["Add the missing semicolon on line 6"],
    starterCode: `#include <stdio.h>

int main() {
    int score = 95;

    // Missing ';' below: run to see the compiler error, then fix it
    printf("Score is: %d\\n", score)
    printf("Compilation succeeded.\\n");

    return 0;
}
`,
    defaultInput: "",
    testCases: [],
    hints: ["Add a semicolon ; at the end of the first printf statement."],
    solutionExplanation:
      "Every statement in C must end with a semicolon (;). When one is missing, the compiler prints the line number where it noticed the mistake.",
    sampleSolution: `#include <stdio.h>

int main() {
    int score = 95;

    printf("Score is: %d\\n", score);
    printf("Compilation succeeded.\\n");

    return 0;
}
`,
    isDemoOnly: true
  }
];

import { LanguageBeginnerDemo } from "@/data/codelab/pythonBeginnerDemos";

export const cppBeginnerDemos: LanguageBeginnerDemo[] = [
  {
    id: "cpp-demo-age",
    order: 1,
    title: "Friendly Age Checker",
    topic: "Input & Output",
    description: "Read a student's name and age using getline and cin.",
    defaultInput: "Aarav\n19",
    code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int age;

    cout << "Enter your name: ";
    getline(cin, name);
    cout << "Enter your age: ";
    cin >> age;

    cout << "Hello " << name << "! Your Age is: " << age << "\\n";
    if (age >= 18) {
        cout << "You are eligible to vote.\\n";
    } else {
        cout << "You will be eligible to vote soon.\\n";
    }
    return 0;
}
`,
    explanation: "Shows how `getline` handles names with spaces and how `cout` prints readable messages."
  },
  {
    id: "cpp-demo-calc",
    order: 2,
    title: "Two Number Calculator",
    topic: "Operators",
    description: "Compute sum, difference, product, and safe division.",
    defaultInput: "15 4",
    code: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double a, b;
    cin >> a >> b;

    cout << fixed << setprecision(2);
    cout << "Sum is: " << (a + b) << "\\n";
    cout << "Difference is: " << (a - b) << "\\n";
    cout << "Product is: " << (a * b) << "\\n";
    if (b != 0) {
        cout << "Division is: " << (a / b) << "\\n";
    } else {
        cout << "Division not possible (divide by zero).\\n";
    }
    return 0;
}
`,
    explanation: "Demonstrates `double` arithmetic, `<iomanip>` formatting, and division-by-zero protection."
  },
  {
    id: "cpp-demo-table",
    order: 3,
    title: "Multiplication Table",
    topic: "Loops",
    description: "Print the 1 to 10 multiplication table using a for loop.",
    defaultInput: "7",
    code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    cout << "Multiplication Table of " << n << ":\\n";
    for (int i = 1; i <= 10; ++i) {
        cout << n << " x " << i << " = " << (n * i) << "\\n";
    }
    return 0;
}
`,
    explanation: "Uses a clean `for` loop to print 10 formatted lines."
  },
  {
    id: "cpp-demo-vector",
    order: 4,
    title: "Marks Summary (std::vector)",
    topic: "Arrays & Vectors",
    description: "Compute total, average, and maximum mark from a dynamic vector.",
    defaultInput: "5\n78 92 85 67 90",
    code: `#include <iostream>
#include <vector>
#include <iomanip>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> marks(n);
    int total = 0, mx = 0;

    for (int i = 0; i < n; ++i) {
        cin >> marks[i];
        total += marks[i];
        if (i == 0 || marks[i] > mx) mx = marks[i];
    }

    cout << "Total Marks: " << total << "\\n";
    cout << fixed << setprecision(2) << "Average Marks: " << (static_cast<double>(total) / n) << "\\n";
    cout << "Highest Mark: " << mx << "\\n";
    return 0;
}
`,
    explanation: "`std::vector` replaces fixed-size C arrays safely and resizes cleanly from runtime input `n`."
  },
  {
    id: "cpp-demo-ref",
    order: 5,
    title: "Call by Reference vs Value",
    topic: "Functions",
    description: "See directly how `&` modifies the caller's variable.",
    defaultInput: "10",
    code: `#include <iostream>
using namespace std;

void addTenByValue(int x) { x += 10; }
void addTenByRef(int &x) { x += 10; }

int main() {
    int num;
    cin >> num;

    addTenByValue(num);
    cout << "After Call by Value: " << num << "\\n";

    addTenByRef(num);
    cout << "After Call by Reference: " << num << "\\n";
    return 0;
}
`,
    explanation: "Passing by value modifies only a copy; passing by reference (`&`) modifies the original variable."
  },
  {
    id: "cpp-demo-oop",
    order: 6,
    title: "First C++ Class",
    topic: "OOP",
    description: "Create a Builder object with constructor and member method.",
    defaultInput: "Kabir\nC++17",
    code: `#include <iostream>
#include <string>
using namespace std;

class Builder {
    string name;
    string language;
public:
    Builder(string n, string l) : name(move(n)), language(move(l)) {}
    void introduce() const {
        cout << "Hi! I am " << name << " and I am learning " << language << ".\\n";
    }
};

int main() {
    string name, lang;
    getline(cin, name);
    getline(cin, lang);

    Builder student(name, lang);
    student.introduce();
    return 0;
}
`,
    explanation: "Shows private member variables, a constructor initializer list, and a `const` member method."
  }
];

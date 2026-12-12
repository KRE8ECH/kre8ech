export interface LanguageBeginnerDemo {
  id: string;
  order: number;
  title: string;
  topic: string;
  description: string;
  defaultInput: string;
  code: string;
  explanation: string;
}

export const pythonBeginnerDemos: LanguageBeginnerDemo[] = [
  {
    id: "py-demo-age",
    order: 1,
    title: "Friendly Age Checker",
    topic: "Input & Output",
    description: "Read a name and age, then display a clear message.",
    defaultInput: "Aarav\n19",
    code: `# Friendly Age Checker
name = input("Enter your name: ").strip()
age = int(input("Enter your age: ").strip())

print(f"Hello {name}! Your Age is: {age}")
if age >= 18:
    print("You are eligible to vote.")
else:
    print("You will be eligible to vote soon.")
`,
    explanation: "Shows how input() collects text, int() turns age into a number, and f-strings print readable messages."
  },
  {
    id: "py-demo-sum",
    order: 2,
    title: "Two Number Calculator",
    topic: "Operators",
    description: "Add, subtract, and multiply two numbers with clear labels.",
    defaultInput: "15\n4",
    code: `# Simple Two Number Calculator
a = float(input("Enter first number: ").strip())
b = float(input("Enter second number: ").strip())

print(f"Sum is: {a + b}")
print(f"Difference is: {a - b}")
print(f"Product is: {a * b}")
if b != 0:
    print(f"Division is: {a / b:.2f}")
else:
    print("Division is not possible (cannot divide by zero).")
`,
    explanation: "Demonstrates decimal arithmetic and protecting division with an if check."
  },
  {
    id: "py-demo-table",
    order: 3,
    title: "Multiplication Table Generator",
    topic: "Loops",
    description: "Print the 1 to 10 multiplication table for any number.",
    defaultInput: "7",
    code: `# Multiplication Table
n = int(input("Enter a number: ").strip())
print(f"Multiplication Table of {n}:")
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")
`,
    explanation: "Uses a for loop with range(1, 11) to repeat the calculation cleanly 10 times."
  },
  {
    id: "py-demo-list",
    order: 4,
    title: "Marks Summary with Lists",
    topic: "Lists",
    description: "Calculate total, average, highest, and lowest marks from a list.",
    defaultInput: "78 92 85 67 90",
    code: `# Student Marks Summary
marks = list(map(int, input("Enter marks separated by space: ").split()))

print(f"Marks entered: {marks}")
print(f"Total Marks: {sum(marks)}")
print(f"Average Marks: {sum(marks) / len(marks):.2f}")
print(f"Highest Mark: {max(marks)}")
print(f"Lowest Mark: {min(marks)}")
`,
    explanation: "Python lists pair naturally with built-in functions like sum(), len(), max(), and min()."
  },
  {
    id: "py-demo-dict",
    order: 5,
    title: "Mini Contact Card (Dictionary)",
    topic: "Dictionaries",
    description: "Store and display labeled data using key-value pairs.",
    defaultInput: "Diya\nB.Tech CSE",
    code: `# Mini Student Profile using Dictionary
student = {
    "name": input("Enter name: ").strip(),
    "branch": input("Enter branch: ").strip(),
    "platform": "KRE8ECH CodeLab"
}

print("Student Profile:")
for key, value in student.items():
    print(f"- {key.title()}: {value}")
`,
    explanation: "Dictionaries organize related data under readable names instead of numeric positions."
  },
  {
    id: "py-demo-oop",
    order: 6,
    title: "First Python Class",
    topic: "OOP",
    description: "Create a Builder object with a greeting method.",
    defaultInput: "Kabir\nPython",
    code: `# First Python Class Example
class Builder:
    def __init__(self, name, language):
        self.name = name
        self.language = language

    def introduce(self):
        return f"Hi! I am {self.name} and I am learning {self.language}."

name = input("Enter your name: ").strip()
lang = input("Favorite language: ").strip()

student = Builder(name, lang)
print(student.introduce())
`,
    explanation: "A quick, friendly introduction to classes, constructors (__init__), and methods."
  }
];

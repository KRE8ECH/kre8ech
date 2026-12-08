export interface CompilerDiagnosticExplanation {
  id: string;
  severity: "error" | "warning";
  title: string;
  line: number | null;
  column: number | null;
  explanation: string;
  likelyMistake: string;
  incorrectExample?: string;
  correctExample?: string;
  rawSnippet: string;
}

export interface ParsedCompilerReport {
  primaryLine: number | null;
  hasError: boolean;
  hasWarning: boolean;
  diagnostics: CompilerDiagnosticExplanation[];
  rawOutput: string;
}

const GCC_LINE_RE =
  /^(?:[^:\n]+):(\d+):(?:(\d+):)?\s*(fatal error|error|warning):\s*(.+)$/i;

const LD_UNDEF_RE = /undefined reference to [`']([^`'\n]+)[`']/i;

function simplifyTypeName(rawType: string): string {
  return rawType.trim().replace(/\s+/g, " ");
}

function findLineInSource(sourceCode: string | undefined, symbol: string): number | null {
  if (!sourceCode || !symbol) return null;
  const escaped = symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`\\b${escaped}\\b`);
  const lines = sourceCode.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (re.test(lines[i])) return i + 1;
  }
  return null;
}

function formatReadableType(typeStr: string): string {
  const clean = simplifyTypeName(typeStr);
  if (clean.endsWith("*")) {
    return `${clean.slice(0, -1).trim()} pointer`;
  }
  return clean;
}

function classifyGccMessage(
  severity: "error" | "warning",
  message: string,
  line: number | null,
  column: number | null,
  rawSnippet: string
): CompilerDiagnosticExplanation {
  const cleanMsg = message.replace(/\s+\[-W[^\]]+\]\s*$/, "").trim();

  // 1. Missing closing double quote or single quote
  if (/missing terminating "/i.test(cleanMsg)) {
    return {
      id: "missing-double-quote",
      severity,
      title: 'Missing terminating " character',
      line,
      column,
      explanation:
        "You opened a text string using double quotes (\"), but did not close it before the end of the line.",
      likelyMistake:
        "A closing \" is missing inside printf(), scanf(), or a string.",
      incorrectExample: 'printf("Enter your marks:\\n);',
      correctExample: 'printf("Enter your marks:\\n");',
      rawSnippet
    };
  }

  if (/missing terminating '/i.test(cleanMsg)) {
    return {
      id: "missing-single-quote",
      severity,
      title: "Missing closing ' character",
      line,
      column,
      explanation:
        "You opened a single character with ' but forgot the closing single quote '.",
      likelyMistake: "A single character literal like 'A' is missing its closing '.",
      incorrectExample: "char grade = 'A;",
      correctExample: "char grade = 'A';",
      rawSnippet
    };
  }

  // 2. Format specifier mismatch in scanf / printf
  const fmtMismatch = cleanMsg.match(
    /format '([^']+)' expects argument of type '([^']+)', but argument \d+ has type '([^']+)'/i
  );
  if (fmtMismatch) {
    const [, spec, expectedRaw, actualRaw] = fmtMismatch;
    const expected = simplifyTypeName(expectedRaw);
    const actual = simplifyTypeName(actualRaw);

    // Suppress noisy missing-& hint unless the snippet is actually scanf (not printf / %s)
    const isPrintfCall = /\b(?:f|s|sn)?printf\s*\(/i.test(rawSnippet) || spec === "%s";
    const isScanfCall = /\b(?:f|s)?scanf\s*\(/i.test(rawSnippet);

    // Missing '&' in scanf: expects pointer type (e.g. 'int *') but received value type (e.g. 'int')
    if (!isPrintfCall && (isScanfCall || spec !== "%s") && expected.endsWith("*") && !actual.endsWith("*")) {
      return {
        id: "scanf-missing-ampersand",
        severity,
        title: `Missing '&' or invalid scanf() argument for ${spec}`,
        line,
        column,
        explanation: `scanf("${spec}", ...) needs a memory address (${formatReadableType(
          expected
        )}), but received a regular ${actual} value.`,
        likelyMistake:
          "You likely forgot the '&' symbol before your variable name inside scanf().",
        incorrectExample: "int n;\nscanf(\"%d\", n);",
        correctExample: "int n;\nscanf(\"%d\", &n);",
        rawSnippet
      };
    }

    // Wrong pointer type in scanf (e.g. %f with int *):
    if (expected.endsWith("*") && actual.endsWith("*")) {
      const expBase = expected.replace(/\*$/, "").trim();
      const actBase = actual.replace(/\*$/, "").trim();
      return {
        id: "scanf-type-mismatch",
        severity,
        title: `Format specifies type ${expBase} but argument has type ${formatReadableType(
          actual
        )}`,
        line,
        column,
        explanation: `You used ${spec} to read a ${expBase} value, but your variable was declared as ${actBase}. Declare it as ${expBase} or switch the format specifier.`,
        likelyMistake: `The format specifier ${spec} does not match the variable's declared type (${actBase}).`,
        incorrectExample: 'int f;\nscanf("%f", &f);',
        correctExample: 'float f;\nscanf("%f", &f);',
        rawSnippet
      };
    }

    // Mismatched printf specifier (e.g. %s with int, %d with double):
    return {
      id: "printf-format-mismatch",
      severity,
      title: `Format ${spec} expects ${expected}, but got ${actual}`,
      line,
      column,
      explanation: `In printf(), ${spec} expects a ${expected} value, but you passed a ${actual}. Match %d for int, %f for float/double, %c for char, and %s for strings.`,
      likelyMistake: `Using ${spec} with a ${actual} variable can print wrong output or crash.`,
      incorrectExample: 'int x = 5;\nprintf("%s", x);',
      correctExample: 'int x = 5;\nprintf("%d", x);',
      rawSnippet
    };
  }

  if (/expects a matching .* argument|too few arguments for format|too many arguments for format/i.test(cleanMsg)) {
    return {
      id: "format-arg-count",
      severity,
      title: "Format specifier count does not match arguments",
      line,
      column,
      explanation:
        "The number of % specifiers inside your printf/scanf text does not match how many variables you listed after it.",
      likelyMistake:
        "You added an extra %d/%f without a variable, or passed an extra variable without a placeholder.",
      incorrectExample: 'printf("%d %d", a);',
      correctExample: 'printf("%d %d", a, b);',
      rawSnippet
    };
  }

  // 3. Missing semicolon
  if (/expected ['"]?(?:,|'|")?;['"]?|expected ',' or ';'/i.test(cleanMsg)) {
    return {
      id: "missing-semicolon",
      severity,
      title: "Missing semicolon (;)",
      line,
      column,
      explanation:
        line && line > 1
          ? `A semicolon (;) is missing, usually at the end of line ${line - 1} right above line ${line}.`
          : "A statement is missing a semicolon (;) at the end.",
      likelyMistake:
        "Every C statement like int x = 5;, printf(...);, or return 0; must end with ';'.",
      incorrectExample: "int x = 5\nreturn 0;",
      correctExample: "int x = 5;\nreturn 0;",
      rawSnippet
    };
  }

  // 4. Undeclared variable / identifier
  const undeclMatch = cleanMsg.match(/'([^']+)' undeclared/i);
  if (undeclMatch) {
    const varName = undeclMatch[1];
    return {
      id: `undeclared-${varName}`,
      severity,
      title: `Undeclared variable '${varName}'`,
      line,
      column,
      explanation: `The compiler does not recognize '${varName}'. You need to declare it with a type (like int, float, or char) before using it.`,
      likelyMistake: `'${varName}' was never declared, was declared inside another block, or has a spelling/capitalization typo.`,
      incorrectExample: `printf("%d", ${varName});`,
      correctExample: `int ${varName} = 0;\nprintf("%d", ${varName});`,
      rawSnippet
    };
  }

  // 5. Missing brackets / parentheses / braces
  if (
    /expected declaration or statement at end of input/i.test(cleanMsg) ||
    /expected '\}'/i.test(cleanMsg) ||
    /expected '\)'/i.test(cleanMsg) ||
    /expected '\]'/i.test(cleanMsg)
  ) {
    const isBrace = /\}|end of input/i.test(cleanMsg);
    const isBracket = /\]/i.test(cleanMsg);
    return {
      id: "missing-bracket",
      severity,
      title: isBrace
        ? "Missing closing curly brace '}'"
        : isBracket
        ? "Missing closing square bracket ']'"
        : "Missing closing parenthesis ')'",
      line,
      column,
      explanation: isBrace
        ? "An opening '{' was not paired with a matching closing '}'. Check your main(), if, or loop blocks."
        : isBracket
        ? "An array index '[' is missing its closing ']'."
        : "An opening '(' in a function call, if condition, or loop is missing its closing ')'.",
      likelyMistake: "Opening and closing brackets/braces are unbalanced.",
      incorrectExample: isBrace
        ? "if (x > 0) {\n    printf(\"Positive\");\n// missing }\nreturn 0;"
        : "if (x > 0 {\n    printf(\"Ok\");\n}",
      correctExample: isBrace
        ? "if (x > 0) {\n    printf(\"Positive\");\n}\nreturn 0;"
        : "if (x > 0) {\n    printf(\"Ok\");\n}",
      rawSnippet
    };
  }

  // 6. Implicit function declaration (missing header or typo in function name)
  const implMatch = cleanMsg.match(/implicit declaration of function '([^']+)'/i);
  if (implMatch) {
    const fnName = implMatch[1];
    return {
      id: `implicit-fn-${fnName}`,
      severity,
      title: `Unknown or undeclared function '${fnName}()'`,
      line,
      column,
      explanation: `The compiler has not seen a declaration for '${fnName}()'. Check for a spelling typo or include its header file (e.g. #include <stdio.h>, <math.h>, <string.h>, or <stdlib.h>).`,
      likelyMistake: `Misspelled function name (like prinf instead of printf) or missing #include.`,
      incorrectExample: 'prinf("Hello");',
      correctExample: 'printf("Hello");',
      rawSnippet
    };
  }

  // 7. Type conversion warnings / errors
  if (
    /makes integer from pointer|makes pointer from integer|incompatible types|Wint-conversion|Wincompatible-pointer-types/i.test(
      message
    )
  ) {
    return {
      id: "type-conversion",
      severity,
      title: "Incompatible type conversion",
      line,
      column,
      explanation:
        "You are trying to assign or pass incompatible types (for example, putting a string like \"hi\" into an int, or mixing up a pointer and a regular number).",
      likelyMistake:
        "Check that the variable type matches the value: use int for whole numbers, char for 'A', and char name[] for strings like \"hi\".",
      incorrectExample: 'int x = "hi";',
      correctExample: 'char x[] = "hi";',
      rawSnippet
    };
  }

  // 8. Uninitialized variable warning
  const uninitMatch = cleanMsg.match(/'([^']+)' is used uninitialized/i);
  if (uninitMatch) {
    const name = uninitMatch[1];
    return {
      id: `uninit-${name}`,
      severity,
      title: `'${name}' is used before being given a value`,
      line,
      column,
      explanation: `Variable '${name}' was declared, then read before any starting value or input was stored in it.`,
      likelyMistake: `Initialize '${name}' (for example: int ${name} = 0;) or verify scanf("%d", &${name}) runs first.`,
      incorrectExample: `int ${name};\nprintf("%d", ${name});`,
      correctExample: `int ${name} = 0;\nprintf("%d", ${name});`,
      rawSnippet
    };
  }

  // Generic safe fallback keeping original concise message + line
  return {
    id: `gcc-${severity}-${line ?? "na"}`,
    severity,
    title: cleanMsg,
    line,
    column,
    explanation:
      line !== null
        ? `GCC reported this ${severity} on line ${line}. Expand Original GCC Output below to inspect the exact caret pointer.`
        : `GCC reported a compiler ${severity}. Expand Original GCC Output below for full details.`,
    likelyMistake: cleanMsg,
    rawSnippet
  };
}

/**
 * Parses GCC compiler & linker output into concise, beginner-friendly explanations
 * without ever discarding the raw diagnostics.
 */
export function parseGccDiagnostics(
  rawOutput: string,
  sourceCode?: string
): ParsedCompilerReport {
  const trimmed = (rawOutput || "").trim();
  if (!trimmed) {
    return {
      primaryLine: null,
      hasError: false,
      hasWarning: false,
      diagnostics: [],
      rawOutput: ""
    };
  }

  const lines = trimmed.split("\n");
  const diagnostics: CompilerDiagnosticExplanation[] = [];
  const seenKeys = new Set<string>();
  const linesWithMissingQuote = new Set<number>();

  for (let i = 0; i < lines.length; i++) {
    const lineText = lines[i];

    // Check linker undefined reference first
    const ldMatch = lineText.match(LD_UNDEF_RE);
    if (ldMatch) {
      const symbol = ldMatch[1];
      const key = `undef-${symbol}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        const isMath = /^(sqrt|pow|ceil|floor|sin|cos|tan|log|fabs)$/.test(symbol);
        const foundLine = findLineInSource(sourceCode, symbol);
        diagnostics.push({
          id: key,
          severity: "error",
          title: `Undefined reference to '${symbol}'`,
          line: foundLine,
          column: null,
          explanation: isMath
            ? `Your code calls math function '${symbol}()', which requires linking the math library (-lm) and #include <math.h>.`
            : `Your program mentions '${symbol}', but the linker could not find its function body or variable definition.`,
          likelyMistake: isMath
            ? "Add #include <math.h> at the top and ensure the math library is linked."
            : symbol === "main"
            ? "Every C program needs an entry function named int main()."
            : `You declared or called '${symbol}()', but did not write its implementation { ... }.`,
          incorrectExample: isMath
            ? undefined
            : `void ${symbol}(); // declared only\nint main() { ${symbol}(); }`,
          correctExample: isMath
            ? undefined
            : `void ${symbol}() {\n    // function code here\n}\nint main() { ${symbol}(); }`,
          rawSnippet: lineText.trim()
        });
      }
      continue;
    }

    const gccMatch = lineText.match(GCC_LINE_RE);
    if (!gccMatch) continue;

    // Ignore internal compiler header path lines like /usr/.../stdio.h:332
    if (/^\s*\/usr\//i.test(lineText)) continue;

    const lineNum = Number(gccMatch[1]);
    const colNum = gccMatch[2] ? Number(gccMatch[2]) : null;
    const rawSeverity = gccMatch[3].toLowerCase();
    const severity: "error" | "warning" = rawSeverity === "warning" ? "warning" : "error";
    const msg = gccMatch[4].trim();

    // Collect source snippet right underneath if present
    const snippetLines = [lineText];
    for (let k = i + 1; k < Math.min(lines.length, i + 4); k++) {
      if (/^\s*(\d+\s*\||\|)/.test(lines[k])) {
        snippetLines.push(lines[k]);
      } else {
        break;
      }
    }

    const parsed = classifyGccMessage(
      severity,
      msg,
      Number.isFinite(lineNum) ? lineNum : null,
      colNum && Number.isFinite(colNum) ? colNum : null,
      snippetLines.join("\n")
    );

    // Suppress noisy secondary cascades triggered by an unclosed quote on the same or previous line
    if (parsed.id === "missing-double-quote" && parsed.line !== null) {
      linesWithMissingQuote.add(parsed.line);
    }
    if (
      parsed.line !== null &&
      ((linesWithMissingQuote.has(parsed.line) && parsed.id !== "missing-double-quote") ||
        (linesWithMissingQuote.has(parsed.line - 1) && parsed.id !== "missing-double-quote"))
    ) {
      continue;
    }

    const dedupKey = `${parsed.id}@${parsed.line ?? "na"}`;
    if (seenKeys.has(dedupKey)) {
      // Upgrade warning to error on the exact same issue+line if GCC reported both
      const existing = diagnostics.find((d) => `${d.id}@${d.line ?? "na"}` === dedupKey);
      if (existing && severity === "error") {
        existing.severity = "error";
      }
      continue;
    }

    seenKeys.add(dedupKey);
    diagnostics.push(parsed);
  }

  // Fallback if output didn't match standard line patterns
  if (diagnostics.length === 0) {
    diagnostics.push({
      id: "gcc-unknown",
      severity: "error",
      title: "Compilation Error",
      line: null,
      column: null,
      explanation:
        "The compiler encountered an issue building your code. Check the original GCC output below for the exact line and details.",
      likelyMistake: trimmed.split("\n")[0] || "Check syntax near your recent edits.",
      rawSnippet: trimmed
    });
  }

  const hasError = diagnostics.some((d) => d.severity === "error");
  const hasWarning = diagnostics.some((d) => d.severity === "warning");

  // Highlight first error's line (or first warning's line if only warnings)
  const firstError = diagnostics.find((d) => d.severity === "error" && d.line !== null);
  const firstWarning = diagnostics.find((d) => d.line !== null);
  const primaryLine = firstError?.line ?? firstWarning?.line ?? null;

  return {
    primaryLine,
    hasError,
    hasWarning,
    diagnostics: diagnostics.slice(0, 6),
    rawOutput: trimmed
  };
}

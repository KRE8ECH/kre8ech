import { CExecutionResult, CTestCase, CTestRunResult } from "@/types/codelab";
import { outputsMatch } from "@/lib/codelab/validators";
import { decodeBase64Utf8, encodeBase64Utf8 } from "@/lib/codelab/cRunner";

export type ManagedCodeLanguage = "python" | "cpp";

export const JUDGE0_LANGUAGE_IDS: Record<ManagedCodeLanguage, number> = {
  python: 100, // Python 3.12.5
  cpp: 105 // C++ (GCC 14.1.0)
};

export const LANGUAGE_LABELS: Record<ManagedCodeLanguage, string> = {
  python: "Python 3.12",
  cpp: "C++17 (GCC 14.1)"
};

const DEFAULT_JUDGE0_URL =
  process.env.NEXT_PUBLIC_JUDGE0_URL || "https://ce.judge0.com";

const PROXY_EXECUTE_ENDPOINT =
  process.env.NEXT_PUBLIC_CODELAB_API_URL || "/api/codelab/execute";

let cachedProxyUnavailable = false;

const shouldTryEdgeProxy = (): boolean => {
  if (cachedProxyUnavailable) return false;
  if (process.env.NEXT_PUBLIC_CODELAB_API_URL) return true;
  if (typeof window === "undefined") return false;
  const host = window.location.hostname.toLowerCase();
  return (
    host.endsWith(".pages.dev") ||
    host === "kre8ech.online" ||
    host.endsWith(".kre8ech.online")
  );
};

interface Judge0RawResponse {
  token?: string;
  stdout?: string | null;
  stderr?: string | null;
  compile_output?: string | null;
  message?: string | null;
  time?: string | null;
  memory?: number | null;
  status?: {
    id: number;
    description: string;
  };
  error?: string;
}

const mapJudge0Response = (
  data: Judge0RawResponse,
  provider: string
): CExecutionResult => {
  const statusId = data.status?.id ?? 0;
  const statusDescription = data.status?.description || "Unknown Status";
  const stdout = decodeBase64Utf8(data.stdout);
  const stderr = decodeBase64Utf8(data.stderr);
  const compileOutput = decodeBase64Utf8(data.compile_output);
  const sysMsg = decodeBase64Utf8(data.message);

  return {
    success: statusId === 3,
    statusId,
    statusDescription,
    stdout,
    stderr: stderr || (statusId !== 3 && statusId !== 6 ? sysMsg : ""),
    compileOutput,
    time: data.time ?? null,
    memory: data.memory ?? null,
    errorMessage: data.error,
    provider
  };
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const POLL_BACKOFF_MS = [250, 400, 550, 750, 900];

const pollJudge0Token = async (
  baseUrl: string,
  token: string,
  providerLabel: string,
  signal?: AbortSignal
): Promise<CExecutionResult> => {
  for (let attempt = 0; attempt < 12; attempt++) {
    if (signal?.aborted) {
      throw new DOMException("Execution stopped by user.", "AbortError");
    }
    await sleep(POLL_BACKOFF_MS[Math.min(attempt, POLL_BACKOFF_MS.length - 1)]);
    if (signal?.aborted) {
      throw new DOMException("Execution stopped by user.", "AbortError");
    }
    const res = await fetch(
      `${baseUrl}/submissions/${encodeURIComponent(token)}?base64_encoded=true`,
      { method: "GET", signal }
    );
    if (!res.ok) continue;
    const data = (await res.json()) as Judge0RawResponse;
    if (data.status && data.status.id > 2) {
      return mapJudge0Response(data, providerLabel);
    }
  }
  return {
    success: false,
    statusId: 5,
    statusDescription: "Timed Out Waiting for Sandbox",
    stdout: "",
    stderr: "The execution sandbox took too long to respond. Please retry.",
    compileOutput: "",
    time: null,
    memory: null,
    provider: providerLabel
  };
};

async function executeManagedBatch(
  language: ManagedCodeLanguage,
  sourceCode: string,
  stdins: string[]
): Promise<CExecutionResult[] | null> {
  if (stdins.length === 0 || stdins.length > 12) return null;

  const languageId = JUDGE0_LANGUAGE_IDS[language];
  const encodedSource = encodeBase64Utf8(sourceCode);
  const submissions = stdins.map((stdin) => {
    const item: Record<string, unknown> = {
      language_id: languageId,
      source_code: encodedSource,
      stdin: encodeBase64Utf8(stdin),
      cpu_time_limit: 5,
      wall_time_limit: 10,
      memory_limit: 128000
    };
    if (language === "cpp") {
      item.compiler_options = "-std=c++17 -O2 -Wall";
    }
    return item;
  });

  const useProxy = shouldTryEdgeProxy();
  const createUrl = useProxy
    ? PROXY_EXECUTE_ENDPOINT
    : `${DEFAULT_JUDGE0_URL}/submissions/batch?base64_encoded=true`;

  try {
    const createRes = await fetch(createUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ submissions })
    });
    if (!createRes.ok) return null;

    const tokenList = (await createRes.json()) as Array<{ token?: string }>;
    if (!Array.isArray(tokenList) || tokenList.length !== stdins.length) return null;
    const tokens = tokenList.map((t) => t.token).filter(Boolean) as string[];
    if (tokens.length !== stdins.length) return null;

    const joined = tokens.join(",");
    const pollUrl = useProxy
      ? `${PROXY_EXECUTE_ENDPOINT}?tokens=${encodeURIComponent(joined)}`
      : `${DEFAULT_JUDGE0_URL}/submissions/batch?tokens=${encodeURIComponent(joined)}&base64_encoded=true&fields=token,status,stdout,stderr,compile_output,message,time,memory`;
    const providerLabel = useProxy
      ? `KRE8ECH Sandbox (${LANGUAGE_LABELS[language]} Batch)`
      : `Judge0 CE (${LANGUAGE_LABELS[language]} Batch)`;

    for (let attempt = 0; attempt < 16; attempt++) {
      await sleep(POLL_BACKOFF_MS[Math.min(attempt, POLL_BACKOFF_MS.length - 1)]);
      const pollRes = await fetch(pollUrl, { method: "GET" });
      if (!pollRes.ok) continue;
      const pollData = (await pollRes.json()) as { submissions?: Judge0RawResponse[] };
      const items = pollData.submissions;
      if (!Array.isArray(items) || items.length !== stdins.length) continue;
      if (items.every((item) => item && item.status && item.status.id > 2)) {
        return items.map((item) => mapJudge0Response(item, providerLabel));
      }
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Detects whether a Python 3 or C++17 source file reads standard input.
 * Ignores simple single-line comments so commented examples don't trigger prompts.
 */
export function needsStdinForLanguage(
  sourceCode: string,
  language: ManagedCodeLanguage
): boolean {
  if (language === "python") {
    const stripped = sourceCode
      .split("\n")
      .map((line) => {
        const hashIdx = line.indexOf("#");
        return hashIdx >= 0 ? line.slice(0, hashIdx) : line;
      })
      .join("\n");
    return /\binput\s*\(|\bsys\.stdin\b/.test(stripped);
  }

  const stripped = sourceCode
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
  return /\b(std::)?cin\b|\b(std::)?getline\s*\(|\bscanf\s*\(|\bgetchar\s*\(|\bfgets\s*\(/.test(
    stripped
  );
}

/**
 * Executes Python 3 or C++17 code inside the secure Judge0 CE sandbox.
 * Enforces CPU, wall-time, and memory limits so infinite loops terminate safely.
 */
export async function executeManagedLanguageCode(
  language: ManagedCodeLanguage,
  sourceCode: string,
  stdin: string = "",
  signal?: AbortSignal
): Promise<CExecutionResult> {
  if (!sourceCode.trim()) {
    return {
      success: false,
      statusId: 0,
      statusDescription: "Empty Source Code",
      stdout: "",
      stderr: `Please write some ${language === "python" ? "Python" : "C++"} code before running.`,
      compileOutput: "",
      time: null,
      memory: null,
      provider: "Validation"
    };
  }

  const languageId = JUDGE0_LANGUAGE_IDS[language];
  const encodedSource = encodeBase64Utf8(sourceCode);
  const encodedStdin = encodeBase64Utf8(stdin);

  const payload: Record<string, unknown> = {
    language_id: languageId,
    source_code: encodedSource,
    stdin: encodedStdin,
    cpu_time_limit: 5,
    wall_time_limit: 10,
    memory_limit: 128000
  };

  if (language === "cpp") {
    payload.compiler_options = "-std=c++17 -O2 -Wall";
  }

  // 1. Try Cloudflare Pages edge proxy when hosted on kre8ech.online / pages.dev
  if (shouldTryEdgeProxy()) {
    try {
      const proxyRes = await fetch(PROXY_EXECUTE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal
      });

      const contentType = proxyRes.headers.get("content-type") || "";
      if (proxyRes.ok && contentType.includes("application/json")) {
        const data = (await proxyRes.json()) as Judge0RawResponse;
        if (data.status) {
          return mapJudge0Response(data, `KRE8ECH Sandbox (${LANGUAGE_LABELS[language]})`);
        }
      } else if (proxyRes.status === 404 || proxyRes.status === 405) {
        cachedProxyUnavailable = true;
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        throw err;
      }
      cachedProxyUnavailable = true;
    }
  }

  // 2. Call Judge0 CE directly
  let lastError = "Execution service could not be reached.";
  try {
    const res = await fetch(
      `${DEFAULT_JUDGE0_URL}/submissions?base64_encoded=true&wait=true`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal
      }
    );

    if (res.status === 429) {
      lastError =
        "Sandbox rate limit reached briefly (429). Please wait 5 seconds and click Run again.";
    } else if (!res.ok) {
      lastError = `Sandbox returned HTTP ${res.status}. Please retry shortly.`;
    } else {
      const data = (await res.json()) as Judge0RawResponse;
      if (data.status && (data.status.id === 1 || data.status.id === 2) && data.token) {
        return await pollJudge0Token(
          DEFAULT_JUDGE0_URL,
          data.token,
          `Judge0 CE (${LANGUAGE_LABELS[language]})`,
          signal
        );
      }
      return mapJudge0Response(data, `Judge0 CE (${LANGUAGE_LABELS[language]})`);
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw err;
    }
    lastError =
      err instanceof Error
        ? `Network error reaching Judge0 sandbox (${err.message}). Check your internet connection.`
        : "Network error reaching Judge0 execution service.";
  }

  return {
    success: false,
    statusId: 0,
    statusDescription: "Execution Service Unavailable",
    stdout: "",
    stderr: lastError,
    compileOutput: "",
    time: null,
    memory: null,
    errorMessage: lastError,
    provider: `Judge0 CE (${LANGUAGE_LABELS[language]})`
  };
}

/**
 * Evaluates all sample and hidden test cases for Python 3 or C++17.
 * Runs the first test case first to surface syntax/compile errors immediately.
 */
export async function evaluateManagedLanguageTestCases(
  language: ManagedCodeLanguage,
  sourceCode: string,
  testCases: CTestCase[]
): Promise<{
  allPassed: boolean;
  compileError: string | null;
  providerError: string | null;
  results: CTestRunResult[];
}> {
  if (!testCases || testCases.length === 0) {
    return {
      allPassed: false,
      compileError: null,
      providerError: "No test cases defined for this exercise.",
      results: []
    };
  }

  // Fast path: submit all test cases in one Judge0 batch request
  if (testCases.length > 1 && testCases.length <= 12) {
    const batchResults = await executeManagedBatch(
      language,
      sourceCode,
      testCases.map((tc) => tc.stdin)
    );
    if (batchResults) {
      const firstBatch = batchResults[0];
      if (
        firstBatch.statusId === 6 ||
        (language === "python" &&
          /SyntaxError:|IndentationError:/.test(firstBatch.stderr))
      ) {
        const firstTc = testCases[0];
        return {
          allPassed: false,
          compileError:
            firstBatch.compileOutput || firstBatch.stderr || "Syntax / Compilation Error",
          providerError: null,
          results: [
            {
              testCaseId: firstTc.id,
              label: firstTc.label,
              stdin: firstTc.stdin,
              expectedStdout: firstTc.expectedStdout,
              actualStdout: "",
              passed: false,
              statusDescription: firstBatch.statusDescription,
              compileOutput: firstBatch.compileOutput,
              stderr: firstBatch.stderr,
              time: firstBatch.time,
              isHidden: firstTc.isHidden
            }
          ]
        };
      }

      const mappedResults: CTestRunResult[] = testCases.map((tc, i) => {
        const r = batchResults[i];
        return {
          testCaseId: tc.id,
          label: tc.label,
          stdin: tc.stdin,
          expectedStdout: tc.expectedStdout,
          actualStdout: r.stdout,
          passed: r.success && outputsMatch(r.stdout, tc.expectedStdout),
          statusDescription: r.statusDescription,
          compileOutput: r.compileOutput,
          stderr: r.stderr,
          time: r.time,
          isHidden: tc.isHidden
        };
      });

      return {
        allPassed: mappedResults.every((r) => r.passed),
        compileError: null,
        providerError: null,
        results: mappedResults
      };
    }
  }

  const firstTc = testCases[0];
  const firstRes = await executeManagedLanguageCode(language, sourceCode, firstTc.stdin);

  if (firstRes.statusId === 0 && firstRes.errorMessage) {
    return {
      allPassed: false,
      compileError: null,
      providerError: firstRes.errorMessage,
      results: []
    };
  }

  if (
    firstRes.statusId === 6 ||
    (language === "python" &&
      /SyntaxError:|IndentationError:/.test(firstRes.stderr))
  ) {
    return {
      allPassed: false,
      compileError: firstRes.compileOutput || firstRes.stderr || "Syntax / Compilation Error",
      providerError: null,
      results: [
        {
          testCaseId: firstTc.id,
          label: firstTc.label,
          stdin: firstTc.stdin,
          expectedStdout: firstTc.expectedStdout,
          actualStdout: "",
          passed: false,
          statusDescription: firstRes.statusDescription,
          compileOutput: firstRes.compileOutput,
          stderr: firstRes.stderr,
          time: firstRes.time,
          isHidden: firstTc.isHidden
        }
      ]
    };
  }

  const firstItem: CTestRunResult = {
    testCaseId: firstTc.id,
    label: firstTc.label,
    stdin: firstTc.stdin,
    expectedStdout: firstTc.expectedStdout,
    actualStdout: firstRes.stdout,
    passed: firstRes.success && outputsMatch(firstRes.stdout, firstTc.expectedStdout),
    statusDescription: firstRes.statusDescription,
    compileOutput: firstRes.compileOutput,
    stderr: firstRes.stderr,
    time: firstRes.time,
    isHidden: firstTc.isHidden
  };

  const remainingCases = testCases.slice(1);
  const remainingResults: CTestRunResult[] = await Promise.all(
    remainingCases.map(async (tc) => {
      const r = await executeManagedLanguageCode(language, sourceCode, tc.stdin);
      return {
        testCaseId: tc.id,
        label: tc.label,
        stdin: tc.stdin,
        expectedStdout: tc.expectedStdout,
        actualStdout: r.stdout,
        passed: r.success && outputsMatch(r.stdout, tc.expectedStdout),
        statusDescription: r.statusDescription,
        compileOutput: r.compileOutput,
        stderr: r.stderr,
        time: r.time,
        isHidden: tc.isHidden
      };
    })
  );

  const allResults = [firstItem, ...remainingResults];
  return {
    allPassed: allResults.every((r) => r.passed),
    compileError: null,
    providerError: null,
    results: allResults
  };
}

export interface FriendlyDiagnostic {
  title: string;
  explanation: string;
  line: number | null;
  severity: "error" | "warning";
  fixTip?: string;
}

/**
 * Parses common Python 3 tracebacks and C++17 GCC diagnostics into beginner-friendly hints.
 * Never hides the original compiler/runtime output.
 */
export function explainLanguageError(
  language: ManagedCodeLanguage,
  rawError: string
): FriendlyDiagnostic | null {
  if (!rawError.trim()) return null;

  if (language === "python") {
    const lineMatch = rawError.match(/line (\d+)/i);
    const line = lineMatch ? Number(lineMatch[1]) : null;

    if (/IndentationError/i.test(rawError)) {
      return {
        title: "Indentation Error",
        explanation:
          "Python uses spaces at the start of a line to group code blocks. Check that lines inside if, for, while, or def are indented evenly (4 spaces).",
        line,
        severity: "error",
        fixTip: "Align all statements inside the same block with 4 spaces."
      };
    }
    if (/SyntaxError/i.test(rawError)) {
      return {
        title: "Syntax Error",
        explanation:
          "Python found a typo or missing symbol (like a colon ':', closing parenthesis ')', or quote).",
        line,
        severity: "error",
        fixTip: "Check the highlighted line and the line just above it."
      };
    }
    if (/NameError/i.test(rawError)) {
      return {
        title: "Variable or Function Not Defined",
        explanation:
          "You used a name before creating it, or spelled it differently (Python is case-sensitive).",
        line,
        severity: "error"
      };
    }
    if (/ValueError/i.test(rawError)) {
      return {
        title: "Invalid Value Conversion",
        explanation:
          "A function like int() or float() received text that doesn't look like a valid number (or input was empty).",
        line,
        severity: "error"
      };
    }
    if (/TypeError/i.test(rawError)) {
      return {
        title: "Type Mismatch Error",
        explanation:
          "You combined incompatible types (for example, adding a string and a number directly).",
        line,
        severity: "error",
        fixTip: "Convert types explicitly using int(), float(), or str()."
      };
    }
    if (/ZeroDivisionError/i.test(rawError)) {
      return {
        title: "Division by Zero",
        explanation: "Your code tried to divide or take modulo by 0.",
        line,
        severity: "error",
        fixTip: "Check the divisor with `if b != 0:` before dividing."
      };
    }
    if (/EOFError/i.test(rawError)) {
      return {
        title: "Missing Input (EOF)",
        explanation:
          "Your program called input() more times than the number of lines provided.",
        line,
        severity: "error",
        fixTip: "Enter all required input lines in the Terminal before pressing Enter / Submit."
      };
    }
    if (/IndexError/i.test(rawError)) {
      return {
        title: "Index Out of Range",
        explanation:
          "You tried to access a list or string index that does not exist.",
        line,
        severity: "error"
      };
    }
    if (/KeyError/i.test(rawError)) {
      return {
        title: "Dictionary Key Not Found",
        explanation:
          "The key you looked up does not exist in the dictionary. Use dict.get(key) to avoid crashing.",
        line,
        severity: "error"
      };
    }

    return {
      title: "Python Runtime Error",
      explanation: "Your Python program stopped with an error. Check the raw output below.",
      line,
      severity: "error"
    };
  }

  // C++17 GCC error parsing
  const lineMatch = rawError.match(/(?:main\.cpp|prog\.cpp|source\.cpp|[^:\s]+\.cpp):(\d+)/i);
  const line = lineMatch ? Number(lineMatch[1]) : null;

  if (/expected ';'/i.test(rawError)) {
    return {
      title: "Missing Semicolon (;)",
      explanation: "C++ requires a semicolon ';' at the end of every statement.",
      line,
      severity: "error",
      fixTip: "Add ';' at the end of the highlighted line (or the line right above it)."
    };
  }
  if (/was not declared in this scope/i.test(rawError)) {
    return {
      title: "Undeclared Name",
      explanation:
        "A variable, function, or standard library name (like cout/cin/string) wasn't declared or is missing `using namespace std;` / `std::`.",
      line,
      severity: "error",
      fixTip: "Check spelling, variable declaration, and `#include` headers."
    };
  }
  if (/missing terminating "/i.test(rawError)) {
    return {
      title: "Unclosed String Quote",
      explanation: "You opened a string with double quotes `\"` but forgot to close it.",
      line,
      severity: "error"
    };
  }
  if (/expected '\}'|expected '\)'|expected '\]'/i.test(rawError)) {
    return {
      title: "Missing Bracket",
      explanation: "A closing brace `}`, parenthesis `)`, or bracket `]` is missing.",
      line,
      severity: "error"
    };
  }
  if (/no match for 'operator<<'|no match for 'operator>>'/i.test(rawError)) {
    return {
      title: "Invalid Stream Operator (<< / >>)",
      explanation:
        "Use `cout << value` for output and `cin >> variable` for input. Make sure the variable type supports streaming.",
      line,
      severity: "error"
    };
  }

  return {
    title: "C++ Compilation / Runtime Error",
    explanation: "Review the GCC message below to spot the exact issue.",
    line,
    severity: "error"
  };
}

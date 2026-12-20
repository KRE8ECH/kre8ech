import { CExecutionResult, CTestCase, CTestRunResult } from "@/types/codelab";
import { outputsMatch } from "@/lib/codelab/validators";

// Judge0 Language ID 103 = C (GCC 14.1.0), 50 = C (GCC 9.2.0)
export const JUDGE0_C_LANGUAGE_ID = 103;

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
  // Cloudflare Pages automatically mounts /functions/api/* on production hosts
  return host.endsWith(".pages.dev") || host === "kre8ech.online" || host.endsWith(".kre8ech.online");
};

/** UTF-8 safe Base64 encoding */
export const encodeBase64Utf8 = (input: string): string => {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};

/** UTF-8 safe Base64 decoding */
export const decodeBase64Utf8 = (b64: string | null | undefined): string => {
  if (!b64) return "";
  try {
    const clean = b64.replace(/\s+/g, "");
    const binary = atob(clean);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return b64;
  }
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
  providerLabel: string
): Promise<CExecutionResult> => {
  for (let attempt = 0; attempt < 10; attempt++) {
    await sleep(POLL_BACKOFF_MS[Math.min(attempt, POLL_BACKOFF_MS.length - 1)]);
    const res = await fetch(
      `${baseUrl}/submissions/${encodeURIComponent(token)}?base64_encoded=true`,
      { method: "GET" }
    );
    if (!res.ok) continue;
    const data = (await res.json()) as Judge0RawResponse;
    if (data.status && data.status.id > 2) {
      return mapJudge0Response(data, providerLabel);
    }
  }
  return {
    success: false,
    statusId: 0,
    statusDescription: "Timed Out Waiting for Sandbox",
    stdout: "",
    stderr: "The execution sandbox took too long to respond. Please retry.",
    compileOutput: "",
    time: null,
    memory: null,
    provider: providerLabel
  };
};

/**
 * Submits up to 12 C test cases in a single Judge0 batch request so grading finishes
 * in 1 round-trip instead of N separate HTTP calls (and avoids free-tier 429 limits).
 */
async function executeCBatch(
  sourceCode: string,
  stdins: string[]
): Promise<CExecutionResult[] | null> {
  if (stdins.length === 0 || stdins.length > 12) return null;

  const encodedSource = encodeBase64Utf8(sourceCode);
  const submissions = stdins.map((stdin) => ({
    language_id: JUDGE0_C_LANGUAGE_ID,
    source_code: encodedSource,
    stdin: encodeBase64Utf8(stdin),
    compiler_options: "-lm -Wall"
  }));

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
      ? "KRE8ECH Sandbox Proxy (Judge0 Batch)"
      : "Judge0 CE Batch";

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
 * Executes C source code inside a secure server-side sandbox (Judge0 CE / Pages Proxy).
 * Never runs untrusted C code in the browser or application host.
 */
export async function executeCCode(
  sourceCode: string,
  stdin: string = ""
): Promise<CExecutionResult> {
  if (!sourceCode.trim()) {
    return {
      success: false,
      statusId: 0,
      statusDescription: "Empty Source Code",
      stdout: "",
      stderr: "Please write some C code before running.",
      compileOutput: "",
      time: null,
      memory: null,
      provider: "Validation"
    };
  }

  const encodedSource = encodeBase64Utf8(sourceCode);
  const encodedStdin = encodeBase64Utf8(stdin);

  // 1. Try server-side edge proxy (/api/codelab/execute on Cloudflare Pages) when available
  if (shouldTryEdgeProxy()) {
    try {
      const proxyRes = await fetch(PROXY_EXECUTE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language_id: JUDGE0_C_LANGUAGE_ID,
          source_code: encodedSource,
          stdin: encodedStdin,
          compiler_options: "-lm -Wall"
        })
      });

      const contentType = proxyRes.headers.get("content-type") || "";
      if (proxyRes.ok && contentType.includes("application/json")) {
        const data = (await proxyRes.json()) as Judge0RawResponse;
        if (data.status) {
          return mapJudge0Response(data, "KRE8ECH Sandbox Proxy (Judge0)");
        }
      } else if (proxyRes.status === 404 || proxyRes.status === 405) {
        cachedProxyUnavailable = true;
      }
    } catch {
      cachedProxyUnavailable = true;
    }
  }

  // 2. Call Judge0 CE remote execution sandbox directly
  const endpoints = [
    `${DEFAULT_JUDGE0_URL}/submissions?base64_encoded=true&wait=true`
  ];

  let lastError = "Execution service could not be reached.";

  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          language_id: JUDGE0_C_LANGUAGE_ID,
          source_code: encodedSource,
          stdin: encodedStdin,
          compiler_options: "-lm -Wall"
        })
      });

      if (res.status === 429) {
        lastError =
          "Sandbox rate limit reached briefly (429). Please wait 5 seconds and click Run again.";
        continue;
      }

      if (!res.ok) {
        lastError = `Sandbox returned HTTP ${res.status}. Please retry shortly.`;
        continue;
      }

      const data = (await res.json()) as Judge0RawResponse;

      if (data.status && (data.status.id === 1 || data.status.id === 2) && data.token) {
        return await pollJudge0Token(DEFAULT_JUDGE0_URL, data.token, "Judge0 CE Sandbox");
      }

      return mapJudge0Response(data, "Judge0 CE Sandbox");
    } catch (err) {
      lastError =
        err instanceof Error
          ? `Network error reaching Judge0 sandbox (${err.message}). Check your internet connection.`
          : "Network error reaching Judge0 execution service.";
    }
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
    provider: "Judge0 CE Sandbox"
  };
}

/**
 * Runs a student's C code across all test cases for an exercise.
 * Stops early if there is a Compilation Error to save sandbox quota and give fast feedback.
 */
export async function evaluateCTestCases(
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

  // Fast path: submit all test cases in one Judge0 batch call (cuts 2-3 round-trips to 1)
  if (testCases.length > 1 && testCases.length <= 12) {
    const batchResults = await executeCBatch(
      sourceCode,
      testCases.map((tc) => tc.stdin)
    );
    if (batchResults) {
      const firstBatch = batchResults[0];
      if (firstBatch.statusId === 6) {
        const firstTc = testCases[0];
        return {
          allPassed: false,
          compileError: firstBatch.compileOutput || firstBatch.stderr || "Compilation Error",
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

  // Fallback path: run first test case first so any syntax/compilation error surfaces immediately
  const firstTc = testCases[0];
  const firstRes = await executeCCode(sourceCode, firstTc.stdin);

  if (firstRes.statusId === 0 && firstRes.errorMessage) {
    return {
      allPassed: false,
      compileError: null,
      providerError: firstRes.errorMessage,
      results: []
    };
  }

  if (firstRes.statusId === 6) {
    return {
      allPassed: false,
      compileError: firstRes.compileOutput || firstRes.stderr || "Compilation Error",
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

  const firstResultItem: CTestRunResult = {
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
      const r = await executeCCode(sourceCode, tc.stdin);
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

  const allResults = [firstResultItem, ...remainingResults];
  const allPassed = allResults.every((r) => r.passed);

  return {
    allPassed,
    compileError: null,
    providerError: null,
    results: allResults
  };
}

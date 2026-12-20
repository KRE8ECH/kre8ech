/**
 * Cloudflare Pages Function: Secure Server-Side Code Execution Proxy
 * Mounts automatically at /api/codelab/execute on Cloudflare Pages deployments.
 * Supports:
 *   - POST { language_id, source_code, stdin }       (single run, wait=true)
 *   - POST { submissions: [...] }                    (batch test evaluation, max 12)
 *   - GET  ?tokens=tok1,tok2,...                     (batch poll status)
 * Keeps optional Judge0 auth tokens / RapidAPI keys out of browser bundles.
 */

interface ExecutionSubmissionInput {
  language_id?: number;
  source_code?: string;
  stdin?: string;
}

interface ExecutionProxyBody extends ExecutionSubmissionInput {
  submissions?: ExecutionSubmissionInput[];
}

const ALLOWED_C_LANGUAGES = new Set([48, 49, 50, 75, 103, 104, 110]);
const ALLOWED_CPP_LANGUAGES = new Set([52, 53, 54, 76, 105]);
const ALLOWED_PYTHON_LANGUAGES = new Set([71, 92, 100, 109, 113]);
const ALLOWED_LANGUAGES = new Set([
  ...Array.from(ALLOWED_C_LANGUAGES),
  ...Array.from(ALLOWED_CPP_LANGUAGES),
  ...Array.from(ALLOWED_PYTHON_LANGUAGES)
]);
const MAX_PAYLOAD_CHARS = 65536;
const MAX_BATCH_SIZE = 12;
const TOKEN_LIST_REGEX = /^[a-zA-Z0-9-]+(,[a-zA-Z0-9-]+){0,11}$/;

function buildJudgeHeaders(env: Record<string, string | undefined>): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json"
  };
  if (env.JUDGE0_AUTH_TOKEN) {
    headers["X-Auth-Token"] = env.JUDGE0_AUTH_TOKEN;
  }
  if (env.JUDGE0_RAPIDAPI_KEY) {
    headers["X-RapidAPI-Key"] = env.JUDGE0_RAPIDAPI_KEY;
    if (env.JUDGE0_RAPIDAPI_HOST) {
      headers["X-RapidAPI-Host"] = env.JUDGE0_RAPIDAPI_HOST;
    }
  }
  return headers;
}

function validateAndBuildSubmission(
  input: ExecutionSubmissionInput
): { ok: true; payload: Record<string, unknown> } | { ok: false; error: string } {
  const languageId = Number(input.language_id || 103);
  if (!ALLOWED_LANGUAGES.has(languageId)) {
    return {
      ok: false,
      error: "Only C, C++17, and Python 3 language IDs are permitted."
    };
  }

  if (
    typeof input.source_code !== "string" ||
    input.source_code.length === 0 ||
    input.source_code.length > MAX_PAYLOAD_CHARS
  ) {
    return { ok: false, error: "Invalid or oversized source code payload." };
  }

  const stdin = typeof input.stdin === "string" ? input.stdin : "";
  if (stdin.length > MAX_PAYLOAD_CHARS) {
    return { ok: false, error: "Standard input exceeds maximum allowed size." };
  }

  const payload: Record<string, unknown> = {
    language_id: languageId,
    source_code: input.source_code,
    stdin,
    cpu_time_limit: 5,
    wall_time_limit: 10,
    memory_limit: 128000
  };

  if (ALLOWED_C_LANGUAGES.has(languageId)) {
    payload.compiler_options = "-lm -Wall";
  } else if (ALLOWED_CPP_LANGUAGES.has(languageId)) {
    payload.compiler_options = "-std=c++17 -O2 -Wall";
  }

  return { ok: true, payload };
}

export async function onRequestGet(context: {
  request: Request;
  env: Record<string, string | undefined>;
}): Promise<Response> {
  const { request, env } = context;
  const url = new URL(request.url);
  const tokens = (url.searchParams.get("tokens") || "").trim();

  if (!TOKEN_LIST_REGEX.test(tokens)) {
    return new Response(JSON.stringify({ error: "Invalid tokens query parameter." }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    const baseUrl = (env.JUDGE0_API_URL || "https://ce.judge0.com").replace(/\/$/, "");
    const headers = buildJudgeHeaders(env);
    const judgeRes = await fetch(
      `${baseUrl}/submissions/batch?tokens=${encodeURIComponent(tokens)}&base64_encoded=true&fields=token,status,stdout,stderr,compile_output,message,time,memory`,
      { method: "GET", headers }
    );
    const responseText = await judgeRes.text();
    return new Response(responseText, {
      status: judgeRes.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        error:
          error instanceof Error
            ? error.message
            : "Failed to poll batch execution results."
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

export async function onRequestPost(context: {
  request: Request;
  env: Record<string, string | undefined>;
}): Promise<Response> {
  const { request, env } = context;

  try {
    const body = (await request.json()) as ExecutionProxyBody;
    const baseUrl = (env.JUDGE0_API_URL || "https://ce.judge0.com").replace(/\/$/, "");
    const headers = buildJudgeHeaders(env);

    // Batch mode: submit all test cases in one request to avoid N round-trips & 429s
    if (Array.isArray(body.submissions)) {
      if (body.submissions.length === 0 || body.submissions.length > MAX_BATCH_SIZE) {
        return new Response(
          JSON.stringify({ error: `Batch size must be between 1 and ${MAX_BATCH_SIZE}.` }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      const validatedSubmissions: Record<string, unknown>[] = [];
      for (const item of body.submissions) {
        const check = validateAndBuildSubmission(item);
        if (!check.ok) {
          return new Response(JSON.stringify({ error: check.error }), {
            status: 400,
            headers: { "Content-Type": "application/json" }
          });
        }
        validatedSubmissions.push(check.payload);
      }

      const judgeRes = await fetch(`${baseUrl}/submissions/batch?base64_encoded=true`, {
        method: "POST",
        headers,
        body: JSON.stringify({ submissions: validatedSubmissions })
      });

      const responseText = await judgeRes.text();
      return new Response(responseText, {
        status: judgeRes.status,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store"
        }
      });
    }

    // Single submission mode
    const check = validateAndBuildSubmission(body);
    if (!check.ok) {
      return new Response(JSON.stringify({ error: check.error }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const judgeRes = await fetch(
      `${baseUrl}/submissions?base64_encoded=true&wait=true`,
      {
        method: "POST",
        headers,
        body: JSON.stringify(check.payload)
      }
    );

    const responseText = await judgeRes.text();
    return new Response(responseText, {
      status: judgeRes.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        error:
          error instanceof Error
            ? error.message
            : "Failed to execute code in sandbox proxy."
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

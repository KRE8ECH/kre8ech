/**
 * Cloudflare Pages Function: Secure Server-Side C Execution Proxy
 * Mounts automatically at POST /api/codelab/execute on Cloudflare Pages deployments.
 * Keeps optional Judge0 auth tokens / RapidAPI keys out of browser bundles.
 */

interface ExecutionProxyBody {
  language_id?: number;
  source_code?: string;
  stdin?: string;
}

const ALLOWED_C_LANGUAGES = new Set([48, 49, 50, 75, 103, 104, 110]);
const MAX_PAYLOAD_CHARS = 65536;

export async function onRequestPost(context: {
  request: Request;
  env: Record<string, string | undefined>;
}): Promise<Response> {
  const { request, env } = context;

  try {
    const body = (await request.json()) as ExecutionProxyBody;

    const languageId = Number(body.language_id || 103);
    if (!ALLOWED_C_LANGUAGES.has(languageId)) {
      return new Response(
        JSON.stringify({ error: "Only C compiler language IDs are permitted." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    if (
      typeof body.source_code !== "string" ||
      body.source_code.length === 0 ||
      body.source_code.length > MAX_PAYLOAD_CHARS
    ) {
      return new Response(
        JSON.stringify({ error: "Invalid or oversized source code payload." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const stdin = typeof body.stdin === "string" ? body.stdin : "";
    if (stdin.length > MAX_PAYLOAD_CHARS) {
      return new Response(
        JSON.stringify({ error: "Standard input exceeds maximum allowed size." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const baseUrl = (env.JUDGE0_API_URL || "https://ce.judge0.com").replace(/\/$/, "");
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

    const judgeRes = await fetch(
      `${baseUrl}/submissions?base64_encoded=true&wait=true`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          language_id: languageId,
          source_code: body.source_code,
          stdin,
          compiler_options: "-lm -Wall"
        })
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

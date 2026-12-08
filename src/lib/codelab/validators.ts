import { WebCheckpoint } from "@/types/codelab";

export interface CheckpointResult {
  id: string;
  label: string;
  passed: boolean;
}

/**
 * Normalize C program stdout for beginner-friendly comparison:
 * converts CRLF -> LF, trims trailing spaces per line, and trims leading/trailing empty lines.
 */
export const normalizeOutput = (raw: string): string => {
  if (!raw) return "";
  return raw
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""))
    .join("\n")
    .trim();
};

export const outputsMatch = (actual: string, expected: string): boolean => {
  return normalizeOutput(actual) === normalizeOutput(expected);
};

/**
 * Validate HTML & CSS checkpoints safely using browser DOMParser without executing any scripts.
 */
export const evaluateWebCheckpoints = (
  html: string,
  css: string,
  checkpoints: WebCheckpoint[]
): CheckpointResult[] => {
  let doc: Document | null = null;
  if (typeof window !== "undefined" && typeof DOMParser !== "undefined") {
    try {
      const parser = new DOMParser();
      doc = parser.parseFromString(html || "", "text/html");
    } catch {
      doc = null;
    }
  }

  const stripCssComments = (src: string) =>
    (src || "").replace(/\/\*[\s\S]*?\*\//g, "");
  const stripHtmlComments = (src: string) =>
    (src || "").replace(/<!--[\s\S]*?-->/g, "");

  const cleanCss = stripCssComments(css || "");
  const cleanHtml = stripHtmlComments(html || "");
  const normalizedCss = cleanCss.toLowerCase();
  const normalizedHtml = cleanHtml.toLowerCase();

  return checkpoints.map((cp) => {
    const { rule } = cp;
    let passed = false;

    try {
      switch (rule.type) {
        case "html-doctype":
          passed = /^\s*<!doctype\s+html>/i.test(html || "");
          break;

        case "selector-exists":
          if (doc && rule.selector) {
            passed = doc.querySelector(rule.selector) !== null;
          }
          break;

        case "selector-min-count":
          if (doc && rule.selector) {
            passed = doc.querySelectorAll(rule.selector).length >= (rule.min || 1);
          }
          break;

        case "selector-with-text":
          if (doc && rule.selector) {
            const els = Array.from(doc.querySelectorAll(rule.selector));
            passed = els.some((el) => (el.textContent || "").trim().length > 0);
          }
          break;

        case "attr-nonempty":
          if (doc && rule.selector && rule.attr) {
            const els = Array.from(doc.querySelectorAll(rule.selector));
            passed = els.some((el) => {
              const val = el.getAttribute(rule.attr!);
              return typeof val === "string" && val.trim().length > 0;
            });
          }
          break;

        case "css-includes":
          if (rule.pattern) {
            const pat = rule.pattern.toLowerCase();
            if (pat.includes("|")) {
              passed = pat.split("|").some((alt) => {
                const trimmed = alt.trim();
                return new RegExp(trimmed.replace(/\\s\*/g, "\\s*"), "i").test(cleanCss);
              });
            } else {
              passed = normalizedCss.includes(pat);
            }
          }
          break;

        case "css-pattern":
          if (rule.pattern) {
            const re = new RegExp(rule.pattern, "is");
            passed = re.test(cleanCss);
          }
          break;

        case "html-includes":
          if (rule.pattern) {
            passed = normalizedHtml.includes(rule.pattern.toLowerCase());
          }
          break;

        default:
          passed = false;
      }
    } catch {
      passed = false;
    }

    return {
      id: cp.id,
      label: cp.label,
      passed
    };
  });
};

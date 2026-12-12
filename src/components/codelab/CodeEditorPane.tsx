"use client";

import React, { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { cpp } from "@codemirror/lang-cpp";
import { python } from "@codemirror/lang-python";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { Decoration, DecorationSet, EditorView } from "@codemirror/view";
import { StateField } from "@codemirror/state";
import {
  cursorCharLeft,
  cursorCharRight,
  cursorLineDown,
  cursorLineUp
} from "@codemirror/commands";
import {
  Copy,
  Check,
  Sun,
  Moon,
  Minus,
  Plus,
  Keyboard,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { showKre8Toast } from "@/components/ui/MotionFeedbackProvider";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[360px] bg-gray-50 flex items-center justify-center text-xs text-gray-500 font-medium">
      Loading interactive code editor...
    </div>
  )
});

interface CodeEditorPaneProps {
  value: string;
  onChange: (nextValue: string) => void;
  language: "c" | "python" | "cpp" | "html" | "css";
  fileName: string;
  minHeight?: string;
  height?: string;
  onRunShortcut?: () => void;
  readOnly?: boolean;
  rightHeaderSlot?: React.ReactNode;
  highlightedLine?: number | null;
  highlightedSeverity?: "error" | "warning";
}

export function CodeEditorPane({
  value,
  onChange,
  language,
  fileName,
  minHeight = "360px",
  height = "380px",
  onRunShortcut,
  readOnly = false,
  rightHeaderSlot,
  highlightedLine = null,
  highlightedSeverity = "error"
}: CodeEditorPaneProps) {
  const [editorTheme, setEditorTheme] = useState<"light" | "dark">("dark");
  const [fontSize, setFontSize] = useState<number>(14);
  const [indentWithTab, setIndentWithTab] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [showMobileToolbar, setShowMobileToolbar] = useState<boolean>(true);
  const editorViewRef = useRef<EditorView | null>(null);

  const extensions = useMemo(() => {
    const langExt =
      language === "c" || language === "cpp"
        ? cpp()
        : language === "python"
        ? python()
        : language === "html"
        ? html({ autoCloseTags: true, matchClosingTags: true })
        : css();

    const typographyExt = EditorView.theme(
      {
        "&": {
          fontSize: `${fontSize}px`,
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
          backgroundColor: editorTheme === "dark" ? "#121316" : "#FFFFFF"
        },
        ".cm-scroller": {
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
          lineHeight: "1.6",
          overscrollBehavior: "contain",
          touchAction: "pan-x pan-y",
          WebkitOverflowScrolling: "touch"
        },
        ".cm-content": {
          paddingBottom: "24px"
        },
        ".cm-gutters": {
          backgroundColor: editorTheme === "dark" ? "#17191D" : "#FAF9F5",
          borderRight:
            editorTheme === "dark" ? "1px solid #262930" : "1px solid #EBEBED",
          color: editorTheme === "dark" ? "#6B7280" : "#9CA3AF"
        },
        ".cm-activeLineGutter": {
          backgroundColor: editorTheme === "dark" ? "#1F2229" : "#FFF9E8",
          color: editorTheme === "dark" ? "#F6C900" : "#202124"
        },
        ".cm-kre8-error-line": {
          backgroundColor:
            editorTheme === "dark" ? "rgba(244, 63, 94, 0.2)" : "rgba(244, 63, 94, 0.14)",
          borderLeft: "3px solid #F43F5E"
        },
        ".cm-kre8-warning-line": {
          backgroundColor:
            editorTheme === "dark" ? "rgba(246, 201, 0, 0.16)" : "rgba(246, 201, 0, 0.24)",
          borderLeft: "3px solid #F6C900"
        },
        "&.cm-focused": {
          outline: "none"
        }
      },
      { dark: editorTheme === "dark" }
    );

    const touchAttrsExt = EditorView.contentAttributes.of({
      autocorrect: "off",
      autocapitalize: "none",
      spellcheck: "false",
      autocomplete: "off",
      "data-gramm": "false"
    });

    const exts = [langExt, EditorView.lineWrapping, typographyExt, touchAttrsExt];

    if (highlightedLine && highlightedLine >= 1) {
      const targetLine = highlightedLine;
      const lineCls =
        highlightedSeverity === "warning"
          ? "cm-kre8-warning-line"
          : "cm-kre8-error-line";

      const lineHighlightField = StateField.define<DecorationSet>({
        create(state) {
          if (targetLine < 1 || targetLine > state.doc.lines) {
            return Decoration.none;
          }
          const lineInfo = state.doc.line(targetLine);
          return Decoration.set([
            Decoration.line({ attributes: { class: lineCls } }).range(lineInfo.from)
          ]);
        },
        update(deco, tr) {
          return deco.map(tr.changes);
        },
        provide: (f) => EditorView.decorations.from(f)
      });

      exts.push(lineHighlightField);
    }

    return exts;
  }, [language, fontSize, editorTheme, highlightedLine, highlightedSeverity]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      showKre8Toast({ title: "Code copied to clipboard", tone: "success" });
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showKre8Toast({ title: "Clipboard blocked in this browser", tone: "warning" });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && onRunShortcut) {
      e.preventDefault();
      onRunShortcut();
    }
  };

  const insertSnippet = (text: string, cursorOffsetInside?: number) => {
    const view = editorViewRef.current;
    if (!view || readOnly) return;
    const { from, to } = view.state.selection.main;
    const nextAnchor =
      cursorOffsetInside !== undefined ? from + cursorOffsetInside : from + text.length;
    view.dispatch({
      changes: { from, to, insert: text },
      selection: { anchor: nextAnchor },
      scrollIntoView: true
    });
    view.focus();
  };

  const runCursorCommand = (cmd: (view: EditorView) => boolean) => {
    const view = editorViewRef.current;
    if (!view) return;
    cmd(view);
    view.focus();
  };

  const codingKeys: Array<{ label: string; insert: string; offset?: number; ariaLabel: string }> =
    language === "python"
      ? [
          { label: "()", insert: "()", offset: 1, ariaLabel: "Insert parentheses" },
          { label: "[]", insert: "[]", offset: 1, ariaLabel: "Insert square brackets" },
          { label: "{}", insert: "{}", offset: 1, ariaLabel: "Insert curly braces" },
          { label: ":", insert: ":", ariaLabel: "Insert colon" },
          { label: "=", insert: "=", ariaLabel: "Insert equals" },
          { label: '""', insert: '""', offset: 1, ariaLabel: "Insert double quotes" },
          { label: "#", insert: "#", ariaLabel: "Insert hash comment" },
          { label: "_", insert: "_", ariaLabel: "Insert underscore" },
          { label: "\\n", insert: "\\n", ariaLabel: "Insert newline escape" },
          { label: "Tab", insert: "    ", ariaLabel: "Insert 4-space indent" }
        ]
      : language === "cpp"
      ? [
          { label: "<<", insert: "<< ", ariaLabel: "Insert output stream operator" },
          { label: ">>", insert: ">> ", ariaLabel: "Insert input stream operator" },
          { label: "()", insert: "()", offset: 1, ariaLabel: "Insert parentheses" },
          { label: "{}", insert: "{}", offset: 1, ariaLabel: "Insert curly braces" },
          { label: "[]", insert: "[]", offset: 1, ariaLabel: "Insert square brackets" },
          { label: ";", insert: ";", ariaLabel: "Insert semicolon" },
          { label: "#", insert: "#", ariaLabel: "Insert hash" },
          { label: "=", insert: "=", ariaLabel: "Insert equals" },
          { label: '""', insert: '""', offset: 1, ariaLabel: "Insert double quotes" },
          { label: "&", insert: "&", ariaLabel: "Insert ampersand" },
          { label: "Tab", insert: "  ", ariaLabel: "Insert indent" }
        ]
      : language === "c"
      ? [
          { label: "()", insert: "()", offset: 1, ariaLabel: "Insert parentheses" },
          { label: "{}", insert: "{}", offset: 1, ariaLabel: "Insert curly braces" },
          { label: "[]", insert: "[]", offset: 1, ariaLabel: "Insert square brackets" },
          { label: ";", insert: ";", ariaLabel: "Insert semicolon" },
          { label: "#", insert: "#", ariaLabel: "Insert hash" },
          { label: "=", insert: "=", ariaLabel: "Insert equals" },
          { label: '""', insert: '""', offset: 1, ariaLabel: "Insert double quotes" },
          { label: "&", insert: "&", ariaLabel: "Insert ampersand" },
          { label: "<>", insert: "<>", offset: 1, ariaLabel: "Insert angle brackets" },
          { label: "\\n", insert: "\\n", ariaLabel: "Insert newline escape" },
          { label: "Tab", insert: "  ", ariaLabel: "Insert indent" }
        ]
      : [
          { label: "<>", insert: "<>", offset: 1, ariaLabel: "Insert angle brackets" },
          { label: "/", insert: "/", ariaLabel: "Insert slash" },
          { label: "=", insert: "=", ariaLabel: "Insert equals" },
          { label: '""', insert: '""', offset: 1, ariaLabel: "Insert double quotes" },
          { label: "{}", insert: "{}", offset: 1, ariaLabel: "Insert curly braces" },
          { label: "()", insert: "()", offset: 1, ariaLabel: "Insert parentheses" },
          { label: "[]", insert: "[]", offset: 1, ariaLabel: "Insert square brackets" },
          { label: ";", insert: ";", ariaLabel: "Insert semicolon" },
          { label: ":", insert: ":", ariaLabel: "Insert colon" },
          { label: "#", insert: "#", ariaLabel: "Insert hash" },
          { label: "Tab", insert: "  ", ariaLabel: "Insert indent" }
        ];

  return (
    <div
      onKeyDownCapture={handleKeyDown}
      className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-xs flex flex-col"
    >
      {/* Toolbar */}
      <div className="px-3.5 py-2.5 bg-[#FAF9F5] border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#202124] text-[#F6C900] text-[11px] font-mono font-bold">
            {fileName}
          </span>
          {highlightedLine && (
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                highlightedSeverity === "warning"
                  ? "bg-amber-50 text-amber-900 border-amber-300"
                  : "bg-rose-50 text-rose-800 border-rose-200"
              }`}
            >
              {highlightedSeverity === "warning" ? "Warning" : "Error"} on Line {highlightedLine}
            </span>
          )}
          <span className="hidden xl:inline text-[11px] text-gray-500 font-medium whitespace-nowrap">
            {onRunShortcut ? "Ctrl/Cmd + Enter to Run" : "Syntax Highlighted"}
          </span>
        </div>

        <div className="flex items-center flex-wrap gap-1.5">
          {rightHeaderSlot}

          {/* Font size */}
          <div className="inline-flex items-center bg-white border border-gray-200 rounded-full px-1 py-0.5">
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(12, s - 1))}
              className="p-1 text-gray-600 hover:text-[#202124]"
              aria-label="Decrease editor font size"
              title="Smaller font"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-[11px] font-mono font-bold px-1 text-gray-700">
              {fontSize}
            </span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(18, s + 1))}
              className="p-1 text-gray-600 hover:text-[#202124]"
              aria-label="Increase editor font size"
              title="Larger font"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Tab Indent vs Keyboard Escape Toggle */}
          <button
            type="button"
            onClick={() => setIndentWithTab((prev) => !prev)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-semibold transition-colors ${
              indentWithTab
                ? "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                : "bg-amber-50 border-amber-300 text-amber-900"
            }`}
            title={
              indentWithTab
                ? "Tab key indents code (Click to allow Tab focus movement)"
                : "Tab moves focus out of editor for keyboard navigation"
            }
          >
            <Keyboard className="w-3 h-3" />
            <span className="hidden sm:inline">{indentWithTab ? "Tab: Indent" : "Tab: Focus"}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={() =>
              setEditorTheme((t) => {
                const next = t === "dark" ? "light" : "dark";
                showKre8Toast({
                  title: next === "dark" ? "Dark editor enabled" : "Light editor enabled",
                  tone: "info",
                  durationMs: 1400
                });
                return next;
              })
            }
            className="p-1.5 rounded-full bg-white border border-gray-200 text-gray-700 hover:text-[#202124] hover:bg-gray-50 transition-colors"
            aria-label={`Switch to ${editorTheme === "dark" ? "light" : "dark"} editor theme`}
            title={`Switch to ${editorTheme === "dark" ? "light" : "dark"} editor theme`}
          >
            {editorTheme === "dark" ? (
              <Sun className="w-3.5 h-3.5 text-amber-500" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-gray-700" />
            )}
          </button>

          {/* Copy */}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-200 text-[11px] font-semibold text-gray-700 hover:text-[#202124] hover:bg-gray-50 transition-colors"
            title="Copy editor code"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor Surface */}
      <div className="w-full overflow-hidden overscroll-contain touch-pan-x touch-pan-y">
        <CodeMirror
          value={value}
          height={height}
          minHeight={minHeight}
          theme={editorTheme}
          extensions={extensions}
          onCreateEditor={(view) => {
            editorViewRef.current = view;
          }}
          onChange={(val) => onChange(val)}
          indentWithTab={indentWithTab}
          readOnly={readOnly}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            foldGutter: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            highlightActiveLine: true,
            highlightSelectionMatches: true
          }}
        />
      </div>

      {/* Mobile Touch Coding Keyboard Toolbar (shown on mobile/tablet < lg) */}
      {!readOnly && showMobileToolbar && (
        <div
          aria-label="Mobile coding shortcuts toolbar"
          className="lg:hidden bg-[#FAF9F5] border-t border-gray-200 px-2 py-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none select-none"
        >
          <div className="flex items-center gap-1 shrink-0 pr-1.5 border-r border-gray-200">
            <button
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => runCursorCommand(cursorCharLeft)}
              className="min-w-[34px] h-8 px-1.5 rounded-lg bg-white border border-gray-200 active:bg-[#F6C900] text-[#202124] flex items-center justify-center shadow-2xs"
              aria-label="Move cursor left"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => runCursorCommand(cursorLineUp)}
              className="min-w-[34px] h-8 px-1.5 rounded-lg bg-white border border-gray-200 active:bg-[#F6C900] text-[#202124] flex items-center justify-center shadow-2xs"
              aria-label="Move cursor up"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => runCursorCommand(cursorLineDown)}
              className="min-w-[34px] h-8 px-1.5 rounded-lg bg-white border border-gray-200 active:bg-[#F6C900] text-[#202124] flex items-center justify-center shadow-2xs"
              aria-label="Move cursor down"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => runCursorCommand(cursorCharRight)}
              className="min-w-[34px] h-8 px-1.5 rounded-lg bg-white border border-gray-200 active:bg-[#F6C900] text-[#202124] flex items-center justify-center shadow-2xs"
              aria-label="Move cursor right"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {codingKeys.map((item) => (
              <button
                key={item.label}
                type="button"
                onPointerDown={(e) => e.preventDefault()}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => insertSnippet(item.insert, item.offset)}
                className="min-w-[36px] h-8 px-2 rounded-lg bg-white border border-gray-200 active:bg-[#F6C900] text-[#202124] font-mono text-xs font-bold flex items-center justify-center shadow-2xs"
                aria-label={item.ariaLabel}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setShowMobileToolbar(false)}
              className="h-8 px-2 rounded-lg bg-gray-100 text-gray-600 text-[10px] font-bold"
              aria-label="Hide coding toolbar"
            >
              Hide
            </button>
          </div>
        </div>
      )}

      {!readOnly && !showMobileToolbar && (
        <div className="lg:hidden bg-[#FAF9F5] border-t border-gray-200 px-3 py-1 flex justify-end">
          <button
            type="button"
            onPointerDown={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setShowMobileToolbar(true)}
            className="text-[11px] font-bold text-gray-600 hover:text-[#202124] inline-flex items-center gap-1"
          >
            <Keyboard className="w-3 h-3" />
            <span>Show Coding Keys</span>
          </button>
        </div>
      )}
    </div>
  );
}

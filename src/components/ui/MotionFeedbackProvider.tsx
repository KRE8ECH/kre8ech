"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, Info, AlertTriangle, XCircle } from "lucide-react";

export type Kre8ToastTone = "success" | "info" | "warning" | "error";

export interface Kre8ToastPayload {
  title: string;
  subtitle?: string;
  tone?: Kre8ToastTone;
  durationMs?: number;
}

const TOAST_EVENT_NAME = "kre8ech:toast";

/**
 * Triggers a silky iOS/macOS Dynamic-Island style floating notification pill
 * from anywhere in the client app without requiring Context boilerplate.
 */
export function showKre8Toast(payload: Kre8ToastPayload | string): void {
  if (typeof window === "undefined") return;
  const detail: Kre8ToastPayload =
    typeof payload === "string" ? { title: payload, tone: "success" } : payload;
  window.dispatchEvent(new CustomEvent(TOAST_EVENT_NAME, { detail }));
}

interface ActiveToast extends Kre8ToastPayload {
  id: number;
  exiting: boolean;
}

interface TapRipple {
  id: number;
  x: number;
  y: number;
}

export function MotionFeedbackProvider() {
  const [toast, setToast] = useState<ActiveToast | null>(null);
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const idCounterRef = useRef<number>(1);

  useEffect(() => {
    const clearTimers = () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      toastTimerRef.current = null;
      exitTimerRef.current = null;
    };

    const handleToastEvent = (ev: Event) => {
      const custom = ev as CustomEvent<Kre8ToastPayload>;
      const detail = custom.detail;
      if (!detail || !detail.title) return;

      clearTimers();
      const id = ++idCounterRef.current;
      const duration = detail.durationMs ?? 2500;

      setToast({
        id,
        title: detail.title,
        subtitle: detail.subtitle,
        tone: detail.tone ?? "success",
        exiting: false
      });

      toastTimerRef.current = window.setTimeout(() => {
        setToast((prev) => (prev && prev.id === id ? { ...prev, exiting: true } : prev));
        exitTimerRef.current = window.setTimeout(() => {
          setToast((prev) => (prev && prev.id === id ? null : prev));
        }, 230);
      }, duration);
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest("button, a[role='button']");
      if (!interactive) return;
      if ((interactive as HTMLButtonElement).disabled) return;

      const id = ++idCounterRef.current;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 500);
    };

    window.addEventListener(TOAST_EVENT_NAME, handleToastEvent);
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      clearTimers();
      window.removeEventListener(TOAST_EVENT_NAME, handleToastEvent);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const dismissNow = () => {
    if (!toast) return;
    setToast({ ...toast, exiting: true });
    window.setTimeout(() => setToast(null), 210);
  };

  const renderToneIcon = (tone: Kre8ToastTone | undefined) => {
    switch (tone) {
      case "error":
        return <XCircle className="w-4 h-4 text-rose-400 shrink-0" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />;
      case "info":
        return <Info className="w-4 h-4 text-[#F6C900] shrink-0" />;
      case "success":
      default:
        return <CheckCircle2 className="w-4 h-4 text-[#F6C900] shrink-0" />;
    }
  };

  return (
    <>
      {/* Subtle macOS/iOS tap ripple halos on button clicks */}
      <div className="fixed inset-0 pointer-events-none z-[9990] overflow-hidden" aria-hidden="true">
        {ripples.map((r) => (
          <span
            key={r.id}
            style={{ left: r.x, top: r.y }}
            className="ios-tap-ripple absolute w-10 h-10 rounded-full bg-[#F6C900]/45 ring-1 ring-[#F6C900]/60 pointer-events-none"
          />
        ))}
      </div>

      {/* Dynamic Island / macOS Floating Notification Pill */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          onClick={dismissNow}
          className={`fixed top-5 left-1/2 z-[9999] max-w-[92vw] sm:max-w-md cursor-pointer select-none ${
            toast.exiting ? "ios-toast-exit" : "ios-toast-enter"
          }`}
        >
          <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#121316]/95 backdrop-blur-md text-white border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.32),0_4px_12px_rgba(0,0,0,0.18)]">
            <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0">
              {renderToneIcon(toast.tone)}
            </span>
            <div className="min-w-0 pr-1">
              <p className="text-xs font-extrabold tracking-tight leading-snug text-white">
                {toast.title}
              </p>
              {toast.subtitle && (
                <p className="text-[11px] font-medium text-gray-300 leading-tight truncate">
                  {toast.subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

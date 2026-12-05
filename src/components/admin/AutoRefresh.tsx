"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const EVERY_MS = 20_000;

/** True while the admin is typing or choosing in a form, so a refresh never interrupts an edit. */
const editing = () => {
  const el = document.activeElement as HTMLElement | null;
  return !!el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
};

/**
 * Keeps admin pages current: new form submissions appear without pressing F5.
 * Re-fetches the page's server data every 20 seconds while the tab is visible, and as soon as the admin
 * returns to the tab. Skipped while a field has focus.
 */
export function AutoRefresh() {
  const router = useRouter();

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible" && !editing()) router.refresh();
    };
    const timer = window.setInterval(refresh, EVERY_MS);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [router]);

  return null;
}

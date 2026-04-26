"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function ensureVisitorId(): string {
  const KEY = "mg_visitor_id";
  let id = localStorage.getItem(KEY);
  if (!id) {
    id =
      (crypto?.randomUUID && crypto.randomUUID()) ||
      Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(KEY, id);
  }
  return id;
}

function ensureSessionId(): string {
  const KEY = "mg_session_id";
  let id = sessionStorage.getItem(KEY);
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem(KEY, id);
  }
  return id;
}

export default function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    // 관리자 경로는 트래킹 제외
    if (pathname.startsWith("/admin")) return;

    try {
      const visitorId = ensureVisitorId();
      const sessionId = ensureSessionId();
      const referrer = typeof document !== "undefined" ? document.referrer : "";

      fetch("/api/visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          visitor_id: visitorId,
          session_id: sessionId,
          path: pathname,
          referrer: referrer || null,
        }),
      }).catch(() => {});
    } catch {}
  }, [pathname]);

  return null;
}

"use client";

import { useEffect, useRef, useState } from "react";

// Cloudflare Turnstile, the "not a robot" check on the booking and inquiry forms. Usually it
// passes on its own; it only asks the visitor to click when something looks off.

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      remove: (id: string) => void;
      reset: (id: string) => void;
    };
    onTurnstileLoad?: () => void;
  }
}

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onTurnstileLoad";
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

let loading: Promise<void> | null = null;
function loadScript() {
  if (window.turnstile) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    window.onTurnstileLoad = () => resolve();
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.defer = true;
    // Blocked or offline: forget this attempt so the next form visit tries again.
    s.onerror = () => {
      loading = null;
      s.remove();
      reject(new Error("Turnstile didn't load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** Calls onToken with a fresh token, or "" when it expires. Change `resetKey` to ask for a new one. */
export function Turnstile({ onToken, resetKey = 0 }: { onToken: (token: string) => void; resetKey?: number }) {
  const el = useRef<HTMLDivElement>(null);
  const cb = useRef(onToken);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    cb.current = onToken;
  }, [onToken]);

  useEffect(() => {
    if (!SITE_KEY) return;
    let id: string | null = null;
    let gone = false;
    loadScript().then(() => {
      if (gone || !el.current || !window.turnstile) return;
      id = window.turnstile.render(el.current, {
        sitekey: SITE_KEY,
        theme: "dark",
        callback: (t: string) => cb.current(t),
        "expired-callback": () => cb.current(""),
        "error-callback": () => cb.current(""),
      });
    }).catch(() => !gone && setFailed(true));
    return () => {
      gone = true;
      if (id && window.turnstile) window.turnstile.remove(id);
      cb.current("");
    };
  }, [resetKey]);

  if (!SITE_KEY) return <p className="text-sm text-danger">This form can&apos;t be sent right now. Please call or text (253) 252-9758.</p>;
  if (failed)
    return (
      <p role="alert" className="text-sm text-danger">
        The security check didn&apos;t load. Refresh the page, turn off any content blocker, or call or text (253) 252-9758.
      </p>
    );
  return <div ref={el} className="min-h-[65px]" />;
}

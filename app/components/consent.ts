"use client";
import { useSyncExternalStore } from "react";

/**
 * The visitor's cookie choice, kept in localStorage. Google Tag Manager and the Google Ads tag only
 * load once this is "granted" (see Analytics.tsx); "unset" shows the cookie banner.
 */
export type Consent = "granted" | "denied" | "unset";

const KEY = "cookie-consent";
// Left over from when the banner controlled PostHog. Cleared so it doesn't linger in visitors' browsers.
const OLD_POSTHOG_KEY = "__ph_opt_in_out_phc_6zuVgx7MjpPq3Jlr4QEi2kLjG2LCDRufmT2PhYVfF9i";

const listeners = new Set<() => void>();

function read(): Consent {
  try {
    localStorage.removeItem(OLD_POSTHOG_KEY);
    const value = localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    return "unset";
  }
}

export function setConsent(value: Consent) {
  try {
    if (value === "unset") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, value);
  } catch {}
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The current choice. Returns null on the server and during hydration, so nothing flashes or loads early. */
export function useConsent(): Consent | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

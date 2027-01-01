"use client";
import Link from "next/link";
import { setConsent, useConsent } from "./consent";

/** Asks before any Google ad tracking loads. "Cookie settings" in the footer brings it back. */
export default function CookieBanner() {
  if (useConsent() !== "unset") return null;
  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-40 flex flex-col gap-3 rounded-2xl border border-line bg-surface/95 p-4 text-sm text-zinc-300 shadow-2xl backdrop-blur sm:inset-x-auto sm:left-4 sm:max-w-sm"
    >
      <p>
        We use Google cookies to see which of our ads bring people to our site. They only load if you accept.{" "}
        <Link href="/privacy#cookies" className="font-semibold text-accent-hover hover:underline">
          Privacy policy
        </Link>
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setConsent("granted")}
          className="min-h-11 flex-1 rounded-lg bg-accent px-3 font-semibold text-on-accent transition-colors hover:bg-accent-hover"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => {
            setConsent("denied");
            // Changed their mind after accepting: Google's scripts are already running, so reload to drop them.
            if (window.google_tag_manager) window.location.reload();
          }}
          className="min-h-11 flex-1 rounded-lg border border-line-strong px-3 font-semibold text-ink transition-colors hover:border-zinc-500"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

/** Footer link that clears the saved choice so the banner shows again. */
export function CookieSettingsButton({ className }) {
  return (
    <button type="button" onClick={() => setConsent("unset")} className={className}>
      Cookie settings
    </button>
  );
}

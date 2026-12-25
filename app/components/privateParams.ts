"use client";
import { useEffect, useState } from "react";

// Stripe sends customers back with these in the URL. Each one can look up or release a booking or
// gift card, so they shouldn't reach Google's tags, a screenshot or a shared link.
const PRIVATE_PARAMS = ["session_id", "booking", "canceled"];

/** Takes the private values out of the address bar (the page has already used them). True once that's done. */
export function usePrivateParamsRemoved(): boolean {
  const [removed, setRemoved] = useState(false);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (PRIVATE_PARAMS.some((p) => url.searchParams.has(p))) {
      PRIVATE_PARAMS.forEach((p) => url.searchParams.delete(p));
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    }
    setRemoved(true);
  }, []);
  return removed;
}

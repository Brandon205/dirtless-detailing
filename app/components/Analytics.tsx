"use client";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { useConsent } from "./consent";

/**
 * Google Tag Manager and the Google Ads tag (gtag). Nothing loads, and no cookies are set, until the
 * visitor clicks Accept on the cookie banner.
 */
export function Analytics() {
  if (useConsent() !== "granted") return null;
  return (
    <>
      <GoogleTagManager gtmId="GTM-5L5ZZN88" />
      <GoogleAnalytics gaId="AW-11020140573" />
      {/* Meta Pixel: disconnected while we're not running Meta ads. To reconnect, set
          NEXT_PUBLIC_FACEBOOK_PIXEL_ID to the new pixel and render it here so it also waits for consent:
          <Suspense><MetaPixel /></Suspense> (import { Suspense } from "react" and { MetaPixel } from "./MetaPixel") */}
    </>
  );
}

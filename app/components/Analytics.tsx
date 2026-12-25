"use client";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { useConsent } from "./consent";
import { usePrivateParamsRemoved } from "./privateParams";

/**
 * Google Tag Manager and the Google Ads tag (gtag). Nothing loads, and no cookies are set, until the
 * visitor clicks Accept on the cookie banner. They also wait until booking and payment references are
 * out of the URL, because Google records the page address.
 */
export function Analytics() {
  const urlIsClean = usePrivateParamsRemoved();
  const consent = useConsent();
  if (consent !== "granted" || !urlIsClean) return null;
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

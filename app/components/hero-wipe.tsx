"use client";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { cn } from "../../utils/cn";

// The home page hero slideshow. A before/after pair shows the dirty "before", then a thin line sweeps
// across to reveal the "after". A single photo just holds. Nothing moves until the photos it needs
// have arrived, so a slow connection waits instead of sweeping over blank space.

/** `position` is the CSS object-position, for choosing what survives the wide crop. */
type Framing = { alt: string; position?: string };
/** `blur` is a tiny data: URL shown while the first photo is on its way. */
export type WipePair = Framing & { before: string; after: string; blur?: string };
export type HeroSlide = WipePair | (Framing & { src: string });

// How long each part lasts, in milliseconds.
const BEFORE_MS = 1800;
const SWEEP_MS = 2200;
const AFTER_MS = 3800;
const PHOTO_MS = 3500;

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function watchMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
/** False on the server and while hydrating, so both draw the same thing; the real value follows. */
const useStillness = () => useSyncExternalStore(watchMotion, () => window.matchMedia(MOTION_QUERY).matches, () => false);

export function HeroWipe({ slides, className, children }: { slides: HeroSlide[]; className?: string; children: ReactNode }) {
  // `furthest` is the last slide reached, so photos are only downloaded one slide ahead.
  const [{ index, previous, furthest }, setSlide] = useState<{ index: number; previous: number | null; furthest: number }>({ index: 0, previous: null, furthest: 0 });
  const [revealed, setRevealed] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useStillness();

  // Photos that have arrived. A failed one counts too, so it can't stall the slideshow.
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const arrived = (src: string) => setLoaded((set) => (set.has(src) ? set : new Set(set).add(src)));
  const ready = (i: number) => {
    const slide = slides[i]!;
    return "src" in slide ? loaded.has(slide.src) : loaded.has(slide.before) && loaded.has(slide.after);
  };
  const single = "src" in slides[index]!;
  const currentReady = ready(index);
  const nextReady = ready((index + 1) % slides.length);
  const firstReady = ready(0);

  useEffect(() => {
    if (paused || reducedMotion) return;
    // Wait for this slide before starting, and for the next one before moving on.
    const sweeping = !single && !revealed;
    if (!currentReady || (!sweeping && !nextReady)) return;
    const timer = setTimeout(
      () => {
        if (sweeping) return setRevealed(true);
        const next = (index + 1) % slides.length;
        setSlide({ index: next, previous: index, furthest: Math.max(furthest, next) });
        setRevealed(false);
      },
      single ? PHOTO_MS : revealed ? SWEEP_MS + AFTER_MS : BEFORE_MS
    );
    return () => clearTimeout(timer);
  }, [index, furthest, single, revealed, paused, reducedMotion, currentReady, nextReady, slides.length]);

  return (
    // isolate: the layers below stack among themselves, so the cookie banner and nav stay on top.
    <div className={cn("relative isolate flex w-full items-center overflow-hidden bg-page", className)}>
      {slides.map((slide, i) => {
        // The first slide gets the connection to itself; after that, one slide ahead.
        if (i > 0 && (!firstReady || reducedMotion || i > furthest + 1)) return null;
        const photo = (src: string, alt: string, blur?: string) => (
          <Image
            src={src}
            alt={alt}
            fill
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
            sizes="100vw"
            quality={65}
            className="object-cover"
            style={{ objectPosition: slide.position }}
            onLoad={() => arrived(src)}
            onError={() => arrived(src)}
            {...(blur ? { placeholder: "blur" as const, blurDataURL: blur } : {})}
          />
        );
        const layer = (content: ReactNode) => (
          <div key={i} aria-hidden={i !== index} className={cn("absolute inset-0 transition-opacity duration-700", i === index ? "opacity-100" : "opacity-0")}>
            {content}
          </div>
        );
        if ("src" in slide) return layer(photo(slide.src, slide.alt));

        // The pair fading out stays on "after"; hidden pairs rewind where nobody can see it.
        const showAfter = i === previous || (i === index && revealed);
        // With reduced motion, the first pair sits still, split down the middle.
        const hidden = reducedMotion ? 50 : showAfter ? 0 : 100;
        const sweep = { transitionDuration: reducedMotion ? "0ms" : `${SWEEP_MS}ms` };
        return layer(
          <>
            {photo(slide.before, `Before: ${slide.alt}`, slide.blur)}
            <div className="absolute inset-0 transition-[clip-path] ease-in-out" style={{ ...sweep, clipPath: `inset(0 ${hidden}% 0 0)` }}>
              {photo(slide.after, `After: ${slide.alt}`)}
            </div>
            {/* The line rides the edge of the reveal, and only shows while it's moving. */}
            <div className="absolute inset-0 transition-transform ease-in-out" style={{ ...sweep, transform: `translateX(${100 - hidden}%)` }}>
              <div
                className={cn("absolute inset-y-0 left-0 w-0.5 bg-white shadow-[0_0_24px_4px_rgba(255,255,255,0.55)]", !(reducedMotion && firstReady) && "opacity-0")}
                style={showAfter && i === index && !reducedMotion ? { animation: `wipe-line ${SWEEP_MS}ms linear` } : undefined}
              />
            </div>
          </>
        );
      })}

      {/* Lighter than the other heroes on phones, so the change can be seen. */}
      <div className="absolute inset-0 bg-black/60 lg:bg-transparent lg:bg-linear-to-r lg:from-black/85 lg:via-black/55 lg:to-black/10" />
      <div className="relative w-full">{children}</div>

      {!reducedMotion && (
        <div className="absolute bottom-4 right-4 flex items-center gap-2 text-sm font-semibold text-white">
          <span aria-hidden="true" className={cn("w-20 rounded-full bg-zinc-950/70 py-2 text-center", single && "invisible")}>
            {revealed ? "After" : "Before"}
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
            className="flex size-11 items-center justify-center rounded-full bg-zinc-950/70 hover:text-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {paused ? <Play aria-hidden="true" className="size-5" /> : <Pause aria-hidden="true" className="size-5" />}
          </button>
        </div>
      )}
    </div>
  );
}

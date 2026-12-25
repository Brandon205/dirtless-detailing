"use client";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { cn } from "../../utils/cn";

// TRIAL: a before/after slideshow for the home page hero. Each pair shows the dirty "before", a thin
// line sweeps across to reveal the "after", holds, then fades to the next pair. Nothing moves until
// the photos it needs have arrived, so a slow connection waits instead of sweeping over blank space.

/**
 * `position` is the CSS object-position, for choosing what survives the wide crop. `blur` is a tiny
 * data: URL shown while the first photo is on its way.
 */
export type WipePair = { before: string; after: string; alt: string; position?: string; blur?: string };

// How long each part lasts, in milliseconds.
const BEFORE_MS = 1800;
const SWEEP_MS = 2200;
const AFTER_MS = 3800;

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
function watchMotion(onChange: () => void) {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
/** False on the server and while hydrating, so both draw the same thing; the real value follows. */
const useStillness = () => useSyncExternalStore(watchMotion, () => window.matchMedia(MOTION_QUERY).matches, () => false);

export function HeroWipe({ pairs, className, children }: { pairs: WipePair[]; className?: string; children: ReactNode }) {
  const [{ index, previous }, setSlide] = useState<{ index: number; previous: number | null }>({ index: 0, previous: null });
  const [revealed, setRevealed] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useStillness();

  // Photos that have arrived. A failed one counts too, so it can't stall the slideshow.
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(new Set());
  const arrived = (src: string) => setLoaded((set) => (set.has(src) ? set : new Set(set).add(src)));
  const ready = (i: number) => loaded.has(pairs[i]!.before) && loaded.has(pairs[i]!.after);
  const currentReady = ready(index);
  const nextReady = ready((index + 1) % pairs.length);
  const firstReady = ready(0);

  useEffect(() => {
    if (paused || reducedMotion) return;
    // Wait for this pair before sweeping, and for the next pair before moving on.
    if (revealed ? !nextReady : !currentReady) return;
    const timer = setTimeout(
      () => {
        if (!revealed) return setRevealed(true);
        setSlide({ index: (index + 1) % pairs.length, previous: index });
        setRevealed(false);
      },
      revealed ? SWEEP_MS + AFTER_MS : BEFORE_MS
    );
    return () => clearTimeout(timer);
  }, [index, revealed, paused, reducedMotion, currentReady, nextReady, pairs.length]);

  return (
    // isolate: the layers below stack among themselves, so the cookie banner and nav stay on top.
    <div className={cn("relative isolate flex w-full items-center overflow-hidden bg-page", className)}>
      {pairs.map((pair, i) => {
        // The first pair gets the connection to itself; the others start once it's in.
        if (i > 0 && (!firstReady || reducedMotion)) return null;
        // The pair fading out stays on "after"; hidden pairs rewind where nobody can see it.
        const showAfter = i === previous || (i === index && revealed);
        // With reduced motion, the first pair sits still, split down the middle.
        const hidden = reducedMotion ? 50 : showAfter ? 0 : 100;
        const sweep = { transitionDuration: reducedMotion ? "0ms" : `${SWEEP_MS}ms` };
        const photo = (src: string, alt: string) => (
          <Image
            src={src}
            alt={alt}
            fill
            loading="eager"
            fetchPriority={i === 0 ? "high" : "low"}
            sizes="100vw"
            quality={65}
            className="object-cover"
            style={{ objectPosition: pair.position }}
            onLoad={() => arrived(src)}
            onError={() => arrived(src)}
            {...(src === pair.before && pair.blur ? { placeholder: "blur" as const, blurDataURL: pair.blur } : {})}
          />
        );
        return (
          <div key={pair.after} aria-hidden={i !== index} className={cn("absolute inset-0 transition-opacity duration-700", i === index ? "opacity-100" : "opacity-0")}>
            {photo(pair.before, `Before: ${pair.alt}`)}
            <div className="absolute inset-0 transition-[clip-path] ease-in-out" style={{ ...sweep, clipPath: `inset(0 ${hidden}% 0 0)` }}>
              {photo(pair.after, `After: ${pair.alt}`)}
            </div>
            {/* The line rides the edge of the reveal, and only shows while it's moving. */}
            <div className="absolute inset-0 transition-transform ease-in-out" style={{ ...sweep, transform: `translateX(${100 - hidden}%)` }}>
              <div
                className={cn("absolute inset-y-0 left-0 w-0.5 bg-white shadow-[0_0_24px_4px_rgba(255,255,255,0.55)]", !(reducedMotion && firstReady) && "opacity-0")}
                style={showAfter && i === index && !reducedMotion ? { animation: `wipe-line ${SWEEP_MS}ms linear` } : undefined}
              />
            </div>
          </div>
        );
      })}

      {/* Lighter than the other heroes on phones, so the change can be seen. */}
      <div className="absolute inset-0 bg-black/60 lg:bg-transparent lg:bg-linear-to-r lg:from-black/85 lg:via-black/55 lg:to-black/10" />
      <div className="relative w-full">{children}</div>

      {!reducedMotion && (
        <div className="absolute bottom-4 right-4 flex items-center gap-2 text-sm font-semibold text-white">
          <span aria-hidden="true" className="w-20 rounded-full bg-zinc-950/70 py-2 text-center">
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

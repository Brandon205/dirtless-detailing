"use client";
import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, MoveRight } from "lucide-react";
import { cn } from "../../../utils/cn";

type Props = {
  /** What the cards are, for the hint and the controls: "interior services", "reviews". */
  label: string;
  /** The grid from md up, such as "md:grid-cols-2 lg:grid-cols-3". */
  gridClassName: string;
  /** Grid rows each card spans. ServiceCard spans 6 so its parts line up across cards (subgrid). */
  rows?: number;
  children: ReactNode;
};

/**
 * Cards in a sideways swipe row on phones, with the next card peeking in, a "swipe" hint, dots and
 * arrows. From md up it's a plain grid (gridClassName) and the controls hide.
 */
export function CardRail({ label, gridClassName, rows = 1, children }: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const onScroll = () => {
      const cards = [...el.children] as HTMLElement[];
      if (cards.length < 2) return;
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      // The last card can't scroll all the way to the start, so treat "scrolled to the end" as the last card.
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setIndex(atEnd ? cards.length - 1 : Math.round(el.scrollLeft / step));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    const el = rail.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const first = el.children[0] as HTMLElement;
    el.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: "smooth" });
  };

  return (
    <div>
      <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted md:hidden" aria-hidden="true">
        Swipe to see all {count} {label}
        <MoveRight size={16} className="text-accent motion-safe:animate-pulse" />
      </p>

      <div
        ref={rail}
        style={{ "--rail-rows": `repeat(${rows}, auto)` } as CSSProperties}
        className={cn(
          // Phones: one row of cards, 82% wide so the next one peeks in, bleeding to the screen edge.
          "-mx-6 grid snap-x snap-mandatory scroll-px-6 auto-cols-[82%] grid-flow-col grid-rows-(--rail-rows) gap-4 overflow-x-auto px-6 pb-1",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:snap-start",
          // md and up: a normal grid.
          "md:mx-0 md:snap-none md:auto-cols-auto md:grid-flow-row md:grid-rows-none md:gap-6 md:overflow-visible md:px-0 md:pb-0",
          gridClassName
        )}
      >
        {children}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
        <div className="flex items-center">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${i + 1} of ${count} ${label}`}
              aria-current={i === index ? "true" : undefined}
              className="flex size-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className={cn("block h-2 rounded-full transition-all", i === index ? "w-5 bg-accent" : "w-2 bg-zinc-600")} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(Math.max(0, index - 1))}
            disabled={index === 0}
            aria-label={`Previous ${label}`}
            className="flex size-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-zinc-800 disabled:opacity-35"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => goTo(Math.min(count - 1, index + 1))}
            disabled={index === count - 1}
            aria-label={`Next ${label}`}
            className="flex size-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-zinc-800 disabled:opacity-35"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

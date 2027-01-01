import type { ReactNode } from "react";
import Image from "next/image";
import { Button } from "./Button";
import { containerClass } from "./Section";

/**
 * Darkens a hero photo so white text reads on any image. Phones get an even, heavier tint because the
 * text spans the whole width; wider screens fade from dark behind the text to lighter on the right.
 */
export const heroScrimClass = "bg-black/70 lg:bg-transparent lg:bg-linear-to-r lg:from-black/85 lg:via-black/60 lg:to-black/30";

type Props = {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  /** Full-bleed background photo, darkened so the text reads. */
  image: string;
  alt?: string;
  /** An optional photo card on the right, shown from xl up. */
  sideImage?: string;
  sideAlt?: string;
  /** Replaces the default Book Online + Send an Inquiry buttons. Pass null for none. */
  actions?: ReactNode;
};

/** The photo hero at the top of service, gallery and about pages, with the page's H1 and the standard buttons. */
export function PageHero({ eyebrow, title, lead, image, alt = "", sideImage, sideAlt, actions }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-page">
      {/* quality 50: the photo sits under a dark tint, so heavier compression doesn't show. */}
      <Image src={image} alt={alt} fill priority fetchPriority="high" sizes="100vw" quality={50} className="-z-20 object-cover" />
      <div className={`absolute inset-0 -z-10 ${heroScrimClass}`} />
      <div
        className={`${containerClass} grid items-center gap-10 pb-16 pt-32 lg:grid-cols-[1fr_auto] lg:pb-20 lg:pt-36 ${sideImage ? "lg:min-h-[600px]" : ""}`}
      >
        <div className="max-w-2xl">
          <p className="text-eyebrow font-bold uppercase text-accent">{eyebrow}</p>
          <h1 className="mt-4 text-balance text-hero-sm font-extrabold text-white md:text-hero">{title}</h1>
          <p className="mt-6 text-lead text-zinc-200">{lead}</p>
          {actions !== null && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {actions ?? (
                <>
                  <Button href="/booking" size="lg">
                    Book Online
                  </Button>
                  <Button href="/inquiry" variant="secondary" size="lg" className="bg-zinc-950/40">
                    Send an Inquiry
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
        {sideImage && (
          <div className="relative hidden aspect-[4/3] w-[420px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl xl:block">
            <Image src={sideImage} alt={sideAlt ?? `${title} example`} fill sizes="420px" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

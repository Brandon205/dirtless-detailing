import type { ReactNode } from "react";
import Image from "next/image";
import BaseSchema from "../jsonSchemas/BaseSchema";
import ImageGallery from "./ImageGallery";
import BeforeAfterSlider from "./ImageSlider";
import { PricingEstimator } from "./PricingEstimator";
import { Button } from "./ui/Button";
import { CtaBand } from "./ui/CtaBand";
import { Faq, type FaqEntry } from "./ui/Faq";
import { PageHero } from "./ui/PageHero";
import { Section } from "./ui/Section";
import { SectionHeader } from "./ui/SectionHeader";
import { serviceBySlug, type ServiceCategory } from "../../utils/services";

// One template for every /services/* page, in this order:
// Hero → Pricing (or option cards) → About → Process → FAQ → Results → CTA band.
// Every section after the hero is optional, so pages without a process or FAQ just skip it.

const categoryLabel: Record<ServiceCategory, string> = {
  interior: "Interior detailing",
  exterior: "Exterior detailing",
  recreational: "Recreational detailing"
};

export type Step = { title: string; text: ReactNode };

export type ServicePageProps = {
  slug: string;
  schema: { serviceImage: string; makesOffer: any };
  hero: { title: string; lead: string; image: string; sideImage?: string };
  /** Shown instead of the estimator, for services without size-based pricing. */
  options?: { title: string; lead?: string; content: ReactNode };
  about?: {
    title: string;
    lead: string;
    media: { before: string; after: string } | { image: string; alt: string };
    points: { icon: ReactNode; text: ReactNode }[];
    idealFor?: ReactNode;
    checklist?: string[];
    /** A cross-sell under the section, such as pointing exterior customers to the interior detail. */
    note?: { text: string; href: string; label: string };
  };
  process?: { title: string; steps: Step[]; upgrade?: Step & { href: string; label: string } };
  faq?: { title: string; lead?: string; items: FaqEntry[] };
  results?: { title: string; lead: string; images: { src: string; alt: string }[]; galleryHref: string; galleryLabel: string };
  cta: { title: string; lead: ReactNode; actions?: ReactNode; next?: { label: string; href: string } };
};

export function ServicePage({ slug, schema, hero, options, about, process, faq, results, cta }: ServicePageProps) {
  const service = serviceBySlug(slug);
  if (!service) return null;
  let tone = 0;
  const next = () => (tone++ % 2 === 0 ? "surface" : "base");

  return (
    <div className="bg-page text-ink">
      <BaseSchema serviceImage={schema.serviceImage} url={`https://www.dirtlessdetailing.com${service.href}`} makesOffer={schema.makesOffer} />
      <PageHero eyebrow={categoryLabel[service.category]} {...hero} />

      {options ? (
        <Section tone={next()}>
          <SectionHeader eyebrow="Options and pricing" title={options.title} lead={options.lead} />
          {options.content}
        </Section>
      ) : service.priceKey ? (
        <Section tone={next()}>
          <SectionHeader eyebrow="Pricing" title={`${service.name} pricing`} lead="Pick your vehicle size and any add-ons for an estimate." />
          <PricingEstimator slug={slug} />
        </Section>
      ) : null}

      {about && (
        <Section tone={next()}>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-2xl border border-panel-line">
              {"before" in about.media ? (
                <BeforeAfterSlider beforeImage={about.media.before} afterImage={about.media.after} aspectRatio="16/9" />
              ) : (
                <div className="relative aspect-[4/3]">
                  <Image src={about.media.image} alt={about.media.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              )}
            </div>
            <div>
              <SectionHeader eyebrow="About this service" title={about.title} lead={about.lead} className="mb-8" />
              <div className="space-y-6">
                {about.points.map((p, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="mt-1 shrink-0 text-accent [&>svg]:size-8">{p.icon}</span>
                    <p className="leading-relaxed text-zinc-300">{p.text}</p>
                  </div>
                ))}
              </div>
              {about.idealFor && (
                <p className="mt-8 rounded-xl border border-line bg-page/60 p-4 text-zinc-300">
                  <span className="font-bold text-ink">Ideal for: </span>
                  {about.idealFor}
                </p>
              )}
              {about.checklist && (
                <ul className="mt-8 grid gap-x-6 gap-y-2 rounded-xl border border-line bg-page/60 p-4 sm:grid-cols-2">
                  {about.checklist.map((c) => (
                    <li key={c} className="flex gap-2 text-zinc-300">
                      <span aria-hidden="true" className="text-accent">
                        ✓
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          {about.note && (
            <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-panel-line bg-panel p-6 md:flex-row md:items-center md:justify-between md:px-8">
              <p className="max-w-3xl text-lead text-zinc-300">{about.note.text}</p>
              <Button variant="secondary" href={about.note.href} className="shrink-0">
                {about.note.label}
              </Button>
            </div>
          )}
        </Section>
      )}

      {process && (
        <Section tone={next()}>
          <SectionHeader eyebrow="Process" title={process.title} lead="Every step we take, in order." />
          <ol className="grid gap-4 md:grid-cols-2">
            {process.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-2xl border border-panel-line bg-panel p-6">
                <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-extrabold text-on-accent">
                  {i + 1}
                </span>
                <div className="min-w-0 break-words">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-zinc-300">{s.text}</p>
                </div>
              </li>
            ))}
            {process.upgrade && (
              <li className="flex flex-col gap-3 rounded-2xl border border-dashed border-accent/60 bg-accent/[0.04] p-6 md:col-span-2">
                <p className="text-eyebrow font-bold uppercase text-accent">Want even more?</p>
                <h3 className="text-lg font-bold">{process.upgrade.title}</h3>
                <p className="leading-relaxed text-zinc-300">{process.upgrade.text}</p>
                <Button variant="link" href={process.upgrade.href} className="self-start">
                  {process.upgrade.label}
                </Button>
              </li>
            )}
          </ol>
        </Section>
      )}

      {faq && (
        <Section tone={next()}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
            <div>
              <SectionHeader eyebrow="FAQ" title={faq.title} lead={faq.lead ?? "Answers to the questions we hear most about this service."} className="mb-6" />
              <Button variant="link" href="/inquiry">
                Send us an inquiry
              </Button>
            </div>
            <Faq items={faq.items} />
          </div>
        </Section>
      )}

      {results && (
        <Section tone={next()}>
          <SectionHeader eyebrow="Results" title={results.title} lead={results.lead} action={{ label: results.galleryLabel, href: results.galleryHref }} />
          <ImageGallery images={results.images} altLabel={`${service.name} results`} />
        </Section>
      )}

      <Section tone={next()}>
        <CtaBand
          title={cta.title}
          lead={
            <>
              {cta.lead}
              {cta.next && (
                <span className="mt-4 block">
                  <Button variant="link" href={cta.next.href}>
                    {cta.next.label}
                  </Button>
                </span>
              )}
            </>
          }
          actions={cta.actions}
        />
      </Section>
    </div>
  );
}

import { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CallLink, REAL_PHONE_DISPLAY } from "../components/CallTracking";
import { CookieSettingsButton } from "../components/CookieBanner";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information Dirt-Less Detailing collects, why, who it's shared with, and the choices you have.",
  alternates: { canonical: "https://www.dirtlessdetailing.com/privacy" },
  robots: {
    index: false,
    follow: false
  }
};

const textLink = "font-semibold text-accent-hover hover:underline";

function Block({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mb-10 scroll-mt-28">
      <h2 className="mb-4 text-2xl font-bold text-ink">{title}</h2>
      <div className="space-y-4 leading-relaxed text-zinc-300">{children}</div>
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}

export default function PrivacyPolicy() {
  return (
    <div className="bg-page pb-20 pt-32 text-ink md:pt-40">
      <div className="mx-auto w-full max-w-3xl px-6">
        <div className="mb-10">
          <h1 className="mb-4 text-balance text-title-sm font-extrabold md:text-title">Privacy Policy</h1>
          <p className="text-sm text-muted">
            <strong>Last updated:</strong> December 12, 2026
          </p>
        </div>

        <Block title="The short version">
          <p>
            Dirt-Less Detailing is a local auto detailing shop in Buckley, WA. We collect the information you give us so we can quote, book and do the work on
            your vehicle. We don&apos;t sell your information. Google&apos;s advertising cookies only load if you say yes on our cookie banner.
          </p>
        </Block>

        <Block title="What we collect">
          <p>
            <strong className="text-ink">Information you give us.</strong> When you book, send a question, buy a gift card or contact us, we collect what you
            enter, such as:
          </p>
          <List>
            <li>Your name, phone number and email address</li>
            <li>Your vehicle (type, make and model, size or length) and the services you&apos;re interested in</li>
            <li>The service address, if you book a mobile detail</li>
            <li>Your message, and the date and time you book</li>
            <li>For gift cards, the recipient&apos;s name and any note you add</li>
          </List>
          <p>
            <strong className="text-ink">Payments.</strong> Deposits and gift cards are paid through Stripe. Your card details go straight to Stripe and never
            reach us.
          </p>
          <p>
            <strong className="text-ink">Information collected automatically.</strong> Like any website, our hosting provider receives basic technical
            information when you visit, such as your IP address, browser type and the pages you request. It&apos;s used to run and secure the site. If you
            accept cookies, Google also collects information about your visit (see{" "}
            <a href="#cookies" className={textLink}>
              Cookies and advertising
            </a>
            ).
          </p>
        </Block>

        <Block title="How we use it">
          <List>
            <li>To give you quotes, schedule appointments and do the work</li>
            <li>To confirm, remind you about or change your appointment by phone, text or email</li>
            <li>To answer your questions</li>
            <li>To process deposits, refunds and gift cards</li>
            <li>To keep our forms free of spam</li>
            <li>To see which of our ads bring people to the site, if you accept cookies</li>
            <li>To meet our legal and tax obligations</li>
          </List>
          <p>We don&apos;t sign you up for a newsletter or send marketing emails.</p>
        </Block>

        <Block title="Who we share it with">
          <p>We share information only with the services that help us run the business:</p>
          <List>
            <li>
              <strong className="text-ink">Our booking and customer system</strong>, which stores your bookings, messages and service history
            </li>
            <li>
              <strong className="text-ink">Stripe</strong>, which processes deposits and gift card payments
            </li>
            <li>
              <strong className="text-ink">Cloudflare Turnstile</strong>, which checks that form submissions come from a person and not a bot
            </li>
            <li>
              <strong className="text-ink">Vercel</strong>, which hosts this website
            </li>
            <li>
              <strong className="text-ink">Google</strong>, for advertising measurement, only if you accept cookies
            </li>
          </List>
          <p>
            Some pages show embedded content from other companies: a Google map on our contact page and YouTube videos (in YouTube&apos;s privacy-enhanced
            mode). Those companies may receive information about your visit when the embed loads, under their own privacy policies.
          </p>
          <p>
            We may also disclose information if the law requires it, to protect our rights or safety, or to a new owner if the business is ever sold.
          </p>
        </Block>

        <Block id="cookies" title="Cookies and advertising">
          <p>
            We use Google Tag Manager and Google Ads to see which of our ads lead to visits, calls and bookings. These set cookies and send Google information
            about your visit, such as the pages you view and the ad you came from.
          </p>
          <p>
            <strong className="text-ink">None of this loads unless you click Accept on our cookie banner.</strong> If you decline, or ignore the banner, no
            advertising cookies are set. We store your choice in your browser so we don&apos;t ask on every page.
          </p>
          <p>
            You can change your mind at any time:{" "}
            <CookieSettingsButton className={textLink} /> opens the banner again. Clearing your browser&apos;s data for our site resets it too. Google explains
            how it uses this information at{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className={textLink}>
              policies.google.com
            </a>
            , and you can manage ad personalization at{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className={textLink}>
              adssettings.google.com
            </a>
            .
          </p>
          <p>Our site doesn&apos;t use any other analytics or tracking tools.</p>
        </Block>

        <Block title="How long we keep it">
          <p>
            We keep booking and customer records while you&apos;re a customer and for as long as we need them for warranty, tax and legal purposes. Messages
            from people who don&apos;t book are deleted when they&apos;re no longer needed. You can ask us to delete your information at any time.
          </p>
        </Block>

        <Block title="Your choices">
          <p>You can ask us to:</p>
          <List>
            <li>Tell you what information we have about you</li>
            <li>Correct anything that&apos;s wrong</li>
            <li>Delete your information, unless we have to keep it by law</li>
            <li>Stop texting or emailing you</li>
          </List>
          <p>Contact us using the details below and we&apos;ll take care of it.</p>
        </Block>

        <Block title="Security">
          <p>
            Our site uses HTTPS, and your information is stored with providers that protect it. No system is perfectly secure, but we limit who can see your
            information and only keep what we need.
          </p>
        </Block>

        <Block title="Children">
          <p>Our site and services are for adults. We don&apos;t knowingly collect information from children under 13.</p>
        </Block>

        <Block title="Changes to this policy">
          <p>If we change how we handle your information, we&apos;ll update this page and the date at the top.</p>
        </Block>

        <Block title="Contact us">
          <p>Questions about this policy or your information? Get in touch:</p>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="space-y-2">
              <p>
                <strong className="text-ink">Dirt-Less Detailing</strong>
              </p>
              <p>
                Email:{" "}
                <a href="mailto:brenden@dirtlessdetailing.com" className={`${textLink} break-all`}>
                  brenden@dirtlessdetailing.com
                </a>
              </p>
              <p>
                Phone: <CallLink className={textLink}>{REAL_PHONE_DISPLAY}</CallLink>
              </p>
              <p>Address: Buckley Business Park, 28120 WA-410, Unit C6, Buckley, WA 98321</p>
            </div>
          </div>
          <p>
            Or use our{" "}
            <Link href="/contact" className={textLink}>
              contact page
            </Link>
            .
          </p>
        </Block>
      </div>
    </div>
  );
}

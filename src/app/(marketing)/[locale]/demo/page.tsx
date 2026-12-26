import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CONTACT_EMAIL, chrome, withLocale } from "@/content/common";
import { demo } from "@/content/demo";
import { landing } from "@/content/landing";
import { DemoPaths } from "@/components/marketing/DemoPaths";
import { Footer, type FooterLink } from "@/components/marketing/Footer";
import { Masthead } from "@/components/marketing/Masthead";
import { SiteEffects } from "@/components/marketing/SiteEffects";
import { StoreBadges } from "@/components/marketing/StoreBadges";

const PATH = "/demo";

export const metadata: Metadata = {
  title: demo.meta.title,
  description: demo.meta.description,
  alternates: { canonical: PATH },
  openGraph: {
    title: demo.meta.title,
    description: demo.meta.description,
    type: "website",
    locale: "sr_RS",
  },
};

export default async function DemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // The reels are in Serbian, so there is no English demo page.
  if (locale !== "sr") redirect(withLocale("en", "/"));

  const c = chrome.sr;
  const last = landing.sr.last;

  const footerLinks: FooterLink[] = [
    { label: c.labels.home, href: "/" },
    { label: c.labels.privacy, href: "/privacy-policy" },
    { label: c.labels.terms, href: "/terms-of-service" },
    { label: c.labels.contact, href: `mailto:${CONTACT_EMAIL}` },
  ];

  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>

      <Masthead locale="sr" path={PATH} enPath="/" progress />

      <main id="main">
        <section className="demo-top">
          <div className="wrap">
            <p className="eyebrow">{demo.eyebrow}</p>
            <h1>{demo.h1}</h1>
            <p className="lede">{demo.lede}</p>

            <nav className="demo-choices" aria-label={demo.choicesAria}>
              {demo.choices.map((choice, i) => {
                const path = demo.paths[i];
                return (
                  <a className="demo-choice" href={`#${path.id}`} key={path.id}>
                    <span className="demo-choice__text">
                      <b>{choice.title}</b>
                      <span>{choice.count}</span>
                    </span>
                    <span className="demo-choice__covers" aria-hidden="true">
                      {path.reels.map((reel) => (
                        <img
                          key={reel.file}
                          src={`/demo/${reel.file}.webp`}
                          alt=""
                          width={720}
                          height={1280}
                          decoding="async"
                        />
                      ))}
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>
        </section>

        <DemoPaths paths={demo.paths} labels={demo.labels} />

        <section className="band band--deep last">
          <div className="wrap reveal">
            <p className="eyebrow">{last.eyebrow}</p>
            <h2>{last.h2}</h2>
            <p className="lede">{last.lede}</p>
            <StoreBadges
              labels={c.stores}
              webApp={{ href: "/feed", label: c.account.continueOnWeb }}
            />
          </div>
        </section>
      </main>

      <Footer links={footerLinks} note={c.footNote} />

      <SiteEffects />
    </>
  );
}

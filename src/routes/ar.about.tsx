import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { ArabicPageHeading } from "@/components/layout/arabic-shell";
import { ar } from "@/content/arabic";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

const t = ar.about;

export const Route = createFileRoute("/ar/about")({
  head: () => {
    const head = seo("/ar/about", t.title, t.description, {
      crumbs: [
        { name: ar.nav.home, path: "/ar" },
        { name: ar.nav.about, path: "/ar/about" },
      ],
    });
    return { ...head, meta: [...head.meta, { property: "og:locale", content: "ar_OM" }] };
  },
  component: ArabicAbout,
});

const cta =
  "mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy group-hover:text-blue";

function Card({
  index,
  title,
  text,
  children,
}: {
  index: number;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col border-t-2 border-navy bg-light-grey p-6">
      <span className="text-xs text-blue">0{index + 1}</span>
      <h3 className="mt-6 text-xl font-semibold text-navy">{title}</h3>
      <p className="mt-2 flex-1 text-sm text-charcoal/75">{text}</p>
      {children}
    </div>
  );
}

function ArabicAbout() {
  const [join, community, partners] = t.ways;
  return (
    <>
      <ArabicPageHeading kicker={t.kicker} heading={t.heading} intro={t.intro} />

      <section
        aria-labelledby="mission-heading"
        className="bg-navy py-16 text-primary-foreground sm:py-20"
      >
        <div className="site-container">
          <h2 id="mission-heading" className="text-sm font-semibold text-light-blue">
            {t.missionHeading}
          </h2>
          <p className="mt-4 max-w-4xl text-2xl font-semibold leading-relaxed sm:text-3xl">
            {t.mission}
          </p>
        </div>
      </section>

      <section id="join" aria-labelledby="join-heading" className="scroll-mt-28 py-20 sm:py-24">
        <div className="site-container">
          <h2 id="join-heading" className="text-3xl font-semibold text-navy sm:text-4xl">
            {t.joinHeading}
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <Card index={0} title={join.title} text={join.text}>
              <Link to="/get-involved" hrefLang="en" className={`group ${cta}`}>
                {join.cta} {ar.inEnglish}
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </Card>
            <Card index={1} title={community.title} text={community.text}>
              <a
                href={site.linkedinCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group ${cta}`}
              >
                {community.cta}
                <ArrowLeft aria-hidden="true" className="size-4" />
              </a>
            </Card>
            <Card index={2} title={partners.title} text={partners.text}>
              <a href={`mailto:${site.email}`} className={`group ${cta}`}>
                {partners.cta}
                <span lang="en" dir="ltr" className="font-normal">
                  {site.email}
                </span>
              </a>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { ArabicPageHeading } from "@/components/layout/arabic-shell";
import { ar } from "@/content/arabic";
import { seo } from "@/lib/seo";

const t = ar.vision;

export const Route = createFileRoute("/ar/vision-2040")({
  head: () => {
    const head = seo("/ar/vision-2040", t.title, t.description, {
      crumbs: [
        { name: ar.nav.home, path: "/ar" },
        { name: ar.nav.vision, path: "/ar/vision-2040" },
      ],
    });
    return { ...head, meta: [...head.meta, { property: "og:locale", content: "ar_OM" }] };
  },
  component: ArabicVision,
});

function ArabicVision() {
  return (
    <>
      <ArabicPageHeading kicker={t.kicker} heading={t.heading} intro={t.intro} />

      <section aria-labelledby="axes-heading" className="py-20 sm:py-24">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="axes-heading" className="text-3xl font-semibold text-navy sm:text-4xl">
              {t.axesHeading}
            </h2>
            <p className="mt-4 text-lg text-charcoal/75">{t.axesIntro}</p>
          </div>
          <div>
            <ol className="grid gap-3 sm:grid-cols-2">
              {t.axes.map((axis, index) => (
                <li
                  key={axis}
                  className="flex items-center gap-4 border border-border bg-background p-5"
                >
                  <span className="text-sm text-blue">0{index + 1}</span>
                  <span className="text-lg font-semibold text-navy">{axis}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-charcoal/80">{t.axesNote}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className="bg-light-grey py-20 sm:py-24">
        <div className="site-container">
          <h2 id="pillars-heading" className="text-3xl font-semibold text-navy sm:text-4xl">
            {t.pillarsHeading}
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map(({ title, text }, index) => (
              <div key={title} className="rounded-sm border-t-2 border-navy bg-light-blue p-6">
                <span className="text-xs text-blue">0{index + 1}</span>
                <h3 className="mt-8 text-lg font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm text-charcoal/75">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm text-charcoal/70">{t.independence}</p>
            <a
              href={t.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-navy hover:text-blue"
            >
              {t.officialLink}
              <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

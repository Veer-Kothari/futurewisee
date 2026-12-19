import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ArabicPageHeading } from "@/components/layout/arabic-shell";
import { Button } from "@/components/ui/button";
import { ar } from "@/content/arabic";
import { seo } from "@/lib/seo";

const t = ar.home;

export const Route = createFileRoute("/ar/")({
  head: () => {
    const head = seo("/ar", t.title, t.description);
    return { ...head, meta: [...head.meta, { property: "og:locale", content: "ar_OM" }] };
  },
  component: ArabicHome,
});

function ArabicHome() {
  return (
    <>
      <ArabicPageHeading kicker={t.kicker} heading={t.heading} intro={t.intro}>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild variant="survey" size="lg" className="h-11">
            <Link to="/ar/vision-2040">{t.primaryCta}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 border-navy text-navy hover:bg-navy hover:text-primary-foreground"
          >
            <Link to="/ar/industries">{t.secondaryCta}</Link>
          </Button>
        </div>
      </ArabicPageHeading>

      <section aria-labelledby="offer-heading" className="py-20 sm:py-24">
        <div className="site-container">
          <h2 id="offer-heading" className="text-3xl font-semibold text-navy sm:text-4xl">
            {t.offerHeading}
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {t.offers.map((offer, index) => (
              <li key={offer.title}>
                <Link
                  to={offer.to}
                  {...(offer.english ? { hrefLang: "en" } : {})}
                  className="group flex h-full flex-col border-t-2 border-navy bg-light-grey p-6 transition-colors hover:bg-light-blue"
                >
                  <span className="text-xs text-blue">0{index + 1}</span>
                  <h3 className="mt-6 text-xl font-semibold text-navy">{offer.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-charcoal/75">{offer.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-blue">
                    {offer.english ? ar.inEnglish : t.secondaryCta}
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="vision-heading"
        className="bg-navy py-20 text-primary-foreground sm:py-24"
      >
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-light-blue">{ar.nav.vision}</p>
            <h2 id="vision-heading" className="mt-3 text-3xl font-semibold sm:text-4xl">
              {t.visionHeading}
            </h2>
          </div>
          <div>
            <p className="text-lg text-primary-foreground/85">{t.visionText}</p>
            <Link
              to="/ar/vision-2040"
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-light-blue hover:text-primary-foreground"
            >
              {t.visionCta}
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-light-grey py-16 sm:py-20">
        <div className="site-container text-center">
          <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{t.joinHeading}</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-charcoal/75">{t.joinText}</p>
          <Button asChild variant="survey" size="lg" className="mt-8 h-11">
            <Link to="/ar/about" hash="join">
              {ar.nav.getInvolved}
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

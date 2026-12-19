import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ArabicPageHeading } from "@/components/layout/arabic-shell";
import { ar } from "@/content/arabic";
import { menuIndustries } from "@/data/industries";
import { seo } from "@/lib/seo";

const t = ar.industries;

export const Route = createFileRoute("/ar/industries")({
  head: () => {
    const head = seo("/ar/industries", t.title, t.description, {
      crumbs: [
        { name: ar.nav.home, path: "/ar" },
        { name: ar.nav.industries, path: "/ar/industries" },
      ],
    });
    return { ...head, meta: [...head.meta, { property: "og:locale", content: "ar_OM" }] };
  },
  component: ArabicIndustries,
});

function ArabicIndustries() {
  return (
    <>
      <ArabicPageHeading kicker={t.kicker} heading={t.heading} intro={t.intro} />
      <section className="py-20 sm:py-24">
        <div className="site-container">
          {/* The same availability-aware list as the English menus (AGENTS.md). */}
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {menuIndustries.map((industry, index) => {
              const item = t.items[industry.slug];
              return (
                <li key={industry.slug}>
                  <Link
                    to="/industry-resources/$industry"
                    params={{ industry: industry.slug }}
                    hrefLang="en"
                    className="group flex h-full flex-col border-t-2 border-navy bg-light-grey p-6 transition-colors hover:bg-light-blue"
                  >
                    <span className="text-xs text-blue">0{index + 1}</span>
                    <h2 className="mt-6 text-xl font-semibold text-navy">{item.name}</h2>
                    <p className="mt-2 flex-1 text-sm text-charcoal/75">{item.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy group-hover:text-blue">
                      {t.readGuide} {ar.inEnglish}
                      <ArrowLeft aria-hidden="true" className="size-4" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Analytics } from "@/components/analytics/analytics";
import { Button } from "@/components/ui/button";
import { NavigationProgress } from "@/components/layout/navigation-progress";
import { ar, arPages, englishFor } from "@/content/arabic";
import { site } from "@/data/site";

/** A Link that understands "/about#vision-2040" (path plus hash). */
function PathLink({
  href,
  className,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  children: ReactNode;
  lang?: string;
  hrefLang?: string;
  "aria-label"?: string;
}) {
  const [to = "/", hash] = href.split("#");
  return (
    <Link to={to} {...(hash ? { hash } : {})} className={className} {...rest}>
      {children}
    </Link>
  );
}

function Wordmark({ inverse = false }: { inverse?: boolean }) {
  // The brand name stays in Latin letters, as on the English site.
  return (
    <span
      lang="en"
      dir="ltr"
      className={`wordmark text-[1.55rem] font-bold ${inverse ? "wordmark-inverse" : ""}`}
    >
      FutureWise
    </span>
  );
}

function LanguageSwitch({ pathname }: { pathname: string }) {
  return (
    <PathLink
      href={englishFor(pathname)}
      lang="en"
      hrefLang="en"
      aria-label={ar.nav.switchAria}
      className="inline-flex min-h-11 items-center border border-navy px-4 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-primary-foreground"
    >
      {ar.nav.switchLabel}
    </PathLink>
  );
}

function ArabicHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <>
      <NavigationProgress />
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="site-container flex min-h-20 items-center justify-between gap-4">
          <Link to="/ar" aria-label={`${ar.siteName} — ${ar.nav.home}`}>
            <Wordmark />
          </Link>
          <nav aria-label={ar.nav.label} className="hidden flex-1 justify-center gap-1 lg:flex">
            {arPages.map((page) => (
              <Link
                key={page.to}
                to={page.to}
                className="nav-link ar-nav-link"
                activeProps={{ className: "nav-link ar-nav-link nav-link-active" }}
                activeOptions={{ exact: true }}
              >
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitch pathname={pathname} />
            <Button asChild variant="survey" size="pill" className="hidden sm:inline-flex">
              <Link to="/ar/about" hash="join">
                {ar.nav.getInvolved}
              </Link>
            </Button>
          </div>
        </div>
        {/* Phones and tablets: the four pages in one row that scrolls sideways. */}
        <nav aria-label={ar.nav.label} className="border-t border-border lg:hidden">
          <div className="site-container ar-scroll-row flex justify-between gap-1 overflow-x-auto">
            {arPages.map((page) => (
              <Link
                key={page.to}
                to={page.to}
                className="nav-link ar-nav-link ar-nav-compact shrink-0"
                activeProps={{
                  className: "nav-link ar-nav-link ar-nav-compact nav-link-active shrink-0",
                }}
                activeOptions={{ exact: true }}
              >
                {page.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}

const footerLink =
  "inline-flex min-h-6 items-center text-sm text-primary-foreground/80 transition-colors hover:text-light-blue";

function ArabicFooter() {
  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="site-container grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1.3fr] lg:gap-20">
        <div className="max-w-sm">
          <Link to="/ar" aria-label={ar.siteName} className="inline-flex min-h-11 items-center">
            <Wordmark inverse />
          </Link>
          <p className="mt-5 text-sm leading-7 text-primary-foreground/80">{ar.home.intro}</p>
        </div>

        <div>
          <h2 className="text-base font-semibold">{ar.footer.links}</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <Link to="/privacy-policy" hrefLang="en" className={footerLink}>
                {ar.footer.privacy} {ar.inEnglish}
              </Link>
            </li>
            <li>
              <Link to="/terms-of-use" hrefLang="en" className={footerLink}>
                {ar.footer.terms} {ar.inEnglish}
              </Link>
            </li>
            <li>
              <a
                href={site.linkedinCommunityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                {ar.about.ways[1].title}
              </a>
            </li>
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                aria-label="@futurewise.oman على إنستغرام (يفتح في علامة تبويب جديدة)"
                className={footerLink}
              >
                @futurewise.oman
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-semibold">{ar.footer.pages}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {arPages.map((page) => (
              <li key={page.to}>
                <Link to={page.to} className={footerLink}>
                  {page.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/" lang="en" hrefLang="en" className={footerLink}>
                {ar.footer.englishSite}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="site-container flex flex-col items-center gap-4 py-8 text-center">
          <p className="text-xs text-primary-foreground/70">
            © {new Date().getFullYear()} <span lang="en">{site.name}</span>. {ar.footer.rights}
          </p>
          <p className="max-w-4xl text-start text-sm leading-relaxed text-primary-foreground/70 sm:text-center">
            {ar.footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}

/** The shell for /ar pages: Arabic header and footer, right to left. */
export function ArabicShell({ children }: { children: ReactNode }) {
  return (
    <div lang="ar" dir="rtl" className="arabic flex min-h-screen flex-col bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[60] focus:bg-navy focus:px-4 focus:py-3 focus:text-primary-foreground"
      >
        {ar.skip}
      </a>
      <ArabicHeader />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <ArabicFooter />
      <Analytics />
    </div>
  );
}

/** The heading block at the top of each Arabic page. */
export function ArabicPageHeading({
  kicker,
  heading,
  intro,
  children,
}: {
  kicker: string;
  heading: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-light-blue/40">
      <div className="site-container py-16 sm:py-20">
        <p className="text-sm font-semibold text-blue">{kicker}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold text-navy sm:text-5xl">{heading}</h1>
        <p className="mt-6 max-w-3xl text-lg text-charcoal/80 sm:text-xl">{intro}</p>
        <p className="mt-4 max-w-3xl text-sm text-charcoal/65">{ar.englishNote}</p>
        {children}
      </div>
    </section>
  );
}

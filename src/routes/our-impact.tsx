import { createFileRoute } from "@tanstack/react-router";

import visionLogo from "@/assets/impact/oman-vision-2040.webp";
import sdgBanner from "@/assets/impact/sdg-banner.webp";
import {
  futureGoals,
  futureIntro,
  impactIntro,
  primaryGoals,
  sdgIntro,
  visionText,
  type ImpactGoal,
} from "@/content/impact";
import { pageTitle, seo } from "@/lib/seo";

/** The UN asks sites that show the SDG logo or icons to give its usage guidelines on the same page. */
const SDG_GUIDELINES_URL =
  "https://www.un.org/sustainabledevelopment/wp-content/uploads/2019/01/SDG_Guidelines_AUG_2019_Final.pdf";

export const Route = createFileRoute("/our-impact")({
  head: () =>
    seo(
      "/our-impact",
      pageTitle("Our Impact"),
      "How FutureWise's mission aligns with the United Nations Sustainable Development Goals and complements Oman Vision 2040.",
      { crumbs: [{ name: "Our Impact", path: "/our-impact" }] },
    ),
  component: OurImpactPage,
});

function OurImpactPage() {
  return (
    <>
      <section className="page-intro">
        <div className="site-container py-16 sm:py-24">
          <h1 className="text-4xl font-bold text-navy sm:text-5xl lg:text-6xl">Our Impact</h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-8 text-charcoal/80">
            {impactIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <SdgIntroSection />
      <PrimaryAreasSection />
      <FutureCommitmentsSection />
      <VisionSection />
    </>
  );
}

function SdgIntroSection() {
  return (
    <section aria-labelledby="sdg-heading" className="bg-background pt-16 sm:pt-20">
      <div className="site-container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 id="sdg-heading" className="text-3xl font-semibold text-navy sm:text-4xl">
            United Nations Sustainable Development Goals
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-charcoal/80">
            {sdgIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-charcoal/80">
            The SDG logo and icons are used under the{" "}
            <a
              href={SDG_GUIDELINES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy underline underline-offset-2 hover:text-blue"
            >
              United Nations guidelines
            </a>
            .
          </p>
        </div>
        <div>
          <img
            src={sdgBanner}
            alt="Sustainable Development Goals logo"
            width={1200}
            height={219}
            className="h-auto w-full"
          />
          {/* The UN guidelines ask for this line when the SDG logo is used with your own. */}
          <p className="mt-4 text-center font-medium leading-7 text-navy">
            FutureWise supports the Sustainable Development Goals
          </p>
        </div>
      </div>
    </section>
  );
}

function PrimaryAreasSection() {
  return (
    <section aria-labelledby="primary-heading" className="bg-background py-16 sm:py-20">
      <div className="site-container">
        <h2 id="primary-heading" className="text-3xl font-semibold text-navy sm:text-4xl">
          Our Primary Areas of Contribution
        </h2>
        <ul className="mt-10 grid gap-6 lg:grid-cols-2">
          {primaryGoals.map((goal) => (
            <li
              key={goal.number}
              className="border border-border border-t-2 border-t-navy bg-background p-6 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <GoalIcon goal={goal} className="size-28 sm:size-32" />
                <div>
                  <GoalHeading goal={goal} />
                  <p className="mt-2 font-medium leading-7 text-charcoal">{goal.summary}</p>
                </div>
              </div>
              <GoalBody goal={goal} className="mt-6" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FutureCommitmentsSection() {
  return (
    <section
      aria-labelledby="future-heading"
      className="border-y border-border bg-light-grey py-16 sm:py-20"
    >
      <div className="site-container">
        <h2 id="future-heading" className="text-3xl font-semibold text-navy sm:text-4xl">
          Our Future Commitments
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-charcoal/80">{futureIntro}</p>
        <ul className="mt-10 divide-y divide-navy/20 border-y border-navy/20">
          {futureGoals.map((goal) => (
            <li
              key={goal.number}
              className="grid gap-5 py-8 sm:grid-cols-[5rem_1fr] sm:gap-8 lg:grid-cols-[5rem_1fr_1.3fr] lg:gap-10"
            >
              <GoalIcon goal={goal} className="size-20" />
              <div>
                <GoalHeading goal={goal} />
                <p className="mt-2 font-medium leading-7 text-charcoal">{goal.summary}</p>
              </div>
              <GoalBody goal={goal} className="sm:col-start-2 lg:col-start-3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function VisionSection() {
  return (
    <section aria-labelledby="vision-heading" className="bg-background py-16 sm:py-20">
      <div className="site-container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <h2 id="vision-heading" className="text-3xl font-semibold text-navy sm:text-4xl">
            Our Connection to Oman Vision 2040
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-charcoal/80">
            {visionText.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="border border-border bg-white">
          <img
            src={visionLogo}
            alt="Oman Vision 2040 logo, with the slogan Moving Forward with Confidence"
            width={1200}
            height={600}
            loading="lazy"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}

function GoalIcon({ goal, className }: { goal: ImpactGoal; className: string }) {
  return (
    <img
      src={goal.icon}
      alt={`Icon for Sustainable Development Goal ${goal.number}, ${goal.name}`}
      width={400}
      height={400}
      loading="lazy"
      className={`shrink-0 ${className}`}
    />
  );
}

function GoalHeading({ goal }: { goal: ImpactGoal }) {
  return (
    <h3 className="text-xl font-semibold text-navy">
      SDG {goal.number}: {goal.name}
    </h3>
  );
}

function GoalBody({ goal, className }: { goal: ImpactGoal; className: string }) {
  return (
    <div className={`space-y-4 leading-7 text-charcoal/80 ${className}`}>
      {goal.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

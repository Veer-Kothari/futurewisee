import type { ReactNode } from "react";

/** The squared panel every sign-in page sits in. */
export function AuthCard({
  eyebrow,
  title,
  intro,
  children,
}: {
  /** Small label above the title, e.g. "FutureWise Membership". */
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 justify-center bg-light-blue px-4 py-12 sm:py-16">
      <div className="w-full max-w-[30rem] border border-border border-t-2 border-t-navy bg-background p-6 sm:p-10">
        {eyebrow ? <MembershipEyebrow text={eyebrow} /> : null}
        <h1 className="text-2xl font-semibold leading-snug text-navy sm:text-3xl">{title}</h1>
        {intro ? <div className="mt-3 text-charcoal/80">{intro}</div> : null}
        <div className="mt-8">{children}</div>
      </div>
    </div>
  );
}

export function MembershipEyebrow({ text = "FutureWise Membership" }: { text?: string }) {
  return <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-blue">{text}</p>;
}

/**
 * What membership gives, in plain terms. Only what the site really does:
 * no waitlists, limits or member-only pages that don't exist.
 */
export function MembershipPerks() {
  return (
    <div className="border-l-2 border-navy bg-light-blue px-4 py-4 sm:px-5">
      <p className="text-sm font-semibold text-navy">Membership is free. As a member you get:</p>
      <ul className="mt-2 space-y-1.5 text-sm leading-6 text-charcoal/85">
        <li className="flex gap-2">
          <span aria-hidden="true">–</span>
          <span>New Industry Insights guides and practical content as they're published</span>
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true">–</span>
          <span>Ways to get involved with FutureWise</span>
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true">–</span>
          <span>Your own member page to manage your email choices and your data</span>
        </li>
      </ul>
    </div>
  );
}

export function AccountsUnavailable() {
  return (
    <p className="border-l-2 border-blue bg-light-blue p-4 text-sm leading-6 text-navy">
      Accounts aren't available right now. Please try again later.
    </p>
  );
}

/** Only same-site paths are accepted as a place to return to after signing in. */
export function safeRedirect(value: unknown): string | undefined {
  return typeof value === "string" && /^\/(?![/\\])[A-Za-z0-9/_\-?=&#.]*$/.test(value)
    ? value
    : undefined;
}

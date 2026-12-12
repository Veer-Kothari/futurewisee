import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { AccountsUnavailable, AuthCard, MembershipPerks } from "@/components/auth/auth-card";
import { SignUpForm } from "@/components/auth/auth-forms";
import { useAuth } from "@/lib/auth";
import { privateHead } from "@/lib/seo";

export const Route = createFileRoute("/signup")({
  head: () => privateHead("Become a member"),
  component: SignUpPage,
});

function SignUpPage() {
  const { status } = useAuth();
  const navigate = useNavigate();
  const [checkEmail, setCheckEmail] = useState(false);

  if (checkEmail) {
    return (
      <AuthCard eyebrow="FutureWise Membership" title="Confirm your membership">
        <p className="leading-7 text-charcoal/80">
          We've sent you an email. Open the link in it to confirm your address and activate your
          membership. If it doesn't arrive in a few minutes, check your spam folder.
        </p>
        <Link to="/login" className="text-link mt-6">
          Go to log in
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      eyebrow="FutureWise Membership"
      title="Become a FutureWise member"
      intro="Join the students, parents and organizations who make up the FutureWise community."
    >
      {status === "unavailable" ? (
        <AccountsUnavailable />
      ) : status === "signed-in" ? (
        <p className="text-charcoal/80">
          You're already a member.{" "}
          <Link to="/account" className="font-semibold text-navy underline">
            Go to your member page
          </Link>
        </p>
      ) : (
        <div className="space-y-8">
          <MembershipPerks />
          <SignUpForm
            onSuccess={({ needsConfirmation }) => {
              if (needsConfirmation) setCheckEmail(true);
              else void navigate({ to: "/account", search: { welcome: 1 } });
            }}
            footer={
              <p className="border-t border-border pt-5 text-sm text-charcoal/80">
                Already a member?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-navy underline-offset-2 hover:underline"
                >
                  Log in
                </Link>
              </p>
            }
          />
        </div>
      )}
    </AuthCard>
  );
}

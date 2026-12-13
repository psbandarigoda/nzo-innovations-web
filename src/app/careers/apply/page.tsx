import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { CareerApplicationForm } from "@/components/forms/career-application-form";
import { FadeIn } from "@/components/motion/fade-in";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Apply",
  description:
    "Apply to nZO Innovations with your CV. Engineering, commercial, customer success, operations and internship roles, plus the Authorized Sales Partner Programme.",
  path: "/careers/apply",
});

export default function CareerApplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers at nZO"
        title="Submit your application"
        description="Apply for an open role or our Authorized Sales Partner Programme. Upload your CV and tell us why you're a fit. This form is for career and partner applications, not business consultations."
      />

      <section className="section-padding bg-background">
        <div className="container-nzo max-w-3xl">
          <FadeIn>
            <Link
              href="/careers"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all opportunities
            </Link>

            <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
              <h2 className="text-xl font-semibold">Application</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Required fields include your contact details, selected opportunity,
                CV upload, and a short cover note. We&apos;ll review and respond
                if there is a match.
              </p>
              <div className="mt-8">
                <Suspense
                  fallback={
                    <div className="h-96 animate-pulse rounded-xl bg-muted/40" />
                  }
                >
                  <CareerApplicationForm />
                </Suspense>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

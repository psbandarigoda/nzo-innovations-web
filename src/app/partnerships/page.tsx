import type { Metadata } from "next";
import { PageHero, CTASection, SectionHeader } from "@/components/sections/page-hero";
import {
  PartnershipProgramCards,
  PartnershipProgramSections,
} from "@/components/sections/partnership-sections";
import { FadeIn } from "@/components/motion/fade-in";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Partnerships",
  description:
    "Partner with nZO Innovations as a Business Partner, Authorized Sales Partner or Strategic Partner to deliver innovative solutions, create commercial opportunities and build long-term value.",
  path: "/partnerships",
  keywords: [
    "Technology Partnerships Sri Lanka",
    "Authorized Sales Partner",
    "Strategic Technology Partnership",
    "Business Partner Programme",
  ],
});

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Growing Together Through Partnerships"
        description="At nZO Innovations, we believe meaningful partnerships create stronger businesses, better technology and sustainable growth."
      >
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
          We collaborate with businesses, independent professionals and organizations to
          deliver innovative solutions, create commercial opportunities and build long-term
          value.
        </p>
      </PageHero>

      <section className="section-padding bg-surface">
        <div className="container-nzo">
          <FadeIn>
            <SectionHeader
              eyebrow="Partnership Programmes"
              title="Three ways to partner with nZO"
              description="Choose the partnership model that best reflects how you would like to work with us."
              align="left"
            />
          </FadeIn>
          <div className="mt-12">
            <PartnershipProgramCards />
          </div>
        </div>
      </section>

      <PartnershipProgramSections />

      <CTASection
        title="Not sure which partnership fits?"
        description="Tell us about your organization and goals, and we will help you find the right way to work together."
        primaryLabel="Contact Our Team"
        primaryHref="/contact"
        secondaryLabel="Meet Our Team"
        secondaryHref="/team"
      />
    </>
  );
}

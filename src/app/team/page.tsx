import type { Metadata } from "next";
import { PageHero, CTASection } from "@/components/sections/page-hero";
import { TeamDepartmentSections } from "@/components/sections/team-sections";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Our Team",
  description:
    "Meet the people behind nZO Innovations. Our team brings together technology, business, creativity and innovation to build meaningful solutions and sustainable digital ventures.",
  path: "/team",
  keywords: [
    "nZO Innovations Team",
    "Technology Leadership Sri Lanka",
    "Pasindu Bandarigoda",
  ],
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="The People Behind nZO"
        description="Our team brings together technology, business, creativity and innovation to build meaningful solutions and sustainable digital ventures."
      >
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
          We believe in multidisciplinary collaboration, professional integrity, continuous
          learning and creating long-term value for businesses.
        </p>
      </PageHero>

      <TeamDepartmentSections />

      <CTASection
        title="Build your career with nZO"
        description="If you value collaboration, integrity and continuous learning, we would like to hear from you."
        primaryLabel="Explore Career Opportunities"
        primaryHref="/careers"
        secondaryLabel="Partner With Us"
        secondaryHref="/partnerships"
      />
    </>
  );
}

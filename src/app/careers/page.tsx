import type { Metadata } from "next";
import { Briefcase, Rocket, Users } from "lucide-react";
import { PageHero, CTASection, SectionHeader } from "@/components/sections/page-hero";
import {
  CareerListingsSection,
  CareerOverviewSection,
  PartnerOpportunitiesSection,
} from "@/components/sections/career-sections";
import { FadeIn } from "@/components/motion/fade-in";
import { Card, CardContent } from "@/components/ui/card";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Careers",
  description:
    "Careers at nZO Innovations. Explore engineering, commercial, customer success, operations and internship opportunities, plus our independent Authorized Sales Partner Programme.",
  path: "/careers",
});

const cultureCards = [
  {
    icon: Users,
    title: "Build Products. Build Companies.",
    description:
      "Work across consulting engagements and incubating ventures, where technology meets business strategy and real market outcomes.",
  },
  {
    icon: Rocket,
    title: "Modern Tools & Practices",
    description:
      "Cloud-native technology, async collaboration and professional standards shaped by real enterprise and product delivery.",
  },
  {
    icon: Briefcase,
    title: "Grow With What You Help Create",
    description:
      "High-potential contributors can grow into product leadership as ventures mature. Specific incentives are discussed case by case-never as public promises.",
  },
] as const;

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers at nZO"
        title="Build technology. Create opportunities. Make an impact."
        description="Join a technology consulting and venture-building company. Explore roles across engineering, commercial growth, customer success and operations, or join our independent sales partner network."
      />

      <CareerOverviewSection />
      <CareerListingsSection />
      <PartnerOpportunitiesSection />

      <section className="section-padding bg-surface">
        <div className="container-nzo">
          <FadeIn>
            <SectionHeader eyebrow="Life at nZO" title="Why build your career with nZO" />
          </FadeIn>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {cultureCards.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.1}>
                <Card className="h-full">
                  <CardContent className="p-8">
                    <item.icon className="h-8 w-8 text-accent" />
                    <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to join nZO?"
        description="Submit your application with your CV. Career and partner applications are handled separately from business consultation requests."
        primaryLabel="Submit Application"
        primaryHref="/careers/apply"
        secondaryLabel="View opportunities"
        secondaryHref="#opportunities"
      />
    </>
  );
}

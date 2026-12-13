import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Handshake,
  Info,
  Network,
  type LucideIcon,
} from "lucide-react";
import { SectionHeader } from "@/components/sections/page-hero";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  PARTNERSHIP_PROGRAMS,
  getPublishedPartners,
  type Partner,
  type PartnershipProgram,
  type PartnershipProgramId,
} from "@/lib/partnerships";
import { cn } from "@/lib/utils";

const iconMap: Record<PartnershipProgramId, LucideIcon> = {
  "business-partners": Building2,
  "authorized-sales-partners": Handshake,
  "strategic-partners": Network,
};

export function PartnershipProgramCards() {
  return (
    <StaggerContainer className="grid gap-6 md:grid-cols-3">
      {PARTNERSHIP_PROGRAMS.map((program) => {
        const Icon = iconMap[program.id];
        return (
          <StaggerItem key={program.id}>
            <Link
              href={`/partnerships#${program.id}`}
              className="group block h-full rounded-2xl border border-border bg-card p-8 transition-all hover:border-accent/30 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold">{program.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {program.summary}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}

export function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <Card className="h-full">
      <CardContent className="flex h-full flex-col p-6">
        {partner.logo && (
          <Image
            src={partner.logo}
            alt={`${partner.name} logo`}
            width={160}
            height={48}
            className="mb-5 h-12 w-auto object-contain object-left"
          />
        )}
        <h4 className="text-lg font-semibold">{partner.name}</h4>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {partner.description}
        </p>
        {partner.website && (
          <a
            href={partner.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Visit website
            <ArrowUpRight className="h-4 w-4" aria-hidden />
            <span className="sr-only">of {partner.name} (opens in a new tab)</span>
          </a>
        )}
      </CardContent>
    </Card>
  );
}

export function PartnerGrid({ title, partners }: { title: string; partners: readonly Partner[] }) {
  if (partners.length === 0) return null;

  return (
    <div className="mt-16">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((partner) => (
          <PartnerCard key={partner.id} partner={partner} />
        ))}
      </div>
    </div>
  );
}

function PartnershipProgramSection({
  program,
  index,
  onBackground,
}: {
  program: PartnershipProgram;
  index: number;
  onBackground: boolean;
}) {
  const partners = getPublishedPartners(program.id);

  return (
    <section
      id={program.id}
      className={cn("section-padding", onBackground ? "bg-background" : "bg-surface")}
    >
      <div className="container-nzo">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <SectionHeader
              eyebrow={String(index + 1).padStart(2, "0")}
              title={program.title}
              description={program.description}
              align="left"
            />
            {program.notice && (
              <div className="mt-6 flex gap-3 rounded-xl border border-accent/30 bg-accent/5 p-4 text-sm leading-relaxed">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <p>{program.notice}</p>
              </div>
            )}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href={program.cta.href}>
                  {program.cta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              {program.secondaryCta && (
                <Button asChild size="lg" variant="secondary">
                  <Link href={program.secondaryCta.href}>{program.secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Card className="h-full">
              <CardContent className="p-8">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {program.listHeading}
                </h3>
                <ul className="mt-5 space-y-3">
                  {program.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </FadeIn>
        </div>

        <PartnerGrid title={`Our ${program.title}`} partners={partners} />
      </div>
    </section>
  );
}

export function PartnershipProgramSections() {
  return PARTNERSHIP_PROGRAMS.map((program, index) => (
    <PartnershipProgramSection
      key={program.id}
      program={program}
      index={index}
      // Alternate from the last section so it always contrasts with the bg-surface CTA that follows.
      onBackground={(PARTNERSHIP_PROGRAMS.length - index) % 2 === 1}
    />
  ));
}

export function PartnershipsPreviewSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-nzo">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Partnerships"
              title="Growing together through partnerships"
              description="We collaborate with businesses, independent professionals and organizations to deliver innovative solutions, create commercial opportunities and build long-term value."
              align="left"
            />
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="secondary">
                <Link href="/partnerships">
                  Explore Partnerships
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/team">Meet Our Team</Link>
              </Button>
            </div>
          </div>
        </FadeIn>

        <div className="mt-12">
          <PartnershipProgramCards />
        </div>
      </div>
    </section>
  );
}

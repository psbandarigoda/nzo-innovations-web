import Link from "next/link";
import { Briefcase, Handshake, MapPin, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  getCareerOpeningsByCategory,
  type CareerOpening,
  type JobDescriptionSection,
} from "@/lib/careers";
import { cn } from "@/lib/utils";

type CareerCategoryGroup = ReturnType<typeof getCareerOpeningsByCategory>[number];

const PARTNER_CATEGORY_ID = "partners";

function formatOpportunityCount(count: number) {
  return `${count} ${count === 1 ? "opportunity" : "opportunities"}`;
}

export function CareerOverviewSection() {
  const groups = getCareerOpeningsByCategory();

  return (
    <section id="opportunities" className="section-padding bg-background">
      <div className="container-nzo">
        <FadeIn>
          <SectionHeader
            eyebrow="Open Opportunities"
            title="Find where you fit"
            description="Explore roles across engineering, commercial growth, customer success and operations, or join our independent sales partner network."
            align="left"
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {groups.map((group, i) => {
            const isPartner = group.id === PARTNER_CATEGORY_ID;

            return (
              <FadeIn key={group.id} delay={i * 0.08} className="h-full">
                <Card className={cn("h-full", isPartner && "border-dashed bg-surface")}>
                  <CardContent className="p-6 md:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold">
                          <a
                            href={`#${group.id}`}
                            className="transition-colors hover:text-accent"
                          >
                            {group.title}
                          </a>
                        </h3>
                        <p className="mt-1 text-sm font-medium text-accent">
                          {formatOpportunityCount(group.openings.length)}
                        </p>
                      </div>
                      {isPartner && (
                        <Badge variant="outline" className="shrink-0">
                          Independent partnership
                        </Badge>
                      )}
                    </div>
                    <ul className="mt-6 divide-y divide-border border-t border-border">
                      {group.openings.map((job) => (
                        <li key={job.id}>
                          <a
                            href={`#${job.id}`}
                            className="group flex items-center justify-between gap-4 py-3 text-sm"
                          >
                            <span className="font-medium transition-colors group-hover:text-accent">
                              {job.title}
                            </span>
                            <span className="shrink-0 text-muted-foreground">
                              {job.employmentType}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CareerListingsSection() {
  const groups = getCareerOpeningsByCategory().filter(
    (group) => group.id !== PARTNER_CATEGORY_ID
  );

  return (
    <section className="section-padding bg-surface">
      <div className="container-nzo space-y-20">
        {groups.map((group) => (
          <CareerCategoryBlock key={group.id} group={group} />
        ))}
      </div>
    </section>
  );
}

export function PartnerOpportunitiesSection() {
  const group = getCareerOpeningsByCategory().find(
    (item) => item.id === PARTNER_CATEGORY_ID
  );

  if (!group) return null;

  return (
    <section className="section-padding bg-background">
      <div className="container-nzo">
        <CareerCategoryBlock group={group} eyebrow="Become a Sales Partner" />
      </div>
    </section>
  );
}

function CareerCategoryBlock({
  group,
  eyebrow,
}: {
  group: CareerCategoryGroup;
  eyebrow?: string;
}) {
  return (
    <div id={group.id} className="scroll-mt-28">
      <FadeIn>
        <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-accent">
                <Handshake className="h-4 w-4" />
                {eyebrow}
              </p>
            )}
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {group.title}
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {group.description}
            </p>
          </div>
          <p className="shrink-0 text-sm font-medium text-muted-foreground">
            {formatOpportunityCount(group.openings.length)}
          </p>
        </div>
      </FadeIn>

      <div className="mt-8 space-y-6">
        {group.openings.map((job, i) => (
          <FadeIn key={job.id} delay={i * 0.06}>
            <CareerOpeningCard job={job} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}

function CareerOpeningCard({ job }: { job: CareerOpening }) {
  const isPartner = job.kind === "partnership";

  return (
    <Card
      id={job.id}
      className="scroll-mt-28 overflow-hidden hover:border-accent/30 hover:shadow-md"
    >
      <CardContent className="p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <h3 className="text-xl font-semibold tracking-tight">{job.title}</h3>
            {job.tagline && (
              <p className="mt-1 text-sm font-medium text-accent">{job.tagline}</p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="accent">{job.employmentType}</Badge>
              {job.level && <Badge variant="outline">{job.level}</Badge>}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5" />
                {job.department}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {job.location}
              </span>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {job.summary}
            </p>
          </div>
          <Button asChild variant="secondary" className="shrink-0">
            <Link href={`/careers/apply?role=${job.id}`}>
              {isPartner ? "Apply as partner" : "Apply now"}
            </Link>
          </Button>
        </div>

        <details className="group mt-6 border-t border-border pt-6">
          <summary className="cursor-pointer list-none text-sm font-medium text-accent marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">
              {isPartner ? "View programme details →" : "View full job description →"}
            </span>
            <span className="hidden group-open:inline">
              {isPartner ? "Hide programme details ↑" : "Hide job description ↑"}
            </span>
          </summary>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {job.sections.map((section) => (
              <JobSection key={section.heading} section={section} />
            ))}
            {job.notice && (
              <p className="flex gap-3 rounded-xl border border-border bg-muted/50 p-4 text-sm leading-relaxed text-muted-foreground md:col-span-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {job.notice}
              </p>
            )}
            {job.closingLine && (
              <p className="text-lg font-semibold tracking-tight md:col-span-2">
                {job.closingLine}
              </p>
            )}
          </div>
        </details>
      </CardContent>
    </Card>
  );
}

function JobSection({ section }: { section: JobDescriptionSection }) {
  const hasItems = Boolean(section.items?.length);

  return (
    <div
      className={cn(
        !hasItems && "md:col-span-2",
        section.highlight && "rounded-xl border border-accent/20 bg-accent/5 p-5"
      )}
    >
      <h4 className="text-sm font-semibold text-foreground">{section.heading}</h4>
      {section.paragraphs?.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground"
        >
          {paragraph}
        </p>
      ))}
      {hasItems && (
        <ul className="mt-3 space-y-2">
          {section.items?.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-sm leading-relaxed text-muted-foreground"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      )}
      {section.note && (
        <p className="mt-3 text-sm italic text-muted-foreground">{section.note}</p>
      )}
    </div>
  );
}

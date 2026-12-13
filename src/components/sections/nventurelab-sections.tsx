import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NVENTURELAB } from "@/lib/nventurelab";
import { cn } from "@/lib/utils";

export function NVentureLabWordmark({
  tone = "default",
  className,
}: {
  /** Use "light" on navy or other dark surfaces. */
  tone?: "default" | "light";
  className?: string;
}) {
  return (
    <span className={cn("font-semibold tracking-tight", className)}>
      <span className="text-accent">n</span>
      <span className={tone === "light" ? "text-white" : "text-foreground"}>VentureLab</span>
    </span>
  );
}

const PRODUCT_FACTS = [
  { label: "Category", value: NVENTURELAB.category },
  { label: "Status", value: NVENTURELAB.status },
  { label: "Parent Company", value: NVENTURELAB.parentCompany },
] as const;

function InterestFormButton({
  className,
  size,
}: {
  className?: string;
  size?: "default" | "lg";
}) {
  return (
    <Button asChild size={size} className={className}>
      <a href={NVENTURELAB.interestForm.href} target="_blank" rel="noopener noreferrer">
        {NVENTURELAB.interestForm.label}
        <ArrowUpRight className="h-4 w-4" aria-hidden />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Button>
  );
}

export function NVentureLabFeature() {
  return (
    <section id={NVENTURELAB.id} className="section-padding bg-background">
      <div className="container-nzo">
        <FadeIn>
          <article className="overflow-hidden rounded-3xl border border-white/10 bg-navy text-white dark:bg-navy-light">
            <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-accent text-accent-foreground">Latest Product</Badge>
                  <Badge className="border border-white/20 bg-transparent text-white/80">
                    {NVENTURELAB.status}
                  </Badge>
                </div>
                <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl">
                  <NVentureLabWordmark tone="light" />
                </h2>
                <p className="mt-3 text-sm text-white/60">{NVENTURELAB.attribution}</p>

                <p className="mt-8 text-2xl font-semibold tracking-tight md:text-3xl">
                  {NVENTURELAB.primaryTagline}
                </p>
                <p className="mt-2 text-lg text-white/80">{NVENTURELAB.secondaryTagline}</p>
                <p className="mt-1 text-white/60">{NVENTURELAB.supportingTagline}</p>

                <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-white/70">
                  {NVENTURELAB.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10">
                  <InterestFormButton size="lg" className="bg-white text-navy hover:bg-white/90" />
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
                    {NVENTURELAB.interestForm.description}
                  </p>
                </div>
              </div>

              <dl className="h-fit divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/5">
                {PRODUCT_FACTS.map((fact) => (
                  <div key={fact.label} className="px-6 py-5">
                    <dt className="text-xs font-medium uppercase tracking-wider text-white/50">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid border-t border-white/10 md:grid-cols-2">
              <div className="p-8 md:border-r md:border-white/10 md:p-12">
                <h3 className="text-lg font-semibold">Key Capabilities</h3>
                <ul className="mt-6 space-y-3">
                  {NVENTURELAB.capabilities.map((capability) => (
                    <li
                      key={capability.label}
                      className="flex gap-3 text-sm leading-relaxed text-white/80"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      <span>
                        {capability.label}
                        {capability.planned && (
                          <Badge className="ml-2 bg-white/10 px-2 py-0.5 text-white/80">
                            Planned
                          </Badge>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-white/10 p-8 md:border-t-0 md:p-12">
                <h3 className="text-lg font-semibold">Business Model</h3>
                <ul className="mt-6 space-y-3">
                  {NVENTURELAB.businessModel.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-white/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-xs text-white/50">{NVENTURELAB.commercialNote}</p>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}

export function NVentureLabHighlight({ className }: { className?: string }) {
  return (
    <Card className={cn("border-accent/30 bg-accent/5", className)}>
      <CardContent className="grid gap-8 p-8 md:p-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">Latest Product</Badge>
            <Badge variant="outline">{NVENTURELAB.status}</Badge>
          </div>
          <h3 className="mt-4 text-3xl md:text-4xl">
            <NVentureLabWordmark />
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{NVENTURELAB.attribution}</p>
          <p className="mt-5 text-xl font-semibold tracking-tight">
            {NVENTURELAB.primaryTagline}
          </p>
          <p className="mt-1 text-muted-foreground">{NVENTURELAB.secondaryTagline}</p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {NVENTURELAB.description[0]}
          </p>
        </div>
        <div className="flex flex-col items-start gap-4">
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <InterestFormButton />
            <Button asChild variant="secondary">
              <Link href={`/products#${NVENTURELAB.id}`}>
                Explore {NVENTURELAB.name}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
            {NVENTURELAB.interestForm.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

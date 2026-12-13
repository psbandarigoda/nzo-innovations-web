import Image from "next/image";
import { Check, Share2 } from "lucide-react";
import { SectionHeader } from "@/components/sections/page-hero";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  TEAM_DEPARTMENTS,
  getPublishedTeamMembers,
  getTeamDepartment,
  type TeamMember,
} from "@/lib/team";
import { cn } from "@/lib/utils";

type TeamDepartment = (typeof TEAM_DEPARTMENTS)[number];

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TeamMemberCard({ member }: { member: TeamMember }) {
  const department = getTeamDepartment(member.departmentId);

  return (
    <Card className="h-full">
      <CardContent className="p-8">
        <div className="flex items-center gap-5">
          {member.photo ? (
            <Image
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              width={80}
              height={80}
              className="h-20 w-20 shrink-0 rounded-2xl object-cover"
            />
          ) : (
            <div
              aria-hidden
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-navy text-xl font-semibold text-white dark:bg-white/10"
            >
              {getInitials(member.name)}
            </div>
          )}
          <div>
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-accent">{member.title}</p>
            {department && (
              <p className="mt-0.5 text-xs text-muted-foreground">{department.title}</p>
            )}
          </div>
        </div>

        {member.bio && (
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
        )}

        {member.focusAreas && member.focusAreas.length > 0 && (
          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Professional Focus
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {member.focusAreas.map((area) => (
                <li key={area}>
                  <Badge variant="secondary">{area}</Badge>
                </li>
              ))}
            </ul>
          </div>
        )}

        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            <Share2 className="h-4 w-4" aria-hidden />
            LinkedIn
            <span className="sr-only">profile of {member.name} (opens in a new tab)</span>
          </a>
        )}
      </CardContent>
    </Card>
  );
}

function DepartmentResponsibilities({ department }: { department: TeamDepartment }) {
  return (
    <Card className="h-full">
      <CardContent className="p-8">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Areas of Responsibility
        </h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {department.capabilities.map((capability) => (
            <li key={capability} className="flex gap-3 text-sm leading-relaxed">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>{capability}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function TeamDepartmentSections() {
  return TEAM_DEPARTMENTS.map((department, index) => {
    const members = getPublishedTeamMembers(department.id);
    // Alternate from the last section so it always contrasts with the bg-surface CTA that follows.
    const onBackground = (TEAM_DEPARTMENTS.length - index) % 2 === 1;

    return (
      <section
        key={department.id}
        id={department.id}
        className={cn("section-padding", onBackground ? "bg-background" : "bg-surface")}
      >
        <div className="container-nzo grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <FadeIn>
            <SectionHeader
              eyebrow={String(index + 1).padStart(2, "0")}
              title={department.title}
              description={department.description}
              align="left"
            />
          </FadeIn>

          <FadeIn delay={0.1}>
            {members.length > 0 ? (
              <div className={cn("grid gap-6", members.length > 1 && "sm:grid-cols-2")}>
                {members.map((member) => (
                  <TeamMemberCard key={member.id} member={member} />
                ))}
              </div>
            ) : (
              <DepartmentResponsibilities department={department} />
            )}
          </FadeIn>
        </div>
      </section>
    );
  });
}

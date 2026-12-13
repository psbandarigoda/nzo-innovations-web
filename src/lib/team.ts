export const TEAM_DEPARTMENTS = [
  {
    id: "leadership",
    title: "Leadership",
    description:
      "Sets company direction, technology strategy and venture priorities, and is accountable for the quality and integrity of everything nZO delivers.",
    capabilities: ["Company strategy", "Technology direction", "Venture portfolio"],
  },
  {
    id: "engineering",
    title: "Engineering & Technology",
    description:
      "Designs, builds, operates and secures the cloud-native platforms behind our consulting engagements and digital products.",
    capabilities: [
      "Platform engineering",
      "Software engineering",
      "DevOps & cloud infrastructure",
      "Cybersecurity",
    ],
  },
  {
    id: "commercial",
    title: "Commercial & Growth",
    description:
      "Builds client relationships, shapes technology solutions with customers and grows the nZO brand, products and partner network.",
    capabilities: [
      "Business development",
      "Pre-sales & solution consulting",
      "Creative & digital marketing",
    ],
  },
  {
    id: "operations",
    title: "Customer Success & Operations",
    description:
      "Helps customers adopt and succeed with our solutions, and keeps financial and business operations accurate, compliant and reliable.",
    capabilities: ["Customer success & support", "Finance & business operations"],
  },
] as const;

export type TeamDepartmentId = (typeof TEAM_DEPARTMENTS)[number]["id"];

export type TeamMember = {
  id: string;
  name: string;
  title: string;
  departmentId: TeamDepartmentId;
  bio?: string;
  focusAreas?: readonly string[];
  /** Approved photograph in /public/team. Never use stock or AI-generated images. */
  photo?: string;
  linkedin?: string;
  order: number;
  published: boolean;
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "pasindu-bandarigoda",
    name: "Pasindu Bandarigoda",
    title: "Founder & Director",
    departmentId: "leadership",
    focusAreas: [
      "Technology Strategy",
      "Solution Architecture",
      "Cloud & Platform Engineering",
      "Software Product Innovation",
      "Venture Building",
    ],
    order: 1,
    published: true,
  },
];

export function getTeamDepartment(id: TeamDepartmentId) {
  return TEAM_DEPARTMENTS.find((department) => department.id === id);
}

export function getPublishedTeamMembers(departmentId: TeamDepartmentId) {
  return TEAM_MEMBERS.filter(
    (member) => member.published && member.departmentId === departmentId
  ).sort((a, b) => a.order - b.order);
}

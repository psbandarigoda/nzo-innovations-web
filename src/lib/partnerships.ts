type PartnershipLink = { label: string; href: string };

export type PartnershipProgramId =
  | "business-partners"
  | "authorized-sales-partners"
  | "strategic-partners";

export type PartnershipProgram = {
  id: PartnershipProgramId;
  title: string;
  summary: string;
  description: string;
  listHeading: string;
  items: readonly string[];
  notice?: string;
  cta: PartnershipLink;
  secondaryCta?: PartnershipLink;
};

export const PARTNERSHIP_PROGRAMS: readonly PartnershipProgram[] = [
  {
    id: "business-partners",
    title: "Business Partners",
    summary:
      "Businesses adopting nZO's digital products and technology solutions to transform their operations and grow.",
    description:
      "Businesses adopting nZO's digital products and technology solutions to improve their operations, accelerate digital transformation and achieve sustainable business growth.",
    listHeading: "Key Focus Areas",
    items: [
      "Digital transformation.",
      "Technology adoption.",
      "Business management solutions.",
      "Business growth and advisory.",
      "Long-term technology partnerships.",
    ],
    cta: {
      label: "Become a Business Partner",
      href: "/contact?inquiry=business-partnership",
    },
  },
  {
    id: "authorized-sales-partners",
    title: "Authorized Sales Partners",
    summary:
      "Independent individuals and organizations introducing nZO's solutions to customers through performance-based arrangements.",
    description:
      "Independent individuals and organizations that introduce nZO's products and technology solutions to potential customers through performance-based commercial arrangements.",
    listHeading: "Key Benefits",
    items: [
      "Flexible engagement opportunities.",
      "Commission-based earning opportunities.",
      "Product training and sales guidance.",
      "Professional marketing materials.",
      "Support from internal Business Development and Pre-Sales teams.",
      "Opportunities to establish long-term commercial partnerships.",
    ],
    notice:
      "This is an independent commercial partnership rather than a fixed-salary employment position. Engagement terms are defined in an individual Sales Partner Agreement.",
    cta: {
      label: "Become a Sales Partner",
      href: "/careers/apply?role=authorized-sales-partner",
    },
    secondaryCta: {
      label: "View programme details",
      href: "/careers#authorized-sales-partner",
    },
  },
  {
    id: "strategic-partners",
    title: "Strategic Partners",
    summary:
      "Organizations and professionals collaborating with nZO on innovation, product development and venture building.",
    description:
      "Organizations and professionals collaborating with nZO Innovations on technology innovation, product development, research, commercial expansion and venture-building opportunities.",
    listHeading: "Key Focus Areas",
    items: [
      "Technology collaboration.",
      "Joint product development.",
      "Research and innovation.",
      "Business and market expansion.",
      "Strategic investment opportunities.",
      "Venture building.",
      "Industry partnerships.",
    ],
    cta: {
      label: "Explore Strategic Partnerships",
      href: "/contact?inquiry=strategic-partnership",
    },
  },
];

export type Partner = {
  id: string;
  name: string;
  category: PartnershipProgramId;
  description: string;
  /** Approved logo in /public/partners. Publish only with the partner's written approval. */
  logo?: string;
  website?: string;
  order: number;
  published: boolean;
};

export const PARTNERS: Partner[] = [];

export function getPublishedPartners(category: PartnershipProgramId) {
  return PARTNERS.filter(
    (partner) => partner.published && partner.category === category
  ).sort((a, b) => a.order - b.order);
}

export type ProductCapability = {
  label: string;
  planned?: boolean;
};

const capabilities: readonly ProductCapability[] = [
  { label: "Independent branded e-commerce websites" },
  { label: "Product, stock and inventory management" },
  { label: "Online order and sales management" },
  { label: "Online and offline business operations" },
  { label: "Integrated online payment solutions" },
  { label: "Financial management and reporting" },
  { label: "Advanced business analytics and decision support" },
  { label: "Technology consulting and business advisory" },
  { label: "AI-based forecasting and intelligent recommendations", planned: true },
];

export const NVENTURELAB = {
  id: "nventurelab",
  name: "nVentureLab",
  parentCompany: "nZO Innovations (Pvt) Ltd",
  category: "Revenue-Based Digital Business Platform",
  status: "Early Access / Upcoming Launch",
  attribution: "A product by nZO Innovations.",
  primaryTagline: "From SME to Global Enterprise.",
  secondaryTagline: "Start Free. Grow Together.",
  supportingTagline: "The Digital Business Platform for Ambitious Enterprises.",
  description: [
    "nVentureLab is a unified, revenue-based digital business platform designed to empower small and medium-sized businesses to sell, manage, transform and grow.",
    "The platform brings together independent e-commerce websites, business management, online payment solutions, advanced analytics, intelligent automation and technology advisory within one connected business ecosystem.",
    "Our objective is to help ambitious businesses grow from SMEs into globally competitive enterprises.",
  ],
  capabilities,
  businessModel: [
    "No initial platform setup cost.",
    "No website development fee.",
    "No fixed monthly platform fee under the proposed commercial model.",
    "Revenue-based charging.",
    "Business growth and technology advisory support.",
    "Special introductory offers for eligible early business partners.",
  ],
  commercialNote: "Commercial conditions apply.",
  interestForm: {
    label: "More Information",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSdppv6qhy7O7JixYJrmJagE6AJyD9XavEyR0jwjNOcld4UEfQ/viewform",
    description:
      "Interested in learning more about nVentureLab or becoming an early business partner? Submit your interest through our form.",
  },
} as const;

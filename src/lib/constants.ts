import { NVENTURELAB } from "./nventurelab";
import { PARTNERSHIP_PROGRAMS } from "./partnerships";
import { TEAM_DEPARTMENTS } from "./team";

export const SITE = {
  name: "nZO Innovations (Pvt) Ltd",
  shortName: "nZO Innovations",
  brandName: "n Zero One Innovations",
  logoIcon: "/nzo-icon.png",
  logoFull: "/nzo-logo-full.png",
  tagline:
    "Business outcomes first. Technology in service of strategy-and ventures built to stand on their own.",
  description:
    "Technology consulting, solution advisory, and venture building. We help startups, SMEs, and enterprises drive digital transformation through strategy, architecture, and AI-and we incubate digital products that can grow into independent companies.",
  url: "https://nzoinnovations.com",
  email: "hello@nzoinnovations.com",
  phone: "+94 77 363 8063",
  address: "46 Lighthouse St, Galle 80000",
  linkedin: "https://www.linkedin.com/company/114184182/",
  facebook: "https://facebook.com/nzoinnovations",
} as const;

export const LOGO_MARK = {
  width: 36,
  height: 36,
  borderRadius: 8,
  export1x: { width: 36, height: 36 },
  export2x: { width: 72, height: 72 },
} as const;

export type NavLink = { label: string; href: string; badge?: string };
export type NavItem = NavLink & { children?: readonly NavLink[] };

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Approach", href: "/approach" },
  {
    label: "Products & Ventures",
    href: "/products",
    children: [
      { label: NVENTURELAB.name, href: `/products#${NVENTURELAB.id}`, badge: "Featured" },
      { label: "Existing Products & Ventures", href: "/products#portfolio" },
    ],
  },
  {
    label: "Our Team",
    href: "/team",
    children: TEAM_DEPARTMENTS.map((department) => ({
      label: department.title,
      href: `/team#${department.id}`,
    })),
  },
  {
    label: "Partnerships",
    href: "/partnerships",
    children: PARTNERSHIP_PROGRAMS.map((program) => ({
      label: program.title,
      href: `/partnerships#${program.id}`,
    })),
  },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const TRUST_PILLARS = [
  { title: "Business-first thinking", description: "Every recommendation starts with your business goals, not technology trends.", icon: "Target" },
  { title: "Enterprise architecture", description: "Scalable, secure foundations designed for long-term growth.", icon: "Layers" },
  { title: "AI strategy", description: "Practical AI adoption aligned with measurable business outcomes.", icon: "Brain" },
  { title: "Cloud modernization", description: "Vendor-neutral cloud strategies that reduce cost and increase agility.", icon: "Cloud" },
  { title: "Digital transformation", description: "End-to-end guidance from strategy through implementation.", icon: "RefreshCw" },
  { title: "Platform consulting", description: "Platform design that connects products, data, and operations.", icon: "LayoutGrid" },
] as const;

export const SERVICES = [
  { title: "Technology Consulting", description: "Strategic guidance to align technology investments with business priorities and growth objectives." },
  { title: "Solution Architecture", description: "End-to-end solution design that balances performance, scalability, and time-to-market." },
  { title: "Digital Transformation", description: "Comprehensive roadmaps to modernize operations, customer experience, and digital capabilities." },
  { title: "Enterprise Architecture", description: "Governance frameworks and reference architectures for complex, multi-system environments." },
  { title: "AI Adoption Strategy", description: "Responsible AI integration-from use case identification to production deployment planning." },
  { title: "Cloud Strategy", description: "Cloud-native architecture, migration planning, and cost optimization across providers." },
  { title: "Platform Design", description: "API-first platform strategies that enable ecosystems, integrations, and product velocity." },
  { title: "Technology Assessment", description: "Independent evaluation of your current stack, capabilities, and technical debt." },
  { title: "Architecture Review", description: "Expert review of existing designs to identify risks, gaps, and improvement opportunities." },
  { title: "System Modernization", description: "Legacy system transformation with minimal disruption and maximum business continuity." },
  { title: "Technical Due Diligence", description: "Investor-grade technical assessments for M&A, funding rounds, and strategic partnerships." },
  { title: "Technology Roadmapping", description: "Multi-year technology plans aligned with business milestones and market opportunities." },
] as const;

export const INDUSTRIES = [
  { name: "Healthcare", description: "HIPAA-aware systems, patient platforms, and clinical workflow optimization." },
  { name: "Finance", description: "Secure fintech architecture, compliance frameworks, and digital banking strategy." },
  { name: "Manufacturing", description: "IoT integration, supply chain platforms, and operational technology modernization." },
  { name: "Education", description: "Learning platforms, institutional systems, and EdTech strategy advisory." },
  { name: "Government", description: "Citizen services, digital governance, and secure public sector architecture." },
  { name: "Travel", description: "Booking platforms, loyalty systems, and hospitality technology strategy." },
  { name: "Retail", description: "Omnichannel commerce, inventory systems, and customer experience platforms." },
  { name: "Logistics", description: "Fleet management, warehouse systems, and supply chain visibility platforms." },
  { name: "Entertainment", description: "Streaming infrastructure, content platforms, and audience engagement systems." },
] as const;

export const APPROACH_STEPS = [
  { step: "01", title: "Understand Business", description: "Deep discovery of your vision, market, operations, and growth objectives." },
  { step: "02", title: "Analyze Challenges", description: "Identify constraints, risks, and opportunities across people, process, and technology." },
  { step: "03", title: "Design Solution", description: "Craft vendor-neutral strategies aligned with measurable business outcomes." },
  { step: "04", title: "Build Architecture", description: "Define scalable, secure reference architectures and integration patterns." },
  { step: "05", title: "Implement", description: "Guide execution with governance, quality standards, and milestone tracking." },
  { step: "06", title: "Optimize", description: "Continuous improvement through performance monitoring and strategic refinement." },
] as const;

export const WHY_NZO = [
  { title: "Business-first mindset", description: "We speak the language of CEOs and founders-not just developers." },
  { title: "Vendor-neutral recommendations", description: "Unbiased advice focused on your success, not vendor partnerships." },
  { title: "Scalable architecture", description: "Systems designed to grow from startup to enterprise without rewrites." },
  { title: "Security by design", description: "Enterprise-grade security embedded from strategy through implementation." },
  { title: "Enterprise experience", description: "Proven track record with startups, SMEs, enterprises, and government." },
  { title: "AI-ready systems", description: "Future-proof architectures prepared for intelligent automation and AI." },
  { title: "Long-term technology partner", description: "We stay engaged beyond the initial engagement as your trusted advisor." },
] as const;

/** Portfolio ventures that began under nZO and operate (or are forming) as dedicated companies. */
export const VENTURES = [
  {
    id: "entertain-passport",
    name: "Entertain Passport (Pvt) Ltd",
    industry: "Entertainment",
    status: "portfolio-company" as const,
    statusLabel: "Portfolio Company",
    description:
      "An entertainment-sector company incubated within nZO Innovations. Originally developed as an nZO product, it now operates as Entertain Passport (Pvt) Ltd-with nZO remaining a strategic technology and growth partner.",
  },
] as const;

/** Products currently incubating under nZO before dedicated company formation. */
export const PRODUCTS = [
  {
    name: "GardianAir",
    category: "Travel & Mobility",
    description:
      "An upcoming travel and mobility product dedicated exclusively to secure airport pick-up and drop-off for travellers, focused on safety, reliability and punctuality.",
    status: "upcoming" as const,
  },
  {
    name: "MyDriver",
    category: "Mobility",
    description:
      "An upcoming mobility product designed to connect riders and drivers with reliable, technology-led transport experiences.",
    status: "upcoming" as const,
  },
  {
    name: "CareHelp",
    category: "Healthcare",
    description:
      "An upcoming care-coordination product helping people access support, services, and health-related assistance more effectively.",
    status: "upcoming" as const,
  },
  {
    name: "nZO Academy",
    category: "Education / EdTech",
    description:
      "An upcoming learning platform to develop technology, product, and entrepreneurial talent aligned with real venture and industry needs.",
    status: "upcoming" as const,
  },
] as const;

/** How nZO builds products into sustainable companies-carefully worded, no exit promises. */
export const VENTURE_LIFECYCLE = [
  { step: "01", title: "Discover", description: "Identify meaningful problems and market opportunities across industries." },
  { step: "02", title: "Validate", description: "Test demand, feasibility, and commercial potential before heavy build investment." },
  { step: "03", title: "Incubate", description: "Shape product strategy, architecture, branding, and early operating model under nZO." },
  { step: "04", title: "Build", description: "Engineer platforms with enterprise-grade architecture, AI where it adds value, and clear ownership." },
  { step: "05", title: "Launch", description: "Bring products to market with focused teams, governance, and measurable traction goals." },
  { step: "06", title: "Grow", description: "Scale users, operations, and partnerships while strengthening the product organization." },
  { step: "07", title: "Spin Out", description: "When ready, form a dedicated company with leadership and structure that can operate independently." },
  { step: "08", title: "Hold / Partner / Exit Flexibility", description: "nZO may retain ownership, stay as technology partner, welcome investment, or pursue other strategic paths-without building solely to sell." },
] as const;

export const BRAND_ARCHITECTURE = [
  {
    title: "nZO Innovations",
    description: "Technology strategy, consulting, architecture, product building, and venture incubation.",
  },
  {
    title: "Internal Products",
    description: "Early-stage products under nZO while teams validate market fit and operating models.",
  },
  {
    title: "Portfolio Companies",
    description: "Mature ventures that become independent companies-such as Entertain Passport (Pvt) Ltd-with nZO as owner and/or strategic partner.",
  },
] as const;

export const INSIGHTS = [
  { slug: "technology-decisions-before-code", title: "Why Technology Decisions Must Come Before Code", excerpt: "The most expensive mistake in digital transformation is building before strategizing.", category: "Business Strategy", date: "2026-03-15", readTime: "6 min read" },
  { slug: "enterprise-architecture-startups", title: "Enterprise Architecture for Startups: Not Too Early", excerpt: "Startups that invest in architecture early scale faster and raise with confidence.", category: "Architecture", date: "2026-02-28", readTime: "8 min read" },
  { slug: "ai-adoption-roadmap-2026", title: "The Executive's Guide to AI Adoption in 2026", excerpt: "Beyond the hype: a structured approach to identifying, prioritizing, and deploying AI that delivers ROI.", category: "AI", date: "2026-02-10", readTime: "10 min read" },
  { slug: "cloud-strategy-vendor-neutral", title: "Building a Vendor-Neutral Cloud Strategy", excerpt: "How to architect for portability, optimize costs, and avoid lock-in across AWS, Azure, and GCP.", category: "Technology", date: "2026-01-22", readTime: "7 min read" },
  { slug: "digital-transformation-sri-lanka", title: "Digital Transformation in Sri Lanka: A Strategic Outlook", excerpt: "Market trends, opportunities, and how local enterprises can compete globally through technology.", category: "Digital Transformation", date: "2026-01-08", readTime: "9 min read" },
  { slug: "platform-strategy-product-velocity", title: "Platform Strategy: Accelerating Product Velocity", excerpt: "How platform thinking enables faster product launches, better integrations, and ecosystem growth.", category: "Architecture", date: "2025-12-18", readTime: "6 min read" },
  { slug: "legacy-modernization-without-disruption", title: "Legacy Modernization Without Business Disruption", excerpt: "Replace constraints-not revenue engines-with strangler patterns and risk-sequenced migration.", category: "Technology", date: "2026-03-01", readTime: "8 min read" },
  { slug: "microservices-vs-modular-monolith", title: "Microservices vs. Modular Monoliths: An Executive Guide", excerpt: "Choose architecture for your team topology and scale-not conference trends.", category: "Architecture", date: "2026-02-20", readTime: "9 min read" },
  { slug: "responsible-ai-governance-regulated", title: "Governance First: Responsible AI for Regulated Industries", excerpt: "Operational AI controls that satisfy regulators and accelerate production deployment.", category: "AI", date: "2026-02-05", readTime: "8 min read" },
  { slug: "measuring-digital-transformation-roi", title: "Measuring Digital Transformation ROI Beyond IT Metrics", excerpt: "Outcome metrics boards care about-linked to revenue, cost, risk, and customer experience.", category: "Digital Transformation", date: "2026-01-18", readTime: "7 min read" },
  { slug: "technical-due-diligence-investors", title: "Technical Due Diligence: What Investors Should Ask", excerpt: "Surface architecture risk, hidden debt, and scalability limits before valuation is set.", category: "Business Strategy", date: "2026-01-05", readTime: "10 min read" },
  { slug: "api-first-integration-strategy", title: "API-First Integration Strategy for Enterprise Ecosystems", excerpt: "Treat APIs as products-with lifecycle, SLAs, and governance that scale partnerships.", category: "Architecture", date: "2025-12-28", readTime: "6 min read" },
  { slug: "zero-trust-for-growing-enterprises", title: "Zero Trust for Growing Enterprises", excerpt: "Continuous verification and least privilege without paralyzing productivity.", category: "Technology", date: "2025-12-10", readTime: "7 min read" },
  { slug: "data-strategy-before-ai", title: "Data Strategy Before AI: The Prerequisite Leaders Skip", excerpt: "Trustworthy, governed data-not models-is the real AI moat.", category: "AI", date: "2025-11-22", readTime: "8 min read" },
  { slug: "from-product-to-company-venture-building", title: "From Product to Company: How Technology Ventures Should Mature", excerpt: "Incubation is not a logo exercise-it is the disciplined path from validated product to an organization that can operate independently.", category: "Business Strategy", date: "2026-03-20", readTime: "8 min read" },
] as const;

/** Company statistics shown on the homepage and About page; update values here only. */
export const STATS = [
  { label: "Years of Experience", value: 5, suffix: "+" },
  { label: "Industries Served", value: 5, suffix: "+" },
  { label: "Enterprise Clients", value: 2, suffix: "+" },
  { label: "Strategic Engagements", value: 7, suffix: "+" },
] as const;

export const SEO_KEYWORDS = [
  "Technology Consulting Sri Lanka",
  "Digital Transformation Sri Lanka",
  "Solution Architecture",
  "Enterprise Architecture",
  "AI Consulting",
  "Platform Strategy",
  "Technology Advisory",
  "Business Technology Consultant",
  "Technology Venture Builder",
  "Product Incubation Sri Lanka",
  "Digital Product Development",
] as const;

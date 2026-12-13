export const CAREER_CATEGORIES = [
  {
    id: "engineering",
    title: "Engineering & Technology",
    description:
      "Design, build and secure the cloud-native platforms behind our consulting work and digital products.",
  },
  {
    id: "commercial",
    title: "Commercial & Growth",
    description:
      "Win new business, shape client solutions and grow the nZO brand and product portfolio.",
  },
  {
    id: "operations",
    title: "Customer Success & Operations",
    description:
      "Keep customers successful and the business running with accuracy, care and integrity.",
  },
  {
    id: "partners",
    title: "Independent Partner Opportunities",
    description:
      "Independent, commission-based partnerships for people who connect businesses with nZO. These are not salaried employment positions.",
  },
] as const;

export type CareerCategoryId = (typeof CAREER_CATEGORIES)[number]["id"];

export type CareerOpeningKind = "employment" | "internship" | "partnership";

export type JobDescriptionSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  note?: string;
  highlight?: boolean;
};

export type CareerOpening = {
  id: string;
  title: string;
  category: CareerCategoryId;
  kind: CareerOpeningKind;
  department: string;
  employmentType: string;
  level?: string;
  location: string;
  tagline?: string;
  summary: string;
  sections: JobDescriptionSection[];
  notice?: string;
  closingLine?: string;
};

const DEFAULT_LOCATION = "Colombo / Galle, Sri Lanka · Hybrid";

function jobDescription(content: {
  about: string[];
  responsibilities: string[];
  requirements: string[];
  advantages: string[];
  expectations: string[];
}): JobDescriptionSection[] {
  return [
    { heading: "About the Role", paragraphs: content.about },
    { heading: "Key Responsibilities", items: content.responsibilities },
    { heading: "Requirements", items: content.requirements },
    { heading: "Added Advantages", items: content.advantages },
    { heading: "What You Can Expect", items: content.expectations },
  ];
}

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: "platform-engineer",
    title: "Platform Engineer",
    category: "engineering",
    kind: "employment",
    department: "Engineering",
    employmentType: "Full-time",
    level: "Experienced professional",
    location: DEFAULT_LOCATION,
    summary:
      "Design, build and operate scalable cloud-native platforms while setting engineering standards, automating infrastructure and mentoring junior engineers.",
    sections: jobDescription({
      about: [
        "We are looking for a technically strong Platform Engineer to contribute to the design, development and operation of scalable digital platforms at nZO Innovations.",
        "You will work closely with our technology leadership to build reliable cloud-native applications, establish engineering standards, automate infrastructure and guide junior engineering team members.",
        "This role combines hands-on software engineering, cloud architecture and platform engineering responsibilities.",
      ],
      responsibilities: [
        "Design and develop scalable backend applications, microservices and APIs.",
        "Build and maintain secure, reliable cloud infrastructure.",
        "Implement containerization, CI/CD and infrastructure automation.",
        "Design and maintain database, messaging and integration solutions.",
        "Establish observability, monitoring and incident management practices.",
        "Improve application performance, reliability and infrastructure cost efficiency.",
        "Conduct code reviews and maintain engineering standards.",
        "Mentor Software Engineering, DevOps and Cybersecurity interns.",
        "Collaborate with product, commercial and customer success teams.",
        "Support secure payment integrations and critical business systems.",
      ],
      requirements: [
        "Degree in Computer Science, Software Engineering, Information Technology or equivalent practical experience.",
        "Relevant professional experience in software development, cloud or platform engineering.",
        "Strong backend development skills.",
        "Experience with REST APIs, relational databases and distributed systems.",
        "Practical knowledge of Docker, Kubernetes and CI/CD.",
        "Experience with AWS, Azure or another major cloud platform.",
        "Strong understanding of security, networking and application reliability.",
        "Ability to work independently, take ownership and mentor junior engineers.",
      ],
      advantages: [
        "Experience with Go, PostgreSQL, Kafka, Redis or Valkey.",
        "Knowledge of Terraform, Helm, Argo CD and OpenTelemetry.",
        "Experience with multi-tenant SaaS, e-commerce or financial systems.",
        "Familiarity with Site Reliability Engineering practices.",
      ],
      expectations: [
        "Ownership of meaningful engineering initiatives.",
        "Opportunities to contribute to product and architecture decisions.",
        "Exposure to scalable cloud-native systems and multiple business domains.",
        "Opportunities to grow into technical leadership roles.",
      ],
    }),
  },
  {
    id: "software-engineering-intern",
    title: "Software Engineering Intern",
    category: "engineering",
    kind: "internship",
    department: "Engineering",
    employmentType: "Internship",
    level: "Entry level",
    location: DEFAULT_LOCATION,
    summary:
      "Contribute to real web applications, backend services and business platforms while learning modern software engineering practices with our team.",
    sections: jobDescription({
      about: [
        "We are looking for passionate and motivated Software Engineering Interns who are interested in building real-world software products and scalable digital platforms.",
        "You will work alongside our engineering team and contribute to the development of web applications, backend services, business management systems and technology solutions across multiple industries.",
      ],
      responsibilities: [
        "Assist in developing frontend and backend applications.",
        "Develop reusable components, APIs and business features.",
        "Contribute to e-commerce websites and business management platforms.",
        "Participate in software testing, debugging and code reviews.",
        "Assist with database development and application integrations.",
        "Maintain technical documentation.",
        "Collaborate with engineering and product teams.",
        "Learn and apply modern software engineering practices.",
      ],
      requirements: [
        "Currently pursuing or recently completed a degree in Computer Science, Software Engineering, Information Technology or a related discipline.",
        "Understanding of programming fundamentals and object-oriented concepts.",
        "Basic knowledge of web development, APIs and databases.",
        "Familiarity with Git and GitHub.",
        "Strong problem-solving skills and willingness to learn.",
        "Ability to work collaboratively and communicate effectively.",
      ],
      advantages: [
        "Experience with JavaScript, TypeScript, React, Next.js or Go.",
        "Familiarity with PostgreSQL, Docker or cloud platforms.",
        "Personal projects, GitHub repositories or previous internship experience.",
        "Interest in AI-assisted software development.",
      ],
      expectations: [
        "Hands-on experience contributing to real software products.",
        "Technical guidance and mentorship.",
        "Exposure to modern engineering tools and development workflows.",
        "Opportunities to develop both technical and professional skills.",
      ],
    }),
  },
  {
    id: "devops-engineering-intern",
    title: "DevOps Engineering Intern",
    category: "engineering",
    kind: "internship",
    department: "Cloud & Infrastructure",
    employmentType: "Internship",
    level: "Entry level",
    location: DEFAULT_LOCATION,
    summary:
      "Support CI/CD pipelines, containers, infrastructure automation and observability for our cloud-native applications.",
    sections: jobDescription({
      about: [
        "We are looking for a motivated DevOps Engineering Intern with a strong interest in cloud computing, infrastructure automation, continuous delivery and platform reliability.",
        "You will work with our platform engineering team to support the deployment, monitoring and operation of cloud-native applications.",
      ],
      responsibilities: [
        "Assist in building and maintaining CI/CD pipelines.",
        "Support containerization using Docker.",
        "Assist with Kubernetes deployments and Helm chart management.",
        "Contribute to infrastructure automation using Infrastructure as Code.",
        "Assist in configuring cloud environments and deployment workflows.",
        "Support application monitoring, logging, metrics and distributed tracing.",
        "Participate in infrastructure troubleshooting and performance investigations.",
        "Assist with backup, recovery and operational documentation.",
        "Learn and apply DevSecOps and Site Reliability Engineering practices.",
      ],
      requirements: [
        "Currently pursuing or recently completed a degree in Computer Science, Software Engineering, Information Technology or a related discipline.",
        "Basic knowledge of Linux operating systems.",
        "Understanding of networking and cloud computing fundamentals.",
        "Familiarity with Git and scripting.",
        "Interest in automation, infrastructure and application reliability.",
        "Strong analytical skills and willingness to learn.",
      ],
      advantages: [
        "Familiarity with AWS, Azure or other cloud platforms.",
        "Knowledge of Docker, Kubernetes, K3s or Helm.",
        "Experience with GitHub Actions, Terraform or Argo CD.",
        "Knowledge of OpenTelemetry, Prometheus, Grafana or Elasticsearch.",
        "Familiarity with Bash, Python or Go.",
      ],
      expectations: [
        "Practical experience with cloud-native infrastructure.",
        "Exposure to automated deployment and observability systems.",
        "Mentorship in platform engineering and SRE practices.",
        "Opportunities to contribute to scalable software platforms under experienced supervision.",
      ],
    }),
  },
  {
    id: "cybersecurity-engineering-intern",
    title: "Cybersecurity Engineering Intern",
    category: "engineering",
    kind: "internship",
    department: "Cybersecurity",
    employmentType: "Internship",
    level: "Entry level",
    location: DEFAULT_LOCATION,
    summary:
      "Help strengthen the security of our digital products, cloud infrastructure and development practices through authorized assessments and secure-by-design work.",
    sections: jobDescription({
      about: [
        "We are looking for a curious and responsible Cybersecurity Engineering Intern to help strengthen the security of our digital products, cloud infrastructure and software development practices.",
        "You will work alongside our engineering team to identify security risks, improve application security and support secure-by-design development.",
      ],
      responsibilities: [
        "Assist with authorized application and API security assessments.",
        "Identify, document and track software vulnerabilities.",
        "Support dependency, container and infrastructure security scanning.",
        "Assist in reviewing authentication and authorization mechanisms.",
        "Participate in tenant isolation and access control testing.",
        "Support secure coding and DevSecOps practices.",
        "Assist with cloud security configuration reviews.",
        "Contribute to threat modelling and security documentation.",
        "Support security incident investigation and remediation under supervision.",
        "Research emerging cybersecurity threats and defensive practices.",
      ],
      requirements: [
        "Currently pursuing or recently completed a degree in Cybersecurity, Computer Science, Information Technology or a related discipline.",
        "Understanding of networking, operating systems and cybersecurity fundamentals.",
        "Basic knowledge of web application and API security.",
        "Familiarity with OWASP security principles.",
        "Strong analytical and investigative skills.",
        "High standards of confidentiality, professional ethics and responsibility.",
      ],
      advantages: [
        "Familiarity with Linux, Python or security automation.",
        "Experience with OWASP ZAP, Burp Suite, Trivy or similar security tools.",
        "Knowledge of cloud security, IAM, Docker or Kubernetes.",
        "Participation in security labs, CTF competitions or relevant personal projects.",
      ],
      expectations: [
        "Practical exposure to application and cloud security.",
        "Experience with secure software development and DevSecOps.",
        "Opportunities to contribute to the protection of real business platforms.",
        "Technical guidance and professional mentorship.",
      ],
    }),
    notice:
      "All security testing must be conducted within explicitly authorized environments and approved scopes.",
  },
  {
    id: "business-development-executive",
    title: "Business Development Executive",
    category: "commercial",
    kind: "employment",
    department: "Commercial & Business Development",
    employmentType: "Full-time",
    location: DEFAULT_LOCATION,
    summary:
      "Identify new opportunities, acquire customers and build long-term partnerships that grow our consulting services, digital products and partner network.",
    sections: jobDescription({
      about: [
        "We are looking for an ambitious, business-minded and results-driven Business Development Executive to identify new business opportunities, acquire customers and establish long-term partnerships for nZO Innovations.",
        "You will play a key role in growing our technology consulting services, digital products and business partner network across Sri Lanka.",
        "This position is ideal for someone who enjoys building relationships, understanding businesses and turning opportunities into successful commercial partnerships.",
      ],
      responsibilities: [
        "Identify and approach potential customers, startups, SMEs and enterprises.",
        "Generate leads through networking, direct outreach, referrals and digital channels.",
        "Understand customer requirements and qualify business opportunities.",
        "Arrange and conduct customer meetings and business presentations.",
        "Collaborate with the Pre-Sales Consultant to deliver suitable technology proposals.",
        "Negotiate commercial terms and facilitate agreement sign-off.",
        "Manage the complete sales pipeline from lead generation to deal closure.",
        "Recruit, train and coordinate external Authorized Sales Partners.",
        "Monitor sales partner activities and collect regular performance updates.",
        "Maintain accurate customer and opportunity records in the CRM.",
        "Develop strategic partnerships and new business opportunities.",
        "Achieve agreed customer acquisition and revenue targets.",
      ],
      requirements: [
        "Degree, diploma or relevant practical experience in Business Management, Marketing, Sales, Information Technology or a related discipline.",
        "Strong communication, presentation and negotiation skills.",
        "Ability to build professional relationships and identify business opportunities.",
        "Good understanding of digital technologies and modern business environments.",
        "Self-motivated, target-oriented and capable of working independently.",
        "Strong communication skills in Sinhala and English.",
      ],
      advantages: [
        "Experience in B2B sales, technology sales or business development.",
        "Familiarity with CRM platforms and sales pipeline management.",
        "Existing connections within SME, startup or business communities.",
        "Experience managing sales agents or commercial partners.",
        "Understanding of e-commerce, SaaS or digital transformation solutions.",
      ],
      expectations: [
        "Opportunities to contribute directly to company growth.",
        "Exposure to multiple industries and technology products.",
        "Opportunities to develop into sales leadership and partnership management roles.",
        "Performance-based earning opportunities, subject to agreed employment terms.",
      ],
    }),
  },
  {
    id: "pre-sales-solution-consultant",
    title: "Pre-Sales & Solution Consultant",
    category: "commercial",
    kind: "employment",
    department: "Commercial & Solution Consulting",
    employmentType: "Full-time / Part-time",
    location: DEFAULT_LOCATION,
    summary:
      "Bridge business requirements and technology solutions through discovery sessions, product demonstrations and solution proposals.",
    sections: jobDescription({
      about: [
        "We are looking for a confident and analytical Pre-Sales & Solution Consultant who can bridge the gap between business requirements and technology solutions.",
        "You will work closely with potential customers, our Business Development Executive and engineering teams to understand business challenges, demonstrate digital products and recommend suitable technology solutions.",
        "This role is ideal for someone who enjoys combining business analysis, technology, consulting and professional presentations.",
      ],
      responsibilities: [
        "Conduct customer discovery meetings and requirement-gathering sessions.",
        "Understand existing business processes, operational challenges and technology requirements.",
        "Assess existing websites, software platforms and digital business operations.",
        "Deliver engaging product demonstrations and business presentations.",
        "Recommend appropriate technology solutions based on customer needs.",
        "Communicate the business value, benefits and capabilities of our products.",
        "Prepare solution proposals, presentations and supporting documentation.",
        "Support business negotiations and technical discussions.",
        "Collaborate with engineering teams to assess solution feasibility.",
        "Provide product training and technical sales support to external sales partners.",
        "Coordinate the handover of agreed requirements to implementation and customer success teams.",
        "Contribute customer insights to product development and improvement.",
      ],
      requirements: [
        "Degree, diploma or relevant practical experience in Information Technology, Computer Science, Business Analysis, Business Management or a related discipline.",
        "Strong communication, presentation and interpersonal skills.",
        "Ability to explain technical concepts in simple business language.",
        "Understanding of software applications and digital business solutions.",
        "Strong analytical, problem-solving and documentation skills.",
        "Professional communication skills in Sinhala and English.",
      ],
      advantages: [
        "Experience in pre-sales, business analysis, solution consulting or technology sales.",
        "Understanding of ERP, CRM, SaaS and e-commerce platforms.",
        "Familiarity with business process modelling and software requirements.",
        "Experience conducting product demonstrations and preparing commercial proposals.",
      ],
      expectations: [
        "Exposure to different business industries and technology challenges.",
        "Opportunities to participate in strategic technology consulting.",
        "Collaboration with product, engineering and business leadership teams.",
        "Career development opportunities in solution consulting, business analysis and solution architecture.",
      ],
    }),
  },
  {
    id: "creative-digital-marketing-executive",
    title: "Creative & Digital Marketing Executive",
    category: "commercial",
    kind: "employment",
    department: "Marketing & Growth",
    employmentType: "Full-time / Part-time",
    location: DEFAULT_LOCATION,
    summary:
      "Combine visual design, digital marketing and storytelling to build awareness, attract customers and drive measurable business results.",
    sections: jobDescription({
      about: [
        "We are looking for a creative and commercially minded individual who can combine visual design, digital marketing and storytelling to strengthen our brand and support business growth.",
        "You will contribute to the marketing activities of nZO Innovations, our in-house digital products and selected business partners.",
        "This role goes beyond graphic design. We are looking for someone who understands how creative content can generate awareness, attract customers and drive meaningful business results.",
      ],
      responsibilities: [
        "Develop creative social media posts, advertisements and promotional content.",
        "Create short-form videos, reels and digital marketing materials.",
        "Plan and execute digital marketing campaigns.",
        "Maintain consistent brand identities across company and product channels.",
        "Design brochures, presentations, banners and merchandising materials.",
        "Develop marketing materials for internal sales teams and external sales partners.",
        "Support product launches and customer acquisition campaigns.",
        "Assist merchants with website launch campaigns and promotional strategies.",
        "Develop campaigns that convert social media audiences into website customers.",
        "Monitor campaign performance, engagement, website traffic and conversions.",
        "Research market trends, customer behaviour and creative opportunities.",
        "Collaborate with Business Development and Customer Success teams.",
      ],
      requirements: [
        "Relevant education or practical experience in Marketing, Graphic Design, Multimedia, Digital Media or a related discipline.",
        "Strong creative thinking and visual communication skills.",
        "Ability to create professional digital content.",
        "Understanding of social media platforms and digital marketing fundamentals.",
        "Good written and verbal communication skills.",
        "Ability to manage multiple projects and meet deadlines.",
      ],
      advantages: [
        "Experience with Adobe Photoshop, Illustrator, Premiere Pro, Figma or similar tools.",
        "Experience with Meta Business Suite and digital advertising.",
        "Knowledge of SEO, content marketing and website analytics.",
        "Experience in branding, merchandising and video production.",
        "A portfolio demonstrating previous creative or marketing work.",
      ],
      expectations: [
        "Creative ownership across multiple technology products.",
        "Opportunities to work with businesses across different industries.",
        "Exposure to product marketing, growth strategies and brand development.",
        "Opportunities to grow into creative leadership and digital growth roles.",
      ],
    }),
  },
  {
    id: "customer-success-support-executive",
    title: "Customer Success & Support Executive",
    category: "operations",
    kind: "employment",
    department: "Customer Success & Business Operations",
    employmentType: "Full-time",
    location: DEFAULT_LOCATION,
    summary:
      "Help customers onboard, adopt our platforms and achieve their business objectives as their long-term technology partner.",
    sections: jobDescription({
      about: [
        "We are looking for a proactive, customer-focused and business-minded individual to help our customers successfully adopt our technology solutions and achieve their business objectives.",
        "At nZO Innovations, customer success goes beyond answering support requests. We aim to become a long-term technology partner that actively contributes to the growth of our customers.",
        "You will be responsible for customer onboarding, training, relationship management, business growth support and day-to-day customer assistance.",
      ],
      responsibilities: [
        "Coordinate customer onboarding and platform implementation.",
        "Collect business information, branding assets and product details.",
        "Guide customers through platform setup and usage.",
        "Conduct customer training and product orientation sessions.",
        "Manage customer inquiries through calls, email, WhatsApp, social media and support tickets.",
        "Provide first-level application and operational support.",
        "Coordinate technical issues with the engineering team.",
        "Help businesses transition from manual social media sales to structured online selling.",
        "Collaborate with the marketing team on merchant website launch campaigns.",
        "Review customer business analytics, sales performance and platform usage.",
        "Identify opportunities to improve customer adoption and business performance.",
        "Maintain customer relationships and support customer retention.",
        "Identify inactive customers and assist with reactivation.",
        "Collect customer feedback and communicate improvement opportunities to product teams.",
      ],
      requirements: [
        "Degree, diploma or relevant practical experience in Business Management, Information Technology, Marketing or a related discipline.",
        "Excellent communication and customer relationship management skills.",
        "Strong problem-solving abilities and attention to detail.",
        "Ability to understand and explain software applications.",
        "A proactive, patient and professional approach to customer service.",
        "Good communication skills in Sinhala and English.",
      ],
      advantages: [
        "Experience in customer success, customer support, account management or business operations.",
        "Knowledge of e-commerce and digital marketing.",
        "Familiarity with CRM and helpdesk platforms.",
        "Ability to interpret business analytics and reports.",
        "Experience working with small and medium-sized businesses.",
      ],
      expectations: [
        "Opportunities to work directly with business owners and entrepreneurs.",
        "Exposure to technology consulting and digital business transformation.",
        "Experience in customer relationship management and business growth.",
        "Career development opportunities in customer success, account management and business advisory.",
      ],
    }),
  },
  {
    id: "finance-operations-executive",
    title: "Finance & Operations Executive",
    category: "operations",
    kind: "employment",
    department: "Finance & Business Operations",
    employmentType: "Full-time / Part-time",
    location: DEFAULT_LOCATION,
    summary:
      "Support accounting, reconciliations, merchant settlements, financial reporting and day-to-day operations with accuracy and integrity.",
    sections: jobDescription({
      about: [
        "We are looking for a responsible, detail-oriented and trustworthy Finance & Operations Executive to support the financial management and day-to-day business operations of nZO Innovations.",
        "You will be involved in company accounting, payment reconciliation, merchant settlements, financial reporting and operational administration across our technology products and business services.",
        "This position requires a high level of accuracy, confidentiality and professional integrity.",
      ],
      responsibilities: [
        "Maintain accurate company financial records and supporting documentation.",
        "Manage income, expenses, invoices and financial transactions.",
        "Monitor payment gateway transactions and financial records.",
        "Perform payment gateway, bank and platform ledger reconciliations.",
        "Prepare merchant settlement statements and payout batches for independent approval.",
        "Monitor outstanding payments, refunds and reconciliation discrepancies.",
        "Calculate and maintain external sales partner commission records.",
        "Prepare financial reports, revenue reports and expense analyses.",
        "Support budgeting, cash flow planning and cost management.",
        "Maintain customer agreements and business documentation.",
        "Assist with payroll coordination and administrative responsibilities.",
        "Coordinate with banks, accountants, auditors and external service providers.",
        "Support financial compliance, internal controls and audit requirements.",
      ],
      requirements: [
        "Degree, diploma, professional qualification or relevant experience in Accounting, Finance, Business Management or a related discipline.",
        "Strong understanding of accounting and financial management principles.",
        "Proficiency in Microsoft Excel or Google Sheets.",
        "Excellent numerical accuracy and attention to detail.",
        "Ability to manage confidential financial information responsibly.",
        "Strong organizational and communication skills.",
      ],
      advantages: [
        "AAT, CA Sri Lanka, ACCA or CIMA qualifications or studies in progress.",
        "Experience with accounting software and financial reporting.",
        "Knowledge of bank reconciliation and payment gateway operations.",
        "Experience in e-commerce, FinTech or technology-based businesses.",
        "Familiarity with Sri Lankan accounting and business compliance requirements.",
      ],
      expectations: [
        "Exposure to digital business models and technology-driven financial operations.",
        "Opportunities to contribute to financial process development and automation.",
        "Collaboration with business leadership and external financial professionals.",
        "Career development opportunities in finance, commercial operations and financial management.",
      ],
    }),
  },
  {
    id: "authorized-sales-partner",
    title: "Authorized Sales Partner",
    category: "partners",
    kind: "partnership",
    department: "Channel Sales & Business Partnerships",
    employmentType: "Commission-based",
    location: "Sri Lanka · Nationwide",
    tagline: "Independent | Commission-based | Flexible",
    summary:
      "Introduce businesses to our technology products and digital solutions, and earn performance-based commissions through an independent, flexible partnership.",
    sections: [
      {
        heading: "About the Programme",
        paragraphs: [
          "Are you someone who enjoys connecting with people, identifying business opportunities and building professional relationships?",
          "nZO Innovations is looking for ambitious individuals and independent professionals to join our Authorized Sales Partner Programme.",
          "As an Authorized Sales Partner, you will introduce businesses to our innovative technology products and digital solutions, help create new commercial opportunities and earn performance-based commissions from successful business partnerships.",
        ],
      },
      {
        heading: "Your Responsibilities",
        items: [
          "Identify potential customers, including startups, SMEs and established businesses.",
          "Introduce nZO Innovations and its technology products to potential customers.",
          "Explain basic product capabilities and business benefits.",
          "Generate and register qualified business leads.",
          "Arrange customer meetings with our internal sales and solution consulting teams.",
          "Support the customer acquisition and sales process.",
          "Maintain professional relationships with referred businesses.",
          "Provide regular opportunity updates to our Business Development Executive.",
          "Represent nZO Innovations professionally using approved marketing materials.",
        ],
      },
      {
        heading: "Who Can Apply?",
        items: [
          "Sales and marketing professionals.",
          "Freelancers and independent business consultants.",
          "Digital marketers and social media professionals.",
          "Entrepreneurs and individuals with strong business networks.",
          "Individuals interested in technology sales and business development.",
          "University students and graduates with strong communication and networking abilities.",
        ],
      },
      {
        heading: "Requirements",
        items: [
          "Strong interpersonal and communication skills.",
          "Ability to identify potential business opportunities.",
          "Professional attitude, integrity and reliability.",
          "Self-motivation and ability to work independently.",
          "Willingness to learn about our products and business solutions.",
          "Ability to communicate effectively with business owners.",
        ],
        note: "Previous sales experience is an added advantage but is not mandatory.",
      },
      {
        heading: "What We Offer",
        items: [
          "Performance-based commission opportunities.",
          "Flexible working arrangements.",
          "Product training and sales guidance.",
          "Professional marketing and sales materials.",
          "Support from our Business Development and Pre-Sales teams.",
          "Opportunities to build a long-term commercial partnership with nZO Innovations.",
        ],
      },
      {
        heading: "Engagement Model",
        highlight: true,
        paragraphs: [
          "This is an independent, commission-based partnership opportunity rather than a fixed-salary employment position.",
          "Commission eligibility, payment terms and responsibilities will be defined in an individual Sales Partner Agreement. Partners may not collect customer payments, approve unauthorized discounts or enter into agreements on behalf of nZO Innovations.",
        ],
      },
    ],
    closingLine: "Connect Businesses. Create Opportunities. Earn Together.",
  },
];

export function getCareerCategory(id: CareerCategoryId) {
  return CAREER_CATEGORIES.find((category) => category.id === id);
}

export function getCareerOpeningsByCategory() {
  return CAREER_CATEGORIES.map((category) => ({
    ...category,
    openings: CAREER_OPENINGS.filter((opening) => opening.category === category.id),
  })).filter((group) => group.openings.length > 0);
}

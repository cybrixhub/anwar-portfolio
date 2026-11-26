export type ServiceKey = "setup" | "office" | "technology" | "marketing" | "people";

export type ServiceChapter = {
  id: ServiceKey;
  index: string;
  title: string;
  /** Short name used in the ecosystem orbit */
  short: string;
  summary: string;
  capabilities: string[];
  /** What Abdullah does personally */
  advise: string;
  /** What independent specialist partners deliver */
  partners: string;
};

export const services: ServiceChapter[] = [
  {
    id: "setup",
    index: "01",
    title: "Business Setup & Consulting",
    short: "Setup",
    summary: "From the first question to a licensed, operating entity — with a plan you understand before you spend.",
    capabilities: [
      "Company formation guidance",
      "Mainland and Free Zone guidance",
      "Licensing consultation",
      "Business planning",
      "Market research",
      "Office search",
      "Business expansion",
    ],
    advise: "Requirements, jurisdiction options, business planning and the full setup roadmap.",
    partners: "Licensed setup agents handle submissions, licensing and registrations with the authorities.",
  },
  {
    id: "office",
    index: "02",
    title: "Office & Infrastructure",
    short: "Office",
    summary: "A ready-to-work office: the space, the interior and the technology running underneath it.",
    capabilities: [
      "Office space",
      "Interiors and fit-out",
      "Furniture and equipment",
      "CCTV installation",
      "Networking and Wi-Fi",
      "IT hardware",
      "Office technology",
    ],
    advise: "Space requirements, IT planning, budgets, and sequencing alongside licensing and hiring.",
    partners: "Fit-out contractors, furniture suppliers, and IT, CCTV and network installers.",
  },
  {
    id: "technology",
    index: "03",
    title: "Technology & Digital",
    short: "Technology",
    summary: "Websites, CRM and systems chosen for how your business actually works — informed by hands-on implementation.",
    capabilities: [
      "Websites",
      "3D websites",
      "CRM implementation",
      "ERP solutions",
      "Business automation",
      "Software implementation",
      "IT support",
    ],
    advise: "Systems requirements, process design, vendor selection and implementation oversight.",
    partners: "Web developers, CRM and ERP implementers, automation specialists and IT support providers.",
  },
  {
    id: "marketing",
    index: "04",
    title: "Marketing & Growth",
    short: "Marketing",
    summary: "Campaigns wired into your CRM, so every lead is captured, routed and followed up.",
    capabilities: [
      "Digital marketing",
      "Paid advertising — Meta & Google",
      "SEO",
      "Social media",
      "Landing pages",
      "Lead generation",
      "Marketing strategy",
    ],
    advise: "Strategy, channel priorities, budgets and how leads flow into the sales team.",
    partners: "Performance marketers, SEO and social media specialists, and landing page designers.",
  },
  {
    id: "people",
    index: "05",
    title: "People & Sales",
    short: "People",
    summary: "The right people, onboarded and trained, working from a pipeline you can actually see.",
    capabilities: [
      "Recruitment",
      "Sales hiring",
      "Onboarding",
      "Sales training",
      "CRM-based sales management",
      "Sales pipeline coordination",
    ],
    advise: "Role definitions, commission structures, CRM sales processes and pipeline reviews.",
    partners: "Recruitment specialists and sales trainers, coordinated against your hiring plan.",
  },
];

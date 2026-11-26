/** Source: "From Idea to Revenue — 10-step business setup flow in the UAE" (Business_Setup_Flow.pdf) */

export type JourneyIcon =
  | "research"
  | "strategy"
  | "licensing"
  | "registration"
  | "office"
  | "infrastructure"
  | "hiring"
  | "marketing"
  | "training"
  | "sales";

export type JourneyStep = {
  n: number;
  short: string;
  title: string;
  phase: string;
  body: string;
  deliverable: string;
  icon: JourneyIcon;
};

export const journey: JourneyStep[] = [
  { n: 1, short: "Research", title: "Research & Development", phase: "Foundation", icon: "research",
    body: "Market, competitor and demand analysis, with pricing benchmarks.", deliverable: "Feasibility report" },
  { n: 2, short: "Strategy", title: "Planning & Strategy", phase: "Foundation", icon: "strategy",
    body: "Business model, budget, revenue targets, go-to-market and a 12-month roadmap.", deliverable: "Business plan" },
  { n: 3, short: "Licensing", title: "Licensing", phase: "Legal & Compliance", icon: "licensing",
    body: "Jurisdiction (mainland or free zone), activity, legal structure, trade name and license issuance.", deliverable: "Trade license" },
  { n: 4, short: "Registration", title: "Registrations", phase: "Legal & Compliance", icon: "registration",
    body: "Corporate tax, VAT, bank account, establishment card, visas, Emirates ID and WPS.", deliverable: "Compliant, operational entity" },
  { n: 5, short: "Office", title: "Office Search", phase: "Physical & Digital Base", icon: "office",
    body: "Shortlist by budget, location and license; negotiate and sign the Ejari / lease.", deliverable: "Signed lease" },
  { n: 6, short: "Infrastructure", title: "Office Setup", phase: "Physical & Digital Base", icon: "infrastructure",
    body: "Fit-out, furniture, IT, telephony and signage — with branding, website and CRM in parallel.", deliverable: "Ready office + brand + CRM" },
  { n: 7, short: "Hiring", title: "Team Hiring", phase: "People & Market Readiness", icon: "hiring",
    body: "Define roles and commission structure; recruit, onboard and issue contracts.", deliverable: "Onboarded sales team" },
  { n: 8, short: "Marketing", title: "Campaign Setup", phase: "People & Market Readiness", icon: "marketing",
    body: "Meta and Google campaigns, landing pages, lead forms, CRM integration and lead routing.", deliverable: "Live lead pipeline" },
  { n: 9, short: "Training", title: "Team Training", phase: "Launch & Growth", icon: "training",
    body: "Product knowledge, scripts, CRM usage, objection handling and role-plays.", deliverable: "Market-ready team" },
  { n: 10, short: "Sales", title: "Sales Execution", phase: "Launch & Growth", icon: "sales",
    body: "Launch, lead follow-up, pipeline tracking, weekly KPI reviews and optimisation.", deliverable: "Revenue + monthly reviews" },
];

export const journeyNote =
  "Parallel tracks save time: licensing runs alongside branding and the website, fit-out alongside hiring — so you go live with CRM and campaigns ready.";

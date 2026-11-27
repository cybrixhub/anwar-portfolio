/** Source: service catalogue, PDF page 4 ("Proposed service catalogue") */

export type ServiceKey = "setup" | "office" | "marketing" | "people" | "support";

export type ServiceItem = { title: string; description: string };

export type ServiceChapter = {
  id: ServiceKey;
  index: string;
  title: string;
  /** Short name used in the ecosystem orbit */
  short: string;
  summary: string;
  items: ServiceItem[];
  /** What Abdullah does personally */
  advise: string;
  /** What independent specialists deliver */
  partners: string;
};

export const services: ServiceChapter[] = [
  {
    id: "setup",
    index: "01",
    title: "Business Setup",
    short: "Setup",
    summary: "Start your business in Dubai — from the first plan to a licensed company with the essentials in place.",
    items: [
      {
        title: "Business Planning & Consultancy",
        description: "Get practical guidance to plan your business, understand your options, and identify the steps and specialists you need.",
      },
      {
        title: "Dubai Arrival & Market Exploration",
        description: "Get assistance coordinating airport reception, accommodation, company visits, and opportunities to explore the market before making decisions.",
      },
      {
        title: "Company Formation & Licensing",
        description: "Get connected with specialists who can guide you through company registration, licensing, and essential documentation.",
      },
      {
        title: "Visa & PRO Services",
        description: "Find professional support for visa applications, documentation, and administrative procedures in Dubai.",
      },
      {
        title: "Bank Account Application Assistance",
        description: "Receive guidance and coordination throughout the bank account application process, subject to the bank's approval.",
      },
    ],
    advise: "Business planning, your options, the setup roadmap, and coordination of arrival, visits and introductions.",
    partners: "Company formation, licensing, visa and PRO specialists handle registrations and documentation. Banks and authorities make their own decisions.",
  },
  {
    id: "office",
    index: "02",
    title: "Office & Infrastructure",
    short: "Office",
    summary: "Build your business infrastructure — the space, the brand and the systems your team works with every day.",
    items: [
      { title: "Offices, Interiors & Furnishing", description: "Find suitable office space and coordinate interior design, furnishing, and fit-out services." },
      { title: "Security & Monitoring Systems", description: "Connect with providers for security cameras and monitoring systems suited to your workplace." },
      { title: "Branding & Business Materials", description: "Coordinate branding, business cards, brochures, flyers, and printed materials for your company." },
      {
        title: "Networking & IT Infrastructure",
        description: "Coordinate networking, Wi-Fi, IT hardware and the equipment your team needs to work from day one.",
      },
      { title: "Website Development", description: "Work with specialists to create a professional website tailored to your business needs." },
      { title: "CRM & Business Systems", description: "Get support selecting and implementing systems to organize customer information, leads, and sales processes." },
    ],
    advise: "Requirements, budgets and sequencing — plus hands-on business systems experience when choosing a CRM.",
    partners: "Brokers, fit-out and furniture providers, security installers, designers, printers, web developers and CRM implementers.",
  },
  {
    id: "marketing",
    index: "03",
    title: "Marketing & Growth",
    short: "Marketing",
    summary: "Attract customers — and find out what is slowing the business down.",
    items: [
      { title: "Digital Marketing & Advertising", description: "Plan and coordinate online campaigns with specialists to help your business reach potential customers." },
      { title: "Lead Generation", description: "Explore in-house or outsourced lead generation solutions to help your sales team connect with potential customers." },
      {
        title: "Campaign Coordination",
        description: "Keep campaign specialists, landing pages, lead forms and your CRM working to one plan, with one contact following up on the agreed work.",
      },
      { title: "Business Growth & Problem Solving", description: "Identify what's slowing your business down and coordinate specialists to help address those challenges." },
    ],
    advise: "Priorities, budgets and how leads flow from campaigns into the sales team.",
    partners: "Digital marketers, advertising and lead generation specialists run the campaigns.",
  },
  {
    id: "people",
    index: "04",
    title: "Team & Sales",
    short: "Team",
    summary: "Build your team and improve how sales work — from the first hire to a structured sales department.",
    items: [
      { title: "Recruitment & Hiring", description: "Get assistance with job campaigns, CV screening, interviews, and selecting people for your business." },
      { title: "Sales Team Training", description: "Prepare your staff to handle leads, follow sales processes, and communicate with potential customers." },
      {
        title: "Sales Department Setup",
        description: "Get help organizing your sales department, defining responsibilities, and putting clearer commercial processes in place.",
      },
      { title: "Sales Outsourcing", description: "Access external sales support and potential deal-closing assistance based on your business needs and agreed scope." },
    ],
    advise: "Roles, responsibilities and sales processes — and how the team uses the CRM.",
    partners: "Recruitment specialists, sales trainers and external sales teams, within the agreed scope.",
  },
  {
    id: "support",
    index: "05",
    title: "Additional Business Support",
    short: "Support",
    summary: "One contact, flexible support — for property needs, ongoing coordination or a single service.",
    items: [
      {
        title: "Real Estate & Property Services",
        description: "Access broker connections and support coordinating property-related services, including cleaning and operational needs.",
      },
      {
        title: "Dedicated Specialist Coordination",
        description: "Work with one main contact who helps connect providers, coordinate responsibilities, track commitments, and follow up when issues arise.",
      },
      {
        title: "Complete System Handover",
        description: "After six months, the complete business system — processes, tools and a trained team — is handed over to the CEO to run.",
      },
      {
        title: "Flexible Consultancy Support",
        description: "Choose assistance for a single service or a broader engagement covering several stages of your business, depending on your needs.",
      },
    ],
    advise: "This is Abdullah's core role: one main contact who coordinates responsibilities and follows up.",
    partners: "Brokers and property-service providers deliver their own services.",
  },
];

export const catalogueNote = "Proposed service catalogue. Availability and responsibilities are confirmed when the scope is agreed.";

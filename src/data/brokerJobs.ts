/**
 * Broker careers (/careers).
 *
 * These are ROLE PROFILES — the kinds of positions RERA-registered brokerages hire for — not adverts from a
 * named company. Edit, add or remove entries freely: filters, counts and the application form all read from
 * this file. Keep packages as structures ("Commission-based"); exact splits are confirmed by the brokerage.
 */

export type JobCategory = { id: string; label: string; blurb: string };

export const jobCategories: JobCategory[] = [
  { id: "offplan", label: "Off-plan sales", blurb: "Launches and payment plans with developers" },
  { id: "secondary", label: "Secondary sales", blurb: "Ready homes, resale and mortgage buyers" },
  { id: "leasing", label: "Leasing", blurb: "Tenancies, renewals and Ejari" },
  { id: "commercial", label: "Commercial", blurb: "Offices, retail and warehouses" },
  { id: "luxury", label: "Luxury & prime", blurb: "Villas, penthouses and private clients" },
  { id: "management", label: "Property management", blurb: "Landlords, portfolios and maintenance" },
  { id: "leadership", label: "Team leadership", blurb: "Lead, coach and grow a sales desk" },
  { id: "support", label: "Listings & support", blurb: "Listings, marketing and back office" },
  { id: "entry", label: "Entry level", blurb: "Start your broker career with training" },
];

export const experienceLevels = ["New to real estate", "1–2 years", "3–5 years", "5+ years"] as const;
export const employmentTypes = ["Full-time", "Full-time or freelance"] as const;

export const dubaiAreas = [
  "Downtown Dubai",
  "Business Bay",
  "Dubai Marina",
  "Palm Jumeirah",
  "JLT",
  "JVC",
  "Dubai Hills Estate",
  "Dubai Creek Harbour",
  "DIFC",
  "Emirates Hills",
  "Arabian Ranches",
  "Dubai-wide",
] as const;

export type BrokerJob = {
  id: string;
  title: string;
  category: string;
  areas: string[];
  experience: (typeof experienceLevels)[number];
  type: (typeof employmentTypes)[number];
  /** Package structure only — the brokerage confirms the details */
  package: string;
  brn: "BRN required" | "BRN or in training" | "Training supported";
  languages: string[];
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export const brokerJobs: BrokerJob[] = [
  {
    id: "off-plan-sales-broker",
    title: "Off-Plan Sales Broker",
    category: "offplan",
    areas: ["Dubai Creek Harbour", "Dubai Hills Estate", "Business Bay"],
    experience: "1–2 years",
    type: "Full-time",
    package: "Commission-based",
    brn: "BRN or in training",
    languages: ["English", "Arabic, Russian or Hindi a plus"],
    summary: "Represent new launches from Dubai developers, explain payment plans and guide investors from expression of interest to SPA.",
    responsibilities: [
      "Present off-plan projects, floor plans and payment plans to local and overseas investors",
      "Attend launches and handle EOIs, bookings and reservation paperwork",
      "Follow up leads from the brokerage's campaigns and your own network",
      "Coordinate with developer sales teams through to the SPA and Oqood registration",
    ],
    requirements: [
      "Active RERA BRN, or enrolled in the DREI broker course",
      "Confident presenting numbers: ROI, rental yield and payment milestones",
      "UAE residence visa or able to obtain one",
      "Valid UAE driving licence preferred",
    ],
  },
  {
    id: "secondary-sales-broker",
    title: "Secondary Market Sales Broker",
    category: "secondary",
    areas: ["Dubai Marina", "JLT", "JVC"],
    experience: "1–2 years",
    type: "Full-time",
    package: "Commission-based",
    brn: "BRN required",
    languages: ["English"],
    summary: "List and sell ready apartments and villas, working with sellers, buyers and mortgage advisers through to transfer at the trustee office.",
    responsibilities: [
      "Win listings and agree Form A with sellers",
      "Run viewings, negotiate offers and prepare Form F (MOU)",
      "Work with mortgage advisers and conveyancers on cash and finance deals",
      "Manage the transfer appointment and NOC from the developer",
    ],
    requirements: [
      "Active RERA BRN",
      "Good knowledge of your community's buildings, prices and service charges",
      "Strong negotiation and follow-up habits",
      "UAE driving licence",
    ],
  },
  {
    id: "leasing-consultant",
    title: "Leasing Consultant",
    category: "leasing",
    areas: ["JVC", "Downtown Dubai", "Business Bay"],
    experience: "New to real estate",
    type: "Full-time",
    package: "Commission-based",
    brn: "Training supported",
    languages: ["English"],
    summary: "Match tenants with apartments and villas, handle viewings and paperwork, and keep landlords informed through the tenancy.",
    responsibilities: [
      "Advertise rental listings and respond quickly to enquiries",
      "Run viewings and negotiate rent, cheques and move-in dates",
      "Prepare tenancy contracts and register them on Ejari",
      "Handle renewals using the RERA rental index",
    ],
    requirements: [
      "Willing to complete the DREI course and obtain a BRN",
      "Organised, responsive and comfortable on the phone",
      "UAE residence visa or able to obtain one",
    ],
  },
  {
    id: "commercial-property-broker",
    title: "Commercial Property Broker",
    category: "commercial",
    areas: ["Business Bay", "DIFC", "JLT"],
    experience: "3–5 years",
    type: "Full-time",
    package: "Commission-based",
    brn: "BRN required",
    languages: ["English", "Arabic a plus"],
    summary: "Lease and sell offices, retail units and warehouses to companies setting up or expanding in Dubai.",
    responsibilities: [
      "Advise companies on locations, fit-out condition and licensing needs",
      "Source and compare offices, shops and warehouses across free zones and mainland",
      "Negotiate commercial leases and sale terms",
      "Build relationships with landlords and business-setup partners",
    ],
    requirements: [
      "Active RERA BRN and commercial leasing experience",
      "Understanding of free zone versus mainland requirements",
      "Professional presentation and written English",
    ],
  },
  {
    id: "luxury-prime-broker",
    title: "Luxury & Prime Property Broker",
    category: "luxury",
    areas: ["Palm Jumeirah", "Emirates Hills", "Downtown Dubai"],
    experience: "5+ years",
    type: "Full-time",
    package: "Commission-based",
    brn: "BRN required",
    languages: ["English", "Second language a strong plus"],
    summary: "Advise private clients on villas, penthouses and branded residences, with discretion and a high standard of service.",
    responsibilities: [
      "Source prime listings and off-market opportunities",
      "Host private viewings and handle high-value negotiations",
      "Prepare market reports and comparables for clients",
      "Work alongside family offices, lawyers and wealth managers",
    ],
    requirements: [
      "Active RERA BRN with a record in the prime segment",
      "Excellent client care and confidentiality",
      "Strong network across Dubai's prime communities",
    ],
  },
  {
    id: "property-manager",
    title: "Property Manager",
    category: "management",
    areas: ["Dubai-wide"],
    experience: "3–5 years",
    type: "Full-time",
    package: "Salary",
    brn: "BRN or in training",
    languages: ["English"],
    summary: "Look after landlords' portfolios: tenants, rent collection, maintenance and renewals.",
    responsibilities: [
      "Onboard landlords and their units",
      "Manage rent collection, cheques and statements",
      "Coordinate maintenance and contractors",
      "Handle renewals, notices and move-in and move-out inspections",
    ],
    requirements: [
      "Property management experience in Dubai",
      "Working knowledge of Ejari and Dubai tenancy law",
      "Organised, with clear reporting habits",
    ],
  },
  {
    id: "sales-team-leader",
    title: "Sales Team Leader",
    category: "leadership",
    areas: ["Downtown Dubai", "Business Bay"],
    experience: "5+ years",
    type: "Full-time",
    package: "Base + commission",
    brn: "BRN required",
    languages: ["English"],
    summary: "Lead a desk of brokers: recruit, coach and run the pipeline while still closing deals yourself.",
    responsibilities: [
      "Recruit, onboard and coach brokers",
      "Set targets, run pipeline reviews and daily stand-ups",
      "Support the team on complex negotiations",
      "Keep the desk compliant with RERA advertising rules",
    ],
    requirements: [
      "Active RERA BRN and a proven sales record in Dubai",
      "Experience leading or mentoring brokers",
      "Comfortable with a CRM and reporting",
    ],
  },
  {
    id: "listings-marketing-coordinator",
    title: "Listings & Marketing Coordinator",
    category: "support",
    areas: ["Dubai-wide"],
    experience: "1–2 years",
    type: "Full-time",
    package: "Salary",
    brn: "Training supported",
    languages: ["English"],
    summary: "Keep listings accurate and compliant across the portals and support brokers with marketing.",
    responsibilities: [
      "Upload and update listings with photos, floor plans and permit numbers",
      "Keep listings compliant with Trakheesi advertising permits",
      "Prepare brochures, social posts and campaign reports",
      "Support brokers with CRM and admin tasks",
    ],
    requirements: [
      "Experience with property portals or digital marketing",
      "Detail-oriented and organised",
      "Good written English",
    ],
  },
  {
    id: "trainee-broker",
    title: "Trainee Real Estate Broker",
    category: "entry",
    areas: ["Dubai Marina", "JVC"],
    experience: "New to real estate",
    type: "Full-time or freelance",
    package: "Commission-based",
    brn: "Training supported",
    languages: ["English"],
    summary: "Start your real estate career: learn the market, complete your broker certification and close your first deals with support.",
    responsibilities: [
      "Learn the market, communities and the transaction process",
      "Complete the DREI course and RERA exam",
      "Shadow senior brokers on viewings and negotiations",
      "Build your own client base with the brokerage's support",
    ],
    requirements: [
      "Motivated, presentable and good with people",
      "UAE residence visa or able to obtain one",
      "Willing to work towards a BRN",
    ],
  },
];

/** The route into broking in Dubai (requirements can change — always check with DLD and RERA) */
export const brokerPath = [
  {
    title: "Complete the broker course",
    body: "Take the certified real estate broker training through the Dubai Real Estate Institute (DREI).",
  },
  {
    title: "Pass the RERA exam",
    body: "Sit and pass the broker exam to show you know Dubai's real estate laws and procedures.",
  },
  {
    title: "Join a registered brokerage",
    body: "Your broker card is issued under a brokerage with an Office Registration Number (ORN).",
  },
  {
    title: "Get your BRN card",
    body: "Once registered with DLD you receive a Broker Registration Number — required to advertise and close deals.",
  },
];

/** Self-check on the careers page; nothing is sent anywhere */
export const readinessChecks = [
  "I hold a UAE residence visa, or can get one",
  "I have, or am working towards, a RERA BRN",
  "I know at least one Dubai community well",
  "I am comfortable with cold calls and follow-ups",
  "I have a valid UAE driving licence",
  "I can explain off-plan payment plans and yields",
];

export const brnStatuses = ["I have an active BRN", "In DREI training or exam booked", "Not yet"] as const;
export const visaStatuses = ["UAE residence visa", "Outside the UAE / visit visa", "Need visa sponsorship"] as const;
export const hiringSizes = ["1 broker", "2–5 brokers", "6–10 brokers", "More than 10"] as const;

export const careerFaqs = [
  {
    q: "Do I need a BRN to apply?",
    a: "No. Several roles accept brokers who are in DREI training or ready to start it, and entry-level roles support you through the process. Each role shows what it needs.",
  },
  {
    q: "How are brokers paid in Dubai?",
    a: "Most sales and leasing roles are commission-based, some include a base salary, and support and management roles are usually salaried. The exact package is confirmed by the hiring brokerage before you commit.",
  },
  {
    q: "What happens after I apply?",
    a: "Your application is reviewed and, if there's a fit, you're introduced to suitable brokerages from Abdullah's real estate network for an interview.",
  },
  {
    q: "Can I apply from outside the UAE?",
    a: "Yes — select your visa status in the form. Some brokerages support visas; others need you to arrange your own.",
  },
  {
    q: "I'm a brokerage. How do I find brokers?",
    a: "Use the employer form below with the roles you need. Abdullah's team will get back to you to understand your requirements.",
  },
];

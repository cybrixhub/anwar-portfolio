/** Primary site navigation (real routes, not homepage anchors) */
export type NavItem = { label: string; href: string; note: string };

export const navigation: NavItem[] = [
  { label: "Home", href: "/", note: "Every business, every step" },
  { label: "About", href: "/about", note: "Meet Abdullah" },
  { label: "Services", href: "/services", note: "The full service catalogue" },
  { label: "How It Works", href: "/how-it-works", note: "Five simple steps" },
  { label: "Webinars", href: "/webinars", note: "Free educational sessions" },
  { label: "FAQ", href: "/faq", note: "Straight answers" },
];

export const consultationLink = { label: "Book a Consultation", href: "/contact" };

/* ---------- Home: the moving-parts story ---------- */

export type StoryBeat = { kicker: string; title: string; body: string };

export const storyBeats: StoryBeat[] = [
  {
    kicker: "The reality",
    title: "Every business has a hundred moving parts.",
    body: "Licensing. Office. Technology. Team. Marketing. Sales. Operations. Each one needs a different specialist — and each one moves at its own pace.",
  },
  {
    kicker: "The cost",
    title: "Spend less time chasing providers.",
    body: "You hire one company for licensing, another for marketing and another for hiring. When work is late or falls short, your costs rise, your plans stall and your trust fades.",
  },
  {
    kicker: "The shift",
    title: "Until one contact coordinates it all.",
    body: "One person who understands your needs, connects you with the right specialists and takes responsibility for coordinating the work you agree on.",
  },
];

export type MovingPart = {
  label: string;
  /** Scattered position, % of the stage */
  from: [number, number];
  /** Friction note shown while the parts are disconnected */
  friction?: string;
};

// Each part starts in its own sector of the stage and travels a short path to its slot on the ring,
// so labels never cross over each other during the animation.
export const movingParts: MovingPart[] = [
  { label: "Office", from: [62, 5], friction: "Lease still unsigned" },
  { label: "Technology", from: [84, 19] },
  { label: "Team", from: [84, 43], friction: "Two hires fell through" },
  { label: "Marketing", from: [76, 95] },
  { label: "Sales", from: [22, 93], friction: "Leads not followed up" },
  { label: "Licensing", from: [15, 42] },
  { label: "Operations", from: [30, 14], friction: "No reply since Tuesday" },
];

/* ---------- Accountability loop ---------- */

export type LoopStep = { title: string; body: string };

export const networkLoop: LoopStep[] = [
  { title: "Client requirement", body: "A clear brief: scope, budget, timing and what success looks like." },
  { title: "Specialist introduction", body: "Introductions matched to the needs of each project." },
  { title: "Delivery", body: "Each specialist handles their assigned work; agreed commitments are followed up." },
  { title: "Client feedback", body: "An honest review of how the work went against what was agreed." },
  { title: "Better recommendations", body: "Experience with each provider informs the next introduction." },
];

/* ---------- About ---------- */

export type AboutChapter = { numeral: string; title: string; body: string };

export const aboutChapters: AboutChapter[] = [
  {
    numeral: "I",
    title: "Arriving in Dubai",
    body: "Abdullah came to Dubai from abroad to work in technology and business development, so he knows how difficult it can be to find your way in a new market.",
  },
  {
    numeral: "II",
    title: "Three years inside businesses",
    body: "Over the past three years he has worked in technology, business services and real estate — inside owners' businesses, alongside their teams.",
  },
  {
    numeral: "III",
    title: "500+ real-estate companies",
    body: "He has worked with more than 500 real-estate companies and businesses across e-commerce, shipping and logistics, healthcare and medical, food and beverages, watches and perfumery, and fashion and design — directly with owners and their teams.",
  },
  {
    numeral: "IV",
    title: "Problems beyond his role",
    body: "As he met local business owners, he heard about unreliable providers, wasted time and broken promises. Those stories shaped an idea for a different kind of consultancy.",
  },
];

/* ---------- How it works (PDF page 5) ---------- */

export type ProcessStep = { n: string; title: string; body: string; detail: string };

export const processSteps: ProcessStep[] = [
  {
    n: "01",
    title: "Tell Us What You Need",
    body: "Book a consultation with Abdullah and tell us about your business, your goals, and the challenges you're facing.",
    detail: "Starting from zero or already operating — the conversation begins with where you are today.",
  },
  {
    n: "02",
    title: "Get a Clear Plan",
    body: "We'll review your needs, priorities, and budget to identify the services and specialists that could help you move forward.",
    detail: "You see the priorities and the likely specialists before deciding anything.",
  },
  {
    n: "03",
    title: "Choose Your Support",
    body: "Whether you need one service or complete business support, we'll help define the right scope, specialists, and responsibilities for your project.",
    detail: "Scope, responsibilities and third-party costs are agreed up front.",
  },
  {
    n: "04",
    title: "Let Us Coordinate the Work",
    body: "Our specialists handle their assigned tasks while Abdullah coordinates the work, follows up on commitments, and helps address any issues.",
    detail: "One main contact across providers — so you are not the one chasing updates.",
  },
  {
    n: "05",
    title: "Stay Focused on Your Business",
    body: "Review progress, make informed decisions, and focus on running your business while we help coordinate the next steps.",
    detail: "More time for customers, partners and decisions that move the business.",
  },
];

/* ---------- Comparison (PDF page 6) ---------- */

export const comparisonColumns = ["Abdullah Consultancy", "Separate agencies", "Independent freelancers", "Do it yourself"];

export const comparisonRows: { label: string; values: [boolean, boolean, boolean, boolean] }[] = [
  { label: "One main contact across different services", values: [true, false, false, false] },
  { label: "Help finding specialists across different fields", values: [true, false, false, false] },
  { label: "Coordination between multiple service providers", values: [true, false, false, false] },
  { label: "Follow-up on agreed work across suppliers", values: [true, false, false, false] },
  { label: "Support for both company setup and business growth", values: [true, true, true, true] },
  { label: "Option to start with a single service", values: [true, true, true, true] },
  { label: "Less need to personally manage every provider", values: [true, false, false, false] },
];

export const comparisonNote =
  "Comparison based on the proposed coordinated consultancy model versus independently managed providers. Other companies may offer similar coordination. Services and responsibilities are subject to the agreed scope.";

/* ---------- FAQ (PDF page 9) ---------- */

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Can you help me start a business in Dubai if I'm not living there yet?",
    a: "Yes. We can guide you through your options and connect you with specialists for company formation, licensing, visas, and other setup needs, even before you arrive in Dubai.",
  },
  {
    q: "What if I already have a business in Dubai but I'm struggling to grow?",
    a: "You don't need to start from scratch. We can review what's holding your business back and help you find specialists for marketing, lead generation, recruitment, CRM systems, and sales.",
  },
  {
    q: "Do I need to hire you for everything, or can I choose just one service?",
    a: "You can start with a single service or explore broader business support. We'll discuss your needs and help define the scope that makes sense for your business.",
  },
  {
    q: "What makes your consultancy different from hiring multiple agencies?",
    a: "Instead of finding and coordinating every provider yourself, you have one main point of contact. Abdullah helps you connect with specialists, coordinates agreed services, and follows up on their progress.",
  },
  {
    q: "Does Abdullah personally handle every service?",
    a: "No. Abdullah works with specialists in different fields. Each specialist handles their area of work, while Abdullah helps coordinate the process, monitor commitments, and address issues.",
  },
  {
    q: "How do I know I can trust the specialists you recommend?",
    a: "Abdullah draws on his experience working with businesses and service providers in Dubai. He considers the needs of each project when connecting clients with specialists and helps follow up on the agreed work.",
  },
  {
    q: "What happens if a service provider doesn't deliver as agreed?",
    a: "Abdullah helps review the issue, communicate with the provider, and coordinate the next steps. Each specialist remains responsible for their own work, with responsibilities clarified as part of the agreed service scope.",
  },
  {
    q: "Can you guarantee visa approvals, bank accounts, or business results?",
    a: "No consultancy can control decisions made by banks or government authorities. We help coordinate the relevant services and processes, but approvals, sales, and financial results cannot be guaranteed.",
  },
  {
    q: "How much does your consultancy cost?",
    a: "Pricing depends on your business needs, the services involved, and the scope of support. During your consultation, we'll discuss the expected budget and any additional costs from third-party specialists before you decide how to proceed.",
  },
  {
    q: "How do I get started?",
    a: "Simply book a consultation with Abdullah. Tell us about your business, your goals, and the challenges you're facing. We'll discuss your options and identify the next steps that could help you move forward.",
  },
];

/* ---------- Home: the coordinated journey (orbit) ---------- */

export type OrbitNode = { id: string; index: string; short: string; title: string; summary: string; items: string[] };

/** The eight core services shown around Abdullah in "One coordinated journey". */
export const journeyServices: OrbitNode[] = [
  {
    id: "research",
    index: "01",
    short: "Research",
    title: "Research & Planning",
    summary: "Understand the market and plan the business before money is spent.",
    items: ["Market and competitor research", "Business planning and consultancy", "Budget and priorities", "A clear roadmap for the next steps"],
  },
  {
    id: "licensing",
    index: "02",
    short: "Licensing",
    title: "Visa & Licensing",
    summary: "Company formation, licensing and visas, handled by the right specialists.",
    items: ["Company formation and licensing", "Visa applications", "PRO services and documentation", "Bank account application assistance"],
  },
  {
    id: "office",
    index: "03",
    short: "Office",
    title: "Office Setup",
    summary: "A ready-to-work office, with interior and furnishing coordinated end to end.",
    items: ["Office space search", "Interior design", "Furnishing", "Fit-out coordination"],
  },
  {
    id: "it",
    index: "04",
    short: "IT",
    title: "Networking & IT Infrastructure",
    summary: "The network and equipment your team relies on every day.",
    items: ["Networking and Wi-Fi", "IT hardware and equipment", "Security and monitoring systems", "Telephony"],
  },
  {
    id: "software",
    index: "05",
    short: "Software",
    title: "Software Implementation",
    summary: "The systems that run the business — set up and connected.",
    items: ["Website", "CRM", "Online branding setup", "Business systems"],
  },
  {
    id: "marketing",
    index: "06",
    short: "Marketing",
    title: "Lead Generation & Marketing",
    summary: "Campaigns that bring in leads and route them straight to your team.",
    items: ["Digital marketing and advertising", "Lead generation", "Landing pages and lead forms", "CRM integration"],
  },
  {
    id: "team",
    index: "07",
    short: "Team",
    title: "Staff Hiring & Training",
    summary: "The right staff hired, onboarded and trained to work your way.",
    items: ["Recruitment and hiring", "Onboarding", "Sales team training", "CRM and sales processes"],
  },
  {
    id: "handover",
    index: "08",
    short: "Handover",
    title: "Complete System Handover",
    summary: "After six months, the complete system is handed over to the CEO.",
    items: ["Processes and systems in place", "Team trained and operating", "Complete handover to the CEO"],
  },
];

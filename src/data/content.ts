export type NavItem = { label: string; href: string };

/** Sections that appear in the menu and the live section indicator */
export const navigation: NavItem[] = [
  { label: "The Problem", href: "#moving-parts" },
  { label: "The Approach", href: "#approach" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "The Journey", href: "#journey" },
  { label: "The Network", href: "#network" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export type StoryBeat = { kicker: string; title: string; body: string };

export const storyBeats: StoryBeat[] = [
  {
    kicker: "The reality",
    title: "Every business has a hundred moving parts.",
    body: "Office. Technology. People. Marketing. Sales. Infrastructure. Operations. Each one needs a different specialist — and each one moves at its own pace.",
  },
  {
    kicker: "The cost",
    title: "And every specialist is another relationship to manage.",
    body: "Another vendor to brief. Another deadline that slips. Another proposal that promised more than it delivered. Before long, you are managing the people you hired to help.",
  },
  {
    kicker: "The shift",
    title: "Until one person holds it all together.",
    body: "One contact who understands the whole business, brings in the right specialists and keeps every commitment moving — so the parts finally work as one.",
  },
];

export type MovingPart = {
  label: string;
  /** Scattered position, % of the stage */
  from: [number, number];
  /** Friction note shown while the parts are disconnected */
  friction?: string;
};

export const movingParts: MovingPart[] = [
  { label: "Office", from: [12, 14], friction: "Lease still unsigned" },
  { label: "Technology", from: [78, 10] },
  { label: "People", from: [88, 48], friction: "Two hires fell through" },
  { label: "Marketing", from: [70, 86] },
  { label: "Sales", from: [24, 88], friction: "Leads not followed up" },
  { label: "Infrastructure", from: [18, 50] },
  { label: "Operations", from: [46, 4], friction: "No reply since Tuesday" },
];

export type LoopStep = { title: string; body: string };

export const networkLoop: LoopStep[] = [
  { title: "Client requirement", body: "A clear brief: scope, budget, timing and what success looks like." },
  { title: "Specialist introduction", body: "Introductions matched to the brief — chosen for fit, not commission." },
  { title: "Delivery", body: "Commitments tracked and followed up until the agreed work is done." },
  { title: "Client feedback", body: "An honest review of how the provider performed against what was agreed." },
  { title: "Better recommendations", body: "That feedback decides who is introduced to the next client." },
];

export type AboutChapter = { numeral: string; title: string; body: string };

export const aboutChapters: AboutChapter[] = [
  {
    numeral: "I",
    title: "Inside the businesses",
    body: "For around three years Abdullah worked closely with business owners and their teams across Dubai — in their offices, inside their workflows, watching how decisions actually get made.",
  },
  {
    numeral: "II",
    title: "Systems at scale",
    body: "Through his previous work with REM, he helped implement business systems for more than 500 real-estate companies. Owners, sales teams, operations staff: he worked with all of them directly.",
  },
  {
    numeral: "III",
    title: "The questions behind the software",
    body: "The conversations kept widening. Who can I trust with marketing? With hiring? With the website, the CRM, the office? Even experienced owners struggled to find reliable people.",
  },
  {
    numeral: "IV",
    title: "A network, earned",
    body: "Working alongside specialist providers, he saw who delivered and who didn't. Those relationships, shaped by real client feedback, became the network behind a new kind of consultancy.",
  },
];

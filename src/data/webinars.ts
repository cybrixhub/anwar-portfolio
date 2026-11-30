import type { StaticImageData } from "next/image";
import officePortrait from "../../public/images/abdullah-portrait-office.jpg";
import smilePortrait from "../../public/images/abdullah-portrait-smile.jpg";
export { businessStages } from "./webinarOptions";

/**
 * CONFIGURATION POINT — webinar logistics.
 * Leave a value as null until it is confirmed; the site shows "To be announced" instead of inventing details.
 */
export type WebinarSchedule = {
  date: string | null; // e.g. "Thursday, 15 January 2027"
  time: string | null; // e.g. "7:00 PM GST"
  duration: string | null; // e.g. "60 minutes"
  format: string | null; // e.g. "Online via Zoom" or a venue
  price: string | null; // confirmed fee
  seats: string | null; // e.g. "Limited to 50 attendees"
  deadline: string | null; // registration deadline
};

export type Webinar = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  theme: "forest" | "copper";
  portrait: StaticImageData;
  portraitAlt: string;
  intro: string;
  objectives: string[];
  audience: string[];
  topics: { title: string; body: string }[];
  disclaimer: string;
  schedule: WebinarSchedule;
};

const tba: WebinarSchedule = { date: null, time: null, duration: null, format: null, price: null, seats: null, deadline: null };

export const webinars: Webinar[] = [
  {
    slug: "how-to-start-business-in-dubai",
    number: "01",
    title: "How to Start Business in Dubai",
    shortTitle: "Start a Business in Dubai",
    theme: "forest",
    portrait: officePortrait,
    portraitAlt: "Abdullah Anwaar, presenter of How to Start Business in Dubai",
    intro:
      "An informative session for anyone planning a company in Dubai. Abdullah walks through the journey from understanding your requirements to preparing your team for sales — and where specialists fit in along the way.",
    objectives: [
      "Understand what your business actually needs before you spend",
      "See how a practical business plan shapes every later decision",
      "Learn the main company formation and licensing options to discuss with specialists",
      "Know what visa, PRO and bank account processes involve — and what is outside anyone's control",
      "Plan the order of office, infrastructure, hiring and marketing work",
    ],
    audience: [
      "Founders planning to start a company in Dubai",
      "Entrepreneurs still living abroad and exploring the market",
      "Business owners expanding into Dubai",
      "Anyone comparing setup options before talking to providers",
    ],
    topics: [
      { title: "Understanding business requirements", body: "Your goals, budget and constraints — the foundation for every choice that follows." },
      { title: "Business planning", body: "Turning an idea into a plan with clear steps and the specialists each step needs." },
      { title: "Company formation options", body: "The main routes to setting up a company, and the questions to ask before choosing one." },
      { title: "Licensing", body: "What licensing involves and the documentation specialists typically guide you through." },
      { title: "Visa & PRO processes", body: "How visa applications and administrative procedures generally work in Dubai." },
      { title: "Bank account applications", body: "How the application process works — and why approval always rests with the bank." },
      { title: "Office search & setup", body: "Finding suitable space and coordinating interiors, furnishing and fit-out." },
      { title: "Infrastructure", body: "Security systems, branding, website and CRM: the base your business runs on." },
      { title: "Recruitment", body: "Job campaigns, screening, interviews and selecting the right people." },
      { title: "Marketing & sales preparation", body: "Getting campaigns, lead handling and the sales team ready before launch." },
    ],
    disclaimer:
      "This webinar is educational. It does not guarantee company formation, visa or bank account approvals, which are decided by the relevant authorities and banks.",
    schedule: tba,
  },
  {
    slug: "how-to-represent-your-business-digitally",
    number: "02",
    title: "How to Represent Your Business Digitally",
    shortTitle: "Represent Your Business Digitally",
    theme: "copper",
    portrait: smilePortrait,
    portraitAlt: "Abdullah Anwaar, presenter of How to Represent Your Business Digitally",
    intro:
      "A practical session on how your business shows up online — from the website and brand to social media, campaigns and the way you follow up with customers.",
    objectives: [
      "Assess how your business currently appears online",
      "Understand what a website needs to do for your business",
      "Keep your brand and digital identity consistent across channels",
      "See how marketing, lead generation and CRM connect",
      "Leave with practical next steps for your own digital presence",
    ],
    audience: [
      "New businesses building their first online presence",
      "Established businesses whose digital presence has fallen behind",
      "Owners who want to understand digital work before hiring specialists",
      "Sales and marketing leads responsible for customer communication",
    ],
    topics: [
      { title: "Professional online presence", body: "What customers look for when they first find your business online." },
      { title: "Website strategy", body: "Deciding what your website must achieve before anyone designs it." },
      { title: "Business branding", body: "Visual identity and business materials that make a consistent impression." },
      { title: "Digital identity", body: "Keeping your name, message and details consistent everywhere you appear." },
      { title: "Social media representation", body: "Choosing channels and presenting your business professionally on them." },
      { title: "Digital marketing", body: "How online campaigns work and how to brief the specialists who run them." },
      { title: "Lead generation", body: "In-house and outsourced approaches to connecting with potential customers." },
      { title: "CRM & customer communication", body: "Organising leads and customer information so no enquiry is missed." },
    ],
    disclaimer: "This webinar is educational and does not promise specific marketing or sales results.",
    schedule: tba,
  },
];

export function getWebinar(slug: string) {
  return webinars.find((w) => w.slug === slug);
}


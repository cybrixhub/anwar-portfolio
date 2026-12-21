import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/server/data";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "What The Brokers Club stores about members and companies, who can see it and how to remove it.",
  alternates: { canonical: "/brokers-club/privacy" },
};

const sections: [string, string[]][] = [
  [
    "What we store",
    [
      "Members: name, email, phone, a protected form of your password, your professional profile, and the broker card details you send for verification.",
      "Companies: company and contact details, hiring posts, private offers and package requests.",
      "Website forms: what you enter when you apply for a role, ask for a consultation, send a hiring brief or register for a webinar.",
      "A log of important actions, such as approvals and privacy changes, with the time and the name involved.",
    ],
  ],
  [
    "Who can see a member's details",
    [
      "The club's administrators see your full record so they can run the membership.",
      "Approved companies see your profile if you are verified and your visibility is “Club only” or “Public showcase”. They don't see your email, phone, BRN or card details.",
      "In Discreet Mode companies see nothing or, if you allow it, an anonymous summary with your experience and specialties.",
      "A company gets your full profile, email and phone when you apply to it or accept its private offer.",
      "If you choose a public showcase, anyone with the link can open it. We ask search engines not to list these pages.",
    ],
  ],
  [
    "Verification",
    ["We compare the details you send with the Dubai Land Department's public broker register. We don't ask for passport or Emirates ID copies. Please don't link to them."],
  ],
  [
    "Where it is kept",
    [
      "The website runs on Vercel and its database on Upstash. Both process the data on our behalf, and their servers may be outside the UAE.",
      "Website form entries may also be forwarded to the club's own customer system.",
    ],
  ],
  ["Cookies", ["One cookie keeps you signed in, for up to 14 days. The opportunities page can remember the roles you saved, in your own browser."]],
  [
    "Your choices",
    [
      "You can change your visibility, block companies and withdraw an application at any time.",
      "You can delete your account yourself under Account. This removes your profile, verification details, applications and offers. Log entries stay for the club's records.",
      "A company may keep details it received while you were sharing them with it. Contact that company to have them removed.",
      "To see, correct or remove other information, contact the club.",
    ],
  ],
];

export default async function PrivacyPage() {
  const { contact } = await getContent();
  return (
    <div className="bg-bone">
      <div className="frame py-14 sm:py-20">
        <h1 className="serif text-[clamp(2.8rem,8vw,6rem)] leading-[0.94]">Privacy notice</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">How The Brokers Club, run by Abdullah Anwar in Dubai, handles personal information. Last updated 14 December 2026.</p>
        <div className="mt-12 divide-y divide-ink/12 border-y border-ink/12">
          {sections.map(([t, list]) => (
            <section key={t} className="grid gap-4 py-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
              <h2 className="serif text-3xl leading-tight">{t}</h2>
              <div className="max-w-2xl space-y-3 leading-relaxed">
                {list.map((x) => (
                  <p key={x}>{x}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-8">
          Contact:{" "}
          {contact.email ? (
            <a href={`mailto:${contact.email}`} className="underline">
              {contact.email}
            </a>
          ) : (
            <Link href="/contact" className="underline">
              contact page
            </Link>
          )}
        </p>
      </div>
    </div>
  );
}

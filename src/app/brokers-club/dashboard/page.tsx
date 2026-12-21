import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Title } from "@/components/club/Shell";
import { Empty, MembershipCard, Notice, OpportunityCard, Panel } from "@/components/club/ui";
import { isVerified } from "@/lib/club/access";
import { applications, invitations, listOpportunities, readSettings } from "@/lib/club/db";
import { requireMember } from "@/lib/club/session";
import { day, reviewLabels, verificationLabels, visibilityLabels } from "@/lib/club/types";

export default async function MemberHome() {
  const m = await requireMember();
  const [settings, apps, invs, open] = await Promise.all([readSettings(), applications.all(), invitations.all(), listOpportunities()]);
  const approved = m.status === "approved";
  const verified = isVerified(m);
  const expired = m.verification.status === "verified" && !verified;
  const mine = apps.filter((a) => a.memberId === m.id && a.status !== "withdrawn").length;
  const offers = invs.filter((i) => i.memberId === m.id && i.status === "sent").length;

  const steps = [
    { done: Boolean(m.experience && m.specialties.length), label: "Complete your professional profile", href: "/brokers-club/dashboard/profile" },
    { done: m.verification.status === "submitted" || verified, label: "Send your BRN for verification", href: "/brokers-club/dashboard/verification" },
    { done: approved, label: "Membership approved by the club", href: null },
  ];

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <h1 className="serif text-5xl leading-[0.95] sm:text-6xl">Welcome, {m.fullName.split(" ")[0]}.</h1>
          <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
            {approved
              ? offers
                ? `You have ${offers} private ${offers === 1 ? "offer" : "offers"} waiting for an answer.`
                : "Your membership is active. New opportunities and private offers appear here."
              : m.status === "pending"
                ? "Your membership is being reviewed. You can finish your profile and verification meanwhile."
                : "Your membership isn't active at the moment."}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={offers ? "/brokers-club/dashboard/offers" : "/brokers-club/dashboard/opportunities"} className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-sm text-bone hover:bg-copper-deep">
              {offers ? "Read private offers" : "Browse opportunities"}
            </Link>
            {approved && settings.whatsappUrl && (
              <a href={settings.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full px-6 text-sm ring-1 ring-ink/20 hover:ring-ink">
                Join the WhatsApp community
              </a>
            )}
          </div>
        </div>
        <MembershipCard
          name={m.fullName}
          line={approved ? (m.founding ? "Founding member" : "Member") : "Applicant"}
          state={verified ? `BRN ${m.verification.brn}, verified` : approved ? "Approved, not yet verified" : reviewLabels[m.status]}
          reference={`Since ${day(m.createdAt)}`}
        />
      </div>

      <div className="mt-10 space-y-3">
        {(m.status === "rejected" || m.status === "suspended") && (
          <Notice tone="bad" title={`Membership: ${reviewLabels[m.status].toLowerCase()}`}>
            {m.statusNote}
          </Notice>
        )}
        {m.verification.status === "rejected" && (
          <Notice tone="bad" title="Your verification needs changes">
            {m.verification.reviewNote}{" "}
            <Link href="/brokers-club/dashboard/verification" className="underline">
              Update your details
            </Link>
          </Notice>
        )}
        {expired && (
          <Notice title="Your broker card has expired">
            Your badge is hidden until you{" "}
            <Link href="/brokers-club/dashboard/verification" className="underline">
              submit the renewed card
            </Link>
            .
          </Notice>
        )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {steps.some((s) => !s.done) ? (
          <Panel title="Before companies can meet you">
            <ol className="divide-y divide-ink/10 border-y border-ink/10">
              {steps.map((s) => (
                <li key={s.label} className="flex min-h-14 items-center gap-3 py-2">
                  <span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-full ${s.done ? "bg-forest text-bone" : "ring-1 ring-ink/25"}`}>{s.done && <Check className="size-3.5" />}</span>
                  <span className={`flex-1 ${s.done ? "text-ink-soft" : ""}`}>
                    {s.label}
                    {s.done && <span className="sr-only"> (done)</span>}
                  </span>
                  {!s.done && s.href && (
                    <Link href={s.href} aria-label={s.label} className="grid size-11 place-items-center rounded-full hover:bg-ink/5">
                      <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </Panel>
        ) : (
          <Panel title="Your activity">
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-ink-soft">Applications</dt>
                <dd className="serif mt-1 text-4xl">{mine}</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-soft">Offers waiting</dt>
                <dd className="serif mt-1 text-4xl">{offers}</dd>
              </div>
            </dl>
          </Panel>
        )}
        <Panel title="Who can see you">
          <p className="leading-relaxed">
            {!(approved && verified)
              ? "Nobody right now. The choice below applies once you're approved and verified."
              : m.visibility === "discreet"
                ? `Discreet Mode is on. ${m.discreetReach ? "Approved companies see an anonymous summary and can send a private offer." : "No company can find or contact you."}`
                : m.visibility === "club"
                  ? "Approved companies in the club. Your profile isn't on the public website."
                  : "Approved companies, and anyone with the link to your showcase profile."}
          </p>
          <p className="mt-3 text-sm text-ink-soft">
            {visibilityLabels[m.visibility]}. Verification: {expired ? "expired" : verificationLabels[m.verification.status].toLowerCase()}.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/brokers-club/dashboard/privacy" className="underline underline-offset-4">
              Change privacy
            </Link>
            {m.visibility === "public" && approved && verified && (
              <Link href={`/brokers-club/members/${m.slug}`} className="underline underline-offset-4">
                View showcase profile
              </Link>
            )}
          </div>
        </Panel>
      </div>

      <section className="mt-12">
        <Title>Latest opportunities</Title>
        {open.length ? (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {open.slice(0, 4).map((o) => (
              <OpportunityCard key={o.id} o={o} href={`/brokers-club/dashboard/opportunities/${o.id}`} />
            ))}
          </ul>
        ) : (
          <div className="mt-6">
            <Empty title="No open roles today">Approved companies post here first. Private offers can arrive at any time.</Empty>
          </div>
        )}
      </section>
    </>
  );
}

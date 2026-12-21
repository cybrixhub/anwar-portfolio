import { Notice } from "./ui";
import { reviewLabels, type Company } from "@/lib/club/types";

/** What a company sees on sections that need approval. */
export function AwaitingApproval({ c }: { c: Company }) {
  if (c.status === "pending")
    return (
      <Notice title="Your company is being reviewed">
        Hiring posts, broker discovery and private offers open once the club approves your company. Meanwhile, complete your company profile.
      </Notice>
    );
  return (
    <Notice tone="bad" title={`Company status: ${reviewLabels[c.status].toLowerCase()}`}>
      {c.statusNote}
    </Notice>
  );
}

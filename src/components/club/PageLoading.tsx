import { Loader2 } from "lucide-react";

export const PageLoading = () => (
  <div className="grid min-h-dvh place-items-center bg-limestone text-ink-soft">
    <Loader2 aria-label="Loading" className="size-6 animate-spin" />
  </div>
);

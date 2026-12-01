import { Star } from "lucide-react";
import { getProject } from "@/lib/github";
import { SITE } from "@/lib/site";

export const STAR_WHY = "A star is a free “like” on GitHub. Enough of them get the installer signed, so Windows stops warning.";

/** "★ Star on GitHub | 9": the live count from GitHub (cached for an hour), with an optional line on why. */
export async function StarButton({ why = false, size = "md" }: { why?: boolean; size?: "md" | "sm" }) {
  const { stars } = await getProject();
  return (
    <div>
      <a href={SITE.github} rel="noopener"
         className={`btn btn-primary ${size === "sm" ? "h-10 pl-4 pr-1.5 text-[14px]" : "pl-5 pr-2"}`}>
        <Star className="size-4" /> Star on GitHub
        {stars !== null && (
          <span className="ml-1 rounded-full bg-black/25 px-2.5 py-1 font-mono text-[12.5px] tabular-nums">
            {stars.toLocaleString("en-US")}<span className="sr-only"> stars so far</span>
          </span>
        )}
      </a>
      {why && <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-faint">{STAR_WHY}</p>}
    </div>
  );
}

/** The count alone, for the nav's small star link. */
export async function StarCount() {
  const { stars } = await getProject();
  if (stars === null) return null;
  return (
    <span className="font-mono text-[12.5px] tabular-nums text-faint">
      {stars.toLocaleString("en-US")}<span className="sr-only"> stars</span>
    </span>
  );
}

import type { GoalView } from "@/lib/data";

const SMART_PASS = 70; // same bar the SMART evaluator uses for "no warning"
const SMART_LETTERS = [["S", "specific_score", "Specific"], ["M", "measurable_score", "Measurable"], ["A", "achievable_score", "Achievable"], ["R", "relevant_score", "Relevant"], ["T", "time_bound_score", "Time-bound"]] as const;

/** S M A R T for one goal: one boxed strip, a plain letter per criterion with a short bar under it. Green when met (70 or above), amber when not, grey when not evaluated. */
export function SmartStrip({ evaluation }: { evaluation: GoalView["evaluation"] }) {
  return (
    <span className="inline-flex shrink-0 divide-x divide-line overflow-hidden rounded-md border border-line bg-panel" role="img" aria-label={evaluation ? SMART_LETTERS.map(([, k, n]) => `${n} ${evaluation[k] >= SMART_PASS ? "met" : "not met"}`).join(", ") : "SMART not evaluated"}>
      {SMART_LETTERS.map(([l, k, n]) => {
        const ok = evaluation ? evaluation[k] >= SMART_PASS : null;
        return (
          <span key={l} title={`${n}${evaluation ? ` ${evaluation[k]}` : ""}`} aria-hidden className="relative inline-flex h-6 w-7 items-center justify-center pb-1 text-[11px] font-normal text-ink">
            {l}
            <span className={`absolute inset-x-1.5 bottom-0.5 h-0.5 rounded-full ${ok === null ? "bg-line" : ok ? "bg-emerald-400" : "bg-amber-400"}`} />
          </span>
        );
      })}
    </span>
  );
}

import type { LucideIcon } from "lucide-react";
import { CircleCheck, Clock4, FileText, Users } from "lucide-react";

type ImpactStat = {
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
};

/**
 * Placeholder figures until `/stats` (or the public metrics endpoint) is wired
 * up. Values are pre-formatted so the layout never shifts between SSR and CSR.
 */
const impactStats: ImpactStat[] = [
  {
    label: "Total Reports Submitted",
    value: "12,480",
    hint: "Connected to public ledger",
    icon: FileText,
  },
  {
    label: "Issues Resolved",
    value: "9,842",
    hint: "Verified by municipal crews",
    icon: CircleCheck,
  },
  {
    label: "Active Reports",
    value: "1,286",
    hint: "Currently under review or repair",
    icon: Clock4,
  },
  {
    label: "Participating Citizens",
    value: "24,610",
    hint: "Registered community members",
    icon: Users,
  },
];

export default function ImpactStats() {
  return (
    <section
      aria-labelledby="impact-stats-heading"
      className="border-b border-hairline bg-surface"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="impact-stats-heading"
              className="font-heading text-2xl leading-8 font-bold tracking-[-0.25px] text-ink"
            >
              Platform Impact
            </h2>
            <p className="max-w-[522px] text-sm leading-5 text-body">
              Live civic metrics synchronized directly from the municipal
              reporting database.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-1">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand-teal"
            />
            <span className="text-xs leading-4 font-medium tracking-[0.2px] text-body">
              Live API Feed Ready
            </span>
          </span>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {impactStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-4 rounded-[12px] border border-hairline bg-white p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <dt className="pt-2 text-[13px] leading-[18px] font-semibold tracking-[0.1px] text-body">
                  {stat.label}
                </dt>
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-brand bg-[#e7f2ff]"
                >
                  <stat.icon className="size-4 text-brand" strokeWidth={2} />
                </span>
              </div>
              <dd className="flex flex-col gap-1">
                <span className="font-heading text-[40px] leading-[46px] font-bold tracking-[-0.6px] text-brand tabular-nums">
                  {stat.value}
                </span>
                <span className="text-sm leading-5 text-body">{stat.hint}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

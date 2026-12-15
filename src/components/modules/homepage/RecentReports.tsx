import Link from "next/link";

import { ArrowRightIcon } from "@/assets/svg/CivicIcons";
import RecentReportArt from "@/components/modules/homepage/RecentReportArt";
import { cn } from "@/lib/utils";

type Status = "Reported" | "In Review" | "In Progress" | "Resolved";

type Report = {
  category: string;
  title: string;
  address: string;
  date: string;
  dateTime: string;
  status: Status;
  scene: "pothole" | "streetlight" | "water" | "drain";
  sceneLabel: string;
};

const reports: Report[] = [
  {
    category: "Road Damage",
    title: "Pothole on Oakridge Ave",
    address: "Oakridge Ave & 4th St",
    date: "Dec 12, 2026",
    dateTime: "2026-12-12",
    status: "In Progress",
    scene: "pothole",
    sceneLabel: "Asphalt pothole near residential crosswalk",
  },
  {
    category: "Streetlight",
    title: "Outage at Maple St",
    address: "Maple St & 9th Ave",
    date: "Dec 11, 2026",
    dateTime: "2026-12-11",
    status: "In Review",
    scene: "streetlight",
    sceneLabel: "Unlit municipal streetlight pole at dusk",
  },
  {
    category: "Water Leakage",
    title: "Main Leak on Harbor Blvd",
    address: "Harbor Blvd & Pier Rd",
    date: "Dec 10, 2026",
    dateTime: "2026-12-10",
    status: "Reported",
    scene: "water",
    sceneLabel: "Water seeping along concrete city curb",
  },
  {
    category: "Drainage Issues",
    title: "Cleared Storm Drain",
    address: "Cedar Ln & River Rd",
    date: "Dec 08, 2026",
    dateTime: "2026-12-08",
    status: "Resolved",
    scene: "drain",
    sceneLabel: "Storm drain grate at street corner",
  },
];

const statusStyles: Record<Status, { badge: string; dot: string }> = {
  Reported: {
    badge: "bg-[#fee2e2] text-[#410002]",
    dot: "bg-[#ba1a1a]",
  },
  "In Review": {
    badge: "bg-[#e7f2ff] text-[#06334f]",
    dot: "bg-[#123b57]",
  },
  "In Progress": {
    badge: "bg-[#fef3c7] text-[#4d2600]",
    dot: "bg-[#904d00]",
  },
  Resolved: {
    badge: "bg-[#dcfce7] text-[#003914]",
    dot: "bg-[#006e2d]",
  },
};

export default function RecentReports() {
  return (
    <section
      aria-labelledby="recent-reports-heading"
      className="border-b border-hairline bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:gap-12 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex min-w-0 max-w-[650px] flex-col gap-2">
            <h2
              id="recent-reports-heading"
              className="font-heading text-[28px] leading-9 font-bold tracking-[-0.5px] text-ink sm:text-[32px] sm:leading-10 lg:text-4xl lg:leading-11"
            >
              Recent Community Reports
            </h2>
            <p className="text-base leading-7 text-body sm:text-lg sm:leading-7">
              Selected public infrastructure submissions with anonymized
              location details.
            </p>
          </div>

          <Link
            href="/track"
            className="group inline-flex shrink-0 items-center gap-1 text-[15px] leading-5 font-semibold text-brand transition-colors hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            View All Reports
            <ArrowRightIcon className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {reports.map((report) => {
            const status = statusStyles[report.status];

            return (
              <li key={report.title}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-white">
                  <div
                    role="img"
                    aria-label={report.sceneLabel}
                    className="relative aspect-[284/159.8] w-full shrink-0"
                  >
                    <RecentReportArt variant={report.scene} />
                  </div>

                  <div className="flex grow flex-col gap-4 p-6">
                    <div className="flex flex-col gap-1">
                      <div className="flex h-6 items-center justify-between gap-3">
                        <p className="text-xs leading-4 font-medium tracking-[0.2px] text-brand-teal-strong">
                          {report.category}
                        </p>
                        <span
                          className={cn(
                            "flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs leading-4 font-medium tracking-[0.2px]",
                            status.badge,
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn("size-1.5 rounded-full", status.dot)}
                          />
                          {report.status}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg leading-[26px] font-semibold text-ink">
                        {report.title}
                      </h3>
                    </div>

                    <div className="mt-auto flex flex-col gap-1 border-t border-hairline pt-2">
                      <p className="text-sm leading-5 text-body">
                        {report.address}
                      </p>
                      <time
                        dateTime={report.dateTime}
                        className="text-xs leading-4 font-medium tracking-[0.2px] text-body"
                      >
                        {report.date}
                      </time>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

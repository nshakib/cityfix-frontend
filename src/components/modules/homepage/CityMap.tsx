"use client";

import { type ComponentType, type SVGProps, useId, useState } from "react";

import {
  MapDrainIcon,
  MapLightIcon,
  MapRoadIcon,
  MapWaterIcon,
  PrivacyLockIcon,
} from "@/assets/svg/CivicIcons";
import CityMapArt from "@/components/modules/homepage/CityMapArt";
import { cn } from "@/lib/utils";

type Status = "Reported" | "In Review" | "In Progress" | "Resolved";

type Report = {
  id: string;
  /** Category key used by the filter chips. */
  filter: string;
  category: string;
  title: string;
  intersection: string;
  district: string;
  team: string;
  summary: string;
  status: Status;
  /** Marker centre, as a percentage of the map canvas. */
  x: number;
  y: number;
  /** Marker colour, one per lifecycle status the design reserved. */
  marker: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const reports: Report[] = [
  {
    id: "oakridge-pothole",
    filter: "road-damage",
    category: "Road Damage",
    title: "Pothole on Oakridge Ave",
    intersection: "Oakridge Ave & 4th St",
    district: "Northgate District",
    team: "Public Works — Roadways",
    summary:
      "Surface depression near the northbound crosswalk, scheduled for asphalt patching.",
    status: "In Progress",
    x: 22.12,
    y: 48.22,
    marker: "bg-[#904d00]",
    Icon: MapRoadIcon,
  },
  {
    id: "maple-streetlight",
    filter: "streetlight",
    category: "Streetlight Problems",
    title: "Streetlight out on Maple St",
    intersection: "Maple St & 9th Ave",
    district: "Civic Center",
    team: "Public Works — Electrical",
    summary:
      "Two lamps on the east side of the intersection have been dark since Sunday.",
    status: "In Review",
    x: 49.12,
    y: 24.22,
    marker: "bg-[#123b57]",
    Icon: MapLightIcon,
  },
  {
    id: "harbor-leak",
    filter: "water-leakage",
    category: "Water Leakage",
    title: "Water leak on Harbor Blvd",
    intersection: "Harbor Blvd & Pier 3",
    district: "Eastside",
    team: "Water & Sewer Authority",
    summary:
      "Steady leak from a service line flooding the sidewalk near the bus stop.",
    status: "Reported",
    x: 77.12,
    y: 50.22,
    marker: "bg-[#ba1a1a]",
    Icon: MapWaterIcon,
  },
  {
    id: "cedar-drain",
    filter: "drainage",
    category: "Drainage",
    title: "Blocked drain at Cedar Ln",
    intersection: "Cedar Ln & River Rd",
    district: "Riverside",
    team: "Public Works — Drainage",
    summary:
      "Storm drain blocked by debris after last week's rainfall, pooling at the crossing.",
    status: "Resolved",
    x: 48.13,
    y: 71.22,
    marker: "bg-[#006e2d]",
    Icon: MapDrainIcon,
  },
];

const filters = [
  { key: "all", label: "All Issues" },
  { key: "road-damage", label: "Road Damage" },
  { key: "streetlight", label: "Streetlight" },
  { key: "water-leakage", label: "Water Leakage" },
  { key: "drainage", label: "Drainage" },
] as const;

const statusStyles: Record<Status, string> = {
  Reported: "bg-[#fee2e2] text-[#410002]",
  "In Review": "bg-[#e7f2ff] text-[#06334f]",
  "In Progress": "bg-[#fef3c7] text-[#4d2600]",
  Resolved: "bg-[#dcfce7] text-[#003914]",
};

const legend: { status: Status; dot: string }[] = [
  { status: "Reported", dot: "bg-[#ba1a1a]" },
  { status: "In Review", dot: "bg-[#123b57]" },
  { status: "In Progress", dot: "bg-[#904d00]" },
  { status: "Resolved", dot: "bg-[#006e2d]" },
];

const detailFields = [
  { term: "Category", key: "category" },
  { term: "Intersection", key: "intersection" },
  { term: "District", key: "district" },
  { term: "Assigned Team", key: "team" },
] as const;

export default function CityMap() {
  const panelTitleId = useId();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string>(reports[0].id);

  const visibleReports =
    activeFilter === "all"
      ? reports
      : reports.filter((report) => report.filter === activeFilter);

  // Narrowing the map can hide the selected pin, so fall back to the first
  // marker still on screen instead of leaving the panel out of sync.
  const selected =
    visibleReports.find((report) => report.id === selectedId) ??
    visibleReports[0] ??
    null;

  return (
    <section
      id="interactive-city-map"
      aria-labelledby="city-map-heading"
      className="scroll-mt-24 border-b border-hairline bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="flex max-w-[672px] flex-col gap-2">
            <h2
              id="city-map-heading"
              className="font-heading text-[28px] leading-9 font-bold tracking-[-0.5px] text-ink sm:text-[32px] sm:leading-10 lg:text-4xl lg:leading-11"
            >
              Interactive City Map
            </h2>
            <p className="text-base leading-7 text-body sm:text-lg sm:leading-7">
              Explore public infrastructure reports across neighborhoods.
              Personal citizen details are never displayed publicly.
            </p>
          </div>

          <fieldset className="flex min-w-0 flex-wrap items-center gap-2 border-0 p-0 xl:w-[520px]">
            <legend className="sr-only">Filter map issues by category</legend>
            {filters.map((filter) => {
              const isActive = activeFilter === filter.key;

              return (
                <button
                  key={filter.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={cn(
                    "inline-flex h-7 items-center rounded-full border px-4 text-[13px] leading-[18px] font-semibold tracking-[0.1px] transition-colors",
                    isActive
                      ? "border-brand bg-brand text-white"
                      : "border-hairline bg-white text-body hover:border-brand/40 hover:text-ink",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </fieldset>
        </div>

        <div className="grid gap-4 xl:grid-cols-3 xl:gap-6">
          <div className="relative order-1 flex flex-col gap-2 xl:order-2 xl:col-span-2 xl:gap-0">
            <div className="relative aspect-[802.67/442.36] overflow-hidden rounded-xl border border-hairline bg-surface">
              <CityMapArt />

              {visibleReports.length > 0 ? (
                <ul aria-label="Report markers" className="absolute inset-0">
                  {visibleReports.map((report) => {
                    const isSelected = report.id === selected?.id;

                    return (
                      <li
                        key={report.id}
                        style={{ left: `${report.x}%`, top: `${report.y}%` }}
                        className={cn(
                          "absolute -translate-x-1/2 -translate-y-1/2",
                          isSelected ? "z-20" : "z-10",
                        )}
                      >
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          aria-label={`Inspect ${report.category} report at ${report.intersection.replace(" & ", " and ")}, status ${report.status}`}
                          onClick={() => setSelectedId(report.id)}
                          className={cn(
                            "flex size-9 items-center justify-center rounded-full border-2 border-white text-white shadow-sm transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none",
                            report.marker,
                            isSelected &&
                              "scale-110 shadow-md ring-[3px] ring-white",
                          )}
                        >
                          <report.Icon className="size-4" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>

            {/* Overlays the map from xl up, where it fits inside the artwork. */}
            <ul
              aria-label="Status legend"
              className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-lg border border-hairline bg-white px-4 py-2 shadow-sm xl:absolute xl:bottom-4 xl:left-4 xl:z-30 xl:max-w-[calc(100%-2rem)]"
            >
              {legend.map((item) => (
                <li key={item.status} className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className={cn("size-2.5 rounded-full", item.dot)}
                  />
                  <span className="text-xs leading-4 font-medium tracking-[0.2px] text-body">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <aside
            aria-labelledby={selected ? panelTitleId : undefined}
            aria-label={selected ? undefined : "Selected location"}
            aria-live="polite"
            className="order-2 flex flex-col justify-between gap-6 rounded-xl border border-hairline bg-surface p-6 xl:order-1"
          >
            {selected ? (
              <>
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs leading-4 font-medium tracking-[0.6px] text-brand-teal-strong uppercase">
                      Public issue location
                    </p>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2 py-1 text-xs leading-4 font-medium tracking-[0.2px]",
                        statusStyles[selected.status],
                      )}
                    >
                      {selected.status}
                    </span>
                  </div>

                  <h3
                    id={panelTitleId}
                    className="font-heading text-xl leading-7 font-semibold tracking-[-0.15px] text-ink"
                  >
                    {selected.title}
                  </h3>

                  <dl className="flex flex-col gap-2 border-t border-hairline pt-2">
                    {detailFields.map((field) => (
                      <div
                        key={field.key}
                        className="flex items-center justify-between gap-4"
                      >
                        <dt className="text-sm leading-5 text-body">
                          {field.term}
                        </dt>
                        <dd className="text-right text-[13px] leading-[18px] font-semibold tracking-[0.1px] text-ink">
                          {selected[field.key]}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="border-t border-hairline pt-2 text-sm leading-5 text-body">
                    {selected.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-hairline pt-4">
                  <p className="text-sm leading-5 text-body">
                    Privacy-protected public coordinates
                  </p>
                  <PrivacyLockIcon className="size-4 shrink-0 text-brand-teal-strong" />
                </div>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <p className="text-xs leading-4 font-medium tracking-[0.6px] text-brand-teal-strong uppercase">
                  Public issue location
                </p>
                <p className="text-sm leading-5 text-body">
                  No public reports in this category yet.
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

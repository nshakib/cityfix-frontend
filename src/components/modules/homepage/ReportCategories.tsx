import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import {
  DrainageIcon,
  PublicInfrastructureIcon,
  RoadDamageIcon,
  StreetlightIcon,
  WasteManagementIcon,
  WaterLeakageIcon,
} from "@/assets/svg/CivicIcons";

type ReportCategory = {
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Tile + icon tint taken from the design's per-category accent. */
  tile: string;
  ink: string;
};

const reportCategories: ReportCategory[] = [
  {
    title: "Road Damage",
    description:
      "Potholes, cracked asphalt, damaged curbs, and faded pedestrian crosswalk markings.",
    Icon: RoadDamageIcon,
    tile: "#e7f2ff",
    ink: "#06334f",
  },
  {
    title: "Streetlight Problems",
    description:
      "Outages, flickering bulbs, damaged lamp poles, and dark intersections.",
    Icon: StreetlightIcon,
    tile: "#fef3c7",
    ink: "#4d2600",
  },
  {
    title: "Water Leakage",
    description:
      "Burst municipal mains, leaking fire hydrants, and continuous street-side runoff.",
    Icon: WaterLeakageIcon,
    tile: "#e0f5f3",
    ink: "#003733",
  },
  {
    title: "Drainage Issues",
    description:
      "Clogged storm grates, standing street water, and backed-up neighborhood culverts.",
    Icon: DrainageIcon,
    tile: "#e7f2ff",
    ink: "#06334f",
  },
  {
    title: "Waste Management",
    description:
      "Overflowing public bins, illegal roadside dumping, and missed municipal collections.",
    Icon: WasteManagementIcon,
    tile: "#dcfce7",
    ink: "#003914",
  },
  {
    title: "Public Infrastructure",
    description:
      "Damaged park benches, broken street signage, sidewalk hazards, and civic railings.",
    Icon: PublicInfrastructureIcon,
    tile: "#eef1f3",
    ink: "#171c21",
  },
];

export default function ReportCategories() {
  return (
    <section
      id="report-categories"
      aria-labelledby="report-categories-heading"
      className="scroll-mt-24 border-b border-hairline bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:gap-12 lg:px-8 lg:py-20">
        <div className="flex max-w-[672px] flex-col gap-2">
          <h2
            id="report-categories-heading"
            className="font-heading text-[28px] leading-9 font-bold tracking-[-0.5px] text-ink sm:text-[32px] sm:leading-10 lg:text-4xl lg:leading-11"
          >
            What Can You Report?
          </h2>
          <p className="text-base leading-7 text-body sm:text-lg sm:leading-7">
            CityFix focuses strictly on public infrastructure and neighborhood
            maintenance managed by local authorities.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {reportCategories.map((category) => (
            <li key={category.title} className="flex [perspective:900px]">
              <Link
                href="/dashboard/complaints/new"
                className="group flex w-full flex-col gap-4 rounded-[12px] border border-hairline bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 ease-out [transform-style:preserve-3d] hover:border-brand/25 hover:shadow-[0_18px_36px_-16px_rgba(18,59,87,0.35)] hover:[transform:rotateX(3deg)_rotateY(-3deg)_translateY(-3px)] focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:[transform:none]"
              >
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-brand [transform:translateZ(20px)]"
                  style={{
                    backgroundColor: category.tile,
                    color: category.ink,
                  }}
                >
                  <category.Icon className="size-6" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-[18px] leading-[26px] font-semibold text-ink">
                    {category.title}
                  </h3>
                  <p className="text-sm leading-5 text-body">
                    {category.description}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

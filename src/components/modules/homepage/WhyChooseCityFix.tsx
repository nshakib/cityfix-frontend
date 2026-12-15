import type { ComponentType, SVGProps } from "react";

import {
  ChatIcon,
  EyeIcon,
  HandsHeartIcon,
  LayersIcon,
  ScalesIcon,
  SendIcon,
} from "@/assets/svg/CivicIcons";

type Feature = {
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const features: Feature[] = [
  {
    title: "Transparent Complaint Tracking",
    description:
      "Every report receives a public status trail so residents see when an issue is reviewed, assigned, and resolved.",
    Icon: EyeIcon,
  },
  {
    title: "Simple Issue Reporting",
    description:
      "Submit a neighborhood problem in under two minutes with a photo, category selection, and map pin.",
    Icon: SendIcon,
  },
  {
    title: "Better Citizen Participation",
    description:
      "Empower residents to take an active, constructive role in keeping public spaces safe and well maintained.",
    Icon: HandsHeartIcon,
  },
  {
    title: "Organized Issue Management",
    description:
      "Structured intake routes complaints directly to the responsible municipal team without lost phone calls.",
    Icon: LayersIcon,
  },
  {
    title: "Improved Communication",
    description:
      "Clear status notifications bridge the gap between municipal field crews and the communities they serve.",
    Icon: ChatIcon,
  },
  {
    title: "Greater Public Accountability",
    description:
      "Open neighborhood reporting history builds long-term trust in local public service delivery.",
    Icon: ScalesIcon,
  },
];

export default function WhyChooseCityFix() {
  return (
    <section
      aria-labelledby="why-cityfix-heading"
      className="border-b border-hairline bg-surface"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:gap-12 lg:px-8 lg:py-20">
        <div className="flex max-w-[672px] flex-col gap-2">
          <h2
            id="why-cityfix-heading"
            className="font-heading text-[28px] leading-9 font-bold tracking-[-0.5px] text-ink sm:text-[32px] sm:leading-10 lg:text-4xl lg:leading-11"
          >
            Why Choose CityFix?
          </h2>
          <p className="text-base leading-7 text-body sm:text-lg sm:leading-7">
            Built for civic trust, operational clarity, and measurable
            accountability between residents and local government.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 xl:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-white"
              >
                <feature.Icon className="size-5 text-brand" />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="font-heading text-lg leading-[26px] font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="text-sm leading-5 text-body">
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

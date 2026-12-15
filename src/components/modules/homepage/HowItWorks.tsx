import type { ComponentType, SVGProps } from "react";

import {
  ActivityIcon,
  CameraIcon,
  ClipboardCheckIcon,
  DoubleCheckIcon,
} from "@/assets/svg/CivicIcons";
import { cn } from "@/lib/utils";

type Step = {
  title: string;
  description: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const steps: Step[] = [
  {
    title: "Report",
    description:
      "Citizens submit a complaint with a clear description, photo evidence, and pinpointed location.",
    Icon: CameraIcon,
  },
  {
    title: "Review",
    description:
      "Local authorities review the submitted complaint, verify priority, and route it to the right department.",
    Icon: ClipboardCheckIcon,
  },
  {
    title: "Track",
    description:
      "Citizens follow complaint progress in real time through clear status updates and public logs.",
    Icon: ActivityIcon,
  },
  {
    title: "Resolve",
    description:
      "Assigned municipal staff address the issue on site and update its final resolution status.",
    Icon: DoubleCheckIcon,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 border-b border-hairline bg-surface"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:gap-12 lg:px-8 lg:py-20">
        <div className="flex max-w-[672px] flex-col gap-2">
          <h2
            id="how-it-works-heading"
            className="font-heading text-[28px] leading-9 font-bold tracking-[-0.5px] text-ink sm:text-[32px] sm:leading-10 lg:text-4xl lg:leading-11"
          >
            How CityFix Works
          </h2>
          <p className="text-base leading-7 text-body sm:text-lg sm:leading-7">
            Four transparent steps from neighborhood observation to verified
            municipal resolution.
          </p>
        </div>

        <div className="relative">
          {/* Connector runs behind the cards, so only the gaps between them show it. */}
          <div
            aria-hidden="true"
            className="absolute top-12 right-12 left-12 hidden h-0.5 bg-hairline xl:block"
          />
          <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
            {steps.map((step, index) => {
              const isFinal = index === steps.length - 1;

              return (
                <li
                  key={step.title}
                  className="flex flex-col gap-4 rounded-[12px] border border-hairline bg-white p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-full",
                        isFinal ? "bg-brand-teal-strong" : "bg-brand",
                      )}
                    >
                      <step.Icon className="size-5 text-white" />
                    </span>
                    <span className="text-[13px] leading-[18px] font-semibold tracking-[0.1px] text-brand-teal-strong">
                      Step {index + 1}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="font-heading text-[18px] leading-[26px] font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-5 text-body">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

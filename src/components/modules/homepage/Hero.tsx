import { ChevronRight, Plus } from "lucide-react";
import Link from "next/link";

import HeroVisual from "@/components/modules/homepage/HeroVisual";
import { cn } from "@/lib/utils";

const primaryCta =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-brand bg-brand px-6 text-[15px] leading-5 font-semibold whitespace-nowrap text-brand-foreground transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 xl:px-8";

const secondaryCta =
  "inline-flex h-[52px] items-center justify-center gap-2 rounded-brand border border-hairline bg-white px-6 text-[15px] leading-5 font-semibold whitespace-nowrap text-brand transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 xl:px-8";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-hairline bg-white"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-start gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e0f5f3] px-4 py-1">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand-teal"
            />
            <span className="text-[13px] leading-[18px] font-semibold tracking-[0.1px] text-[#003733]">
              Municipal Civic Participation Platform
            </span>
          </span>

          <h1
            id="hero-heading"
            className="max-w-[584px] font-heading text-[34px] leading-[1.1] font-extrabold tracking-[-0.02em] text-brand sm:text-[40px] lg:text-[44px] xl:text-[52px] xl:leading-[58px] xl:tracking-[-1px]"
          >
            Together, Let&apos;s <br />
            Build a Better City.
          </h1>

          <p className="max-w-[520px] text-base leading-7 text-body sm:text-lg sm:leading-7">
            See a problem in your neighborhood? Report it, track its progress,
            and help make your community cleaner, safer, and better connected.
          </p>

          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/register"
              className={cn(primaryCta, "w-full sm:w-auto")}
            >
              <Plus className="size-5" strokeWidth={2.5} aria-hidden="true" />
              Report an Issue
            </Link>
            <Link
              href="/#how-it-works"
              className={cn(secondaryCta, "w-full sm:w-auto")}
            >
              Discover How It Works
              <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

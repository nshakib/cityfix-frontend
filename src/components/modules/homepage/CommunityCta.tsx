"use client";

import Link from "next/link";

import { PlusCircleIcon } from "@/assets/svg/CivicIcons";
import { useGetMe } from "@/hooks/auth.hook";

export default function CommunityCta() {
  const { data: user, isError } = useGetMe();
  const isSignedIn = Boolean(!isError && user?.data);
  const reportHref = isSignedIn ? "/dashboard/complaints/new" : "/register";

  return (
    <section aria-labelledby="cta-heading" className="bg-surface">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-8 rounded-2xl bg-brand px-6 py-10 sm:px-10 sm:py-12 lg:p-16 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 max-w-[635px] flex-col gap-4 xl:shrink-0">
            <h2
              id="cta-heading"
              className="font-heading text-[28px] leading-9 font-bold tracking-[-0.6px] text-white sm:text-4xl sm:leading-[42px] lg:text-[40px] lg:leading-[46px] xl:whitespace-nowrap"
            >
              Your City. Your Voice. Your Impact.
            </h2>
            <p className="text-base leading-7 text-[#e7f2ff] sm:text-lg">
              Every reported problem is an opportunity to make your community
              better. Join CityFix and become part of the solution.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 xl:shrink-0">
            <Link
              href={reportHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-teal-strong px-8 py-4 text-[15px] leading-5 font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand motion-reduce:transition-none"
            >
              <PlusCircleIcon className="size-5" />
              Report an Issue
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-lg border border-white px-8 py-4 text-[15px] leading-5 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand motion-reduce:transition-none"
            >
              Create an Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

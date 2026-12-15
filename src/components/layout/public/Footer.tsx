"use client";

import Link from "next/link";
import { GlobeIcon, MailIcon, ShareNodesIcon } from "@/assets/svg/CivicIcons";
import BrandMark from "@/components/layout/public/BrandMark";
import { useGetMe } from "@/hooks/auth.hook";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Report Categories", href: "/#report-categories" },
  { name: "About CityFix", href: "/#about" },
];

const linkClass =
  "text-sm leading-5 text-body transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const headingClass = "font-heading text-base leading-6 font-semibold text-ink";

export default function Footer() {
  const { data: user, isError } = useGetMe();
  const isSignedIn = Boolean(!isError && user?.data);
  const reportHref = isSignedIn ? "/dashboard/complaints/new" : "/register";

  const portalLinks = [
    { name: "Report an Issue", href: reportHref },
    { name: "Track a Complaint", href: "/track" },
    { name: "Login", href: "/login" },
    { name: "Create an Account", href: "/register" },
  ];

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="border-b border-hairline pb-10 lg:pb-12">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-12 lg:gap-x-12">
            <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-4">
              <Link
                href="/"
                aria-label="CityFix home"
                className="flex w-fit items-center gap-2 rounded-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
              >
                <BrandMark className="size-8 text-brand" />
                <span className="font-heading text-xl leading-7 font-semibold tracking-[-0.15px] text-brand">
                  CityFix
                </span>
              </Link>
              <p className="max-w-[373px] text-sm leading-5 text-body">
                Civic infrastructure reporting and complaint tracking platform
                connecting residents with local municipal authorities.
              </p>
            </div>

            <nav
              aria-label="Quick Navigation"
              className="flex flex-col gap-4 lg:col-span-2"
            >
              <h3 className={headingClass}>Quick Navigation</h3>
              <ul className="flex flex-col gap-2">
                {quickLinks.map((link) => (
                  <li key={link.name} className="flex h-6 items-center">
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav
              aria-label="Citizen Portal"
              className="flex flex-col gap-4 lg:col-span-3"
            >
              <h3 className={headingClass}>Citizen Portal</h3>
              <ul className="flex flex-col gap-2">
                {portalLinks.map((link) => (
                  <li key={link.name} className="flex h-6 items-center">
                    <Link href={link.href} className={linkClass}>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-3">
              <h3 className={headingClass}>Contact &amp; Legal</h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <p className="text-sm leading-5 text-body">
                    Civic Operations Desk:
                    <br />
                    <a href="mailto:support@cityfix.gov" className={linkClass}>
                      support@cityfix.gov
                    </a>
                  </p>
                </li>
                <li className="flex h-5 items-center">
                  <p className="text-sm leading-5 text-body">
                    Municipal 311 Line:{" "}
                    <a href="tel:+15550142311" className={linkClass}>
                      (555) 014-2311
                    </a>
                  </p>
                </li>
                <li className="flex h-6 items-center">
                  <Link href="/privacy" className={linkClass}>
                    Privacy Policy
                  </Link>
                </li>
                <li className="flex h-6 items-center">
                  <Link href="/terms" className={linkClass}>
                    Terms and Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-5 text-body">
            © {year} CityFix Civic Platform. All rights reserved.
          </p>
          <ul
            aria-label="Social media links"
            className="flex items-center gap-4"
          >
            <li>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CityFix on X"
                className="flex size-7 items-center justify-center rounded-lg text-body transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <GlobeIcon className="size-5" />
              </a>
            </li>
            <li>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CityFix Civic Updates"
                className="flex size-7 items-center justify-center rounded-lg text-body transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <ShareNodesIcon className="size-5" />
              </a>
            </li>
            <li>
              <a
                href="mailto:support@cityfix.gov"
                aria-label="Email CityFix"
                className="flex size-7 items-center justify-center rounded-lg text-body transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <MailIcon className="size-5" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

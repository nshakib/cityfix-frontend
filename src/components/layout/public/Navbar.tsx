"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Menu, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toast } from "sonner";

import BrandMark from "@/components/layout/public/BrandMark";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useGetMe, useLogout } from "@/hooks/auth.hook";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Report Categories", href: "/#report-categories" },
  { name: "About Us", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

const dashboardRoute: Record<UserRole, string> = {
  SUPER_ADMIN: "/admin",
  ADMIN: "/admin",
  STAFF: "/staff",
  CITIZEN: "/dashboard",
};

const ctaClass =
  "inline-flex h-9 items-center justify-center gap-2 rounded-brand bg-brand px-6 text-[15px] leading-5 font-semibold text-brand-foreground transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2";

const quietLinkClass =
  "inline-flex h-9 items-center justify-center rounded-brand px-4 text-[15px] leading-5 font-semibold text-body transition-colors hover:bg-surface hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

export default function Navbar() {
  const { data: user, isLoading, isError } = useGetMe();
  const { mutate: logout } = useLogout();
  const queryClient = useQueryClient();
  const pathname = usePathname();

  const role = user?.data?.role;
  const isSignedIn = Boolean(!isError && user?.data);
  const reportHref = role ? "/dashboard/complaints/new" : "/register";
  const dashboardHref = role ? dashboardRoute[role] : "/dashboard";

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        queryClient.setQueryData(["user"], null);
        toast.success("Logout successful");
      },
      onError: () => {
        toast.error("Something went wrong. Please try again.");
      },
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-6 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="CityFix home"
          className="flex shrink-0 items-center gap-2 rounded-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2"
        >
          <BrandMark className="size-8 text-brand sm:size-9" />
          <span className="font-heading text-lg leading-7 font-semibold tracking-[-0.15px] text-brand sm:text-xl">
            CityFix
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden lg:flex lg:items-center lg:gap-8"
        >
          {navLinks.map((link) => {
            const isActive = link.href === "/" && pathname === "/";

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[15px] leading-5 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                  isActive
                    ? "text-brand after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-brand-teal"
                    : "text-body hover:text-brand",
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {isLoading ? (
            <span
              aria-hidden="true"
              className="h-9 w-44 animate-pulse rounded-brand bg-surface"
            />
          ) : isSignedIn ? (
            <>
              <Link href={dashboardHref} className={ctaClass}>
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className={quietLinkClass}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={quietLinkClass}>
                Login
              </Link>
              <Link href={reportHref} className={ctaClass}>
                <Plus
                  className="size-4"
                  strokeWidth={2.75}
                  aria-hidden="true"
                />
                Report an Issue
              </Link>
            </>
          )}
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open navigation menu"
              className="inline-flex size-10 items-center justify-center rounded-brand text-brand transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-[86vw] max-w-sm gap-0 border-hairline bg-white p-0 text-ink"
          >
            <SheetHeader className="border-b border-hairline p-5 pr-14">
              <SheetTitle className="flex items-center gap-2 font-heading text-base font-semibold text-brand">
                <BrandMark className="size-8 text-brand" />
                CityFix
              </SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation and account actions
              </SheetDescription>
            </SheetHeader>

            <nav aria-label="Mobile" className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    className="flex h-11 items-center rounded-brand px-3 text-[15px] font-semibold text-body transition-colors hover:bg-surface hover:text-brand focus-visible:bg-surface focus-visible:outline-none"
                  >
                    {link.name}
                  </Link>
                </SheetClose>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-2 border-t border-hairline p-4">
              {isLoading ? (
                <span
                  aria-hidden="true"
                  className="h-9 w-full animate-pulse rounded-brand bg-surface"
                />
              ) : isSignedIn ? (
                <>
                  <SheetClose asChild>
                    <Link
                      href={dashboardHref}
                      className={cn(ctaClass, "w-full")}
                    >
                      Dashboard
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className={cn(quietLinkClass, "w-full")}
                    >
                      Log out
                    </button>
                  </SheetClose>
                </>
              ) : (
                <>
                  <SheetClose asChild>
                    <Link href={reportHref} className={cn(ctaClass, "w-full")}>
                      <Plus
                        className="size-4"
                        strokeWidth={2.75}
                        aria-hidden="true"
                      />
                      Report an Issue
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link
                      href="/login"
                      className={cn(quietLinkClass, "w-full")}
                    >
                      Login
                    </Link>
                  </SheetClose>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

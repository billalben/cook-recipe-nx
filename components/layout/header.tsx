"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/layout/theme-provider";
import { Moon, Sun, UtensilsCrossed, Search, Bookmark } from "lucide-react";

const desktopLinks = [
  { href: "/", label: "Home", match: ["/"] },
  { href: "/recipes", label: "Recipes", match: ["/recipes", "/detail"] },
];

const mobileLinks = [
  {
    href: "/recipes",
    label: "Recipes",
    icon: Search,
    match: ["/recipes", "/detail"],
  },
  { href: "/", label: "Home", icon: UtensilsCrossed, match: ["/"] },
  { href: "/saved", label: "Saved", icon: Bookmark, match: ["/saved"] },
];

function isActive(pathname: string, match: string[]): boolean {
  return match.some((base) =>
    base === "/"
      ? pathname === "/"
      : pathname === base || pathname.startsWith(`${base}/`),
  );
}

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 hidden h-[var(--header-height)] items-center border-b border-outline bg-surface md:flex">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <UtensilsCrossed className="h-7 w-7 text-primary" />
            <span className="font-display text-xl text-on-surface">
              Cook.io
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            {desktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(pathname, link.match)
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:bg-outline-variant"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/saved"
              className={`ml-2 inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive(pathname, ["/saved"])
                  ? "border-primary bg-primary text-on-primary"
                  : "border-outline text-on-surface-variant hover:bg-outline-variant"
              }`}
            >
              <Bookmark className="h-4 w-4" />
              Saved Recipes
            </Link>
          </nav>

          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-outline-variant"
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5 text-on-surface" />
            ) : (
              <Moon className="h-5 w-5 text-on-surface" />
            )}
          </button>
        </div>
      </header>

      <nav className="fixed inset-x-0 bottom-0 z-50 h-[var(--mobile-nav-height)] border-t border-outline bg-surface md:hidden">
        <div className="grid h-full grid-cols-3">
          {mobileLinks.map((link) => {
            const active = isActive(pathname, link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  active ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                <link.icon className="h-6 w-6" />
                <span className="text-xs font-medium">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

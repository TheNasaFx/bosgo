"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { navItems } from "@/data/config";
import { cn } from "@/lib/utils";

function normalize(path: string) {
  return path !== "/" && path.endsWith("/") ? path.slice(0, -1) : path;
}

export function Header() {
  const pathname = normalize(usePathname() || "/");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-paper/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Босго — нүүр хуудас" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Үндсэн цэс" className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-pill px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-tengri-tint text-tengri-strong"
                  : "text-ink-muted hover:bg-sky hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Хайх"
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill text-ink-muted hover:bg-sky hover:text-ink"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Цэс нээх"
            aria-expanded={drawerOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill text-ink-muted hover:bg-sky hover:text-ink xl:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <button
            type="button"
            aria-label="Цэс хаах"
            className="absolute inset-0 bg-night/40 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Цэс"
            className="absolute top-0 right-0 flex h-full w-[82%] max-w-xs flex-col bg-surface shadow-lift"
          >
            <div className="flex h-16 items-center justify-between border-b border-hairline px-4">
              <Logo />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Хаах"
                className="inline-flex h-10 w-10 items-center justify-center rounded-pill text-ink-muted hover:bg-sky hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Үндсэн цэс" className="flex flex-col gap-1 overflow-y-auto p-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "rounded-lg px-4 py-3 text-base font-medium",
                    isActive(item.href)
                      ? "bg-tengri-tint text-tengri-strong"
                      : "text-ink hover:bg-sky",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

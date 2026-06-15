"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, LogoMark } from "./Logo";
import { categories } from "@/data/categories";
import { articles } from "@/data/articles";
import { cx, formatLongDate } from "@/lib/utils";

const TODAY = "2026-06-15T08:00:00Z";

const NAV = [{ slug: "", name: "Kreu", href: "/" }].concat(
  categories.map((c) => ({ slug: c.slug, name: c.short, href: `/kategoria/${c.slug}` })),
);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 180);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Lock body scroll while an overlay is open.
  useEffect(() => {
    const open = mobileOpen || searchOpen;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="relative z-40 bg-paper">
      {/* Utility bar */}
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-wrap items-center justify-between px-4 py-2 sm:px-6">
          <p className="font-sans text-xs font-medium capitalize text-ink-muted">
            {formatLongDate(TODAY)} · Prishtinë
          </p>
          <div className="flex items-center gap-1">
            <SocialLinks />
            <span aria-hidden className="mx-1.5 hidden h-4 w-px bg-line sm:inline-block" />
            <Link
              href="/#newsletter"
              className="hidden rounded-full bg-ink px-3.5 py-1.5 font-sans text-xs font-bold uppercase tracking-wide text-paper transition-colors hover:bg-brand sm:inline-block"
            >
              Abonohu
            </Link>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <div className="border-b border-line">
        <div className="mx-auto flex max-w-wrap items-center justify-center px-4 py-7 sm:py-9">
          <Link href="/" aria-label="MILIEXPRESS — ballina">
            <Logo showEyebrow size="lg" />
          </Link>
        </div>
      </div>

      {/* Sticky category nav */}
      <nav
        className={cx(
          "sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/80",
          scrolled && "shadow-[0_4px_20px_-12px_rgba(21,20,15,0.35)]",
        )}
        aria-label="Kategoritë"
      >
        <div className="mx-auto flex max-w-wrap items-center gap-3 px-4 sm:px-6">
          {/* Compact logo on scroll */}
          <Link
            href="/"
            aria-label="MILIEXPRESS — ballina"
            className={cx(
              "shrink-0 overflow-hidden transition-all duration-300",
              scrolled ? "max-w-[140px] opacity-100" : "max-w-0 opacity-0",
            )}
          >
            <LogoMark className="whitespace-nowrap" />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden flex-1 items-stretch lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cx(
                    "relative inline-flex h-12 items-center px-3.5 font-sans text-sm font-semibold transition-colors hover:text-brand",
                    isActive(item.href) ? "text-brand" : "text-ink-soft",
                  )}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span
                      aria-hidden
                      className="absolute inset-x-3 bottom-0 h-0.5 bg-brand"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* spacer for mobile so actions sit right */}
          <span className="flex-1 lg:hidden" />

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Kërko"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper-sunken hover:text-brand"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Hap menynë"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper-sunken hover:text-brand lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <MobileMenu pathname={pathname} onClose={() => setMobileOpen(false)} />
      )}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </header>
  );
}

function MobileMenu({
  pathname,
  onClose,
}: {
  pathname: string;
  onClose: () => void;
}) {
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Mbyll menynë"
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-paper shadow-lift animate-fade-up">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <LogoMark />
          <button
            type="button"
            onClick={onClose}
            aria-label="Mbyll"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper-sunken hover:text-brand"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-3">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cx(
                "flex items-center justify-between rounded-lg px-4 py-3 font-display text-xl font-bold transition-colors",
                isActive(item.href)
                  ? "bg-brand-wash text-brand"
                  : "text-ink hover:bg-paper-sunken",
              )}
            >
              {item.name}
              <ChevronIcon className="h-4 w-4 opacity-40" />
            </Link>
          ))}
        </nav>
        <div className="border-t border-line p-5">
          <Link
            href="/#newsletter"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-full bg-ink px-4 py-3 font-sans text-sm font-bold uppercase tracking-wide text-paper transition-colors hover:bg-brand"
          >
            Abonohu në buletin
          </Link>
          <div className="mt-4 flex justify-center">
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return articles
      .filter((a) => {
        const hay = `${a.title} ${a.dek} ${a.tags.join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);
  }, [query]);

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Mbyll kërkimin"
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute inset-x-0 top-0 bg-paper shadow-lift animate-fade-up">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
          <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
            <SearchIcon className="h-6 w-6 text-brand" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kërko lajme, tema, autorë…"
              aria-label="Fjala kyçe e kërkimit"
              className="w-full bg-transparent font-serif text-xl text-ink placeholder:text-ink-faint focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Mbyll"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-paper-sunken hover:text-brand"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 max-h-[60vh] overflow-y-auto">
            {query.trim().length < 2 ? (
              <p className="py-6 text-center font-sans text-sm text-ink-muted">
                Shkruani së paku dy shkronja për të kërkuar.
              </p>
            ) : results.length === 0 ? (
              <p className="py-6 text-center font-sans text-sm text-ink-muted">
                Asnjë rezultat për “{query}”.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {results.map((a) => (
                  <li key={a.id}>
                    <Link
                      href={`/lajm/${a.slug}`}
                      onClick={onClose}
                      className="group flex flex-col gap-1 py-3 transition-colors"
                    >
                      <span className="font-sans text-[0.65rem] font-bold uppercase tracking-kicker text-brand">
                        {a.category}
                      </span>
                      <span className="font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                        {a.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialLinks() {
  const links = [
    { name: "Facebook", href: "#", icon: FacebookIcon },
    { name: "Instagram", href: "#", icon: InstagramIcon },
    { name: "X", href: "#", icon: XIcon },
    { name: "YouTube", href: "#", icon: YouTubeIcon },
  ];
  return (
    <div className="flex items-center">
      {links.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          aria-label={name}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-brand"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

/* ---- Icons (inline SVG, 24x24) ----------------------------------------- */

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}
function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}
function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}
function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z" />
    </svg>
  );
}
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.2 2h3.3l-7.2 8.3L23 22h-6.6l-5.2-6.8L5.2 22H1.9l7.7-8.8L1 2h6.8l4.7 6.2L18.2 2Zm-1.2 18h1.8L7.1 3.9H5.2L17 20Z" />
    </svg>
  );
}
function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C4.7 19 12 19 12 19s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8C23 15.2 23 12 23 12Zm-13 3V9l5 3-5 3Z" />
    </svg>
  );
}

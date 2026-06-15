import Link from "next/link";
import { Logo } from "./Logo";
import { categories } from "@/data/categories";

const COMPANY = [
  { name: "Rreth nesh", href: "/#newsletter" },
  { name: "Stafi editorial", href: "/#newsletter" },
  { name: "Kontakt", href: "/#newsletter" },
  { name: "Reklamo te ne", href: "/#newsletter" },
  { name: "Karriera", href: "/#newsletter" },
];

const LEGAL = [
  { name: "Politika e privatësisë", href: "/#newsletter" },
  { name: "Kushtet e përdorimit", href: "/#newsletter" },
  { name: "Politika editoriale", href: "/#newsletter" },
  { name: "Cookies", href: "/#newsletter" },
];

export function Footer() {
  const year = 2026;
  return (
    <footer className="mt-20 border-t-4 border-ink bg-paper-raised">
      <div className="mx-auto max-w-wrap px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo size="md" />
            <p className="mt-4 max-w-xs font-serif text-sm leading-relaxed text-ink-soft">
              Gazetë e pavarur. Që nga viti 2026, MILIEXPRESS raporton me saktësi,
              thellësi dhe pa frikë — për lexuesin, jo për pushtetin.
            </p>
            <p className="mt-5 font-sans text-xs font-semibold uppercase tracking-kicker text-ink-muted">
              Lajme që kanë rëndësi
            </p>
          </div>

          {/* Categories */}
          <FooterCol title="Rubrikat">
            {categories.map((c) => (
              <FooterLink key={c.slug} href={`/kategoria/${c.slug}`}>
                {c.name}
              </FooterLink>
            ))}
          </FooterCol>

          {/* Company */}
          <FooterCol title="Gazeta">
            {COMPANY.map((l) => (
              <FooterLink key={l.name} href={l.href}>
                {l.name}
              </FooterLink>
            ))}
          </FooterCol>

          {/* Legal */}
          <FooterCol title="Të dhëna ligjore">
            {LEGAL.map((l) => (
              <FooterLink key={l.name} href={l.href}>
                {l.name}
              </FooterLink>
            ))}
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="font-sans text-xs text-ink-muted">
            © {year} MILIEXPRESS. Të gjitha të drejtat e rezervuara. Përmbajtja është
            ilustruese për qëllime demonstrimi.
          </p>
          <p className="font-sans text-xs text-ink-faint">
            Ndërtuar me kujdes në Prishtinë.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="font-sans text-xs font-bold uppercase tracking-kicker text-ink">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="font-serif text-sm text-ink-soft transition-colors hover:text-brand"
      >
        {children}
      </Link>
    </li>
  );
}

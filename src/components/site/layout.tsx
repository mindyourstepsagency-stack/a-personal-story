import { Link } from "@tanstack/react-router";

export const INSTAGRAM = "https://www.instagram.com/nickr87coach/";
export const LINKEDIN = "https://www.linkedin.com/in/nick-ravelingien-72647120b/";

const nav = [
  { to: "/", label: "Home" },
  { to: "/over", label: "Over Nick" },
  { to: "/wellness-evaluatie", label: "Wellness evaluatie" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link to="/" className="font-display text-lg font-semibold text-forest">
          Nick Ravelingien
        </Link>
        <nav className="hidden gap-7 text-sm md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground font-medium" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          Kennismaken
        </Link>
      </div>
      <nav className="flex gap-5 overflow-x-auto px-5 pb-3 text-sm md:hidden">
        {nav.map((n) => (
          <Link key={n.to} to={n.to} className="shrink-0 text-muted-foreground" activeProps={{ className: "text-foreground font-medium" }} activeOptions={{ exact: true }}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl">Nick Ravelingien</p>
          <p className="mt-2 text-sm opacity-75">Health coach & ondernemer · België</p>
        </div>
        <div className="text-sm opacity-85">
          <p className="font-medium">Volg mij</p>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="mt-2 block hover:underline">Instagram</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" className="block hover:underline">LinkedIn</a>
        </div>
        <p className="text-xs leading-relaxed opacity-70">
          Coaching is geen vervanging voor medische begeleiding. Alle berekeningen op deze site zijn indicaties, geen diagnose.
        </p>
      </div>
    </footer>
  );
}

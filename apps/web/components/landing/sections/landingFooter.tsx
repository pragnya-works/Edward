import { EdwardMark } from "@edward/ui/components/brand/edwardMark";
import { DEMO_URL, PRAGNYA_URL, REPO_URL } from "@/lib/landing/links";

const LINKS = [
  { label: "GitHub", href: REPO_URL },
  { label: "Demo", href: DEMO_URL },
  { label: "Changelog", href: "/changelog" },
  { label: "Trade-offs", href: `${REPO_URL}/blob/main/TRADEOFFS.md` },
] as const;

export function LandingFooter() {
  return (
    <footer className="landing-shell flex flex-col gap-8 py-10 text-[0.9375rem] md:flex-row md:items-center md:justify-between">
      <p className="flex items-center gap-3 text-(--lp-mute)">
        <EdwardMark className="h-6 w-auto text-(--lp-ink)" />
        <span>
          © {new Date().getFullYear()} Edward by{" "}
          <a href={PRAGNYA_URL} target="_blank" rel="noopener noreferrer" className="text-(--lp-ink) underline decoration-(--lp-line) underline-offset-4 transition-colors hover:decoration-current">
            Pragnya
          </a>
        </span>
      </p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-1">
        {LINKS.map(({ label, href }) => (
          <a key={href} href={href} className="py-2 text-(--lp-mute) transition-colors hover:text-(--lp-ink)">
            {label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

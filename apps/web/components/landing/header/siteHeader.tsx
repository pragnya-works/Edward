"use client";

import { useEffect, useRef, useState, type FocusEvent } from "react";
import { Menu, X } from "lucide-react";
import { EdwardMark } from "@edward/ui/components/brand/edwardMark";
import { cn } from "@edward/ui/lib/utils";
import { REPO_URL } from "@/lib/landing/links";
import { SignInButton } from "./signInButton";
import { SignInDialog } from "./signInDialog";

const HOME_HREF = "/";

const NAV_LINKS = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Models", href: "/#models" },
  { label: "Run it locally", href: "/#run-locally" },
  { label: "Changelog", href: "/changelog" },
  { label: "GitHub", href: REPO_URL },
] as const;

const SCROLL_THRESHOLD_PX = 24;

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => setIsMenuOpen(false);

    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isMenuOpen]);

  function handleBlur({ currentTarget, relatedTarget }: FocusEvent<HTMLElement>) {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) {
      setIsMenuOpen(false);
    }
  }

  return (
    <>
      <header
        onBlur={handleBlur}
        className={cn(
          "landing-header sticky top-0 z-40 w-full text-[#f1f4f4] transition-colors duration-300",
          isScrolled || isMenuOpen ? "bg-[#050709]" : "bg-transparent",
        )}
      >
        <div className="landing-shell flex h-16 items-center justify-between">
          <a
            href={HOME_HREF}
            className="flex h-11 items-center gap-2.5 text-lg font-medium tracking-[-0.02em]"
          >
            <EdwardMark className="h-7 w-auto" />
            Edward
          </a>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="py-2 text-[0.9375rem] text-[#b9c1c2] transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 lg:gap-2">
            <SignInButton className="h-11 rounded-full bg-[#f1f4f4] px-5 text-[0.9375rem] font-medium text-[#0c1011] transition-colors hover:bg-white">
              Log in
            </SignInButton>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="site-menu"
              className="-mr-2.5 flex size-11 items-center justify-center rounded-full lg:hidden"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        <nav
          id="site-menu"
          aria-label="Menu"
          hidden={!isMenuOpen}
          className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-[#050709] pt-4 pb-10 lg:hidden"
        >
          <ul className="landing-shell">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="block py-3 text-3xl font-medium tracking-[-0.03em]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <SignInDialog />
    </>
  );
}

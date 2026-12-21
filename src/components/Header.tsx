"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/config/siteConfig";
import { LanguageButton, useLang, useT } from "./Language";
import { Logo } from "./Logo";
import { useQuote } from "./QuoteProvider";
import { IconClose, IconList, IconMenu, IconPhone } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const lang = useLang();
  const t = useT();
  const { count, ready, openList } = useQuote();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- close menu on navigation
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Transparent over the home hero photo; solid once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav item of the section in view (one-page site).
  const [active, setActive] = useState("home");
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.split("#")[1]).filter(Boolean);
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  const isActive = (href: string) => href.split("#")[1] === active;

  const overHero = pathname === "/" && !scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          overHero ? "bg-transparent" : "border-b border-line bg-white/90 backdrop-blur-xl"
        }`}
      >
        <div className="container-k flex h-[72px] items-center justify-between gap-4">
          <Link href="/" aria-label={`${siteConfig.name} home`} className="shrink-0">
            <Logo light={overHero} />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-[15px] xl:px-4 font-medium transition-colors ${
                  overHero
                    ? isActive(l.href) ? "bg-white/15 text-white" : "text-white/75 hover:text-white"
                    : isActive(l.href) ? "bg-cream text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {l.label[lang]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageButton short className={`h-11 min-w-11 rounded-full px-2.5 text-[15px] font-semibold ${overHero ? "text-white hover:bg-white/10" : "text-ink hover:bg-cream"}`} />
            <button
              type="button"
              onClick={() => { setOpen(false); openList(); }}
              aria-haspopup="dialog"
              className={`${overHero ? "btn-light" : "btn-primary"} relative !min-h-11 !px-4 sm:!px-5`}
              aria-label={`Quote list, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <IconList className="h-5 w-5" />
              <span className="hidden sm:inline">Quote list</span>
              {ready && count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-tan px-1 text-[11px] font-bold text-forest ring-2 ring-white">
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${overHero ? "text-white hover:bg-white/10" : "text-ink hover:bg-cream"}`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? t("Close menu", "Isara ang menu") : t("Open menu", "Buksan ang menu")}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>
      {/* Rendered outside <header>: its backdrop-filter would become the containing block
          for this fixed panel and collapse it to the header's height. */}
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-[72px] z-50 overflow-y-auto bg-white lg:hidden">
          <ul className="container-k flex flex-col py-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-16 items-center border-b border-line font-display text-[28px] font-semibold tracking-[-0.03em] ${isActive(l.href) ? "text-moss" : "text-ink"}`}
                >
                  {l.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-k space-y-3 pb-10">
            <a href={`tel:+${siteConfig.contact.mobileIntl}`} className="btn-secondary w-full">
              <IconPhone /> {t("Call", "Tumawag sa")} {siteConfig.contact.mobile}
            </a>
          </div>
        </nav>
      )}
    </>
  );
}

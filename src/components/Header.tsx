"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/config/siteConfig";
import { Logo } from "./Logo";
import { useQuote } from "./QuoteProvider";
import { IconClose, IconList, IconMenu, IconPhone, IconTruck } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const { count, ready } = useQuote();
  const [open, setOpen] = useState(false);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- close menu on navigation
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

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

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-white/60 bg-paper/85 shadow-[0_10px_30px_-22px_rgb(60_68_44/0.55)] backdrop-blur-md">
      <div className="hidden bg-forest text-[13px] text-sand sm:block">
        <div className="container-k flex h-9 items-center justify-between">
          <span className="inline-flex items-center gap-2">
            <IconTruck className="h-4 w-4 text-sage" />
            FREE delivery within Metro Manila for orders {siteConfig.freeDeliveryMinimum} and up
          </span>
          <a href={`tel:+${siteConfig.contact.mobileIntl}`} className="inline-flex items-center gap-1.5 hover:text-paper">
            <IconPhone className="h-4 w-4" /> {siteConfig.contact.mobile}
          </a>
        </div>
      </div>

      <div className="container-k flex h-[68px] items-center justify-between gap-4">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                isActive(l.href) ? "bg-gradient-to-b from-white to-cream text-forest shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(60_68_44/0.08),0_4px_10px_-6px_rgb(60_68_44/0.45)]" : "text-muted hover:text-forest"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#quote" onClick={() => setOpen(false)} className="btn-primary relative !min-h-11 !px-4 sm:!px-5" aria-label={`Quote list, ${count} items`}>
            <IconList className="h-5 w-5" />
            <span className="hidden sm:inline">Quote List</span>
            {ready && count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-to-b from-[#c5cca9] to-sage px-1 text-[11px] font-bold text-forest shadow-[0_2px_0_#5a6542] ring-2 ring-paper">
                {count}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-forest hover:bg-sand/60 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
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
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-[68px] z-50 overflow-y-auto bg-paper sm:top-[104px] lg:hidden">
          <ul className="container-k flex flex-col py-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-14 items-center border-b border-forest/10 font-display text-2xl ${isActive(l.href) ? "text-moss" : "text-forest"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-k space-y-3 pb-10">
            <a href={`tel:+${siteConfig.contact.mobileIntl}`} className="btn-secondary w-full">
              <IconPhone /> Call {siteConfig.contact.mobile}
            </a>
          </div>
        </nav>
      )}
    </>
  );
}

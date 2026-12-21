import { Suspense } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";
import faqs from "../../data/faq.json";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { Kits } from "@/components/Kits";
import { SupplyCalculator } from "@/components/SupplyCalculator";
import { QuoteButton } from "@/components/QuoteButton";
import {
  IconArrow, IconBed, IconBuilding, IconChat, IconClock, IconCross, IconDownload, IconHome, IconList,
  IconMail, IconPhone, IconPin, IconPlus, IconShield, IconStore, IconTag, IconTruck, IconUtensils, IconViber, IconMessenger,
} from "@/components/Icons";

const perks = [
  { icon: IconTruck, title: "Free delivery", text: `Metro Manila, ${siteConfig.freeDeliveryMinimum}+ orders` },
  { icon: IconTag, title: "Bulk pricing", text: "Special rates for sellers" },
  { icon: IconChat, title: "Fast replies", text: "Viber, Messenger or call" },
  { icon: IconShield, title: "Official receipts", text: "VAT-registered supplier" },
];

const brands = [
  { name: "3M", src: "/images/brands/3m.webp", fill: false },
  { name: "Scotch-Brite", src: "/images/brands/scotchbrite.webp", fill: true },
  { name: "Lysol", src: "/images/brands/lysol.webp", fill: false },
  { name: "Green Cross", src: "/images/brands/greencross.webp", fill: false },
  { name: "Zonrox", src: "/images/brands/zonrox.webp", fill: true },
  { name: "Glade", src: "/images/brands/glade.webp", fill: false },
];

const audiences = [
  { icon: IconStore, label: "Sellers & sari-sari stores" },
  { icon: IconBed, label: "Hotels & resorts" },
  { icon: IconUtensils, label: "Restaurants & canteens" },
  { icon: IconBuilding, label: "Offices & buildings" },
  { icon: IconCross, label: "Clinics & schools" },
  { icon: IconHome, label: "Households" },
];

const values = [
  { icon: IconShield, t: "Dependable quality", d: "Products we trust ourselves, from everyday walis to genuine 3M floor pads." },
  { icon: IconTag, t: "Honest quotations", d: "VAT-inclusive quotes and special bulk rates. Walang hidden charges." },
  { icon: IconChat, t: "Personal service", d: "You talk to the family, not a call center. Sasagutin ka namin agad." },
  { icon: IconTruck, t: "On-time delivery", d: "Scheduled deliveries across Metro Manila and nearby provinces." },
];

const steps = [
  { t: "Browse and add", d: "Find items in the catalog and tap “Add to Quote”. Pick size, color and quantity." },
  { t: "Send your list", d: "Send it through Viber, Messenger, email or the form below." },
  { t: "Get your quote", d: "We reply with your quotation, stock and delivery schedule." },
  { t: "Confirm and receive", d: "Confirm by chat or call, and we deliver to your door." },
];

function SectionHead({ title, sub, center = false, dark = false }: { title: string; sub?: string; center?: boolean; dark?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className={`font-display text-[36px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[52px] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-[17px] leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

export default function Home() {
  const c = siteConfig.contact;
  return (
    <>
      {/* ───────── HERO: full-bleed photo ───────── */}
      <section id="home" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-white">
        <Image src="/images/hero/hero.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[center_65%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(23_28_20/0.85)_0%,rgb(23_28_20/0.55)_45%,rgb(23_28_20/0.05)_100%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-forest-deep/90 via-forest-deep/40 to-transparent" />

        <div className="container-k flex flex-1 flex-col justify-end pb-8 pt-36 sm:pb-12">
          <p className="hero-in text-[15px] font-medium text-tan">Janitorial and custodial supplies for Metro Manila and Luzon</p>
          <h1 className="hero-in mt-5 max-w-[15ch] font-display text-[48px] font-semibold leading-[0.95] tracking-[-0.045em] [animation-delay:80ms] sm:text-[76px] lg:text-[96px]">
            Clean spaces start with the right supplies.
          </h1>
          <p className="hero-in mt-7 max-w-xl text-[17px] leading-relaxed text-white/75 [animation-delay:160ms] sm:text-lg">
            Brooms, mops, floor pads, trash bags and bins for offices, hotels, restaurants, sellers and homes. Build your list and we&apos;ll send your quote.
          </p>
          <div className="hero-in mt-9 grid gap-3 [animation-delay:240ms] sm:flex">
            <a href="#products" className="btn-light !min-h-13 !px-7">Browse products <IconArrow className="h-5 w-5" /></a>
            <QuoteButton className="btn-ghost-dark !min-h-13 !px-7"><IconList className="h-5 w-5" /> Request a quote</QuoteButton>
          </div>

          <ul className="mt-14 grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {perks.map(({ icon: I, title, text }) => (
              <li key={title} className="flex items-start gap-3 py-5 pr-4 lg:py-6">
                <I className="mt-0.5 h-5 w-5 shrink-0 text-tan" />
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold">{title}</p>
                  <p className="text-[13.5px] leading-snug text-white/60">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── BRANDS ───────── */}
      <section className="border-b border-line bg-white py-12 sm:py-14" aria-labelledby="brands-h">
        <div className="container-k grid items-center gap-6 lg:grid-cols-[200px_1fr] lg:gap-10">
          <div>
            <h2 id="brands-h" className="font-display text-[26px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">Brands we carry</h2>
            <p className="mt-1.5 text-[14px] text-muted">Genuine products from names you trust.</p>
          </div>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {brands.map((b) => (
              <li key={b.name} className={`relative h-20 overflow-hidden rounded-2xl ring-1 ring-line sm:h-24 ${b.fill ? "" : "bg-white"}`}>
                <Image
                  src={b.src}
                  alt={b.name}
                  fill
                  sizes="(min-width: 640px) 180px, 33vw"
                  className={b.fill ? "object-cover" : "object-contain p-3 sm:p-4"}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── KITS ───────── */}
      <section id="kits" className="container-k scroll-mt-20 pt-24 sm:pt-32" aria-labelledby="kits-h">
        <div id="kits-h"><SectionHead title="Start with a ready-made kit" sub="Add a full set in one tap, then change the quantities to fit your place." /></div>
        <div className="mt-10"><Kits /></div>
      </section>

      {/* ───────── PRODUCTS ───────── */}
      <section id="products" className="container-k scroll-mt-20 py-24 sm:py-32" aria-labelledby="products-h">
        <div id="products-h">
          <SectionHead title="Our products" sub="Tap “Add to Quote” on what you need and we'll send a personal quotation. No checkout, no payment online." />
          <a href="/klynstar-catalog.pdf" download className="btn-secondary mt-6"><IconDownload className="h-5 w-5" /> Download catalog (PDF)</a>
        </div>
        <div className="mt-10">
          <Suspense fallback={<div className="h-96" />}>
            <CatalogBrowser />
          </Suspense>
        </div>
      </section>

      {/* ───────── CALCULATOR ───────── */}
      <section id="calculator" className="container-k scroll-mt-20 pb-24 sm:pb-32" aria-labelledby="calc-h">
        <div id="calc-h"><SectionHead title="How much do you need each month?" sub="Tell us about your office and get a starting list you can send for a quote." /></div>
        <div className="mt-10"><SupplyCalculator /></div>
      </section>

      {/* ───────── ABOUT ───────── */}
      <section id="about" className="scroll-mt-20 border-y border-line bg-white py-24 sm:py-32" aria-labelledby="about-h">
        <div className="container-k grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <figure>
            <Image
              src="/images/about/supplies.png"
              alt="Klynstar supplies: Brute trash bin, mop bucket and wringer, janitor cart, mops, brooms, floor pads, gloves, tissue and a wet floor sign"
              width={678}
              height={450}
              sizes="(max-width: 1024px) 100vw, 640px"
              className="h-auto w-full"
            />
          </figure>

          <div>
            <h2 id="about-h" className="font-display text-[36px] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[52px]">
              A family business built on clean, honest service.
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-muted">
              {siteConfig.name} began as a small family venture supplying cleaning tools to neighbors and nearby offices. Today we&apos;re a trusted distributor of janitorial and custodial supplies for businesses, institutions, sellers and households.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">
              We don&apos;t manufacture. We source, so we can find the right product for your needs and budget, whether it&apos;s one dozen mop heads or a truckload of trash bags. Kung wala sa catalog, itanong lang.
            </p>
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-ink">Areas we deliver to</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {siteConfig.serviceArea.map((a) => (
                  <li key={a} className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3.5 py-1.5 text-[14px] font-medium text-forest">
                    <IconPin className="h-4 w-4 text-moss" /> {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="container-k mt-20">
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: I, t, d }) => (
              <li key={t} className="border-t border-ink pt-5">
                <I className="h-6 w-6 text-moss" />
                <p className="mt-4 font-display text-[21px] font-semibold tracking-[-0.02em] text-ink">{t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ul>

          <div className="mt-20 rounded-[var(--radius-card)] bg-paper p-6 sm:p-8">
            <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">Who we supply</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
              {audiences.map(({ icon: I, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-[14.5px] font-medium leading-tight text-forest">
                  <I className="h-5 w-5 shrink-0 text-moss" /> {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── HOW TO ORDER ───────── */}
      <section id="how" className="scroll-mt-20 bg-forest py-24 text-white sm:py-32" aria-labelledby="how-h">
        <div className="container-k">
          <div id="how-h"><SectionHead dark title="Get a quote in four steps" sub="No account and no online payment. We confirm everything with you by chat or call." /></div>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s.t} className="border-t border-white/20 pt-6">
                <span className="font-display text-[56px] font-semibold leading-none tracking-[-0.04em] text-tan">{i + 1}</span>
                <p className="mt-5 text-lg font-semibold">{s.t}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid gap-3 sm:flex">
            <QuoteButton className="btn-light"><IconList className="h-5 w-5" /> Open quote list</QuoteButton>
            <a href={siteConfig.messaging.viber} className="btn-ghost-dark"><IconViber className="h-5 w-5" /> Viber</a>
            <a href={siteConfig.messaging.messenger} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark"><IconMessenger className="h-5 w-5" /> Messenger</a>
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="scroll-mt-20 border-t border-line bg-white py-24 sm:py-32" aria-labelledby="faq-h">
        <div className="container-k grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <div id="faq-h"><SectionHead title="Mga madalas itanong" /></div>
            <div className="mt-8 rounded-[var(--radius-card)] bg-paper p-6">
              <h3 className="font-semibold text-ink">Terms at a glance</h3>
              <ul className="mt-3 space-y-2.5 text-[14.5px] leading-snug text-muted">
                {siteConfig.terms.map((t) => <li key={t} className="flex gap-2.5"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-moss" />{t}</li>)}
              </ul>
            </div>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-[18px] font-medium tracking-[-0.01em] text-ink sm:text-[20px] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-forest transition-transform group-open:rotate-45">
                    <IconPlus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 pr-12 text-[16px] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── QUOTE + CONTACT ───────── */}
      <section id="quote" className="container-k scroll-mt-20 py-24 sm:py-32" aria-labelledby="quote-h">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div id="quote-h"><SectionHead title="Request a quote" sub="This isn't a checkout, and nothing is paid here. Send your list and we'll reply with your quotation, stock and delivery schedule." /></div>
            <QuoteButton className="btn-primary mt-8 !min-h-13 !px-7"><IconList className="h-5 w-5" /> Open quote list</QuoteButton>
          </div>
          <ul className="grid gap-4 text-[15px] sm:grid-cols-3 lg:max-w-xl lg:grid-cols-1">
            <li className="flex items-start gap-3">
              <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
              <span><a href={`tel:+${c.mobileIntl}`} className="font-semibold text-ink hover:underline">{c.mobile}</a> <span className="text-muted">or {c.phones.join(", ")}</span></span>
            </li>
            <li className="flex items-start gap-3">
              <IconMail className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
              <a href={`mailto:${c.email}`} className="break-all font-semibold text-ink hover:underline">{c.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
              <span className="text-muted">{siteConfig.hours.slice(0, 2).map((h) => <span key={h.days} className="block"><span className="font-semibold text-ink">{h.days}</span> {h.time}</span>)}</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

import { Suspense } from "react";
import { siteConfig } from "@/config/siteConfig";
import { categories, products } from "@/lib/products";
import testimonials from "../../data/testimonials.json";
import faqs from "../../data/faq.json";
import { HeroStage } from "@/components/HeroStage";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { QuoteView } from "@/components/QuoteView";
import { KMark } from "@/components/Logo";
import {
  IconArrow, IconBed, IconBuilding, IconChat, IconClock, IconCross, IconHome, IconList,
  IconMail, IconPhone, IconPin, IconPlus, IconShield, IconStore, IconTag, IconTruck, IconUtensils, IconViber, IconMessenger,
} from "@/components/Icons";

const perks = [
  { icon: IconTruck, title: "Free Delivery", text: `Metro Manila, ${siteConfig.freeDeliveryMinimum}+ orders` },
  { icon: IconTag, title: "Bulk Orders", text: "Special rates for resellers" },
  { icon: IconChat, title: "Fast Replies", text: "Viber, Messenger or call" },
  { icon: IconShield, title: "Official Receipts", text: "VAT-registered supplier" },
];

const audiences = [
  { icon: IconStore, label: "Resellers & sari-sari stores" },
  { icon: IconBed, label: "Hotels & resorts" },
  { icon: IconUtensils, label: "Restaurants & canteens" },
  { icon: IconBuilding, label: "Offices & buildings" },
  { icon: IconCross, label: "Clinics & schools" },
  { icon: IconHome, label: "Households" },
];

const values = [
  { n: "01", t: "Dependable quality", d: "Products we trust ourselves — from everyday walis to genuine 3M floor pads." },
  { n: "02", t: "Honest quotations", d: "VAT-inclusive quotes, special rates for bulk, walang hidden charges." },
  { n: "03", t: "Personal service", d: "You talk to the family, not a call center. Sasagutin ka namin agad." },
  { n: "04", t: "On-time delivery", d: "Scheduled deliveries across Metro Manila and nearby provinces." },
];

const steps = [
  { t: "Browse & add", d: "Find items in the catalog and tap “Quote”. Pick size, color and quantity." },
  { t: "Send your list", d: "Send it via Viber, Messenger, email or the form below." },
  { t: "Get your quote", d: "We reply with your quotation, stock and delivery schedule." },
  { t: "Confirm & receive", d: "Confirm by chat or call — we deliver to your door." },
];

const clientPlaceholders = ["Your Client", "Hotel Co.", "BPO Corp.", "Resto Group", "City School", "Mall Admin"];

function SectionHead({ kicker, title, em, sub, center = false }: { kicker: string; title: string; em: string; sub?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-xs font-extrabold tracking-[0.2em] text-moss">{kicker}</p>
      <h2 className="display-title mt-2 text-[34px] leading-[1.08] sm:text-5xl">
        {title} <em className="italic text-moss">{em}</em>
      </h2>
      {sub && <p className="mt-3 text-[16px] leading-relaxed text-muted">{sub}</p>}
    </div>
  );
}

export default function Home() {
  const c = siteConfig.contact;
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section id="home" className="relative scroll-mt-28 overflow-hidden">
        <div className="container-k grid items-center gap-10 pb-12 pt-8 sm:pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-16">
          <div>
            <span className="eyebrow">Janitorial & custodial supplies</span>
            <h1 className="display-title mt-5 text-[40px] leading-[1.03] sm:text-[56px] lg:text-[64px]">
              Clean spaces start with <em className="font-normal italic text-moss">the right supplies</em>.
            </h1>
            <p className="mt-5 max-w-lg text-[16.5px] leading-relaxed text-muted sm:text-[17px]">
              Brooms, mops, floor pads, trash bags, bins and more — supplied to offices, hotels, restaurants, resellers and homes. Build your list and we&apos;ll send your quote. <span className="font-semibold text-forest">Walang hassle.</span>
            </p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <a href="#products" className="btn-primary">Browse Products <IconArrow className="h-5 w-5" /></a>
              <a href="#quote" className="btn-secondary"><IconList className="h-5 w-5" /> Request a Quote</a>
            </div>
            <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-forest/15 pt-6">
              {[
                [`${products.length}+`, "Products"],
                [`${categories.length}`, "Categories"],
                [`${siteConfig.serviceArea.length}`, "Areas served"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-3xl font-semibold text-forest">{n}</dd>
                  <dd className="text-[13px] text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroStage />
        </div>

        <div className="container-k">
          <ul className="card-3d grid grid-cols-2 gap-1 bg-white p-1.5 lg:grid-cols-4">
            {perks.map(({ icon: I, title, text }) => (
              <li key={title} className="flex items-center gap-3 rounded-lg px-3 py-3.5 sm:px-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-forest text-paper"><I className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="text-[14px] font-bold text-forest sm:text-[15px]">{title}</p>
                  <p className="text-[12px] leading-snug text-muted sm:text-[13px]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── PRODUCTS ───────── */}
      <section id="products" className="container-k mt-20 scroll-mt-20 sm:mt-24 sm:scroll-mt-28" aria-labelledby="products-h">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div id="products-h"><SectionHead kicker="CATALOG" title="Our" em="products" sub="Tap “Quote” on what you need — we'll send a personal quotation. Hindi kailangan mag-checkout." /></div>
        </div>
        <div className="mt-8">
          <Suspense fallback={<div className="h-96" />}>
            <CatalogBrowser />
          </Suspense>
        </div>
      </section>

      {/* ───────── ABOUT ───────── */}
      <section id="about" className="mt-24 scroll-mt-20 sm:scroll-mt-28" aria-labelledby="about-h">
        <div className="container-k grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div className="relative order-2 md:order-1">
            <div className="panel-dark relative grid aspect-[4/3] place-items-center overflow-hidden rounded-2xl">
              <KMark variant="plain" className="absolute -right-10 -top-10 h-64 w-64 opacity-[0.08] [&_rect]:fill-paper [&_path]:fill-paper" />
              <div className="text-center">
                <KMark className="mx-auto h-28 w-28 sm:h-36 sm:w-36" />
                <p className="mt-4 font-display text-2xl font-bold text-paper sm:text-3xl">Klynstar</p>
                <p className="mt-1 text-[11px] font-extrabold tracking-[0.36em] text-tan">MARKETING</p>
                <p className="mx-auto mt-4 max-w-xs px-4 text-sm italic text-sand/80">“{siteConfig.tagline}”</p>
              </div>
            </div>
            <div className="panel-dark absolute -bottom-6 right-3 flex items-center gap-3 rounded-xl px-4 py-3 text-paper sm:right-6">
              <KMark className="h-10 w-10" />
              <p className="text-sm leading-tight"><span className="font-bold">Family-owned</span><br /><span className="text-sand/80">Filipino distributor</span></p>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div id="about-h"><SectionHead kicker="ABOUT US" title="A family business built on" em="clean, honest service" /></div>
            <p className="mt-5 text-[16px] leading-relaxed text-muted">
              {siteConfig.name} began as a small family venture supplying cleaning tools to neighbors and nearby offices. Today we&apos;re a trusted distributor of janitorial and custodial supplies for businesses, institutions, resellers and households.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              We don&apos;t manufacture — <span className="font-semibold text-forest">we source.</span> So we can find the right product for your needs and budget, whether it&apos;s one dozen mop heads or a truckload of trash bags. Kung wala sa catalog, itanong lang.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {siteConfig.serviceArea.map((a) => (
                <li key={a} className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-[13px] font-semibold text-forest shadow-[0_0_0_1px_rgb(60_68_44/0.12),0_2px_0_rgb(60_68_44/0.08)]">
                  <IconPin className="h-4 w-4 text-moss" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-k mt-16">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.t} className="card-3d lift bg-white p-5 sm:p-6">
                <span className="font-display text-3xl font-semibold text-sage">{v.n}</span>
                <p className="mt-2 text-[17px] font-bold text-forest">{v.t}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{v.d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-center text-xs font-extrabold tracking-[0.2em] text-moss">WHO WE SERVE</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {audiences.map(({ icon: I, label }) => (
              <li key={label} className="flex items-center gap-2.5 rounded-lg bg-white p-3 text-[13.5px] font-semibold leading-tight text-forest shadow-[0_0_0_1px_rgb(60_68_44/0.1)]">
                <I className="h-5 w-5 shrink-0 text-moss" /> {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── HOW TO ORDER ───────── */}
      <section id="how" className="container-k mt-24 scroll-mt-20 sm:scroll-mt-28" aria-labelledby="how-h">
        <div className="panel-dark rounded-2xl p-6 text-sand sm:p-10">
          <p className="text-xs font-extrabold tracking-[0.2em] text-sage">HOW TO ORDER</p>
          <h2 id="how-h" className="mt-2 font-display text-[34px] leading-tight text-paper sm:text-5xl">Quote in 4 easy steps</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="border-t border-sand/20 pt-5">
                <span className="font-display text-4xl font-semibold text-sage">0{i + 1}</span>
                <p className="mt-2 text-lg font-bold text-paper">{s.t}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-sand/80">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-9 grid gap-3 sm:flex">
            <a href="#quote" className="btn-light"><IconList className="h-5 w-5" /> Open Quote List</a>
            <a href={siteConfig.messaging.viber} className="btn-ghost-dark"><IconViber className="h-5 w-5" /> Viber</a>
            <a href={siteConfig.messaging.messenger} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark"><IconMessenger className="h-5 w-5" /> Messenger</a>
          </div>
        </div>
      </section>

      {/* ───────── TESTIMONIALS ───────── */}
      <section className="container-k mt-24" aria-labelledby="t-h">
        <div id="t-h"><SectionHead center kicker="KIND WORDS" title="Trusted by" em="suki across Luzon" /></div>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="card-3d flex flex-col bg-white p-6">
              <span className="font-display text-5xl leading-none text-sage" aria-hidden="true">&ldquo;</span>
              <blockquote className="mt-1 flex-1 text-[15.5px] leading-relaxed text-ink">{t.quote}</blockquote>
              <figcaption className="mt-5 border-t border-forest/10 pt-4">
                <p className="font-bold text-forest">{t.name}</p>
                <p className="text-[13px] text-muted">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Clients (placeholder logos)">
          {clientPlaceholders.map((n) => (
            <li key={n} className="grid h-14 place-items-center rounded-lg border border-dashed border-forest/25 px-2 text-center text-[12px] font-bold tracking-wide text-muted/80">{n}</li>
          ))}
        </ul>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="container-k mt-24 scroll-mt-20 sm:scroll-mt-28" aria-labelledby="faq-h">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <div id="faq-h"><SectionHead kicker="FAQ" title="Mga madalas" em="itanong" /></div>
            <div className="card-3d mt-6 bg-white p-5">
              <p className="font-bold text-forest">Terms at a glance</p>
              <ul className="mt-3 space-y-2 text-[14px] text-muted">
                {siteConfig.terms.map((t) => <li key={t} className="flex gap-2"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-moss" />{t}</li>)}
              </ul>
            </div>
          </div>
          <div className="card-3d divide-y divide-forest/10 bg-white px-5 sm:px-7">
            {faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[16px] font-bold text-forest sm:text-[17px] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <IconPlus className="h-5 w-5 shrink-0 text-moss transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-5 pr-6 text-[15px] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── QUOTE + CONTACT ───────── */}
      <section id="quote" className="container-k mt-24 scroll-mt-20 sm:scroll-mt-28" aria-labelledby="quote-h">
        <div id="quote-h"><SectionHead kicker="QUOTE & CONTACT" title="Request a" em="quote" sub="Hindi ito checkout — walang bayad dito. Send your list and we'll reply with your quotation, stock and delivery schedule." /></div>
        <ul className="mt-6 grid gap-2 sm:grid-cols-3">
          <li className="card-3d flex items-start gap-3 bg-white p-4">
            <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
            <span className="text-[14.5px]"><a href={`tel:+${c.mobileIntl}`} className="font-bold text-forest hover:underline">{c.mobile}</a><br /><span className="text-muted">{c.phones.join(" · ")}</span></span>
          </li>
          <li className="card-3d flex items-start gap-3 bg-white p-4">
            <IconMail className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
            <a href={`mailto:${c.email}`} className="break-all text-[14.5px] font-bold text-forest hover:underline">{c.email}</a>
          </li>
          <li className="card-3d flex items-start gap-3 bg-white p-4">
            <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
            <span className="text-[14.5px] text-muted">{siteConfig.hours.slice(0, 2).map((h) => <span key={h.days} className="block"><span className="font-bold text-forest">{h.days}</span> {h.time}</span>)}</span>
          </li>
        </ul>
        <div className="mt-8">
          <QuoteView />
        </div>
      </section>
    </>
  );
}

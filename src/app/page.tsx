import { Suspense } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";
import faqs from "../../data/faq.json";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { Kits } from "@/components/Kits";
import { SupplyCalculator } from "@/components/SupplyCalculator";
import { T } from "@/components/Language";
import { QuoteButton } from "@/components/QuoteButton";
import {
  IconArrow, IconBed, IconBuilding, IconChat, IconClock, IconCross, IconDownload, IconHome, IconList,
  IconMail, IconPhone, IconPin, IconPlus, IconShield, IconStore, IconTag, IconTruck, IconUtensils, IconViber, IconMessenger,
} from "@/components/Icons";
import type { Both } from "@/lib/lang";

const perks = [
  { icon: IconTruck, title: { en: "Free delivery", tl: "Libreng delivery" }, text: { en: `Metro Manila, ${siteConfig.freeDeliveryMinimum}+ orders`, tl: `Metro Manila, order na ${siteConfig.freeDeliveryMinimum} pataas` } },
  { icon: IconTag, title: { en: "Bulk pricing", tl: "Presyong maramihan" }, text: { en: "Special rates for sellers", tl: "Espesyal na presyo sa nagtitinda" } },
  { icon: IconChat, title: { en: "Fast replies", tl: "Mabilis sumagot" }, text: { en: "Viber, Messenger or call", tl: "Viber, Messenger o tawag" } },
  { icon: IconShield, title: { en: "Official receipts", tl: "May official receipt" }, text: { en: "VAT-registered supplier", tl: "VAT-registered na supplier" } },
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
  { icon: IconStore, label: { en: "Sellers & sari-sari stores", tl: "Nagtitinda at sari-sari store" } },
  { icon: IconBed, label: { en: "Hotels & resorts", tl: "Hotel at resort" } },
  { icon: IconUtensils, label: { en: "Restaurants & canteens", tl: "Restaurant at canteen" } },
  { icon: IconBuilding, label: { en: "Offices & buildings", tl: "Opisina at gusali" } },
  { icon: IconCross, label: { en: "Clinics & schools", tl: "Klinika at paaralan" } },
  { icon: IconHome, label: { en: "Households", tl: "Mga tahanan" } },
];

const values = [
  { icon: IconShield, t: { en: "Dependable quality", tl: "Maaasahang kalidad" }, d: { en: "Products we trust ourselves, from everyday brooms to genuine 3M floor pads.", tl: "Mga produktong pinagkakatiwalaan din namin, mula walis hanggang tunay na 3M floor pads." } },
  { icon: IconTag, t: { en: "Honest quotations", tl: "Tapat na quotation" }, d: { en: "VAT-inclusive quotes and special bulk rates. No hidden charges.", tl: "Kasama na ang VAT at may espesyal na presyo sa maramihan. Walang tagong bayad." } },
  { icon: IconChat, t: { en: "Personal service", tl: "Personal na serbisyo" }, d: { en: "You talk to the family, not a call center.", tl: "Pamilya ang kausap ninyo, hindi call center." } },
  { icon: IconTruck, t: { en: "On-time delivery", tl: "Nasa oras na delivery" }, d: { en: "Scheduled deliveries across Metro Manila and nearby provinces.", tl: "Naka-schedule na delivery sa Metro Manila at kalapit na probinsya." } },
];

const steps = [
  { t: { en: "Browse and add", tl: "Pumili at idagdag" }, d: { en: "Find items in the catalog and tap “Add to Quote”. Pick size, color and quantity.", tl: "Hanapin sa catalog at pindutin ang “Idagdag”. Piliin ang size, kulay at dami." } },
  { t: { en: "Send your list", tl: "I-send ang list" }, d: { en: "Send it through Viber, Messenger, email or the form below.", tl: "I-send sa Viber, Messenger, email o sa form." } },
  { t: { en: "Get your quote", tl: "Tanggapin ang quotation" }, d: { en: "We reply with your quotation, stock and delivery schedule.", tl: "Sasagot kami ng quotation, stock at delivery schedule." } },
  { t: { en: "Confirm and receive", tl: "Kumpirmahin at tanggapin" }, d: { en: "Confirm by chat or call, and we deliver to your door.", tl: "Kumpirmahin sa chat o tawag, at ihahatid namin sa inyo." } },
];

function SectionHead({ title, sub, center = false, dark = false }: { title: Both; sub?: Both; center?: boolean; dark?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <h2 className={`font-display text-[36px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[52px] ${dark ? "text-white" : "text-ink"}`}><T {...title} /></h2>
      {sub && <p className={`mt-4 text-[17px] leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}><T {...sub} /></p>}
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
          <p className="hero-in text-[15px] font-medium text-tan"><T en="Janitorial and custodial supplies for Metro Manila and Luzon" tl="Mga gamit panlinis para sa Metro Manila at Luzon" /></p>
          <h1 className="hero-in mt-5 max-w-[15ch] font-display text-[48px] font-semibold leading-[0.95] tracking-[-0.045em] [animation-delay:80ms] sm:text-[76px] lg:text-[96px]">
            <T en="Clean spaces start with the right supplies." tl="Malinis na lugar, tamang gamit ang simula." />
          </h1>
          <p className="hero-in mt-7 max-w-xl text-[17px] leading-relaxed text-white/75 [animation-delay:160ms] sm:text-lg">
            <T en="Brooms, mops, floor pads, trash bags and bins for offices, hotels, restaurants, sellers and homes. Build your list and we'll send your quote." tl="Walis, mop, floor pads, trash bag at basurahan para sa opisina, hotel, restaurant, nagtitinda at tahanan. Gumawa ng list at sasagutin namin ng quotation." />
          </p>
          <div className="hero-in mt-9 grid gap-3 [animation-delay:240ms] sm:flex">
            <a href="#products" className="btn-light !min-h-13 !px-7"><T en="Browse products" tl="Tingnan ang products" /> <IconArrow className="h-5 w-5" /></a>
            <QuoteButton className="btn-ghost-dark !min-h-13 !px-7"><IconList className="h-5 w-5" /> <T en="Request a quote" tl="Humingi ng quote" /></QuoteButton>
          </div>

          <ul className="mt-14 grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {perks.map(({ icon: I, title, text }) => (
              <li key={title.en} className="flex items-start gap-3 py-5 pr-4 lg:py-6">
                <I className="mt-0.5 h-5 w-5 shrink-0 text-tan" />
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold"><T {...title} /></p>
                  <p className="text-[13.5px] leading-snug text-white/60"><T {...text} /></p>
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
            <h2 id="brands-h" className="font-display text-[26px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"><T en="Brands we carry" tl="Mga brand namin" /></h2>
            <p className="mt-1.5 text-[14px] text-muted"><T en="Genuine products from names you trust." tl="Tunay na produkto mula sa mga kilalang pangalan." /></p>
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
        <div id="kits-h"><SectionHead title={{ en: "Start with a ready-made kit", tl: "Magsimula sa handang kit" }} sub={{ en: "Add a full set in one tap, then change the quantities to fit your place.", tl: "Isang pindot, kumpletong set na. Ayusin ang dami ayon sa lugar ninyo." }} /></div>
        <div className="mt-10"><Kits /></div>
      </section>

      {/* ───────── PRODUCTS ───────── */}
      <section id="products" className="container-k scroll-mt-20 py-24 sm:py-32" aria-labelledby="products-h">
        <div id="products-h">
          <SectionHead title={{ en: "Our products", tl: "Mga produkto namin" }} sub={{ en: "Tap “Add to Quote” on what you need and we'll send a personal quotation. No checkout, no payment online.", tl: "Pindutin ang “Idagdag” sa kailangan ninyo at magpapadala kami ng quotation. Walang checkout at walang online payment." }} />
          <a href="/klynstar-catalog.pdf" download className="btn-secondary mt-6"><IconDownload className="h-5 w-5" /> <T en="Download catalog (PDF)" tl="I-download ang catalog (PDF)" /></a>
        </div>
        <div className="mt-10">
          <Suspense fallback={<div className="h-96" />}>
            <CatalogBrowser />
          </Suspense>
        </div>
      </section>

      {/* ───────── CALCULATOR ───────── */}
      <section id="calculator" className="container-k scroll-mt-20 pb-24 sm:pb-32" aria-labelledby="calc-h">
        <div id="calc-h"><SectionHead title={{ en: "How much do you need each month?", tl: "Gaano karami ang kailangan bawat buwan?" }} sub={{ en: "Tell us about your office and get a starting list you can send for a quote.", tl: "Ilagay ang detalye ng opisina at makakuha ng panimulang list na puwedeng i-send para sa quotation." }} /></div>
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
              <T en="A family business built on clean, honest service." tl="Negosyo ng pamilya na malinis at tapat ang serbisyo." />
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-muted">
              <T en={`${siteConfig.name} began as a small family venture supplying cleaning tools to neighbors and nearby offices. Today we're a trusted distributor of janitorial and custodial supplies for businesses, institutions, sellers and households.`} tl={`Ang ${siteConfig.name} ay nagsimula bilang maliit na negosyo ng pamilya na nagbebenta ng gamit panlinis sa mga kapitbahay at kalapit na opisina. Ngayon, pinagkakatiwalaan na kaming distributor ng mga negosyo, institusyon, nagtitinda at tahanan.`} />
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">
              <T en="We don't manufacture. We source, so we can find the right product for your needs and budget, whether it's one dozen mop heads or a truckload of trash bags. If it's not in the catalog, just ask." tl="Hindi kami gumagawa ng produkto. Naghahanap kami ng tamang gamit para sa kailangan at budget ninyo, isang dosenang mop head man o isang truck ng trash bag. Kung wala sa catalog, itanong lang." />
            </p>
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-ink"><T en="Areas we deliver to" tl="Mga lugar na dinedeliveran namin" /></h3>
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
              <li key={t.en} className="border-t border-ink pt-5">
                <I className="h-6 w-6 text-moss" />
                <p className="mt-4 font-display text-[21px] font-semibold tracking-[-0.02em] text-ink"><T {...t} /></p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted"><T {...d} /></p>
              </li>
            ))}
          </ul>

          <div className="mt-20 rounded-[var(--radius-card)] bg-paper p-6 sm:p-8">
            <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink"><T en="Who we supply" tl="Sino ang sinusuplayan namin" /></h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
              {audiences.map(({ icon: I, label }) => (
                <li key={label.en} className="flex items-center gap-2.5 text-[14.5px] font-medium leading-tight text-forest">
                  <I className="h-5 w-5 shrink-0 text-moss" /> <T {...label} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── HOW TO ORDER ───────── */}
      <section id="how" className="scroll-mt-20 bg-forest py-24 text-white sm:py-32" aria-labelledby="how-h">
        <div className="container-k">
          <div id="how-h"><SectionHead dark title={{ en: "Get a quote in four steps", tl: "Kumuha ng quotation sa apat na hakbang" }} sub={{ en: "No account and no online payment. We confirm everything with you by chat or call.", tl: "Walang account at walang online payment. Kinukumpirma namin ang lahat sa chat o tawag." }} /></div>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s.t.en} className="border-t border-white/20 pt-6">
                <span className="font-display text-[56px] font-semibold leading-none tracking-[-0.04em] text-tan">{i + 1}</span>
                <p className="mt-5 text-lg font-semibold"><T {...s.t} /></p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65"><T {...s.d} /></p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid gap-3 sm:flex">
            <QuoteButton className="btn-light"><IconList className="h-5 w-5" /> <T en="Open quote list" tl="Buksan ang quote list" /></QuoteButton>
            <a href={siteConfig.messaging.viber} className="btn-ghost-dark"><IconViber className="h-5 w-5" /> Viber</a>
            <a href={siteConfig.messaging.messenger} target="_blank" rel="noopener noreferrer" className="btn-ghost-dark"><IconMessenger className="h-5 w-5" /> Messenger</a>
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section id="faq" className="scroll-mt-20 border-t border-line bg-white py-24 sm:py-32" aria-labelledby="faq-h">
        <div className="container-k grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <div id="faq-h"><SectionHead title={{ en: "Frequently asked questions", tl: "Mga madalas itanong" }} /></div>
            <div className="mt-8 rounded-[var(--radius-card)] bg-paper p-6">
              <h3 className="font-semibold text-ink"><T en="Terms at a glance" tl="Mga patakaran sa madaling salita" /></h3>
              <ul className="mt-3 space-y-2.5 text-[14.5px] leading-snug text-muted">
                {siteConfig.terms.map((t) => <li key={t.en} className="flex gap-2.5"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-moss" /><span><T {...t} /></span></li>)}
              </ul>
            </div>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q.en} className="group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-[18px] font-medium tracking-[-0.01em] text-ink sm:text-[20px] [&::-webkit-details-marker]:hidden">
                  <T {...f.q} />
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-forest transition-transform group-open:rotate-45">
                    <IconPlus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 pr-12 text-[16px] leading-relaxed text-muted"><T {...f.a} /></p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── QUOTE + CONTACT ───────── */}
      <section id="quote" className="container-k scroll-mt-20 py-24 sm:py-32" aria-labelledby="quote-h">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div id="quote-h"><SectionHead title={{ en: "Request a quote", tl: "Humingi ng quotation" }} sub={{ en: "This isn't a checkout, and nothing is paid here. Send your list and we'll reply with your quotation, stock and delivery schedule.", tl: "Hindi ito checkout at walang babayaran dito. I-send ang list at sasagot kami ng quotation, stock at delivery schedule." }} /></div>
            <QuoteButton className="btn-primary mt-8 !min-h-13 !px-7"><IconList className="h-5 w-5" /> <T en="Open quote list" tl="Buksan ang quote list" /></QuoteButton>
          </div>
          <ul className="grid gap-4 text-[15px] sm:grid-cols-3 lg:max-w-xl lg:grid-cols-1">
            <li className="flex items-start gap-3">
              <IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
              <span><a href={`tel:+${c.mobileIntl}`} className="font-semibold text-ink hover:underline">{c.mobile}</a> <span className="text-muted"><T en="or" tl="o" /> {c.phones.join(", ")}</span></span>
            </li>
            <li className="flex items-start gap-3">
              <IconMail className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
              <a href={`mailto:${c.email}`} className="break-all font-semibold text-ink hover:underline">{c.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <IconClock className="mt-0.5 h-5 w-5 shrink-0 text-moss" />
              <span className="text-muted">{siteConfig.hours.slice(0, 2).map((h) => <span key={h.days.en} className="block"><span className="font-semibold text-ink"><T {...h.days} /></span> <T {...h.time} /></span>)}</span>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

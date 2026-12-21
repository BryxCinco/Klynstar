import Link from "next/link";
import { navLinks, siteConfig } from "@/config/siteConfig";
import { categories } from "@/lib/products";
import { T } from "./Language";
import { Logo } from "./Logo";
import { IconClock, IconMail, IconPhone, IconPin } from "./Icons";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const c = siteConfig.contact;
  const year = await currentYear();
  return (
    <footer className="bg-forest-deep text-white/80">
      <div className="container-k grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/60"><T en={`${siteConfig.tagline}. Family-owned, serving businesses and homes across Luzon.`} tl="Lahat ng gamit panlinis, nasa iisang tindahan na. Negosyo ng pamilya na naglilingkod sa mga negosyo at tahanan sa Luzon." /></p>
        </div>

        <div>
          <h2 className="text-[15px] font-semibold text-white"><T en="Explore" tl="Mga bahagi" /></h2>
          <ul className="mt-4 space-y-1">
            {navLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="inline-block py-1.5 hover:text-white"><T {...l.label} /></Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[15px] font-semibold text-white"><T en="Categories" tl="Kategorya" /></h2>
          <ul className="mt-4 space-y-1">
            {categories.slice(0, 7).map((cat) => (
              <li key={cat.id}><Link href={`/?category=${cat.id}#products`} className="inline-block py-1.5 hover:text-white">{cat.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[15px] font-semibold text-white"><T en="Get in touch" tl="Makipag-ugnayan" /></h2>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li className="flex gap-3"><IconPhone className="mt-0.5 h-5 w-5 shrink-0 text-tan" />
              <span>
                <a href={`tel:+${c.mobileIntl}`} className="hover:text-white">{c.mobile}</a><br />
                {c.phones.map((p) => <span key={p} className="block text-white/55">{p}</span>)}
              </span>
            </li>
            <li className="flex gap-3"><IconMail className="mt-0.5 h-5 w-5 shrink-0 text-tan" /><a href={`mailto:${c.email}`} className="break-all hover:text-white">{c.email}</a></li>
            <li className="flex gap-3"><IconPin className="mt-0.5 h-5 w-5 shrink-0 text-tan" /><span>{c.address.street}, {c.address.city}, {c.address.region}</span></li>
            <li className="flex gap-3"><IconClock className="mt-0.5 h-5 w-5 shrink-0 text-tan" />
              <span>{siteConfig.hours.map((h) => <span key={h.days.en} className="block"><T {...h.days} />: <span className="text-white/55"><T {...h.time} /></span></span>)}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-k flex flex-col gap-2 py-6 text-sm text-white/50 sm:flex-row sm:justify-between">
          <p>© {year} {siteConfig.name}. <T en="All rights reserved." tl="Nakalaan ang lahat ng karapatan." /></p>
          <p><T en="All orders are quoted and confirmed via call, Viber or Messenger." tl="Lahat ng order ay kinukumpirma sa tawag, Viber o Messenger." /></p>
        </div>
      </div>
    </footer>
  );
}

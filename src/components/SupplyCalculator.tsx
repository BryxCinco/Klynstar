"use client";

import { useState } from "react";
import { estimateMonthly, toLines, type Site } from "@/lib/kits";
import { quantity } from "@/lib/quote";
import { AddLines } from "./AddLines";
import { useT } from "./Language";
import { IconMinus, IconPlus } from "./Icons";

const FIELDS: { key: keyof Site; label: [string, string]; step: number; max: number }[] = [
  { key: "people", label: ["People on site each day", "Tao sa opisina bawat araw"], step: 10, max: 5000 },
  { key: "restrooms", label: ["Restrooms", "CR"], step: 1, max: 200 },
  { key: "floors", label: ["Floors", "Palapag"], step: 1, max: 100 },
];

export function SupplyCalculator() {
  const t = useT();
  // Kept as text while typing so a field can be cleared.
  const [raw, setRaw] = useState<Record<keyof Site, string>>({ people: "50", restrooms: "4", floors: "2" });
  const num = (k: keyof Site) => Math.max(1, parseInt(raw[k]) || 1);
  const set = (k: keyof Site, n: number, max: number) => setRaw((r) => ({ ...r, [k]: String(Math.min(max, Math.max(1, n))) }));
  const lines = toLines(estimateMonthly({ people: num("people"), restrooms: num("restrooms"), floors: num("floors") }));

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr]">
      <div className="card-3d p-5 sm:p-7">
        <h3 className="display-title text-2xl">{t("Your office", "Ang opisina ninyo")}</h3>
        <div className="mt-5 grid gap-5">
          {FIELDS.map(({ key, label, step, max }) => (
            <div key={key}>
              <label htmlFor={`calc-${key}`} className="label">{t(...label)}</label>
              <div className="flex items-center rounded-full bg-cream">
                <button type="button" onClick={() => set(key, num(key) - step, max)} className="grid h-12 w-12 shrink-0 place-items-center text-forest" aria-label={`${t("Fewer", "Bawasan")}: ${t(...label)}`}><IconMinus className="h-5 w-5" /></button>
                <input
                  id={`calc-${key}`}
                  inputMode="numeric"
                  value={raw[key]}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    setRaw((r) => ({ ...r, [key]: v && String(Math.min(max, parseInt(v))) }));
                  }}
                  onBlur={() => set(key, num(key), max)}
                  className="h-12 w-full min-w-0 bg-transparent text-center text-lg font-semibold text-forest focus:outline-none"
                />
                <button type="button" onClick={() => set(key, num(key) + step, max)} className="grid h-12 w-12 shrink-0 place-items-center text-forest" aria-label={`${t("More", "Dagdagan")}: ${t(...label)}`}><IconPlus className="h-5 w-5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card-3d flex flex-col p-5 sm:p-7">
        <h3 className="display-title text-2xl">{t("Estimated supplies for one month", "Tantyang supplies sa isang buwan")}</h3>
        <ul className="mt-4 divide-y divide-line" aria-live="polite">
          {lines.map((l) => (
            <li key={l.product.id + l.size} className="flex items-baseline justify-between gap-4 py-2.5 text-[15px]">
              <span>{l.product.name}{l.product.sizes.length > 1 && <span className="text-muted">, {l.size}</span>}</span>
              <span className="shrink-0 font-semibold text-forest">{quantity(l.qty, l.product.unit)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5"><AddLines lines={lines}>{t("Add these to quote list", "Idagdag ang mga ito sa quote list")}</AddLines></div>
        <details className="mt-3">
          <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-moss hover:text-forest">{t("How we estimate this", "Paano ito kinuwenta")}</summary>
          <p className="text-sm leading-relaxed text-muted">
            {t(
              "A rough guide based on 22 working days: one jumbo roll for every 5 people, one box of paper towels for every 70 people, one small trash bag per restroom and two large ones per floor each day, one mop head and four cloths per floor, and one pair of gloves for every two restrooms. Actual use varies, so adjust the quantities in your list.",
              "Tantya lang ito para sa 22 araw ng trabaho: isang jumbo roll sa bawat 5 tao, isang box ng paper towel sa bawat 70 tao, isang maliit na trash bag bawat CR at dalawang malaki bawat palapag araw-araw, isang mop head at apat na cloth bawat palapag, at isang pares ng guwantes sa bawat dalawang CR. Iba-iba ang totoong konsumo, kaya ayusin ang dami sa list ninyo.",
            )}
          </p>
        </details>
      </div>
    </div>
  );
}

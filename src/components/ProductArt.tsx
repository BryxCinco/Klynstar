import Image from "next/image";
import { products, type Product } from "@/lib/products";

/**
 * Illustrated placeholder per category. When a product has an `image`
 * in products.json, the real photo is shown instead.
 */
const F = "#3C442C", M = "#66734B", S = "#9AA57D", T = "#CDBB98", D = "#E7DDC7", W = "#FAF7F0";

const art: Record<string, React.ReactNode> = {
  "brooms-dustpans": (
    <>
      <rect x="57" y="12" width="5" height="62" rx="2.5" fill={M} />
      <path d="M44 74h31l6 30H38l6-30Z" fill={T} />
      <path d="M44 74h31v6H44z" fill={F} />
      <path d="M46 84v18M53 84v19M60 84v19M67 84v19M74 84v18" stroke={M} strokeWidth="1.4" opacity=".55" />
      <path d="M78 96h22l-4 10H78z" fill={S} />
      <rect x="96" y="70" width="4" height="30" rx="2" fill={F} />
    </>
  ),
  "mops-handles": (
    <>
      <rect x="58" y="10" width="5" height="60" rx="2.5" fill={F} />
      <rect x="50" y="68" width="21" height="8" rx="3" fill={M} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${49 + i * 4} 76c-3 10 2 18-3 28`} stroke={i % 2 ? T : D} strokeWidth="5" strokeLinecap="round" fill="none" />
      ))}
    </>
  ),
  "squeegees-poles": (
    <>
      <rect x="57" y="14" width="5" height="64" rx="2.5" fill={M} transform="rotate(-18 60 60)" />
      <rect x="24" y="80" width="62" height="10" rx="4" fill={F} transform="rotate(-18 60 60)" />
      <rect x="26" y="89" width="58" height="5" rx="2" fill={S} transform="rotate(-18 60 60)" />
      <path d="M86 98c3 0 5 3 5 6s-2 5-5 5-5-2-5-5 2-6 5-6ZM98 88c2 0 3.5 2 3.5 4s-1.5 3.5-3.5 3.5S94.5 94 94.5 92s1.5-4 3.5-4Z" fill={T} />
    </>
  ),
  "brushes-plungers": (
    <>
      <rect x="22" y="58" width="44" height="18" rx="9" fill={T} />
      <path d="M26 76v10M32 76v12M38 76v12M44 76v12M50 76v12M56 76v12M62 76v10" stroke={M} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="83" y="22" width="6" height="56" rx="3" fill={F} />
      <path d="M70 80c0-6 7-9 16-9s16 3 16 9v16H70V80Z" fill={S} />
      <rect x="68" y="94" width="36" height="6" rx="3" fill={M} />
    </>
  ),
  "cloths-dusters": (
    <>
      <path d="M22 60c10-6 32-6 42 0v34c-10 6-32 6-42 0V60Z" fill={S} />
      <path d="M22 72c10-6 32-6 42 0M22 84c10-6 32-6 42 0" stroke={F} strokeOpacity=".25" strokeWidth="1.5" fill="none" />
      <rect x="82" y="48" width="5" height="56" rx="2.5" fill={F} />
      <ellipse cx="84.5" cy="36" rx="13" ry="20" fill={T} />
      <path d="M78 26c4 4 9 4 13 0M76 38c5 4 12 4 17 0" stroke={W} strokeWidth="2" fill="none" />
    </>
  ),
  "gloves-ppe": (
    <>
      <path d="M38 102V70l-6-18c-1-4 4-6 6-2l6 14V30c0-4 6-4 6 0v28-34c0-4 6-4 6 0v34-30c0-4 6-4 6 0v32-24c0-4 6-4 6 0v42c0 10-6 24-14 24H38Z" fill={S} />
      <rect x="36" y="98" width="30" height="10" rx="3" fill={F} />
      <path d="M82 52h18v44c0 6-4 10-10 10h-14l4-10V52Z" fill={T} />
      <rect x="80" y="46" width="22" height="8" rx="3" fill={M} />
    </>
  ),
  "floor-care": (
    <>
      <ellipse cx="60" cy="92" rx="42" ry="12" fill={F} />
      <ellipse cx="60" cy="86" rx="42" ry="12" fill={M} />
      <ellipse cx="60" cy="78" rx="42" ry="12" fill={S} />
      <ellipse cx="60" cy="70" rx="42" ry="12" fill={W} stroke={T} strokeWidth="1.5" />
      <ellipse cx="60" cy="70" rx="10" ry="3.5" fill={D} />
    </>
  ),
  "pails-dispensers": (
    <>
      <path d="M24 56h44l-5 48H29l-5-48Z" fill={S} />
      <rect x="22" y="52" width="48" height="8" rx="3" fill={M} />
      <path d="M28 54c0-20 36-20 36 0" stroke={F} strokeWidth="2.5" fill="none" />
      <path d="M82 50h20v52c0 3-2 5-5 5H87c-3 0-5-2-5-5V50Z" fill={W} stroke={T} strokeWidth="2" />
      <path d="M86 40h12v10H86z" fill={F} />
      <path d="M84 30h22l-4 10H84z" fill={M} />
      <path d="M106 32l6 4" stroke={M} strokeWidth="3" strokeLinecap="round" />
      <rect x="86" y="66" width="12" height="18" rx="2" fill={D} />
    </>
  ),
  "janitorial-equipment": (
    <>
      <path d="M40 24h14l22 80H18l22-80Z" fill="#E8C35A" />
      <path d="M44 24h6l22 80h-6L44 24Z" fill="#D9B04A" />
      <path d="M47 50 37 76h20L47 50Z" fill={F} />
      <rect x="44" y="62" width="6" height="7" fill="#E8C35A" />
      <rect x="14" y="100" width="66" height="7" rx="2" fill={F} />
      <rect x="84" y="64" width="22" height="34" rx="4" fill={S} />
      <circle cx="88" cy="102" r="4" fill={F} /><circle cx="102" cy="102" r="4" fill={F} />
    </>
  ),
  "trash-bins": (
    <>
      <path d="M30 42h50l-6 64H36l-6-64Z" fill={M} />
      <rect x="26" y="34" width="58" height="10" rx="4" fill={F} />
      <path d="M48 26h14v8H48z" fill={F} />
      <path d="M44 56v40M55 56v40M66 56v40" stroke={S} strokeWidth="3" strokeLinecap="round" />
      <path d="M86 70c6-4 14-4 18 2l-2 34H88l-2-36Z" fill="#2B2F24" />
      <path d="M88 70c3 3 9 4 14 0" stroke={W} strokeOpacity=".3" strokeWidth="1.5" fill="none" />
    </>
  ),
  "tissue-paper": (
    <>
      <rect x="20" y="52" width="40" height="52" rx="6" fill={W} stroke={T} strokeWidth="2" />
      <ellipse cx="40" cy="52" rx="20" ry="7" fill={D} stroke={T} strokeWidth="2" />
      <ellipse cx="40" cy="52" rx="6" ry="2.5" fill={T} />
      <rect x="66" y="38" width="38" height="66" rx="6" fill={W} stroke={T} strokeWidth="2" />
      <ellipse cx="85" cy="38" rx="19" ry="6.5" fill={D} stroke={T} strokeWidth="2" />
      <ellipse cx="85" cy="38" rx="6" ry="2.5" fill={T} />
      <path d="M66 70h38" stroke={S} strokeWidth="6" />
    </>
  ),
  "machines-mats": (
    <>
      <rect x="57" y="12" width="6" height="58" rx="3" fill={F} transform="rotate(14 60 60)" />
      <rect x="66" y="12" width="20" height="8" rx="4" fill={M} transform="rotate(14 60 60)" />
      <path d="M30 76c0-6 6-10 14-10h32c8 0 14 4 14 10v12H30V76Z" fill={S} />
      <ellipse cx="60" cy="92" rx="34" ry="8" fill={F} />
      <rect x="44" y="72" width="22" height="6" rx="3" fill={W} opacity=".7" />
    </>
  ),
};

/** Representative photo for a category (featured product first). */
function categoryImage(categoryId: string) {
  const inCat = products.filter((p) => p.category === categoryId && p.image);
  return (inCat.find((p) => p.featured) ?? inCat[0])?.image ?? "";
}

export function ProductArt({
  product,
  categoryId,
  className = "",
  priority = false,
  sizes = "(max-width: 640px) 50vw, 25vw",
  pad = "p-[7%]",
}: {
  product?: Pick<Product, "image" | "name" | "category">;
  categoryId?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  pad?: string;
}) {
  const cat = product?.category ?? categoryId ?? "";
  const src = product?.image || (!product && categoryId ? categoryImage(categoryId) : "");
  const alt = product?.name ?? "";

  return (
    <div className={`pedestal relative isolate overflow-hidden ${className}`}>
      {src ? (
        <div className={`absolute inset-0 ${pad}`}>
          <div className="relative h-full w-full">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              quality={90}
              className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </div>
      ) : (
        <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full p-[12%]" role="img" aria-label={alt}>
          {art[cat] ?? art["cloths-dusters"]}
        </svg>
      )}
    </div>
  );
}

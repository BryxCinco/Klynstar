import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";
import { IconTruck } from "./Icons";

/** Hero visual: arched interior photo with a free-delivery badge. */
export function HeroStage() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] pb-6 sm:max-w-[440px] lg:max-w-[460px]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-b-xl rounded-t-[999px] bg-sand shadow-[0_0_0_6px_#fff,0_0_0_7px_rgb(60_68_44/0.12),0_30px_50px_-30px_rgb(42_49_32/0.6)]">
        <Image src="/images/hero/room.jpg" alt="Bright, spotless home interior" fill priority sizes="(max-width: 640px) 90vw, 460px" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest/45 to-transparent" />
      </div>
      <div className="card-3d absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap bg-white px-4 py-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-forest text-paper"><IconTruck className="h-5 w-5" /></span>
        <span className="leading-tight">
          <span className="block text-sm font-bold text-forest">Free Delivery</span>
          <span className="block text-xs text-muted">Metro Manila, {siteConfig.freeDeliveryMinimum}+ orders</span>
        </span>
      </div>
    </div>
  );
}

import Link from "next/link";
import { T } from "@/components/Language";

export default function NotFound() {
  return (
    <div className="container-k pb-24 pt-40 text-center">
      <p className="font-display text-7xl text-sage">404</p>
      <h1 className="display-title mt-4 text-4xl"><T en="Page not found" tl="Naku, wala rito ’yan." /></h1>
      <p className="mt-3 text-muted"><T en="The page you're looking for doesn't exist or was moved." tl="Wala o nailipat na ang page na hinahanap ninyo." /></p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-primary"><T en="Go home" tl="Bumalik sa Home" /></Link>
        <Link href="/#products" className="btn-secondary"><T en="Browse products" tl="Tingnan ang products" /></Link>
      </div>
    </div>
  );
}

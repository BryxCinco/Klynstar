import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-k pb-24 pt-40 text-center">
      <p className="font-display text-7xl text-sage">404</p>
      <h1 className="display-title mt-4 text-4xl">Naku, wala dito ’yan.</h1>
      <p className="mt-3 text-muted">The page you&apos;re looking for doesn&apos;t exist or was moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/#products" className="btn-secondary">Browse products</Link>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 px-4 text-center bg-ivory">
      <div className="mx-auto max-w-md space-y-5">
        <p className="section-eyebrow">404</p>
        <h1 className="font-serif text-4xl font-semibold text-charcoal">
          Page Not Found
        </h1>
        <p className="text-sm text-charcoal-muted leading-relaxed">
          The page you are looking for may have moved or no longer exists. Explore our
          categories or return to the homepage.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link href="/products" className="btn-secondary">
            Explore Products
          </Link>
        </div>
      </div>
    </section>
  );
}

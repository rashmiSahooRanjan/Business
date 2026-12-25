import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-charcoal-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="hover:text-wood-dark transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-stone-250" aria-hidden="true" />
            {item.href && idx < items.length - 1 ? (
              <Link href={item.href} className="hover:text-wood-dark transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-charcoal" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

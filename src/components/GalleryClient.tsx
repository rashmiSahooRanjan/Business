"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Info, X } from "lucide-react";
import type { GalleryItemDTO } from "@/lib/data";

interface GalleryClientProps {
  items: GalleryItemDTO[];
  categories: { slug: string; name: string }[];
}

export function GalleryClient({ items, categories }: GalleryClientProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.categorySlug === activeCategory);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const activeItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      {/* Transparency note distinguishing illustrative visuals vs completed projects */}
      <div className="mb-8 flex items-start gap-3 rounded-lg border border-sand bg-parchment/80 px-4 py-3 text-sm text-charcoal-soft">
        <Info className="h-4 w-4 text-wood shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Items marked <strong className="font-semibold text-charcoal">Illustrative Visual</strong> are
          sample material and design references. Actual site photographs of completed projects can be
          uploaded anytime from the Admin Dashboard.
        </p>
      </div>

      {/* Category filter tabs */}
      <div
        role="tablist"
        aria-label="Filter gallery by category"
        className="flex flex-wrap gap-2 mb-10"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => {
            setActiveCategory("all");
            setLightboxIndex(null);
          }}
          className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
            activeCategory === "all"
              ? "bg-charcoal text-ivory border-charcoal"
              : "bg-white text-charcoal-soft border-sand hover:border-wood hover:text-wood-dark"
          }`}
        >
          All ({items.length})
        </button>
        {categories.map((cat) => {
          const count = items.filter((i) => i.categorySlug === cat.slug).length;
          if (count === 0) return null;
          const active = activeCategory === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(cat.slug);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                active
                  ? "bg-charcoal text-ivory border-charcoal"
                  : "bg-white text-charcoal-soft border-sand hover:border-wood hover:text-wood-dark"
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Responsive gallery grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-sand bg-white p-12 text-center text-charcoal-muted">
          No gallery items found in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group text-left bg-white border border-sand rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {item.isSample && (
                  <span className="absolute top-3 left-3 rounded-full bg-charcoal/80 backdrop-blur-sm px-2.5 py-1 text-[10px] uppercase tracking-wider font-medium text-ivory">
                    Illustrative Visual
                  </span>
                )}
              </div>
              <div className="p-4">
                <p className="text-[11px] uppercase tracking-[0.14em] text-gold-dark font-semibold">
                  {item.categoryName}
                </p>
                <h3 className="font-serif text-lg font-semibold text-charcoal mt-1 group-hover:text-wood-dark transition-colors">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-xs leading-relaxed text-charcoal-muted mt-1.5 line-clamp-2">
                    {item.description}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Accessible Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[100] bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 rounded-full bg-charcoal/75 p-2 text-white hover:bg-charcoal transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-parchment flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full max-h-[70vh] object-contain"
              />
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length)
                    }
                    className="absolute left-3 rounded-full bg-charcoal/70 p-2 text-white hover:bg-charcoal transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filtered.length)}
                    className="absolute right-3 rounded-full bg-charcoal/70 p-2 text-white hover:bg-charcoal transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-gold-dark font-semibold">
                  {activeItem.categoryName}
                  {activeItem.isSample ? " • Illustrative Visual" : " • Completed Project"}
                </p>
                <h3 className="font-serif text-xl font-semibold text-charcoal mt-0.5">
                  {activeItem.title}
                </h3>
                {activeItem.description && (
                  <p className="text-sm text-charcoal-muted mt-1">{activeItem.description}</p>
                )}
              </div>
              <span className="text-xs text-charcoal-muted shrink-0">
                {lightboxIndex + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { Mail, Phone, UserRound } from "lucide-react";
import type { OwnerProfileData } from "@/lib/constants";

interface OwnerCardsProps {
  owners: OwnerProfileData[];
  compact?: boolean;
}

export function OwnerCards({ owners, compact = false }: OwnerCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {owners.slice(0, 2).map((owner, index) => {
        const hasRealPhoto = Boolean(owner.photoUrl && owner.photoUrl.trim().length > 0);
        return (
          <article
            key={owner.id || index}
            className="bg-white border border-sand rounded-xl overflow-hidden shadow-card flex flex-col sm:flex-row"
          >
            {/* Photograph or dignified placeholder (never fake generated portraits) */}
            <div className="sm:w-44 md:w-48 lg:w-52 shrink-0 bg-parchment border-b sm:border-b-0 sm:border-r border-sand flex flex-col items-center justify-center p-6 sm:p-4 relative min-h-[200px]">
              {hasRealPhoto ? (
                <img
                  src={owner.photoUrl}
                  alt={owner.name}
                  className="h-full w-full object-cover rounded-lg"
                />
              ) : (
                <div className="flex flex-col items-center text-center">
                  <div className="h-20 w-20 rounded-full bg-sand/80 border border-stone-250 flex items-center justify-center mb-3">
                    <UserRound className="h-9 w-9 text-wood-dark/70" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.12em] font-medium text-charcoal-muted">
                    Photo Placeholder
                  </span>
                  <span className="text-[11px] text-charcoal-muted/80 mt-1">
                    Upload real portrait in Admin
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-gold-dark font-semibold mb-1.5">
                  Owner {index + 1}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal">
                  {owner.name}
                </h3>
                <p className="text-sm font-medium text-wood mt-1">
                  {owner.designation}
                </p>
                <p
                  className={`text-sm leading-relaxed text-charcoal-muted mt-3 ${
                    compact ? "line-clamp-3" : ""
                  }`}
                >
                  {owner.bio || "Add owner biography in the Admin Dashboard."}
                </p>
              </div>

              {(owner.phone || owner.email) && (
                <div className="mt-5 pt-4 border-t border-sand/80 flex flex-wrap items-center gap-4 text-xs text-charcoal-soft">
                  {owner.phone && (
                    <a
                      href={`tel:${owner.phone}`}
                      className="inline-flex items-center gap-1.5 hover:text-wood-dark transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                      <span>+91 {owner.phone}</span>
                    </a>
                  )}
                  {owner.email && (
                    <a
                      href={`mailto:${owner.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-wood-dark transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                      <span>{owner.email}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

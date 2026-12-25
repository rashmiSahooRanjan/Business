import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  compact?: boolean;
}

/**
 * Vector recreation of the official Sahoo Interior Solution letterhead mark
 * (navy stylized 'S', crimson 'i' dot, and sweeping dual navy/crimson arcs).
 */
export function BrandLogo({
  variant = "dark",
  showSubtitle = false,
  compact = false,
}: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-ivory" : "text-brand-crimson";
  const subColor = variant === "light" ? "text-gold-light" : "text-charcoal";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative inline-flex items-center justify-center rounded-md ${
          variant === "light" ? "bg-ivory px-1.5 py-0.5 shadow-sm" : ""
        }`}
      >
        <img
          src="/images/logo-mark.svg"
          alt="Sahoo Interior Solution Logo"
          className={compact ? "h-9 w-auto" : "h-11 w-auto sm:h-12"}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-wide ${titleColor} ${
            compact ? "text-base sm:text-lg" : "text-base sm:text-xl"
          }`}
        >
          SAHOO INTERIOR
        </span>
        <span
          className={`font-sans font-semibold tracking-[0.26em] uppercase ${subColor} ${
            compact ? "text-[10px] mt-0.5" : "text-[10px] sm:text-[11px] mt-1"
          }`}
        >
          SOLUTION
        </span>
        {showSubtitle && (
          <span
            className={`text-[10px] tracking-wide mt-1 ${
              variant === "light" ? "text-ivory/75" : "text-charcoal-muted"
            }`}
          >
            Cuttack, Odisha
          </span>
        )}
      </span>
    </span>
  );
}

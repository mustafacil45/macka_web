import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

export function Logo({ variant = "header", className = "" }: LogoProps) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      className={`group inline-flex flex-col leading-tight transition-opacity hover:opacity-85 ${className}`}
    >
      <span
        className={`font-semibold tracking-[0.12em] text-primary ${
          isFooter ? "text-base sm:text-lg" : "text-sm sm:text-base"
        }`}
      >
        MACKA
      </span>
      <span
        className={`font-medium tracking-wide text-primary/70 ${
          isFooter ? "text-xs sm:text-sm" : "text-[0.65rem] sm:text-xs"
        }`}
      >
        Partners
      </span>
      {isFooter ? (
        <span className="mt-2 max-w-xs text-xs leading-relaxed text-primary/55">
          {site.tagline}
        </span>
      ) : null}
    </Link>
  );
}

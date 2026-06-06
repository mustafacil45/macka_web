type Props = {
  slug: string;
  title: string;
  className?: string;
};

function DocumentIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 96 96" aria-hidden="true">
      <path
        d="M30 75h36a10 10 0 0 0 10-10V37L57 18H30a10 10 0 0 0-10 10v37a10 10 0 0 0 10 10Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M56 19v18h18" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
      <path d="M35 48h26M35 60h20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function BuildingIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 96 96" aria-hidden="true">
      <path
        d="M25 78V25a7 7 0 0 1 7-7h32a7 7 0 0 1 7 7v53"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M18 78h60M36 34h24M36 47h24M36 60h24" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function BalanceIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 96 96" aria-hidden="true">
      <path d="M48 18v60M25 78h46M20 32h56" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path
        d="m27 32-12 24h24L27 32Zm42 0-12 24h24L69 32Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HomeIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 96 96" aria-hidden="true">
      <path
        d="M18 45 48 20l30 25v33a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6V45Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="M39 83V58h18v25" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 96 96" aria-hidden="true">
      <path
        d="M48 84c20-9 30-24 30-45V24L48 14 18 24v15c0 21 10 36 30 45Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path d="m35 48 9 9 18-20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ServiceIcon({ slug, className = "" }: { slug: string; className?: string }) {
  if (slug.includes("sirket") || slug.includes("danismanlik") || slug.includes("birlesme")) {
    return <BuildingIcon className={className} />;
  }
  if (slug.includes("uyusmazlik") || slug.includes("idare") || slug.includes("ceza")) {
    return <BalanceIcon className={className} />;
  }
  if (slug.includes("gayrimenkul")) {
    return <HomeIcon className={className} />;
  }
  if (slug.includes("icra")) {
    return <ShieldIcon className={className} />;
  }
  return <DocumentIcon className={className} />;
}

export function ServiceVisual({ slug, title, className = "" }: Props) {
  return (
    <div
      className={`relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[8px] bg-[linear-gradient(180deg,#fff1f5_0%,#fff8fa_58%,#f5f5f5_100%)] ${className}`}
      aria-label={`${title} görseli`}
      role="img"
    >
      <div className="absolute inset-x-10 top-12 h-32 rounded-full bg-white/50 blur-3xl" />
      <ServiceIcon slug={slug} className="relative h-28 w-28 text-[#efd2da] sm:h-36 sm:w-36" />
    </div>
  );
}

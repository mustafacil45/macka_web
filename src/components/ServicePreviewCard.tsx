import Link from "next/link";
import { ServiceVisual } from "@/components/ServiceVisual";
import type { Service } from "@/lib/types";

type Props = {
  service: Service;
};

function ServiceIconBadge({ slug }: { slug: string }) {
  const isDispute =
    slug.includes("uyusmazlik") || slug.includes("idare") || slug.includes("ceza");

  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[8px] bg-[#fae9ee] text-[#a10f34] sm:h-16 sm:w-16">
      {isDispute ? (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M5 21h14M4 8h16" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m7 8-4 8h8L7 8Zm10 0-4 8h8l-4-8Z" />
        </svg>
      ) : (
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21V5a2 2 0 0 1 2-2h7l5 5v13" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 3v6h6M3 21h18M9 13h6M9 17h6" />
        </svg>
      )}
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="h-5 w-5 shrink-0 text-[#bf1f48]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
  );
}

export function ServicePreviewCard({ service }: Props) {
  return (
    <article className="grid items-start gap-8 border-b border-black/[0.04] pb-14 last:border-b-0 last:pb-0 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.95fr)] lg:gap-16 lg:pb-20">
      <div>
        <div className="flex items-center gap-5">
          <ServiceIconBadge slug={service.slug} />
          <h2 className="text-2xl font-semibold leading-tight text-[#38495a] sm:text-3xl">
            {service.title}
          </h2>
        </div>
        <p className="mt-7 max-w-2xl text-[17px] leading-8 text-[#6f7882]">
          {service.summary}
        </p>
        <ul className="mt-8 space-y-4">
          {service.areas.slice(0, 5).map((area) => (
            <li key={area} className="flex items-start gap-3 text-[15px] leading-6 text-[#6f7882]">
              <CheckIcon />
              <span>{area}</span>
            </li>
          ))}
        </ul>
        <Link
          href={`/hizmetlerimiz/${service.slug}`}
          className="mt-8 inline-flex items-center gap-2 rounded-[8px] bg-[#0c1a2e] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a10f34]"
        >
          Daha fazla
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <ServiceVisual slug={service.slug} title={service.title} className="min-h-[360px] lg:min-h-[430px]" />
    </article>
  );
}

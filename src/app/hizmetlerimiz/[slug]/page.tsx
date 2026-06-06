import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServiceVisual } from "@/components/ServiceVisual";
import {
  getAllServiceSlugs,
  getServiceBySlug,
} from "@/lib/data/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Hizmet" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
          <AnimatedContainer>
            <Link
              href="/hizmetlerimiz"
              className="text-sm font-medium text-[var(--color-accent)] hover:underline"
            >
              ← Tüm hizmetler
            </Link>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg text-primary/65">{service.summary}</p>
          </AnimatedContainer>
          <ServiceVisual slug={service.slug} title={service.title} className="min-h-[340px]" />
        </div>
      </section>

      <SectionWrapper className="bg-[var(--color-surface)]">
        <div className="mx-auto max-w-3xl">
          <div className="prose-macka">
            {service.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <h2 className="mt-10 text-xl font-semibold text-primary">
            Başlıca hizmet alanlarımız
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-primary/80">
            {service.areas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
      </SectionWrapper>
    </>
  );
}

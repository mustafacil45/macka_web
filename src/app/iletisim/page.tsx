import type { Metadata } from "next";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { SectionWrapper } from "@/components/SectionWrapper";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim",
  description: `${site.name} iletişim bilgileri ve ofis konumu.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <AnimatedContainer>
            <h1 className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
              İletişim
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-primary/65">
              Hukuki danışmanlık ve randevu talepleriniz için bizimle iletişime
              geçebilirsiniz.
            </p>
          </AnimatedContainer>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimatedContainer>
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-8 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary/45">
                Adres
              </h2>
              <p className="mt-3 text-lg font-medium leading-relaxed text-primary">
                {site.address}
              </p>

              <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-primary/45">
                Telefon
              </h2>
              <a
                href={site.phoneHref}
                className="mt-3 block text-lg font-semibold text-[var(--color-accent)] hover:underline"
              >
                {site.phone}
              </a>

              <h2 className="mt-8 text-sm font-semibold uppercase tracking-wider text-primary/45">
                E-posta
              </h2>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 block text-lg font-semibold text-[var(--color-accent)] hover:underline"
              >
                {site.email}
              </a>

              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex text-sm font-semibold text-primary/70 underline-offset-4 hover:text-[var(--color-accent)] hover:underline"
              >
                {site.name} — Haritada aç
              </a>
            </div>
          </AnimatedContainer>

          <AnimatedContainer delay={0.06} className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white shadow-sm">
            <iframe
              title={`${site.name} konum`}
              src={site.mapsEmbed}
              className="aspect-[4/3] min-h-[320px] w-full sm:min-h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </AnimatedContainer>
        </div>
      </SectionWrapper>
    </>
  );
}

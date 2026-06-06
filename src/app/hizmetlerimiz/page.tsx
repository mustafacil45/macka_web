import type { Metadata } from "next";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { SectionWrapper } from "@/components/SectionWrapper";
import { ServicePreviewCard } from "@/components/ServicePreviewCard";
import { services } from "@/lib/data/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hizmetlerimiz",
  description: `${site.name} hukuki hizmet alanları.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-8 sm:px-6 sm:pt-16 lg:px-8">
          <AnimatedContainer>
            <h1 className="text-4xl font-bold tracking-normal text-black sm:text-5xl">
              Hizmetlerimiz:
            </h1>
          </AnimatedContainer>
        </div>
      </section>

      <SectionWrapper className="space-y-14 bg-white pt-10 sm:space-y-20 sm:pt-14 lg:pt-16">
        {services.map((service) => (
          <ServicePreviewCard key={service.slug} service={service} />
        ))}
      </SectionWrapper>
    </>
  );
}

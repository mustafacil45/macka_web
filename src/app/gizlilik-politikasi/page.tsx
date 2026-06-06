import type { Metadata } from "next";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { SectionWrapper } from "@/components/SectionWrapper";
import { privacySections } from "@/lib/data/privacy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: `${site.name} kişisel verilerin korunması aydınlatma metni.`,
};

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <AnimatedContainer>
            <h1 className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
              Gizlilik Politikası
            </h1>
          </AnimatedContainer>
        </div>
      </section>

      <SectionWrapper className="bg-[var(--color-surface)]">
        <div className="prose-macka mx-auto max-w-3xl">
          {privacySections.map((section) => (
            <section key={section.id} className="mb-10">
              <h2>{section.title}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {"list" in section && section.list ? (
                <ul>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {"footer" in section && section.footer ? (
                <p>{section.footer}</p>
              ) : null}
            </section>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}

import type { Metadata } from "next";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { SectionWrapper } from "@/components/SectionWrapper";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: `${site.name} hakkında bilgi edinin.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
          <AnimatedContainer>
            <h1 className="text-4xl font-semibold tracking-tight text-primary sm:text-5xl">
              Hakkımızda
            </h1>
          </AnimatedContainer>
        </div>
      </section>

      <SectionWrapper className="bg-[var(--color-surface)]">
        <div className="prose-macka max-w-3xl">
          <AnimatedContainer>
            <p className="text-lg font-medium text-primary">Değerli Ziyaretçilerimiz,</p>
            <p>
              Biz, ofisimizin kurulduğu günden bugüne; tecrübeli, dinamik ve pratik
              avukatlar ekibi olarak hukuki ihtiyaçlarınıza modern ve enerjik bir
              yaklaşım getiriyoruz.
            </p>
            <p>
              Yüksek kimyası ile alanında uzman, işini seven ve iletişimi güçlü
              ekibimiz ve çözüm ortaklarımız sayesinde karmaşık sorunları
              basitleştirerek pratik ve hızlı çözümler sunuyoruz.
            </p>
            <p>
              Hukukun birçok alanında hizmet vermekle birlikte başlıca sunduğumuz
              hizmetlerimizi &quot;Hizmetlerimiz&quot; sekmesinde bulabilirsiniz.
            </p>
          </AnimatedContainer>
        </div>
      </SectionWrapper>

      <SectionWrapper className="border-y border-[var(--color-border)] bg-white">
        <AnimatedContainer delay={0.05}>
          <h2 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Hızlı ve Etkin Çözümler, Yaratıcı ve Stratejik Bakış
          </h2>
          <div className="prose-macka mt-6 max-w-3xl">
            <p>
              Tecrübeli ve dinamik ekibimizle, hukukun karmaşasını anlamak ve çözmek
              konusundaki enerjimizi sizinle paylaşıyoruz. Hızlı tempolu bir dünyada,
              müvekkillerimize pratik ve yaratıcı çözümler sunarak, sorunlarınıza
              anında müdahale ediyoruz.
            </p>
            <p>
              Müvekkillerimizin hukuki zorluklarına stratejik bir bakış açısıyla
              yaklaşıyor, sorunları analiz ederek en uygun çözümleri sunuyoruz.
              Profesyonellik ve şeffaflık ilkelerine bağlı olarak, müvekkillerimizi
              süreç boyunca bilgilendiriyor ve adil bir sonuca ulaşmalarına yardımcı
              oluyoruz.
            </p>
          </div>
        </AnimatedContainer>
      </SectionWrapper>

      <SectionWrapper className="bg-[var(--color-surface)]">
        <AnimatedContainer delay={0.08}>
          <h2 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Yeni Nesil Hukuki Destek
          </h2>
          <div className="prose-macka mt-6 max-w-3xl">
            <p>
              Biz, sadece hukuki sorunlarınıza odaklanmakla kalmıyor, aynı zamanda
              size özel çözümler sunarak iş süreçlerinizi hızlandırıyoruz. Teknoloji,
              ticaret ve hukukun gücünü bir araya getirerek, müvekkillerimize çağdaş
              ve etkili çözümler sunuyoruz.
            </p>
            <p>
              Sizin için en uygun hukuki çözümleri bulmak ve profesyonel destek almak
              için bize başvurun. Güvenilir, özel ve etkin hukuk hizmetleri ile
              yanınızdayız.
            </p>
          </div>
        </AnimatedContainer>
      </SectionWrapper>
    </>
  );
}

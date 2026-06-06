import Image from "next/image";
import Link from "next/link";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <section className="relative min-h-[520px] overflow-hidden bg-white">
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-white/70" />

      <div className="relative mx-auto flex min-h-[520px] max-w-5xl flex-col items-center justify-center px-5 py-20 text-center sm:px-6 lg:px-8">
        <AnimatedContainer className="max-w-3xl">
          <h1 className="text-4xl font-bold uppercase tracking-[0.04em] text-[#9b0d2e] sm:text-5xl lg:text-6xl">
            Hoşgeldiniz
          </h1>
          <p className="mx-auto mt-7 max-w-3xl text-lg font-medium leading-9 text-[#101820] sm:text-xl">
            {site.name}, profesyonellik, etkili çözüm ve verimlilik ilkeleriyle
            hareket eden ve yüksek kalite anlayışını ön plana çıkaran,
            İstanbul&apos;da faaliyet gösteren kurumsal bir avukatlık bürosudur.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/hakkimizda"
              className="inline-flex items-center justify-center bg-[#9b0d2e] px-8 py-3.5 text-sm font-semibold tracking-[0.12em] text-white transition-colors hover:bg-[#7d0a25]"
            >
              Daha Fazla
            </Link>
          </div>
        </AnimatedContainer>
      </div>
    </section>
  );
}

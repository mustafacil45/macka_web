import type { Metadata } from "next";
import { AnimatedContainer } from "@/components/AnimatedContainer";
import { SectionWrapper } from "@/components/SectionWrapper";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { teamMembers } from "@/lib/data/team";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ekibimiz",
  description: `${site.name} avukat kadrosu.`,
};

export default function TeamPage() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-6 sm:pt-16 lg:px-8">
          <AnimatedContainer>
            <h1 className="text-4xl font-bold tracking-normal text-black sm:text-5xl">
              Ekibimiz
            </h1>
          </AnimatedContainer>
        </div>
      </section>

      <SectionWrapper className="bg-white pt-12 sm:pt-14 lg:pt-16">
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {teamMembers.map((member, i) => (
            <TeamMemberCard key={member.id} member={member} index={i} />
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}

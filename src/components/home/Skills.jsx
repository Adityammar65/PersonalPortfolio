import { AnimatedSection } from "../";
import { SkillCard } from ".";

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="py-16 md:py-20 lg:py-24">
      <div className="w-full">
        <div className="mb-10 px-5 text-center sm:px-6 md:mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong">What I work with</p>
          <h1 className="text-3xl font-bold text-ink md:text-4xl">Technical Skills</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-section-copy sm:text-base">
            Explore my development environment, frameworks, tools, and core concepts.
          </p>
        </div>
        <SkillCard />
      </div>
    </AnimatedSection>
  );
}

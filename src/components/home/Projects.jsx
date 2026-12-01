import { projects } from "../../data/projects";
import { AnimatedSection } from "../";
import { ProjectCard } from ".";

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="px-5 py-16 sm:px-6 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong">Selected work</p>
            <h2 className="text-3xl font-bold text-ink md:text-4xl">Featured Projects</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-section-copy sm:text-base">A selection of projects showcasing my skills in web development.</p>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3 lg:gap-7">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <div className="mt-12 flex flex-col items-start gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <p className="max-w-xl text-section-copy">Want to see more of my work? Visit my GitHub to explore all of my projects.</p>
          <a href="https://github.com/Adityammar65?tab=repositories" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center rounded-xl bg-accent-strong px-5 py-3 font-semibold text-paper transition hover:bg-accent">Explore GitHub →</a>
        </div>
      </div>
    </AnimatedSection>
  );
}

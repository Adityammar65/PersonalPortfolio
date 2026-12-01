
import ProfilePhoto from "../../assets/ProfilePhoto.jpg";
import { AnimatedSection } from "../";

export default function Hero() {
  return (
    <AnimatedSection className="w-full px-6 py-16 md:py-24 lg:py-32" id="home">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-body">
            <span className="h-2 w-2 rounded-full bg-green" />
            Available for opportunities
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl md:text-6xl">
            Hi, I’m <span className="text-accent">Aditya Ammar</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-body sm:text-lg lg:mx-0">
            Full-stack developer building useful, thoughtful web experiences.
            I enjoy solving practical problems and turning ideas into reliable
            applications.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-accent-strong px-5 py-3 font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-accent">
              Explore my work
            </a>
            <a href="#footer" className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 font-semibold text-ink transition hover:border-accent hover:text-accent">
              Get in touch
            </a>
          </div>
        </div>

        <div className="relative order-1 mx-auto flex w-full max-w-sm flex-col items-center lg:order-2">
          <div className="absolute inset-5 rounded-[2rem] bg-yellow/50 rotate-6" />
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-paper shadow-[0_20px_60px_var(--color-accent-shadow)]">
            <img
              src={ProfilePhoto}
              alt="Aditya Ammar"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-2 rounded-2xl border border-line bg-surface px-5 py-3 shadow-lg sm:-left-8">
            <p className="mt-1 font-semibold text-ink">Full-stack Developer</p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

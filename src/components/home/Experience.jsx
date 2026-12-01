import { AnimatedSection } from "../";

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="px-5 py-16 sm:px-6 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong">Timeline</p>
          <h1 className="text-3xl font-bold text-ink md:text-4xl">Experience</h1>
        </div>
        <p className="mx-auto max-w-3xl text-sm leading-8 text-section-copy sm:text-base mb-12 md:mb-16">My professional and academic experiences that have helped shape my technical and collaborative skills.</p>
        <ol className="relative space-y-8">
          <li className="relative pl-8 sm:pl-12 before:absolute before:left-2 before:top-0 before:h-full before:w-[2px] before:bg-line before:last:h-0 sm:before:left-4 sm:before:top-4">
            <article className="rounded-2xl border border-line bg-surface-dark p-6 sm:p-8 transition hover:border-accent hover:shadow-lg">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-on-surface leading-snug sm:text-2xl">Web Programming Teaching Assistant</h2>
                  <p className="mt-1 text-on-surface font-medium">Amikom University Yogyakarta</p>
                </div>
                <time className="shrink-0 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0 px-4 py-1.5 text-xs font-semibold whitespace-nowrap sm:text-sm">2025 – Present</time>
              </div>
              <p className="mt-6 text-sm leading-8 text-on-surface sm:text-base">Assisted students during Web Programming laboratory sessions by explaining programming concepts, troubleshooting coding issues, and providing guidance on practical assignments. Collaborated with lecturers to ensure effective learning and helped maintain a productive classroom environment.</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                {['HTML', 'CSS', 'JavaScript', 'Bootstrap 5'].map((s) => (
                  <li key={s} className="rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0 px-3 py-1 text-xs font-semibold sm:text-sm">{s}</li>
                ))}
              </ul>
            </article>
          </li>
          <li className="relative pl-8 sm:pl-12 before:absolute before:left-2 before:top-0 before:h-full before:w-[2px] before:bg-line before:last:h-0 sm:before:left-4 sm:before:top-4">
            <article className="rounded-2xl border border-line bg-surface-dark p-6 sm:p-8 transition hover:border-accent hover:shadow-lg">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-on-surface leading-snug sm:text-2xl">Object Oriented Programming Teaching Assistant</h2>
                  <p className="mt-1 text-on-surface font-medium">Amikom University Yogyakarta</p>
                </div>
                <time className="shrink-0 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0 px-4 py-1.5 text-xs font-semibold whitespace-nowrap sm:text-sm">2025 – Present</time>
              </div>
              <p className="mt-6 text-sm leading-8 text-on-surface sm:text-base">Assisted students during Object Oriented Programming laboratory sessions by explaining programming concepts, troubleshooting coding issues, and providing guidance on practical assignments. Collaborated with lecturers to ensure effective learning and helped maintain a productive classroom environment.</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                {['Python', 'OOP', 'Streamlit'].map((s) => (
                  <li key={s} className="rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0 px-3 py-1 text-xs font-semibold sm:text-sm">{s}</li>
                ))}
              </ul>
            </article>
          </li>
        </ol>
      </div>
    </AnimatedSection>
  );
}

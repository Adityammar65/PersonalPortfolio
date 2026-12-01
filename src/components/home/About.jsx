import { AnimatedSection } from "../";

export default function About() {
  return (
    <AnimatedSection id="about" className="px-5 py-16 sm:px-6 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent-strong">Profile</p>
          <h1 className="text-3xl font-bold text-ink md:text-4xl">About Me</h1>
        </div>
        <p className="mx-auto max-w-3xl text-sm leading-8 text-section-copy sm:text-base mb-12 md:mb-16">Get to know more about who I am, my educational background, and what drives my passion for web development.</p>
        <div className="grid gap-6 lg:gap-8 md:grid-cols-2">
          <article className="rounded-2xl border border-line bg-surface-dark p-6 sm:p-8 transition hover:border-accent hover:shadow-lg">
            <h2 className="text-xl font-semibold text-on-surface mb-5 sm:text-2xl sm:mb-6">Who Am I?</h2>
            <p className="text-sm leading-8 text-on-surface sm:text-base">Hi! I'm Aditya Ammar Al Haqqi.<br /><br />I am an Informatics Management student at Amikom University Yogyakarta with a strong interest in Web Development. I enjoy creating modern web applications, learning new technologies, and solving real-world problems through clean, maintainable code.<br /><br />My goal is to continuously improve as a developer while building software that provides meaningful value to users.</p>
          </article>
          <article className="rounded-2xl border border-line bg-surface-dark p-6 sm:p-8 transition hover:border-accent hover:shadow-lg">
            <h2 className="text-xl font-semibold text-on-surface mb-5 sm:text-2xl sm:mb-6">Quick Information</h2>
            <dl className="space-y-5 sm:space-y-6 text-sm">
              <div><dt className="font-medium text-on-surface">Education</dt><dd className="mt-1 text-on-surface">Diploma of Informatics Management</dd><dd className="text-on-surface">Amikom University Yogyakarta</dd><dd className="text-on-surface">2024 – Present</dd></div>
              <div><dt className="font-medium text-on-surface">Location</dt><dd className="mt-1 text-on-surface">Yogyakarta, Indonesia</dd></div>
              <div><dt className="font-medium text-on-surface">Interests</dt><dd className="mt-1 text-on-surface">Web Development, Technology, Games, Cars, Diecast</dd></div>
              <div><dt className="font-medium text-on-surface">Languages</dt><dd className="mt-1 text-on-surface">Indonesian · English</dd></div>
            </dl>
          </article>
        </div>
      </div>
    </AnimatedSection>
  );
}

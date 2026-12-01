import { AnimatedSection } from "../";

export default function Certificate() {
  return (
    <AnimatedSection id="certificate" className="py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <h1 className="text-center text-3xl font-bold text-ink md:text-4xl">
          Certificates
        </h1>

        <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-7 text-section-copy sm:text-base">
          Professional certifications and training that demonstrate my
          commitment to continuous learning and skill development.
        </p>

        {/* CODE GENERATION */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3 lg:gap-7 md:mt-16">
          <div className="flex h-full flex-col rounded-2xl border border-line bg-surface-dark p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-on-surface">
                  IBM SkillsBuild
                </h2>

                <p className="text-on-surface mt-2">
                  Code Generation & Optimization using IBM Granite
                </p>
              </div>

              <span className="self-start whitespace-nowrap text-xs sm:text-sm px-3 py-1 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0">
                2025
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {["IBM", "AI", "Granite"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-yellow border border-accent/60 text-on-yellow text-xs sm:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1LE-1kqMRxFY-kioYgcNU6_LJQNWF7IUN/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-auto pt-6 text-on-surface hover:text-accent transition font-medium"
            >
              View Credential →
            </a>
          </div>

          {/* GENERATIVE AI */}
          <div className="flex h-full flex-col rounded-2xl border border-line bg-surface-dark p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-on-surface">
                  IBM SkillsBuild
                </h2>

                <p className="text-on-surface mt-2">
                  Use Generative AI for Software Development
                </p>
              </div>

              <span className="self-start whitespace-nowrap text-xs sm:text-sm px-3 py-1 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0">
                2025
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {["IBM", "AI", "Granite"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-yellow border border-accent/60 text-on-yellow text-xs sm:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1cyPAX4HIUXSdvFXRZD3ruazRo0nFhC-7/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-auto pt-6 text-on-surface hover:text-accent transition font-medium"
            >
              View Credential →
            </a>
          </div>

          {/* GRANITE MODELS */}
          <div className="flex h-full flex-col rounded-2xl border border-line bg-surface-dark p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-on-surface">
                  IBM SkillsBuild
                </h2>

                <p className="text-on-surface mt-2">
                  IBM Granite Models for Software Development
                </p>
              </div>

              <span className="self-start whitespace-nowrap text-xs sm:text-sm px-3 py-1 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0">
                2025
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {["IBM", "AI", "Granite"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-yellow border border-accent/60 text-on-yellow text-xs sm:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1Da-jJwENatVbhG0hkCyKJtAMhrS9_1rG/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-auto pt-6 text-on-surface hover:text-accent transition font-medium"
            >
              View Credential →
            </a>
          </div>

          {/* CODE GENERATION AND OPTIMIZATION */}
          <div className="flex h-full flex-col rounded-2xl border border-line bg-surface-dark p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-on-surface">
                  Hacktiv8 x IBM SkillsBuild
                </h2>

                <p className="text-on-surface mt-2">
                  Code Generation and Optimization
                </p>
              </div>

              <span className="self-start whitespace-nowrap text-xs sm:text-sm px-3 py-1 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0">
                2025
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {["AI", "IBM", "Hacktiv8"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-yellow border border-accent/60 text-on-yellow text-xs sm:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1w-BLyKZDJQR4fXbPi5T3JjLwn-ESQxNF/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-auto pt-6 text-on-surface hover:text-accent transition font-medium"
            >
              View Credential →
            </a>
          </div>

          {/* BASIC WEB ASSISTANT */}
          <div className="flex h-full flex-col rounded-2xl border border-line bg-surface-dark p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-on-surface">
                  Amikom University Yogyakarta
                </h2>

                <p className="text-on-surface mt-2">
                  Certificate of Appreciation – Teaching Assistant
                </p>

                <p className="text-on-surface/80 mt-2 text-xs text-justify">
                  Recognized for serving as a Teaching Assistant for the Basic
                  Web Application Programming course during the 2025/2026 Even
                  Semester.
                </p>
              </div>

              <span className="self-start whitespace-nowrap text-xs sm:text-sm px-3 py-1 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0">
                2026
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {["Teaching Assistant", "Career", "Amikom"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-yellow border border-accent/60 text-on-yellow text-xs sm:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1OYq6IVxWKh0QUQzKRvj6aLJzTOfNrkkj/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-auto pt-6 text-on-surface hover:text-accent transition font-medium"
            >
              View Credential →
            </a>
          </div>

          {/* OOP ASSISTANT */}
          <div className="flex h-full flex-col rounded-2xl border border-line bg-surface-dark p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-on-surface">
                  Amikom University Yogyakarta
                </h2>

                <p className="text-on-surface mt-2">
                  Certificate of Appreciation – Teaching Assistant
                </p>

                <p className="text-on-surface/80 mt-2 text-xs text-justify">
                  Recognized for serving as a Teaching Assistant for the Object
                  Oriented Programming course during the 2025/2026 Even
                  Semester.
                </p>
              </div>

              <span className="self-start whitespace-nowrap text-xs sm:text-sm px-3 py-1 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0">
                2026
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {["Teaching Assistant", "Career", "Amikom"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-yellow border border-accent/60 text-on-yellow text-xs sm:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1Nui0qkwinRSAny6ly2ICiLuvCeeSi5SE/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-auto pt-6 text-on-surface hover:text-accent transition font-medium"
            >
              View Credential →
            </a>
          </div>

          {/* COORDINATOR */}
          <div className="flex h-full flex-col rounded-2xl border border-line bg-surface-dark p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-on-surface">
                  Amikom University Yogyakarta
                </h2>

                <p className="text-on-surface mt-2">
                  Certificate of Appreciation – Course Coordinator
                </p>

                <p className="text-on-surface/80 mt-2 text-xs text-justify">
                  Recognized for serving as the Course Coordinator for
                  Object-Oriented Programming during the 2025/2026 Even
                  Semester.
                </p>
              </div>

              <span className="self-start whitespace-nowrap text-xs sm:text-sm px-3 py-1 rounded-full bg-yellow text-on-yellow dark:bg-nord13 dark:text-nord0">
                2026
              </span>
            </div>

            <div className="flex flex-wrap gap-2 mt-8">
              {["Coordinator", "Career", "Amikom"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-yellow border border-accent/60 text-on-yellow text-xs sm:text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://drive.google.com/file/d/1MTABWRoO8jE55t5PlBq4P3k0YJPN9HRi/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-auto pt-6 text-on-surface hover:text-accent transition font-medium"
            >
              View Credential →
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { skillSlides } from "../../data/skills";

export default function SkillCard() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = skillSlides[activeSlide];

  const showSlide = (index) => {
    setActiveSlide((index + skillSlides.length) % skillSlides.length);
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") showSlide(activeSlide + 1);
    if (event.key === "ArrowLeft") showSlide(activeSlide - 1);
  };

  return (
    <div
      className="overflow-hidden rounded-none border border-line bg-surface-dark text-on-surface shadow-xl w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="Technical skill categories"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="grid items-stretch md:grid-cols-[0.8fr_1.2fr]">
        <aside className="min-h-[320px] border-b border-on-surface/10 bg-ink/40 p-6 sm:p-8 md:border-b-0 md:border-r">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-yellow">Environment checks</p>
          <div className="mt-6 space-y-4 font-mono text-sm sm:text-base" aria-label="Example verification output">
            {currentSlide.checks.map(({ command, output }) => (
              <div key={command} className="space-y-1.5">
                <p className="flex gap-3 text-on-surface/90">
                  <span className="text-green" aria-hidden="true">$</span>
                  <code>{command}</code>
                </p>
                <p className="pl-6 text-yellow/90">{output}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-on-surface/10" aria-label="Gruvbox palette">
            <div className="grid w-2/5 grid-cols-8 overflow-hidden rounded-none" aria-hidden="true">
              {["#1d2021", "#cc241d", "#98971a", "#d79921", "#458588", "#b16286", "#689d6a", "#fe8019", "#767676", "#ebdbb2", "#f7c873", "#b8bb26", "#83a598", "#d3869b", "#8ec07c", "#fe8019"].map((color, index) => (
                <div key={`${color}-${index}`} className="aspect-square w-full" style={{ backgroundColor: color }} />
              ))}
            </div>
          </div>
        </aside>

        <div className="flex min-h-[320px] flex-col p-6 sm:p-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-yellow">{currentSlide.subtitle}</p>
              <h2 className="mt-2 text-2xl font-bold text-on-surface sm:text-3xl">{currentSlide.title}</h2>
            </div>
            <span className="shrink-0 font-mono text-sm text-on-surface/70">
              {String(activeSlide + 1).padStart(2, "0")} / {String(skillSlides.length).padStart(2, "0")}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={currentSlide.title}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.2 }}
              className="grid flex-1 content-start grid-cols-1 gap-3 sm:grid-cols-2"
              aria-label={`${currentSlide.title} verification output`}
            >
              {currentSlide.checks.map(({ command, output }) => (
                <li key={command} className="rounded-xl border border-on-surface/15 bg-on-surface/5 p-4 font-mono">
                  <code className="block text-sm text-on-surface/80">$ {command}</code>
                  <code className="mt-2 block break-words text-yellow">{output}</code>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" aria-label="Choose skill category">
              {skillSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => showSlide(index)}
                  aria-label={`Show ${slide.title}`}
                  aria-current={index === activeSlide ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all ${index === activeSlide ? "w-8 bg-yellow" : "w-2.5 bg-on-surface/30 hover:bg-on-surface/60"}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => showSlide(activeSlide - 1)} aria-label="Previous skill category" className="rounded-full border border-on-surface/20 p-2 text-on-surface transition hover:bg-on-surface/10">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={() => showSlide(activeSlide + 1)} aria-label="Next skill category" className="rounded-full border border-on-surface/20 p-2 text-on-surface transition hover:bg-on-surface/10">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { skillSlides } from "../../data/skills";

const GRUVBOX_SWATCH = [
  ["#1d2021", "#cc241d", "#98971a", "#d79921", "#458588", "#b16286", "#689d6a", "#fe8019"],
  ["#767676", "#ebdbb2", "#f7c873", "#b8bb26", "#83a598", "#d3869b", "#8ec07c", "#fe8019"],
];

const NORD_SWATCH = [
  ["#1d2021", "#bf616a", "#a3be8c", "#ebcb8b", "#5e81ac", "#b48ead", "#8fbcbb", "#d08770"],
  ["#4c566a", "#e5e9f0", "#ebcb8b", "#a3be8c", "#88c0d0", "#b48ead", "#8fbcbb", "#d08770"],
];

export default function SkillCard() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [dark, setDark] = useState(false);
  const currentSlide = skillSlides[activeSlide];

  useEffect(() => {
    const checkTheme = () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      setDark(isDark);
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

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
        <aside className="min-h-[320px] border-b border-nord3/50 bg-nord0 p-6 text-nord6 sm:p-8 md:border-b-0 md:border-r">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nord6">Environment checks</p>
          <div className="mt-6 space-y-4 font-mono text-sm sm:text-base" aria-label="Example verification output">
            {currentSlide.checks.map(({ command, output }) => (
              <div key={command} className="space-y-1.5">
                <p className="flex gap-3 text-nord5">
                  <span className="text-shell-green" aria-hidden="true">$</span>
                  <code className="text-nord5">{command}</code>
                </p>
                <p className="pl-6 text-nord4">{output}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-on-surface/10" aria-label={dark ? "Nord palette" : "Gruvbox palette"}>
            <div className="grid w-2/5 grid-cols-8 overflow-hidden rounded-none" aria-hidden="true">
              {(dark ? NORD_SWATCH : GRUVBOX_SWATCH).flat().map((color, index) => (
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

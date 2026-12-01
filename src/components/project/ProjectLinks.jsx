import { FaGithub, FaGlobe, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";

export default function ProjectLinks({ project }) {
  return (
    <section className="py-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-accent/10 to-yellow/10 p-10 backdrop-blur-xl"
        >
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-ink">
                Project Resources
              </h2>

              <p className="mt-3 max-w-2xl text-section-copy">
                Explore the project's source code or try the live application if
                a public demo is available.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl border border-line bg-surface px-6 py-3 font-medium text-ink transition hover:border-accent hover:bg-yellow hover:text-ink"
              >
                <FaGithub />
                Source Code
              </a>

              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-accent-strong px-6 py-3 font-medium text-paper transition hover:bg-accent-strong"
                >
                  <FaGlobe />
                  Live Demo
                </a>
              ) : (
                <div className="inline-flex items-center gap-3 rounded-xl border border-dashed border-line px-6 py-3 text-section-copy">
                  <FaArrowRight />
                  Demo is not available
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

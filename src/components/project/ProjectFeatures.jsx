import {
  FaCheckCircle,
  FaTerminal,
  FaLayerGroup,
  FaCode,
} from "react-icons/fa";
import { motion } from "framer-motion";

const icons = [FaTerminal, FaLayerGroup, FaCode, FaCheckCircle];

export default function ProjectFeatures({ features = [] }) {
  if (!features.length) return null;

  return (
    <section className="py-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-ink">Features</h2>

          <p className="mt-3 max-w-2xl text-section-copy">
            Key functionality implemented in this project.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.div
                key={feature}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.45,
                }}
                className="group rounded-2xl border border-line bg-surface p-6 backdrop-blur-xl transition-all duration-300 hover:border-accent/40 hover:bg-accent/5"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow/70 text-xl text-accent transition group-hover:scale-110">
                  <Icon />
                </div>

                <h3 className="font-semibold text-on-surface">{feature}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Icon } from "@iconify/react";
import { useScroll, useTransform, motion } from "framer-motion";

const techIcons = [
  { name: "simple-icons:react", x: "8%", y: "14%", size: 58, rotate: "-12deg", distance: 130 },
  { name: "simple-icons:javascript", x: "82%", y: "12%", size: 46, rotate: "10deg", distance: 190 },
  { name: "simple-icons:laravel", x: "90%", y: "42%", size: 56, rotate: "8deg", distance: 110 },
  { name: "simple-icons:python", x: "5%", y: "58%", size: 50, rotate: "-8deg", distance: 170 },
  { name: "simple-icons:tailwindcss", x: "86%", y: "76%", size: 62, rotate: "-10deg", distance: 140 },
  { name: "simple-icons:mysql", x: "15%", y: "88%", size: 48, rotate: "12deg", distance: 100 },
  { name: "simple-icons:vite", x: "48%", y: "6%", size: 40, rotate: "8deg", distance: 160 },
  { name: "simple-icons:github", x: "72%", y: "56%", size: 42, rotate: "-8deg", distance: 120 },
];

function ParallaxIcon({ name, x, y, size, rotate, distance }) {
  const { scrollY } = useScroll();
  const translateY = useTransform(scrollY, [0, 1600], [0, -distance]);
  const opacity = useTransform(scrollY, [0, 1200], [1, 0.55]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: x,
        top: y,
        y: translateY,
        opacity,
        rotate,
        color: "var(--color-accent-soft, rgb(143 63 4 / 0.45))",
      }}
    >
      <Icon icon={name} width={size} height={size} />
    </motion.div>
  );
}

export default function BackgroundDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-52 -top-52 h-[500px] w-[500px] rounded-full blur-[120px]" style={{ backgroundColor: "color-mix(in srgb, var(--bg-glow-yellow) 20%, transparent)" }} />
      <div className="absolute -bottom-52 -right-52 h-[500px] w-[500px] rounded-full blur-[120px]" style={{ backgroundColor: "color-mix(in srgb, var(--bg-glow-green) 15%, transparent)" }} />
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]" style={{ backgroundColor: "color-mix(in srgb, var(--bg-glow-accent) 10%, transparent)" }} />
      {techIcons.map((tech) => <ParallaxIcon key={tech.name} {...tech} />)}
    </div>
  );
}

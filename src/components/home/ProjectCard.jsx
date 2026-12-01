import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";

export default function ProjectCard({ project }) {
  return (
    <div
      className="
        flex h-full flex-col rounded-2xl
        border
        border-line
        bg-surface-dark
        backdrop-blur-md

        p-5
        sm:p-6

        transition-all
        duration-300

        hover:-translate-y-2
        hover:border-accent
        hover:shadow-[0_12px_36px_var(--color-accent-shadow)]
      "
    >
      <h3 className="text-xl sm:text-2xl font-semibold text-on-surface">
        {project.title}
      </h3>

      <p className="mt-4 text-on-surface leading-7 text-sm sm:text-base">
        {project.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="
              px-3
              py-1
              rounded-full
              border
              border-accent/60
              bg-yellow
              text-on-surface
              font-semibold
              text-xs
              sm:text-sm
            "
          >
            {tech}
          </span>
        ))}
      </div>

      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between

          gap-4
          mt-auto pt-8
        "
      >
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-2
              px-3 py-1.5
              rounded-lg
              bg-yellow/70
              text-on-surface
              hover:bg-accent-strong
              hover:text-paper
              transition
              font-medium
              whitespace-nowrap
            "
          >
            <FaGithub className="text-lg" />
            View on GitHub
          </a>
        ) : (
          <span />
        )}

        <Link
          to={`/projects/${project.slug}`}
          className="
            text-on-surface
            hover:text-yellow
            transition
            font-medium
          "
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}

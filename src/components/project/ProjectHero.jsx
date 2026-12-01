import {
  FaCalendar,
  FaUser,
  FaCircle,
} from "react-icons/fa6";

export default function ProjectHero({ project }) {
  return (
    <section className="relative overflow-hidden py-10 md:py-16">
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-yellow/50 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-xl ${
            project.status === "Completed"
              ? "border-green/40 bg-green/10 text-green"
              : "border-yellow/40 bg-yellow/10 text-yellow"
          }`}
        >
          <FaCircle className="text-[8px]" />
          {project.status}
        </span>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
          <h1 className="text-4xl font-black tracking-tight text-ink md:text-6xl">
          {project.title}
        </h1>

        <p className="mt-4 text-xl text-accent">{project.tagline}</p>

        <p className="mt-5 max-w-3xl leading-8 text-section-copy">
          {project.description}
        </p>

          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          <div className="rounded-2xl border border-line bg-surface p-5 backdrop-blur-xl">
            <FaUser className="mb-3 text-accent" />
            <p className="text-sm text-on-surface/80">Role</p>
            <p className="mt-1 font-semibold text-on-surface">{project.role}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 backdrop-blur-xl">
            <FaCalendar className="mb-3 text-accent" />
            <p className="text-sm text-on-surface/80">Duration</p>
            <p className="mt-1 font-semibold text-on-surface">{project.duration}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5 backdrop-blur-xl">
            <FaCircle className="mb-3 text-accent" />
            <p className="text-sm text-on-surface/80">Status</p>
            <p className="mt-1 font-semibold text-on-surface">{project.status}</p>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

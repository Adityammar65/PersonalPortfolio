export default function ProjectOverview({ project }) {
  return (
    <section className="py-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-ink">Overview</h2>

          <p className="mt-3 max-w-2xl text-section-copy">
            A brief introduction to the project, including its purpose,
            objectives, and the technologies used during development.
          </p>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-8 backdrop-blur-xl">
          <p className="text-lg leading-9 text-on-surface">
            {project.description}
          </p>
        </div>
      </div>
    </section>
  );
}

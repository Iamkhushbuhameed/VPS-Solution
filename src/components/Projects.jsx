function Projects() {
  const projects = [
    {
      category: "Business Management",
      title: "SEPL CRM",
      description:
        "A custom CRM platform designed to manage customers, payments, services, follow-ups and business operations from one centralized dashboard.",
      technologies: ["React", "Node.js", "PostgreSQL", "Tailwind"],
      featured: true,
    },
    {
      category: "Web Development",
      title: "Business Website",
      description:
        "A modern responsive business website designed to create a strong online presence and showcase products and services professionally.",
      technologies: ["React", "Tailwind", "Vite"],
      featured: false,
    },
    {
      category: "Custom Software",
      title: "Business Management System",
      description:
        "A scalable management solution designed to simplify business workflows, organize data and improve operational efficiency.",
      technologies: ["React", "Node.js", "Database"],
      featured: false,
    },
  ]

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#080b1a] px-6 py-24 lg:px-8"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            Our Work
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Projects That
            <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Make an Impact
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            Explore some of the digital products and business solutions
            developed by VPS.
          </p>

        </div>

        {/* Projects */}
        <div className="mt-16 grid gap-7 lg:grid-cols-3">

          {projects.map((project, index) => (
            <div
              key={index}
              className={`group overflow-hidden rounded-3xl border transition duration-500 hover:-translate-y-2 ${
                project.featured
                  ? "border-purple-500/30 bg-gradient-to-b from-purple-500/10 to-white/[0.03]"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >

              {/* Project Preview */}
              <div className="relative h-52 overflow-hidden bg-gradient-to-br from-[#171b38] to-[#0b0f22] p-5">

                {/* Browser */}
                <div className="h-full rounded-2xl border border-white/10 bg-black/20 p-3 backdrop-blur">

                  <div className="flex items-center gap-1.5 border-b border-white/10 pb-3">
                    <span className="h-2 w-2 rounded-full bg-red-400/70" />
                    <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
                    <span className="h-2 w-2 rounded-full bg-green-400/70" />
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2">

                    <div className="col-span-1 space-y-2">
                      <div className="h-2 rounded bg-purple-400/30" />
                      <div className="h-2 rounded bg-white/10" />
                      <div className="h-2 rounded bg-white/10" />
                      <div className="h-2 rounded bg-white/10" />
                    </div>

                    <div className="col-span-2 grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-purple-500/20 p-2">
                        <div className="h-2 w-1/2 rounded bg-purple-400/40" />
                        <div className="mt-3 h-5 rounded bg-white/10" />
                      </div>

                      <div className="rounded-lg bg-indigo-500/20 p-2">
                        <div className="h-2 w-1/2 rounded bg-indigo-400/40" />
                        <div className="mt-3 h-5 rounded bg-white/10" />
                      </div>

                      <div className="col-span-2 mt-1 h-12 rounded-lg bg-white/5" />
                    </div>

                  </div>
                </div>

                {/* Featured Badge */}
                {project.featured && (
                  <span className="absolute right-8 top-8 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-purple-600/30">
                    Featured
                  </span>
                )}

              </div>

              {/* Content */}
              <div className="p-7">

                <p className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                  {project.category}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology, techIndex) => (
                    <span
                      key={techIndex}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all duration-300 group-hover:gap-3"
                >
                  View Project
                  <span className="text-purple-400">→</span>
                </a>

              </div>
            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Have a project in mind?
            <span className="text-purple-400">Let's talk →</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default Projects
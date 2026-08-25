function Technologies() {
  const technologies = [
    {
      name: "React",
      category: "Frontend",
      description: "Modern and interactive user interfaces",
    },
    {
      name: "Node.js",
      category: "Backend",
      description: "Fast and scalable server-side applications",
    },
    {
      name: "PostgreSQL",
      category: "Database",
      description: "Reliable relational data management",
    },
    {
      name: "MongoDB",
      category: "Database",
      description: "Flexible and scalable data storage",
    },
    {
      name: "ASP.NET",
      category: "Backend",
      description: "Powerful business and enterprise applications",
    },
    {
      name: "AWS",
      category: "Cloud",
      description: "Cloud infrastructure and application deployment",
    },
    {
      name: "Docker",
      category: "DevOps",
      description: "Consistent and portable application environments",
    },
    {
      name: "Tailwind CSS",
      category: "Frontend",
      description: "Responsive and modern interface development",
    },
  ]

  return (
    <section
      id="technologies"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-8"
    >
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-purple-100 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600">
            Our Technology
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Built With
            <span className="block bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Modern Technology
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-500 sm:text-lg">
            We choose reliable technologies based on the requirements,
            scalability and long-term goals of each project.
          </p>

        </div>

        {/* Technology Grid */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {technologies.map((technology, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition duration-500 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50"
            >

              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-sm font-bold text-purple-600 transition duration-500 group-hover:bg-purple-600 group-hover:text-white">
                  {technology.name.slice(0, 2).toUpperCase()}
                </div>

                <span className="text-xs font-medium text-gray-400">
                  {technology.category}
                </span>
              </div>

              <h3 className="mt-6 text-lg font-bold text-gray-900">
                {technology.name}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                {technology.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Technologies
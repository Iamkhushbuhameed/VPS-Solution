function Solutions() {
  const solutions = [
    {
      number: "01",
      title: "Business Websites",
      description:
        "Professional and responsive websites that help businesses build a strong online presence and generate more opportunities.",
    },
    {
      number: "02",
      title: "CRM & Management Systems",
      description:
        "Custom CRM and business management platforms to organize customers, operations, payments and daily workflows.",
    },
    {
      number: "03",
      title: "Admin Dashboards",
      description:
        "Clean and powerful dashboards that turn business data into useful insights and make management easier.",
    },
    {
      number: "04",
      title: "APIs & Backend Systems",
      description:
        "Secure and scalable backend systems with APIs designed to power modern web and business applications.",
    },
    {
      number: "05",
      title: "Database Solutions",
      description:
        "Reliable database architecture designed to store, manage and retrieve business data efficiently.",
    },
    {
      number: "06",
      title: "Cloud Deployment",
      description:
        "Modern deployment solutions that help applications move from development to a reliable production environment.",
    },
  ]

  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600">
            What We Build
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Technology That Solves
            <span className="block bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Real Business Problems
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-500 sm:text-lg">
            We combine modern technology with business understanding to build
            digital products that are practical, scalable and easy to use.
          </p>
        </div>

        {/* Solutions */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50"
            >

              {/* Number */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-purple-600">
                  {solution.number}
                </span>

                <span className="text-gray-300 transition duration-300 group-hover:text-purple-300">
                  ↗
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-8 text-xl font-bold text-gray-900">
                {solution.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-6 text-gray-500">
                {solution.description}
              </p>

              {/* Bottom Line */}
              <div className="mt-7 h-px w-full bg-gray-100">
                <div className="h-px w-0 bg-purple-500 transition-all duration-500 group-hover:w-full" />
              </div>

              <p className="mt-4 text-sm font-semibold text-purple-600">
                Explore Solution →
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Solutions
function Process() {
  const steps = [
    {
      number: "01",
      title: "Understand",
      description:
        "We understand your business, requirements, goals and the problem you want to solve.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "We define the features, technology, structure and development roadmap for your project.",
    },
    {
      number: "03",
      title: "Design",
      description:
        "We create a clean and user-friendly experience that works beautifully across all devices.",
    },
    {
      number: "04",
      title: "Develop",
      description:
        "Our development process turns the approved idea into a functional and scalable digital product.",
    },
    {
      number: "05",
      title: "Test & Deploy",
      description:
        "We test the application carefully and prepare it for a reliable production deployment.",
    },
    {
      number: "06",
      title: "Support",
      description:
        "After launch, we continue to improve, maintain and support your digital solution.",
    },
  ]

  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#080b1a] px-6 py-24 lg:px-8"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            How We Work
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            From Idea to
            <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Launch
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            A simple and transparent process designed to turn your business
            idea into a reliable digital product.
          </p>

        </div>

        {/* Process */}
        <div className="relative mt-16">

          {/* Desktop Connecting Line */}
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">

            {steps.map((step, index) => (
              <div
                key={index}
                className="group relative text-center"
              >

                {/* Number */}
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/20 bg-[#11152b] text-lg font-bold text-purple-400 shadow-lg shadow-purple-900/10 transition duration-500 group-hover:-translate-y-2 group-hover:border-purple-400/50 group-hover:bg-purple-600 group-hover:text-white">
                  {step.number}
                </div>

                {/* Content */}
                <h3 className="mt-6 text-lg font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {step.description}
                </p>

              </div>
            ))}

          </div>

        </div>

        {/* CTA */}
        <div className="mt-16 text-center">

          <p className="text-sm text-gray-500">
            Have an idea but don't know where to start?
          </p>

          <a
            href="#contact"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-purple-600/40"
          >
            Discuss Your Idea
            <span>→</span>
          </a>

        </div>

      </div>
    </section>
  )
}

export default Process
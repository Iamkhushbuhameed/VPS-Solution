
function WhyChooseUs() {
  const reasons = [
    {
      icon: "🎯",
      title: "Business Focused",
      description:
        "We understand your business requirements first and then build technology around your actual needs.",
    },
    {
      icon: "⚡",
      title: "Modern Technology",
      description:
        "We use modern development tools and technologies to create fast, reliable and scalable digital products.",
    },
    {
      icon: "📱",
      title: "Responsive by Design",
      description:
        "Every website and application is designed to work smoothly across mobile, tablet and desktop devices.",
    },
    {
      icon: "🔐",
      title: "Reliable & Secure",
      description:
        "We follow clean development practices and focus on building dependable solutions for your business.",
    },
    {
      icon: "🤝",
      title: "Client Collaboration",
      description:
        "Your feedback stays at the center of the process so the final product matches your business vision.",
    },
    {
      icon: "🚀",
      title: "Built to Scale",
      description:
        "Our solutions are designed with future growth in mind, making it easier to add features as your business grows.",
    },
  ]

  return (
    <section
      id="WhyChooseUs"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-8"
    >
      {/* Background Decoration */}
      <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-purple-100 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600">
            Why VPS
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Technology With a
            <span className="block bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Business Mindset
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-500 sm:text-lg">
            We don't just build software. We create digital solutions that
            solve real problems and help businesses work smarter.
          </p>

        </div>

        {/* Reasons */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50"
            >

              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-2xl transition duration-500 group-hover:scale-110 group-hover:bg-purple-100">
                {reason.icon}
              </div>

              {/* Content */}
              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {reason.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                {reason.description}
              </p>

            </div>
          ))}

        </div>

        {/* Bottom Highlight */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-600 p-8 sm:p-10">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">

            <div>
              <p className="text-sm font-medium text-purple-100">
                Ready to build something better?
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Let's turn your idea into a digital solution.
              </h3>
            </div>

            <a
              href="#contact"
              className="shrink-0 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-purple-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Start a Conversation →
            </a>

          </div>
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs
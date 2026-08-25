function Services() {
  const services = [
    {
      icon: "🌐",
      title: "Web Development",
      description:
        "Modern, responsive and high-performance websites designed to represent your business professionally.",
    },
    {
      icon: "⚙️",
      title: "Custom Software",
      description:
        "Business-specific software solutions built around your workflow, requirements and goals.",
    },
    {
      icon: "📊",
      title: "Business Applications",
      description:
        "Powerful dashboards, CRM systems and management applications that simplify everyday operations.",
    },
    {
      icon: "🛒",
      title: "E-Commerce Solutions",
      description:
        "Scalable online stores with smooth user experiences and reliable business functionality.",
    },
    {
      icon: "☁️",
      title: "Cloud & Deployment",
      description:
        "Deploy and manage your applications using modern cloud infrastructure and reliable hosting.",
    },
    {
      icon: "🔧",
      title: "Maintenance & Support",
      description:
        "Continuous improvements, bug fixes and technical support to keep your digital products running.",
    },
  ]

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#080b1a] px-6 py-24 lg:px-8"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            What We Do
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Digital Solutions Built
            <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              For Your Business
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            From websites to custom business applications, VPS helps
            businesses turn ideas into reliable digital products.
          </p>

        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-500 hover:-translate-y-2 hover:border-purple-500/30 hover:bg-white/[0.07]"
            >

              {/* Hover Glow */}
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-600/10 blur-3xl transition duration-500 group-hover:bg-purple-600/20" />

              {/* Icon */}
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-2xl transition duration-500 group-hover:scale-110 group-hover:bg-purple-500/20">
                {service.icon}
              </div>

              {/* Content */}
              <div className="relative mt-6">

                <h3 className="text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-400 transition group-hover:gap-3"
                >
                  Learn More
                  <span>→</span>
                </a>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Services
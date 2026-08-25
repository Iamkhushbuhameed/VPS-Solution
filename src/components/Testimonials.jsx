function Testimonials() {
  const testimonials = [
    {
      name: "Client Feedback",
      role: "Business Client",
      message:
        "VPS understood our requirements and built a solution around our actual business workflow.",
    },
    {
      name: "Client Feedback",
      role: "Business Owner",
      message:
        "The process was simple, professional and focused on delivering a practical digital solution.",
    },
    {
      name: "Client Feedback",
      role: "Business Client",
      message:
        "A responsive and modern digital experience that made our business easier to manage.",
    },
  ]

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-8"
    >
      <div className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-100 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600">
            Client Experience
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            What Our
            <span className="block bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-500 sm:text-lg">
            We believe great digital products are built through clear
            communication, collaboration and trust.
          </p>

        </div>

        {/* Testimonials */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50"
            >

              {/* Stars */}
              <div className="flex gap-1 text-purple-500">
                ★ ★ ★ ★ ★
              </div>

              {/* Message */}
              <p className="mt-6 text-sm leading-7 text-gray-600">
                “{testimonial.message}”
              </p>

              {/* Client */}
              <div className="mt-7 flex items-center gap-4 border-t border-gray-100 pt-5">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-600">
                  {testimonial.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {testimonial.name}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {testimonial.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Testimonials
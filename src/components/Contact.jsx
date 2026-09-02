import { useState } from "react"

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log("Project Enquiry:", formData)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-8"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-purple-100 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        <div className="grid gap-14 lg:grid-cols-2 lg:items-start">

          {/* Left Content */}
          <div>

            <span className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-600">
              Let's Work Together
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Have an Idea?
              <span className="block bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Let's Build It.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-gray-500 sm:text-lg">
              Tell us about your business, idea or project. We'll understand
              your requirements and help you find the right digital solution.
            </p>

            {/* Contact Info */}
            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl">
                  ✉️
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Email
                  </p>

                  <p className="mt-1 font-semibold text-gray-900">
                    vertexproductservices@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl">
                  📞
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Phone
                  </p>

                  <p className="mt-1 font-semibold text-gray-900">
                    +91 6388015598
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl">
                  📍
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                    Location
                  </p>

                  <p className="mt-1 font-semibold text-gray-900">
                    Gurugram, Haryana, India
                  </p>
                </div>
              </div>

            </div>

            {/* Trust Box */}
            <div className="mt-10 rounded-2xl border border-purple-100 bg-purple-50 p-5">
              <p className="text-sm leading-6 text-purple-800">
                Whether you need a website, CRM, custom software or a complete
                digital solution, let's discuss your requirements.
              </p>
            </div>

          </div>

          {/* Form */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl shadow-purple-100/30 sm:p-8">

            <div className="mb-7">
              <h3 className="text-2xl font-bold text-gray-900">
                Start Your Project
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Fill in the details and we'll get back to you.
              </p>
            </div>

            <form
              action="https://formsubmit.co/vertexproductservices@gmail.com"
              method="POST"
              className="space-y-5"
            >


              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              {/* Email + Phone */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                </div>

              </div>

              {/* Service */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  What do you need?
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                >
                  <option value="">Select a service</option>
                  <option value="website">Website Development</option>
                  <option value="crm">CRM / Business Application</option>
                  <option value="software">Custom Software</option>
                  <option value="ecommerce">E-Commerce</option>
                  <option value="cloud">Cloud / Deployment</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Tell us about your project
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  rows="5"
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-purple-600/40"
              >
                Send Project Enquiry →
              </button>

              <p className="text-center text-xs text-gray-400">
                We'll review your requirements and get back to you.
              </p>

            </form>

          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact
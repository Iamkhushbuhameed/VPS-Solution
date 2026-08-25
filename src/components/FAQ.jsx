import { useState } from "react"

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "What type of websites does VPS build?",
      answer:
        "VPS builds modern, responsive and business-focused websites including company websites, service websites, landing pages and custom web applications.",
    },
    {
      question: "Can VPS build a custom CRM for my business?",
      answer:
        "Yes. We can build custom CRM and business management systems based on your workflow, requirements, users and business processes.",
    },
    {
      question: "Will my website work on mobile devices?",
      answer:
        "Yes. Our websites are designed to be responsive across mobile phones, tablets, laptops and desktop screens.",
    },
    {
      question: "Can you deploy and host the application?",
      answer:
        "Yes. Depending on the project requirements, we can help with deployment, cloud infrastructure and production setup.",
    },
    {
      question: "Can I request changes after the website is completed?",
      answer:
        "Yes. We can provide maintenance and support so your website or application can continue to improve as your business grows.",
    },
    {
      question: "How do I start a project with VPS?",
      answer:
        "Simply contact us and tell us about your business, idea or requirements. We will discuss the project and suggest a suitable approach.",
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#080b1a] px-6 py-24 lg:px-8"
    >
      {/* Background Glow */}
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-4xl">

        {/* Heading */}
        <div className="text-center">

          <span className="inline-flex rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            FAQ
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Frequently Asked
            <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Everything you need to know before starting your digital project
            with VPS.
          </p>

        </div>

        {/* FAQ List */}
        <div className="mt-14 space-y-4">

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition duration-300 hover:bg-purple-950 ${
                  isOpen
                    ? "border-purple-500/30 bg-purple-500/[0.06]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >

                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-6"
                >

                  <span className="text-sm font-semibold text-white sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-lg text-purple-400 transition duration-300 ${
                      isOpen ? "rotate-45 bg-purple-500/10" : ""
                    }`}
                  >
                    +
                  </span>

                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">

                    <p className="px-5 pb-5 text-sm leading-7 text-gray-400 sm:px-6">
                      {faq.answer}
                    </p>

                  </div>
                </div>

              </div>
            )
          })}

        </div>

      </div>
    </section>
  )
}

export default FAQ
function About() {
  return (
    <section
      id="about-vps"
      className="relative overflow-hidden bg-[#080b1a] px-6 py-24 lg:px-8"
    >
      {/* Background Glow */}
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        <div className="grid items-center gap-14 lg:grid-cols-2">

          {/* Left Content */}
          <div>

            <span className="inline-flex rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
              About VPS
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technology That
              <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Moves Businesses Forward
              </span>
            </h2>

            <p className="mt-6 text-base leading-7 text-gray-400 sm:text-lg">
              Vertex Product & Services is a digital solutions company focused
              on helping businesses use technology to work smarter, improve
              operations and build a stronger digital presence.
            </p>

            <p className="mt-5 text-base leading-7 text-gray-400">
              From professional websites and custom software to CRM systems,
              dashboards and cloud deployment, we build solutions around the
              real needs of a business.
            </p>

            {/* Highlights */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-2xl font-bold text-white">Business</p>
                <p className="mt-1 text-sm text-gray-500">
                  Focused Solutions
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-2xl font-bold text-white">Modern</p>
                <p className="mt-1 text-sm text-gray-500">
                  Technology Stack
                </p>
              </div>

            </div>

          </div>

          {/* Right Visual */}
          <div className="relative">

            {/* Glow */}
            <div className="absolute inset-0 rounded-[2rem] bg-purple-600/10 blur-3xl" />

            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl sm:p-8">

              {/* VPS Brand */}
              <div className="flex items-center gap-4 border-b border-white/10 pb-6">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 text-xl font-bold text-white">
                  V
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">
                    VPS
                  </h3>

                  <p className="text-xs tracking-wider text-gray-500">
                    VERTEX PRODUCT & SERVICES
                  </p>
                </div>

              </div>

              {/* Values */}
              <div className="mt-7 space-y-5">

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    ✓
                  </div>

                  <div>
                    <h4 className="font-semibold text-white">
                      Understand the Business
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      We focus on the problem before choosing the technology.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    ✓
                  </div>

                  <div>
                    <h4 className="font-semibold text-white">
                      Build the Right Solution
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      Every solution is designed around practical business
                      requirements.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                    ✓
                  </div>

                  <div>
                    <h4 className="font-semibold text-white">
                      Grow Together
                    </h4>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      We build with future improvements and scalability in
                      mind.
                    </p>
                  </div>
                </div>

              </div>

              {/* Quote */}
              <div className="mt-8 rounded-2xl border border-purple-400/10 bg-purple-500/5 p-5">
                <p className="text-sm leading-6 text-gray-300">
                  “Good technology should make business simpler, not more
                  complicated.”
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
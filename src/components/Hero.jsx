function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#080b1a] pt-20"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">

        {/* Left Content */}
        <div className="relative z-10 text-center lg:text-left">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            <span className="h-2 w-2 rounded-full bg-purple-400" />
            Digital Solutions for Growing Businesses
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            We Build Digital
            <span className="block bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Solutions That Grow
            </span>
            Your Business.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-gray-400 sm:text-lg lg:mx-0">
            Vertex Product & Services helps businesses build modern websites,
            custom software, business applications and digital solutions that
            are designed to perform and scale.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">

            <a
              href="#contact"
              className="rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-purple-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-purple-600/40"
            >
              Start a Project →
            </a>

            <a
              href="#projects"
              className="rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              View Our Work
            </a>

          </div>

          {/* Small Trust Points */}
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-500 lg:justify-start">
            <span>✓ Custom Solutions</span>
            <span>✓ Modern Technology</span>
            <span>✓ Business Focused</span>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative z-10">

          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-purple-600/20 blur-3xl" />

          {/* Dashboard Card */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl backdrop-blur-xl">

            {/* Browser Header */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-4">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <span className="h-3 w-3 rounded-full bg-green-400/70" />

              <div className="ml-3 h-7 flex-1 rounded-lg bg-white/5" />
            </div>

            {/* Dashboard */}
            <div className="grid gap-4 p-4 sm:grid-cols-3">

              <div className="rounded-2xl bg-purple-500/10 p-4">
                <p className="text-xs text-gray-400">Projects</p>
                <p className="mt-2 text-2xl font-bold text-white">24+</p>
              </div>

              <div className="rounded-2xl bg-indigo-500/10 p-4">
                <p className="text-xs text-gray-400">Solutions</p>
                <p className="mt-2 text-2xl font-bold text-white">50+</p>
              </div>

              <div className="rounded-2xl bg-violet-500/10 p-4">
                <p className="text-xs text-gray-400">Growth</p>
                <p className="mt-2 text-2xl font-bold text-white">↑ 85%</p>
              </div>

            </div>

            {/* Chart */}
            <div className="rounded-2xl border border-white/10 bg-black/20 p-5">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Business Overview</p>
                  <p className="mt-1 text-xl font-bold text-white">
                    Digital Performance
                  </p>
                </div>

                <span className="rounded-lg bg-green-400/10 px-3 py-1 text-xs text-green-400">
                  +24.8%
                </span>
              </div>

              <div className="mt-8 flex h-32 items-end gap-2">
                {[35, 50, 42, 65, 55, 75, 68, 88, 78, 95].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-purple-600 to-indigo-400 opacity-80 transition hover:opacity-100"
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>

            </div>

            {/* Bottom Cards */}
            <div className="mt-4 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-gray-500">Technology</p>
                <p className="mt-2 font-semibold text-white">
                  Modern Stack
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-gray-500">Support</p>
                <p className="mt-2 font-semibold text-white">
                  Always Connected
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
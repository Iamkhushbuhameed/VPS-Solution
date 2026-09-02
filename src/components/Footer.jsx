function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#050714] px-6 pt-16 text-white lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">

            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 font-bold shadow-lg shadow-purple-600/20">
                V
              </div>

              <div>
                <h2 className="text-xl font-bold">VPS</h2>
                <p className="text-[9px] tracking-widest text-gray-500">
                  VERTEX PRODUCT & SERVICES
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-6 text-gray-500">
              Building modern digital solutions that help businesses work
              smarter, grow faster and build a stronger digital presence.
            </p>

            {/* Social */}
            <div className="mt-6 flex gap-3">

              <a
                href="https://www.linkedin.com/in/khushbu-hameed-6a0551260"
                aria-label="LinkedIn"
                className="flex h-10 w-20 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-gray-400 transition hover:border-purple-500/30 hover:bg-purple-500/10 hover:text-purple-400"
              >
                LinkedIn
              </a>

              <a
                href="https://www.instagram.com/fullstack.ai.khushbu?igsi=MTR5MzhqeGFuZGFw"
                aria-label="Instagram"
                className="flex h-10 w-20 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-gray-400 transition hover:border-purple-500/30 hover:bg-purple-500/10 hover:text-purple-400"
              >
                Instagram
              </a>

              <a
                href="https://github.com/Iamkhushbuhameed"
                aria-label="GitHub"
                className="flex h-10 w-20 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-gray-400 transition hover:border-purple-500/30 hover:bg-purple-500/10 hover:text-purple-400"
              >
                GitHub
              </a>

            </div>

          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Company
            </h3>

            <div className="mt-5 space-y-3">

              <a
                href="#about-vps"
                className="block text-sm text-gray-500 transition hover:text-purple-400"
              >
                About VPS
              </a>

              <a
                href="#services"
                className="block text-sm text-gray-500 transition hover:text-purple-400"
              >
                Services
              </a>

              <a
                href="#projects"
                className="block text-sm text-gray-500 transition hover:text-purple-400"
              >
                Projects
              </a>

              <a
                href="#process"
                className="block text-sm text-gray-500 transition hover:text-purple-400"
              >
                Our Process
              </a>

            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Services
            </h3>

            <div className="mt-5 space-y-3">

              <a
                href="#services"
                className="block text-sm text-gray-500 transition hover:text-purple-400"
              >
                Web Development
              </a>

              <a
                href="#services"
                className="block text-sm text-gray-500 transition hover:text-purple-400"
              >
                Custom Software
              </a>

              <a
                href="#services"
                className="block text-sm text-gray-500 transition hover:text-purple-400"
              >
                Business Applications
              </a>

              <a
                href="#services"
                className="block text-sm text-gray-500 transition hover:text-purple-400"
              >
                E-Commerce
              </a>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Let's Connect
            </h3>

            <p className="mt-5 text-sm leading-6 text-gray-500">
              Have a project or business idea? Let's discuss how VPS can help.
            </p>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition hover:-translate-y-1 hover:shadow-purple-600/40"
            >
              Start a Project →
            </a>
          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-center text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between sm:text-left">

          <p>
            © {year} Vertex Product & Services. All rights reserved.
          </p>

          <div className="flex justify-center gap-5 sm:justify-end">

            <a
              href="#"
              className="transition hover:text-gray-400"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="transition hover:text-gray-400"
            >
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer
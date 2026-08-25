import { useState } from "react"

function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isPagesOpen, setIsPagesOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#080b1a]/90 backdrop-blur-xl">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

                {/* Logo */}
                <a href="#" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-purple-500/20">
                        V
                    </div>

                    <div>
                        <h1 className="text-xl font-bold tracking-wide text-white">
                            VPS
                        </h1>
                        <p className="text-[10px] tracking-widest text-gray-400">
                            VERTEX PRODUCT & SERVICES
                        </p>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    <a
                        href="#home"
                        className="text-sm font-medium text-gray-300 transition hover:text-purple-400"
                    >
                        Home
                    </a>

                    <a
                        href="#services"
                        className="text-sm font-medium text-gray-300 transition hover:text-purple-400"
                    >
                        Services
                    </a>

                    <a
                        href="#solutions"
                        className="text-sm font-medium text-gray-300 transition hover:text-purple-400"
                    >
                        Solutions
                    </a>

                    <a
                        href="#projects"
                        className="text-sm font-medium text-gray-300 transition hover:text-purple-400"
                    >
                        Projects
                    </a>

                    <a
                        href="#about"
                        className="text-sm font-medium text-gray-300 transition hover:text-purple-400"
                    >
                        About
                    </a>

                    <a
                        href="#contact"
                        className="text-sm font-medium text-gray-300 transition hover:text-purple-400"
                    >
                        Contact
                    </a>

                    <div className="relative group">
                        <button
                            type="button"
                            className="flex items-center gap-1 text-sm font-medium text-gray-300 transition hover:text-purple-400"
                        >
                            Pages

                            <svg
                                className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>

                        {/* Dropdown */}
                        <div className="invisible absolute right-0 top-full z-50 mt-3 w-56 translate-y-2 rounded-xl border border-white/10 bg-[#111827] p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

                            <a
                                href="#process"
                                className="block rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
                            >
                                Project Process
                            </a>

                            <a
                                href="#services"
                                className="block rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
                            >
                                Services
                            </a>

                            <a
                                href="#solutions"
                                className="block rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
                            >
                                Solutions
                            </a>

                            <a
                                href="#technologies"
                                className="block rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
                            >
                                Technology
                            </a>

                            <a
                                href="#testimonials"
                                className="block rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
                            >
                                Testimonials
                            </a>

                            <a
                                href="#WhyChooseUs"
                                className="block rounded-lg px-4 py-3 text-sm text-gray-300 transition hover:bg-purple-500/10 hover:text-purple-400"
                            >
                                Why Choose Us
                            </a>

                        </div>
                    </div>

                </div>

                {/* CTA */}
                <a
                    href="#contact"
                    className="hidden rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition hover:-translate-y-0.5 hover:shadow-purple-600/40 md:block"
                >
                    Get Started
                </a>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="rounded-lg border border-white/10 p-2 text-gray-200 transition hover:bg-white/10 md:hidden"
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                            className="h-6 w-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                            className="h-6 w-6"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    )}
                </button>
                {/* mobile menu  */}
                {isMenuOpen && (
                    <div className="absolute left-4 right-4 top-[76px] rounded-2xl border border-white/10 bg-[#0b1020]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden">
                        <div className="flex flex-col gap-1">

                            <a
                                href="#home"
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-xl px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-purple-400"
                            >
                                Home
                            </a>

                            <a
                                href="#services"
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-xl px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-purple-400"
                            >
                                Services
                            </a>

                            <a
                                href="#solutions"
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-xl px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-purple-400"
                            >
                                Solutions
                            </a>

                            <a
                                href="#projects"
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-xl px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-purple-400"
                            >
                                Projects
                            </a>

                            <a
                                href="#about"
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-xl px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-purple-400"
                            >
                                About
                            </a>

                            <a
                                href="#contact"
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-xl px-3 py-2 text-sm text-gray-300 transition hover:bg-white/5 hover:text-purple-400"
                            >
                                Contact
                            </a>

                            {/* Mobile Pages Dropdown */}

                            <div className="border-t border-white/10 pt-2">

                                <button
                                    type="button"
                                    onClick={() => setIsPagesOpen(!isPagesOpen)}
                                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-gray-200 transition hover:bg-white/5 hover:text-purple-400"
                                >
                                    <span>Pages</span>

                                    <svg
                                        className={`h-4 w-4 transition-transform duration-200 ${isPagesOpen ? "rotate-180" : ""
                                            }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </button>

                                {/* Dropdown Options */}
                                {isPagesOpen && (
                                    <div className="mt-1 max-h-28 overflow-y-auto flex flex-col gap-1 pl-3 pr-1 scrollbar-thin scrollbar-thumb-purple-500/40 scrollbar-track-transparent">

                                        <a
                                            href="/project-process"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="rounded-xl px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-purple-400"
                                        >
                                            Project Process
                                        </a>

                                        <a
                                            href="/service-working"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="rounded-xl px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-purple-400"
                                        >
                                            Service Working
                                        </a>

                                        <a
                                            href="/solutions-working"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="rounded-xl px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-purple-400"
                                        >
                                            Solutions Working
                                        </a>

                                        <a
                                            href="/technologies"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="rounded-xl px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-purple-400"
                                        >
                                            Technologies
                                        </a>

                                        <a
                                            href="/testimonials"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="rounded-xl px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-purple-400"
                                        >
                                            Testimonials
                                        </a>

                                        <a
                                            href="/why-choose-us#why-choose-us"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="rounded-xl px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-purple-400"
                                        >
                                            Why Choose Us
                                        </a>

                                    </div>
                                )}

                            </div>


                            <a
                                href="#contact"
                                onClick={() => setIsMenuOpen(false)}
                                className="mt-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 text-center text-sm font-semibold text-white"
                            >
                                Get Started
                            </a>



                        </div>
                    </div>
                )}

            </div>
        </nav>
    )
}

export default Navbar
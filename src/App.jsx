import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Solutions from "./components/Solution"
import Projects from "./components/Projects"
import WhyChooseUs from "./components/WhyChooseUs"
import Process from "./components/Process"
import Technologies from "./components/Technologies"
import About from "./components/About"
import Testimonials from "./components/Testimonials"
import FAQ from "./components/FAQ"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-[#080b1a] website-enter">
      <Navbar />
      <Hero />
      <Services />
      <Solutions />
      <Projects />
      <WhyChooseUs />
      <Process />
      <Technologies />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
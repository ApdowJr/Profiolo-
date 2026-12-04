import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Tools from './components/Tools';
import Services from './components/Services';
import Work from './components/Work';
import Process from './components/Process';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Engagements from './components/Engagements';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-brand-700 px-5 py-3 text-sm font-bold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Tools />
        <Services />
        <Work />
        <Process />
        <About />
        <Testimonials />
        <Engagements />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

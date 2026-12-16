import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Services from './components/Services';
import About from './components/About';
import Marquee from './components/Marquee';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * Page composition only — all content lives in src/data/site.js and each
 * section owns its markup in src/components/.
 *
 * Structure: nav → hero → selected works → services → about → capabilities
 * marquee → contact → dark footer.
 */
export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <About />
        <Marquee />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

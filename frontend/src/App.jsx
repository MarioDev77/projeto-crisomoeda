import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Benefits from './components/Benefits.jsx';
import AppSection from './components/AppSection.jsx';
import AiSection from './components/AiSection.jsx';
import Impact from './components/Impact.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CookieBanner from './components/CookieBanner.jsx';

import useSpotlight from './hooks/useSpotlight.js';

export default function App() {
  useSpotlight();
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Navbar />
      <main id="conteudo">
        <Hero /><About /><HowItWorks /><Benefits /><AppSection /><AiSection /><Impact /><Contact />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}

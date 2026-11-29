import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SocialDock from "./components/SocialDock";
import { company } from "./data";

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
      <SocialDock />
      <div className="callbar">
        <a href={`tel:${company.phoneTel}`}>Call</a>
        <a className="gold" href="#contact">
          Enquire
        </a>
      </div>
    </>
  );
}

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import { About, Education, Achievements } from "./components/Sections.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Achievements />
        <Education />
        <Contact />
      </main>
    </>
  );
}

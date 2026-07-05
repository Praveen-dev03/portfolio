import { useState } from "react";
import BootLoader from "./components/BootLoader.jsx";
import Starfield from "./components/Starfield.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import { useTheme } from "./hooks/useTheme.js";
import { useScrollSpy } from "./hooks/useScrollSpy.js";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [booted, setBooted] = useState(false);
  const { pastHero } = useScrollSpy(["home", "experience", "projects", "skills", "education"]);

  return (
    <>
      <BootLoader onDone={() => setBooted(true)} />
      <Starfield />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop visible={pastHero && booted} />
    </>
  );
}

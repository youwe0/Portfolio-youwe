import { useEffect } from "react";
import About from "./components/Portfolios_sections/About";
import Contact from "./components/Portfolios_sections/Contact";
import Education from "./components/Portfolios_sections/Education";
import Experience from "./components/Portfolios_sections/Experience";
import GradualBlur from "./components/UI_components/GradualBlur";
import Projects from "./components/Portfolios_sections/Projects";
import Skills from "./components/Portfolios_sections/Skills";

function App() {
  // Backup: guarantee we land at the hero after the first render.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <main id="top" className="bg-zinc-950 font-sans text-white antialiased">
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>

      <GradualBlur
        target="page"
        position="bottom"
        height="5rem"
        strength={1.5}
        divCount={6}
        curve="bezier"
      />
    </>
  );
}

export default App;

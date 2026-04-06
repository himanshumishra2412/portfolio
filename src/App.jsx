import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import About from "./components/about";
import Skills from "./components/Skills";
import Projects from "./components/projects";
import Contact from "./components/Contact";
import "./style.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}

export default App;



import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="bg-bg text-text font-sans min-h-screen selection:bg-accent selection:text-white">
      <Navbar />
      <main className="relative z-10 w-full flex flex-col pt-24">
        <Hero />
        <Services />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

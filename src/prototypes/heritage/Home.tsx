import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import ClosingSections from "./components/ClosingSections";

import "./theme.css";
import "./sections.css";

export default function HeritageHome() {
  return (
    <div className="heritage-page">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
      </main>

      <ClosingSections />
    </div>
  );
}
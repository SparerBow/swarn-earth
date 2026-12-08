import CoverNavbar from "./components/CoverNavbar";
import CoverHero from "./components/CoverHero";
import PrototypeGrid from "./components/PrototypeGrid";
import CoverFooter from "./components/CoverFooter";

import "./cover.css";

export default function CoverPage() {
  return (
    <div className="cover-page">

      <CoverNavbar />

      <main>
        <CoverHero />
        <PrototypeGrid />
      </main>

      <CoverFooter />

    </div>
  );
}
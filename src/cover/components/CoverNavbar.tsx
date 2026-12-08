import { ArrowUpRight } from "lucide-react";
import { company } from "../../data/company";

export default function CoverNavbar() {
  return (
    <header className="cover-navbar">

      <a href="/" className="cover-brand">

        <div className="brand-emblem">
          SE
        </div>

        <div className="brand-text">
          <span className="brand-name">
            {company.name}
          </span>

          <span className="brand-tagline">
            {company.tagline}
          </span>
        </div>

      </a>

      <nav className="cover-nav-links">
        <a href="#home">Home</a>
       <a href="#concepts" style={{ wordSpacing: "2px" }}>
          Design Concepts
       </a>
      </nav>

      <a href="#concepts" className="cover-nav-button">
        Explore Concepts
        <ArrowUpRight size={17} />
      </a>

    </header>
  );
}
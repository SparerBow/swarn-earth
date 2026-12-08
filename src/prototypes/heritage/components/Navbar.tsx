import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Menu, X } from "lucide-react";
import { company } from "../../../data/company";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="heritage-header">

      <div className="heritage-topbar">
        <Link to="/">
          <ArrowLeft size={14} />
          Back to Design Collection
        </Link>

        <span>ESTABLISHED IN 2006 · KOLKATA, INDIA</span>
      </div>

      <div className="heritage-navbar">

        <nav className="heritage-nav-left">
          <a href="#heritage-home">Home</a>
          <a href="#heritage-about">About Us</a>
          <a href="#heritage-services">Our Expertise</a>
        </nav>

        <a href="#heritage-home" className="heritage-brand">
          <div className="heritage-emblem">SE</div>

          <h2>{company.name}</h2>

          <span>{company.tagline}</span>
        </a>

        <nav className="heritage-nav-right">
          <a href="#heritage-projects">Projects</a>
          <a href="#heritage-contact">Contact</a>

          <a
            href="#heritage-contact"
            className="heritage-enquiry"
          >
            Enquire
            <ArrowUpRight size={16} />
          </a>
        </nav>

        <button
          className="heritage-menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>

      {menuOpen && (
        <nav className="heritage-mobile-menu">
          {[
            ["Home", "#heritage-home"],
            ["About Us", "#heritage-about"],
            ["Our Expertise", "#heritage-services"],
            ["Projects", "#heritage-projects"],
            ["Contact", "#heritage-contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      )}

    </header>
  );
}
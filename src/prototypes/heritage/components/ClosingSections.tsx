import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Mail,
  Building2,
} from "lucide-react";

import { Link } from "react-router-dom";
import { company } from "../../../data/company";

const capabilities = [
  {
    number: "01",
    title: "Spaces & Interiors",
    description:
      "Interior design, architectural finishes and custom furnishings.",
  },
  {
    number: "02",
    title: "Construction & Infrastructure",
    description:
      "Residential, institutional and civil construction solutions.",
  },
  {
    number: "03",
    title: "Brands & Experiences",
    description:
      "Outdoor advertising, promotional campaigns and event solutions.",
  },
];

export default function ClosingSections() {
  return (
    <>
      {/* PROJECT SHOWCASE */}

      <section
        className="heritage-projects"
        id="heritage-projects"
      >
        <div className="heritage-section-label">
          <span />
          OUR CAPABILITIES
          <span />
        </div>

        <h2>
          Ideas. Craftsmanship. <em>Execution.</em>
        </h2>

        <p className="heritage-project-intro">
          Discover the diverse capabilities that shape
          our approach to integrated business solutions.
        </p>

        <div className="heritage-project-grid">
          {capabilities.map((item) => (
            <article
              className="heritage-project-card"
              key={item.number}
            >
              <span className="heritage-project-number">
                {item.number}
              </span>

              <Building2 size={42} strokeWidth={1} />

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <a href="#heritage-contact">
                Discuss Your Requirements
                <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}

      <section
        className="heritage-contact"
        id="heritage-contact"
      >
        <div className="heritage-contact-copy">
          <div className="heritage-section-label">
            <span />
            LET'S WORK TOGETHER
            <span />
          </div>

          <h2>
            Every great vision begins
            with <em>a little step.</em>
          </h2>

          <p>
            Connect with Swarn Earth to discuss
            your next business requirement.
          </p>

          <a
            href="mailto:swarnearth@gmail.com"
            className="heritage-contact-button"
          >
            Start a Conversation
            <ArrowUpRight size={19} />
          </a>
        </div>

        <div className="heritage-contact-details">
          <div>
            <MapPin size={25} strokeWidth={1.5} />
            <h3>Our Location</h3>
            <p>Kolkata, West Bengal, India</p>
          </div>

          <div>
            <Mail size={25} strokeWidth={1.5} />
            <h3>Email Us</h3>

            <a href="mailto:swarnearth@gmail.com">
              swarnearth@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="heritage-footer">
        <div className="heritage-footer-main">
          <div>
            <div className="heritage-emblem">SE</div>
            <h2>{company.name}</h2>
            <p>{company.tagline}</p>
          </div>

          <div className="heritage-footer-links">
            <h3>Explore</h3>
            <a href="#heritage-home">Home</a>
            <a href="#heritage-about">About Us</a>
            <a href="#heritage-services">Our Expertise</a>
            <a href="#heritage-projects">Capabilities</a>
            <a href="#heritage-contact">Contact</a>
          </div>

          <div className="heritage-footer-links">
            <h3>Design Collection</h3>
            <Link to="/">All Experiences</Link>
            <Link to="/bharat">Swarn Bharat</Link>
            <Link to="/bengal">Swarn Bengal</Link>
            <Link to="/signature">Swarn Signature</Link>
          </div>

          <a
            href="#heritage-home"
            className="heritage-back-top"
            aria-label="Back to home section"
          >
            <ArrowUp size={22} />
          </a>
        </div>

        <div className="heritage-footer-bottom">
          <span>
            © {new Date().getFullYear()} Swarn Earth.
            All rights reserved.
          </span>

          <span>Swarn Heritage · Design Concept</span>
        </div>
      </footer>
    </>
  );
}
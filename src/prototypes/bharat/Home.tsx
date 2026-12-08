import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowLeft,
  Megaphone,
  Package,
  Armchair,
  Zap,
  Building2,
  Mail,
  MapPin,
} from "lucide-react";

import { company } from "../../data/company";
import "./theme.css";

const services = [
  {
    title: "Advertising & Events",
    description:
      "Brand communication, outdoor advertising and event solutions.",
    icon: Megaphone,
  },
  {
    title: "Stationery & Housekeeping",
    description:
      "Reliable corporate supplies and office essentials.",
    icon: Package,
  },
  {
    title: "Interior & Exterior",
    description:
      "Functional spaces, architectural finishes and custom furnishings.",
    icon: Armchair,
  },
  {
    title: "Electrical Services",
    description:
      "Electrical installations and commercial lighting solutions.",
    icon: Zap,
  },
  {
    title: "Construction",
    description:
      "Residential, institutional and civil construction solutions.",
    icon: Building2,
  },
];

export default function BharatHome() {
  return (
    <div className="bharat-page">

      {/* TOP BAR */}

      <div className="bharat-topbar">
        <Link to="/">
          <ArrowLeft size={15} />
          Design Collection
        </Link>

        <span>INDIAN ENTERPRISE · EST. 2006</span>
      </div>

      {/* NAVIGATION */}

      <header className="bharat-navbar">
        <a href="#bharat-home" className="bharat-brand">
          <div className="bharat-logo">SE</div>

          <div>
            <h2>SWARN EARTH</h2>
            <span>{company.tagline}</span>
          </div>
        </a>

        <nav>
          <a href="#bharat-home">Home</a>
          <a href="#bharat-about">About</a>
          <a href="#bharat-services">Expertise</a>
          <a href="#bharat-projects">Capabilities</a>
        </nav>

        <a
          href="#bharat-contact"
          className="bharat-nav-button"
        >
          Get in Touch
          <ArrowUpRight size={17} />
        </a>
      </header>

      <main>

        {/* HERO */}

        <section
          className="bharat-hero"
          id="bharat-home"
        >
          <div className="bharat-hero-image" />

          <div className="bharat-hero-overlay" />

          <div className="bharat-hero-content">
            <div className="bharat-label">
              <span />
              ENGINEERED FOR PROGRESS
            </div>

            <h1>
              BUILDING
              <br />
              BEYOND
              <br />
              <em>BOUNDARIES.</em>
            </h1>

            <p>
              Integrated business solutions built on
              Indian enterprise, technical expertise
              and a vision for tomorrow.
            </p>

            <a
              href="#bharat-services"
              className="bharat-primary-button"
            >
              Explore Our Expertise
              <ArrowUpRight size={20} />
            </a>
          </div>

          <div className="bharat-hero-index">
            01 / THE BHARAT EXPERIENCE
          </div>
        </section>

        {/* CORPORATE HIGHLIGHTS */}

        <section className="bharat-stats">
          <div>
            <strong>2006</strong>
            <span>YEAR ESTABLISHED</span>
          </div>

          <div>
            <strong>05</strong>
            <span>BUSINESS DIVISIONS</span>
          </div>

          <div>
            <strong>360°</strong>
            <span>INTEGRATED SOLUTIONS</span>
          </div>

          <div>
            <strong>01</strong>
            <span>SHARED VISION</span>
          </div>
        </section>

        {/* ABOUT */}

        <section
          className="bharat-about"
          id="bharat-about"
        >
          <div>
            <div className="bharat-label">
              <span />
              WHO WE ARE
            </div>

            <h2>
              Indian Roots.
              <br />
              <em>Modern Ambitions.</em>
            </h2>
          </div>

          <div className="bharat-about-copy">
            <p>
              Established in 2006, Swarn Earth brings
              together creativity, craftsmanship and
              technical expertise across five
              complementary business divisions.
            </p>

            <p>
              Based in Kolkata, our approach combines
              practical business solutions with a
              commitment to innovation and progress.
            </p>

            <a href="#bharat-services">
              Discover Our Capabilities
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        {/* SERVICES */}

        <section
          className="bharat-services"
          id="bharat-services"
        >
          <div className="bharat-label">
            <span />
            OUR EXPERTISE
          </div>

          <h2>
            Five Divisions.
            <br />
            <em>Unlimited Possibilities.</em>
          </h2>

          <div className="bharat-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="bharat-service-card"
                  key={service.title}
                >
                  <div className="bharat-card-top">
                    <Icon size={36} strokeWidth={1.5} />
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a
                    href="#bharat-contact"
                    aria-label={`Enquire about ${service.title}`}
                  >
                    <ArrowUpRight size={23} />
                  </a>
                </article>
              );
            })}

            <article className="bharat-service-cta">
              <h3>One Partner. Multiple Solutions.</h3>

              <a href="#bharat-contact">
                Let's Connect
                <ArrowUpRight size={20} />
              </a>
            </article>
          </div>
        </section>

        {/* CAPABILITIES */}

        <section
          className="bharat-projects"
          id="bharat-projects"
        >
          <div className="bharat-project-image">
            <img
              src="/images/cover/bharat.webp"
              alt="Illustrative modern industrial architecture"
              loading="lazy"
            />
          </div>

          <div className="bharat-project-copy">
            <div className="bharat-label">
              <span />
              BUILT FOR BUSINESS
            </div>

            <h2>
              From Vision
              <br />
              to Execution.
            </h2>

            <p>
              Bringing together infrastructure,
              creative communication, functional
              spaces and essential business services.
            </p>

            <a
              href="#bharat-contact"
              className="bharat-primary-button"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        {/* CONTACT */}

        <section
          className="bharat-contact"
          id="bharat-contact"
        >
          <div>
            <div className="bharat-label">
              <span />
              YOUR NEXT STEP
            </div>

            <h2>
              Let's Build
              <br />
              Something Together.
            </h2>
          </div>

          <div className="bharat-contact-info">
            <p>
              <MapPin size={20} />
              Kolkata, West Bengal, India
            </p>

            <a href="mailto:swarnearth@gmail.com">
              <Mail size={20} />
              swarnearth@gmail.com
            </a>

            <a
              className="bharat-contact-button"
              href="mailto:swarnearth@gmail.com"
            >
              Start a Conversation
              <ArrowUpRight size={20} />
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="bharat-footer">
        <div>
          <h2>SWARN EARTH</h2>
          <p>{company.tagline}</p>
        </div>

        <div className="bharat-footer-links">
          <Link to="/">Design Collection</Link>
          <Link to="/heritage">Heritage</Link>
          <Link to="/bengal">Bengal</Link>
          <Link to="/signature">Signature</Link>
        </div>

        <p>
          © {new Date().getFullYear()} Swarn Earth
        </p>
      </footer>

    </div>
  );
}
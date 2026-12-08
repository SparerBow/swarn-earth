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
      "Creative communication, outdoor advertising and memorable brand experiences.",
    icon: Megaphone,
  },
  {
    title: "Stationery & Housekeeping",
    description:
      "Essential supplies for productive and organised workplaces.",
    icon: Package,
  },
  {
    title: "Interior & Exterior",
    description:
      "Thoughtfully crafted spaces, furnishings and architectural finishes.",
    icon: Armchair,
  },
  {
    title: "Electrical Services",
    description:
      "Practical electrical installations and commercial lighting solutions.",
    icon: Zap,
  },
  {
    title: "Construction",
    description:
      "Building residential, institutional and civil infrastructure.",
    icon: Building2,
  },
];

export default function BengalHome() {
  return (
    <div className="bengal-page">

      <div className="bengal-topbar">
        <Link to="/">
          <ArrowLeft size={14} />
          Design Collection
        </Link>
        <span>ROOTED IN BENGAL · EST. 2006</span>
      </div>

      <header className="bengal-navbar">
        <a href="#bengal-home" className="bengal-brand">
          <div className="bengal-logo">SE</div>
          <div>
            <h2>Swarn Earth</h2>
            <p>{company.tagline}</p>
          </div>
        </a>

        <nav>
          <a href="#bengal-home">Home</a>
          <a href="#bengal-about">Our Story</a>
          <a href="#bengal-services">Expertise</a>
          <a href="#bengal-projects">Capabilities</a>
        </nav>

        <a
          className="bengal-nav-button"
          href="#bengal-contact"
        >
          Contact Us <ArrowUpRight size={17} />
        </a>
      </header>

      <main>

        {/* HERO */}

        <section
          className="bengal-hero"
          id="bengal-home"
        >
          <div className="bengal-hero-copy">

            <div className="bengal-label">
              THE SPIRIT OF BENGAL
            </div>

            <span className="bengal-bangla" lang="bn">
              বাংলার মাটি, আগামীর স্বপ্ন
            </span>

            <h1>
              From Bengal.
              <br />
              <em>For a Better Tomorrow.</em>
            </h1>

            <p>
              Inspired by our roots, driven by creativity
              and committed to delivering integrated
              business solutions.
            </p>

            <a
              href="#bengal-services"
              className="bengal-button"
            >
              Discover Our Expertise
              <ArrowUpRight size={19} />
            </a>

            <div className="bengal-hero-note">
              KOLKATA · WEST BENGAL · INDIA
            </div>

          </div>

          <div className="bengal-hero-visual">
            <img
              src="/images/cover/bengal.webp"
              alt="Illustration inspired by Bengal's architectural heritage"
            />
            <div className="bengal-image-caption">
              Culture. Craftsmanship. Enterprise.
            </div>
          </div>
        </section>

        <div className="bengal-divider" />

        {/* ABOUT */}

        <section
          className="bengal-about"
          id="bengal-about"
        >
          <div className="bengal-label">
            OUR JOURNEY
          </div>

          <h2>
            Rooted in Culture.
            <br />
            <em>Growing with Purpose.</em>
          </h2>

          <div className="bengal-about-grid">
            <div className="bengal-year">
              <strong>2006</strong>
              <span>THE BEGINNING OF OUR JOURNEY</span>
            </div>

            <div className="bengal-about-copy">
              <p>
                Established in 2006, Swarn Earth is a
                Kolkata-based enterprise combining
                creativity, craftsmanship and technical
                expertise.
              </p>

              <p>
                Our five business divisions bring
                together complementary services to
                support diverse business requirements.
              </p>

              <blockquote>
                “{company.tagline}”
              </blockquote>
            </div>
          </div>
        </section>

        {/* SERVICES */}

        <section
          className="bengal-services"
          id="bengal-services"
        >
          <div className="bengal-label">
            WHAT WE DO
          </div>

          <h2>
            Many Crafts.
            <em> One Commitment.</em>
          </h2>

          <div className="bengal-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="bengal-service-card"
                  key={service.title}
                >
                  <div className="bengal-service-top">
                    <span>0{index + 1}</span>
                    <Icon size={36} strokeWidth={1.3} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a href="#bengal-contact">
                    Explore Solutions
                    <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}

            <article className="bengal-service-feature">
              <span>05 DIVISIONS</span>
              <h3>One Shared Vision.</h3>
              <a href="#bengal-contact">
                Work With Us <ArrowUpRight size={18} />
              </a>
            </article>
          </div>
        </section>

        {/* CAPABILITIES */}

        <section
          className="bengal-projects"
          id="bengal-projects"
        >
          <div className="bengal-label">
            OUR CAPABILITIES
          </div>

          <h2>Crafted with Purpose.</h2>

          <div className="bengal-project-grid">
            {[
              {
                number: "01",
                title: "Creative Experiences",
                text: "Advertising, communication and brand activation.",
              },
              {
                number: "02",
                title: "Thoughtful Spaces",
                text: "Interiors, architectural finishes and furnishings.",
              },
              {
                number: "03",
                title: "Building Foundations",
                text: "Construction and electrical infrastructure.",
              },
            ].map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a
                  href="#bengal-contact"
                  aria-label={`Enquire about ${item.title}`}
                >
                  <ArrowUpRight size={23} />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section
          className="bengal-contact"
          id="bengal-contact"
        >
          <div>
            <div className="bengal-label">
              LET'S BEGIN
            </div>

            <h2>
              Together, let's create
              <br />
              <em>something meaningful.</em>
            </h2>
          </div>

          <div className="bengal-contact-info">
            <p>
              <MapPin size={20} />
              Kolkata, West Bengal, India
            </p>

            <a href="mailto:swarnearth@gmail.com">
              <Mail size={20} />
              swarnearth@gmail.com
            </a>

            <a
              href="mailto:swarnearth@gmail.com"
              className="bengal-button"
            >
              Start a Conversation
              <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

      </main>

      <footer className="bengal-footer">
        <div>
          <h2>Swarn Earth</h2>
          <p>{company.tagline}</p>
        </div>

        <div className="bengal-footer-links">
          <Link to="/">Design Collection</Link>
          <Link to="/heritage">Heritage</Link>
          <Link to="/bharat">Bharat</Link>
          <Link to="/signature">Signature</Link>
        </div>

        <p>© {new Date().getFullYear()} Swarn Earth</p>
      </footer>

    </div>
  );
}
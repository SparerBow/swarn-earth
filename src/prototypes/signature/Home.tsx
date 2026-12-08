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
      "Creative campaigns, outdoor advertising and brand experiences.",
    icon: Megaphone,
  },
  {
    title: "Stationery & Housekeeping",
    description:
      "Essential corporate supplies for efficient workplaces.",
    icon: Package,
  },
  {
    title: "Interior & Exterior",
    description:
      "Thoughtful spaces, architectural finishes and custom furnishings.",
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
      "Residential, institutional and civil infrastructure solutions.",
    icon: Building2,
  },
];

export default function SignatureHome() {
  return (
    <div className="signature-page">

      {/* TOP BAR */}

      <div className="signature-topbar">
        <Link to="/">
          <ArrowLeft size={15} />
          Design Collection
        </Link>

        <span>INTEGRATED BUSINESS SOLUTIONS</span>
      </div>

      {/* NAVIGATION */}

      <header className="signature-navbar">

        <a
          href="#signature-home"
          className="signature-brand"
        >
          <div className="signature-logo">SE</div>

          <div>
            <h2>Swarn Earth</h2>
            <p>{company.tagline}</p>
          </div>
        </a>

        <nav>
          <a href="#signature-home">Home</a>
          <a href="#signature-about">About Us</a>
          <a href="#signature-services">Services</a>
          <a href="#signature-projects">Capabilities</a>
        </nav>

        <a
          href="#signature-contact"
          className="signature-button"
        >
          Contact Us
          <ArrowUpRight size={18} />
        </a>

      </header>

      <main>

        {/* HERO */}

        <section
          className="signature-hero"
          id="signature-home"
        >

          <div className="signature-hero-copy">

            <div className="signature-label">
              <span />
              ESTABLISHED IN 2006
            </div>

            <h1>
              One Vision.
              <br />
              <em>Infinite</em>
              <br />
              <em>Possibilities.</em>
            </h1>

            <p>
              Connecting creativity, infrastructure
              and enterprise through integrated
              business solutions.
            </p>

            <div className="signature-hero-actions">

              <a
                href="#signature-services"
                className="signature-button"
              >
                Explore Our Services
                <ArrowUpRight size={20} />
              </a>

              <a
                href="#signature-about"
                className="signature-secondary-button"
              >
                About Us
              </a>

            </div>

          </div>

          <div className="signature-hero-visual">

            <img
              src="/images/cover/signature.webp"
              alt="Contemporary corporate architecture illustration"
            />

            <div className="signature-visual-badge">
              <strong>360°</strong>
              <span>BUSINESS SOLUTIONS</span>
            </div>

            <div className="signature-yellow-block" />

          </div>

        </section>

        {/* STATISTICS */}

        <section className="signature-stats">

          <div>
            <strong>2006</strong>
            <span>ESTABLISHED</span>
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
          className="signature-about"
          id="signature-about"
        >

          <div className="signature-about-heading">

            <div className="signature-label">
              <span />
              WHO WE ARE
            </div>

            <h2>
              Different Expertise.
              <br />
              <em>One Identity.</em>
            </h2>

          </div>

          <div className="signature-about-copy">

            <p>
              Established in 2006, Swarn Earth
              is a Kolkata-based enterprise
              combining creativity, craftsmanship
              and technical expertise.
            </p>

            <p>
              Our five business divisions deliver
              complementary solutions across
              advertising, corporate supplies,
              interiors, electrical services
              and construction.
            </p>

            <blockquote>
              {company.tagline}
            </blockquote>

          </div>

        </section>

        {/* SERVICES */}

        <section
          className="signature-services"
          id="signature-services"
        >

          <div className="signature-label">
            <span />
            OUR BUSINESS DIVISIONS
          </div>

          <h2>
            Everything You Need.
            <br />
            <em>Under One Identity.</em>
          </h2>

          <div className="signature-bento">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className={`signature-service-card signature-card-${index + 1}`}
                  key={service.title}
                >

                  <div className="signature-card-top">
                    <Icon size={40} strokeWidth={1.5} />
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a
                    href="#signature-contact"
                    aria-label={`Enquire about ${service.title}`}
                  >
                    Explore Solutions
                    <ArrowUpRight size={19} />
                  </a>

                </article>
              );
            })}

            <article className="signature-service-cta">

              <span>YOUR NEXT STEP</span>

              <h3>
                Let's Create
                Something Great.
              </h3>

              <a href="#signature-contact">
                Work With Us
                <ArrowUpRight size={20} />
              </a>

            </article>

          </div>

        </section>

        {/* CAPABILITIES */}

        <section
          className="signature-projects"
          id="signature-projects"
        >

          <div className="signature-label">
            <span />
            OUR CAPABILITIES
          </div>

          <h2>
            Ideas Into <em>Impact.</em>
          </h2>

          <div className="signature-project-grid">

            {[
              {
                number: "01",
                title: "Creative Solutions",
                description:
                  "Advertising, events and brand communication.",
              },
              {
                number: "02",
                title: "Functional Spaces",
                description:
                  "Interiors, furnishings and architectural finishes.",
              },
              {
                number: "03",
                title: "Infrastructure",
                description:
                  "Construction and electrical services.",
              },
            ].map((item) => (
              <article key={item.number}>

                <span>{item.number}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <a
                  href="#signature-contact"
                  aria-label={`Enquire about ${item.title}`}
                >
                  <ArrowUpRight size={25} />
                </a>

              </article>
            ))}

          </div>

        </section>

        {/* CONTACT */}

        <section
          className="signature-contact"
          id="signature-contact"
        >

          <div>

            <div className="signature-label">
              <span />
              LET'S CONNECT
            </div>

            <h2>
              Your Vision.
              <br />
              Our Expertise.
            </h2>

            <p>
              Every great achievement begins
              with a little step.
            </p>

          </div>

          <div className="signature-contact-info">

            <p>
              <MapPin size={21} />
              Kolkata, West Bengal, India
            </p>

            <a href="mailto:swarnearth@gmail.com">
              <Mail size={21} />
              swarnearth@gmail.com
            </a>

            <a
              href="mailto:swarnearth@gmail.com"
              className="signature-button"
            >
              Start a Conversation
              <ArrowUpRight size={20} />
            </a>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="signature-footer">

        <div>
          <h2>Swarn Earth</h2>
          <p>{company.tagline}</p>
        </div>

        <div className="signature-footer-links">

          <Link to="/">Design Collection</Link>
          <Link to="/heritage">Heritage</Link>
          <Link to="/bharat">Bharat</Link>
          <Link to="/bengal">Bengal</Link>

        </div>

        <p>
          © {new Date().getFullYear()} Swarn Earth
        </p>

      </footer>

      <div className="signature-footer-stripe">
        <span />
        <span />
        <span />
      </div>

    </div>
  );
}
import { company } from "../../../data/company";

export default function About() {
  return (
    <section
      className="heritage-about"
      id="heritage-about"
    >
      <div className="heritage-about-inner">

        <div className="heritage-section-label">
          <span />
          OUR LEGACY
          <span />
        </div>

        <h2>
          A Legacy of <em>Excellence.</em>
        </h2>

        <div className="heritage-about-description">
          <p>
            Established in 2006, Swarn Earth is a
            Kolkata-based enterprise bringing together
            creativity, craftsmanship and technical expertise.
          </p>

          <p>
            We deliver integrated business solutions across
            advertising, interiors, construction, electrical
            services and corporate supplies.
          </p>
        </div>

        <div className="heritage-highlights">

          <div className="heritage-highlight">
            <strong>2006</strong>
            <span>Established</span>
          </div>

          <div className="heritage-highlight">
            <strong>05</strong>
            <span>Business Divisions</span>
          </div>

          <div className="heritage-highlight">
            <strong>360°</strong>
            <span>Business Solutions</span>
          </div>

        </div>

        <div className="heritage-about-motto">
          “{company.tagline}”
        </div>

      </div>
    </section>
  );
}
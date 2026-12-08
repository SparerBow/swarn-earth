import {
  Megaphone,
  Package,
  Armchair,
  Zap,
  Building2,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Advertising & Events",
    description:
      "Outdoor advertising, brand communication, promotional campaigns and event solutions.",
    icon: Megaphone,
  },
  {
    number: "02",
    title: "Stationery & Housekeeping",
    description:
      "Office materials, stationery and housekeeping supplies.",
    icon: Package,
  },
  {
    number: "03",
    title: "Interior & Exterior",
    description:
      "Interior design, exterior finishes, custom furniture and architectural decoration.",
    icon: Armchair,
  },
  {
    number: "04",
    title: "Electrical Services",
    description:
      "Electrical installations, commercial lighting and integrated electrical solutions.",
    icon: Zap,
  },
  {
    number: "05",
    title: "Construction",
    description:
      "Residential, institutional and civil construction solutions.",
    icon: Building2,
  },
];

export default function Services() {
  return (
    <section
      className="heritage-services"
      id="heritage-services"
    >
      <div className="heritage-services-heading">

        <div className="heritage-section-label">
          <span />
          OUR EXPERTISE
          <span />
        </div>

        <h2>
          Five Divisions.
          <br />
          <em>One Vision.</em>
        </h2>

        <p>
          Diverse capabilities. Integrated solutions.
          A shared commitment to excellence.
        </p>

      </div>

      <div className="heritage-services-list">

        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              className="heritage-service-item"
              key={service.number}
            >
              <span className="heritage-service-number">
                {service.number}
              </span>

              <div className="heritage-service-icon">
                <Icon size={30} strokeWidth={1.3} />
              </div>

              <div className="heritage-service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <a
                className="heritage-service-arrow"
                href="#heritage-contact"
                aria-label={`Enquire about ${service.title}`}
              >
                <ArrowUpRight size={23} />
              </a>

            </article>
          );
        })}

      </div>
    </section>
  );
}
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { prototypes } from "../../data/prototypes";

type Prototype = (typeof prototypes)[number];

interface PrototypeCardProps {
  prototype: Prototype;
}

export default function PrototypeCard({
  prototype,
}: PrototypeCardProps) {
  return (
    <Link
      to={prototype.path}
      className={`prototype-card ${prototype.id}`}
      style={{
        borderColor: prototype.color,
      }}
    >

      <div
        className="prototype-image"
        style={{
          backgroundImage: `url("${prototype.image}")`,
        }}
      />

      <div className="prototype-overlay" />

      <div className="prototype-number">
        {prototype.number}
      </div>

      <div className="prototype-content">

        <span className="prototype-subtitle">
          {prototype.subtitle}
        </span>

        <h3>{prototype.name}</h3>

        <p>{prototype.description}</p>

        <div className="prototype-action">
          Explore Experience
          <ArrowUpRight size={18} />
        </div>

      </div>

    </Link>
  );
}
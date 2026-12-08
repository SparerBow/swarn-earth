import { prototypes } from "../../data/prototypes";
import PrototypeCard from "./PrototypeCard";

export default function PrototypeGrid() {
  return (
    <section
      className="prototype-section"
      id="concepts"
    >

      <div className="prototype-section-heading">

        <span className="section-eyebrow">
          THE DESIGN COLLECTION
        </span>

        <h2>Four Expressions of Elegance</h2>

        <p>
          Different perspectives. Distinct experiences.
          One Swarn Earth.
        </p>

      </div>

      <div className="prototype-grid">

        {prototypes.map((prototype) => (
          <PrototypeCard
            key={prototype.id}
            prototype={prototype}
          />
        ))}

      </div>

    </section>
  );
}
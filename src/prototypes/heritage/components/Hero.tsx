import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="heritage-hero"
      id="heritage-home"
    >

      <div className="heritage-hero-copy">

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >

          <div className="heritage-eyebrow">
            <span />
            THE ART OF EXCELLENCE
            <span />
          </div>

          <h1>
            Rooted in Heritage.
            <br />
            <em>Crafted for Tomorrow.</em>
          </h1>

          <p>
            Bringing together Indian craftsmanship,
            contemporary innovation and integrated
            business solutions since 2006.
          </p>

          <div className="heritage-hero-actions">

            <a
              href="#heritage-services"
              className="heritage-primary-button"
            >
              Discover Our Expertise
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#heritage-about"
              className="heritage-secondary-button"
            >
              Our Story
            </a>

          </div>

        </motion.div>

      </div>

      <div className="heritage-hero-visual">

        <div className="heritage-arch-frame">

          <img
            src="/images/cover/heritage.webp"
            alt="Indian heritage architecture"
            fetchPriority="high"
          />

        </div>

        <div className="heritage-image-caption">
          <span>01</span>
          <p>Inspired by India. Built for the future.</p>
        </div>

      </div>

    </section>
  );
}
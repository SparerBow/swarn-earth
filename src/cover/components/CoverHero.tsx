import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function CoverHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="cover-hero" id="home">

      <div className="cover-hero-overlay" />

      <div className="hero-pattern" />

      <div className="hero-ornament" />

      <motion.div
        className="cover-hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 1 }}
      >

        <div className="hero-eyebrow">
          <span />
          ROOTED IN INDIA &middot; EST. 2006
          <span />
        </div>

        <h1>
          One Identity.
          <br />
          <em>Four Expressions.</em>
        </h1>

        <p>
          Discover four distinctive interpretations
          of Indian elegance, innovation and enterprise.
        </p>

        <a
          href="#concepts"
          className="hero-primary-button"
        >
          Discover the Experiences
          <ArrowUpRight size={20} />
        </a>

      </motion.div>

      <a href="#concepts" className="hero-scroll">

        <motion.div
          animate={reduceMotion ? { y: 0 } : { y: [0, 7, 0] }}
          transition={{
            duration: 2,
            repeat: reduceMotion ? 0 : Infinity,
          }}
        >
          <ArrowDown size={20} />
        </motion.div>

        <span>SCROLL TO EXPLORE</span>

      </a>

    </section>
  );
}
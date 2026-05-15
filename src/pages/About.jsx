import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useOutletContext } from "react-router-dom";
import useSEO from "../hooks/useSEO";

const MINING_IMG =
  "https://media.base44.com/images/public/69f08dc4cd34f2419a186808/c27731cbf_generated_image.png";
const DUBAI_IMG =
  "https://media.base44.com/images/public/69f08dc4cd34f2419a186808/017e1a57b_generated_f7b24c7c.png";
const DIAMOND_IMG =
  "https://media.base44.com/images/public/69f08dc4cd34f2419a186808/91f47a35d_generated_image.png";

function AnimatedBlock({ children, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  useSEO({
    title: "About JK Jewellery — Our Story, Mining & Global Sourcing",
    description:
      "Learn about JK Jewellery's global heritage — direct mining partnerships across Africa, trading operations in Dubai's Business Bay, and a philosophy built on trust, provenance, and master craftsmanship.",
    path: "/about",
  });

  const { openAppointment } = useOutletContext();

  return (
    <div>
      {/* Header */}
      <section className="pt-32 pb-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-12 h-px bg-gold mb-8" />
            <p className="text-gold text-xs tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h1 className="font-heading text-5xl md:text-6xl font-light text-white">
              The Global Lineage
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Brand Statement */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <AnimatedBlock>
            <h2 className="font-heading text-3xl md:text-5xl font-light text-white leading-tight mb-8">
              {
                "From the depths of Africa's richest mines to the gleaming towers of Dubai — "
              }
              <span className="text-gold">we bridge worlds</span>
              {" through the universal language of precious materials."}
            </h2>
          </AnimatedBlock>
        </div>
      </section>

      {/* Story Grid */}
      <section className="py-24 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <AnimatedBlock>
              <div className="relative overflow-hidden border border-gold-muted">
                <img
                  src={MINING_IMG}
                  alt="Mining operations"
                  className="w-full aspect-video object-cover"
                />
              </div>
            </AnimatedBlock>
            <AnimatedBlock delay={0.15}>
              <p className="text-gold text-xs tracking-widest uppercase mb-4">
                Direct from Source
              </p>
              <h3 className="font-heading text-3xl text-white mb-6">
                {"Mining & Global Sourcing"}
              </h3>
              <p className="text-stone text-base leading-relaxed mb-4">
                Our operations span the most prolific mining regions of Africa,
                where we maintain direct relationships with extraction sites.
                This ensures unmatched access to rough diamonds, precious
                gemstones, and gold at the source — eliminating intermediaries
                and guaranteeing provenance.
              </p>
              <p className="text-stone text-base leading-relaxed">
                Every material we trade carries a story of responsible sourcing,
                ethical practices, and a transparent chain of custody that our
                clients can trust without reservation.
              </p>
            </AnimatedBlock>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <AnimatedBlock delay={0.15}>
              <p className="text-gold text-xs tracking-widest uppercase mb-4">
                Heart of Trade
              </p>
              <h3 className="font-heading text-3xl text-white mb-6">
                Dubai — Our Command Centre
              </h3>
              <p className="text-stone text-base leading-relaxed mb-4">
                {
                  "Strategically headquartered in Business Bay, Dubai, we operate at the crossroads of global commerce. The emirate's robust trading infrastructure, tax-advantaged zones, and proximity to key markets make it the ideal base for our international operations."
                }
              </p>
              <p className="text-stone text-base leading-relaxed">
                Our offices at The Burlington Tower serve as both a trading
                floor and a private showroom — where the world&#39;s finest
                materials are presented to a select clientele in an atmosphere
                of absolute discretion.
              </p>
            </AnimatedBlock>
            <AnimatedBlock>
              <div className="relative overflow-hidden border border-gold-muted lg:order-first">
                <img
                  src={DUBAI_IMG}
                  alt="Dubai cityscape"
                  className="w-full aspect-video object-cover"
                />
              </div>
            </AnimatedBlock>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedBlock>
              <div className="relative overflow-hidden border border-gold-muted">
                <img
                  src={DIAMOND_IMG}
                  alt="Precious diamond"
                  className="w-full aspect-square object-cover"
                />
              </div>
            </AnimatedBlock>
            <AnimatedBlock delay={0.15}>
              <p className="text-gold text-xs tracking-widest uppercase mb-4">
                Our Philosophy
              </p>
              <h3 className="font-heading text-3xl text-white mb-6">
                Trust Above All
              </h3>
              <p className="text-stone text-base leading-relaxed mb-4">
                In the world of precious materials, trust is the most valuable
                currency. Our reputation has been built on decades of
                transparent dealings, certified authenticity, and relationships
                that span generations and continents.
              </p>
              <p className="text-stone text-base leading-relaxed">
                We do not simply trade materials — we curate legacies. Whether
                it&#39;s a rare gemstone for a collector or a bespoke creation
                for a royal commission, every engagement reflects our unwavering
                commitment to excellence.
              </p>
            </AnimatedBlock>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-charcoal text-center">
        <AnimatedBlock>
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="font-heading text-3xl md:text-4xl font-light text-white mb-6">
              Begin Your Journey
            </h2>
            <p className="text-stone text-base leading-relaxed mb-10">
              We welcome discerning individuals and institutions to experience
              the JK Jewellery difference — by appointment only.
            </p>
            <button
              onClick={openAppointment}
              className="border border-gold/50 text-gold px-12 py-4 text-xs tracking-widest uppercase hover:bg-gold/10 transition-all duration-500"
            >
              Schedule a Consultation
            </button>
          </div>
        </AnimatedBlock>
      </section>
    </div>
  );
}

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const DIAMOND_IMG =
  "https://media.base44.com/images/public/69f08dc4cd34f2419a186808/ba52b822e_generated_image.png";

export default function IntroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-32 bg-obsidian overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="w-12 h-px bg-gold mb-8" />
            <p className="text-gold text-xs tracking-widest uppercase mb-4">
              Est. Dubai
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-white leading-tight mb-8">
              Where Rarity Meets
              <br />
              Uncompromising Trust
            </h2>
            <p className="text-stone text-base leading-relaxed mb-6">
              JK Jewellery stands at the intersection of global sourcing and
              refined craftsmanship. Based in the heart of Dubai's Business Bay,
              we specialize in the procurement, trading, and bespoke creation of
              the world's most coveted precious materials.
            </p>
            <p className="text-stone text-base leading-relaxed">
              From rough diamonds sourced directly from African mines to
              hand-crafted luxury creations, every transaction is conducted with
              the discretion and precision that our discerning clientele
              expects.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square relative overflow-hidden border border-gold-muted">
              <img
                src="https://media.base44.com/images/public/69f08dc4cd34f2419a186808/b4a3134fd_generated_f04e65b9.png"
                alt="Raw diamond"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 to-transparent" />
            </div>
            {/* Gold accent corner */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t border-r border-gold/30" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b border-l border-gold/30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

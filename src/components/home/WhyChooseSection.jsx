import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Globe, Gem, Lock } from "lucide-react";

const REASONS = [
  {
    icon: Shield,
    title: "Sovereign Trust",
    description:
      "Every transaction is conducted with the highest standards of integrity, transparency, and certified authenticity.",
  },
  {
    icon: Globe,
    title: "Global Sourcing",
    description:
      "Direct procurement from mines in Africa and trading hubs worldwide, ensuring provenance and competitive value.",
  },
  {
    icon: Gem,
    title: "Master Craftsmanship",
    description:
      "Our artisans transform raw precious materials into extraordinary creations of enduring beauty and significance.",
  },
  {
    icon: Lock,
    title: "Absolute Exclusivity",
    description:
      "An appointment-only model that ensures every client receives undivided attention and bespoke service.",
  },
];

export default function WhyChooseSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 bg-obsidian relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-gold text-xs tracking-widest uppercase mb-4">
            Our Promise
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-white">
            Why JK Jewellery ?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {REASONS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 border border-gold/30 flex items-center justify-center mx-auto mb-6 group-hover:border-gold/60 transition-colors duration-500">
                <item.icon className="text-gold" size={24} strokeWidth={1} />
              </div>
              <h3 className="font-heading text-xl text-white mb-3">
                {item.title}
              </h3>
              <p className="text-stone text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

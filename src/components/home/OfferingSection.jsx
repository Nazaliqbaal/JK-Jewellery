import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const OFFERINGS = [
  {
    title: "Precious Stones",
    description:
      "Rare gemstones sourced from the world's most exclusive deposits. Diamonds, emeralds, rubies, and sapphires of exceptional provenance.",
    image:
      "https://media.base44.com/images/public/69f08dc4cd34f2419a186808/91f47a35d_generated_image.png",
  },
  {
    title: "Bullion & Gold Trading",
    description:
      "Investment-grade gold bullion, doré bars, and ornamental gold — traded with full transparency and certified authenticity.",
    image:
      "https://media.base44.com/images/public/69f08dc4cd34f2419a186808/f71b08859_generated_977f5015.png",
  },
  {
    title: "Custom Creations",
    description:
      "Bespoke jewellery and luxury artifacts, hand-crafted by master artisans to transform precious materials into enduring works of art.",
    image:
      "https://media.base44.com/images/public/69f08dc4cd34f2419a186808/ea41934dc_generated_image.png",
  },
];

export default function OfferingsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 bg-charcoal relative">
      {/* Hairline border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gold-muted" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-gold text-xs tracking-widest uppercase mb-4">
            Our Expertise
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-white">
            The Collection
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gold-muted">
          {OFFERINGS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="bg-charcoal group"
            >
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="p-8">
                <h3 className="font-heading text-2xl text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <Link
                  to="/collection"
                  className="inline-flex items-center gap-2 text-gold text-xs tracking-widest uppercase hover:gap-3 transition-all duration-300"
                >
                  Explore <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

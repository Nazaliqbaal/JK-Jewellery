import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "971526817434";

// @ts-ignore
export default function CategorySection({ category, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  const whatsappLink = (/** @type {any} */ itemName) => {
    const msg = encodeURIComponent(
      `Hello, I would like to inquire about ${itemName}`,
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  };

  return (
    <section
      ref={ref}
      className={`py-24 ${isEven ? "bg-obsidian" : "bg-charcoal"}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${isEven ? "" : "lg:direction-rtl"}`}
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -40 : 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className={isEven ? "" : "lg:order-2"}
          >
            <div className="relative overflow-hidden border border-gold-muted">
              <img
                src={category.image}
                alt={category.title}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/30 to-transparent" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? 40 : -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className={isEven ? "" : "lg:order-1"}
          >
            <div className="w-12 h-px bg-gold mb-6" />
            <p className="text-gold text-xs tracking-widest uppercase mb-3">
              {category.label}
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-light text-white mb-6">
              {category.title}
            </h2>
            <p className="text-stone text-base leading-relaxed mb-10">
              {category.description}
            </p>

            <div className="space-y-4">
              {category.items.map((/** @type {{ name: string | number | boolean | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | Iterable<import("react").ReactNode> | import("react").ReactPortal | null | undefined; desc: string | number | boolean | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>> | Iterable<import("react").ReactNode> | import("react").ReactPortal | null | undefined; }} */ item, /** @type {import("react").Key | null | undefined} */ i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-4 border-b border-gold-muted group"
                >
                  <div>
                    <h4 className="text-white text-sm tracking-wide">
                      {item.name}
                    </h4>
                    <p className="text-stone text-xs mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink(category.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-10 border border-gold/40 text-gold px-8 py-3 text-xs tracking-widest uppercase hover:bg-gold/10 transition-all duration-500"
            >
              Inquire Now <ArrowRight size={14} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

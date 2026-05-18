import { motion } from "framer-motion";
import CategorySection from "../components/collection/CategorySection";
import useSEO from "../hooks/useSEO";
// @ts-ignore
import africaMining from "../assets/africa-mining.png";
import silverWare from "../assets/silverware.png";
import horse from "../assets/horse.png";
import precious from "../assets/precious.png";


const CATEGORIES = [
  {
    label: "Category I",
    title: "Precious Materials Trading",
    description:
      "We deal in the finest precious stones and metals, sourced directly from mines and global trading hubs. Each piece is verified for authenticity and graded to the highest international standards.",
    image: precious,
    items: [
      {
        name: "Bullion & Doré Bars",
        desc: "Investment-grade gold and precious metal bars",
      },
      {
        name: "Gold Ornaments Import & Export",
        desc: "Refined gold ornaments for international trade",
      },
      {
        name: "Premium Gems & Rare Stones",
        desc: "Emeralds, rubies, sapphires of exceptional clarity",
      },
      {
        name: "Rough Diamonds",
        desc: "Uncut diamonds sourced directly from African mines",
      },
    ],
  },
  {
    label: "Category II",
    title: "Custom Luxury Creations",
    description:
      "Our master artisans transform the world's rarest materials into bespoke works of art. Every creation is a unique expression of luxury, crafted to the exact specifications of our clientele.",
    image: silverWare,
    items: [
      {
        name: "Customized Jewellery",
        desc: "One-of-a-kind pieces designed for distinction",
      },
      {
        name: "Stone-Embedded Silver Plates",
        desc: "Precious stone inlays on hand-crafted silver",
      },
      {
        name: "Bespoke Luxury Items",
        desc: "Tailored luxury objects for private collectors",
      },
    ],
  },
  {
    label: "Category III",
    title: "Artistic and Religious Replicas",
    description:
      "Exquisite replicas of cultural and religious significance, meticulously crafted using precious stones and metals. Each piece honors tradition while showcasing exceptional artistry.",
    image: horse,
    items: [
      {
        name: "Precious Stone Statue Replicas",
        desc: "Detailed figures crafted from gemstones",
      },
      {
        name: "Architectural Models",
        desc: "Miniature buildings in precious materials",
      },
      {
        name: "Religious Figures",
        desc: "Sacred icons rendered in gold and gemstones",
      },
    ],
  },
  {
    label: "Category IV",
    title: "Sourcing and Mining",
    description:
      "Our direct presence in Africa's most prolific mining regions ensures unmatched access to raw precious materials. We operate with full ethical compliance and traceable supply chains.",
    image: africaMining,
    items: [
      {
        name: "Mining Operations in Africa",
        desc: "Direct extraction from certified sites",
      },
      {
        name: "Direct Material Sourcing",
        desc: "End-to-end procurement with full traceability",
      },
      {
        name: "Supply Chain Management",
        desc: "Ethical, transparent global logistics",
      },
    ],
  },
];

export default function Collection() {
  useSEO({
    title: "Collection — Precious Stones, Gold Bullion & Bespoke Jewellery",
    description:
      "Explore JK Jewellery's curated collection: rough diamonds, gold bullion & doré bars, rare gemstones, bespoke luxury jewellery, and artistic creations — sourced directly from Africa and global trading hubs.",
    path: "/collection",
  });

  return (
    <div>
      {/* Page Header */}
      <section className="pt-32 pb-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-12 h-px bg-gold mb-8" />
            <p className="text-gold text-xs tracking-widest uppercase mb-4">
              {"Products & Services"}
            </p>
            <h1 className="font-heading text-5xl md:text-6xl font-light text-white mb-6">
              The Curated Vault
            </h1>
            <p className="text-stone text-base max-w-2xl leading-relaxed">
              A meticulously curated portfolio of the world&#39;s most coveted
              precious materials, bespoke creations, and luxury services — each
              category representing the pinnacle of its craft.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      {CATEGORIES.map((cat, i) => (
        <CategorySection key={cat.title} category={cat} index={i} />
      ))}
    </div>
  );
}

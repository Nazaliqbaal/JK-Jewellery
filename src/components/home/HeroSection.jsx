import { motion } from "framer-motion";
import { useOutletContext } from "react-router-dom";

const LOGO_URL =
  "https://media.base44.com/images/public/user_69f08d9c37d56b455c5abe3d/1a1d1b900_jktransparent.png";
const HERO_BG =
  "https://media.base44.com/images/public/69f08dc4cd34f2419a186808/e2c17c041_generated_98cdd32c.png";
const WHATSAPP_NUMBER = "971526817434";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello, I would like to inquire about your services",
);

export default function HeroSection() {
  // @ts-ignore
  const { openAppointment } = useOutletContext();

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="Gold bar macro photography"
          className="w-full h-full object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/40 to-obsidian" />
      </div>

      {/* Hairline Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(197,160,89,1) 0.5px, transparent 0.5px), linear-gradient(90deg, rgba(197,160,89,1) 0.5px, transparent 0.5px)",
          backgroundSize: "100px 100px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.img
          src={LOGO_URL}
          alt="JK Precious"
          className="h-40 w-40 md:h-56 md:w-56 object-contain mx-auto mb-10 opacity-90"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="w-16 h-px bg-gold mx-auto mb-8" />
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-light tracking-wide text-white leading-tight">
            Precious Assets.
            <br />
            <span className="gold-gradient">Timeless Value.</span>
          </h1>
          <p className="text-stone text-sm md:text-base tracking-wider mt-6 max-w-md mx-auto leading-relaxed">
            Bespoke trading in precious stones, bullion, and luxury creations —
            by appointment only.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <button
            onClick={openAppointment}
            className="border border-gold/50 text-gold px-10 py-4 text-xs tracking-widest uppercase hover:bg-gold/10 hover:border-gold transition-all duration-500 gold-glow w-full sm:w-auto"
          >
            Book Appointment
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 text-white px-10 py-4 text-xs tracking-widest uppercase hover:border-white/40 hover:bg-white/5 transition-all duration-500 w-full sm:w-auto text-center"
          >
            Contact via WhatsApp
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      ></motion.div>
    </section>
  );
}

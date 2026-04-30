import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LOGO_URL =
  "https://media.base44.com/images/public/user_69f08d9c37d56b455c5abe3d/1a1d1b900_jktransparent.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Collection", path: "/collection" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar({ onBookAppointment }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-obsidian/95 backdrop-blur-md border-b border-gold-muted"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3">
              <img
                src={LOGO_URL}
                alt="JK"
                className="h-12 w-12 object-contain"
              />
              <span className="text-gold font-heading text-3xl uppercase tracking-wider hidden sm:block">
                JK JEWELLERY
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
                    location.pathname === link.path
                      ? "text-gold"
                      : "text-stone hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={onBookAppointment}
                className="border border-gold/40 text-gold px-6 py-2.5 text-xs tracking-widest uppercase hover:bg-gold/10 transition-all duration-500"
              >
                Book Appointment
              </button>
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden text-white p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-obsidian"
          >
            <div className="flex flex-col h-full px-8 py-8">
              <div className="flex items-center justify-between mb-16">
                <img
                  src={LOGO_URL}
                  alt="JK"
                  className="h-12 w-12 object-contain"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white p-2"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col gap-8">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      className={`font-heading text-3xl tracking-wide transition-colors ${
                        location.pathname === link.path
                          ? "text-gold"
                          : "text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto pb-8">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onBookAppointment();
                  }}
                  className="w-full border border-gold/40 text-gold py-4 text-sm tracking-widest uppercase hover:bg-gold/10 transition-all"
                >
                  Book Appointment
                </button>
                <div className="mt-8 text-stone text-xs tracking-wider">
                  <p>Dubai, UAE</p>
                  <p className="mt-1">+971 52 681 7434</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

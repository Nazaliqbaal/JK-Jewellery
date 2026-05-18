import { Link } from "react-router-dom";
import logo from "../assets/logo-trans.png";


const LOGO_URL =
  "https://media.base44.com/images/public/user_69f08d9c37d56b455c5abe3d/1a1d1b900_jktransparent.png";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-gold-muted bg-obsidian">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Address */}
          <div>
            <p className="text-stone text-sm leading-relaxed tracking-wide">
              1005, The Burlington Tower
              <br />
              Business Bay, Dubai, UAE
            </p>
            <p className="text-stone text-sm mt-4 tracking-wide">
              info@jkdxb.com
            </p>
          </div>

          {/* Logo as back to top */}
          <div className="flex justify-center">
            <button onClick={scrollToTop} className="group">
              <img
                src={LOGO_URL}
                alt="JK"
                className="h-20 w-20 object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-500"
              />
            </button>
          </div>

          {/* Legal */}
          <div className="text-right">
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-stone text-sm hover:text-gold transition-colors tracking-wide"
              >
                Home
              </Link>
              <Link
                to="/collection"
                className="text-stone text-sm hover:text-gold transition-colors tracking-wide"
              >
                Collection
              </Link>
              <Link
                to="/about"
                className="text-stone text-sm hover:text-gold transition-colors tracking-wide"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-stone text-sm hover:text-gold transition-colors tracking-wide"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gold-muted">
          <p className="text-stone/50 text-xs text-center tracking-widest uppercase">
            © {new Date().getFullYear()} JK Jewellery L.L.C. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

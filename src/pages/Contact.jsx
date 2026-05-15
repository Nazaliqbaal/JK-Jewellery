import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactForm from "../components/contact/ContactForm";
import useSEO from "../hooks/useSEO";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Address",
    value: "1005, The Burlington Tower\nBusiness Bay, Dubai, UAE",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+971 52 681 7434",
    href: "tel:+971526817434",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@jkdxb.com",
    href: "mailto:info@jkdxb.com",
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Monday to Friday\n10:00 AM – 5:00 PM\nAppointments Only",
  },
];

export default function Contact() {
  useSEO({
    title: "Contact JK Jewellery — Book an Appointment in Dubai",
    description:
      "Get in touch with JK Jewellery. Visit us at 1005, The Burlington Tower, Business Bay, Dubai. Call +971 52 681 7434 or email info@jkdxb.com. Appointments only, Monday to Friday.",
    path: "/contact",
  });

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
              Get in Touch
            </p>
            <h1 className="font-heading text-5xl md:text-6xl font-light text-white">
              Contact Us
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-10">
                {CONTACT_INFO.map((item) => (
                  <div key={item.label} className="flex gap-5">
                    <div className="w-12 h-12 border border-gold/30 flex items-center justify-center shrink-0">
                      <item.icon
                        className="text-gold"
                        size={18}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <p className="text-gold text-xs tracking-widest uppercase mb-2">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white text-sm hover:text-gold transition-colors whitespace-pre-line"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white text-sm whitespace-pre-line leading-relaxed">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="mt-14 border border-gold-muted overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.5!2d55.265!3d25.185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDExJzA2LjAiTiA1NcKwMTUnNTQuMCJF!5e0!3m2!1sen!2sae!4v1600000000000!5m2!1sen!2sae"
                  width="100%"
                  height="250"
                  style={{
                    border: 0,
                    filter:
                      "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)",
                  }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="JK Precious Materials Location"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="border border-gold-muted p-8 md:p-10">
                <p className="text-gold text-xs tracking-widest uppercase mb-2">
                  Send a Message
                </p>
                <h3 className="font-heading text-2xl text-white mb-8">
                  We'd Love to Hear from You
                </h3>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

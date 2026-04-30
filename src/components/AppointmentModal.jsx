import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check } from "lucide-react";
import emailjs from "@emailjs/browser";

const TIME_SLOTS = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
];

const PURPOSES = [
  "Precious Stones Trading",
  "Bullion & Gold Trading",
  "Custom Jewellery",
  "Bespoke Creations",
  "Mining & Sourcing",
  "General Inquiry",
  "Other",
];

export default function AppointmentModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    preferred_date: "",
    preferred_time: "",
    purpose: "",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Send email via EmailJS
      await emailjs.send(
        // @ts-ignore
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        // @ts-ignore
        import.meta.env.VITE_EMAILJS_TEMPLATE_APPOINTMENT_ID,
        {
          name: form.name,
          phone: form.phone,
          email: form.email,
          preferred_date: form.preferred_date,
          preferred_time: form.preferred_time,
          purpose: form.purpose,
          notes: form.notes,
        },
        // @ts-ignore
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setSubmitted(true);
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Failed to send appointment. Try again.");
    }

    setSubmitting(false);
  };

  const handleClose = () => {
    setSubmitted(false);
    setForm({
      name: "",
      phone: "",
      email: "",
      preferred_date: "",
      preferred_time: "",
      purpose: "",
      notes: "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-obsidian/80 backdrop-blur-xl"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative w-full max-w-xl bg-charcoal/90 backdrop-blur-2xl border border-gold-muted max-h-[90vh] overflow-y-auto"
          >
            <div className="p-8 md:p-10">
              <button
                onClick={handleClose}
                className="absolute top-6 right-6 text-stone hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 border border-gold/40 flex items-center justify-center mx-auto mb-6">
                    <Check className="text-gold" size={28} />
                  </div>
                  <h3 className="font-heading text-3xl text-white mb-4">
                    Appointment Requested
                  </h3>
                  <p className="text-stone text-sm leading-relaxed max-w-sm mx-auto">
                    Thank you for your interest. Our team will confirm your
                    appointment within 24 hours.
                  </p>
                  <button
                    onClick={handleClose}
                    className="mt-8 border border-gold/40 text-gold px-8 py-3 text-xs tracking-widest uppercase hover:bg-gold/10 transition-all"
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <>
                  <div className="mb-8">
                    <p className="text-gold text-xs tracking-widest uppercase mb-2">
                      Private Consultation
                    </p>
                    <h2 className="font-heading text-3xl md:text-4xl text-white">
                      Book an Appointment
                    </h2>
                    <p className="text-stone text-sm mt-3">
                      Visits by appointment only
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <InputField
                      label="Full Name"
                      value={form.name}
                      onChange={(v) => handleChange("name", v)}
                      required
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <InputField
                        label="Phone"
                        type="tel"
                        value={form.phone}
                        onChange={(v) => handleChange("phone", v)}
                        required
                      />
                      <InputField
                        label="Email"
                        type="email"
                        value={form.email}
                        onChange={(v) => handleChange("email", v)}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <InputField
                        label="Preferred Date"
                        type="date"
                        value={form.preferred_date}
                        onChange={(v) => handleChange("preferred_date", v)}
                        required
                      />
                      <div>
                        <label className="text-stone text-xs tracking-widest uppercase block mb-3">
                          Preferred Time
                        </label>
                        <select
                          value={form.preferred_time}
                          onChange={(e) =>
                            handleChange("preferred_time", e.target.value)
                          }
                          required
                          className="w-full bg-transparent border-b border-gold-muted text-white pb-2 text-sm focus:outline-none focus:border-gold appearance-none"
                        >
                          <option value="" className="bg-charcoal">
                            Select time
                          </option>
                          {TIME_SLOTS.map((t) => (
                            <option key={t} value={t} className="bg-charcoal">
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-stone text-xs tracking-widest uppercase block mb-3">
                        Purpose of Visit
                      </label>
                      <select
                        value={form.purpose}
                        onChange={(e) =>
                          handleChange("purpose", e.target.value)
                        }
                        required
                        className="w-full bg-transparent border-b border-gold-muted text-white pb-2 text-sm focus:outline-none focus:border-gold appearance-none"
                      >
                        <option value="" className="bg-charcoal">
                          Select purpose
                        </option>
                        {PURPOSES.map((p) => (
                          <option key={p} value={p} className="bg-charcoal">
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                    <InputField
                      label="Additional Notes"
                      value={form.notes}
                      onChange={(v) => handleChange("notes", v)}
                      multiline
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-gold text-obsidian py-4 text-xs tracking-widest uppercase font-medium hover:bg-gold-light transition-all duration-500 disabled:opacity-50"
                    >
                      {submitting ? "Submitting..." : "Request Appointment"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function InputField({
  label,
  type = "text",
  value,
  onChange,
  required,
  multiline,
}) {
  const baseClass =
    "w-full bg-transparent border-b border-gold-muted text-white pb-2 text-sm focus:outline-none focus:border-gold placeholder:text-stone/40 transition-colors";

  return (
    <div>
      <label className="text-stone text-xs tracking-widest uppercase block mb-3">
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          rows={3}
          className={`${baseClass} resize-none`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className={baseClass}
        />
      )}
    </div>
  );
}

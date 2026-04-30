import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const formRef = useRef(null);
  const [form, setForm] = useState({
    user_name: "",
    user_email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // @ts-ignore
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSubmitting(true);

    try {
      await emailjs.sendForm(
        // @ts-ignore
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        // @ts-ignore
        import.meta.env.VITE_EMAILJS_TEMPLATE_ENQUIRY_ID,
        formRef.current,
        // @ts-ignore
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setSubmitted(true);
    } catch (error) {
      console.error("Error sending email:", error);
      alert(
        "Sorry, there was an error sending your message. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <div className="w-16 h-16 border border-gold/40 flex items-center justify-center mx-auto mb-6">
          <Check className="text-gold" size={28} />
        </div>
        <h3 className="font-heading text-2xl text-white mb-3">Message Sent</h3>
        <p className="text-stone text-sm">We will respond within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label className="text-stone text-xs tracking-widest uppercase block mb-3">
          Your Name
        </label>
        <input
          type="text"
          name="user_name"
          value={form.user_name}
          onChange={(e) =>
            setForm((p) => ({ ...p, user_name: e.target.value }))
          }
          required
          className="w-full bg-transparent border-b border-gold-muted text-white pb-3 text-sm focus:outline-none focus:border-gold transition-colors"
        />
      </div>
      <div>
        <label className="text-stone text-xs tracking-widest uppercase block mb-3">
          Email Address
        </label>
        <input
          type="email"
          name="user_email"
          value={form.user_email}
          onChange={(e) =>
            setForm((p) => ({ ...p, user_email: e.target.value }))
          }
          required
          className="w-full bg-transparent border-b border-gold-muted text-white pb-3 text-sm focus:outline-none focus:border-gold transition-colors"
        />
      </div>
      <div>
        <label className="text-stone text-xs tracking-widest uppercase block mb-3">
          Message
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
          required
          rows={4}
          className="w-full bg-transparent border-b border-gold-muted text-white pb-3 text-sm focus:outline-none focus:border-gold transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gold text-obsidian py-4 text-xs tracking-widest uppercase font-medium hover:bg-gold-light transition-all duration-500 disabled:opacity-50"
      >
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

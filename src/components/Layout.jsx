import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import AppointmentModal from "./AppointmentModal";

export default function Layout() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);

  return (
    <div className="min-h-screen bg-obsidian text-white">
      <Navbar onBookAppointment={() => setAppointmentOpen(true)} />
      <main>
        <Outlet context={{ openAppointment: () => setAppointmentOpen(true) }} />
      </main>
      <Footer />
      <WhatsAppButton />
      <AppointmentModal
        isOpen={appointmentOpen}
        onClose={() => setAppointmentOpen(false)}
      />
    </div>
  );
}

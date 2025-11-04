import React from "react";
import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import logo from "./assets/logo.png"; // ✅ your logo path

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-violet-700 via-purple-700 to-orange-500 text-white relative overflow-hidden">
      {/* Decorative blur lights */}
      <div className="absolute w-72 h-72 bg-white/10 blur-3xl rounded-full -top-10 -left-10" />
      <div className="absolute w-72 h-72 bg-white/10 blur-3xl rounded-full bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        {/* --- Left: Logo + Brand --- */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="NeoZync Technologies Logo"
              className="w-12 h-12 object-contain rounded-xl shadow-sm"
              loading="lazy"
            />
            <h3 className="text-2xl font-semibold tracking-tight">
              NeoZync{" "}
              <span className="bg-gradient-to-r from-yellow-300 to-orange-200 bg-clip-text text-transparent">
                Technologies
              </span>
            </h3>
          </div>
          <p className="text-sm text-white/80 max-w-sm">
            Building smart <strong>apps</strong>, <strong>web systems</strong>,
            and <strong>automation bots</strong> that empower modern businesses.
          </p>
        </div>

        {/* --- Middle: Quick Links --- */}
        <div className="flex flex-col items-center md:items-start space-y-3 text-sm font-medium">
          <h4 className="text-white font-semibold mb-2">Quick Links</h4>
          <a href="#about" className="hover:text-yellow-300 transition">
            About
          </a>
          <a href="#services" className="hover:text-yellow-300 transition">
            Services
          </a>
          <a href="#build" className="hover:text-yellow-300 transition">
            What We Build
          </a>
          <a href="#help" className="hover:text-yellow-300 transition">
            Help You Decide
          </a>
          <a href="#contact" className="hover:text-yellow-300 transition">
            Contact
          </a>
        </div>

        {/* --- Right: Contact Info --- */}
        <div className="flex flex-col items-center md:items-start space-y-4 text-sm">
          <h4 className="text-white font-semibold mb-2">Get in Touch</h4>
          <p className="flex items-center gap-2 text-white/90">
            <MapPin className="w-4 h-4 text-yellow-300" /> Gwalior, India
          </p>
          <a
            href="mailto:support@neozync.com"
            className="flex items-center gap-2 text-white/90 hover:text-yellow-300 transition"
          >
            <Mail className="w-4 h-4 text-yellow-300" /> support@neozync.com
          </a>
          <a
            href="tel:+919165880140"
            className="flex items-center gap-2 text-white/90 hover:text-yellow-300 transition"
          >
            <Phone className="w-4 h-4 text-yellow-300" /> +91 91658 80140
          </a>
          <a
            href="https://wa.me/9165880140"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-white/90 hover:text-yellow-300 transition"
          >
            <MessageCircle className="w-4 h-4 text-yellow-300" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/20 mt-6"></div>

      {/* --- Bottom Bar --- */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-3 relative z-10">
        <p className="text-xs text-white/70">
          © {new Date().getFullYear()} <strong>NeoZync Technologies</strong> — All Rights Reserved.
        </p>
        <p className="text-xs text-white/60">
          Smart Apps. Scalable Systems. Powerful Bots.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

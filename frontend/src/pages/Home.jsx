import React from "react";
import { CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Secure MERN car booking</p>
          <h1>Book reliable cars with a faster, safer workflow.</h1>
          <p>
            Browse available cars, reserve your dates, track your bookings, and manage the platform from a responsive admin dashboard.
          </p>
          <div className="hero-actions">
            <Link className="button primary" to="/cars">Browse Cars</Link>
            <Link className="button ghost" to="/login">Login</Link>
          </div>
        </div>
        <div className="hero-panel">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
            alt="Premium car on road"
          />
        </div>
      </div>
      <div className="container feature-grid">
        <div className="feature"><ShieldCheck /><strong>JWT protected</strong><span>Secure user and admin routes.</span></div>
        <div className="feature"><CalendarCheck /><strong>Smart booking</strong><span>Date conflict checks included.</span></div>
        <div className="feature"><Sparkles /><strong>Modern UI</strong><span>Responsive cards, tables, and forms.</span></div>
      </div>
    </section>
  );
}

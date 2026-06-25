import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, MessageCircle, Mail, Clock, User, Send, CheckCircle2 } from "lucide-react";
import { FishBackground } from "../components/FishBackground";

export const Route = createFileRoute("/_authenticated/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Arun Fish Shop" },
      { name: "description", content: "Contact Arunkumar at +91 96299 83797 — Arun Fish Shop, Vadalur." },
      { property: "og:title", content: "Contact Arun Fish Shop" },
      { property: "og:description", content: "Call or WhatsApp +91 96299 83797 for fresh seafood orders." },
    ],
  }),
  component: Contact,
});

const PHONE = "+919629983797";
const PHONE_DISPLAY = "+91 96299 83797";

function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hello Arun Fish Shop,%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/919629983797?text=${text}`, "_blank");
    setSent(true);
  };

  return (
    <div className="relative">
      <FishBackground opacity={0.12} />
      <section className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">Get in touch</span>
          <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-[#0A2540]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact Us
          </h1>
          <p className="mt-3 text-[#334155] max-w-2xl mx-auto">
            Have a question or want to place an order? We're here to help.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Contact card */}
          <div
            className="rounded-3xl p-8 sm:p-10"
            style={{ background: "rgba(255,255,255,0.95)", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl ocean-gradient text-white shadow-lg shadow-cyan-500/30">
                <User className="h-8 w-8" />
              </div>
              <div>
                <h2 style={{ fontSize: 36, fontWeight: 700, color: "#0A2540", lineHeight: 1.1, fontFamily: "'Playfair Display', serif" }}>
                  Arunkumar
                </h2>
                <p style={{ color: "#334155", fontWeight: 500 }}>Owner – Arun Fish Shop</p>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50">
                  <Phone className="h-5 w-5" style={{ color: "#0A2540" }} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#334155]">Phone</div>
                  <a href={`tel:${PHONE}`} style={{ color: "#0A2540", fontWeight: 600, fontSize: 18 }} className="hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50">
                  <Clock className="h-5 w-5" style={{ color: "#0A2540" }} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#334155]">Working Hours</div>
                  <div style={{ color: "#334155", fontWeight: 600 }}>Mon – Sun : 5 AM – 9 PM</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50">
                  <Mail className="h-5 w-5" style={{ color: "#0A2540" }} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#334155]">Address</div>
                  <div style={{ color: "#334155", fontWeight: 500 }}>Vadalur, Cuddalore District, Tamil Nadu</div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${PHONE}`}
                className="group inline-flex items-center justify-center gap-2 rounded-xl ocean-gradient px-5 py-3.5 font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/50"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href="https://wa.me/919629983797"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold text-white shadow-lg transition hover:scale-105"
                style={{ background: "#25D366", boxShadow: "0 10px 25px rgba(37,211,102,0.35)" }}
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Form */}
          <div
            className="rounded-3xl p-8 sm:p-10"
            style={{ background: "rgba(255,255,255,0.95)", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
          >
            <h2 className="text-2xl font-bold" style={{ color: "#0A2540", fontFamily: "'Playfair Display', serif" }}>
              Send a Message
            </h2>
            <p className="mt-1 text-sm" style={{ color: "#334155" }}>
              We'll respond on WhatsApp instantly.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#0A2540" }}>Name</span>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-cyan-200 bg-white px-4 py-3 text-[#0A2540] outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#0A2540" }}>Phone Number</span>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-cyan-200 bg-white px-4 py-3 text-[#0A2540] outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                  placeholder="+91 ..."
                />
              </label>
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "#0A2540" }}>Message</span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-cyan-200 bg-white px-4 py-3 text-[#0A2540] outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
                  placeholder="What would you like to order?"
                />
              </label>
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl ocean-gradient px-5 py-3.5 font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/50"
              >
                <Send className="h-4 w-4" /> Send via WhatsApp
              </button>
              {sent && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Opened WhatsApp with your message.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
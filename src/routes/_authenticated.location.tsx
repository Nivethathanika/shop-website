import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { FishBackground } from "../components/FishBackground";

export const Route = createFileRoute("/_authenticated/location")({
  head: () => ({
    meta: [
      { title: "Location — Arun Fish Shop, Vadalur" },
      { name: "description", content: "Visit Arun Fish Shop in Vadalur, Cuddalore District, Tamil Nadu." },
      { property: "og:title", content: "Visit Arun Fish Shop" },
      { property: "og:description", content: "Vadalur, Cuddalore District, Tamil Nadu — open daily 5 AM to 9 PM." },
    ],
  }),
  component: Location,
});

const MAP_QUERY = "Vadalur, Cuddalore, Tamil Nadu";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;

function Location() {
  return (
    <div className="relative">
      <FishBackground opacity={0.1} />
      <section className="relative mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">Visit Us</span>
          <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-[#0A2540]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our Location
          </h1>
          <p className="mt-3 text-[#334155] max-w-2xl mx-auto">
            Come visit our shop in the heart of Vadalur for the freshest catch.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Location card */}
          <div
            className="rounded-3xl p-8 sm:p-10"
            style={{
              background: "rgba(255,255,255,0.95)",
              boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
              borderRadius: 24,
            }}
          >
            <h2 style={{ fontSize: 36, fontWeight: 700, color: "#0A2540", fontFamily: "'Playfair Display', serif" }}>
              Arun Fish Shop
            </h2>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50">
                  <MapPin className="h-6 w-6" style={{ color: "#0A2540" }} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "#0A2540" }}>Address</div>
                  <div className="mt-1" style={{ color: "#334155", fontSize: 18, fontWeight: 500, lineHeight: 1.6 }}>
                    Vadalur<br />
                    Cuddalore District<br />
                    Tamil Nadu, India
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50">
                  <Clock className="h-6 w-6" style={{ color: "#0A2540" }} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "#0A2540" }}>Business Hours</div>
                  <div className="mt-1" style={{ color: "#334155", fontWeight: 600 }}>Open Daily: 5 AM – 9 PM</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-50">
                  <Phone className="h-6 w-6" style={{ color: "#0A2540" }} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider" style={{ color: "#0A2540" }}>Phone</div>
                  <a href="tel:+919629983797" style={{ color: "#0A2540", fontWeight: 600, fontSize: 18 }} className="hover:underline">
                    +91 96299 83797
                  </a>
                </div>
              </div>
            </div>

            <a
              href={MAP_DIRECTIONS}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl ocean-gradient px-6 py-4 font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/50"
            >
              <Navigation className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div
            className="overflow-hidden rounded-3xl ring-1 ring-cyan-100 bg-white"
            style={{ boxShadow: "0 12px 30px rgba(0,0,0,0.08)" }}
          >
            <iframe
              title="Arun Fish Shop location map"
              src={MAP_EMBED}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
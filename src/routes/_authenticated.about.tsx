import { createFileRoute } from "@tanstack/react-router";
import { Fish, Snowflake, ShieldCheck, Tag, Sparkles, Droplets } from "lucide-react";
import seaFish from "../assets/sea-fish.jpg";
import freshWater from "../assets/fresh-water-fish.jpg";
import prawns from "../assets/prawns.jpg";
import crabs from "../assets/crabs.jpg";

export const Route = createFileRoute("/_authenticated/about")({
  head: () => ({
    meta: [
      { title: "About — Arun Fish Shop" },
      { name: "description", content: "Learn about Arun Fish Shop — fresh, hygienic seafood at affordable prices." },
      { property: "og:title", content: "About Arun Fish Shop" },
      { property: "og:description", content: "Fresh, hygienic, affordable seafood sourced daily." },
    ],
  }),
  component: About,
});

const offers = [
  { icon: Snowflake, title: "Fresh Daily Stock", desc: "New arrivals each morning from trusted fishermen and harbours." },
  { icon: ShieldCheck, title: "Hygienic Processing", desc: "Carefully cleaned, iced, and packed in spotless conditions." },
  { icon: Tag, title: "Affordable Pricing", desc: "Honest prices on every cut — premium quality, market value." },
  { icon: Sparkles, title: "Seasonal Offers", desc: "Special discounts and bundle deals for our regular customers." },
];

const gallery = [seaFish, freshWater, prawns, crabs];

function About() {
  return (
    <div>
      <section className="relative overflow-hidden ocean-gradient text-white">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="relative mx-auto max-w-5xl px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
            <Fish className="h-3.5 w-3.5" /> Our Story
          </div>
          <h1 className="mt-5 text-4xl sm:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
            About Arun Fish Shop
          </h1>
          <p className="mt-6 text-base sm:text-lg text-cyan-50/95 leading-relaxed max-w-3xl mx-auto">
            At Arun Fish Shop, we provide a wide variety of fresh and high-quality fish sourced daily from trusted
            fishermen and seafood suppliers. Our shop offers freshwater and marine fishes, prawns, crabs, and other
            seafood products at affordable prices. We are committed to delivering freshness, hygiene, and customer
            satisfaction. Special discounts and seasonal offers are available for our valued customers.
          </p>
        </div>
      </section>

      {/* Offer cards */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">Why choose us</span>
          <h2 className="mt-2 text-3xl font-bold text-[#0A2540]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Built on Freshness and Trust
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-3xl bg-white p-6 ring-1 ring-cyan-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/15">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl ocean-gradient text-white shadow-md shadow-cyan-500/30 group-hover:scale-110 transition">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0A2540]">{title}</h3>
              <p className="mt-1.5 text-sm text-[#334155]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-700">
            <Droplets className="h-3.5 w-3.5" /> Seafood gallery
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#0A2540]" style={{ fontFamily: "'Playfair Display', serif" }}>
            A Taste of Our Selection
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map((src, i) => (
            <div key={i} className="group relative overflow-hidden rounded-3xl ring-1 ring-cyan-100">
              <img src={src} alt="Seafood" loading="lazy" width={800} height={800} className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
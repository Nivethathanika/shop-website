import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Fish, Sparkles, ShieldCheck, Tag } from "lucide-react";
import heroFish from "../assets/hero-fish.jpg";
import seaFish from "../assets/sea-fish.jpg";
import freshWater from "../assets/fresh-water-fish.jpg";
import prawns from "../assets/prawns.jpg";
import crabs from "../assets/crabs.jpg";
import { FishBackground } from "../components/FishBackground";

export const Route = createFileRoute("/_authenticated/")({
  head: () => ({
    meta: [
      { title: "Arun Fish Shop — Fresh Seafood in Vadalur" },
      { name: "description", content: "Welcome to Arun Fish Shop. Fresh Fish, Quality Service, Affordable Prices." },
      { property: "og:title", content: "Arun Fish Shop — Fresh Seafood" },
      { property: "og:description", content: "Fresh Fish Delivered with Quality and Trust." },
    ],
  }),
  component: Home,
});

const categories = [
  { name: "Fresh Water Fish", img: freshWater, desc: "Rohu, Katla, Tilapia, and more" },
  { name: "Sea Fish", img: seaFish, desc: "Pomfret, Seer, Mackerel" },
  { name: "Prawns", img: prawns, desc: "Tiger, White, and Jumbo prawns" },
  { name: "Crabs", img: crabs, desc: "Live mud crabs & sea crabs" },
];

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <img src={heroFish} alt="Fresh fish market" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1280} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a2540]/85 via-[#0d4b7a]/70 to-[#0a2540]/85" />
        <FishBackground opacity={0.35} />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-50">
            <Sparkles className="h-3.5 w-3.5" /> Vadalur • Cuddalore • Tamil Nadu
          </div>
          <h1
            className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-lg"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Welcome to <span className="bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">Arun Fish Shop</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-cyan-50/90 max-w-2xl mx-auto">
            Fresh Fish • Quality Service • Affordable Prices
          </p>
          <p className="mt-2 text-base text-cyan-100/80 max-w-2xl mx-auto">
            Fresh fish delivered with quality and trust — sourced daily from trusted fishermen.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#categories"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-[#0A2540] shadow-xl shadow-black/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/40"
            >
              Explore Our Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-7 py-3.5 font-semibold text-white backdrop-blur hover:bg-white/10 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">Our Collection</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Featured Categories
          </h2>
          <p className="mt-3 text-[#334155] max-w-2xl mx-auto">
            A premium selection of freshwater and marine seafood, hand-picked every morning.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <article
              key={c.name}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-lg shadow-cyan-900/5 ring-1 ring-cyan-100 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/20"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/70 via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#0A2540]">{c.name}</h3>
                <p className="mt-1 text-sm text-[#334155]">{c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Trust strip */}
      <section className="relative ocean-gradient text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 grid gap-8 sm:grid-cols-3 text-center">
          {[
            { icon: Fish, title: "Fresh Daily Stock", desc: "Brought in every morning from trusted boats." },
            { icon: ShieldCheck, title: "Hygienic Processing", desc: "Cleaned and packed with strict hygiene." },
            { icon: Tag, title: "Affordable Pricing", desc: "Honest pricing with seasonal special offers." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-sm text-cyan-50/90 max-w-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
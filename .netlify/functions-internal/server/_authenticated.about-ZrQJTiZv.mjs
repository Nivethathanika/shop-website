import { n as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { _ as Droplets, a as Snowflake, b as Sparkles, g as Fish, i as Tag, o as ShieldCheck } from "./_libs/lucide-react.mjs";
import { i as sea_fish_default, n as fresh_water_fish_default, r as prawns_default, t as crabs_default } from "./_ssr/crabs-D2zObv9R.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.about-ZrQJTiZv.js
var import_jsx_runtime = require_jsx_runtime();
var offers = [
	{
		icon: Snowflake,
		title: "Fresh Daily Stock",
		desc: "New arrivals each morning from trusted fishermen and harbours."
	},
	{
		icon: ShieldCheck,
		title: "Hygienic Processing",
		desc: "Carefully cleaned, iced, and packed in spotless conditions."
	},
	{
		icon: Tag,
		title: "Affordable Pricing",
		desc: "Honest prices on every cut — premium quality, market value."
	},
	{
		icon: Sparkles,
		title: "Seasonal Offers",
		desc: "Special discounts and bundle deals for our regular customers."
	}
];
var gallery = [
	sea_fish_default,
	fresh_water_fish_default,
	prawns_default,
	crabs_default
];
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden ocean-gradient text-white",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 opacity-20",
				style: {
					backgroundImage: "radial-gradient(white 1px, transparent 1px)",
					backgroundSize: "24px 24px"
				}
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto max-w-5xl px-6 py-20 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, { className: "h-3.5 w-3.5" }), " Our Story"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-5 text-4xl sm:text-5xl font-bold",
						style: { fontFamily: "'Playfair Display', serif" },
						children: "About Arun Fish Shop"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-base sm:text-lg text-cyan-50/95 leading-relaxed max-w-3xl mx-auto",
						children: "At Arun Fish Shop, we provide a wide variety of fresh and high-quality fish sourced daily from trusted fishermen and seafood suppliers. Our shop offers freshwater and marine fishes, prawns, crabs, and other seafood products at affordable prices. We are committed to delivering freshness, hygiene, and customer satisfaction. Special discounts and seasonal offers are available for our valued customers."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-6 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-bold uppercase tracking-widest text-cyan-700",
					children: "Why choose us"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-3xl font-bold text-[#0A2540]",
					style: { fontFamily: "'Playfair Display', serif" },
					children: "Built on Freshness and Trust"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: offers.map(({ icon: Icon, title, desc }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group rounded-3xl bg-white p-6 ring-1 ring-cyan-100 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/15",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-12 w-12 items-center justify-center rounded-2xl ocean-gradient text-white shadow-md shadow-cyan-500/30 group-hover:scale-110 transition",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-lg font-bold text-[#0A2540]",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-sm text-[#334155]",
							children: desc
						})
					]
				}, title))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-6 pb-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-700",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplets, { className: "h-3.5 w-3.5" }), " Seafood gallery"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-3xl font-bold text-[#0A2540]",
					style: { fontFamily: "'Playfair Display', serif" },
					children: "A Taste of Our Selection"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: gallery.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group relative overflow-hidden rounded-3xl ring-1 ring-cyan-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src,
						alt: "Seafood",
						loading: "lazy",
						width: 800,
						height: 800,
						className: "h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0A2540]/60 to-transparent opacity-0 group-hover:opacity-100 transition" })]
				}, i))
			})]
		})
	] });
}
//#endregion
export { About as component };

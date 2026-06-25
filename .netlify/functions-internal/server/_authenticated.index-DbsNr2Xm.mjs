import { n as require_jsx_runtime } from "./_libs/react+tanstack__react-query.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { b as Sparkles, g as Fish, i as Tag, o as ShieldCheck, y as ArrowRight } from "./_libs/lucide-react.mjs";
import { i as sea_fish_default, n as fresh_water_fish_default, r as prawns_default, t as crabs_default } from "./_ssr/crabs-D2zObv9R.mjs";
import { t as FishBackground } from "./_ssr/FishBackground-Cx7kCnPR.mjs";
import { t as hero_fish_default } from "./_ssr/hero-fish-kKhroIoM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.index-DbsNr2Xm.js
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	{
		name: "Fresh Water Fish",
		img: fresh_water_fish_default,
		desc: "Rohu, Katla, Tilapia, and more"
	},
	{
		name: "Sea Fish",
		img: sea_fish_default,
		desc: "Pomfret, Seer, Mackerel"
	},
	{
		name: "Prawns",
		img: prawns_default,
		desc: "Tiger, White, and Jumbo prawns"
	},
	{
		name: "Crabs",
		img: crabs_default,
		desc: "Live mud crabs & sea crabs"
	}
];
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_fish_default,
					alt: "Fresh fish market",
					className: "absolute inset-0 h-full w-full object-cover",
					width: 1920,
					height: 1280
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-[#0a2540]/85 via-[#0d4b7a]/70 to-[#0a2540]/85" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishBackground, { opacity: .35 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), " Vadalur • Cuddalore • Tamil Nadu"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight drop-shadow-lg",
							style: { fontFamily: "'Playfair Display', serif" },
							children: ["Welcome to ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent",
								children: "Arun Fish Shop"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-lg sm:text-xl text-cyan-50/90 max-w-2xl mx-auto",
							children: "Fresh Fish • Quality Service • Affordable Prices"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-base text-cyan-100/80 max-w-2xl mx-auto",
							children: "Fresh fish delivered with quality and trust — sourced daily from trusted fishermen."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap items-center justify-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#categories",
								className: "group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-[#0A2540] shadow-xl shadow-black/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/40",
								children: ["Explore Our Collection", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-1" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: "inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-7 py-3.5 font-semibold text-white backdrop-blur hover:bg-white/10 transition",
								children: "Contact Us"
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			id: "categories",
			className: "relative mx-auto max-w-7xl px-6 py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold uppercase tracking-widest text-cyan-700",
						children: "Our Collection"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl sm:text-4xl font-bold text-[#0A2540]",
						style: { fontFamily: "'Playfair Display', serif" },
						children: "Featured Categories"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[#334155] max-w-2xl mx-auto",
						children: "A premium selection of freshwater and marine seafood, hand-picked every morning."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
				children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "group relative overflow-hidden rounded-3xl bg-white shadow-lg shadow-cyan-900/5 ring-1 ring-cyan-100 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/20",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-56 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: c.img,
							alt: c.name,
							loading: "lazy",
							width: 800,
							height: 800,
							className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0A2540]/70 via-transparent to-transparent" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold text-[#0A2540]",
							children: c.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-[#334155]",
							children: c.desc
						})]
					})]
				}, c.name))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative ocean-gradient text-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl px-6 py-14 grid gap-8 sm:grid-cols-3 text-center",
				children: [
					{
						icon: Fish,
						title: "Fresh Daily Stock",
						desc: "Brought in every morning from trusted boats."
					},
					{
						icon: ShieldCheck,
						title: "Hygienic Processing",
						desc: "Cleaned and packed with strict hygiene."
					},
					{
						icon: Tag,
						title: "Affordable Pricing",
						desc: "Honest pricing with seasonal special offers."
					}
				].map(({ icon: Icon, title, desc }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-7 w-7" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-lg font-bold",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-cyan-50/90 max-w-xs",
							children: desc
						})
					]
				}, title))
			})
		})
	] });
}
//#endregion
export { Home as component };

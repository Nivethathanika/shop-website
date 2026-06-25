import { r as __toESM } from "./_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "./_libs/react+tanstack__react-query.mjs";
import { c as Phone, p as Mail, r as User, s as Send, u as MessageCircle, v as Clock, x as CircleCheck } from "./_libs/lucide-react.mjs";
import { t as FishBackground } from "./_ssr/FishBackground-Cx7kCnPR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.contact-CPrItg2p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHONE = "+919629983797";
var PHONE_DISPLAY = "+91 96299 83797";
function Contact() {
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [sent, setSent] = (0, import_react.useState)(false);
	const onSubmit = (e) => {
		e.preventDefault();
		const text = `Hello Arun Fish Shop,%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AMessage: ${encodeURIComponent(message)}`;
		window.open(`https://wa.me/919629983797?text=${text}`, "_blank");
		setSent(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishBackground, { opacity: .12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative mx-auto max-w-7xl px-6 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-bold uppercase tracking-widest text-cyan-700",
						children: "Get in touch"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-4xl sm:text-5xl font-bold text-[#0A2540]",
						style: { fontFamily: "'Playfair Display', serif" },
						children: "Contact Us"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[#334155] max-w-2xl mx-auto",
						children: "Have a question or want to place an order? We're here to help."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-8 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl p-8 sm:p-10",
					style: {
						background: "rgba(255,255,255,0.95)",
						boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-16 w-16 items-center justify-center rounded-2xl ocean-gradient text-white shadow-lg shadow-cyan-500/30",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "h-8 w-8" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								style: {
									fontSize: 36,
									fontWeight: 700,
									color: "#0A2540",
									lineHeight: 1.1,
									fontFamily: "'Playfair Display', serif"
								},
								children: "Arunkumar"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								style: {
									color: "#334155",
									fontWeight: 500
								},
								children: "Owner – Arun Fish Shop"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
											className: "h-5 w-5",
											style: { color: "#0A2540" }
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold uppercase tracking-wider text-[#334155]",
										children: "Phone"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `tel:${PHONE}`,
										style: {
											color: "#0A2540",
											fontWeight: 600,
											fontSize: 18
										},
										className: "hover:underline",
										children: PHONE_DISPLAY
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											className: "h-5 w-5",
											style: { color: "#0A2540" }
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold uppercase tracking-wider text-[#334155]",
										children: "Working Hours"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											color: "#334155",
											fontWeight: 600
										},
										children: "Mon – Sun : 5 AM – 9 PM"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											className: "h-5 w-5",
											style: { color: "#0A2540" }
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-semibold uppercase tracking-wider text-[#334155]",
										children: "Address"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										style: {
											color: "#334155",
											fontWeight: 500
										},
										children: "Vadalur, Cuddalore District, Tamil Nadu"
									})] })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${PHONE}`,
								className: "group inline-flex items-center justify-center gap-2 rounded-xl ocean-gradient px-5 py-3.5 font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Call Now"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://wa.me/919629983797",
								target: "_blank",
								rel: "noreferrer",
								className: "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold text-white shadow-lg transition hover:scale-105",
								style: {
									background: "#25D366",
									boxShadow: "0 10px 25px rgba(37,211,102,0.35)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-4 w-4" }), " WhatsApp"]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl p-8 sm:p-10",
					style: {
						background: "rgba(255,255,255,0.95)",
						boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-2xl font-bold",
							style: {
								color: "#0A2540",
								fontFamily: "'Playfair Display', serif"
							},
							children: "Send a Message"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm",
							style: { color: "#334155" },
							children: "We'll respond on WhatsApp instantly."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit,
							className: "mt-6 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider",
										style: { color: "#0A2540" },
										children: "Name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										required: true,
										value: name,
										onChange: (e) => setName(e.target.value),
										className: "mt-1.5 w-full rounded-xl border border-cyan-200 bg-white px-4 py-3 text-[#0A2540] outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200",
										placeholder: "Your name"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider",
										style: { color: "#0A2540" },
										children: "Phone Number"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										required: true,
										type: "tel",
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										className: "mt-1.5 w-full rounded-xl border border-cyan-200 bg-white px-4 py-3 text-[#0A2540] outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200",
										placeholder: "+91 ..."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold uppercase tracking-wider",
										style: { color: "#0A2540" },
										children: "Message"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										required: true,
										rows: 4,
										value: message,
										onChange: (e) => setMessage(e.target.value),
										className: "mt-1.5 w-full rounded-xl border border-cyan-200 bg-white px-4 py-3 text-[#0A2540] outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200",
										placeholder: "What would you like to order?"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									className: "group inline-flex w-full items-center justify-center gap-2 rounded-xl ocean-gradient px-5 py-3.5 font-semibold text-white shadow-lg shadow-cyan-900/30 transition hover:-translate-y-0.5 hover:shadow-cyan-500/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), " Send via WhatsApp"]
								}),
								sent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), " Opened WhatsApp with your message."]
								})
							]
						})
					]
				})]
			})]
		})]
	});
}
//#endregion
export { Contact as component };

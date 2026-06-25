import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FishBackground-Cx7kCnPR.js
var import_jsx_runtime = require_jsx_runtime();
var Fish = ({ delay, duration, top, reverse = false, size = 40, color = "#0ea5e9" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 64 32",
	width: size,
	height: size / 2,
	style: {
		position: "absolute",
		top,
		left: 0,
		animation: `${reverse ? "swim-reverse" : "swim"} ${duration}s linear ${delay}s infinite`,
		filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.15))"
	},
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M2 16 Q12 4 30 8 Q48 12 56 16 Q48 20 30 24 Q12 28 2 16 Z",
			fill: color,
			opacity: "0.85"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M56 16 L64 8 L62 16 L64 24 Z",
			fill: color,
			opacity: "0.85"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "14",
			cy: "14",
			r: "1.5",
			fill: "#fff"
		})
	]
});
var Bubble = ({ left, delay, size, duration }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	"aria-hidden": true,
	style: {
		position: "absolute",
		bottom: "-20px",
		left,
		width: size,
		height: size,
		borderRadius: "50%",
		background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(255,255,255,0.2))",
		animation: `bubble ${duration}s linear ${delay}s infinite`
	}
});
function FishBackground({ withImage = false, opacity = .25 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0 overflow-hidden",
		style: { zIndex: 0 },
		children: [
			withImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				style: {
					backgroundImage: `url(/assets/ocean-bg-7WcKcMqx.jpg)`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					opacity: .4
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: { opacity },
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
						delay: 0,
						duration: 22,
						top: "15%",
						size: 60,
						color: "#0ea5e9"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
						delay: 4,
						duration: 28,
						top: "35%",
						size: 45,
						color: "#06b6d4",
						reverse: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
						delay: 8,
						duration: 24,
						top: "60%",
						size: 70,
						color: "#0284c7"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
						delay: 2,
						duration: 30,
						top: "78%",
						size: 38,
						color: "#22d3ee",
						reverse: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, {
						delay: 12,
						duration: 26,
						top: "88%",
						size: 50,
						color: "#0ea5e9"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
				left: "10%",
				delay: 0,
				size: 14,
				duration: 10
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
				left: "25%",
				delay: 3,
				size: 8,
				duration: 12
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
				left: "45%",
				delay: 6,
				size: 18,
				duration: 9
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
				left: "70%",
				delay: 2,
				size: 10,
				duration: 11
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
				left: "85%",
				delay: 5,
				size: 14,
				duration: 13
			})
		]
	});
}
//#endregion
export { FishBackground as t };

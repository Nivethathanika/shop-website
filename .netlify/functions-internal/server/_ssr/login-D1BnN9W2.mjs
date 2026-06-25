import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { r as useAuth } from "./auth-djs4fZ-Q.mjs";
import { P as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as Fish, h as Lock, n as Waves, r as User } from "../_libs/lucide-react.mjs";
import { t as FishBackground } from "./FishBackground-Cx7kCnPR.mjs";
import { t as hero_fish_default } from "./hero-fish-kKhroIoM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-D1BnN9W2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const { login } = useAuth();
	const navigate = useNavigate();
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const onSubmit = (e) => {
		e.preventDefault();
		setError(null);
		setLoading(true);
		const res = login(username.trim(), password);
		if (!res.ok) {
			setError(res.error ?? "Login failed");
			setLoading(false);
			return;
		}
		navigate({
			to: "/",
			replace: true
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hero_fish_default,
				alt: "",
				className: "absolute inset-0 h-full w-full object-cover",
				width: 1920,
				height: 1280
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-[#0a2540]/85 via-[#0d4b7a]/75 to-[#0a2540]/90" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FishBackground, { opacity: .3 }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative z-10 flex min-h-screen items-center justify-center px-4 py-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "w-full max-w-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 ocean-gradient rounded-2xl blur-xl opacity-60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "relative flex h-16 w-16 items-center justify-center rounded-2xl ocean-gradient shadow-lg",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fish, { className: "h-8 w-8 text-white" })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										className: "mt-5 text-3xl font-bold text-white drop-shadow",
										style: { fontFamily: "'Playfair Display', serif" },
										children: "Arun Fish Shop"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 flex items-center gap-1.5 text-sm text-cyan-100/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waves, { className: "h-3.5 w-3.5" }), " Fresh from the ocean, daily"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit,
								className: "mt-8 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold uppercase tracking-wider text-cyan-100/90",
											children: "Username"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mt-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-100/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												autoComplete: "username",
												required: true,
												value: username,
												onChange: (e) => setUsername(e.target.value),
												className: "w-full rounded-xl border border-white/30 bg-white/10 pl-10 pr-4 py-3 text-white placeholder-white/50 outline-none transition focus:border-cyan-300 focus:bg-white/15 focus:ring-2 focus:ring-cyan-300/40",
												placeholder: "Enter username"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold uppercase tracking-wider text-cyan-100/90",
											children: "Password"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mt-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-100/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "password",
												autoComplete: "current-password",
												required: true,
												value: password,
												onChange: (e) => setPassword(e.target.value),
												className: "w-full rounded-xl border border-white/30 bg-white/10 pl-10 pr-4 py-3 text-white placeholder-white/50 outline-none transition focus:border-cyan-300 focus:bg-white/15 focus:ring-2 focus:ring-cyan-300/40",
												placeholder: "Enter password"
											})]
										})]
									}),
									error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-lg border border-red-300/40 bg-red-500/20 px-3 py-2 text-sm text-red-50",
										children: error
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: loading,
										className: "group relative w-full overflow-hidden rounded-xl ocean-gradient py-3 font-semibold text-white shadow-lg shadow-cyan-900/40 transition hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "relative z-10",
											children: loading ? "Signing in..." : "Sign In"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 transition-transform duration-700 group-hover:translate-x-full" })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-center text-[11px] text-cyan-100/70",
								children: "Protected area. Authorized staff only."
							})
						]
					})
				})
			})
		]
	});
}
//#endregion
export { LoginPage as component };

import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-djs4fZ-Q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "afs_auth_v1";
var AuthContext = (0, import_react.createContext)(null);
function AuthProvider({ children }) {
	const [username, setUsername] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		try {
			const v = localStorage.getItem(STORAGE_KEY);
			if (v) setUsername(v);
		} catch {}
	}, []);
	const login = (u, p) => {
		if (u === "admin" && p === "admin123") {
			try {
				localStorage.setItem(STORAGE_KEY, u);
			} catch {}
			setUsername(u);
			return { ok: true };
		}
		return {
			ok: false,
			error: "Invalid username or password"
		};
	};
	const logout = () => {
		try {
			localStorage.removeItem(STORAGE_KEY);
		} catch {}
		setUsername(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value: {
			isAuthenticated: !!username,
			username,
			login,
			logout
		},
		children
	});
}
function useAuth() {
	const ctx = (0, import_react.useContext)(AuthContext);
	if (!ctx) throw new Error("useAuth must be used within AuthProvider");
	return ctx;
}
function isAuthenticatedClient() {
	if (typeof window === "undefined") return false;
	try {
		return !!localStorage.getItem(STORAGE_KEY);
	} catch {
		return false;
	}
}
//#endregion
export { isAuthenticatedClient as n, useAuth as r, AuthProvider as t };

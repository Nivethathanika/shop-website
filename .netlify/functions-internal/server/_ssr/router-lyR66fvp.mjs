import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { n as isAuthenticatedClient, t as AuthProvider } from "./auth-djs4fZ-Q.mjs";
import { F as useRouter, O as redirect, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-lyR66fvp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-KF2NcIkj.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$6 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Arun Fish Shop — Fresh Seafood in Vadalur, Cuddalore" },
			{
				name: "description",
				content: "Premium fresh fish, prawns, and crabs sourced daily. Visit Arun Fish Shop in Vadalur, Cuddalore District, Tamil Nadu."
			},
			{
				name: "author",
				content: "Arun Fish Shop"
			},
			{
				property: "og:title",
				content: "Arun Fish Shop — Fresh Seafood"
			},
			{
				property: "og:description",
				content: "Fresh Fish • Quality Service • Affordable Prices"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: ""
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$6.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) })
	});
}
var $$splitComponentImporter$5 = () => import("./login-D1BnN9W2.mjs");
var Route$5 = createFileRoute("/login")({
	ssr: false,
	beforeLoad: () => {
		if (isAuthenticatedClient()) throw redirect({ to: "/" });
	},
	head: () => ({ meta: [{ title: "Login — Arun Fish Shop" }, {
		name: "description",
		content: "Sign in to Arun Fish Shop."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("../_authenticated-QjG6Ipks.mjs");
var Route$4 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: ({ location }) => {
		if (!isAuthenticatedClient()) throw redirect({
			to: "/login",
			search: { redirect: location.href }
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("../_authenticated.index-DbsNr2Xm.mjs");
var Route$3 = createFileRoute("/_authenticated/")({
	head: () => ({ meta: [
		{ title: "Arun Fish Shop — Fresh Seafood in Vadalur" },
		{
			name: "description",
			content: "Welcome to Arun Fish Shop. Fresh Fish, Quality Service, Affordable Prices."
		},
		{
			property: "og:title",
			content: "Arun Fish Shop — Fresh Seafood"
		},
		{
			property: "og:description",
			content: "Fresh Fish Delivered with Quality and Trust."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("../_authenticated.location-BED42GZ7.mjs");
var Route$2 = createFileRoute("/_authenticated/location")({
	head: () => ({ meta: [
		{ title: "Location — Arun Fish Shop, Vadalur" },
		{
			name: "description",
			content: "Visit Arun Fish Shop in Vadalur, Cuddalore District, Tamil Nadu."
		},
		{
			property: "og:title",
			content: "Visit Arun Fish Shop"
		},
		{
			property: "og:description",
			content: "Vadalur, Cuddalore District, Tamil Nadu — open daily 5 AM to 9 PM."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("../_authenticated.contact-CPrItg2p.mjs");
var Route$1 = createFileRoute("/_authenticated/contact")({
	head: () => ({ meta: [
		{ title: "Contact — Arun Fish Shop" },
		{
			name: "description",
			content: "Contact Arunkumar at +91 96299 83797 — Arun Fish Shop, Vadalur."
		},
		{
			property: "og:title",
			content: "Contact Arun Fish Shop"
		},
		{
			property: "og:description",
			content: "Call or WhatsApp +91 96299 83797 for fresh seafood orders."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_authenticated.about-ZrQJTiZv.mjs");
var Route = createFileRoute("/_authenticated/about")({
	head: () => ({ meta: [
		{ title: "About — Arun Fish Shop" },
		{
			name: "description",
			content: "Learn about Arun Fish Shop — fresh, hygienic seafood at affordable prices."
		},
		{
			property: "og:title",
			content: "About Arun Fish Shop"
		},
		{
			property: "og:description",
			content: "Fresh, hygienic, affordable seafood sourced daily."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var LoginRoute = Route$5.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$6
});
var AuthenticatedRoute = Route$4.update({
	id: "/_authenticated",
	getParentRoute: () => Route$6
});
var AuthenticatedIndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedLocationRoute = Route$2.update({
	id: "/location",
	path: "/location",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedContactRoute = Route$1.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedRouteChildren = {
	AuthenticatedAboutRoute: Route.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => AuthenticatedRoute
	}),
	AuthenticatedContactRoute,
	AuthenticatedLocationRoute,
	AuthenticatedIndexRoute
};
var rootRouteChildren = {
	AuthenticatedRoute: AuthenticatedRoute._addFileChildren(AuthenticatedRouteChildren),
	LoginRoute
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };

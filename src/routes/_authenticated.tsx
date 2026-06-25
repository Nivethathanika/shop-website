import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "../components/SiteLayout";
import { isAuthenticatedClient } from "../lib/auth";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: ({ location }) => {
    if (!isAuthenticatedClient()) {
      throw redirect({ to: "/login", search: { redirect: location.href } as never });
    }
  },
  component: AuthLayout,
});

function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-cyan-50/60 via-white to-cyan-50/40">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
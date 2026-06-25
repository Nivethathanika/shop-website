import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Fish, Menu, X, Phone, MapPin, LogOut } from "lucide-react";
import { useAuth } from "../lib/auth";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/location", label: "Location" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const handleLogout = () => {
    logout();
    navigate({ to: "/login", replace: true });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl ocean-gradient text-white shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform">
            <Fish className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-[#0A2540] text-base sm:text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              Arun Fish Shop
            </div>
            <div className="text-[10px] uppercase tracking-widest text-cyan-700">Fresh • Premium • Daily</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((n) => {
            const active = pathname === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  active ? "text-white ocean-gradient shadow-md shadow-cyan-500/30" : "text-[#0A2540] hover:bg-cyan-50"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <button
            onClick={handleLogout}
            className="ml-2 flex items-center gap-1.5 rounded-full border border-cyan-200 px-4 py-2 text-sm font-semibold text-[#0A2540] hover:bg-cyan-50 transition"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </nav>

        <button
          className="md:hidden rounded-lg p-2 text-[#0A2540] hover:bg-cyan-50"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-cyan-100 bg-white">
          <div className="flex flex-col gap-1 p-3">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-semibold text-[#0A2540] hover:bg-cyan-50"
              >
                {n.label}
              </Link>
            ))}
            <button
              onClick={() => { setOpen(false); handleLogout(); }}
              className="flex items-center gap-2 rounded-lg px-4 py-3 text-base font-semibold text-[#0A2540] hover:bg-cyan-50 text-left"
            >
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-20 ocean-gradient text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Fish className="h-5 w-5" />
            </div>
            <div className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
              Arun Fish Shop
            </div>
          </div>
          <p className="mt-4 text-sm text-cyan-100/90 max-w-xs">
            Fresh fish, prawns, and crabs delivered with quality and trust. Sourced daily from trusted fishermen.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-cyan-200">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-cyan-50">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 96299 83797</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Vadalur, Cuddalore, TN</li>
            <li>Open Daily: 5 AM – 9 PM</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-cyan-200">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-cyan-50 hover:text-white hover:underline">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 text-center text-xs text-cyan-100/80">
          © 2026 Arun Fish Shop. All rights reserved. Crafted with care for seafood lovers.
        </div>
      </div>
    </footer>
  );
}
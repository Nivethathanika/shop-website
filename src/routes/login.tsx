import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Fish, Lock, User, Waves } from "lucide-react";
import { useAuth, isAuthenticatedClient } from "../lib/auth";
import { FishBackground } from "../components/FishBackground";
import heroFish from "../assets/hero-fish.jpg";

export const Route = createFileRoute("/login")({
  ssr: false,
  beforeLoad: () => {
    if (isAuthenticatedClient()) {
      throw redirect({ to: "/" });
    }
  },
  head: () => ({
    meta: [
      { title: "Login — Arun Fish Shop" },
      { name: "description", content: "Sign in to Arun Fish Shop." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = login(username.trim(), password);
    if (!res.ok) {
      setError(res.error ?? "Login failed");
      setLoading(false);
      return;
    }
    navigate({ to: "/", replace: true });
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img
        src={heroFish}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a2540]/85 via-[#0d4b7a]/75 to-[#0a2540]/90" />
      <FishBackground opacity={0.3} />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="glass rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/40">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <div className="absolute inset-0 ocean-gradient rounded-2xl blur-xl opacity-60" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl ocean-gradient shadow-lg">
                  <Fish className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1
                className="mt-5 text-3xl font-bold text-white drop-shadow"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Arun Fish Shop
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-cyan-100/90">
                <Waves className="h-3.5 w-3.5" /> Fresh from the ocean, daily
              </p>
            </div>

            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-100/90">Username</span>
                <div className="relative mt-1.5">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-100/70" />
                  <input
                    type="text"
                    autoComplete="username"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full rounded-xl border border-white/30 bg-white/10 pl-10 pr-4 py-3 text-white placeholder-white/50 outline-none transition focus:border-cyan-300 focus:bg-white/15 focus:ring-2 focus:ring-cyan-300/40"
                    placeholder="Enter username"
                  />
                </div>
              </label>

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-100/90">Password</span>
                <div className="relative mt-1.5">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-cyan-100/70" />
                  <input
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-white/30 bg-white/10 pl-10 pr-4 py-3 text-white placeholder-white/50 outline-none transition focus:border-cyan-300 focus:bg-white/15 focus:ring-2 focus:ring-cyan-300/40"
                    placeholder="Enter password"
                  />
                </div>
              </label>

              {error && (
                <div className="rounded-lg border border-red-300/40 bg-red-500/20 px-3 py-2 text-sm text-red-50">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group relative w-full overflow-hidden rounded-xl ocean-gradient py-3 font-semibold text-white shadow-lg shadow-cyan-900/40 transition hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70"
              >
                <span className="relative z-10">{loading ? "Signing in..." : "Sign In"}</span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/30 to-white/0 transition-transform duration-700 group-hover:translate-x-full" />
              </button>
            </form>

            <p className="mt-6 text-center text-[11px] text-cyan-100/70">
              Protected area. Authorized staff only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
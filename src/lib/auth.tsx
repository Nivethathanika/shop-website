import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const STORAGE_KEY = "afs_auth_v1";

type AuthState = {
  isAuthenticated: boolean;
  username: string | null;
  login: (u: string, p: string) => { ok: boolean; error?: string };
  logout: () => void;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v) setUsername(v);
    } catch {}
  }, []);

  const login: AuthState["login"] = (u, p) => {
    if (u === "admin" && p === "admin123") {
      try { localStorage.setItem(STORAGE_KEY, u); } catch {}
      setUsername(u);
      return { ok: true };
    }
    return { ok: false, error: "Invalid username or password" };
  };

  const logout = () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!username, username, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function isAuthenticatedClient(): boolean {
  if (typeof window === "undefined") return false;
  try { return !!localStorage.getItem(STORAGE_KEY); } catch { return false; }
}
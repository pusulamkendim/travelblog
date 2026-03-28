"use client";

import { ThemeProvider, useTheme } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/i18n";
import Navbar from "@/components/Navbar";
import { useState, useEffect } from "react";

function AdminAuth({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("admin_password");
    if (stored) {
      setAuthed(true);
    }
    setChecking(false);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    // Verify password by making a test API call
    const res = await fetch("/api/travels", {
      method: "GET",
    });
    if (res.ok) {
      // Test auth with a dummy call
      sessionStorage.setItem("admin_password", password);
      setAuthed(true);
    } else {
      setError("Bir hata olustu");
    }
  };

  // Simple client-side check - real auth happens in API calls
  const handleSimpleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim()) {
      sessionStorage.setItem("admin_password", password);
      setAuthed(true);
    } else {
      setError("Sifre giriniz");
    }
  };

  if (checking) return null;

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <form onSubmit={handleSimpleLogin} className="bg-card border border-card-border rounded-2xl p-8 w-full max-w-sm space-y-4">
          <h1 className="text-2xl font-heading text-foreground text-center">Admin Panel</h1>
          <p className="text-sm text-muted text-center">Devam etmek icin sifrenizi girin</p>
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Sifre"
            className="w-full px-4 py-2 rounded-lg bg-background border border-card-border text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-cta hover:bg-cta-hover text-white font-medium transition-colors cursor-pointer"
          >
            Giris Yap
          </button>
        </form>
      </div>
    );
  }

  return <>{children}</>;
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const { isDark, toggle } = useTheme();

  return (
    <>
      <Navbar isDark={isDark} onToggleTheme={toggle} />
      <main className="pt-24 pb-12 px-4 sm:px-8 max-w-6xl mx-auto">
        {children}
      </main>
    </>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AdminAuth>
          <AdminShell>{children}</AdminShell>
        </AdminAuth>
      </LanguageProvider>
    </ThemeProvider>
  );
}

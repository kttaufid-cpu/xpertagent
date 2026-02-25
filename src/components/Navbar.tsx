import { useState, useEffect, useRef } from "react";
import { useStore } from "@/lib/store";
import { t, languages } from "@/lib/i18n";
import type { Language } from "@/lib/i18n";
import { Zap, Moon, Sun, ChevronDown, Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme, language, setLanguage, currentRoute, setRoute, user } = useStore();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => { if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false); };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    if (currentRoute !== "landing") { setRoute("landing"); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 100); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: t("nav_features", language), action: () => scrollTo("features") },
    { label: t("nav_pricing", language), action: () => scrollTo("pricing") },
    { label: t("nav_about", language), action: () => scrollTo("about") },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "var(--color-glass)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--color-border)" : "1px solid transparent",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-[64px]">
          {/* Logo */}
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--color-primary)" }}>
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight">XpertAgent</span>
          </button>

          {/* Center Nav — plain text links like qode */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={link.action}
                className="text-[14px] font-medium cursor-pointer transition-colors"
                style={{ color: "var(--color-text-secondary)" }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--color-foreground)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--color-text-secondary)"}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Language */}
            <div className="relative hidden sm:block" ref={langRef}>
              <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1 px-2 py-1.5 text-[13px] font-medium cursor-pointer transition-colors" style={{ color: "var(--color-text-secondary)" }}>
                <span>{languages[language].flag}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${langOpen ? "rotate-180" : ""}`} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 rounded-xl py-1.5 min-w-[170px] z-50 animate-scale-in" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)", boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}>
                  {(Object.keys(languages) as Language[]).map((lang) => (
                    <button key={lang} onClick={() => { setLanguage(lang); setLangOpen(false); }} className="w-full flex items-center gap-3 px-4 py-2 text-[13px] cursor-pointer transition-all" style={{ color: language === lang ? "var(--color-primary)" : "var(--color-text-secondary)", background: language === lang ? "var(--color-primary-dim)" : "transparent", fontWeight: language === lang ? 600 : 400 }} onMouseEnter={e => { if (language !== lang) e.currentTarget.style.background = "var(--color-surface)"; }} onMouseLeave={e => { if (language !== lang) e.currentTarget.style.background = "transparent"; }}>
                      <span>{languages[lang].flag}</span>
                      <span>{languages[lang].label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme */}
            <button onClick={toggleTheme} className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors" style={{ color: "var(--color-text-secondary)" }} onMouseEnter={e => e.currentTarget.style.color = "var(--color-foreground)"} onMouseLeave={e => e.currentTarget.style.color = "var(--color-text-secondary)"}>
              {theme === "dark" ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            {/* Auth buttons — qode style: "Log in" text + "Get a demo" solid button */}
            <div className="hidden lg:flex items-center gap-1 ml-2">
              {user ? (
                <button onClick={() => setRoute("dashboard")} className="flex items-center gap-2 px-5 py-2 rounded-full text-[14px] font-semibold cursor-pointer transition-all hover:opacity-90" style={{ background: "var(--color-primary)", color: "#fff" }}>
                  {t("nav_dashboard", language)} <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <>
                  <button onClick={() => setRoute("login")} className="px-4 py-2 text-[14px] font-medium cursor-pointer transition-colors" style={{ color: "var(--color-text-secondary)" }} onMouseEnter={e => e.currentTarget.style.color = "var(--color-foreground)"} onMouseLeave={e => e.currentTarget.style.color = "var(--color-text-secondary)"}>{t("nav_login", language)}</button>
                  <button onClick={() => setRoute("register")} className="flex items-center gap-2 px-5 py-2 rounded-full text-[14px] font-semibold cursor-pointer transition-all hover:opacity-90" style={{ background: "var(--color-primary)", color: "#fff" }}>
                    {t("nav_register", language)}
                  </button>
                </>
              )}
            </div>

            {/* Mobile */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer" style={{ color: "var(--color-text-secondary)" }}>
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden animate-fade-in" style={{ background: "var(--color-background)", borderTop: "1px solid var(--color-border)" }}>
          <div className="px-6 py-6 space-y-1">
            {navLinks.map((link) => (
              <button key={link.label} onClick={link.action} className="block w-full text-left px-4 py-3 rounded-xl text-[15px] font-medium cursor-pointer transition-colors" style={{ color: "var(--color-text-secondary)" }} onMouseEnter={e => e.currentTarget.style.color = "var(--color-foreground)"} onMouseLeave={e => e.currentTarget.style.color = "var(--color-text-secondary)"}>{link.label}</button>
            ))}
            <div className="pt-4 mt-3 space-y-2" style={{ borderTop: "1px solid var(--color-border)" }}>
              {user ? (
                <button onClick={() => { setRoute("dashboard"); setMobileOpen(false); }} className="block w-full text-center py-3 rounded-full text-[14px] font-semibold cursor-pointer" style={{ background: "var(--color-primary)", color: "#fff" }}>{t("nav_dashboard", language)}</button>
              ) : (
                <>
                  <button onClick={() => { setRoute("login"); setMobileOpen(false); }} className="block w-full text-center py-3 rounded-full text-[14px] font-medium cursor-pointer" style={{ color: "var(--color-foreground)", border: "1px solid var(--color-border)" }}>{t("nav_login", language)}</button>
                  <button onClick={() => { setRoute("register"); setMobileOpen(false); }} className="block w-full text-center py-3 rounded-full text-[14px] font-semibold cursor-pointer" style={{ background: "var(--color-primary)", color: "#fff" }}>{t("nav_register", language)}</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

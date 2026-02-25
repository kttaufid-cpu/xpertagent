import { useState } from "react";
import { useStore } from "@/lib/store";
import { t, languages } from "@/lib/i18n";
import type { Language } from "@/lib/i18n";
import {
  LayoutDashboard, MessageSquare, ListTodo, Bot, Wrench, Activity, Settings,
  ChevronLeft, ChevronRight, Zap, Moon, Sun, Globe, LogOut, Crown, ChevronDown,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "chat", label: "Agent Chat", icon: MessageSquare },
  { id: "tasks", label: "Tasks", icon: ListTodo },
  { id: "agents", label: "Agents", icon: Bot },
  { id: "tools", label: "Tools", icon: Wrench },
  { id: "logs", label: "Logs", icon: Activity },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const { activePage, setActivePage, sidebarOpen, toggleSidebar, agents, user, logout, theme, toggleTheme, language, setLanguage } = useStore();
  const runningAgents = agents.filter((a) => a.status === "running").length;
  const [langOpen, setLangOpen] = useState(false);

  const planColors: Record<string, string> = { free: "var(--color-muted)", silver: "var(--color-text-secondary)", gold: "var(--color-warning)" };

  return (
    <aside
      className="fixed left-0 top-0 h-full z-50 flex flex-col transition-all duration-300"
      style={{
        width: sidebarOpen ? 240 : 64,
        background: "var(--color-background)",
        borderRight: "1px solid var(--color-border)",
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-[64px] flex-shrink-0">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--color-primary)" }}>
          <Zap className="w-4 h-4 text-white" />
        </div>
        {sidebarOpen && <span className="text-[15px] font-bold tracking-tight">XpertAgent</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 px-2.5 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all cursor-pointer"
              style={{
                background: isActive ? "var(--color-primary-dim)" : "transparent",
                color: isActive ? "var(--color-primary)" : "var(--color-text-secondary)",
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "var(--color-surface)"; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
              title={!sidebarOpen ? item.label : undefined}
            >
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="px-2.5 pb-3 space-y-2 flex-shrink-0" style={{ borderTop: "1px solid var(--color-border)", paddingTop: "12px" }}>
        {/* Agent Status */}
        {sidebarOpen && (
          <div className="flex items-center gap-2 px-2 text-[11px] font-medium" style={{ color: "var(--color-muted)" }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: runningAgents > 0 ? "var(--color-success)" : "var(--color-muted)" }} />
            <span>{runningAgents > 0 ? `${runningAgents} agent(s) active` : "All agents idle"}</span>
          </div>
        )}

        {/* Theme + Language Row */}
        <div className="flex gap-1.5" style={{ flexDirection: sidebarOpen ? "row" : "column", alignItems: sidebarOpen ? "stretch" : "center" }}>
          <button onClick={toggleTheme} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-[12px] font-medium cursor-pointer transition-colors" style={{ color: "var(--color-text-secondary)" }} onMouseEnter={e => e.currentTarget.style.background = "var(--color-surface)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
            {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            {sidebarOpen && <span>{theme === "dark" ? "Light" : "Dark"}</span>}
          </button>

          <div className="relative flex-1">
            <button onClick={() => setLangOpen(!langOpen)} className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-[12px] font-medium cursor-pointer transition-colors" style={{ color: "var(--color-text-secondary)" }} onMouseEnter={e => e.currentTarget.style.background = "var(--color-surface)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <Globe className="w-3.5 h-3.5" />
              {sidebarOpen && <><span>{languages[language].flag}</span><ChevronDown className="w-3 h-3" /></>}
            </button>
            {langOpen && (
              <div className="absolute bottom-full left-0 mb-1.5 rounded-xl py-1.5 min-w-[160px] z-50 animate-scale-in" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)", boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}>
                {(Object.keys(languages) as Language[]).map((lang) => (
                  <button key={lang} onClick={() => { setLanguage(lang); setLangOpen(false); }} className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[12px] cursor-pointer transition-all" style={{ color: language === lang ? "var(--color-primary)" : "var(--color-text-secondary)", background: language === lang ? "var(--color-primary-dim)" : "transparent", fontWeight: language === lang ? 600 : 400 }} onMouseEnter={e => { if (language !== lang) e.currentTarget.style.background = "var(--color-surface)"; }} onMouseLeave={e => { if (language !== lang) e.currentTarget.style.background = "transparent"; }}>
                    <span>{languages[lang].flag}</span><span>{languages[lang].label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* User + Plan + Logout */}
        {user && sidebarOpen && (
          <div className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl" style={{ background: "var(--color-surface)" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0" style={{ background: "var(--color-primary-dim)", color: "var(--color-primary)" }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold truncate">{user.name}</p>
              <p className="flex items-center gap-1 text-[10px] font-medium" style={{ color: planColors[user.plan] }}>
                <Crown className="w-2.5 h-2.5" /> {user.plan.charAt(0).toUpperCase() + user.plan.slice(1)}
              </p>
            </div>
            <button onClick={logout} className="p-1.5 rounded-lg cursor-pointer transition-colors" style={{ color: "var(--color-muted)" }} onMouseEnter={e => e.currentTarget.style.color = "var(--color-danger)"} onMouseLeave={e => e.currentTarget.style.color = "var(--color-muted)"} title={t("nav_logout", language)}>
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
        {user && !sidebarOpen && (
          <button onClick={logout} className="w-full flex items-center justify-center py-2 rounded-xl cursor-pointer transition-colors" style={{ color: "var(--color-muted)" }} onMouseEnter={e => e.currentTarget.style.color = "var(--color-danger)"} onMouseLeave={e => e.currentTarget.style.color = "var(--color-muted)"} title={t("nav_logout", language)}>
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full flex items-center justify-center transition cursor-pointer"
        style={{ background: "var(--color-card)", border: "1px solid var(--color-border)", color: "var(--color-text-secondary)" }}
      >
        {sidebarOpen ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
      </button>
    </aside>
  );
}

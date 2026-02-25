import { useEffect } from "react";
import { useStore } from "@/lib/store";
import Navbar from "@/components/Navbar";
import LandingPage from "@/components/LandingPage";
import AuthPage from "@/components/AuthPage";
import Sidebar from "@/components/Sidebar";
import DashboardPage from "@/components/DashboardPage";
import ChatPage from "@/components/ChatPage";
import TasksPage from "@/components/TasksPage";
import AgentsPage from "@/components/AgentsPage";
import ToolsPage from "@/components/ToolsPage";
import LogsPage from "@/components/LogsPage";
import SettingsPage from "@/components/SettingsPage";
const dashboardPages: Record<string, React.ComponentType> = {
  dashboard: DashboardPage,
  chat: ChatPage,
  tasks: TasksPage,
  agents: AgentsPage,
  tools: ToolsPage,
  logs: LogsPage,
  settings: SettingsPage,
};

export default function App() {
  const { theme, currentRoute, activePage, sidebarOpen, user } = useStore();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Dashboard (authenticated)
  if (currentRoute === "dashboard" && user) {
    const PageComponent = dashboardPages[activePage] || DashboardPage;
    return (
      <div className="min-h-screen" style={{ background: "var(--color-background)", color: "var(--color-foreground)" }}>
        <Sidebar />
        <main className="transition-all duration-300" style={{ marginLeft: sidebarOpen ? 240 : 64 }}>
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-6">
            <PageComponent />
          </div>
        </main>
      </div>
    );
  }

  // Auth pages
  if (currentRoute === "login") {
    return (
      <div style={{ background: "var(--color-background)", color: "var(--color-foreground)" }}>
        <Navbar />
        <AuthPage mode="login" />
      </div>
    );
  }

  if (currentRoute === "register") {
    return (
      <div style={{ background: "var(--color-background)", color: "var(--color-foreground)" }}>
        <Navbar />
        <AuthPage mode="register" />
      </div>
    );
  }

  // Landing page (default)
  return (
    <div style={{ background: "var(--color-background)", color: "var(--color-foreground)" }}>
      <Navbar />
      <LandingPage />
    </div>
  );
}

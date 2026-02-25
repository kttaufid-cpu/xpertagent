import { useStore } from "@/lib/store";
import { CheckCircle2, Clock, Bot, Wrench, TrendingUp, Activity, AlertCircle, Zap, MessageSquare, ArrowRight } from "lucide-react";
import { formatTimestamp } from "@/lib/utils";

export default function DashboardPage() {
  const { tasks, agents, tools, actionLogs, user, setActivePage } = useStore();

  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const activeAgents = agents.filter((a) => a.status === "running").length;
  const enabledTools = tools.filter((t) => t.enabled).length;
  const successRate = actionLogs.length > 0
    ? Math.round((actionLogs.filter((l) => l.status === "success").length / actionLogs.length) * 100)
    : 100;

  const stats = [
    { label: "Total Tasks", value: tasks.length, icon: Clock, color: "var(--color-primary)" },
    { label: "Completed", value: completedTasks, icon: CheckCircle2, color: "var(--color-success)" },
    { label: "Active Agents", value: `${activeAgents}/${agents.length}`, icon: Bot, color: "var(--color-secondary)" },
    { label: "Tools Enabled", value: `${enabledTools}/${tools.length}`, icon: Wrench, color: "var(--color-warning)" },
    { label: "Success Rate", value: `${successRate}%`, icon: TrendingUp, color: "var(--color-success)" },
    { label: "Total Actions", value: actionLogs.length, icon: Activity, color: "var(--color-primary)" },
  ];

  const statusColor = (status: string) => {
    if (status === "running" || status === "in_progress") return { bg: "var(--color-primary-dim)", text: "var(--color-primary)" };
    if (status === "completed") return { bg: "var(--color-success-dim)", text: "var(--color-success)" };
    if (status === "error" || status === "failed") return { bg: "var(--color-danger-dim)", text: "var(--color-danger)" };
    return { bg: "var(--color-surface-2)", text: "var(--color-muted)" };
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--color-primary)" }}>DASHBOARD</p>
          <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-[-0.02em]">
            {user ? `Welcome back, ${user.name.split(" ")[0]}` : "System Overview"}
          </h2>
          <p className="text-[14px] mt-1" style={{ color: "var(--color-text-secondary)" }}>XpertAgent system overview and performance metrics</p>
        </div>
        <button onClick={() => setActivePage("chat")} className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full text-[14px] font-semibold cursor-pointer transition-all hover:opacity-90" style={{ background: "var(--color-primary)", color: "#fff" }}>
          <MessageSquare className="w-4 h-4" /> New Task
        </button>
      </div>

      {/* Stats Grid — 3x2 on desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl p-6" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
              <div className="flex items-center justify-between mb-5">
                <p className="text-[12px] font-bold tracking-[0.1em] uppercase" style={{ color: "var(--color-muted)" }}>{stat.label}</p>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}12`, color: stat.color }}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[28px] font-extrabold tracking-tight leading-none">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Agent Status */}
        <div className="rounded-2xl p-6 sm:p-7" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[15px] font-bold flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--color-primary-dim)", color: "var(--color-primary)" }}>
                <Bot className="w-3.5 h-3.5" />
              </div>
              Agent Status
            </h3>
            <button onClick={() => setActivePage("agents")} className="text-[12px] font-semibold flex items-center gap-1 cursor-pointer transition-colors" style={{ color: "var(--color-primary)" }}>
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2.5">
            {agents.map((agent) => {
              const sc = statusColor(agent.status);
              return (
                <div key={agent.id} className="flex items-center justify-between p-4 rounded-xl" style={{ background: "var(--color-surface)" }}>
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-lg flex-shrink-0">{agent.icon}</span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold truncate">{agent.name}</p>
                      <p className="text-[11px] mt-0.5 truncate" style={{ color: "var(--color-muted)" }}>{agent.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0 ml-3">
                    <span className="text-[11px] font-medium hidden sm:inline" style={{ color: "var(--color-muted)" }}>{agent.tasksCompleted} done</span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold capitalize" style={{ background: sc.bg, color: sc.text }}>{agent.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="rounded-2xl p-6 sm:p-7" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[15px] font-bold flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--color-warning-dim)", color: "var(--color-warning)" }}>
                <Zap className="w-3.5 h-3.5" />
              </div>
              Recent Tasks
            </h3>
            <button onClick={() => setActivePage("tasks")} className="text-[12px] font-semibold flex items-center gap-1 cursor-pointer transition-colors" style={{ color: "var(--color-primary)" }}>
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: "var(--color-surface)" }}>
                <AlertCircle className="w-6 h-6" style={{ color: "var(--color-muted)" }} />
              </div>
              <p className="text-[15px] font-semibold" style={{ color: "var(--color-muted)" }}>No tasks yet</p>
              <p className="text-[13px] mt-1" style={{ color: "var(--color-muted)" }}>Start a conversation to create your first task</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {tasks.slice(0, 5).map((task) => {
                const sc = statusColor(task.status);
                return (
                  <div key={task.id} className="flex items-center justify-between p-4 rounded-xl" style={{ background: "var(--color-surface)" }}>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold truncate">{task.title}</p>
                      <p className="text-[11px] mt-0.5" style={{ color: "var(--color-muted)" }}>
                        {task.subtasks.filter((s) => s.status === "completed").length}/{task.subtasks.length} subtasks &middot; {formatTimestamp(task.createdAt)}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold ml-3 whitespace-nowrap capitalize" style={{ background: sc.bg, color: sc.text }}>{task.status.replace("_", " ")}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Actions */}
      <div className="rounded-2xl p-6 sm:p-7" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[15px] font-bold flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--color-secondary-dim)", color: "var(--color-secondary)" }}>
              <Activity className="w-3.5 h-3.5" />
            </div>
            Recent Actions
          </h3>
          <button onClick={() => setActivePage("logs")} className="text-[12px] font-semibold flex items-center gap-1 cursor-pointer transition-colors" style={{ color: "var(--color-primary)" }}>
            View all <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        {actionLogs.length === 0 ? (
          <p className="text-[14px] text-center py-10" style={{ color: "var(--color-muted)" }}>No actions logged yet</p>
        ) : (
          <div className="space-y-2">
            {actionLogs.slice(-6).reverse().map((log) => (
              <div key={log.id} className="flex items-center gap-3 p-3.5 rounded-xl text-[13px]" style={{ background: "var(--color-surface)" }}>
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: log.status === "success" ? "var(--color-success)" : log.status === "error" ? "var(--color-danger)" : "var(--color-warning)" }} />
                <span className="w-14 flex-shrink-0 font-medium" style={{ color: "var(--color-muted)" }}>{formatTimestamp(log.timestamp)}</span>
                <span className="font-medium truncate flex-1">{log.action}</span>
                {log.tool && <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold" style={{ color: "var(--color-primary)", background: "var(--color-primary-dim)" }}>{log.tool}</span>}
                <span className="text-[12px] flex-shrink-0" style={{ color: "var(--color-muted)" }}>{log.duration}ms</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

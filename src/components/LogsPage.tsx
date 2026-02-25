import { useStore } from "@/lib/store";
import { formatTimestamp } from "@/lib/utils";
import { Activity } from "lucide-react";

export default function LogsPage() {
  const { actionLogs, agents } = useStore();
  const getAgentName = (id: string) => agents.find((a) => a.id === id)?.name ?? id;

  const logStatusStyle = (status: string) => {
    if (status === "success") return { background: "var(--color-success-dim)", color: "var(--color-success)" };
    if (status === "error") return { background: "var(--color-danger-dim)", color: "var(--color-danger)" };
    return { background: "var(--color-warning-dim)", color: "var(--color-warning)" };
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--color-primary)" }}>ACTION LOGS</p>
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-[-0.02em]">Execution History</h2>
        <p className="text-[14px] mt-1" style={{ color: "var(--color-text-secondary)" }}>Complete history of all actions executed by agents</p>
      </div>

      {/* Status Legend */}
      <div className="flex gap-5 mb-6 flex-wrap">
        {[
          { label: "Success", color: "var(--color-success)", count: actionLogs.filter((l) => l.status === "success").length },
          { label: "Error", color: "var(--color-danger)", count: actionLogs.filter((l) => l.status === "error").length },
          { label: "Pending", color: "var(--color-warning)", count: actionLogs.filter((l) => l.status === "pending").length },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-[13px]">
            <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
            <span className="font-medium" style={{ color: "var(--color-text-secondary)" }}>{s.label}</span>
            <span className="font-bold">{s.count}</span>
          </div>
        ))}
      </div>

      {actionLogs.length === 0 ? (
        <div className="rounded-2xl p-16 text-center" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "var(--color-surface)" }}>
            <Activity className="w-6 h-6" style={{ color: "var(--color-muted)" }} />
          </div>
          <p className="text-[15px] font-semibold" style={{ color: "var(--color-muted)" }}>No actions logged yet</p>
          <p className="text-[13px] mt-1" style={{ color: "var(--color-muted)" }}>Actions will appear here as agents execute tasks</p>
        </div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <div className="grid grid-cols-[80px_100px_1fr_100px_80px_60px] gap-3 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em]" style={{ background: "var(--color-surface)", color: "var(--color-muted)", borderBottom: "1px solid var(--color-border)" }}>
            <span>Time</span><span>Agent</span><span>Action</span><span>Tool</span><span>Status</span><span className="text-right">Duration</span>
          </div>
          <div className="max-h-[600px] overflow-y-auto">
            {[...actionLogs].reverse().map((log) => {
              const ss = logStatusStyle(log.status);
              return (
                <div key={log.id} className="grid grid-cols-[80px_100px_1fr_100px_80px_60px] gap-3 px-5 py-3 text-[13px] transition-colors" style={{ borderBottom: "1px solid var(--color-border)" }} onMouseEnter={e => e.currentTarget.style.background = "var(--color-surface)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                  <span className="text-[12px]" style={{ color: "var(--color-muted)" }}>{formatTimestamp(log.timestamp)}</span>
                  <span className="font-semibold truncate text-[12px]">{getAgentName(log.agentId)}</span>
                  <span className="truncate text-[13px]">{log.action}</span>
                  <span>{log.tool ? <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ color: "var(--color-primary)", background: "var(--color-primary-dim)" }}>{log.tool}</span> : <span style={{ color: "var(--color-muted)" }}>—</span>}</span>
                  <span><span className="px-2 py-0.5 rounded-full text-[10px] font-bold capitalize" style={ss}>{log.status}</span></span>
                  <span className="text-right text-[12px]" style={{ color: "var(--color-muted)" }}>{log.duration}ms</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

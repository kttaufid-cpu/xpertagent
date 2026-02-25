import { useState } from "react";
import { useStore } from "@/lib/store";
import { CheckCircle2, Circle, Clock, AlertTriangle, UserCheck, ChevronDown, ChevronRight } from "lucide-react";
import { cn, formatTimestamp } from "@/lib/utils";
import type { TaskStatus } from "@/lib/types";

const statusIcons: Record<TaskStatus, typeof Circle> = {
  pending: Circle, in_progress: Clock, completed: CheckCircle2, failed: AlertTriangle, waiting_human: UserCheck,
};
const statusColors: Record<TaskStatus, string> = {
  pending: "var(--color-muted)", in_progress: "var(--color-primary)", completed: "var(--color-success)",
  failed: "var(--color-danger)", waiting_human: "var(--color-warning)",
};

export default function TasksPage() {
  const { tasks } = useStore();
  const [expandedTask, setExpandedTask] = useState<string | null>(null);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--color-primary)" }}>TASK MANAGER</p>
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-[-0.02em]">All Tasks</h2>
        <p className="text-[14px] mt-1" style={{ color: "var(--color-text-secondary)" }}>View and manage all tasks created by XpertAgent</p>
      </div>

      {/* Status Legend */}
      <div className="flex gap-5 mb-6 flex-wrap">
        {(["pending", "in_progress", "completed", "failed"] as TaskStatus[]).map((status) => (
          <div key={status} className="flex items-center gap-2 text-[13px]">
            <div className="w-2 h-2 rounded-full" style={{ background: statusColors[status] }} />
            <span className="capitalize font-medium" style={{ color: "var(--color-text-secondary)" }}>{status.replace("_", " ")}</span>
            <span className="font-bold">{tasks.filter((t) => t.status === status).length}</span>
          </div>
        ))}
      </div>

      {tasks.length === 0 ? (
        <div className="rounded-2xl p-16 text-center" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "var(--color-surface)" }}>
            <Circle className="w-6 h-6" style={{ color: "var(--color-muted)" }} />
          </div>
          <p className="text-[15px] font-semibold" style={{ color: "var(--color-muted)" }}>No tasks yet</p>
          <p className="text-[13px] mt-1" style={{ color: "var(--color-muted)" }}>Go to Agent Chat and describe a task to get started</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => {
            const StatusIcon = statusIcons[task.status];
            const isExpanded = expandedTask === task.id;
            const completedSubs = task.subtasks.filter((s) => s.status === "completed").length;
            const progress = task.subtasks.length > 0 ? (completedSubs / task.subtasks.length) * 100 : 0;

            return (
              <div key={task.id} className="rounded-2xl overflow-hidden transition-all" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
                <button onClick={() => setExpandedTask(isExpanded ? null : task.id)} className="w-full flex items-center gap-3 p-5 text-left cursor-pointer">
                  <div style={{ color: statusColors[task.status] }}><StatusIcon className="w-5 h-5" /></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold truncate">{task.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[12px]" style={{ color: "var(--color-muted)" }}>{completedSubs}/{task.subtasks.length} subtasks</span>
                      <span className="text-[12px]" style={{ color: "var(--color-muted)" }}>{formatTimestamp(task.createdAt)}</span>
                    </div>
                  </div>
                  <div className="w-28 h-1.5 rounded-full overflow-hidden hidden sm:block" style={{ background: "var(--color-surface-2)" }}>
                    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${progress}%`, background: statusColors[task.status] }} />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold capitalize" style={{ background: `${statusColors[task.status]}18`, color: statusColors[task.status] }}>
                    {task.status.replace("_", " ")}
                  </span>
                  {isExpanded ? <ChevronDown className="w-4 h-4" style={{ color: "var(--color-muted)" }} /> : <ChevronRight className="w-4 h-4" style={{ color: "var(--color-muted)" }} />}
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 space-y-5 animate-fade-in" style={{ borderTop: "1px solid var(--color-border)", paddingTop: "20px" }}>
                    <p className="text-[13px] leading-[1.7]" style={{ color: "var(--color-text-secondary)" }}>{task.description}</p>
                    {task.milestones.length > 0 && (
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.1em] uppercase mb-3" style={{ color: "var(--color-muted)" }}>Milestones</p>
                        <div className="flex gap-2 flex-wrap">
                          {task.milestones.map((m) => (
                            <div key={m.id} className={cn("px-3 py-1.5 rounded-full text-[11px] font-semibold")}
                              style={m.completed
                                ? { background: "var(--color-success-dim)", color: "var(--color-success)" }
                                : { background: "var(--color-surface)", color: "var(--color-muted)", border: "1px solid var(--color-border)" }
                              }>{m.completed ? "✓" : "○"} {m.title}</div>
                          ))}
                        </div>
                      </div>
                    )}
                    {task.subtasks.length > 0 && (
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.1em] uppercase mb-3" style={{ color: "var(--color-muted)" }}>Subtasks</p>
                        <div className="space-y-2">
                          {task.subtasks.map((subtask, i) => {
                            const SubIcon = statusIcons[subtask.status];
                            return (
                              <div key={subtask.id} className="flex items-center gap-3 p-3.5 rounded-xl text-[13px]" style={{ background: "var(--color-surface)" }}>
                                <span className="w-5 text-right text-[12px] font-medium" style={{ color: "var(--color-muted)" }}>{i + 1}</span>
                                <div style={{ color: statusColors[subtask.status] }}><SubIcon className="w-4 h-4" /></div>
                                <span className="flex-1 font-medium">{subtask.title}</span>
                                {subtask.tool && <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ color: "var(--color-primary)", background: "var(--color-primary-dim)" }}>{subtask.tool}</span>}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

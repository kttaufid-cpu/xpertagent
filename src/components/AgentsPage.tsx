import { useState } from "react";
import { useStore } from "@/lib/store";
import { Plus, X } from "lucide-react";

export default function AgentsPage() {
  const { agents, addAgent } = useStore();
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCaps, setNewCaps] = useState("");

  const handleAdd = () => {
    if (!newName.trim()) return;
    addAgent(newName.trim(), newDesc.trim(), newCaps.split(",").map((c) => c.trim()).filter(Boolean));
    setNewName(""); setNewDesc(""); setNewCaps(""); setShowAdd(false);
  };

  const statusStyle = (status: string) => {
    if (status === "running") return { background: "var(--color-success-dim)", color: "var(--color-success)" };
    if (status === "error") return { background: "var(--color-danger-dim)", color: "var(--color-danger)" };
    return { background: "var(--color-surface-2)", color: "var(--color-muted)" };
  };

  const inputStyle = { background: "var(--color-surface)", border: "1px solid var(--color-border)", color: "var(--color-foreground)" };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--color-primary)" }}>AGENTS</p>
          <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-[-0.02em]">AI Agent Fleet</h2>
          <p className="text-[14px] mt-1" style={{ color: "var(--color-text-secondary)" }}>Manage and monitor all AI agents in the system</p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} className="flex items-center gap-2 px-6 py-2.5 rounded-full text-[14px] font-semibold transition-all hover:opacity-90 cursor-pointer" style={{ background: "var(--color-primary)", color: "#fff" }}>
          {showAdd ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showAdd ? "Cancel" : "Add Agent"}
        </button>
      </div>

      {showAdd && (
        <div className="rounded-2xl p-6 sm:p-7 animate-fade-in space-y-4 mb-6" style={{ background: "var(--color-card)", border: "2px solid var(--color-primary)" }}>
          <p className="text-[11px] font-bold tracking-[0.1em] uppercase" style={{ color: "var(--color-primary)" }}>CREATE NEW AGENT</p>
          <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Agent name" className="w-full rounded-xl px-4 py-3 text-[14px] outline-none" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"} />
          <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Description" className="w-full rounded-xl px-4 py-3 text-[14px] outline-none" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"} />
          <input value={newCaps} onChange={(e) => setNewCaps(e.target.value)} placeholder="Capabilities (comma-separated)" className="w-full rounded-xl px-4 py-3 text-[14px] outline-none" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"} />
          <button onClick={handleAdd} disabled={!newName.trim()} className="px-6 py-2.5 rounded-full text-[14px] font-semibold transition-all disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed hover:opacity-90" style={{ background: "var(--color-primary)", color: "#fff" }}>Create Agent</button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {agents.map((agent) => {
          const ss = statusStyle(agent.status);
          return (
            <div key={agent.id} className="rounded-2xl p-6 transition-all" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{agent.icon}</span>
                  <div>
                    <h3 className="text-[15px] font-bold">{agent.name}</h3>
                    <p className="text-[12px] mt-0.5" style={{ color: "var(--color-muted)" }}>{agent.description}</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold capitalize" style={ss}>{agent.status}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {agent.capabilities.map((cap) => (
                  <span key={cap} className="px-2.5 py-1 rounded-full text-[10px] font-semibold" style={{ background: "var(--color-surface)", color: "var(--color-text-secondary)", border: "1px solid var(--color-border)" }}>{cap}</span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid var(--color-border)" }}>
                <span className="text-[12px]" style={{ color: "var(--color-muted)" }}>Tasks completed: <strong style={{ color: "var(--color-foreground)" }}>{agent.tasksCompleted}</strong></span>
                <span className="text-[11px]" style={{ color: "var(--color-muted)" }}>{agent.createdAt.toLocaleDateString()}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { useStore } from "@/lib/store";
import type { ToolCategory } from "@/lib/types";

const categoryColors: Record<ToolCategory, string> = {
  web: "var(--color-secondary)", code: "var(--color-primary)", file: "var(--color-warning)",
  data: "var(--color-success)", communication: "var(--color-danger)", custom: "var(--color-muted)",
};

export default function ToolsPage() {
  const { tools, toggleTool } = useStore();
  const categories = Array.from(new Set(tools.map((t) => t.category)));

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--color-primary)" }}>TOOLS</p>
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-[-0.02em]">Tool Configuration</h2>
        <p className="text-[14px] mt-1" style={{ color: "var(--color-text-secondary)" }}>Enable or disable tools available to the Actor agent</p>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2.5 flex-wrap mb-6">
        {categories.map((cat) => {
          const count = tools.filter((t) => t.category === cat).length;
          const enabled = tools.filter((t) => t.category === cat && t.enabled).length;
          return (
            <div key={cat} className="px-4 py-2 rounded-full text-[12px] font-semibold" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)", color: categoryColors[cat] }}>
              <span className="capitalize">{cat}</span> <span style={{ color: "var(--color-muted)" }}>{enabled}/{count}</span>
            </div>
          );
        })}
      </div>

      {/* Tool Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tools.map((tool) => (
          <div key={tool.id} className="rounded-2xl p-5 sm:p-6 transition-all" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)", opacity: tool.enabled ? 1 : 0.5 }}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-xl">{tool.icon}</span>
                <div>
                  <h3 className="text-[14px] font-bold">{tool.name}</h3>
                  <p className="text-[12px] mt-0.5" style={{ color: "var(--color-muted)" }}>{tool.description}</p>
                </div>
              </div>
              <button onClick={() => toggleTool(tool.id)} className="w-11 h-6 rounded-full transition-all cursor-pointer relative flex-shrink-0 ml-3" style={{ background: tool.enabled ? "var(--color-primary)" : "var(--color-surface-2)" }}>
                <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all" style={{ left: tool.enabled ? "22px" : "2px" }} />
              </button>
            </div>
            <div className="flex items-center gap-2 mt-4 mb-3">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold capitalize" style={{ background: `${categoryColors[tool.category]}15`, color: categoryColors[tool.category] }}>{tool.category}</span>
              <span className="text-[11px] font-medium" style={{ color: "var(--color-muted)" }}>{tool.parameters.length} param{tool.parameters.length !== 1 ? "s" : ""}</span>
            </div>
            <div className="space-y-1.5">
              {tool.parameters.map((param) => (
                <div key={param.name} className="flex items-center gap-2 text-[11px]">
                  <code className="px-1.5 py-0.5 rounded-md font-mono text-[10px]" style={{ color: "var(--color-primary)", background: "var(--color-primary-dim)" }}>{param.name}</code>
                  <span style={{ color: "var(--color-muted)" }}>{param.type}</span>
                  {param.required && <span className="font-semibold" style={{ color: "var(--color-danger)" }}>required</span>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

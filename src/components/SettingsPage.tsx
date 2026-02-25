import { useState } from "react";
import { Shield, Key, Globe, Save, Box } from "lucide-react";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");
  const [dockerImage, setDockerImage] = useState("xpertagent/sandbox:latest");
  const [maxConcurrent, setMaxConcurrent] = useState("3");
  const [timeout, setTimeout_] = useState("300");
  const [saved, setSaved] = useState(false);
  const [internetAccess, setInternetAccess] = useState(true);
  const [humanLoop, setHumanLoop] = useState(true);

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const inputStyle = { background: "var(--color-surface)", border: "1px solid var(--color-border)", color: "var(--color-foreground)" };

  const Toggle = ({ on, toggle }: { on: boolean; toggle: () => void }) => (
    <button onClick={toggle} className="w-11 h-6 rounded-full relative cursor-pointer transition-all flex-shrink-0" style={{ background: on ? "var(--color-primary)" : "var(--color-surface-2)" }}>
      <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all" style={{ left: on ? "22px" : "2px" }} />
    </button>
  );

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--color-primary)" }}>SETTINGS</p>
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-[-0.02em]">System Configuration</h2>
        <p className="text-[14px] mt-1" style={{ color: "var(--color-text-secondary)" }}>Configure XpertAgent system preferences and security</p>
      </div>

      <div className="space-y-5">
        {/* API Configuration */}
        <div className="rounded-2xl p-6 sm:p-7 space-y-5" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <h3 className="text-[14px] font-bold flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--color-primary-dim)", color: "var(--color-primary)" }}>
              <Key className="w-3.5 h-3.5" />
            </div>
            API Configuration
          </h3>
          <div>
            <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>AI Model API Key</label>
            <input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-..." className="w-full rounded-xl px-4 py-3 text-[14px] outline-none" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"} />
            <p className="text-[11px] mt-1.5" style={{ color: "var(--color-muted)" }}>Your API key for the AI model provider (OpenAI, Anthropic, etc.)</p>
          </div>
          <div>
            <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>Base URL (optional)</label>
            <input placeholder="https://api.openai.com/v1" className="w-full rounded-xl px-4 py-3 text-[14px] outline-none" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"} />
          </div>
        </div>

        {/* Safety & Sandbox */}
        <div className="rounded-2xl p-6 sm:p-7 space-y-5" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <h3 className="text-[14px] font-bold flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--color-success-dim)", color: "var(--color-success)" }}>
              <Shield className="w-3.5 h-3.5" />
            </div>
            Safety &amp; Sandbox
          </h3>
          <div>
            <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>Docker Image</label>
            <input value={dockerImage} onChange={(e) => setDockerImage(e.target.value)} className="w-full rounded-xl px-4 py-3 text-[14px] outline-none" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"} />
            <p className="text-[11px] mt-1.5" style={{ color: "var(--color-muted)" }}>All code execution runs inside this Docker container</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>Max Concurrent Tasks</label>
              <input type="number" value={maxConcurrent} onChange={(e) => setMaxConcurrent(e.target.value)} className="w-full rounded-xl px-4 py-3 text-[14px] outline-none" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"} />
            </div>
            <div>
              <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>Timeout (seconds)</label>
              <input type="number" value={timeout} onChange={(e) => setTimeout_(e.target.value)} className="w-full rounded-xl px-4 py-3 text-[14px] outline-none" style={inputStyle} onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"} />
            </div>
          </div>
        </div>

        {/* Network & Access */}
        <div className="rounded-2xl p-6 sm:p-7 space-y-5" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <h3 className="text-[14px] font-bold flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--color-secondary-dim)", color: "var(--color-secondary)" }}>
              <Globe className="w-3.5 h-3.5" />
            </div>
            Network &amp; Access
          </h3>
          <div className="flex items-center justify-between py-1">
            <div>
              <p className="text-[14px] font-semibold">Allow Internet Access</p>
              <p className="text-[12px] mt-0.5" style={{ color: "var(--color-muted)" }}>Allow agents to browse the internet and call APIs</p>
            </div>
            <Toggle on={internetAccess} toggle={() => setInternetAccess(!internetAccess)} />
          </div>
          <div className="flex items-center justify-between py-1" style={{ borderTop: "1px solid var(--color-border)", paddingTop: "20px" }}>
            <div>
              <p className="text-[14px] font-semibold">Human-in-the-Loop</p>
              <p className="text-[12px] mt-0.5" style={{ color: "var(--color-muted)" }}>Require approval for destructive or external actions</p>
            </div>
            <Toggle on={humanLoop} toggle={() => setHumanLoop(!humanLoop)} />
          </div>
        </div>

        {/* Docker Status */}
        <div className="rounded-2xl p-6 sm:p-7 space-y-4" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          <h3 className="text-[14px] font-bold flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--color-warning-dim)", color: "var(--color-warning)" }}>
              <Box className="w-3.5 h-3.5" />
            </div>
            Docker Container Status
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Status", value: "Ready", color: "var(--color-success)" },
              { label: "Image", value: dockerImage },
              { label: "Memory Limit", value: "512 MB" },
              { label: "CPU Limit", value: "1 core" },
            ].map((item) => (
              <div key={item.label} className="rounded-xl p-4" style={{ background: "var(--color-surface)" }}>
                <span className="text-[11px] font-bold tracking-[0.05em] uppercase" style={{ color: "var(--color-muted)" }}>{item.label}</span>
                <p className="text-[14px] font-semibold mt-1 truncate" style={{ color: item.color || "var(--color-foreground)" }}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <button onClick={handleSave} className="flex items-center gap-2 px-7 py-3 rounded-full text-[14px] font-semibold transition-all hover:opacity-90 cursor-pointer" style={{ background: "var(--color-primary)", color: "#fff" }}>
          <Save className="w-4 h-4" />
          {saved ? "Saved!" : "Save Settings"}
        </button>
      </div>
    </div>
  );
}

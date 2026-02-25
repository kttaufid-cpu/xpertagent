import { useState, useRef, useEffect } from "react";
import { useStore } from "@/lib/store";
import { Send, Bot, User, Cpu, Brain, Cog, Hammer } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MessageRole } from "@/lib/types";

const roleConfig: Record<MessageRole, { icon: typeof Bot; label: string; color: string }> = {
  user: { icon: User, label: "You", color: "var(--color-primary)" },
  agent: { icon: Bot, label: "XpertAgent", color: "var(--color-success)" },
  system: { icon: Cog, label: "System", color: "var(--color-muted)" },
  dispatcher: { icon: Cpu, label: "Dispatcher", color: "var(--color-secondary)" },
  planner: { icon: Brain, label: "Planner", color: "var(--color-warning)" },
  actor: { icon: Hammer, label: "Actor", color: "var(--color-primary-hover)" },
};

export default function ChatPage() {
  const { messages, processUserInput, isProcessing } = useStore();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;
    const msg = input.trim();
    setInput("");
    await processUserInput(msg);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="animate-fade-in flex flex-col h-[calc(100vh-48px)]">
      {/* Header */}
      <div className="mb-5 flex-shrink-0">
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color: "var(--color-primary)" }}>AGENT CHAT</p>
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-[-0.02em]">Multi-Agent Workspace</h2>
        <p className="text-[14px] mt-1" style={{ color: "var(--color-text-secondary)" }}>Describe any task and watch the agents collaborate in real-time</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto rounded-2xl p-5 sm:p-6 space-y-4" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: "var(--color-primary-dim)" }}>
              <Bot className="w-6 h-6" style={{ color: "var(--color-primary)" }} />
            </div>
            <p className="text-[16px] font-bold mb-1">Start a conversation</p>
            <p className="text-[13px] max-w-[300px]" style={{ color: "var(--color-muted)" }}>Describe what you need and the agents will plan, execute, and report back</p>
          </div>
        )}
        {messages.map((msg) => {
          const config = roleConfig[msg.role];
          const Icon = config.icon;
          const isUser = msg.role === "user";
          return (
            <div key={msg.id} className={cn("flex gap-3 animate-fade-in", isUser && "flex-row-reverse")}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${config.color}15`, color: config.color }}>
                <Icon className="w-4 h-4" />
              </div>
              <div className={cn("max-w-[75%]", isUser && "text-right")}>
                <div className="flex items-center gap-2 mb-1.5" style={isUser ? { justifyContent: "flex-end" } : {}}>
                  <span className="text-[11px] font-bold" style={{ color: config.color }}>{config.label}</span>
                  <span className="text-[10px]" style={{ color: "var(--color-muted)" }}>
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
                <div
                  className={cn("px-4 py-3 rounded-2xl text-[14px] leading-[1.65] whitespace-pre-wrap", isUser ? "rounded-tr-md" : "rounded-tl-md")}
                  style={isUser ? { background: "var(--color-primary)", color: "#fff" } : { background: "var(--color-surface)", border: "1px solid var(--color-border)" }}
                >
                  {msg.content}
                </div>
              </div>
            </div>
          );
        })}

        {isProcessing && (
          <div className="flex gap-3 animate-fade-in">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "var(--color-primary-dim)" }}>
              <Bot className="w-4 h-4" style={{ color: "var(--color-primary)" }} />
            </div>
            <div className="px-4 py-3.5 rounded-2xl rounded-tl-md" style={{ background: "var(--color-surface)", border: "1px solid var(--color-border)" }}>
              <div className="flex gap-1.5">
                <div className="typing-dot w-2 h-2 rounded-full" style={{ background: "var(--color-primary)" }} />
                <div className="typing-dot w-2 h-2 rounded-full" style={{ background: "var(--color-primary)" }} />
                <div className="typing-dot w-2 h-2 rounded-full" style={{ background: "var(--color-primary)" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="mt-4 relative flex-shrink-0">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isProcessing ? "Agent is working..." : "Describe a task for XpertAgent..."}
          disabled={isProcessing}
          rows={1}
          className="w-full rounded-2xl px-5 py-4 pr-14 text-[14px] outline-none resize-none disabled:opacity-50"
          style={{ background: "var(--color-card)", border: "1px solid var(--color-border)", color: "var(--color-foreground)" }}
          onFocus={e => e.currentTarget.style.borderColor = "var(--color-primary)"}
          onBlur={e => e.currentTarget.style.borderColor = "var(--color-border)"}
        />
        <button
          type="submit"
          disabled={!input.trim() || isProcessing}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl flex items-center justify-center disabled:opacity-30 transition cursor-pointer disabled:cursor-not-allowed"
          style={{ background: "var(--color-primary)" }}
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </form>
    </div>
  );
}

import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import {
  Zap, Shield, Puzzle, Users, Wrench, Activity,
  ArrowRight, Cpu, Brain, Hammer, CheckCircle2,
  Star, Quote, Lock, BarChart3, Globe,
} from "lucide-react";

export default function LandingPage() {
  const { language, setRoute } = useStore();

  const features = [
    { icon: Zap, title: t("feat_autonomy_title", language), desc: t("feat_autonomy_desc", language) },
    { icon: Shield, title: t("feat_safety_title", language), desc: t("feat_safety_desc", language) },
    { icon: Puzzle, title: t("feat_extend_title", language), desc: t("feat_extend_desc", language) },
    { icon: Users, title: t("feat_collab_title", language), desc: t("feat_collab_desc", language) },
    { icon: Wrench, title: t("feat_tools_title", language), desc: t("feat_tools_desc", language) },
    { icon: Activity, title: t("feat_monitor_title", language), desc: t("feat_monitor_desc", language) },
  ];

  const pillars = [
    { num: "01", title: t("how_step1_title", language), desc: t("how_step1_desc", language), icon: Cpu },
    { num: "02", title: t("how_step2_title", language), desc: t("how_step2_desc", language), icon: Brain },
    { num: "03", title: t("how_step3_title", language), desc: t("how_step3_desc", language), icon: Hammer },
  ];

  const stats = [
    { value: "56+", label: t("stats_agents", language) },
    { value: "10K+", label: t("stats_tasks", language) },
    { value: "99.9%", label: t("stats_uptime", language) },
    { value: "2K+", label: t("stats_users", language) },
  ];

  const testimonials = [
    { name: "Sarah Chen", role: "CTO, TechFlow", text: "XpertAgent completely transformed how our team handles repetitive tasks. The Dispatcher-Planner-Actor architecture is brilliant.", avatar: "SC" },
    { name: "Marcus Rivera", role: "Lead Developer, Nexus", text: "The Docker sandbox gives us confidence to let agents execute code autonomously. Safety and power combined.", avatar: "MR" },
    { name: "Aisha Patel", role: "Product Manager, Skyline", text: "Multi-language support and the beautiful UI made adoption across our global team incredibly smooth.", avatar: "AP" },
  ];

  const freeFeatures = ["1 " + t("pricing_feature_agents", language), "10 " + t("pricing_feature_tasks", language), "3 " + t("pricing_feature_tools", language), t("pricing_feature_logs", language) + " (7 days)", t("pricing_feature_support", language)];
  const silverFeatures = ["3 " + t("pricing_feature_agents", language), "100 " + t("pricing_feature_tasks", language), "6 " + t("pricing_feature_tools", language), t("pricing_feature_logs", language) + " (30 days)", t("pricing_feature_docker", language), t("pricing_feature_api", language), t("pricing_feature_support", language)];
  const goldFeatures = [t("pricing_feature_unlimited", language) + " " + t("pricing_feature_agents", language), t("pricing_feature_unlimited", language) + " " + t("pricing_feature_tasks", language), t("pricing_feature_unlimited", language) + " " + t("pricing_feature_tools", language), t("pricing_feature_logs", language) + " (" + t("pricing_feature_unlimited", language) + ")", t("pricing_feature_docker", language), t("pricing_feature_api", language), t("pricing_feature_priority", language), t("pricing_feature_custom", language)];

  const enterprise = [
    { icon: Globe, title: "Custom Agent Workflows", desc: "Fully configurable agent pipelines, custom tool integrations, and branded execution environments tailored to your organization" },
    { icon: BarChart3, title: "Analytics & Reports", desc: "Deep operational insights: task throughput, agent efficiency, tool utilization, and structured outputs for downstream systems" },
    { icon: Lock, title: "Security & Compliance", desc: "Full traceability across the pipeline: action logs, permission checks, sandbox isolation, and audit exports for compliance" },
    { icon: Users, title: "Team & Access Control", desc: "Unlimited seats, role-based permissions, team workspaces, and priority support via Email, Chat, and Slack" },
  ];

  return (
    <div>
      {/* ═══════════ HERO ═══════════ */}
      <section id="hero" className="pt-[160px] pb-[80px] sm:pt-[200px] sm:pb-[100px]">
        <div className="max-w-[900px] mx-auto px-6 sm:px-8 text-center">
          <h1 className="animate-fade-in-up text-[clamp(2.8rem,6.5vw,5rem)] font-extrabold tracking-[-0.035em] leading-[1.05] mb-7">
            {t("hero_title_1", language)}{" "}
            <span className="gradient-text">{t("hero_title_2", language)}</span>
          </h1>

          <p className="animate-fade-in-up stagger-1 max-w-[520px] mx-auto text-[17px] sm:text-[19px] leading-[1.7] mb-10" style={{ color: "var(--color-text-secondary)" }}>
            {t("hero_subtitle", language)}
          </p>

          <div className="animate-fade-in-up stagger-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => setRoute("register")} className="group flex items-center gap-2.5 px-8 py-3.5 rounded-full text-[16px] font-semibold cursor-pointer transition-all hover:opacity-90" style={{ background: "var(--color-primary)", color: "#fff" }}>
              {t("hero_cta_start", language)}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button onClick={() => setRoute("login")} className="px-8 py-3.5 rounded-full text-[16px] font-semibold cursor-pointer transition-all" style={{ color: "var(--color-text-secondary)", border: "1.5px solid var(--color-border)" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--color-primary)"; e.currentTarget.style.color = "var(--color-primary)"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--color-border)"; e.currentTarget.style.color = "var(--color-text-secondary)"; }}>
              {t("hero_cta_demo", language)}
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════ TRUST BAR ═══════════ */}
      <section className="pb-[80px] sm:pb-[100px]">
        <div className="max-w-[900px] mx-auto px-6 sm:px-8">
          <div className="animate-fade-in-up stagger-3 rounded-2xl px-8 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-8" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
            <div className="text-center sm:text-left">
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: "var(--color-muted)" }}>TRUSTED BY TEAMS WORLDWIDE</p>
            </div>
            <div className="flex items-center gap-10 sm:gap-14">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-[28px] sm:text-[32px] font-extrabold tracking-tight leading-none" style={{ color: "var(--color-primary)" }}>{stat.value}</p>
                  <p className="text-[11px] font-medium mt-1.5" style={{ color: "var(--color-muted)" }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PHILOSOPHY ═══════════ */}
      <section className="py-[80px] sm:py-[120px]" style={{ borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
        <div className="max-w-[800px] mx-auto px-6 sm:px-8 text-center">
          <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-10" style={{ color: "var(--color-primary)" }}>OUR PHILOSOPHY</p>
          <p className="text-[clamp(1.4rem,3.2vw,2.4rem)] font-bold tracking-[-0.02em] leading-[1.35]" style={{ color: "var(--color-text-secondary)" }}>
            Automation should amplify human capability, not replace it. Every agent runs in a sandbox, every action is auditable.
          </p>
          <p className="text-[clamp(1.4rem,3.2vw,2.4rem)] font-bold tracking-[-0.02em] leading-[1.35] mt-4">
            It should be the momentum of a{" "}
            <span style={{ color: "var(--color-primary)" }}>unified, purposeful system.</span>
          </p>
        </div>
      </section>

      {/* ═══════════ FEATURES GRID ═══════════ */}
      <section className="py-[80px] sm:py-[120px]">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-4" style={{ color: "var(--color-primary)" }}>{t("features_tag", language)}</p>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-extrabold tracking-[-0.02em]">{t("features_title", language)}</h2>
            <p className="max-w-[520px] mx-auto text-[15px] mt-4 leading-[1.7]" style={{ color: "var(--color-text-secondary)" }}>{t("features_subtitle", language)}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="group rounded-2xl p-7 sm:p-8 transition-all cursor-default" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }} onMouseEnter={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--color-border)"}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-6" style={{ background: "var(--color-primary-dim)", color: "var(--color-primary)" }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[17px] font-bold mb-2.5">{feat.title}</h3>
                  <p className="text-[14px] leading-[1.7]" style={{ color: "var(--color-text-secondary)" }}>{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ PILLARS 01 02 03 ═══════════ */}
      <section id="features" className="py-[80px] sm:py-[120px]">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-4" style={{ color: "var(--color-primary)" }}>HOW IT WORKS</p>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-extrabold tracking-[-0.02em]">Centralized by default. Automated by necessity.</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.num} className="rounded-2xl p-8 sm:p-10 flex flex-col" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[48px] font-extrabold tracking-tight leading-none" style={{ color: "var(--color-primary)", opacity: 0.15 }}>{pillar.num}</span>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "var(--color-primary-dim)", color: "var(--color-primary)" }}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-[20px] sm:text-[22px] font-bold tracking-[-0.01em] mb-3">{pillar.title}</h3>
                  <p className="text-[15px] leading-[1.7] flex-1" style={{ color: "var(--color-text-secondary)" }}>{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ METRICS ═══════════ */}
      <section className="py-[60px] sm:py-[80px]" style={{ background: "var(--color-card)" }}>
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-4" style={{ color: "var(--color-primary)" }}>PRECISION IN SCALE</p>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-extrabold tracking-[-0.02em]">Proven by metrics</h2>
            <p className="max-w-[500px] mx-auto text-[15px] mt-4 leading-[1.7]" style={{ color: "var(--color-text-secondary)" }}>
              Beyond philosophy, XpertAgent delivers measurable operational efficiency
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { value: "10x", label: "Faster task execution", sub: "vs manual workflows" },
              { value: "99.9%", label: "System uptime", sub: "enterprise reliability" },
              { value: "85%", label: "Time saved", sub: "on repetitive tasks" },
              { value: "3min", label: "Avg. task completion", sub: "from dispatch to done" },
            ].map((m) => (
              <div key={m.label} className="rounded-2xl p-6 sm:p-8 text-center" style={{ background: "var(--color-background)", border: "1px solid var(--color-border)" }}>
                <p className="text-[36px] sm:text-[42px] font-extrabold tracking-tight leading-none" style={{ color: "var(--color-primary)" }}>{m.value}</p>
                <p className="text-[14px] font-semibold mt-3">{m.label}</p>
                <p className="text-[12px] mt-1" style={{ color: "var(--color-muted)" }}>{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRICING ═══════════ */}
      <section id="pricing" className="py-[80px] sm:py-[120px]" style={{ borderTop: "1px solid var(--color-border)" }}>
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-4" style={{ color: "var(--color-primary)" }}>{t("pricing_tag", language)}</p>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-extrabold tracking-[-0.02em]">{t("pricing_title", language)}</h2>
            <p className="max-w-[480px] mx-auto text-[15px] mt-4 leading-[1.7]" style={{ color: "var(--color-text-secondary)" }}>{t("pricing_subtitle", language)}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
            {/* Free */}
            <div className="rounded-2xl p-8 sm:p-9 flex flex-col" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
              <p className="text-[12px] font-bold tracking-[0.15em] uppercase mb-2" style={{ color: "var(--color-muted)" }}>{t("pricing_free_name", language)}</p>
              <p className="text-[14px] mb-6 leading-[1.6]" style={{ color: "var(--color-text-secondary)" }}>{t("pricing_free_desc", language)}</p>
              <div className="mb-8">
                <span className="text-[48px] font-extrabold tracking-tight leading-none">$0</span>
              </div>
              <button onClick={() => setRoute("register")} className="w-full py-3.5 rounded-full text-[14px] font-semibold cursor-pointer transition-all hover:opacity-80 mb-8" style={{ border: "1.5px solid var(--color-border)", color: "var(--color-foreground)" }}>{t("pricing_cta_free", language)}</button>
              <ul className="space-y-3.5 flex-1">
                {freeFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px]" style={{ color: "var(--color-text-secondary)" }}>
                    <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 mt-0.5" style={{ color: "var(--color-muted)" }} />{f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Silver — highlighted */}
            <div className="relative rounded-2xl flex flex-col">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full text-[11px] font-bold tracking-wide" style={{ background: "var(--color-primary)", color: "#fff" }}>{t("pricing_popular", language)}</div>
              <div className="rounded-2xl p-8 sm:p-9 flex flex-col" style={{ background: "var(--color-card)", border: "2px solid var(--color-primary)" }}>
                <p className="text-[12px] font-bold tracking-[0.15em] uppercase mb-2" style={{ color: "var(--color-primary)" }}>{t("pricing_silver_name", language)}</p>
                <p className="text-[14px] mb-6 leading-[1.6]" style={{ color: "var(--color-text-secondary)" }}>{t("pricing_silver_desc", language)}</p>
                <div className="mb-8">
                  <span className="text-[48px] font-extrabold tracking-tight leading-none">$29</span>
                  <span className="text-[14px] ml-1.5" style={{ color: "var(--color-muted)" }}>{t("pricing_per_month", language)}</span>
                </div>
                <button onClick={() => setRoute("register")} className="w-full py-3.5 rounded-full text-[14px] font-semibold cursor-pointer transition-all hover:opacity-90 mb-8" style={{ background: "var(--color-primary)", color: "#fff" }}>{t("pricing_cta_silver", language)}</button>
                <ul className="space-y-3.5 flex-1">
                  {silverFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[14px]" style={{ color: "var(--color-text-secondary)" }}>
                      <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 mt-0.5" style={{ color: "var(--color-primary)" }} />{f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Gold */}
            <div className="rounded-2xl p-8 sm:p-9 flex flex-col" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
              <p className="text-[12px] font-bold tracking-[0.15em] uppercase mb-2" style={{ color: "var(--color-warning)" }}>{t("pricing_gold_name", language)}</p>
              <p className="text-[14px] mb-6 leading-[1.6]" style={{ color: "var(--color-text-secondary)" }}>{t("pricing_gold_desc", language)}</p>
              <div className="mb-8">
                <span className="text-[48px] font-extrabold tracking-tight leading-none">$79</span>
                <span className="text-[14px] ml-1.5" style={{ color: "var(--color-muted)" }}>{t("pricing_per_month", language)}</span>
              </div>
              <button onClick={() => setRoute("register")} className="w-full py-3.5 rounded-full text-[14px] font-semibold cursor-pointer transition-all hover:opacity-90 mb-8" style={{ background: "var(--color-foreground)", color: "var(--color-background)" }}>{t("pricing_cta_gold", language)}</button>
              <ul className="space-y-3.5 flex-1">
                {goldFeatures.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px]" style={{ color: "var(--color-text-secondary)" }}>
                    <CheckCircle2 className="w-[18px] h-[18px] flex-shrink-0 mt-0.5" style={{ color: "var(--color-warning)" }} />{f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ ENTERPRISE ═══════════ */}
      <section className="py-[80px] sm:py-[120px]" style={{ background: "var(--color-card)" }}>
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-4" style={{ color: "var(--color-primary)" }}>ENTERPRISE</p>
              <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-extrabold tracking-[-0.02em]">Elevate your automation<br />standard with scale & precision</h2>
            </div>
            <button onClick={() => setRoute("register")} className="self-start lg:self-auto flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold cursor-pointer transition-all hover:opacity-90" style={{ background: "var(--color-primary)", color: "#fff" }}>
              Get a demo <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {enterprise.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl p-7 sm:p-8" style={{ background: "var(--color-background)", border: "1px solid var(--color-border)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{ background: "var(--color-primary-dim)", color: "var(--color-primary)" }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[17px] font-bold mb-2">{item.title}</h3>
                  <p className="text-[14px] leading-[1.7]" style={{ color: "var(--color-text-secondary)" }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section id="about" className="py-[80px] sm:py-[120px]">
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase mb-4" style={{ color: "var(--color-primary)" }}>{t("testimonials_tag", language)}</p>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-extrabold tracking-[-0.02em]">{t("testimonials_title", language)}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-2xl p-7 sm:p-8 flex flex-col" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
                <Quote className="w-7 h-7 mb-6 opacity-15" style={{ color: "var(--color-primary)" }} />
                <p className="text-[15px] leading-[1.75] flex-1 mb-8" style={{ color: "var(--color-text-secondary)" }}>"{item.text}"</p>
                <div className="flex items-center gap-3 pt-6" style={{ borderTop: "1px solid var(--color-border)" }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-bold" style={{ background: "var(--color-primary-dim)", color: "var(--color-primary)" }}>{item.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-bold">{item.name}</p>
                    <p className="text-[12px]" style={{ color: "var(--color-muted)" }}>{item.role}</p>
                  </div>
                  <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-3.5 h-3.5 fill-current" style={{ color: "var(--color-warning)" }} />)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section className="py-[100px] sm:py-[140px]" style={{ borderTop: "1px solid var(--color-border)" }}>
        <div className="max-w-[650px] mx-auto px-6 text-center">
          <h2 className="text-[clamp(2rem,5vw,3.2rem)] font-extrabold tracking-[-0.03em] leading-[1.1] mb-6">{t("cta_title", language)}</h2>
          <p className="text-[17px] leading-[1.7] mb-10" style={{ color: "var(--color-text-secondary)" }}>{t("cta_subtitle", language)}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => setRoute("register")} className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-[16px] font-semibold cursor-pointer transition-all hover:opacity-90" style={{ background: "var(--color-primary)", color: "#fff" }}>
              {t("cta_button", language)}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button onClick={() => setRoute("login")} className="px-8 py-3.5 rounded-full text-[16px] font-semibold cursor-pointer transition-all" style={{ color: "var(--color-text-secondary)", border: "1.5px solid var(--color-border)" }} onMouseEnter={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--color-border)"}>
              {t("hero_cta_demo", language)}
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="py-16 sm:py-20" style={{ borderTop: "1px solid var(--color-border)" }}>
        <div className="max-w-[1100px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 sm:gap-12 mb-14">
            <div className="col-span-2 md:col-span-2 pr-4">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--color-primary)" }}><Zap className="w-4.5 h-4.5 text-white" /></div>
                <span className="text-[17px] font-bold tracking-tight">XpertAgent</span>
              </div>
              <p className="text-[14px] leading-[1.7] mb-6" style={{ color: "var(--color-text-secondary)" }}>{t("footer_desc", language)}</p>
            </div>
            {[
              { title: t("footer_product", language), items: [t("footer_features", language), t("footer_pricing", language), t("footer_docs", language), t("footer_api", language)] },
              { title: t("footer_company", language), items: [t("footer_about", language), t("footer_blog", language), t("footer_careers", language), t("footer_contact", language)] },
              { title: t("footer_legal", language), items: [t("footer_privacy", language), t("footer_terms", language), t("footer_cookies", language)] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase mb-5" style={{ color: "var(--color-muted)" }}>{col.title}</h4>
                <ul className="space-y-3">
                  {col.items.map((item) => (
                    <li key={item} className="text-[14px] cursor-pointer transition-colors" style={{ color: "var(--color-text-secondary)" }} onMouseEnter={e => e.currentTarget.style.color = "var(--color-foreground)"} onMouseLeave={e => e.currentTarget.style.color = "var(--color-text-secondary)"}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 text-center text-[13px]" style={{ borderTop: "1px solid var(--color-border)", color: "var(--color-muted)" }}>
            &copy; {new Date().getFullYear()} XpertAgent. {t("footer_rights", language)}
          </div>
        </div>
      </footer>
    </div>
  );
}

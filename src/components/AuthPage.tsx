import { useState } from "react";
import { useStore } from "@/lib/store";
import { t } from "@/lib/i18n";
import { Zap, Mail, Lock, User, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function AuthPage({ mode }: { mode: "login" | "register" }) {
  const { language, setRoute, login, register } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (mode === "register") {
      if (!name.trim()) { setError("Please enter your name."); return; }
      if (password !== confirmPassword) { setError("Passwords do not match."); return; }
      if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
      const success = register(name.trim(), email.trim(), password);
      if (!success) { setError("An account with this email already exists."); return; }
    } else {
      const success = login(email.trim(), password);
      if (!success) { setError("Invalid email or password. Please register first."); return; }
    }
  };

  const isLogin = mode === "login";
  const inputStyle = { background: "var(--color-surface)", border: "1px solid var(--color-border)", color: "var(--color-foreground)" };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-[420px] animate-fade-in-up">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <button onClick={() => setRoute("landing")} className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--color-primary)" }}>
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight">XpertAgent</span>
          </button>
        </div>

        {/* Card */}
        <div className="rounded-2xl p-8 sm:p-10" style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}>
          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-[24px] font-extrabold tracking-tight mb-1.5">
              {isLogin ? t("auth_login_title", language) : t("auth_register_title", language)}
            </h2>
            <p className="text-[14px]" style={{ color: "var(--color-text-secondary)" }}>
              {isLogin ? t("auth_login_subtitle", language) : t("auth_register_subtitle", language)}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl mb-6 text-[13px] animate-fade-in" style={{ background: "var(--color-danger-dim)", color: "var(--color-danger)" }}>
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name (Register only) */}
            {!isLogin && (
              <div>
                <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>{t("auth_name", language)}</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-muted)" }} />
                  <input
                    value={name} onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-11 pr-4 py-3 rounded-xl text-[14px] outline-none transition-all"
                    style={inputStyle}
                    onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-border)"}
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>{t("auth_email", language)}</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-muted)" }} />
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-xl text-[14px] outline-none transition-all"
                  style={inputStyle}
                  onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"}
                  onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-border)"}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>{t("auth_password", language)}</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-muted)" }} />
                <input
                  type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3 rounded-xl text-[14px] outline-none transition-all"
                  style={inputStyle}
                  onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"}
                  onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-border)"}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer" style={{ color: "var(--color-muted)" }}>
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password (Register only) */}
            {!isLogin && (
              <div>
                <label className="text-[12px] font-semibold block mb-2" style={{ color: "var(--color-text-secondary)" }}>{t("auth_confirm_password", language)}</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--color-muted)" }} />
                  <input
                    type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 rounded-xl text-[14px] outline-none transition-all"
                    style={inputStyle}
                    onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-primary)"}
                    onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-border)"}
                  />
                </div>
              </div>
            )}

            {/* Forgot Password Link (Login only) */}
            {isLogin && (
              <div className="text-right -mt-1">
                <button type="button" className="text-[12px] font-medium cursor-pointer transition-colors" style={{ color: "var(--color-primary)" }} onMouseEnter={e => e.currentTarget.style.opacity = "0.7"} onMouseLeave={e => e.currentTarget.style.opacity = "1"}>{t("auth_forgot", language)}</button>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 rounded-full text-[14px] font-semibold cursor-pointer transition-all hover:opacity-90"
              style={{ background: "var(--color-primary)", color: "#fff" }}
            >
              {isLogin ? t("auth_login_btn", language) : t("auth_register_btn", language)}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="h-px flex-1" style={{ background: "var(--color-border)" }} />
            <span className="text-[12px] font-medium" style={{ color: "var(--color-muted)" }}>{t("auth_or", language)}</span>
            <div className="h-px flex-1" style={{ background: "var(--color-border)" }} />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 rounded-full text-[13px] font-medium cursor-pointer transition-all" style={{ border: "1px solid var(--color-border)", color: "var(--color-foreground)" }} onMouseEnter={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--color-border)"}>
              <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              {t("auth_google", language)}
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-full text-[13px] font-medium cursor-pointer transition-all" style={{ border: "1px solid var(--color-border)", color: "var(--color-foreground)" }} onMouseEnter={e => e.currentTarget.style.borderColor = "var(--color-primary)"} onMouseLeave={e => e.currentTarget.style.borderColor = "var(--color-border)"}>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
              {t("auth_github", language)}
            </button>
          </div>

          {/* Switch mode */}
          <p className="text-center text-[14px] mt-7" style={{ color: "var(--color-text-secondary)" }}>
            {isLogin ? t("auth_no_account", language) : t("auth_has_account", language)}{" "}
            <button onClick={() => setRoute(isLogin ? "register" : "login")} className="font-semibold cursor-pointer transition-colors" style={{ color: "var(--color-primary)" }}>
              {isLogin ? t("nav_register", language) : t("nav_login", language)}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

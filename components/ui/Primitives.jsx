"use client";

export function Badge({ label, color }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-lg text-xs font-semibold"
      style={{ background: `${color}1A`, color, border: `1px solid ${color}35` }}
    >
      {label}
    </span>
  );
}

export function Button({ variant = "ghost", size = "md", className = "", children, ...props }) {
  const V = {
    primary: "font-bold text-white active:brightness-90",
    ghost:   "font-semibold hover:opacity-80",
    danger:  "font-semibold hover:opacity-80",
  };
  const S = { sm: "px-3 py-1.5 text-xs rounded-xl", md: "px-4 py-2 text-sm rounded-xl" };

  const styles = {
    primary: { background: "var(--accent)", color: "#fff" },
    ghost:   { background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text2)" },
    danger:  { background: "rgba(231,111,81,0.1)", border: "1px solid rgba(231,111,81,0.2)", color: "var(--red)" },
  };

  return (
    <button
      {...props}
      className={`transition-all duration-150 active:scale-95 flex items-center gap-1.5 ${V[variant]} ${S[size]} ${className}`}
      style={styles[variant]}
    >
      {children}
    </button>
  );
}

export function Input({ className = "", ...props }) {
  return (
    <input
      {...props}
      className={`rounded-xl px-3 py-2 text-sm outline-none w-full ${className}`}
      style={{
        background:  "var(--surface2)",
        border:      "1px solid var(--border)",
        color:       "var(--text)",
        fontFamily:  "inherit",
      }}
    />
  );
}

export function Select({ className = "", children, ...props }) {
  return (
    <select
      {...props}
      className={`rounded-xl px-3 py-2 text-sm outline-none ${className}`}
      style={{
        background: "var(--surface2)",
        border:     "1px solid var(--border)",
        color:      "var(--text)",
        fontFamily: "inherit",
      }}
    >
      {children}
    </select>
  );
}

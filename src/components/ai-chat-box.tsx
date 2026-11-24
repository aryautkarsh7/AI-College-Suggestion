"use client";
import { useState, type FormEvent } from "react";
import { ArrowUp, Search } from "lucide-react";

export function AIChatBox({
  onSubmit,
  value,
  onChange,
  compact = false,
  placeholder = "Search a U.S. university by name or ask a question…",
  disabled = false,
}: {
  onSubmit: (value: string) => void;
  value?: string;
  onChange?: (value: string) => void;
  compact?: boolean;
  placeholder?: string;
  disabled?: boolean;
}) {
  const [internal, setInternal] = useState("");
  const current = value ?? internal;
  const set = onChange ?? setInternal;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!current.trim() || disabled) return;
    onSubmit(current.trim());
    set("");
  };

  return (
    <form
      onSubmit={submit}
      className={`group relative flex w-full items-center gap-3 rounded-full border border-white/10 bg-[var(--surface-2)]/80 p-2 pl-3.5 shadow-lg backdrop-blur-xl transition-all duration-300 focus-within:border-[#3978FF]/60 focus-within:bg-[var(--surface-2)]/95 focus-within:shadow-[0_0_0_1px_rgba(57,120,255,0.35),0_0_32px_rgba(57,120,255,0.22),0_16px_40px_-8px_rgba(0,0,0,0.7)] ${
        compact ? "" : "max-w-2xl"
      }`}
      style={{ outline: "none" }}
    >
      {/* Ambient soft glow light halo */}
      <div
        className="pointer-events-none absolute -inset-1.5 -z-10 rounded-full bg-gradient-to-r from-[#1D4ED8]/20 via-[#3978FF]/25 to-[#38BDF8]/20 opacity-0 blur-2xl transition-opacity duration-500 group-focus-within:opacity-100"
        aria-hidden="true"
      />

      <Search className="ml-1.5 shrink-0 text-muted-foreground transition-colors duration-200 group-focus-within:text-[#3978FF]" size={19} />

      <input
        aria-label="Ask CollegeAI"
        value={current}
        onChange={(e) => set(e.target.value)}
        disabled={disabled}
        maxLength={1000}
        placeholder={placeholder}
        className="min-w-0 flex-1 border-0 bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground sm:text-base focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0"
        style={{
          outline: "none",
          boxShadow: "none",
          border: "none",
          WebkitAppearance: "none",
        }}
      />

      <button
        type="submit"
        aria-label="Send query"
        disabled={!current.trim() || disabled}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-sm transition-all hover:scale-105 hover:bg-white disabled:scale-100 disabled:bg-secondary disabled:text-muted-foreground"
      >
        <ArrowUp size={18} />
      </button>
    </form>
  );
}

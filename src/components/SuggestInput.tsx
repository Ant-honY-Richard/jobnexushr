"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

type Props = {
  id: string;
  /** Field name for screen readers, e.g. "Job title". */
  label: string;
  /** Suggestions that match a currently listed job — tagged "Open now". */
  live?: readonly string[];
  name: string;
  placeholder: string;
  defaultValue?: string;
  suggestions: readonly string[];
  /** 24px line-icon path shown on the left. */
  icon: string;
  /** Heading shown above suggestions when the field is empty. */
  emptyHeading?: string;
  /** Extra words that should match an item, e.g. "Bengaluru" for "Bangalore". */
  aliases?: Record<string, string[]>;
};

const MAX = 7;

/** Rank: starts-with > a word starts-with > contains. */
function rank(item: string, q: string, aliasesFor: (q: string) => string[]): number {
  const low = item.toLowerCase();
  let best = -1;
  for (const term of aliasesFor(q)) {
    if (low.startsWith(term)) best = Math.max(best, 3);
    else if (new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(low)) best = Math.max(best, 2);
    else if (low.includes(term)) best = Math.max(best, 1);
  }
  return best;
}

/** Bold the matched part of a suggestion. */
function Highlight({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <strong className="font-semibold text-dark-green">{text.slice(i, i + q.length)}</strong>
      {text.slice(i + q.length)}
    </>
  );
}

/**
 * Text field with type-ahead suggestions (ARIA combobox + listbox). Shows popular options when empty,
 * matching ones while typing; ↑/↓ to move, Enter to pick, Esc to close. Free text is always allowed.
 */
export function SuggestInput({ id, label, live = [], name, placeholder, defaultValue = "", suggestions, icon, emptyHeading = "Popular", aliases = {} }: Props) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();

  const q = value.trim().toLowerCase();
  const items = useMemo(() => {
    const unique = [...new Set(suggestions)];
    if (!q) return unique.slice(0, MAX);
    const aliasesFor = (term: string) => {
      for (const [key, alts] of Object.entries(aliases)) {
        const group = [key, ...alts].map((s) => s.toLowerCase());
        if (group.some((g) => g.startsWith(term) || term.startsWith(g))) return [term, ...group];
      }
      return [term];
    };
    return unique
      .map((s) => ({ s, r: rank(s, q, aliasesFor) }))
      .filter((x) => x.r > 0 && x.s.toLowerCase() !== q)
      .sort((a, b) => b.r - a.r || a.s.length - b.s.length)
      .slice(0, MAX)
      .map((x) => x.s);
  }, [q, suggestions, aliases]);

  const show = open && items.length > 0;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const pick = (s: string) => {
    setValue(s);
    setOpen(false);
    setActive(-1);
    input.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (items.length ? (a + 1) % items.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => (items.length ? (a <= 0 ? items.length - 1 : a - 1) : -1));
    } else if (e.key === "Enter" && show && active >= 0) {
      e.preventDefault(); // pick the suggestion; a second Enter submits the search
      pick(items[active]);
    } else if (e.key === "Escape" && show) {
      e.preventDefault();
      setOpen(false);
      setActive(-1);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrap} className="relative">
      <div className="field-shell flex items-center gap-3 rounded-xl border border-ink/12 bg-white px-4 transition-[border-color,box-shadow] duration-300 focus-within:border-green focus-within:shadow-[0_0_0_3px_rgba(14,149,106,0.14)]">
        <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 transition-colors ${value ? "text-dark-green" : "text-ink/40"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d={icon} />
        </svg>
        <input
          ref={input}
          type="text"
          id={id}
          name={name}
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          maxLength={100}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={show}
          aria-controls={listId}
          aria-activedescendant={show && active >= 0 ? `${listId}-${active}` : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="w-full min-w-0 bg-transparent py-3.5 text-[16px] text-ink outline-none placeholder:text-muted/80 md:text-[15px]"
        />
        {value && (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => {
              setValue("");
              setActive(-1);
              setOpen(true);
              input.current?.focus();
            }}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink/45 transition-colors hover:bg-ink/[0.06] hover:text-ink"
          >
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d="M3 3l6 6M9 3 3 9" />
            </svg>
          </button>
        )}
      </div>

      <div
        hidden={!show}
        className="absolute left-0 top-[calc(100%+8px)] z-30 w-full sm:w-[max(100%,22rem)] overflow-hidden rounded-2xl border border-ink/8 bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(4,46,39,0.45)]"
      >
        <p className="px-3.5 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          {q ? "Suggestions" : emptyHeading}
        </p>
        <ul id={listId} role="listbox" aria-label={`${label} suggestions`}>
          {items.map((s, i) => (
            <li
              key={s}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault() /* keep focus in the field */}
              onClick={() => pick(s)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] text-ink transition-colors ${i === active ? "bg-green/[0.09]" : ""}`}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-ink/35" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={icon} />
              </svg>
              <span className="min-w-0 flex-1 truncate">
                <Highlight text={s} q={value.trim()} />
              </span>
              {live.includes(s) && (
                <span className="shrink-0 rounded-full bg-green/12 px-2 py-0.5 text-[11px] font-semibold text-dark-green">Open now</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

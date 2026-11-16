"use client";

import { useEffect, useId, useRef, useState } from "react";

type Props = {
  /** id of the trigger button (the visible <label htmlFor> points at it). */
  id: string;
  /** Form field name — submitted through a hidden input, so it works in plain GET forms. */
  name: string;
  /** Text for the empty value, e.g. "All industries". */
  allLabel: string;
  options: readonly string[];
  defaultValue?: string;
  /** 24px line-icon path shown on the left. */
  icon: string;
};

/**
 * Styled replacement for a native <select> in the search toolbar: rounded field, green focus ring,
 * a soft popover list with the chosen option ticked. Keyboard: ↑/↓, Home/End, Enter/Space, Esc,
 * and type a letter to jump. Built on the ARIA listbox pattern.
 */
export function FilterSelect({ id, name, allLabel, options, defaultValue = "", icon }: Props) {
  const all = ["", ...options];
  const start = Math.max(0, all.indexOf(defaultValue));
  const [value, setValue] = useState(all[start]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(start);
  const wrap = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const listId = useId();

  const label = (v: string) => v || allLabel;

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the highlighted option in view.
  useEffect(() => {
    if (!open) return;
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const choose = (i: number) => {
    setValue(all[i]);
    setActive(i);
    setOpen(false);
  };

  const openAt = (i: number) => {
    setActive(i);
    setOpen(true);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = all.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openAt(all.indexOf(value));
        else setActive((a) => Math.min(last, a + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openAt(all.indexOf(value));
        else setActive((a) => Math.max(0, a - 1));
        break;
      case "Home":
        if (open) {
          e.preventDefault();
          setActive(0);
        }
        break;
      case "End":
        if (open) {
          e.preventDefault();
          setActive(last);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (open) choose(active);
        else openAt(all.indexOf(value));
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        // Type-ahead: jump to the next option starting with that letter.
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const k = e.key.toLowerCase();
          const from = open ? active : all.indexOf(value);
          for (let n = 1; n <= all.length; n++) {
            const i = (from + n) % all.length;
            if (label(all[i]).toLowerCase().startsWith(k)) {
              if (open) setActive(i);
              else setValue(all[i]);
              break;
            }
          }
        }
    }
  };

  return (
    <div ref={wrap} className="relative">
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openAt(all.indexOf(value)))}
        onKeyDown={onKeyDown}
        className={`field-shell flex w-full items-center gap-3 rounded-xl border bg-white px-4 py-3.5 text-left transition-[border-color,box-shadow] duration-300 ${
          open
            ? "border-green shadow-[0_0_0_3px_rgba(14,149,106,0.14)]"
            : "border-ink/12 hover:border-ink/25 focus-visible:border-green focus-visible:shadow-[0_0_0_3px_rgba(14,149,106,0.14)]"
        }`}
      >
        <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 transition-colors ${open || value ? "text-dark-green" : "text-ink/40"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d={icon} />
        </svg>
        <span className={`min-w-0 flex-1 truncate text-[16px] md:text-[15px] ${value ? "font-medium text-ink" : "text-ink/80"}`}>{label(value)}</span>
        <svg viewBox="0 0 12 12" className={`h-3.5 w-3.5 shrink-0 text-ink/60 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <ul
        ref={list}
        id={listId}
        role="listbox"
        aria-labelledby={id}
        tabIndex={-1}
        hidden={!open}
        className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 max-h-[min(19rem,55vh)] min-w-[14rem] overflow-y-auto overscroll-contain rounded-2xl border border-ink/8 bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(4,46,39,0.45)]"
      >
        {all.map((v, i) => {
          const selected = v === value;
          const isActive = i === active;
          return (
            <li
              key={v || "__all"}
              id={`${listId}-${i}`}
              data-i={i}
              role="option"
              aria-selected={selected}
              onPointerEnter={() => setActive(i)}
              onPointerDown={(e) => e.preventDefault() /* keep focus on the button */}
              onClick={() => choose(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                isActive ? "bg-green/[0.09]" : ""
              } ${selected ? "font-semibold text-dark-green" : "text-ink"} ${i === 0 ? "border-b border-ink/[0.06] mb-1 rounded-b-none pb-3" : ""}`}
            >
              <span className="truncate">{label(v)}</span>
              {selected && (
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-green" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12.5 10 17l9-10" />
                </svg>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

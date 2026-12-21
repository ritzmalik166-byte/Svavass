"use client";

import { useEffect, useId, useRef, useState } from "react";

// Custom single-select dropdown (a button + listbox), used in place of a
// native <select>. A hidden input carries the value into FormData.
export default function Dropdown({ id, name, options, placeholder, invalid, describedBy, onPick }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const away = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  // Clear when the surrounding form is reset.
  useEffect(() => {
    const form = root.current?.closest("form");
    if (!form) return;
    const reset = () => setValue("");
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, []);

  const pick = (v) => {
    setValue(v);
    setOpen(false);
    onPick?.(name, v);
  };

  const onKey = (e) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setActive(Math.max(0, options.indexOf(value)));
        return;
      }
      const d = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + d + options.length) % options.length);
    }
    if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      pick(options[active]);
    }
  };

  return (
    <div className={"dd" + (open ? " is-open" : "")} ref={root}>
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        className={"ct-input dd-btn" + (value ? "" : " is-empty")}
        aria-haspopup="listbox"
        aria-expanded={open ? "true" : "false"}
        aria-controls={listId}
        aria-invalid={invalid ? "true" : "false"}
        aria-describedby={describedBy}
        onClick={() => {
          setActive(Math.max(0, options.indexOf(value)));
          setOpen((o) => !o);
        }}
        onKeyDown={onKey}
      >
        <span>{value || placeholder}</span>
        <img src="/assets/pages/chevron.svg" alt="" width="20" height="20" />
      </button>
      {open && (
        <ul className="dd-list" role="listbox" id={listId} aria-labelledby={id}>
          {options.map((o, i) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value ? "true" : "false"}
              className={i === active ? "is-active" : ""}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(o)}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

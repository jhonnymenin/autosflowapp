"use client";

/**
 * VEI-02 — lista pesquisável (marca, modelo, versão e ano).
 *
 * Digitar filtra ignorando acentos e maiúsculas; setas, Enter e Esc funcionam;
 * leitor de tela ouve quantas opções sobraram. No celular, a lista abre em
 * tela cheia com a busca no topo, para o teclado não cobrir as opções.
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState, useSyncExternalStore } from "react";

import { filterOptions } from "../../_lib/valuation";
import { Check, ChevronDown, Close, Search } from "../icons";
import { ease } from "../motion";

const MOBILE = "(max-width: 639px)";

function useIsMobile() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(MOBILE);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(MOBILE).matches,
    () => false,
  );
}

interface FieldProps {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
  className: string;
}

export function Combobox({
  field,
  label,
  value,
  options,
  onChange,
  disabled,
  placeholder,
}: {
  field: FieldProps;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder: string;
}) {
  const mobile = useIsMobile();
  const reduce = useReducedMotion();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const triggerRef = useRef<HTMLInputElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = filterOptions(options, query);
  const optionId = (i: number) => `${listId}-op-${i}`;

  function show() {
    if (disabled) return;
    setQuery("");
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
    if (mobile) requestAnimationFrame(() => searchRef.current?.focus());
  }

  function close(returnFocus = false) {
    setOpen(false);
    setQuery("");
    if (returnFocus) triggerRef.current?.focus();
  }

  function pick(option: string) {
    onChange(option);
    close(mobile);
  }

  function move(next: number) {
    if (!filtered.length) return;
    const i = (next + filtered.length) % filtered.length;
    setActive(i);
    requestAnimationFrame(() => document.getElementById(optionId(i))?.scrollIntoView({ block: "nearest" }));
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (open) move(active + 1);
      else show();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (open) move(active - 1);
      else show();
    } else if (event.key === "Enter") {
      if (!open) return;
      event.preventDefault();
      if (filtered[active]) pick(filtered[active]);
    } else if (event.key === "Escape") {
      if (open) {
        event.preventDefault();
        event.stopPropagation();
        close(mobile);
      }
    } else if (event.key === "Tab" && open && !mobile) {
      close();
    }
  }

  const list = (
    <ul
      id={listId}
      role="listbox"
      aria-label={label}
      data-lenis-prevent
      className={
        mobile
          ? "flex-1 overflow-y-auto overscroll-contain px-3 pb-8"
          : "absolute inset-x-0 top-[calc(100%+6px)] z-40 max-h-72 overflow-y-auto overscroll-contain rounded-[12px] bg-white p-1.5 shadow-[0_18px_44px_-14px_rgb(11_15_23/0.35)]"
      }
    >
      {filtered.length === 0 && (
        <li role="presentation" className="px-3 py-4 text-[15px] text-[var(--ink-mute)]">
          Nada com “{query}”. Confira a grafia ou apague um pedaço.
        </li>
      )}
      {filtered.map((option, i) => {
        const selected = option === value;
        const isActive = i === active;
        return (
          <li
            key={option}
            id={optionId(i)}
            role="option"
            aria-selected={selected}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => pick(option)}
            onMouseMove={() => setActive(i)}
            className={`flex cursor-pointer items-center justify-between gap-3 rounded-[9px] px-3 ${mobile ? "py-4 text-[17px]" : "py-2.5 text-[16px]"} ${
              isActive ? "bg-[var(--paper)]" : ""
            } ${selected ? "font-semibold" : ""}`}
          >
            <span>{option}</span>
            {selected && <Check className="h-4 w-4 shrink-0 text-[var(--blue)]" />}
          </li>
        );
      })}
    </ul>
  );

  const count = (
    <span className="sr-only" aria-live="polite">
      {open ? `${filtered.length} ${filtered.length === 1 ? "opção" : "opções"}` : ""}
    </span>
  );

  if (mobile) {
    return (
      <div className="relative">
        <input
          ref={triggerRef}
          {...field}
          readOnly
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onClick={show}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
              event.preventDefault();
              show();
            }
          }}
          className={`${field.className} cursor-pointer pr-11`}
        />
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--ink-mute)]" />
        <AnimatePresence>
          {open && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={label}
              initial={reduce ? { opacity: 0 } : { y: "100%" }}
              animate={reduce ? { opacity: 1 } : { y: 0 }}
              exit={reduce ? { opacity: 0 } : { y: "100%" }}
              transition={{ duration: 0.45, ease }}
              data-lenis-prevent
              className="fixed inset-0 z-[90] flex flex-col bg-[var(--paper-2)]"
            >
              <div className="flex items-center justify-between px-5 pb-3 pt-5">
                <p className="t-title text-[1.5rem]">{label}</p>
                <button
                  type="button"
                  onClick={() => close(true)}
                  aria-label="Fechar a lista"
                  className="grid h-11 w-11 place-items-center rounded-full bg-[var(--paper-3)]"
                >
                  <Close className="h-5 w-5" />
                </button>
              </div>
              <div className="relative px-5 pb-3">
                <Search className="pointer-events-none absolute left-9 top-1/2 h-5 w-5 -translate-y-[calc(50%+6px)] text-[var(--ink-mute)]" />
                <input
                  ref={searchRef}
                  type="text"
                  enterKeyHint="search"
                  role="combobox"
                  aria-label={`Buscar ${label.toLowerCase()}`}
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={filtered[active] ? optionId(active) : undefined}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onKeyDown}
                  placeholder="Digite para filtrar"
                  autoComplete="off"
                  className="w-full rounded-[12px] bg-white py-3.5 pl-12 pr-4 text-[17px] font-medium outline-none ring-[var(--blue)] focus:ring-2"
                />
              </div>
              {list}
              {count}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="relative">
      <input
        ref={triggerRef}
        {...field}
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={open && filtered[active] ? optionId(active) : undefined}
        autoComplete="off"
        disabled={disabled}
        placeholder={open && value ? value : placeholder}
        value={open ? query : value}
        onFocus={show}
        onClick={() => !open && show()}
        onBlur={() => close()}
        onChange={(event) => {
          setQuery(event.target.value);
          setActive(0);
          if (!open) setOpen(true);
        }}
        onKeyDown={onKeyDown}
        className={`${field.className} pr-11`}
      />
      <ChevronDown
        className={`pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--ink-mute)] transition-transform ${open ? "rotate-180" : ""}`}
      />
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease }}
          >
            {list}
          </motion.div>
        )}
      </AnimatePresence>
      {count}
    </div>
  );
}

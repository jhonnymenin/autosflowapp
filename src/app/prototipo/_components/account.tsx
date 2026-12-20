"use client";

/**
 * Peças comuns das telas de conta e de cadastro do carro (pacote 03):
 * moldura das páginas, campo com erro ligado por aria-describedby, botão com
 * estado de envio e a proteção das páginas logadas (ACE-05 e ACE-06).
 */
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { useProtoAccount } from "../_lib/session";
import { Check } from "./icons";
import { ease } from "./motion";

/** Fundo claro, título grande e um cartão central. Começa abaixo da navegação. */
export function AccountPage({
  children,
  width = "narrow",
}: {
  children: React.ReactNode;
  width?: "narrow" | "wide" | "full";
}) {
  const max = width === "narrow" ? "max-w-[34rem]" : width === "wide" ? "max-w-[56rem]" : "max-w-[78rem]";
  return (
    <div className="soft min-h-[80svh] pt-[calc(4rem+3rem)] pb-24 sm:pt-[calc(4rem+4.5rem)]">
      <div className={`container-p mx-auto ${max}`}>{children}</div>
    </div>
  );
}

export function PageTitle({ title, lead, className }: { title: string; lead?: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="t-display text-[clamp(2rem,3.4vw,3rem)]"
      >
        {title}
      </motion.h1>
      {lead && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="t-lead mt-4 text-[var(--body)]"
        >
          {lead}
        </motion.p>
      )}
    </div>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-white p-6 sm:p-10 ${className ?? ""}`}>{children}</div>;
}

/** Campo com rótulo, dica e erro embaixo, em linguagem comum (ACE-01). */
export function Field({
  label,
  error,
  hint,
  children,
  optional,
}: {
  label: string;
  error?: string;
  hint?: React.ReactNode;
  optional?: boolean;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => React.ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-erro`;
  const hintId = `${id}-dica`;
  // Só aponta para o que está na tela: com erro, a dica sai e o erro entra no lugar.
  const describedBy = error ? errorId : hint ? hintId : undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-semibold text-[var(--ink)]">
        {label} {optional && <span className="font-normal text-[var(--ink-mute)]">(opcional)</span>}
      </label>
      {children({
        id,
        "aria-invalid": !!error,
        "aria-describedby": describedBy,
        className: "input",
      })}
      {error ? (
        <p id={errorId} className="text-[14px] font-medium text-[var(--error)]">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[14px] text-[var(--ink-mute)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Checkbox({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  children: React.ReactNode;
}) {
  const id = useId();
  return (
    <div className="flex items-start gap-3">
      <span className="relative mt-0.5 grid h-6 w-6 shrink-0 place-items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer h-6 w-6 cursor-pointer appearance-none border border-[#8f8f8f] bg-white transition-colors checked:border-[var(--blue)] checked:bg-[var(--blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
        />
        <Check className="pointer-events-none absolute h-4 w-4 text-white opacity-0 peer-checked:opacity-100" />
      </span>
      <label htmlFor={id} className="cursor-pointer text-[15px] leading-snug text-[var(--body)]">
        {children}
      </label>
    </div>
  );
}

/** Botão principal: desabilita e mostra o indicador durante o envio (sem envio duplo). */
export function SubmitButton({
  children,
  busy,
  disabled,
  type = "submit",
  onClick,
  tone = "blue",
}: {
  children: React.ReactNode;
  busy?: boolean;
  disabled?: boolean;
  type?: "submit" | "button";
  onClick?: () => void;
  tone?: "blue" | "ink";
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || busy}
      whileTap={{ scale: disabled || busy ? 1 : 0.985 }}
      aria-busy={busy}
      className={`btn btn-block ${tone === "blue" ? "btn-primary" : "btn-ink"}`}
    >
      {busy && (
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          className="h-4 w-4 rounded-full border-2 border-current/30 border-t-current"
        />
      )}
      {children}
    </motion.button>
  );
}

/** Nota de protótipo: deixa claro o que é simulação. */
export function ProtoNote({ children }: { children: React.ReactNode }) {
  return <p className="mt-5 bg-[var(--blue-tint)] px-4 py-3 text-[14px] leading-relaxed text-[var(--ink)]">{children}</p>;
}

/* -------------------------------------------------------------------------
   Proteção das páginas logadas
   ---------------------------------------------------------------------- */

/**
 * ACE-05: sem sessão, manda para o login guardando o destino.
 * ACE-02: sem e-mail confirmado, só a tela de confirmação.
 * ACE-06: se a sessão acabar com a página aberta (sair em outra aba), o
 * conteúdo some na hora e aparece "Sua sessão terminou".
 */
export function RequireSession({
  children,
  allowUnverified = false,
}: {
  children: React.ReactNode;
  allowUnverified?: boolean;
}) {
  const account = useProtoAccount();
  const router = useRouter();
  const pathname = usePathname();
  const logged = account.session && !!account.user;
  // Lembra que esta página já mostrou dados: se a sessão cair, não redireciona, avisa.
  const [wasLogged, setWasLogged] = useState(false);
  if (logged && !wasLogged) setWasLogged(true);
  const ended = account.hydrated && !logged && wasLogged;

  useEffect(() => {
    if (!account.hydrated || ended) return;
    if (!logged) {
      // Guarda o destino com a query (ex.: /prototipo/vender?placa=...&km=...).
      const here = `${window.location.pathname}${window.location.search}`;
      router.replace(`/prototipo/entrar?next=${encodeURIComponent(here)}`);
      return;
    }
    if (!allowUnverified && account.user && !account.user.verified) router.replace("/prototipo/confirmar");
  }, [account.hydrated, ended, logged, account.user, allowUnverified, pathname, router]);

  if (ended) {
    return (
      <AccountPage>
        <Card className="text-center">
          <h1 className="t-title">Sua sessão terminou</h1>
          <p className="mt-3 text-[17px] text-[var(--body)]">Por segurança, tiramos seus dados da tela.</p>
          <Link
            href={`/prototipo/entrar?next=${encodeURIComponent(pathname)}`}
            className="btn btn-primary mt-7"
          >
            Entrar
          </Link>
        </Card>
      </AccountPage>
    );
  }

  if (!account.hydrated || !logged || (!allowUnverified && !account.user?.verified)) {
    return (
      <AccountPage>
        <div aria-busy="true" aria-label="Carregando" className="flex flex-col gap-4">
          <div className="h-12 w-2/3 animate-pulse bg-[var(--paper-3)]" />
          <div className="h-5 w-1/2 animate-pulse bg-[var(--paper-3)]" />
          <div className="mt-6 h-64 animate-pulse bg-white" />
        </div>
      </AccountPage>
    );
  }

  return <>{children}</>;
}

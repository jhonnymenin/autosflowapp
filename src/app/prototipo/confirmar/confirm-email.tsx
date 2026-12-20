"use client";

/**
 * ACE-02 — Confirmar o e-mail com um código de 6 dígitos.
 * Vale por 10 minutos, reenvio depois de 30 s, 5 tentativas erradas invalidam
 * o código, e o e-mail pode ser corrigido aqui mesmo. Sem confirmar, a pessoa
 * entra mas só vê esta tela (o cadastro do carro fica bloqueado).
 */
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { AccountPage, Card, Field, PageTitle, ProtoNote, RequireSession, SubmitButton } from "../_components/account";
import { Check } from "../_components/icons";
import { ease } from "../_components/motion";
import { FeTag, useProto } from "../_components/shell";
import { isValidEmail } from "../_lib/forms";
import { confirmEmail, updateEmail, useProtoAccount } from "../_lib/session";

const TEST_CODE = "123456";
const MAX_TRIES = 5;
const CODE_SECONDS = 600;
const RESEND_SECONDS = 30;

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export function ConfirmEmail() {
  return (
    <RequireSession allowUnverified>
      <ConfirmContent />
    </RequireSession>
  );
}

function ConfirmContent() {
  const router = useRouter();
  const { toast } = useProto();
  const account = useProtoAccount();
  const user = account.user;
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [tries, setTries] = useState(0);
  const [codeLeft, setCodeLeft] = useState(CODE_SECONDS);
  const [resendLeft, setResendLeft] = useState(RESEND_SECONDS);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const [grid, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotion();

  function fail(message: string) {
    setError(message);
    if (!reduce && grid.current) animate(grid.current, { x: [0, -6, 6, -3, 0] }, { duration: 0.35 });
  }

  // Quem já confirmou não fica preso aqui.
  useEffect(() => {
    if (user?.verified && !done) router.replace(user.welcomed ? "/prototipo/meus-carros" : "/prototipo/boas-vindas");
  }, [user, done, router]);

  // Contadores do código (10 min) e do reenvio (30 s).
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCodeLeft((s) => Math.max(0, s - 1));
      setResendLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  function newCode(message: string) {
    setDigits(Array(6).fill(""));
    setTries(0);
    setCodeLeft(CODE_SECONDS);
    setResendLeft(RESEND_SECONDS);
    setError("");
    toast(message);
    requestAnimationFrame(() => inputs.current[0]?.focus());
  }

  function setDigit(index: number, raw: string) {
    const value = raw.replace(/\D/g, "");
    if (value.length > 1) {
      fill(value);
      return;
    }
    setDigits((d) => d.map((x, i) => (i === index ? value : x)));
    setError("");
    if (value && index < 5) inputs.current[index + 1]?.focus();
  }

  function fill(value: string) {
    const chars = value.replace(/\D/g, "").slice(0, 6).split("");
    setDigits(Array.from({ length: 6 }, (_, i) => chars[i] ?? ""));
    setError("");
    inputs.current[Math.min(chars.length, 5)]?.focus();
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const code = digits.join("");
    if (code.length < 6) {
      fail("Digite os 6 dígitos do código.");
      inputs.current[digits.findIndex((d) => !d)]?.focus();
      return;
    }
    if (codeLeft === 0) {
      fail("Esse código expirou. Peça um código novo.");
      return;
    }
    if (code === TEST_CODE) {
      setBusy(true);
      setDone(true);
      window.setTimeout(() => {
        confirmEmail();
        router.push("/prototipo/boas-vindas");
      }, 600);
      return;
    }
    const next = tries + 1;
    if (next >= MAX_TRIES) {
      newCode("Enviamos um código novo para o seu e-mail.");
      fail("Muitas tentativas. Invalidamos aquele código e enviamos um novo para o seu e-mail.");
      return;
    }
    setTries(next);
    const left = MAX_TRIES - next;
    fail(`Código incorreto. ${left === 1 ? "Resta 1 tentativa" : `Restam ${left} tentativas`}.`);
    setDigits(Array(6).fill(""));
    inputs.current[0]?.focus();
  }

  function saveEmail(event: React.FormEvent) {
    event.preventDefault();
    if (!isValidEmail(newEmail)) {
      setEmailError("Informe um e-mail válido.");
      return;
    }
    updateEmail(newEmail.trim().toLowerCase());
    setEditing(false);
    setEmailError("");
    newCode(`Enviamos um novo código para ${newEmail.trim().toLowerCase()}.`);
  }

  if (!user) return null;

  return (
    <AccountPage>
      <div className="relative">
        <FeTag code="ACE-02" title="Confirmar o e-mail com um código" className="-top-12 left-0" />
        <PageTitle title="Enviamos um código para seu e-mail" lead="Digite os 6 números para liberar sua conta. Enquanto não confirmar, o cadastro do carro fica bloqueado." />
      </div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease }} className="mt-10">
        <Card>
          <AnimatePresence mode="wait" initial={false}>
            {editing ? (
              <motion.form key="email" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate onSubmit={saveEmail} className="flex flex-col gap-4">
                <Field label="Corrigir e-mail" error={emailError || undefined}>
                  {(props) => (
                    <input
                      {...props}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={newEmail}
                      onChange={(event) => {
                        setNewEmail(event.target.value);
                        setEmailError("");
                      }}
                      autoFocus
                    />
                  )}
                </Field>
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="rounded-full bg-[var(--ink)] px-6 py-3 font-semibold text-white">
                    Salvar e reenviar
                  </button>
                  <button type="button" onClick={() => setEditing(false)} className="rounded-full bg-[var(--paper)] px-6 py-3 font-semibold">
                    Cancelar
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.p key="shown" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[16px] text-[var(--ink-mute)]">
                Enviado para <b className="font-semibold text-[var(--ink)]">{user.email}</b>
                {" · "}
                <button
                  type="button"
                  onClick={() => {
                    setNewEmail(user.email);
                    setEditing(true);
                  }}
                  className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline"
                >
                  Corrigir e-mail
                </button>
              </motion.p>
            )}
          </AnimatePresence>

          <form noValidate onSubmit={submit} className="mt-7">
            <fieldset>
              <legend className="mb-3 text-[14px] font-semibold">Código de confirmação</legend>
              <div ref={grid} className="grid grid-cols-6 gap-2 sm:gap-3">
                {digits.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      inputs.current[i] = el;
                    }}
                    value={digit}
                    onChange={(event) => setDigit(i, event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Backspace" && !digit && i > 0) inputs.current[i - 1]?.focus();
                      if (event.key === "ArrowLeft" && i > 0) inputs.current[i - 1]?.focus();
                      if (event.key === "ArrowRight" && i < 5) inputs.current[i + 1]?.focus();
                    }}
                    onPaste={(event) => {
                      event.preventDefault();
                      fill(event.clipboardData.getData("text"));
                    }}
                    onFocus={(event) => event.currentTarget.select()}
                    inputMode="numeric"
                    autoComplete={i === 0 ? "one-time-code" : "off"}
                    maxLength={6}
                    aria-label={`Dígito ${i + 1} de 6`}
                    aria-invalid={!!error}
                    autoFocus={i === 0}
                    className={`t-num aspect-[4/5] w-full min-w-0 rounded-[12px] text-center text-[clamp(1.5rem,4vw,2.2rem)] font-semibold outline-none transition-[box-shadow,background-color] focus:ring-2 focus:ring-[var(--blue)] ${
                      error ? "ring-2 ring-[#b42318]" : digit ? "bg-white ring-1 ring-[#c4c4bf]" : "bg-[var(--paper)]"
                    }`}
                  />
                ))}
              </div>
            </fieldset>

            <p role="alert" className="mt-3 min-h-[1.5em] text-[14.5px] font-medium text-[#b42318]">
              {error}
            </p>

            <div className="mt-2">
              <SubmitButton busy={busy}>
                {busy ? (
                  "Confirmando…"
                ) : (
                  <>
                    <Check className="h-5 w-5" /> Confirmar
                  </>
                )}
              </SubmitButton>
            </div>
          </form>

          <p className="mt-5 text-center text-[15px] text-[var(--ink-mute)]">
            {resendLeft > 0 ? (
              <>Reenviar código em {clock(resendLeft)}</>
            ) : (
              <button
                type="button"
                onClick={() => newCode("Enviamos um novo código. O anterior deixa de valer.")}
                className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline"
              >
                Reenviar código
              </button>
            )}
            {" · "}
            {codeLeft > 0 ? <>o código vale por mais {clock(codeLeft)}</> : <b className="text-[#b42318]">o código expirou</b>}
          </p>
        </Card>
      </motion.div>

      <p className="mt-6 text-center text-[14px] text-[var(--ink-mute)]">
        <Link href="/prototipo/termos" target="_blank" className="underline-offset-4 hover:underline">
          Termos de Uso
        </Link>
        {" · "}
        <Link href="/prototipo/privacidade" target="_blank" className="underline-offset-4 hover:underline">
          Política de Privacidade
        </Link>
      </p>

      <ProtoNote>
        Protótipo: nenhum e-mail é enviado. O código certo é <b>{TEST_CODE}</b>. Errando 5 vezes, o código é invalidado e um
        novo é “enviado”. No produto, o reenvio também tem limite por hora.
      </ProtoNote>
    </AccountPage>
  );
}

"use client";

/**
 * ACE-05 — Esqueci a senha, pelo próprio sistema.
 * A resposta é a mesma para qualquer e-mail (não revela quem tem cadastro), o
 * link vale 30 minutos e, ao trocar a senha, as outras sessões são encerradas.
 */
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { AccountPage, Card, Field, PageTitle, ProtoNote, SubmitButton } from "../_components/account";
import { ArrowRight, Check } from "../_components/icons";
import { ease } from "../_components/motion";
import { FeTag } from "../_components/shell";
import { PASSWORD_RULE, isValidEmail, isValidPassword } from "../_lib/forms";
import { signIn, useProtoAccount } from "../_lib/session";

export function Recover({ step }: { step: "pedido" | "nova" }) {
  return (
    <AccountPage>
      <div className="relative">
        <FeTag code="ACE-05" title="Recuperar a senha pelo sistema" className="-top-12 left-0" />
        {step === "pedido" ? (
          <PageTitle title="Esqueci a senha" lead="Informe o e-mail da sua conta. Mandamos um link para criar uma senha nova." />
        ) : (
          <PageTitle title="Nova senha" lead="Escolha a senha nova. Depois disso, as outras sessões abertas são encerradas." />
        )}
      </div>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease }} className="mt-10">
        {step === "pedido" ? <RequestLink /> : <NewPassword />}
      </motion.div>
    </AccountPage>
  );
}

function RequestLink() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const error = isValidEmail(email) ? "" : "Informe um e-mail válido.";

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (error) return inputRef.current?.focus();
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setSent(true);
    }, 700);
  }

  return (
    <>
      <Card>
        <AnimatePresence mode="wait" initial={false}>
          {sent ? (
            <motion.div key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
              <p role="status" className="text-[18px] leading-relaxed">
                Se esse e-mail tiver cadastro, enviamos um link que vale por <b className="font-semibold">30 minutos</b>.
              </p>
              <p className="mt-3 text-[15px] text-[var(--ink-mute)]">
                Não chegou em alguns minutos? Olhe a caixa de spam ou{" "}
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline"
                >
                  peça de novo
                </button>
                .
              </p>
              <Link
                href="/prototipo/recuperar?etapa=nova"
                className="mt-7 flex items-center justify-center gap-2 rounded-full bg-[#fff3d6] py-4 text-[16px] font-semibold text-[#6b4500] ring-1 ring-[#e8c873] ring-inset transition-colors hover:bg-[#ffeab8]"
              >
                Abrir o link do e-mail (simulação) <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ) : (
            <motion.form key="form" noValidate onSubmit={submit} exit={{ opacity: 0 }} className="flex flex-col gap-5">
              <Field label="E-mail" error={touched && error ? error : undefined}>
                {(props) => (
                  <input
                    {...props}
                    ref={inputRef}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="nome@email.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    onBlur={() => setTouched(true)}
                  />
                )}
              </Field>
              <SubmitButton busy={busy}>{busy ? "Enviando…" : "Enviar link"}</SubmitButton>
            </motion.form>
          )}
        </AnimatePresence>
      </Card>

      <p className="mt-6 text-center text-[16px] text-[var(--ink-mute)]">
        Lembrou?{" "}
        <Link href="/prototipo/entrar" className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline">
          Entrar
        </Link>
      </p>

      <ProtoNote>
        Protótipo: nenhum e-mail é enviado. A resposta é igual para qualquer endereço, de propósito: assim ninguém descobre
        quem tem conta. No produto, o pedido também tem limite por hora.
      </ProtoNote>
    </>
  );
}

function NewPassword() {
  const router = useRouter();
  const account = useProtoAccount();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [touched, setTouched] = useState({ password: false, confirm: false });
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | "entrou" | "sem-conta">(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const errors = {
    password: isValidPassword(password) ? "" : PASSWORD_RULE,
    confirm: confirm && confirm === password ? "" : confirm ? "As senhas não são iguais." : "Repita a senha nova.",
  };
  const errorFor = (key: "password" | "confirm") => ((touched[key] || submitted) && errors[key] ? errors[key] : undefined);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (errors.password) return passwordRef.current?.focus();
    if (errors.confirm) return confirmRef.current?.focus();
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      // A conta guardada neste navegador entra direto; a senha em si nunca é guardada.
      const entered = account.user ? signIn(account.user.email) : false;
      setDone(entered ? "entrou" : "sem-conta");
      requestAnimationFrame(() => doneRef.current?.focus());
    }, 700);
  }

  function next() {
    const user = account.user;
    if (!user) return router.push("/prototipo/entrar");
    if (!user.verified) return router.push("/prototipo/confirmar");
    router.push(account.listings.length > 0 || user.welcomed ? "/prototipo/meus-carros" : "/prototipo/boas-vindas");
  }

  if (done) {
    return (
      <Card>
        <div ref={doneRef} tabIndex={-1} role="status" className="outline-none">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#e1f5ea] text-[#0c7a4c]">
            <Check className="h-6 w-6" />
          </span>
          <p className="mt-5 text-[20px] font-semibold leading-snug">
            {done === "entrou" ? "Senha trocada. Encerramos as outras sessões e você já entrou." : "Senha trocada. Encerramos as outras sessões."}
          </p>
          {done === "sem-conta" && <p className="mt-2 text-[16px] text-[var(--ink-mute)]">Agora é só entrar com a senha nova.</p>}
        </div>
        <div className="mt-7">
          <SubmitButton type="button" onClick={next}>
            {done === "entrou" ? "Continuar" : "Entrar"}
          </SubmitButton>
        </div>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <form noValidate onSubmit={submit} className="flex flex-col gap-5">
          <Field label="Senha nova" error={errorFor("password")} hint={errorFor("password") ? undefined : PASSWORD_RULE}>
            {(props) => (
              <input
                {...props}
                ref={passwordRef}
                type={show ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              />
            )}
          </Field>
          <Field label="Repita a senha nova" error={errorFor("confirm")}>
            {(props) => (
              <input
                {...props}
                ref={confirmRef}
                type={show ? "text" : "password"}
                autoComplete="new-password"
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
              />
            )}
          </Field>
          <label className="flex cursor-pointer items-center gap-2 text-[15px] text-[var(--ink-mute)]">
            <input type="checkbox" checked={show} onChange={(event) => setShow(event.target.checked)} className="h-4 w-4 accent-[var(--blue)]" />
            Mostrar as senhas
          </label>
          <SubmitButton busy={busy}>{busy ? "Salvando…" : "Trocar a senha"}</SubmitButton>
        </form>
      </Card>

      <ProtoNote>
        Protótipo: esta tela simula o link do e-mail. A senha não é guardada. Se houver conta criada neste navegador, você
        entra nela ao terminar. No produto, o link vence em 30 minutos e só pode ser usado uma vez.
      </ProtoNote>
    </>
  );
}

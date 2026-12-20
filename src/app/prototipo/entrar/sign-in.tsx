"use client";

/**
 * ACE-05 — Entrar e voltar para onde a pessoa estava.
 * O destino (?next) só vale se for uma página interna do protótipo. Sem
 * destino: "Meus carros" para quem já tem carro, boas-vindas para quem ainda
 * não viu, e "Meus carros" no resto. Conta sem e-mail confirmado vai para a
 * confirmação. A mensagem de erro não diz se o e-mail existe.
 */
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { AccountPage, Card, Checkbox, Field, PageTitle, ProtoNote, SubmitButton } from "../_components/account";
import { ArrowRight } from "../_components/icons";
import { ease } from "../_components/motion";
import { FeTag } from "../_components/shell";
import { PASSWORD_RULE, isValidEmail, isValidPassword } from "../_lib/forms";
import { safeNext, signIn, signInDemo, signOut, useProtoAccount } from "../_lib/session";

const friendly: [string, string][] = [
  ["/prototipo/meus-carros", "Meus carros"],
  ["/prototipo/vender", "Cadastrar carro"],
  ["/prototipo/boas-vindas", "Boas-vindas"],
  ["/prototipo/confirmar", "Confirmar e-mail"],
  ["/prototipo/catalogo", "Catálogo"],
  ["/prototipo/servicos", "Serviços"],
];

function placeName(path: string): string {
  const clean = path.split(/[?#]/)[0];
  return friendly.find(([prefix]) => clean === prefix || clean.startsWith(`${prefix}/`))?.[1] ?? "a página anterior";
}

export function SignIn({ next }: { next?: string }) {
  const router = useRouter();
  const account = useProtoAccount();
  const target = safeNext(next);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [keep, setKeep] = useState(true);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  const errors = {
    email: isValidEmail(email) ? "" : "Informe um e-mail válido.",
    password: isValidPassword(password) ? "" : PASSWORD_RULE,
  };
  const errorFor = (key: "email" | "password") => (touched[key] || submitted) && errors[key] ? errors[key] : undefined;

  const logged = account.hydrated && account.session && !!account.user;
  const hasAccount = account.hydrated && !!account.user;

  /** Para onde ir depois de entrar (regras do ACE-05). */
  function destination(user: { verified: boolean; welcomed: boolean }, listings: number): string {
    if (!user.verified) return "/prototipo/confirmar";
    if (target) return target;
    if (listings > 0) return "/prototipo/meus-carros";
    return user.welcomed ? "/prototipo/meus-carros" : "/prototipo/boas-vindas";
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    setFailed(false);
    if (errors.email) return emailRef.current?.focus();
    if (errors.password) return passwordRef.current?.focus();
    setBusy(true);
    window.setTimeout(() => {
      const user = account.user;
      if (!signIn(email) || !user) {
        setBusy(false);
        setFailed(true);
        requestAnimationFrame(() => alertRef.current?.focus());
        return;
      }
      router.push(destination(user, account.listings.length));
    }, 650);
  }

  function demo() {
    setBusy(true);
    signInDemo();
    router.push(target ?? "/prototipo/meus-carros");
  }

  return (
    <AccountPage>
      <div className="relative">
        <FeTag code="ACE-05" title="Entrar e voltar para onde estava" className="-top-12 left-0" />
        <PageTitle title="Entrar" lead="Acompanhe a venda do seu carro e fale com a gente." />
      </div>

      {target && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="mt-6 rounded-[12px] bg-[var(--paper-3)] px-4 py-3 text-[15px] leading-snug"
        >
          Você veio de: <b className="font-semibold">{placeName(target)}</b>. Depois de entrar, voltamos para lá.
        </motion.p>
      )}

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease }} className="mt-8">
        {logged && account.user && !busy ? (
          <Card>
            <p className="text-[17px]">
              Você já entrou como <b className="font-semibold">{account.user.firstName}</b> ({account.user.email}).
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <SubmitButton type="button" onClick={() => account.user && router.push(destination(account.user, account.listings.length))}>
                Continuar
              </SubmitButton>
              <button
                type="button"
                onClick={signOut}
                className="rounded-full bg-[var(--paper)] py-3.5 text-[16px] font-semibold transition-colors hover:bg-[var(--paper-3)]"
              >
                Não é você? Sair
              </button>
            </div>
          </Card>
        ) : (
          <Card>
            <form noValidate onSubmit={submit} className="flex flex-col gap-5">
              <AnimatePresence initial={false}>
                {failed && (
                  <motion.div
                    ref={alertRef}
                    tabIndex={-1}
                    role="alert"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden rounded-[12px] bg-[#fdecea] text-[15px] text-[#8a1c12] outline-none"
                  >
                    <p className="px-4 py-3">
                      <b className="font-semibold">E-mail ou senha não conferem.</b> Confira e tente de novo, ou{" "}
                      <Link href="/prototipo/recuperar" className="font-semibold underline underline-offset-4">
                        troque a senha
                      </Link>
                      .
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <Field label="E-mail" error={errorFor("email")}>
                {(props) => (
                  <input
                    {...props}
                    ref={emailRef}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="nome@email.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setFailed(false);
                    }}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  />
                )}
              </Field>

              <div className="relative">
                <Field label="Senha" error={errorFor("password")}>
                  {(props) => (
                    <input
                      {...props}
                      ref={passwordRef}
                      type={show ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setFailed(false);
                      }}
                      onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                      className={`${props.className} pr-24`}
                    />
                  )}
                </Field>
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  aria-pressed={show}
                  className="absolute right-2 top-[2.3rem] rounded-full px-3 py-2 text-[14px] font-semibold text-[var(--blue)] hover:bg-white"
                >
                  {show ? "Ocultar" : "Mostrar"}
                </button>
              </div>

              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <FeTag code="ACE-06" title="Sessão: manter conectado e sair" className="-top-9 left-0" />
                <Checkbox checked={keep} onChange={setKeep}>
                  Manter conectado
                </Checkbox>
                <Link href="/prototipo/recuperar" className="text-[15px] font-semibold text-[var(--blue)] underline-offset-4 hover:underline">
                  Esqueci a senha
                </Link>
              </div>

              <SubmitButton busy={busy}>{busy ? "Entrando…" : "Entrar"}</SubmitButton>
            </form>

            <AnimatePresence initial={false}>
              {/* Sem conta neste navegador, a saída fica à vista: quem abre o link do protótipo pela primeira vez não tem conta. */}
              {account.hydrated && !hasAccount && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                  className="mt-5 rounded-[12px] bg-[var(--paper)] p-4"
                >
                  <p className="text-[15px] leading-snug">
                    {failed
                      ? "Neste navegador ainda não existe conta criada no protótipo. Crie uma ou veja as telas com a conta de demonstração."
                      : "Primeira vez no protótipo? Veja as telas de quem já tem conta com a conta de demonstração."}
                  </p>
                  <button
                    type="button"
                    onClick={demo}
                    className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1f2633]"
                  >
                    Entrar com a conta de demonstração <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        )}
      </motion.div>

      <p className="mt-6 text-center text-[16px] text-[var(--ink-mute)]">
        Ainda não tem conta?{" "}
        <Link href="/prototipo/cadastro" className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline">
          Criar conta
        </Link>
      </p>

      <ProtoNote>
        Protótipo: aceita qualquer senha que siga a regra ({PASSWORD_RULE.toLowerCase().replace(/\.$/, "")}) para o e-mail
        da conta criada neste navegador. Sem conta, use a de demonstração (Maria). “Manter conectado” é só visual aqui; no
        produto, desmarcado, a sessão acaba ao fechar o navegador.
      </ProtoNote>
    </AccountPage>
  );
}

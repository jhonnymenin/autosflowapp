"use client";

/**
 * ACE-01 · ACE-03 — Criar conta.
 * Dígitos de CPF e CNPJ conferidos na tela, telefone com DDD, uma regra de
 * senha só, aceite dos termos desmarcado e cadastro repetido com um aviso
 * único, sem dizer se foi o e-mail ou o documento que já existe.
 */
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

import { AccountPage, Card, Checkbox, Field, PageTitle, ProtoNote, SubmitButton } from "../_components/account";
import { ease } from "../_components/motion";
import { FeTag } from "../_components/shell";
import {
  PASSWORD_RULE,
  isValidCNPJ,
  isValidCPF,
  isValidEmail,
  isValidPassword,
  isValidPhone,
  maskCNPJ,
  maskCPF,
  maskDocForDisplay,
  maskPhone,
  onlyDigits,
} from "../_lib/forms";
import { createAccount, useProtoAccount } from "../_lib/session";

type Tipo = "pf" | "pj";
type Key = "name" | "doc" | "email" | "phone" | "password";

interface FieldDef {
  key: Key;
  label: string;
  type?: string;
  inputMode?: "numeric" | "tel" | "email" | "text";
  autoComplete: string;
  placeholder?: string;
}

const FIELDS: Record<Tipo, FieldDef[]> = {
  pf: [
    { key: "name", label: "Nome completo", autoComplete: "name" },
    { key: "doc", label: "CPF", inputMode: "numeric", autoComplete: "off", placeholder: "000.000.000-00" },
    { key: "email", label: "E-mail", type: "email", inputMode: "email", autoComplete: "email", placeholder: "nome@email.com" },
    { key: "phone", label: "Telefone", type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "(11) 99999-9999" },
    { key: "password", label: "Senha", type: "password", autoComplete: "new-password" },
  ],
  pj: [
    { key: "name", label: "Razão social", autoComplete: "organization" },
    { key: "doc", label: "CNPJ", inputMode: "numeric", autoComplete: "off", placeholder: "00.000.000/0000-00" },
    { key: "email", label: "E-mail", type: "email", inputMode: "email", autoComplete: "email", placeholder: "contato@empresa.com" },
    { key: "phone", label: "Telefone", type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "(11) 3333-4444" },
    { key: "password", label: "Senha", type: "password", autoComplete: "new-password" },
  ],
};

/** O que falta, em palavras curtas, para o aviso embaixo do botão. */
const MISSING: Record<Tipo, Record<Key, string>> = {
  pf: { name: "nome e sobrenome", doc: "CPF válido", email: "e-mail", phone: "telefone com DDD", password: "senha" },
  pj: { name: "razão social", doc: "CNPJ válido", email: "e-mail", phone: "telefone com DDD", password: "senha" },
};

function validate(tipo: Tipo, key: Key, value: string): string {
  switch (key) {
    case "name":
      if (tipo === "pf") return value.trim().split(/\s+/).filter(Boolean).length >= 2 ? "" : "Informe nome e sobrenome.";
      return value.trim().length >= 3 ? "" : "Informe a razão social.";
    case "doc":
      if (tipo === "pf") return isValidCPF(value) ? "" : "Confira o CPF. Os números não parecem válidos.";
      return isValidCNPJ(value) ? "" : "Confira o CNPJ. Os números não parecem válidos.";
    case "email":
      return isValidEmail(value) ? "" : "Informe um e-mail válido.";
    case "phone":
      return isValidPhone(value) ? "" : "Informe o telefone com DDD.";
    case "password":
      return isValidPassword(value) ? "" : PASSWORD_RULE;
  }
}

/** Telefone guardado só parcialmente, como no resto do protótipo. */
function maskPhoneForStorage(phone: string): string {
  const d = onlyDigits(phone);
  return `(${d.slice(0, 2)}) ${d.length === 11 ? "9****" : "****"}-**${d.slice(-2)}`;
}

const EMPTY: Record<Key, string> = { name: "", doc: "", email: "", phone: "", password: "" };

export function SignUp() {
  const router = useRouter();
  const account = useProtoAccount();
  const [tipo, setTipo] = useState<Tipo>("pf");
  const [values, setValues] = useState<Record<Key, string>>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [terms, setTerms] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [duplicate, setDuplicate] = useState(false);
  const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const dupRef = useRef<HTMLDivElement>(null);

  const fields = FIELDS[tipo];
  const errors = Object.fromEntries(fields.map((f) => [f.key, validate(tipo, f.key, values[f.key])])) as Record<Key, string>;
  const allValid = fields.every((f) => !errors[f.key]);
  const ready = allValid && terms;
  const missing = [
    ...fields.filter((f) => errors[f.key]).map((f) => MISSING[tipo][f.key]),
    ...(terms ? [] : ["aceite dos Termos e da Política"]),
  ];

  function change(key: Key, raw: string) {
    let value = raw;
    if (key === "doc") value = tipo === "pf" ? maskCPF(raw) : maskCNPJ(raw);
    if (key === "phone") value = maskPhone(raw);
    setValues((v) => ({ ...v, [key]: value }));
    setDuplicate(false);
  }

  function switchTipo(next: Tipo) {
    if (next === tipo) return;
    setTipo(next);
    // Nome e documento mudam de sentido; e-mail, telefone e senha continuam.
    setValues((v) => ({ ...v, name: "", doc: "" }));
    setTouched({});
    setSubmitted(false);
    setDuplicate(false);
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (!allValid || !terms) {
      // Leva o foco ao primeiro campo com problema.
      const first = fields.find((f) => errors[f.key]);
      const target = first
        ? formRef.current?.querySelector<HTMLInputElement>(`[name="${first.key}"]`)
        : formRef.current?.querySelector<HTMLInputElement>('input[type="checkbox"]');
      target?.focus();
      return;
    }
    const email = values.email.trim().toLowerCase();
    const docMasked = maskDocForDisplay(values.doc);
    const existing = account.user;
    const isDuplicate =
      email === "teste@autosflow.com" ||
      (!!existing && (existing.email.toLowerCase() === email || (existing.tipo === tipo && existing.docMasked === docMasked)));
    if (isDuplicate) {
      setDuplicate(true);
      requestAnimationFrame(() => dupRef.current?.focus());
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      createAccount({
        tipo,
        name: values.name.trim(),
        firstName: values.name.trim().split(/\s+/)[0],
        email,
        phone: maskPhoneForStorage(values.phone),
        docMasked,
        marketing,
      });
      router.push("/prototipo/confirmar");
    }, 700);
  }

  return (
    <AccountPage>
      <div className="relative">
        <FeTag code="ACE-01" title="Validar CPF, CNPJ e telefone no cadastro" className="-top-12 left-0" />
        <PageTitle
          title="Criar conta"
          lead={
            <span className="relative inline-block">
              Para quem quer vender um carro com a gente. Quem só quer comprar não precisa de conta.
              <FeTag code="ACE-07" title="Comprador sem cadastro: identificação leve" phase="Fase 2" className="left-0 top-full mt-2" />
            </span>
          }
        />
      </div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease }} className="mt-10">
        <Card>
          <div role="group" aria-label="Tipo de conta" className="grid grid-cols-2 gap-1 rounded-full bg-[var(--paper)] p-1">
            {(["pf", "pj"] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tipo === t}
                onClick={() => switchTipo(t)}
                className="relative rounded-full py-3 text-[15px] font-semibold transition-colors"
              >
                {tipo === t && (
                  <motion.span layoutId="tipo-conta" className="absolute inset-0 rounded-full bg-[var(--ink)]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className={`relative ${tipo === t ? "text-white" : "text-[var(--ink)]"}`}>{t === "pf" ? "Pessoa Física" : "Pessoa Jurídica"}</span>
              </button>
            ))}
          </div>

          <form ref={formRef} noValidate onSubmit={submit} className="mt-7 flex flex-col gap-5">
            {fields.map((f) => {
              const show = submitted || touched[f.key];
              const error = show ? errors[f.key] : "";
              return (
                <Field key={`${tipo}-${f.key}`} label={f.label} error={error || undefined} hint={!error && f.key === "password" ? PASSWORD_RULE : undefined}>
                  {(props) => (
                    <input
                      {...props}
                      name={f.key}
                      type={f.type ?? "text"}
                      inputMode={f.inputMode}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      value={values[f.key]}
                      onChange={(event) => change(f.key, event.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, [f.key]: true }))}
                    />
                  )}
                </Field>
              );
            })}

            <AnimatePresence>
              {duplicate && (
                <motion.div
                  ref={dupRef}
                  tabIndex={-1}
                  role="alert"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-[12px] bg-[#fff3d6] px-4 py-4 text-[15.5px] text-[#6b4500] outline-none"
                >
                  <b className="font-semibold">Esse cadastro já existe. Quer entrar?</b>
                  <span className="mt-3 flex flex-wrap gap-3">
                    <Link href="/prototipo/entrar" className="rounded-full bg-[var(--ink)] px-5 py-2.5 font-semibold text-white">
                      Entrar
                    </Link>
                    <Link href="/prototipo/recuperar" className="rounded-full bg-white px-5 py-2.5 font-semibold text-[var(--ink)]">
                      Esqueci a senha
                    </Link>
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative mt-1 flex flex-col gap-4">
              <FeTag code="ACE-03" title="Termos de Uso e Política de Privacidade" className="-top-10 right-0" />
              <Checkbox checked={terms} onChange={setTerms}>
                Li e aceito os{" "}
                <a href="/prototipo/termos" target="_blank" rel="noopener" className="font-semibold text-[var(--blue)] underline underline-offset-4">
                  Termos de Uso
                </a>{" "}
                e a{" "}
                <a href="/prototipo/privacidade" target="_blank" rel="noopener" className="font-semibold text-[var(--blue)] underline underline-offset-4">
                  Política de Privacidade
                </a>
                .
              </Checkbox>
              <Checkbox checked={marketing} onChange={setMarketing}>
                Quero receber novidades por e-mail <span className="text-[var(--ink-mute)]">(opcional)</span>.
              </Checkbox>
              {submitted && !terms && (
                <p role="alert" className="text-[14px] font-medium text-[#b42318]">
                  Para criar a conta, marque o aceite dos Termos de Uso e da Política de Privacidade.
                </p>
              )}
            </div>

            <div className="mt-2">
              <SubmitButton busy={busy} disabled={!ready}>
                {busy ? "Criando sua conta…" : "Criar conta"}
              </SubmitButton>
              {!ready && (
                <p aria-live="polite" className="mt-3 text-center text-[14px] text-[var(--ink-mute)]">
                  Falta: {missing.join(", ")}.
                </p>
              )}
            </div>
          </form>
        </Card>
      </motion.div>

      <p className="mt-6 text-center text-[16px] text-[var(--ink-mute)]">
        Já tem conta?{" "}
        <Link href="/prototipo/entrar" className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline">
          Entrar
        </Link>
      </p>

      <ProtoNote>
        Protótipo: nada sai deste navegador. A senha não é guardada e o documento fica só mascarado. Para ver o aviso de
        cadastro repetido, use o e-mail <b>teste@autosflow.com</b>. Os Termos abrem em outra aba e o formulário continua preenchido.
      </ProtoNote>
    </AccountPage>
  );
}

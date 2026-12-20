"use client";

/**
 * ACE-04 — Boas-vindas depois de confirmar o e-mail.
 * Aparece uma vez: quem já viu, ou já tem carro cadastrado, vai direto para
 * "Meus carros". Três caminhos, a linha do tempo da venda e um WhatsApp discreto.
 */
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { contact } from "@/data/brand";

import { AccountPage, RequireSession } from "../_components/account";
import { Car, Search, Sparkle, WhatsApp } from "../_components/icons";
import { ease } from "../_components/motion";
import { FeTag } from "../_components/shell";
import { markWelcomed, useProtoAccount } from "../_lib/session";

const paths = [
  {
    href: "/prototipo/vender",
    title: "Cadastrar meu carro",
    text: "Placa, quilometragem e fotos. Leva uns 5 minutos.",
    Icon: Car,
    primary: true,
  },
  {
    href: "/prototipo/catalogo",
    title: "Ver o catálogo",
    text: "Veja como os carros aparecem para quem compra.",
    Icon: Search,
    primary: false,
  },
  {
    href: "/prototipo/servicos",
    title: "Conhecer os serviços",
    text: "Vistoria, laudo, fotos e o que mais fazemos por você.",
    Icon: Sparkle,
    primary: false,
  },
] as const;

const steps = [
  { title: "Vistoria", text: "Agendamos um horário para olhar o carro com calma." },
  { title: "Laudo", text: "Você recebe o laudo e o preço sugerido." },
  { title: "Anúncio", text: "Fotos profissionais e anúncio no ar." },
  { title: "Venda", text: "Cuidamos das visitas, da negociação e da papelada." },
];

export function Welcome() {
  return (
    <RequireSession>
      <WelcomeContent />
    </RequireSession>
  );
}

function WelcomeContent() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const { user, listings } = useProtoAccount();
  // Guarda se já tinha visto antes desta visita: a tela marca "visto" ao abrir.
  const [seenBefore] = useState(() => !!user?.welcomed);
  const leave = listings.length > 0 || seenBefore;

  useEffect(() => {
    if (leave) {
      router.replace("/prototipo/meus-carros");
      return;
    }
    markWelcomed();
  }, [leave, router]);

  if (!user || leave) return null;

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    animate: reduce ? { opacity: 1 } : { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <AccountPage width="wide">
      <div className="relative">
        <FeTag code="ACE-04" title="Boas-vindas com os próximos passos" className="-top-12 left-0" />
        <motion.p {...rise(0)} className="t-spec text-[var(--ink-mute)]">
          Conta confirmada
        </motion.p>
        <motion.h1 {...rise(0.05)} className="t-display mt-3">
          <span className="whitespace-nowrap">Bem-vindo(a),</span> {user.firstName}!
        </motion.h1>
        <motion.p {...rise(0.12)} className="t-lead mt-5 max-w-[36rem] text-[var(--body)]">
          Sua conta está pronta. Quando quiser vender, a gente cuida da vistoria, do anúncio e da negociação. Por onde
          quer começar?
        </motion.p>
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {paths.map(({ href, title, text, Icon, primary }, i) => (
          <motion.li key={href} {...rise(0.2 + i * 0.07)}>
            <Link
              href={href}
              className={`group flex h-full flex-col p-6 transition-colors duration-300 sm:p-8 ${
                primary ? "bg-[var(--blue)] text-white hover:bg-[var(--blue-hover)]" : "bg-white text-[var(--ink)] hover:bg-[var(--paper-3)]"
              }`}
            >
              <Icon className="h-7 w-7" />
              <span className="mt-10 text-[22px] font-semibold leading-tight">{title}</span>
              <span className={`mt-2 text-[16px] leading-snug ${primary ? "text-white/85" : "text-[var(--body)]"}`}>
                {text}
              </span>
              <span className="link-caps mt-auto pt-8">{primary ? "Começar" : "Abrir"}</span>
            </Link>
          </motion.li>
        ))}
      </ul>

      <motion.section {...rise(0.45)} aria-labelledby="como-funciona" className="mt-16">
        <h2 id="como-funciona" className="t-title">
          Como a venda anda
        </h2>
        <ol className="mt-6 grid grid-cols-2 gap-px bg-[var(--hairline)] lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-white p-5 sm:p-7">
              <span className="t-num text-[15px] text-[var(--blue)]">{i + 1}</span>
              <p className="mt-4 text-[18px] font-semibold text-[var(--ink)]">{step.title}</p>
              <p className="mt-1.5 text-[15px] leading-snug text-[var(--body)]">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[15px] text-[var(--ink-mute)]">
          Você acompanha cada etapa em <b className="font-semibold text-[var(--ink)]">Meus carros</b>.
        </p>
      </motion.section>

      <motion.p {...rise(0.55)} className="mt-12">
        <a
          href={`https://wa.me/${contact.whatsappE164}?text=${encodeURIComponent("Olá! Acabei de criar minha conta na AutosFlow e tenho uma dúvida.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--ink)] underline-offset-4 transition-colors hover:text-[var(--blue)] hover:underline"
        >
          <WhatsApp className="h-5 w-5" />
          Falar com a gente no WhatsApp
        </a>
      </motion.p>
    </AccountPage>
  );
}

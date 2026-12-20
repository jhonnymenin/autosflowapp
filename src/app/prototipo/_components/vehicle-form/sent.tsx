"use client";

/**
 * VEI-07 — confirmação depois do envio: o que acontece agora, o status
 * (sem data até a equipe agendar), o mesmo valor do cadastro e a linha do
 * tempo cadastro → vistoria → laudo → anúncio → venda.
 */
import { motion, useReducedMotion } from "motion/react";

import { timelineIndex, useProtoAccount } from "../../_lib/session";
import { AccountPage, Card } from "../account";
import { Check, MapPin } from "../icons";
import { ease } from "../motion";
import { FeTag } from "../shell";
import { PillLink } from "../ui";
import { money } from "./data";
import { ESTIMATE_NOTE, NET_NOTE, ValuationLines } from "./valuation-panel";
import { InspectionDate, StatusPill, carTitle } from "./status";
import { StatusTimeline } from "./timeline";

export function SentConfirmation({ id }: { id?: string }) {
  const { listings } = useProtoAccount();
  const reduce = useReducedMotion();
  const listing = listings.find((item) => item.id === id) ?? null;

  if (!listing) {
    return (
      <AccountPage>
        <Card className="text-center">
          <h1 className="t-title">Não achamos esse cadastro</h1>
          <p className="mt-3 text-[17px] text-[var(--ink-mute)]">
            Ele pode ter sido feito em outro navegador. Seus carros enviados ficam em Meus carros.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <PillLink href="/prototipo/meus-carros" size="md">
              Ver meus carros
            </PillLink>
            <PillLink href="/prototipo/vender" tone="ghost-paper" size="md" magnetic={false}>
              Cadastrar carro
            </PillLink>
          </div>
        </Card>
      </AccountPage>
    );
  }

  const v = listing.valuation;

  return (
    <AccountPage width="wide">
      <div className="relative">
        <FeTag code="VEI-07" title="Acompanhar o carro depois do envio" className="-top-12 left-0" />
        <motion.span
          aria-hidden="true"
          initial={reduce ? false : { scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className="grid h-16 w-16 place-items-center rounded-full bg-[var(--blue)] text-white"
        >
          <Check className="h-8 w-8" />
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: reduce ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="t-display mt-6 text-[clamp(2.2rem,4.4vw,3.6rem)]"
        >
          Recebemos seu carro!
        </motion.h1>
        <p className="mt-4 text-[17px] leading-relaxed text-[var(--ink-mute)]">
          A equipe vai combinar a data da vistoria com você. Avisamos por e-mail a cada novo passo.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: reduce ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
        className="mt-10 grid gap-6 md:grid-cols-[minmax(0,1fr)_20rem]"
      >
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StatusPill status={listing.status} />
            <span className="text-[13.5px] text-[var(--ink-mute)]">Cadastro {listing.id}</span>
          </div>
          <h2 className="t-title mt-5">{carTitle(listing)}</h2>
          <p className="mt-1.5 text-[15.5px] text-[var(--ink-mute)]">
            {listing.version} · {listing.km.toLocaleString("pt-BR")} km
          </p>

          <div className="mt-6">
            <StatusTimeline current={timelineIndex(listing.status)} />
          </div>

          <div className="mt-7 flex flex-col gap-2.5 rounded-[12px] bg-[var(--paper-2)] p-4">
            <InspectionDate listing={listing} />
            <p className="flex items-start gap-2 text-[15px]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {listing.point}
                <span className="block text-[var(--ink-mute)]">
                  {listing.address} · {listing.city}
                </span>
              </span>
            </p>
          </div>

          <h3 className="mt-7 text-[15px] font-semibold">O que acontece agora</h3>
          <ul className="mt-2.5 flex flex-col gap-2 text-[15px] leading-snug text-[var(--ink-mute)]">
            <li>A equipe confere o cadastro e combina com você o dia da vistoria.</li>
            <li>Na vistoria, o laudo confirma o estado do carro e o preço final.</li>
            <li>Com o laudo, o carro ganha fotos e entra no anúncio.</li>
          </ul>
        </Card>

        <Card>
          <h2 className="text-[17px] font-semibold">A estimativa que você viu</h2>
          <div className="mt-4">
            <ValuationLines valuation={v} compact />
          </div>
          <div className="mt-5 rounded-[12px] bg-[var(--paper-2)] p-4">
            <p className="text-[13.5px] font-semibold text-[var(--ink-mute)]">Faixa estimada de venda</p>
            <p className="t-num mt-1 text-[1.25rem]">
              {money(v.min)} a {money(v.max)}
            </p>
          </div>
          <div className="mt-3 rounded-[12px] bg-[var(--ink)] p-4 text-white">
            <p className="text-[13.5px] font-semibold text-white/70">Fica para você, cerca de</p>
            <p className="t-num mt-1 text-[1.25rem]">{money(v.net)}</p>
          </div>
          <p className="mt-3 text-[13px] leading-snug text-[var(--ink-mute)]">{NET_NOTE}</p>
          <p className="mt-2 text-[14px] font-medium">{ESTIMATE_NOTE}</p>
        </Card>
      </motion.div>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <PillLink href="/prototipo/meus-carros">Ver meus carros</PillLink>
        <PillLink href="/prototipo/vender" tone="ghost-paper" magnetic={false}>
          Cadastrar outro carro
        </PillLink>
      </div>
    </AccountPage>
  );
}

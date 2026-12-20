"use client";

/**
 * VEI-07 — Meus carros. As abas "Meus carros" e "Vistorias" leem o mesmo
 * registro: mesmo status, mesma data (quando existe) e mesmo valor, sempre
 * chamado de estimativa.
 *
 * VEI-08 (backoffice) ainda não vira tela: o controle "simular a equipe"
 * avança a etapa para a apresentação mostrar as duas abas mudando juntas.
 * O painel completo de quem vende (PNL) é o próximo pacote.
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";

import {
  advanceListing,
  statusLabels,
  timelineIndex,
  timelineSteps,
  useProtoAccount,
  type ProtoListing,
} from "../../_lib/session";
import { AccountPage, Card, PageTitle, ProtoNote } from "../account";
import { Car, MapPin } from "../icons";
import { ease } from "../motion";
import { FeTag, useProto } from "../shell";
import { PillLink } from "../ui";
import { EstimateLine, InspectionDate, StatusPill, carTitle } from "./status";
import { StatusTimeline } from "./timeline";

type Tab = "carros" | "vistorias";

export function MyCars() {
  const { listings } = useProtoAccount();
  const [tab, setTab] = useState<Tab>("carros");
  const reduce = useReducedMotion();
  const baseId = useId();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs: { key: Tab; label: string }[] = [
    { key: "carros", label: "Meus carros" },
    { key: "vistorias", label: "Vistorias" },
  ];

  function onTabKey(event: React.KeyboardEvent, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setTab(tabs[next].key);
    tabsRef.current[next]?.focus();
  }

  return (
    <AccountPage width="wide">
      <div className="relative">
        <FeTag code="VEI-07" title="Meus carros e Vistorias contam a mesma história" className="-top-12 left-0" />
        <PageTitle
          title="Meus carros"
          lead="Acompanhe cada carro do cadastro à venda. Avisamos por e-mail a cada novo passo."
        />
      </div>

      {listings.length === 0 ? (
        <Card className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Car className="h-8 w-8 shrink-0 text-[var(--ink)]" />
            <div>
              <h2 className="text-[20px] font-semibold text-[var(--ink)]">Nenhum carro cadastrado ainda</h2>
              <p className="mt-1 text-[15px] text-[var(--body)]">
                Cadastre o seu e veja quanto ele vale, em poucos minutos.
              </p>
            </div>
          </div>
          <PillLink href="/prototipo/vender" size="md">
            Cadastrar carro
          </PillLink>
        </Card>
      ) : (
        <>
          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:border-b sm:border-[var(--hairline-strong)]">
            <div className="border-b border-[var(--hairline-strong)] sm:border-b-0">
              <div role="tablist" aria-label="Seus carros" className="-mb-px flex gap-8">
                {tabs.map((t, i) => {
                  const on = tab === t.key;
                  return (
                    <button
                      key={t.key}
                      ref={(el) => {
                        tabsRef.current[i] = el;
                      }}
                      id={`${baseId}-tab-${t.key}`}
                      role="tab"
                      type="button"
                      aria-selected={on}
                      aria-controls={`${baseId}-painel-${t.key}`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setTab(t.key)}
                      onKeyDown={(event) => onTabKey(event, i)}
                      className="tab py-4"
                    >
                      {t.label} <span className="ml-1 text-[var(--ink-mute)]">{listings.length}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <PillLink href="/prototipo/vender" tone="ghost-paper" size="md" className="self-start sm:mb-3 sm:self-auto">
              Cadastrar outro carro
            </PillLink>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              id={`${baseId}-painel-${tab}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${tab}`}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="mt-6 flex flex-col gap-5"
            >
              {listings.map((listing) =>
                tab === "carros" ? (
                  <CarRow key={listing.id} listing={listing} />
                ) : (
                  <InspectionRow key={listing.id} listing={listing} />
                ),
              )}
            </motion.div>
          </AnimatePresence>
        </>
      )}

      <ProtoNote>
        Protótipo: os carros ficam só neste navegador. O painel completo de quem vende (PNL) é o próximo pacote do
        material; aqui fica o essencial do VEI-07.
      </ProtoNote>
    </AccountPage>
  );
}

function CarRow({ listing }: { listing: ProtoListing }) {
  return (
    <Card className="relative">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="t-title text-[var(--ink)]">{carTitle(listing)}</h2>
          <p className="mt-1 text-[15px] text-[var(--body)]">
            {listing.version} · {listing.km.toLocaleString("pt-BR")} km · Cadastro {listing.id}
          </p>
        </div>
        <StatusPill status={listing.status} />
      </div>
      <div className="mt-6">
        <StatusTimeline current={timelineIndex(listing.status)} />
      </div>
      <div className="mt-6 flex flex-col gap-2 border-t border-[var(--hairline)] pt-5">
        <InspectionDate listing={listing} />
        <EstimateLine listing={listing} />
      </div>
      <TeamSimulator listing={listing} />
    </Card>
  );
}

function InspectionRow({ listing }: { listing: ProtoListing }) {
  return (
    <Card className="relative">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="t-title text-[var(--ink)]">Vistoria do {carTitle(listing)}</h2>
          <p className="mt-1 text-[14px] text-[var(--ink-mute)]">Cadastro {listing.id}</p>
        </div>
        <StatusPill status={listing.status} />
      </div>
      <dl className="mt-6 grid gap-x-8 gap-y-5 border-t border-[var(--hairline)] pt-5 text-[15px] text-[var(--ink)] sm:grid-cols-2">
        <div>
          <dt className="t-spec text-[var(--ink-mute)]">Quando</dt>
          <dd className="mt-1.5">
            <InspectionDate listing={listing} />
          </dd>
        </div>
        <div>
          <dt className="t-spec text-[var(--ink-mute)]">Onde</dt>
          <dd className="mt-1.5 flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {listing.point}
              <span className="block text-[var(--ink-mute)]">
                {listing.address} · {listing.city}
              </span>
            </span>
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="t-spec text-[var(--ink-mute)]">Valor</dt>
          <dd className="mt-1.5">
            <EstimateLine listing={listing} />
          </dd>
        </div>
      </dl>
      <TeamSimulator listing={listing} />
    </Card>
  );
}

/** Controle de apresentação: faz o papel da equipe no backoffice (VEI-08). */
function TeamSimulator({ listing }: { listing: ProtoListing }) {
  const { toast } = useProto();
  const index = timelineIndex(listing.status);
  const last = index === timelineSteps.length - 1;
  return (
    <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border border-dashed border-[var(--hairline-strong)] p-4">
      <FeTag code="VEI-08" title="Backoffice: equipe atualiza o status" className="-top-4 right-3" />
      <p className="text-[14px] text-[var(--ink-mute)]">
        <span className="font-semibold text-[var(--ink)]">Controle de apresentação.</span> Faz o papel da equipe, que no
        produto atualiza o status no backoffice.
      </p>
      <button
        type="button"
        disabled={last}
        onClick={() => {
          advanceListing(listing.id);
          const order = [
            "aguardando-agendamento",
            "vistoria-agendada",
            "laudo-em-analise",
            "anunciado",
            "vendido",
          ] as const;
          toast(`Equipe avançou para: ${statusLabels[order[Math.min(order.length - 1, index + 1)]]}`);
        }}
        className="btn btn-ink btn-sm py-2.5"
      >
        {last ? "Última etapa" : "Simular a equipe (VEI-08): avançar etapa"}
      </button>
    </div>
  );
}

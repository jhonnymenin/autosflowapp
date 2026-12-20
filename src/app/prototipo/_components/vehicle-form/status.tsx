"use client";

/**
 * VEI-07 — status, data e valor de um carro enviado. Usados na confirmação,
 * em "Meus carros" e em "Vistorias", para as telas contarem a mesma história:
 * mesmo status, mesma data (quando existe) e mesmo valor, sempre "estimativa".
 */
import { statusLabels, timelineIndex, type ProtoListing } from "../../_lib/session";
import { Calendar, Check, Clock } from "../icons";
import { formatInspection, money } from "./data";

/** Cor só no ponto: cinza esperando a equipe, azul em andamento, verde no ar, tinta vendido. */
const dot: Record<ProtoListing["status"], string> = {
  "aguardando-agendamento": "bg-[var(--ink-soft)]",
  "vistoria-agendada": "bg-[var(--blue)]",
  "laudo-em-analise": "bg-[var(--blue)]",
  anunciado: "bg-[var(--success)]",
  vendido: "bg-[var(--ink)]",
};

export function StatusPill({ status }: { status: ProtoListing["status"] }) {
  const done = status === "vendido";
  return (
    <span className="inline-flex items-center gap-2 border border-[var(--hairline-strong)] bg-white px-2.5 py-1 text-[13px] font-semibold text-[var(--ink)]">
      {done ? (
        <Check className="h-3.5 w-3.5" />
      ) : status === "aguardando-agendamento" ? (
        <Clock className="h-3.5 w-3.5 text-[var(--ink-mute)]" />
      ) : (
        <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dot[status]}`} />
      )}
      {statusLabels[status]}
    </span>
  );
}

/** A frase da data: sem data inventada enquanto a equipe não agendou. */
export function inspectionText(listing: ProtoListing): string {
  if (!listing.inspectionAt) return "Data a combinar com a equipe";
  const when = formatInspection(listing.inspectionAt);
  return timelineIndex(listing.status) > 1 ? `Feita em ${when}` : `Agendada para ${when}`;
}

export function InspectionDate({ listing, className }: { listing: ProtoListing; className?: string }) {
  return (
    <p className={`flex items-center gap-2 text-[15px] ${listing.inspectionAt ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-mute)]"} ${className ?? ""}`}>
      <Calendar className="h-4 w-4 shrink-0" />
      {inspectionText(listing)}
    </p>
  );
}

export const carTitle = (listing: Pick<ProtoListing, "make" | "model" | "year">) => `${listing.make} ${listing.model} ${listing.year}`;

/** O valor guardado no envio, igual em todas as telas. */
export function EstimateLine({ listing, onNight }: { listing: ProtoListing; onNight?: boolean }) {
  const v = listing.valuation;
  return (
    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
      <p className="text-[15px]">
        <span className={onNight ? "text-[var(--on-night-mute)]" : "text-[var(--ink-mute)]"}>Faixa estimada </span>
        <span className="t-num">
          {money(v.min)} a {money(v.max)}
        </span>
      </p>
      <p className="text-[15px]">
        <span className={onNight ? "text-[var(--on-night-mute)]" : "text-[var(--ink-mute)]"}>Fica para você, cerca de </span>
        <span className="t-num">{money(v.net)}</span>
        <span className={onNight ? "text-[var(--on-night-mute)]" : "text-[var(--ink-mute)]"}> (estimativa)</span>
      </p>
    </div>
  );
}

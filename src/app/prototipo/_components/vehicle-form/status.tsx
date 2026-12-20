"use client";

/**
 * VEI-07 — status, data e valor de um carro enviado. Usados na confirmação,
 * em "Meus carros" e em "Vistorias", para as telas contarem a mesma história:
 * mesmo status, mesma data (quando existe) e mesmo valor, sempre "estimativa".
 */
import { statusLabels, timelineIndex, type ProtoListing } from "../../_lib/session";
import { Calendar, Check, Clock } from "../icons";
import { formatInspection, money } from "./data";

const tone: Record<ProtoListing["status"], string> = {
  "aguardando-agendamento": "bg-[var(--paper)] text-[var(--ink)]",
  "vistoria-agendada": "bg-[#e3ecff] text-[#0b46b8]",
  "laudo-em-analise": "bg-[#fff3d6] text-[#6b4500]",
  anunciado: "bg-[#e1f4e8] text-[#0f5e33]",
  vendido: "bg-[var(--ink)] text-white",
};

export function StatusPill({ status }: { status: ProtoListing["status"] }) {
  const done = status === "vendido";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13.5px] font-semibold ${tone[status]}`}>
      {done ? <Check className="h-3.5 w-3.5" /> : status === "aguardando-agendamento" ? <Clock className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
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
    <p className={`flex items-center gap-2 text-[15px] ${listing.inspectionAt ? "font-semibold" : "text-[var(--ink-mute)]"} ${className ?? ""}`}>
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
        <span className={onNight ? "text-white/70" : "text-[var(--ink-mute)]"}>Faixa estimada </span>
        <span className="t-num">
          {money(v.min)} a {money(v.max)}
        </span>
      </p>
      <p className="text-[15px]">
        <span className={onNight ? "text-white/70" : "text-[var(--ink-mute)]"}>Fica para você, cerca de </span>
        <span className="t-num">{money(v.net)}</span>
        <span className={onNight ? "text-white/70" : "text-[var(--ink-mute)]"}> (estimativa)</span>
      </p>
    </div>
  );
}

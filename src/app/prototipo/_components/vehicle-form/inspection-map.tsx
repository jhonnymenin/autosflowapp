"use client";

/**
 * VEI-05 — mapa ILUSTRATIVO (desenho, não é mapa real): a casa no centro,
 * os pontos de vistoria em volta e o alfinete no ponto escolhido. No produto,
 * entra o mapa de verdade com os endereços da rede credenciada.
 */
import { motion, useReducedMotion } from "motion/react";

import { ease } from "../motion";
import type { InspectionPoint } from "./data";

const W = 400;
const H = 250;
const HOME: [number, number] = [50, 52];

const xy = ([x, y]: [number, number]) => [(x / 100) * W, (y / 100) * H] as const;

export function InspectionMap({
  points,
  selectedId,
  place,
}: {
  points: InspectionPoint[];
  selectedId: string | null;
  /** Bairro e cidade, quando o CEP foi encontrado. */
  place: string | null;
}) {
  const reduce = useReducedMotion();
  const selected = points.find((p) => p.id === selectedId) ?? null;
  const [hx, hy] = xy(HOME);
  const fixed = points.filter((p) => !p.mobile);
  const label = selected
    ? selected.mobile
      ? `Mapa ilustrativo: a vistoria vai até o seu endereço${place ? `, em ${place}` : ""}.`
      : `Mapa ilustrativo: ${selected.name}, a ${selected.km.toLocaleString("pt-BR")} km do seu endereço.`
    : "Mapa ilustrativo da região.";

  return (
    <figure className="relative overflow-hidden rounded-[6px] bg-[#e3e2dc]">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full">
        {/* Quadras */}
        <g fill="#efeee9">
          {Array.from({ length: 6 }, (_, c) =>
            Array.from({ length: 4 }, (_, r) => (
              <rect key={`${c}-${r}`} x={c * 70 - 8 + (r % 2) * 14} y={r * 66 - 10} width={58} height={54} rx={3} />
            )),
          )}
        </g>
        {/* Rio e marginal */}
        <path d="M-10 214 C 80 196, 150 236, 240 214 S 380 186, 420 204" fill="none" stroke="#c9d7f0" strokeWidth={16} strokeLinecap="round" />
        <path d="M-10 196 C 80 178, 150 218, 240 196 S 380 168, 420 186" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
        {/* Avenidas */}
        <path d="M-10 40 L 420 112" stroke="#ffffff" strokeWidth={7} />
        <path d="M150 -10 L 236 270" stroke="#ffffff" strokeWidth={7} />
        <path d="M330 -10 L 300 270" stroke="#ffffff" strokeWidth={4} />

        {/* Ligação do endereço ao ponto escolhido */}
        {selected && !selected.mobile && (
          <motion.path
            key={selected.id}
            d={`M${hx} ${hy} L ${xy(selected.pin)[0]} ${xy(selected.pin)[1]}`}
            stroke="var(--blue)"
            strokeWidth={3}
            strokeDasharray="2 7"
            strokeLinecap="round"
            fill="none"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease }}
          />
        )}

        {/* Pontos fixos */}
        {fixed.map((point) => {
          const [x, y] = xy(point.pin);
          const on = point.id === selectedId;
          return (
            <g key={point.id} transform={`translate(${x} ${y})`}>
              {on && <circle cy={-21} r={16} fill="var(--blue)" opacity={0.25} className="ping" style={{ transformOrigin: "center", transformBox: "fill-box" }} />}
              <motion.g
                initial={false}
                animate={{ scale: on ? 1.15 : 1 }}
                transition={{ duration: 0.4, ease }}
              >
                <path d="M0 0 C -9 -12, -11 -16, -11 -21 A 11 11 0 1 1 11 -21 C 11 -16, 9 -12, 0 0 Z" fill={on ? "var(--blue)" : "#585d68"} />
                <circle cy={-21} r={4.2} fill="#ffffff" />
              </motion.g>
              <text y={16} textAnchor="middle" fontSize={12} fontWeight={700} fill={on ? "var(--blue)" : "#585d68"}>
                {point.km.toLocaleString("pt-BR")} km
              </text>
            </g>
          );
        })}

        {/* O endereço da pessoa */}
        <g transform={`translate(${hx} ${hy})`}>
          {selected?.mobile && <circle r={18} fill="var(--blue)" opacity={0.25} className="ping" style={{ transformOrigin: "center", transformBox: "fill-box" }} />}
          <circle r={13} fill="var(--ink)" />
          <path d="M-6 1 L0 -5 L6 1 M-4 -1 V5 H4 V-1" fill="none" stroke="#ffffff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          <text y={30} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--ink)">
            {selected?.mobile ? "Vamos até você" : "Seu endereço"}
          </text>
        </g>
      </svg>
      <figcaption className="absolute bottom-2 right-3 rounded-full bg-white/85 px-2.5 py-1 text-[12px] font-medium text-[var(--ink-mute)]">
        Mapa ilustrativo
      </figcaption>
    </figure>
  );
}

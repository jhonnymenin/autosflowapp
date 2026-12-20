"use client";

/**
 * CAT-05 — um card só para o catálogo e para a home (FE-04), para os selos
 * ficarem iguais nos dois lugares.
 *
 * - `listing` (catálogo): card inteiro clicável, com "Ver detalhes".
 * - `compact` (home, trilho do FE-04): mais enxuto, com o coração de favoritar.
 *
 * Sobre a foto: "Laudo NN/100" (só quando há laudo), a placa já mascarada no
 * servidor (KMV***3) e até 2 selos de destaque. Foto quebrada vira um
 * substituto neutro, sem o texto alternativo solto.
 */
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import Image from "@/components/image";

import { badgeLabels, type BadgeKey, type ProtoCar } from "../_lib/types";
import { ArrowRight, Car, Heart, MapPin } from "./icons";
import { useProto } from "./shell";

const badgeTone: Record<BadgeKey, string> = {
  verified: "bg-[var(--blue)] text-white",
  "baixa-km": "bg-white text-[var(--ink)]",
  "abaixo-fipe": "bg-[#0f9d63] text-white",
  "super-preco": "bg-[var(--signal)] text-[var(--ink)]",
  hibrido: "bg-white text-[#0c7a4c]",
  assistida: "bg-[var(--ink)] text-white",
};

/** Ordem de destaque: no máximo 2 sobre a foto (o laudo já diz "Verified"). */
const HIGHLIGHT_ORDER: BadgeKey[] = ["abaixo-fipe", "super-preco", "baixa-km", "hibrido", "assistida", "verified"];

export function highlightsOf(car: ProtoCar): BadgeKey[] {
  return HIGHLIGHT_ORDER.filter((key) => car.badges.includes(key) && !(key === "verified" && car.laudo)).slice(0, 2);
}

export function VehicleCard({
  car,
  variant = "listing",
  reason,
  priority,
  linkRef,
}: {
  car: ProtoCar;
  variant?: "listing" | "compact";
  /** CAT-04: por que este carro foi sugerido ("Mesma carroceria · Preço parecido"). */
  reason?: string;
  priority?: boolean;
  linkRef?: React.Ref<HTMLAnchorElement>;
}) {
  const listing = variant === "listing";
  const [failed, setFailed] = useState<Set<string>>(() => new Set());
  const photos = car.photos.slice(0, 3).filter((p) => !failed.has(p.src));
  const [photo, setPhoto] = useState(0);
  const current = Math.min(photo, Math.max(0, photos.length - 1));
  const highlights = highlightsOf(car);

  const sizes = listing
    ? "(min-width: 1536px) 22vw, (min-width: 1024px) 28vw, (min-width: 640px) 46vw, 92vw"
    : "(min-width: 1280px) 19vw, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 72vw";

  return (
    <article className="group @container relative flex h-full flex-col">
      <Link
        ref={linkRef}
        href={`/veiculos/${car.slug}`}
        data-cursor="Ver"
        className="flex h-full flex-col rounded-[8px] outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)]"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse" || photos.length < 2) return;
          const rect = event.currentTarget.getBoundingClientRect();
          const next = Math.min(photos.length - 1, Math.floor(((event.clientX - rect.left) / rect.width) * photos.length));
          if (next !== current) setPhoto(next);
        }}
        onPointerLeave={() => setPhoto(0)}
      >
        <span className="relative block aspect-[4/3] overflow-hidden rounded-[6px] bg-[var(--paper-3)]">
          {photos.length > 0 ? (
            photos.map((p, i) => (
              <Image
                key={p.src}
                src={p.src}
                alt={i === 0 ? `${car.make} ${car.model} ${car.version}` : ""}
                fill
                priority={priority && i === 0}
                sizes={sizes}
                onError={() => setFailed((prev) => new Set(prev).add(p.src))}
                className={`object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${i === current ? "opacity-100" : "opacity-0"}`}
              />
            ))
          ) : (
            <span className="absolute inset-0 grid place-items-center bg-[var(--paper-3)] text-[var(--ink-mute)]">
              <span className="flex flex-col items-center gap-2">
                <Car className="h-10 w-10" />
                <span className="text-[13px] font-medium">Foto em breve</span>
              </span>
            </span>
          )}

          {/* Selos de cima: laudo e placa mascarada. */}
          {(car.laudo || car.maskedPlate) && (
            <span className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              {car.laudo && (
                <span className="inline-flex items-baseline gap-1 rounded-full bg-white py-1 pr-2.5 pl-2.5 text-[13px] font-semibold text-[#0a7a55]">
                  Laudo <span className="t-num text-[13px]">{car.laudo}/100</span>
                </span>
              )}
              {car.maskedPlate && (
                <span
                  title="Placa parcialmente oculta"
                  className="t-num rounded-full bg-[var(--ink)] px-2.5 py-1 text-[13px] tracking-[0.04em] text-white"
                >
                  <span className="sr-only">Placa parcialmente oculta: </span>
                  {car.maskedPlate}
                </span>
              )}
            </span>
          )}

          {highlights.length > 0 && (
            <span className="absolute bottom-4 left-3 flex flex-wrap gap-1.5">
              {highlights.map((badge) => (
                <span key={badge} className={`t-spec rounded-full px-2.5 py-1 text-[12.5px] ${badgeTone[badge]}`}>
                  {badgeLabels[badge]}
                </span>
              ))}
            </span>
          )}

          {photos.length > 1 && (
            <span
              aria-hidden="true"
              className="absolute inset-x-3 bottom-1.5 flex gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              {photos.map((p, i) => (
                <span
                  key={p.src}
                  className={`h-[3px] flex-1 rounded-full transition-colors ${i === current ? "bg-white" : "bg-white/40"}`}
                />
              ))}
            </span>
          )}
        </span>

        {reason && <span className="mt-3 block text-[13.5px] font-semibold text-[var(--blue)]">{reason}</span>}

        <span className={`${reason ? "mt-2" : "mt-4"} t-spec block text-[var(--ink-mute)]`}>{car.make}</span>
        <span className={`mt-1 block leading-tight font-bold tracking-[-0.02em] ${listing ? "text-[20px]" : "text-[18px]"}`}>
          {car.model}
        </span>
        <span className={`mt-0.5 line-clamp-2 block text-[var(--ink-mute)] ${listing ? "text-[15px]" : "text-[14.5px]"}`}>
          {car.version}
        </span>
        <span className="mt-2.5 block text-[14.5px]">
          {car.year} · {car.kmLabel}
        </span>
        <span className="mt-1 flex items-center gap-1 text-[14px] text-[var(--ink-mute)]">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {listing ? car.city : car.location}
        </span>

        <span
          className={
            listing
              ? "mt-auto flex flex-col gap-3.5 pt-4 @xs:flex-row @xs:items-end @xs:justify-between"
              : "mt-3 flex items-end justify-between gap-3"
          }
        >
          <span className={`t-num leading-none ${listing ? "text-[26px]" : "text-[24px]"}`}>{car.priceLabel}</span>
          {listing && (
            <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--ink)] py-3 pr-4 pl-5 text-[15px] font-semibold text-white transition-colors duration-300 group-hover:bg-[var(--blue)] @xs:py-2.5">
              Ver detalhes
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </span>
          )}
        </span>
      </Link>

      {!listing && <FavoriteButton car={car} />}
    </article>
  );
}

function FavoriteButton({ car }: { car: ProtoCar }) {
  const { toast } = useProto();
  const [liked, setLiked] = useState(false);
  return (
    <motion.button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? `Remover ${car.model} dos favoritos` : `Favoritar ${car.model}`}
      whileTap={{ scale: 0.8 }}
      onClick={() => {
        setLiked((value) => !value);
        if (!liked) toast("Favoritado. Com a conta criada, avisamos se o preço baixar.");
      }}
      className="absolute top-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white text-[var(--ink)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100 aria-pressed:opacity-100 max-lg:opacity-100"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={liked ? "on" : "off"}
          initial={{ scale: 0.3, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0.3 }}
          transition={{ type: "spring", stiffness: 520, damping: 14 }}
          className={liked ? "text-[#e0245e]" : ""}
        >
          <Heart className="h-5 w-5" filled={liked} />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

/** CAT-06: card em esqueleto (carregando), com o mesmo desenho do card. */
export function VehicleCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex h-full flex-col">
      <span className="block aspect-[4/3] rounded-[6px] bg-[var(--paper-3)] motion-safe:animate-pulse" />
      <span className="mt-4 block h-3 w-16 rounded-full bg-[var(--paper-3)] motion-safe:animate-pulse" />
      <span className="mt-2.5 block h-5 w-2/3 rounded-full bg-[var(--paper-3)] motion-safe:animate-pulse" />
      <span className="mt-2 block h-4 w-4/5 rounded-full bg-[var(--paper-3)] motion-safe:animate-pulse" />
      <span className="mt-3 block h-4 w-1/2 rounded-full bg-[var(--paper-3)] motion-safe:animate-pulse" />
      <span className="mt-auto flex flex-col gap-3.5 pt-5">
        <span className="block h-7 w-28 rounded-full bg-[var(--paper-3)] motion-safe:animate-pulse" />
        <span className="block h-11 w-full rounded-full bg-[var(--paper-3)] motion-safe:animate-pulse" />
      </span>
    </div>
  );
}

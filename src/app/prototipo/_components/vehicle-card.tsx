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
import { Car, Heart, MapPin } from "./icons";
import { useProto } from "./shell";

/** Etiquetas retas sobre a foto (v3): azul é só o Verified; o resto é branco ou tinta. */
const badgeTone: Record<BadgeKey, string> = {
  verified: "bg-[var(--blue)] text-white",
  "baixa-km": "bg-white text-[var(--ink)]",
  "abaixo-fipe": "bg-[var(--success)] text-white",
  "super-preco": "bg-white text-[var(--blue)]",
  hibrido: "bg-white text-[var(--success)]",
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
        className="flex h-full flex-col focus-visible:outline-offset-4"
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse" || photos.length < 2) return;
          const rect = event.currentTarget.getBoundingClientRect();
          const next = Math.min(photos.length - 1, Math.floor(((event.clientX - rect.left) / rect.width) * photos.length));
          if (next !== current) setPhoto(next);
        }}
        onPointerLeave={() => setPhoto(0)}
      >
        <span className="relative block aspect-[4/3] overflow-hidden bg-[var(--card)]">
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
                className={`object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${i === current ? "opacity-100" : "opacity-0"}`}
              />
            ))
          ) : (
            <span className="absolute inset-0 grid place-items-center bg-[var(--paper-2)] text-[var(--ink-mute)]">
              <span className="flex flex-col items-center gap-2">
                <Car className="h-10 w-10" />
                <span className="text-[13px] font-medium">Foto em breve</span>
              </span>
            </span>
          )}

          {/* Selos de cima: laudo e placa mascarada. */}
          {(car.laudo || car.maskedPlate) && (
            <span className="absolute top-0 left-0 flex flex-wrap">
              {car.laudo && (
                <span className="tag items-baseline gap-1 px-2.5 py-1.5 text-[var(--success)]">
                  Laudo <span className="t-num text-[13px]">{car.laudo}/100</span>
                </span>
              )}
              {car.maskedPlate && (
                <span
                  title="Placa parcialmente oculta"
                  className="tag t-num bg-[var(--ink)] px-2.5 py-1.5 tracking-[0.06em] text-white"
                >
                  <span className="sr-only">Placa parcialmente oculta: </span>
                  {car.maskedPlate}
                </span>
              )}
            </span>
          )}

          {highlights.length > 0 && (
            <span className="absolute bottom-0 left-0 flex flex-wrap">
              {highlights.map((badge) => (
                <span key={badge} className={`tag t-spec px-2.5 py-1.5 ${badgeTone[badge]}`}>
                  {badgeLabels[badge]}
                </span>
              ))}
            </span>
          )}

          {photos.length > 1 && (
            <span
              aria-hidden="true"
              className="absolute right-3 bottom-3 flex w-16 gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              {photos.map((p, i) => (
                <span key={p.src} className={`h-[2px] flex-1 transition-colors ${i === current ? "bg-white" : "bg-white/45"}`} />
              ))}
            </span>
          )}
        </span>

        {reason && <span className="mt-4 block text-[14px] font-semibold text-[var(--blue)]">{reason}</span>}

        <span className={`${reason ? "mt-2" : "mt-4"} t-spec block text-[var(--ink-mute)]`}>{car.make}</span>
        <span className="mt-1.5 block text-[18px] leading-tight font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--blue)]">
          {car.model}
        </span>
        <span className="mt-1 line-clamp-2 block text-[14px] leading-snug text-[var(--ink-mute)]">{car.version}</span>
        <span className="mt-3 block text-[14px] text-[var(--body)]">
          {car.year} · {car.kmLabel} · {car.gearbox}
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[14px] text-[var(--ink-mute)]">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          {listing ? car.city : car.location}
        </span>

        <span
          className={
            listing
              ? "mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-5"
              : "mt-4 flex items-end justify-between gap-3"
          }
        >
          <span className="t-num text-[22px] leading-none text-[var(--ink)]">{car.priceLabel}</span>
          {listing && <span className="link-caps pb-0.5 text-[var(--ink)] group-hover:text-[var(--blue)]">Ver detalhes</span>}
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
          className={liked ? "text-[var(--error)]" : ""}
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
      <span className="block aspect-[4/3] bg-[var(--paper-2)] motion-safe:animate-pulse" />
      <span className="mt-4 block h-3 w-16 bg-[var(--paper-3)] motion-safe:animate-pulse" />
      <span className="mt-2.5 block h-5 w-2/3 bg-[var(--paper-3)] motion-safe:animate-pulse" />
      <span className="mt-2 block h-4 w-4/5 bg-[var(--paper-2)] motion-safe:animate-pulse" />
      <span className="mt-3 block h-4 w-1/2 bg-[var(--paper-2)] motion-safe:animate-pulse" />
      <span className="mt-auto flex items-end justify-between pt-5">
        <span className="block h-6 w-28 bg-[var(--paper-3)] motion-safe:animate-pulse" />
        <span className="block h-4 w-24 bg-[var(--paper-2)] motion-safe:animate-pulse" />
      </span>
    </div>
  );
}

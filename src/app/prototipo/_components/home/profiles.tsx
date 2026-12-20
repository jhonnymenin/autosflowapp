"use client";

/**
 * FE-05 — Encontre pelo seu perfil, como no material de apoio: mantemos os
 * cartões de imagem por tipo de carro e, embaixo, a lista "Mais buscados"
 * (preço, km, ano, câmbio e outros); cada atalho abre o catálogo filtrado.
 */
import { motion } from "motion/react";
import Link from "next/link";

import Image from "@/components/image";

import { ArrowUpRight } from "../icons";
import { FeTag } from "../shell";
import { ease } from "../motion";
import { MediaReveal } from "../ui";

export interface ProfileTile {
  body: string;
  plural: string;
  count: number;
  cover: string;
}

export interface Shortcut {
  label: string;
  href: string;
  count: number;
}

export function Profiles({ tiles, shortcuts }: { tiles: ProfileTile[]; shortcuts: Shortcut[] }) {
  return (
    <section id="perfil" aria-labelledby="perfil-titulo" className="paper relative py-20 sm:py-24">
      <FeTag code="FE-05" title="Encontre pelo seu perfil: tags de critérios" className="left-4 top-4 sm:left-10" />
      <div className="container-p">
        <p className="t-spec text-[var(--ink-mute)]">Encontre pelo seu perfil</p>
        <h2 id="perfil-titulo" className="t-display mt-3">
          Que tipo de carro você procura?
        </h2>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {tiles.map((tile, i) => (
            <li key={tile.body}>
              <Link href={`/prototipo/catalogo?carroceria=${tile.body}`} className="group block">
                <MediaReveal delay={i * 0.08} className="aspect-[4/5] bg-[var(--card)] sm:aspect-[3/4]">
                  <Image
                    src={tile.cover}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 24vw, 48vw"
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                </MediaReveal>
                <span className="mt-4 flex items-start justify-between gap-3">
                  <span>
                    <span className="block text-[clamp(1.25rem,1.7vw,1.5rem)] leading-tight font-bold transition-colors group-hover:text-[var(--blue)]">
                      {tile.plural}
                    </span>
                    <span className="mt-1 block text-[15px] text-[var(--ink-mute)]">
                      {tile.count} {tile.count === 1 ? "carro" : "carros"}
                    </span>
                  </span>
                  <span className="mt-0.5 shrink-0 text-[var(--ink)] transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--blue)]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <h3 className="text-[18px] font-semibold">Mais buscados</h3>
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04 } } }}
            className="mt-4 flex flex-wrap gap-2"
          >
            {shortcuts.map((shortcut) => (
              <motion.li key={shortcut.label} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}>
                <Link
                  href={shortcut.href}
                  className="chip group min-h-11 gap-3 px-4 text-[15px] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"
                >
                  {shortcut.label}
                  <span className="t-num text-[13px] text-[var(--ink-mute)] transition-colors group-hover:text-white/75">
                    {shortcut.count}
                  </span>
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

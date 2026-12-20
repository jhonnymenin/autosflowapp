"use client";

/**
 * FE-03 — Serviços: faixa clicável da home, como no material de apoio.
 * Cada ícone abre a listagem já filtrada pela categoria; "Seja um parceiro"
 * abre o cadastro de interesse; "Ver todos os serviços" leva à listagem.
 * Ao passar o mouse, o quadrado se enche com a foto da categoria.
 */
import { motion } from "motion/react";
import Link from "next/link";

import Image from "@/components/image";

import { serviceCategories } from "../../_data/services";
import { PartnerPlus, ServiceGlyph } from "../icons";
import { ease } from "../motion";
import { FeTag, useProto } from "../shell";

/** Mosaico de quadrados separados por linha fina: o ícone em cima, o nome embaixo. */
const tile =
  "group relative flex h-full min-h-[8.5rem] w-full flex-col justify-between gap-6 overflow-hidden p-5 text-left transition-colors duration-300 sm:min-h-[9.5rem] sm:p-6";

export function ServicesStrip() {
  const { openWaitlist } = useProto();

  return (
    <section aria-labelledby="servicos-faixa" className="paper relative pt-16 pb-20 sm:pt-20 sm:pb-24">
      <FeTag code="FE-03" title="Serviços: faixa clicável da home" phase="Fase 2" className="left-4 top-4 sm:left-10" />
      <div className="container-p">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="servicos-faixa" className="t-title">
            Serviços para o seu carro
          </h2>
          <Link href="/prototipo/servicos" className="link-caps">
            Ver todos os serviços
          </Link>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
          className="rail mt-8 auto-cols-[9.5rem] gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:auto-cols-[11rem] lg:grid lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-7"
        >
          {serviceCategories.map((category) => (
            <motion.li key={category.slug} className="bg-white" variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
              <Link href={`/prototipo/servicos?categoria=${category.slug}`} className={`${tile} hover:text-white focus-visible:text-white`}>
                <Image
                  src={category.cover}
                  alt=""
                  fill
                  sizes="220px"
                  className="scale-110 object-cover opacity-0 transition-[opacity,transform] duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span className="absolute inset-0 bg-[rgb(26_33_41/0.55)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="relative text-[var(--ink)] transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                  <ServiceGlyph icon={category.icon} className="h-7 w-7" />
                </span>
                <span className="relative flex items-center justify-between gap-2 text-[15px] font-semibold">
                  {category.label}
                  <span aria-hidden="true" className="text-[1.2em] leading-none transition-transform duration-300 group-hover:translate-x-1">
                    ›
                  </span>
                </span>
              </Link>
            </motion.li>
          ))}
          <motion.li className="bg-[var(--blue)]" variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
            <button type="button" onClick={() => openWaitlist("parceiro")} className={`${tile} text-white hover:bg-[var(--blue-hover)]`}>
              <span className="transition-transform duration-500 group-hover:rotate-90">
                <PartnerPlus className="h-7 w-7" />
              </span>
              <span className="flex items-center justify-between gap-2 text-[15px] font-semibold">
                Seja um parceiro
                <span aria-hidden="true" className="text-[1.2em] leading-none transition-transform duration-300 group-hover:translate-x-1">
                  ›
                </span>
              </span>
            </button>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}

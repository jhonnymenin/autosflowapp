/**
 * ACE-03 — Esqueleto das páginas de Termos de Uso e Política de Privacidade.
 * Só os tópicos: o texto final vem do jurídico. Fica claro na página que é
 * provisório, qual é a versão e o que guardamos de cada aceite.
 */
import Link from "next/link";

import { FeTag } from "../shell";

export interface LegalSection {
  id: string;
  title: string;
  /** O que a seção vai explicar, em uma frase comum (não é o texto jurídico). */
  about: string;
}

export function LegalPage({
  title,
  intro,
  sections,
  other,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
  other: { href: string; label: string };
}) {
  return (
    <div className="paper min-h-[80svh] pt-[calc(4.75rem+3rem)] pb-28 sm:pt-[calc(4.75rem+4.5rem)]">
      <article className="container-p mx-auto max-w-[46rem]">
        <header className="relative">
          <FeTag code="ACE-03" title="Termos e privacidade com versão" className="-top-12 left-0" />
          <p className="t-spec text-[var(--ink-mute)]">Versão v1 · atualizada em 12/2026</p>
          <h1 className="t-display mt-3 text-[clamp(2.4rem,5vw,4rem)]">{title}</h1>
          <p className="mt-5 text-[18px] leading-relaxed text-[var(--ink-mute)]">{intro}</p>
        </header>

        <p role="note" className="mt-8 rounded-[12px] bg-[#fff3d6] px-5 py-4 text-[15.5px] leading-relaxed text-[#6b4500]">
          <b className="font-semibold">Texto provisório.</b> O texto final vem do time jurídico. Aqui estão só os tópicos
          que ele vai cobrir, para validarmos a estrutura da página.
        </p>

        <nav aria-labelledby="indice" className="mt-10 rounded-[16px] bg-white p-6 sm:p-8">
          <h2 id="indice" className="text-[14px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-mute)]">
            Nesta página
          </h2>
          <ol className="mt-4 grid gap-1 sm:grid-cols-2 sm:gap-x-6">
            {sections.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex gap-3 rounded-[10px] py-2 text-[16px] font-medium underline-offset-4 hover:underline"
                >
                  <span className="t-num w-6 shrink-0 text-[var(--blue)]">{i + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section, i) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-titulo`} className="scroll-mt-28">
              <h2 id={`${section.id}-titulo`} className="t-title">
                <span className="t-num mr-3 text-[var(--blue)]">{i + 1}.</span>
                {section.title}
              </h2>
              <p className="mt-3 text-[17px] leading-relaxed">{section.about}</p>
              <p className="mt-3 inline-flex rounded-full bg-[var(--paper-3)] px-3 py-1 text-[13px] font-medium text-[var(--ink-mute)]">
                Texto final: jurídico
              </p>
            </section>
          ))}
        </div>

        <section aria-labelledby="aceite" className="mt-14 rounded-[16px] bg-[var(--ink)] p-6 text-white sm:p-8">
          <h2 id="aceite" className="text-[20px] font-semibold">
            O que guardamos quando você aceita
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-white/75">
            A versão do texto, a data, a hora e o IP de cada aceite. Se o texto mudar, avisamos e pedimos um aceite novo
            antes de você continuar usando a conta.
          </p>
        </section>

        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[16px]">
          <Link href={other.href} className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline">
            {other.label}
          </Link>
          <Link href="/prototipo/cadastro" className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline">
            Voltar para o cadastro
          </Link>
        </p>
      </article>
    </div>
  );
}

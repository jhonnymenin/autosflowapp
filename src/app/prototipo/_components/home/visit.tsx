"use client";

/**
 * FE-10 — Visite a loja: agenda e mapa (proposta).
 * Foto real do showroom, mapa ilustrativo do Ipiranga e agendamento.
 * Horário de EXEMPLO (seg a sáb, 9h às 18h) até a loja confirmar o real.
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState } from "react";

import Image from "@/components/image";
import { contact, manifesto } from "@/data/brand";

import { Calendar, Check, Clock, MapPin } from "../icons";
import { Reveal, WordReveal, ease } from "../motion";
import { FeTag } from "../shell";
import { MediaReveal, PillButton, PillLink } from "../ui";

const hours = ["09:00", "10:30", "13:00", "14:30", "16:00", "17:00"];
const full = new Set(["10:30", "16:00"]);
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${contact.address.street}, ${contact.address.district}, ${contact.address.city} - ${contact.address.state}`,
)}`;

function spNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: (Number(get("hour")) % 24) + Number(get("minute")) / 60 };
}

function nextDays(count: number) {
  const out: { key: string; week: string; date: string }[] = [];
  const date = new Date();
  while (out.length < count) {
    date.setDate(date.getDate() + 1);
    if (date.getDay() === 0) continue;
    const week = new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(date).replace(".", "");
    out.push({
      key: date.toISOString().slice(0, 10),
      week: `${week.charAt(0).toUpperCase()}${week.slice(1)}`,
      date: `${date.getDate()}/${date.getMonth() + 1}`,
    });
  }
  return out;
}

/* Mapa ilustrativo: quadras, o parque do Museu do Ipiranga, a Rua Silva
   Bueno em azul e o pino da loja. Não é cartografia: é orientação. */
function MiniMap() {
  const draw = (delay: number) => ({
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true },
    transition: { duration: 1.6, delay, ease },
  });
  return (
    <figure className="overflow-hidden bg-white">
      <svg
        viewBox="0 0 480 250"
        role="img"
        aria-label="Mapa ilustrativo do entorno da loja: Rua Silva Bueno, no Ipiranga, perto do Museu do Ipiranga"
        className="block h-auto w-full"
      >
        <rect width="480" height="250" fill="#ffffff" />
        {/* quadras */}
        {[
          [196, 22, 70, 44],
          [278, 22, 86, 44],
          [376, 22, 84, 44],
          [196, 80, 70, 52],
          [278, 80, 86, 52],
          [376, 80, 84, 40],
          [24, 150, 82, 76],
          [118, 150, 66, 76],
          [196, 146, 70, 80],
          [278, 168, 86, 58],
          [376, 150, 84, 76],
        ].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} fill="#ebebeb" />
        ))}
        {/* parque do Museu do Ipiranga */}
        <rect x="24" y="22" width="160" height="112" fill="#e3eee6" />
        <rect x="74" y="58" width="60" height="22" fill="#cfe2d4" />
        <text x="104" y="104" textAnchor="middle" fontSize="13" fontWeight="400" fill="#4d5a51">
          Museu do Ipiranga
        </text>
        {/* ruas */}
        <motion.path d="M0 140 H480" stroke="#cccccc" strokeWidth="2" fill="none" {...draw(0)} />
        <motion.path d="M190 0 V250" stroke="#cccccc" strokeWidth="2" fill="none" {...draw(0.1)} />
        <motion.path d="M272 0 V250" stroke="#cccccc" strokeWidth="1.5" fill="none" {...draw(0.2)} />
        <motion.path d="M370 0 V250" stroke="#cccccc" strokeWidth="1.5" fill="none" {...draw(0.3)} />
        {/* Rua Silva Bueno, em destaque */}
        <motion.path
          d="M0 74 C 120 74, 200 72, 272 74 S 420 74, 480 74"
          stroke="var(--blue)"
          strokeWidth="4"
          strokeLinecap="butt"
          fill="none"
          {...draw(0.5)}
        />
        <text x="286" y="64" fontSize="13" fontWeight="700" fill="#1460f2">
          R. Silva Bueno
        </text>
        <text x="380" y="160" fontSize="13" fill="#6b6b6b">
          Ipiranga
        </text>
        {/* pino da loja */}
        <motion.circle cx="404" cy="74" r="9" fill="#262626" opacity="0.35" animate={{ r: [9, 26], opacity: [0.35, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
        <circle cx="404" cy="74" r="8" fill="#262626" stroke="#ffffff" strokeWidth="3" />
        <rect x="350" y="92" width="108" height="28" fill="#262626" />
        <text x="404" y="110.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
          AutosFlow
        </text>
      </svg>
      <figcaption className="flex items-center justify-between gap-4 border-t border-[var(--hairline)] px-4 py-3 text-[13px] text-[var(--ink-mute)]">
        <span>{contact.address.street} · {contact.address.district}</span>
        <span>mapa ilustrativo</span>
      </figcaption>
    </figure>
  );
}

export function Visit() {
  const [open, setOpen] = useState(false);
  const [openNow, setOpenNow] = useState<boolean | null>(null);
  const [days, setDays] = useState<{ key: string; week: string; date: string }[]>([]);
  const [day, setDay] = useState<string | null>(null);
  const [hour, setHour] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(false);
  const panelId = useId();
  const phoneId = useId();

  useEffect(() => {
    // Datas e "aberto agora" dependem do relógio: só no navegador.
    const frame = requestAnimationFrame(() => {
      const now = spNow();
      setOpenNow(now.day >= 1 && now.day <= 6 && now.hour >= 9 && now.hour < 18);
      const list = nextDays(6);
      setDays(list);
      setDay(list[0]?.key ?? null);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const chosen = days.find((d) => d.key === day);

  return (
    <section id="loja" aria-label="Visite a loja" className="soft section-y relative">
      <FeTag code="FE-10" title="Visite a loja: agenda e mapa" status="Proposta" className="left-4 top-6 sm:left-10" />
      <div className="container-p relative z-[2] grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-7">
          <MediaReveal parallax={6} className="aspect-[4/5] bg-[var(--card)] sm:aspect-[4/3] lg:aspect-auto lg:h-[min(86vh,54rem)]">
            <Image
              src="/imagens/loja-showroom.jpg"
              alt="Showroom da AutosFlow no Ipiranga, com um Corolla Cross e um Audi Q3 do estoque"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </MediaReveal>
          <AnimatePresence>
            {openNow !== null && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="tag absolute top-0 left-0 z-10 gap-2.5 px-4 py-3 text-[14px]"
              >
                <span className="relative grid h-2.5 w-2.5 place-items-center">
                  <span className={`ping absolute h-2.5 w-2.5 rounded-full ${openNow ? "bg-[var(--success)]" : "bg-[var(--ink-soft)]"}`} />
                  <span className={`h-2.5 w-2.5 rounded-full ${openNow ? "bg-[var(--success)]" : "bg-[var(--ink-soft)]"}`} />
                </span>
                {openNow ? "Aberto agora" : "Fechado agora"}
              </motion.span>
            )}
          </AnimatePresence>
          <p className="absolute bottom-0 left-0 z-10 bg-[var(--night)] px-4 py-2.5 text-[13px] text-white">
            Showroom AutosFlow · Ipiranga, São Paulo
          </p>
        </div>

        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <WordReveal as="h2" text="Venha ver de perto." className="t-display" />
          <Reveal delay={0.15}>
            <p className="t-lead mt-6 text-[var(--body)]">{manifesto.order}</p>
          </Reveal>

          <Reveal delay={0.25} className="mt-10 flex flex-col gap-5">
            <p className="flex gap-4 text-[17px]">
              <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-[var(--ink)]" />
              <span>
                <b className="font-semibold">{contact.address.street}</b>
                <br />
                <span className="text-[var(--ink-mute)]">
                  {contact.address.district}, {contact.address.city} · {contact.address.state}
                </span>
              </span>
            </p>
            <p className="flex gap-4 text-[17px]">
              <Clock className="mt-0.5 h-6 w-6 shrink-0 text-[var(--ink)]" />
              <span>
                <b className="font-semibold">Seg a sáb · 9h às 18h</b>
                <br />
                <span className="text-[var(--ink-mute)]">Horário de exemplo, a confirmar com a loja</span>
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.3} className="mt-8">
            <MiniMap />
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink href={mapsHref} external tone="blue">
              Como chegar
            </PillLink>
            <PillButton tone="ghost-paper" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
              {open ? "Fechar agenda" : "Agendar visita"}
            </PillButton>
          </div>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease }}
                className="overflow-hidden"
              >
                <div className="mt-6 bg-white p-5 sm:p-7">
                  <AnimatePresence mode="wait" initial={false}>
                    {booked ? (
                      <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex items-start gap-4">
                        <motion.span
                          initial={{ rotate: -20, scale: 0 }}
                          animate={{ rotate: [0, -10, 10, 0], scale: 1 }}
                          transition={{ duration: 0.7 }}
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[var(--blue)] text-white"
                        >
                          <Check className="h-7 w-7" />
                        </motion.span>
                        <div>
                          <p className="text-[20px] font-semibold">
                            Visita marcada: {chosen ? `${chosen.week} ${chosen.date}` : ""}, {hour}
                          </p>
                          <p className="mt-1 text-[15px] text-[var(--ink-mute)]">
                            Confirmação pelo WhatsApp. No produto, o horário fica bloqueado na agenda do backoffice.
                          </p>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div key="form" exit={{ opacity: 0 }}>
                        <p className="flex items-center gap-2 text-[14px] font-semibold">
                          <Calendar className="h-4 w-4 text-[var(--ink)]" /> Escolha o dia
                        </p>
                        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                          {days.map((d) => (
                            <button
                              key={d.key}
                              type="button"
                              aria-pressed={day === d.key}
                              onClick={() => setDay(d.key)}
                              className="tile flex flex-col items-center px-2 py-2.5"
                            >
                              <span className="text-[13px] text-[var(--ink-mute)]">{d.week}</span>
                              <span className="t-num text-[17px]">{d.date}</span>
                            </button>
                          ))}
                        </div>
                        <p className="mt-6 text-[14px] font-semibold">Horário</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {hours.map((h) => (
                            <button
                              key={h}
                              type="button"
                              disabled={full.has(h)}
                              aria-pressed={hour === h}
                              onClick={() => setHour(h)}
                              title={full.has(h) ? "Horário lotado" : undefined}
                              className="chip t-num text-[15px] disabled:cursor-not-allowed disabled:border-[var(--hairline)] disabled:text-[var(--ink-soft)] disabled:line-through"
                            >
                              {h}
                            </button>
                          ))}
                        </div>
                        <label htmlFor={phoneId} className="mt-6 block text-[14px] font-semibold">
                          Seu WhatsApp
                        </label>
                        <input
                          id={phoneId}
                          value={phone}
                          onChange={(event) => setPhone(event.target.value)}
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="(11) 99999-9999"
                          className="input mt-2"
                        />
                        {error && (
                          <p role="alert" className="mt-3 text-[15px] font-medium text-[var(--error)]">
                            {error}
                          </p>
                        )}
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => {
                            if (!hour) return setError("Escolha um horário.");
                            if (phone.replace(/\D/g, "").length < 10) return setError("Informe o WhatsApp com DDD.");
                            setError("");
                            setBooked(true);
                          }}
                          className="btn btn-primary btn-block mt-6"
                        >
                          Confirmar visita
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

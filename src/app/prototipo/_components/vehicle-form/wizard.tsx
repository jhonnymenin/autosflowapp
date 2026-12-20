"use client";

/**
 * Cadastro do carro (pacote 03, VEI-01 a VEI-06), em três passos:
 * 1. Dados do veículo · 2. Localização · 3. Revisão e envio.
 *
 * - O rascunho é salvo a cada mudança e volta ao reabrir (VEI-06).
 * - O envio só acontece no passo 3, depois da revisão.
 * - A estimativa usa o mesmo motor da home (FE-07): mesmo carro e mesma
 *   quilometragem dão a mesma faixa nas duas telas.
 * - Nada sai deste navegador: CEP e placa respondem por tabelas de exemplo.
 */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { contact } from "@/data/brand";

import { isValidPlate, maskCEP, maskThousands, onlyDigits } from "../../_lib/forms";
import { addListing, loadDraft, saveDraft } from "../../_lib/session";
import {
  CURRENT_YEAR,
  DEMO_PLATE,
  RULES,
  fipeMakes,
  fipeModels,
  fipeVersions,
  fipeYears,
  lookupPlateDemo,
  valuate,
  type Collision,
  type Owners,
} from "../../_lib/valuation";
import { AccountPage, Card, Checkbox, Field, PageTitle, SubmitButton } from "../account";
import { ArrowRight, Check, MapPin, Search, WhatsApp } from "../icons";
import { ease } from "../motion";
import { FeTag } from "../shell";
import { Combobox } from "./combobox";
import { EMPTY_DRAFT, TEST_CEPS, kmNumber, lookupCep, money, pct, pointsFor, type VehicleDraft } from "./data";
import { InspectionMap } from "./inspection-map";
import { ESTIMATE_NOTE, NET_NOTE, ValuationLines, ValuationPanel } from "./valuation-panel";

type PlateStatus = "idle" | "busy" | "found" | "notfound" | "invalid";

const STEPS = ["Dados do veículo", "Localização", "Revisão e envio"] as const;

const cleanPlate = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);

const effect = (value: number) => (value === 0 ? "sem efeito" : pct(value));

const hasContent = (draft: VehicleDraft | null) =>
  !!draft && !!(draft.plate || draft.make || draft.km || draft.cep);

function initialForm(initialPlaca?: string, initialKm?: string): VehicleDraft {
  if (initialPlaca) {
    // Vindo da pré-avaliação da home (FE-07): começa um cadastro novo com a placa e o km.
    const plate = cleanPlate(initialPlaca);
    const car = lookupPlateDemo(plate);
    const km = initialKm ? maskThousands(onlyDigits(initialKm).slice(0, 6)) : "";
    return { ...EMPTY_DRAFT, plate, km, ...(car ?? {}) };
  }
  const saved = loadDraft<VehicleDraft>();
  return saved ? { ...EMPTY_DRAFT, ...saved } : EMPTY_DRAFT;
}

export function VehicleWizard({ initialPlaca, initialKm }: { initialPlaca?: string; initialKm?: string }) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [form, setForm] = useState<VehicleDraft>(() => initialForm(initialPlaca, initialKm));
  const [restored, setRestored] = useState(() => !initialPlaca && hasContent(loadDraft<VehicleDraft>()));
  const [plateStatus, setPlateStatus] = useState<PlateStatus>(() => {
    if (!initialPlaca) return "idle";
    const plate = cleanPlate(initialPlaca);
    if (!isValidPlate(plate)) return "idle";
    return lookupPlateDemo(plate) ? "found" : "notfound";
  });
  const [busy, setBusy] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [simulateFail, setSimulateFail] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  // VEI-06: rascunho salvo a cada mudança (só neste navegador).
  useEffect(() => {
    saveDraft(form);
  }, [form]);

  const update = (patch: Partial<VehicleDraft>) => setForm((current) => ({ ...current, ...patch }));

  /* ---- Derivados --------------------------------------------------------- */

  const km = kmNumber(form.km);
  const valuation = valuate({
    make: form.make,
    model: form.model,
    version: form.version,
    year: form.year,
    km,
    singleOwner: form.singleOwner,
    collision: form.collision,
    auction: form.auction,
    owners: form.owners,
    repaint: form.repaint,
  });

  const missing1 = [
    !form.make && "marca",
    !form.model && "modelo",
    !form.version && "versão",
    !form.year && "ano",
    km <= 0 && "quilometragem",
  ].filter(Boolean) as string[];
  const step1Ok = missing1.length === 0 && !!valuation && !form.auctionPending;

  const cepDigits = onlyDigits(form.cep);
  const cepComplete = cepDigits.length === 8;
  const cepEntry = cepComplete ? lookupCep(cepDigits) : null;
  const points = cepComplete ? pointsFor(cepDigits) : [];
  const point = points.find((p) => p.id === form.pointId) ?? null;
  const hasNearPoint = points.some((p) => !p.mobile);

  const missing2 = [
    !cepComplete && "CEP",
    !form.street.trim() && "rua",
    !form.number.trim() && "número",
    !form.city.trim() && "cidade",
    form.uf.trim().length !== 2 && "UF",
    !point && "ponto de vistoria",
  ].filter(Boolean) as string[];
  const step2Ok = missing2.length === 0;

  // Um rascunho antigo nunca abre num passo que ainda não pode ser mostrado.
  const step = form.step === 3 && step1Ok && step2Ok ? 3 : form.step >= 2 && step1Ok ? 2 : 1;

  function goTo(next: 1 | 2 | 3) {
    update({ step: next });
    setSendError(false);
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  }

  /* ---- VEI-01: placa ----------------------------------------------------- */

  function searchPlate() {
    const plate = cleanPlate(form.plate);
    if (!isValidPlate(plate)) {
      setPlateStatus("invalid");
      return;
    }
    setPlateStatus("busy");
    window.setTimeout(() => {
      const car = lookupPlateDemo(plate);
      if (car) {
        update({ ...car });
        setPlateStatus("found");
      } else {
        setPlateStatus("notfound");
      }
    }, 550);
  }

  /* ---- VEI-02: cascata --------------------------------------------------- */

  function setMake(make: string) {
    if (make !== form.make) update({ make, model: "", version: "", year: "" });
  }
  function setModel(model: string) {
    if (model !== form.model) update({ model, version: "", year: "" });
  }
  function setVersion(version: string) {
    if (version !== form.version) update({ version, year: "" });
  }

  /* ---- VEI-05: CEP ------------------------------------------------------- */

  function changeCep(raw: string) {
    const cep = maskCEP(raw);
    const digits = onlyDigits(cep);
    if (digits.length === 8 && digits !== cepDigits) {
      const entry = lookupCep(digits);
      update({
        cep,
        street: entry?.address.street ?? "",
        district: entry?.address.district ?? "",
        city: entry?.address.city ?? "",
        uf: entry?.address.uf ?? "",
        // O ponto mais perto já vem escolhido; sem ponto perto, a vistoria móvel.
        pointId: pointsFor(digits)[0].id,
      });
    } else {
      update({ cep });
    }
  }

  /* ---- VEI-06: envio ----------------------------------------------------- */

  function send() {
    if (!form.confirmed || !valuation || !point || busy) return;
    setBusy(true);
    setSendError(false);
    window.setTimeout(() => {
      if (simulateFail) {
        setBusy(false);
        setSendError(true);
        requestAnimationFrame(() => errorRef.current?.focus());
        return;
      }
      const listing = addListing({
        make: form.make,
        model: form.model,
        version: form.version,
        year: form.year,
        km,
        city: `${form.city.trim()}/${form.uf.trim().toUpperCase()}`,
        address: addressLine(form),
        point: point.mobile ? "Vistoria móvel (vamos até você)" : `${point.name} · ${point.detail}`,
        valuation,
      });
      router.push(`/prototipo/vender/enviado?id=${listing.id}`);
    }, 1100);
  }

  function restart() {
    setForm({ ...EMPTY_DRAFT });
    setRestored(false);
    setPlateStatus("idle");
  }

  return (
    <AccountPage width="full">
      <div className="relative">
        <PageTitle
          title="Cadastrar carro"
          lead="Rascunho salvo automaticamente. É uma estimativa, e o preço final é confirmado na vistoria."
        />
      </div>

      <div className="relative mt-9">
        <FeTag code="VEI-06" title="Revisão antes do envio e rascunho salvo" className="-top-10 right-0" />
        <StepsBar step={step} onGo={goTo} canGo={(target) => target < step} />
      </div>

      {restored && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-white px-4 py-3 text-[15px]">
          <span className="flex items-center gap-2">
            <Check className="h-4 w-4 text-[#0f7a40]" />
            Continuamos de onde você parou. O rascunho fica salvo neste navegador.
          </span>
          <button type="button" onClick={restart} className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline">
            Começar do zero
          </button>
        </div>
      )}

      <h2 ref={headingRef} tabIndex={-1} className="sr-only">
        Passo {step} de 3: {STEPS[step - 1]}
      </h2>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, y: reduce ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -10 }}
          transition={{ duration: 0.45, ease }}
          className="mt-8"
        >
          {step === 1 && (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start">
              <div className="flex flex-col gap-6">
                <PlateCard
                  plate={form.plate}
                  status={plateStatus}
                  onChange={(plate) => {
                    update({ plate: cleanPlate(plate) });
                    if (plateStatus !== "busy") setPlateStatus("idle");
                  }}
                  onSearch={searchPlate}
                />
                <CarCard form={form} km={km} setMake={setMake} setModel={setModel} setVersion={setVersion} update={update} />
                <RefineCard form={form} update={update} />

                <div className="lg:hidden">
                  <ValuationPanel valuation={valuation} />
                </div>

                <NextRow
                  missing={missing1}
                  extra={form.auctionPending ? "Confirme a resposta sobre leilão." : null}
                  disabled={!step1Ok}
                  onNext={() => goTo(2)}
                />
              </div>
              <aside className="hidden lg:sticky lg:top-28 lg:block">
                <ValuationPanel valuation={valuation} />
              </aside>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-start">
              <div className="flex flex-col gap-6">
                <Card className="relative">
                  <FeTag code="VEI-05" title="Endereço pelo CEP e ponto de vistoria" className="-top-4 left-4" />
                  <h3 className="text-[19px] font-semibold tracking-[-0.01em]">Onde o carro está</h3>
                  <p className="mt-1.5 text-[15px] text-[var(--ink-mute)]">
                    Com o CEP, preenchemos o endereço e mostramos os pontos de vistoria mais perto.
                  </p>
                  <div className="mt-6 grid gap-5 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                      <Field
                        label="CEP"
                        hint={
                          <>
                            Para testar: {TEST_CEPS.map((cep, i) => (
                              <span key={cep}>
                                {i > 0 && (i === TEST_CEPS.length - 1 ? " ou " : ", ")}
                                <button
                                  type="button"
                                  onClick={() => changeCep(cep)}
                                  className="font-semibold text-[var(--blue)] underline-offset-4 hover:underline"
                                >
                                  {cep}
                                </button>
                              </span>
                            ))}
                            . Sem consulta a serviço externo neste protótipo.
                          </>
                        }
                      >
                        {(p) => (
                          <input
                            {...p}
                            name="cep"
                            inputMode="numeric"
                            autoComplete="postal-code"
                            placeholder="00000-000"
                            value={form.cep}
                            onChange={(event) => changeCep(event.target.value)}
                          />
                        )}
                      </Field>
                    </div>
                    <div className="sm:col-span-3 sm:pt-9">
                      {cepComplete && (
                        <p aria-live="polite" className="text-[14.5px] font-medium">
                          {cepEntry ? (
                            <span className="flex items-center gap-2">
                              <Check className="h-4 w-4 shrink-0 text-[#0f7a40]" />
                              {cepEntry.address.street
                                ? "Endereço preenchido pelo CEP. Confira."
                                : "Achamos a cidade e o bairro. Complete a rua e o número."}
                            </span>
                          ) : (
                            <span className="text-[var(--ink-mute)]">Não achamos esse CEP. Preencha o endereço abaixo.</span>
                          )}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-4">
                      <Field label="Rua">
                        {(p) => (
                          <input {...p} name="rua" autoComplete="address-line1" value={form.street} onChange={(e) => update({ street: e.target.value })} />
                        )}
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Número">
                        {(p) => (
                          <input {...p} name="numero" autoComplete="address-line2" value={form.number} onChange={(e) => update({ number: e.target.value.slice(0, 10) })} />
                        )}
                      </Field>
                    </div>
                    <div className="sm:col-span-3">
                      <Field label="Complemento" optional>
                        {(p) => (
                          <input {...p} name="complemento" placeholder="Apto, bloco, fundos" value={form.complement} onChange={(e) => update({ complement: e.target.value.slice(0, 40) })} />
                        )}
                      </Field>
                    </div>
                    <div className="sm:col-span-3">
                      <Field label="Bairro">
                        {(p) => <input {...p} name="bairro" value={form.district} onChange={(e) => update({ district: e.target.value })} />}
                      </Field>
                    </div>
                    <div className="sm:col-span-4">
                      <Field label="Cidade">
                        {(p) => (
                          <input {...p} name="cidade" autoComplete="address-level2" value={form.city} onChange={(e) => update({ city: e.target.value })} />
                        )}
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="UF">
                        {(p) => (
                          <input
                            {...p}
                            name="uf"
                            autoComplete="address-level1"
                            maxLength={2}
                            value={form.uf}
                            onChange={(e) => update({ uf: e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase().slice(0, 2) })}
                          />
                        )}
                      </Field>
                    </div>
                  </div>
                </Card>

                {cepComplete && (
                  <Card>
                    <PointsList
                      points={points}
                      selectedId={form.pointId}
                      onSelect={(pointId) => update({ pointId })}
                      hasNearPoint={hasNearPoint}
                    />
                  </Card>
                )}

                <div className="lg:hidden">
                  <InspectionMap points={points} selectedId={form.pointId} place={cepEntry ? `${cepEntry.address.district}, ${cepEntry.address.city}` : null} />
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                  <BackButton onClick={() => goTo(1)} />
                  <NextRow missing={missing2} disabled={!step2Ok} onNext={() => goTo(3)} inline />
                </div>
              </div>
              <aside className="hidden lg:sticky lg:top-28 lg:block">
                <InspectionMap points={points} selectedId={form.pointId} place={cepEntry ? `${cepEntry.address.district}, ${cepEntry.address.city}` : null} />
                {!cepComplete && (
                  <p className="mt-3 text-[14px] text-[var(--ink-mute)]">Digite o CEP para ver os pontos de vistoria no mapa.</p>
                )}
              </aside>
            </div>
          )}

          {step === 3 && valuation && point && (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start">
              <div className="flex flex-col gap-5">
                <h3 className="t-title">Confira antes de enviar</h3>

                <ReviewBlock title="Carro" onEdit={() => goTo(1)}>
                  <p className="text-[18px] font-semibold">
                    {form.make} {form.model} {form.year}
                  </p>
                  <p className="mt-1 text-[15.5px] text-[var(--ink-mute)]">
                    {form.version} · {km.toLocaleString("pt-BR")} km
                    {form.plate && isValidPlate(form.plate) ? ` · placa ${form.plate}` : ""}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2 text-[13.5px]">
                    {answerChips(form).map((chip) => (
                      <li key={chip} className="rounded-full bg-[var(--paper)] px-3 py-1">
                        {chip}
                      </li>
                    ))}
                  </ul>
                </ReviewBlock>

                <ReviewBlock title="Endereço e vistoria" onEdit={() => goTo(2)}>
                  <p className="text-[16px]">{addressLine(form)}</p>
                  <p className="mt-1 text-[15px] text-[var(--ink-mute)]">
                    {form.city}/{form.uf.toUpperCase()} · CEP {form.cep}
                  </p>
                  <p className="mt-3 flex items-start gap-2 text-[15.5px] font-semibold">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--blue)]" />
                    {point.mobile ? "Vistoria móvel (vamos até você)" : `${point.name} · ${point.km.toLocaleString("pt-BR")} km`}
                  </p>
                </ReviewBlock>

                <ReviewBlock title="Estimativa" onEdit={() => goTo(1)}>
                  <ValuationLines valuation={valuation} compact />
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-[12px] bg-[var(--paper-2)] p-4">
                      <p className="text-[13.5px] font-semibold text-[var(--ink-mute)]">Faixa estimada de venda</p>
                      <p className="t-num mt-1 text-[1.3rem]">
                        {money(valuation.min)} a {money(valuation.max)}
                      </p>
                    </div>
                    <div className="rounded-[12px] bg-[var(--ink)] p-4 text-white">
                      <p className="text-[13.5px] font-semibold text-white/70">Fica para você, cerca de</p>
                      <p className="t-num mt-1 text-[1.3rem]">{money(valuation.net)}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-snug text-[var(--ink-mute)]">{NET_NOTE}</p>
                  <p className="mt-2 text-[14px] font-medium">{ESTIMATE_NOTE}</p>
                </ReviewBlock>
              </div>

              <aside className="lg:sticky lg:top-28">
                <Card>
                  <h3 className="text-[19px] font-semibold tracking-[-0.01em]">Enviar para vistoria</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink-mute)]">
                    A equipe recebe o cadastro e combina a data da vistoria com você. Avisamos por e-mail a cada novo passo.
                  </p>
                  <div className="mt-5">
                    <Checkbox checked={form.confirmed} onChange={(confirmed) => update({ confirmed })}>
                      Confirmo que as informações estão corretas.
                    </Checkbox>
                  </div>

                  <AnimatePresence>
                    {sendError && (
                      <motion.div
                        ref={errorRef}
                        tabIndex={-1}
                        role="alert"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="overflow-hidden outline-none"
                      >
                        <div className="mt-5 rounded-[12px] bg-[#fde8e6] px-4 py-3 text-[15px] text-[#7a1a12]">
                          <p className="font-semibold">Não conseguimos enviar agora. Seus dados continuam aqui.</p>
                          <p className="mt-1">Confira a conexão e tente de novo. Nada do que você preencheu se perdeu.</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-5">
                    <SubmitButton type="button" busy={busy} disabled={!form.confirmed} onClick={send}>
                      {busy ? "Enviando" : sendError ? "Tentar de novo" : "Enviar para vistoria"}
                    </SubmitButton>
                    {!form.confirmed && !busy && (
                      <p className="mt-2.5 text-center text-[13.5px] text-[var(--ink-mute)]">Marque a confirmação para enviar.</p>
                    )}
                  </div>

                  <PresenterSwitch checked={simulateFail} onChange={setSimulateFail} />
                </Card>
                <div className="mt-4">
                  <BackButton onClick={() => goTo(2)} />
                </div>
              </aside>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </AccountPage>
  );
}

/* =========================================================================
   Peças
   ====================================================================== */

function addressLine(form: VehicleDraft) {
  const street = form.street.trim();
  const number = form.number.trim();
  const complement = form.complement.trim();
  const district = form.district.trim();
  return `${street}, ${number}${complement ? ` (${complement})` : ""}${district ? ` · ${district}` : ""}`;
}

function answerChips(form: VehicleDraft): string[] {
  const chips: string[] = [];
  chips.push(form.singleOwner ? "Único dono" : form.owners === "1" ? "Donos: não informado" : form.owners === "2" ? "2 donos" : "3 donos ou mais");
  chips.push(form.collision === "nenhuma" ? "Sem batidas informadas" : `Colisão ${form.collision === "media" ? "média" : form.collision}`);
  chips.push(form.auction ? "Passou por leilão" : "Sem leilão");
  chips.push(form.repaint ? "Pintura ou peças trocadas" : "Sem pintura ou troca informada");
  return chips;
}

function StepsBar({ step, onGo, canGo }: { step: number; onGo: (s: 1 | 2 | 3) => void; canGo: (s: number) => boolean }) {
  return (
    <nav aria-label="Etapas do cadastro">
      <ol className="grid grid-cols-3 gap-2">
        {STEPS.map((label, i) => {
          const n = (i + 1) as 1 | 2 | 3;
          const done = n < step;
          const now = n === step;
          const content = (
            <>
              <span className="relative block h-1.5 overflow-hidden rounded-full bg-[var(--paper-3)]">
                <motion.span
                  initial={false}
                  animate={{ scaleX: done || now ? 1 : 0 }}
                  transition={{ duration: 0.6, ease }}
                  className={`absolute inset-0 origin-left rounded-full ${now ? "bg-[var(--blue)]" : "bg-[var(--ink)]"}`}
                />
              </span>
              <span className={`mt-2.5 flex items-center gap-1.5 text-[13.5px] leading-tight sm:text-[15px] ${now ? "font-semibold" : done ? "" : "text-[var(--ink-mute)]"}`}>
                {done ? <Check className="h-4 w-4 shrink-0" /> : <span className="t-num shrink-0">{n}.</span>}
                {label}
              </span>
            </>
          );
          return (
            <li key={label} aria-current={now ? "step" : undefined}>
              {canGo(n) ? (
                <button type="button" onClick={() => onGo(n)} className="block w-full text-left" aria-label={`Voltar para ${label}`}>
                  {content}
                </button>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function NextRow({
  missing,
  extra,
  disabled,
  onNext,
  inline,
}: {
  missing: string[];
  extra?: string | null;
  disabled: boolean;
  onNext: () => void;
  inline?: boolean;
}) {
  const id = useId();
  const reason = missing.length
    ? `Para continuar, falta: ${missing.length > 1 ? `${missing.slice(0, -1).join(", ")} e ${missing.at(-1)}` : missing[0]}.`
    : extra ?? null;
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-center ${inline ? "sm:flex-1 sm:justify-end" : ""}`}>
      {/* aria-disabled em vez de disabled: o botão continua no Tab e o motivo é lido junto. */}
      <motion.button
        type="button"
        onClick={() => !disabled && onNext()}
        aria-disabled={disabled}
        aria-describedby={disabled && reason ? id : undefined}
        whileTap={{ scale: disabled ? 1 : 0.97 }}
        className={`flex w-full items-center justify-center gap-3 rounded-full bg-[var(--blue)] py-4 text-[17px] font-semibold text-white transition-[background-color,opacity] sm:w-64 ${
          disabled ? "cursor-not-allowed opacity-45" : "hover:bg-[#0b46b8]"
        }`}
      >
        Continuar
        <ArrowRight className="h-5 w-5" />
      </motion.button>
      {disabled && reason && (
        <p id={id} className="text-[14px] text-[var(--ink-mute)]">
          {reason}
        </p>
      )}
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full bg-[var(--paper-3)] px-7 py-4 text-[17px] font-semibold transition-colors hover:bg-[#d2d2cd]"
    >
      Voltar
    </button>
  );
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <section className="rounded-[16px] bg-white p-6" aria-label={title}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h4 className="text-[14px] font-semibold text-[var(--ink-mute)]">{title}</h4>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-full bg-[var(--paper)] px-4 py-1.5 text-[14px] font-semibold transition-colors hover:bg-[var(--paper-3)]"
          aria-label={`Editar ${title.toLowerCase()}`}
        >
          Editar
        </button>
      </div>
      {children}
    </section>
  );
}

/* ---- VEI-01 ------------------------------------------------------------- */

function PlateCard({
  plate,
  status,
  onChange,
  onSearch,
}: {
  plate: string;
  status: PlateStatus;
  onChange: (value: string) => void;
  onSearch: () => void;
}) {
  const id = useId();
  const msgId = `${id}-msg`;
  const message =
    status === "invalid"
      ? `Confira a placa: ${plate || "vazia"}. Use o formato ABC1234 ou ABC1D23.`
      : status === "found"
        ? "Preenchemos pela placa. Confira e corrija se algo estiver diferente."
        : status === "notfound"
          ? "Não encontramos essa placa. Dá para preencher o carro logo abaixo."
          : `Com a placa, preenchemos o carro e você só confere. Teste: ${DEMO_PLATE}.`;
  return (
    <Card className="relative">
      <FeTag code="VEI-01" title="Consulta pela placa" phase="Fase 2" className="-top-4 left-4" />
      <label htmlFor={id} className="text-[19px] font-semibold tracking-[-0.01em]">
        Placa do carro <span className="text-[15px] font-normal text-[var(--ink-mute)]">(opcional)</span>
      </label>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <div className="plate flex w-full flex-col sm:max-w-[17rem]">
          <span className="plate-band flex items-center justify-between px-3 py-0.5 text-[10px] font-semibold tracking-[0.18em]">
            <span>BRASIL</span>
            <span aria-hidden="true">BR</span>
          </span>
          <input
            id={id}
            name="placa"
            value={plate}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSearch();
              }
            }}
            maxLength={8}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="ABC1D23"
            aria-invalid={status === "invalid"}
            aria-describedby={msgId}
            className="plate-chars t-num w-full bg-transparent px-3 py-2 text-center text-[2rem] uppercase text-[#0b1424] outline-none placeholder:text-[#c4c8d0] focus-visible:bg-[#f3f6ff]"
          />
        </div>
        <button
          type="button"
          onClick={onSearch}
          disabled={status === "busy"}
          aria-busy={status === "busy"}
          className="flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-7 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-[#1f2633] disabled:opacity-60 sm:self-center"
        >
          {status === "busy" ? (
            <motion.span
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
            />
          ) : (
            <Search className="h-4 w-4" />
          )}
          {status === "busy" ? "Buscando" : "Buscar"}
        </button>
      </div>
      <p
        id={msgId}
        aria-live="polite"
        className={`mt-3 text-[14.5px] ${status === "invalid" ? "font-medium text-[#b42318]" : status === "found" ? "font-medium text-[#0f7a40]" : "text-[var(--ink-mute)]"}`}
      >
        {message}
      </p>
    </Card>
  );
}

/* ---- VEI-02 e quilometragem ------------------------------------------- */

function CarCard({
  form,
  km,
  setMake,
  setModel,
  setVersion,
  update,
}: {
  form: VehicleDraft;
  km: number;
  setMake: (v: string) => void;
  setModel: (v: string) => void;
  setVersion: (v: string) => void;
  update: (patch: Partial<VehicleDraft>) => void;
}) {
  const years = Math.max(1, CURRENT_YEAR - Number(form.year || CURRENT_YEAR));
  const perYear = km > 0 && form.year ? Math.round(km / years) : 0;
  const kmHint = perYear
    ? `Cerca de ${perYear.toLocaleString("pt-BR")} km por ano. O uso normal é de 10 a 15 mil km por ano.`
    : km > 0
      ? "Escolha o ano para ver a média por ano."
      : "Está no painel do carro. Pode ser um número aproximado.";

  return (
    <Card className="relative">
      <FeTag code="VEI-02" title="Marca, modelo, versão e ano pesquisáveis" className="-top-4 left-4" />
      <h3 className="text-[19px] font-semibold tracking-[-0.01em]">O carro</h3>
      <p className="mt-1.5 text-[15px] text-[var(--ink-mute)]">Digite para filtrar. Trocar a marca limpa o que vem depois.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Marca">
          {(p) => <Combobox field={p} label="Marca" value={form.make} options={fipeMakes()} onChange={setMake} placeholder="Ex.: Honda" />}
        </Field>
        <Field label="Modelo">
          {(p) => (
            <Combobox
              field={p}
              label="Modelo"
              value={form.model}
              options={form.make ? fipeModels(form.make) : []}
              onChange={setModel}
              disabled={!form.make}
              placeholder={form.make ? "Ex.: City" : "Escolha a marca primeiro"}
            />
          )}
        </Field>
        <Field label="Versão">
          {(p) => (
            <Combobox
              field={p}
              label="Versão"
              value={form.version}
              options={form.model ? fipeVersions(form.make, form.model) : []}
              onChange={setVersion}
              disabled={!form.model}
              placeholder={form.model ? "Escolha a versão" : "Escolha o modelo primeiro"}
            />
          )}
        </Field>
        <Field label="Ano" hint={`Só anos até ${CURRENT_YEAR}. Carro zero km não entra aqui.`}>
          {(p) => (
            <Combobox
              field={p}
              label="Ano"
              value={form.year}
              options={form.version ? fipeYears(form.make, form.model, form.version) : []}
              onChange={(year) => update({ year })}
              disabled={!form.version}
              placeholder={form.version ? "Escolha o ano" : "Escolha a versão primeiro"}
            />
          )}
        </Field>
        <Field label="Quilometragem" hint={kmHint}>
          {(p) => (
            <div className="relative">
              <input
                {...p}
                name="km"
                inputMode="numeric"
                autoComplete="off"
                placeholder="Ex.: 60.000"
                value={form.km}
                onChange={(event) => update({ km: maskThousands(onlyDigits(event.target.value).slice(0, 6)) })}
                className={`${p.className} pr-14`}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[15px] font-semibold text-[var(--ink-mute)]">km</span>
            </div>
          )}
        </Field>
        <div className="flex items-end pb-3.5">
          <Checkbox
            checked={form.singleOwner}
            onChange={(singleOwner) => update(singleOwner ? { singleOwner, owners: "1" } : { singleOwner })}
          >
            Único dono <span className="text-[var(--ink-mute)]">({effect(RULES.singleOwner)})</span>
          </Checkbox>
        </div>
      </div>
    </Card>
  );
}

/* ---- VEI-04 ------------------------------------------------------------- */

function Choice<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: { value: T; label: string; effect: number }[];
  onChange: (value: T) => void;
}) {
  const cols = options.length === 4 ? "grid-cols-2 sm:grid-cols-4" : options.length === 3 ? "grid-cols-3" : "grid-cols-2";
  return (
    <fieldset>
      <legend className="text-[15.5px] font-semibold">{legend}</legend>
      <div className={`mt-2.5 grid gap-1.5 ${cols}`}>
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer flex-col rounded-[10px] bg-[var(--paper)] px-3.5 py-2.5 transition-colors hover:bg-[var(--paper-3)] has-checked:bg-[var(--ink)] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--blue)]"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            <span className="text-[15.5px] font-semibold">{option.label}</span>
            <span className="text-[13px] opacity-70">{effect(option.effect)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function RefineCard({ form, update }: { form: VehicleDraft; update: (patch: Partial<VehicleDraft>) => void }) {
  const panelId = useId();
  const open = form.refineOpen;
  return (
    <section className="relative rounded-[16px] bg-white">
      <FeTag code="VEI-04" title="Perguntas que refinam a avaliação" className="-top-4 left-4" />
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => update({ refineOpen: !open })}
          className="flex w-full items-center justify-between gap-4 p-6 text-left sm:p-8"
        >
          <span>
            <span className="block text-[19px] font-semibold tracking-[-0.01em]">Conte um pouco sobre o carro (opcional)</span>
            <span className="mt-1 block text-[15px] text-[var(--ink-mute)]">
              Deixa a estimativa mais perto do preço real. Abrir não muda nada: só muda o que você marcar.
            </span>
          </span>
          <span
            aria-hidden="true"
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--paper)] text-[22px] leading-none transition-transform duration-500 ${open ? "rotate-45" : ""}`}
          >
            +
          </span>
        </button>
      </h3>
      <div id={panelId} className="p-collapse" data-open={open} inert={!open}>
        <div>
          <div className="flex flex-col gap-6 px-6 pb-7 sm:px-8 sm:pb-8">
            <Choice<Collision>
              legend="Já bateu?"
              name="colisao"
              value={form.collision}
              onChange={(collision) => update({ collision })}
              options={[
                { value: "nenhuma", label: "Nenhuma", effect: RULES.collision.nenhuma },
                { value: "leve", label: "Leve", effect: RULES.collision.leve },
                { value: "media", label: "Média", effect: RULES.collision.media },
                { value: "grande", label: "Grande", effect: RULES.collision.grande },
              ]}
            />

            <div>
              <Choice<"nao" | "sim">
                legend="Passou por leilão?"
                name="leilao"
                value={form.auction || form.auctionPending ? "sim" : "nao"}
                onChange={(answer) => {
                  if (answer === "nao") update({ auction: false, auctionPending: false });
                  else if (!form.auction) update({ auctionPending: true });
                }}
                options={[
                  { value: "nao", label: "Não", effect: 0 },
                  { value: "sim", label: "Sim", effect: RULES.auction },
                ]}
              />
              <AnimatePresence initial={false}>
                {form.auctionPending && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <div role="group" aria-label="Confirmar leilão" className="mt-3 rounded-[12px] bg-[#fff3d6] p-4 text-[15px] text-[#6b4500]">
                      <p>
                        Carro de leilão tem regra própria: entra com {pct(RULES.auction)} na estimativa e a equipe confere o histórico
                        na vistoria. Confirma que o carro passou por leilão?
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => update({ auction: true, auctionPending: false })}
                          className="rounded-full bg-[var(--ink)] px-5 py-2.5 text-[15px] font-semibold text-white"
                        >
                          Sim, passou por leilão
                        </button>
                        <button
                          type="button"
                          onClick={() => update({ auction: false, auctionPending: false })}
                          className="rounded-full bg-white px-5 py-2.5 text-[15px] font-semibold text-[var(--ink)]"
                        >
                          Não passou
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {form.auction && (
                <p className="mt-2.5 text-[14px] text-[var(--ink-mute)]">
                  Confirmado. Carro de leilão tem regra própria: a equipe confere o histórico na vistoria.
                </p>
              )}
            </div>

            <Choice<Owners>
              legend="Quantos donos o carro já teve?"
              name="donos"
              value={form.owners}
              onChange={(owners) => update(owners === "1" ? { owners } : { owners, singleOwner: false })}
              options={[
                { value: "1", label: "1", effect: RULES.owners["1"] },
                { value: "2", label: "2", effect: RULES.owners["2"] },
                { value: "3", label: "3 ou mais", effect: RULES.owners["3"] },
              ]}
            />

            <Choice<"nao" | "sim">
              legend="Tem pintura ou peças trocadas?"
              name="pintura"
              value={form.repaint ? "sim" : "nao"}
              onChange={(answer) => update({ repaint: answer === "sim" })}
              options={[
                { value: "nao", label: "Não", effect: 0 },
                { value: "sim", label: "Sim", effect: RULES.repaint },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- VEI-05 ------------------------------------------------------------- */

function PointsList({
  points,
  selectedId,
  onSelect,
  hasNearPoint,
}: {
  points: ReturnType<typeof pointsFor>;
  selectedId: string | null;
  onSelect: (id: string) => void;
  hasNearPoint: boolean;
}) {
  const whatsapp = `https://wa.me/${contact.whatsappE164}?text=${encodeURIComponent(
    "Olá! Quero vender meu carro pela AutosFlow e não achei ponto de vistoria perto de mim.",
  )}`;
  return (
    <fieldset>
      <legend className="text-[19px] font-semibold tracking-[-0.01em]">Onde fazer a vistoria</legend>
      {!hasNearPoint ? (
        <div className="mt-3 rounded-[12px] bg-[var(--paper-2)] p-4">
          <p className="text-[16px] font-semibold">Sem ponto credenciado perto</p>
          <p className="mt-1 text-[15px] text-[var(--ink-mute)]">
            Dá para fazer a vistoria móvel (vamos até você) ou falar com a equipe.
          </p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#0f7a40] px-5 py-2.5 text-[15px] font-semibold text-white"
          >
            <WhatsApp className="h-4 w-4" /> Falar com a equipe
          </a>
        </div>
      ) : (
        <p className="mt-1.5 text-[15px] text-[var(--ink-mute)]">Do mais perto ao mais longe. O mais perto já vem marcado.</p>
      )}
      <div className="mt-4 flex flex-col gap-2">
        {points.map((point, i) => (
          <label
            key={point.id}
            className="flex cursor-pointer items-center gap-4 rounded-[12px] bg-[var(--paper)] px-4 py-3.5 transition-colors hover:bg-[var(--paper-3)] has-checked:bg-[var(--ink)] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--blue)]"
          >
            <input
              type="radio"
              name="ponto"
              value={point.id}
              checked={selectedId === point.id}
              onChange={() => onSelect(point.id)}
              className="sr-only"
            />
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/90 text-[var(--ink)]">
              <MapPin className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-semibold leading-snug">
                {point.mobile ? "Vistoria móvel (vamos até você)" : point.name}
              </span>
              <span className="block text-[14px] opacity-70">{point.detail}</span>
            </span>
            <span className="shrink-0 text-right text-[14px] font-semibold">
              {point.mobile ? "No seu endereço" : `${point.km.toLocaleString("pt-BR")} km`}
              {i === 0 && !point.mobile && <span className="block text-[12.5px] font-medium opacity-70">mais perto</span>}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* ---- Controle de apresentação ------------------------------------------ */

function PresenterSwitch({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  const id = useId();
  return (
    <div className="mt-6 rounded-[12px] border border-dashed border-[#c4c4bf] p-3.5">
      <p className="text-[12.5px] font-semibold text-[var(--ink-mute)]">Controle de apresentação (não existe no produto)</p>
      <div className="mt-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="cursor-pointer text-[15px] font-medium">
          Simular falha no envio
        </label>
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? "bg-[#b42318]" : "bg-[var(--paper-3)]"}`}
        >
          <motion.span
            initial={false}
            animate={{ x: checked ? 22 : 2 }}
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
            className="absolute left-0 top-[2px] h-6 w-6 rounded-full bg-white shadow"
          />
        </button>
      </div>
    </div>
  );
}

"use client";

import { ReactLenis } from "lenis/react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { Logo, Mark } from "@/components/logo";

import { serviceCategories } from "../_data/services";
import { signOut, useProtoAccount } from "../_lib/session";
import { ArrowUpRight, Check, Close, Menu } from "./icons";
import { ease } from "./motion";

/* -------------------------------------------------------------------------
   Contexto do protótipo
   ---------------------------------------------------------------------- */

type WaitlistKind = "lojista" | "parceiro";

interface ProtoContextValue {
  feOn: boolean;
  setFeOn: (on: boolean) => void;
  toast: (message: string) => void;
  openWaitlist: (kind: WaitlistKind) => void;
}

const ProtoContext = createContext<ProtoContextValue | null>(null);

export function useProto(): ProtoContextValue {
  const value = useContext(ProtoContext);
  if (!value) throw new Error("useProto fora do ProtoShell");
  return value;
}

export function ProtoShell({ children }: { children: React.ReactNode }) {
  const [feOn, setFeOnState] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; message: string }[]>([]);
  const [waitlist, setWaitlist] = useState<WaitlistKind | null>(null);
  const counter = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const saved = window.localStorage.getItem("proto-fe") === "1";
    if (saved) {
      const frame = requestAnimationFrame(() => setFeOnState(true));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  const setFeOn = useCallback((on: boolean) => {
    setFeOnState(on);
    window.localStorage.setItem("proto-fe", on ? "1" : "0");
  }, []);

  const toast = useCallback((message: string) => {
    const id = ++counter.current;
    setToasts((list) => [...list.slice(-2), { id, message }]);
    window.setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3600);
  }, []);

  const content = (
    <MotionConfig reducedMotion="user">
      <ProtoContext.Provider value={{ feOn, setFeOn, toast, openWaitlist: setWaitlist }}>
        <Preloader />
        <ProtoBar />
        <ProtoNav />
        {children}
        <LegalStrip />

        <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex flex-col items-center gap-2 px-4">
          <AnimatePresence>
            {toasts.map((t) => (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.45, ease }}
                className="pointer-events-auto flex max-w-md items-center gap-3 bg-[var(--ink)] py-3.5 pr-6 pl-4 text-[15px] font-medium text-white shadow-[0_12px_32px_-12px_rgb(0_0_0/0.45)]"
              >
                <span className="grid shrink-0 place-items-center text-[var(--blue-glow)]">
                  <Mark className="h-3 w-auto" />
                </span>
                {t.message}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <WaitlistDialog kind={waitlist} onClose={() => setWaitlist(null)} />
      </ProtoContext.Provider>
    </MotionConfig>
  );

  if (reduce) return content;
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, anchors: { offset: -80 } }}>
      {content}
    </ReactLenis>
  );
}

/* -------------------------------------------------------------------------
   Abertura: o símbolo, um rastro de luz e a cortina sobe (uma vez por sessão)
   ---------------------------------------------------------------------- */

function Preloader() {
  const [state, setState] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || window.sessionStorage.getItem("proto-intro") === "1") {
      const frame = requestAnimationFrame(() => setState("gone"));
      return () => cancelAnimationFrame(frame);
    }
    window.sessionStorage.setItem("proto-intro", "1");
    const t1 = window.setTimeout(() => setState("leave"), 1100);
    const t2 = window.setTimeout(() => setState("gone"), 1800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (state === "gone") return null;
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: state === "leave" ? 0 : 1 }}
      transition={{ duration: 0.6, ease }}
      className="fixed inset-0 z-[200] grid place-items-center bg-[var(--night)] text-white"
    >
      <div className="flex flex-col items-center gap-5">
        <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <Mark className="h-10 w-auto text-[var(--blue-glow)]" />
        </motion.span>
        <span className="flex overflow-hidden text-[clamp(2rem,4.4vw,3rem)] leading-none">
          {"AutosFlow".split("").map((l, i) => (
            <motion.span
              key={i}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.035, ease }}
              className={i >= 5 ? "font-light text-[var(--blue-glow)]" : "font-bold"}
            >
              {l}
            </motion.span>
          ))}
        </span>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------
   Barra do protótipo (para a apresentação)
   ---------------------------------------------------------------------- */

const protoTabs = [
  { href: "/prototipo", label: "Home", match: (p: string) => p === "/prototipo" },
  { href: "/prototipo/catalogo", label: "Catálogo", match: (p: string) => p.startsWith("/prototipo/catalogo") },
  { href: "/prototipo/servicos", label: "Serviços", match: (p: string) => p === "/prototipo/servicos" },
  {
    href: "/prototipo/servicos/lavagem-completa",
    label: "Detalhe do serviço",
    match: (p: string) => p.startsWith("/prototipo/servicos/"),
  },
  {
    href: "/prototipo/cadastro",
    label: "Criar conta",
    match: (p: string) => ["/prototipo/cadastro", "/prototipo/confirmar", "/prototipo/boas-vindas", "/prototipo/entrar", "/prototipo/recuperar"].some((r) => p.startsWith(r)),
  },
  { href: "/prototipo/vender", label: "Cadastrar carro", match: (p: string) => p.startsWith("/prototipo/vender") },
  { href: "/prototipo/meus-carros", label: "Meus carros", match: (p: string) => p.startsWith("/prototipo/meus-carros") },
  { href: "/prototipo/ux", label: "Análise de UX", match: (p: string) => p.startsWith("/prototipo/ux") },
];


function ProtoBar() {
  const pathname = usePathname();
  const { feOn, setFeOn } = useProto();
  const switchId = useId();

  return (
    <div className="relative z-[60] bg-black text-[13px] text-white/70">
      <div className="container-p flex h-10 items-center gap-4">
        <span className="hidden shrink-0 items-center gap-2 font-semibold text-white sm:flex">
          <Mark className="h-3.5 w-auto text-[var(--blue-glow)]" />
          Protótipo
        </span>
        <nav aria-label="Telas do protótipo" className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {protoTabs.map((tab) => {
            const active = tab.match(pathname);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className="relative shrink-0 px-3 py-1.5 transition-colors hover:text-white"
              >
                {active && (
                  <motion.span layoutId="proto-tab" className="absolute inset-x-3 bottom-0 h-[2px] bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className={`relative ${active ? "font-semibold text-white" : ""}`}>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
        <label htmlFor={switchId} className="flex shrink-0 cursor-pointer items-center gap-2">
          <span className="hidden md:inline">Códigos FE</span>
          <span className="md:hidden">FE</span>
          <button
            id={switchId}
            type="button"
            role="switch"
            aria-checked={feOn}
            onClick={() => setFeOn(!feOn)}
            className={`relative h-5 w-9 rounded-full transition-colors ${feOn ? "bg-[var(--blue)]" : "bg-white/20"}`}
          >
            <motion.span className="absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white" animate={{ x: feOn ? 16 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 32 }} />
          </button>
        </label>
        <Link href="/" className="hidden shrink-0 items-center gap-1 hover:text-white lg:flex">
          Site atual <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Etiqueta FE (liga e desliga pela barra)
   ---------------------------------------------------------------------- */

const statusTone: Record<string, string> = {
  "Em validação": "bg-[var(--blue-tint)] text-[var(--blue-active)]",
  Proposta: "bg-[var(--paper-3)] text-[var(--ink)]",
};
const phaseTone: Record<string, string> = {
  "Fase 1": "bg-[var(--ink)] text-white",
  "Fase 2": "border border-[var(--ink)] text-[var(--ink)]",
  "Fase 1 + 2": "bg-[var(--ink)] text-white",
};

export function FeTag({
  code,
  title,
  status = "Em validação",
  phase = "Fase 1",
  className = "left-4 top-4",
}: {
  code: string;
  title: string;
  status?: "Em validação" | "Proposta";
  phase?: "Fase 1" | "Fase 2" | "Fase 1 + 2";
  className?: string;
}) {
  const { feOn } = useProto();
  return (
    <AnimatePresence>
      {feOn && (
        <motion.div
          initial={{ opacity: 0, y: -6, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.9 }}
          transition={{ duration: 0.35, ease }}
          className={`pointer-events-none absolute z-30 flex flex-wrap items-center gap-1.5 border border-[var(--hairline-strong)] bg-white p-1 pr-2 text-[13px] font-medium text-[var(--ink)] shadow-[0_6px_18px_-8px_rgb(0_0_0/0.35)] ${className}`}
        >
          <span className="bg-[var(--ink)] px-2 py-1 font-semibold text-white">{code}</span>
          <span className="max-w-[16rem] truncate">{title}</span>
          <span className={`px-1.5 py-0.5 ${statusTone[status]}`}>{status}</span>
          <span className={`px-1.5 py-0.5 ${phaseTone[phase]}`}>{phase}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* -------------------------------------------------------------------------
   Navegação (v3): barra branca de 64px, fixa no topo, links em 400, uma
   ação azul. Some ao descer e volta ao subir; a linha azul de 2px mostra
   quanto da página já passou.
   ---------------------------------------------------------------------- */

function ProtoNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast, openWaitlist } = useProto();
  const account = useProtoAccount();
  const logged = account.hydrated && account.session && !!account.user;
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > 600 && y > prev + 4);
    if (y < prev - 4) setHidden(false);
  });

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links: { label: string; href?: string; match?: (p: string) => boolean; onClick?: () => void }[] = [
    { label: "Comprar", href: "/prototipo/catalogo", match: (p) => p.startsWith("/prototipo/catalogo") },
    { label: "Vender", href: "/prototipo/vender", match: (p) => p.startsWith("/prototipo/vender") },
    { label: "Serviços", href: "/prototipo/servicos", match: (p) => p.startsWith("/prototipo/servicos") },
    { label: "Sou lojista", onClick: () => openWaitlist("lojista") },
  ];

  const signOutHere = () => {
    signOut();
    router.push("/prototipo");
    toast("Você saiu. Seus dados saíram da tela, aqui e nas outras abas.");
  };

  return (
    <motion.header
      animate={{ y: hidden && !open ? "-100%" : "0%" }}
      transition={{ duration: 0.45, ease }}
      className="sticky top-0 z-50 -mb-16 h-16 border-b border-[var(--hairline)] bg-white text-[var(--ink)]"
    >
      <div className="container-p flex h-full items-center gap-10">
        <Link href="/prototipo" aria-label="AutosFlow, início do protótipo" className="shrink-0">
          <Logo tone="light" />
        </Link>

        <nav aria-label="Principal" className="hidden h-full flex-1 items-stretch gap-7 lg:flex">
          {links.map((link) => {
            const active = link.match?.(pathname) ?? false;
            const cls = `relative flex items-center text-[15px] font-medium transition-colors hover:text-[var(--blue)] ${active ? "text-[var(--ink)]" : "text-[var(--body)]"}`;
            const bar = active && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--ink)]" />;
            return link.href ? (
              <Link key={link.label} href={link.href} aria-current={active ? "page" : undefined} className={cls}>
                {link.label}
                {bar}
              </Link>
            ) : (
              <button key={link.label} type="button" onClick={link.onClick} className={cls}>
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-5">
          {logged && account.user ? (
            <AccountMenu firstName={account.user.firstName} onSignOut={signOutHere} />
          ) : (
            <>
              <Link
                href={`/prototipo/entrar${pathname !== "/prototipo" ? `?next=${encodeURIComponent(pathname)}` : ""}`}
                className="hidden text-[15px] font-medium text-[var(--body)] transition-colors hover:text-[var(--blue)] sm:block"
              >
                Entrar
              </Link>
              <Link href="/prototipo/cadastro" className="btn btn-primary btn-sm hidden sm:inline-flex">
                Criar conta
              </Link>
            </>
          )}
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center lg:hidden"
          >
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Progresso da página. */}
      <motion.span aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-[var(--blue)]" />

      <AnimatePresence>
        {open && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 bottom-0 flex flex-col justify-between overflow-y-auto bg-white px-5 pt-2 pb-8 text-[var(--ink)] lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
              className="flex flex-col"
            >
              {links.map((link) => {
                const cls = "flex w-full items-center justify-between border-b border-[var(--hairline)] py-5 text-left text-[1.625rem] font-bold";
                return (
                  <motion.li key={link.label} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } } }}>
                    {link.href ? (
                      <Link href={link.href} onClick={() => setOpen(false)} className={cls}>
                        {link.label}
                        <span aria-hidden="true" className="text-[var(--ink-mute)]">›</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          link.onClick?.();
                        }}
                        className={cls}
                      >
                        {link.label}
                        <span aria-hidden="true" className="text-[var(--ink-mute)]">›</span>
                      </button>
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>
            {logged ? (
              <div className="grid grid-cols-2 gap-3 pt-8">
                <Link href="/prototipo/meus-carros" onClick={() => setOpen(false)} className="btn btn-secondary">
                  Meus carros
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    signOutHere();
                  }}
                  className="btn btn-ink"
                >
                  Sair
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-8">
                <Link href="/prototipo/entrar" onClick={() => setOpen(false)} className="btn btn-secondary">
                  Entrar
                </Link>
                <Link href="/prototipo/cadastro" onClick={() => setOpen(false)} className="btn btn-primary">
                  Criar conta
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* -------------------------------------------------------------------------
   Menu da conta (ACE-06): um só lugar para Meus carros e Sair
   ---------------------------------------------------------------------- */

function AccountMenu({ firstName, onSignOut }: { firstName: string; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative hidden sm:block">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-2.5 pr-1 text-[15px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--blue)]"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--ink)] text-[14px] font-semibold text-white">{firstName.slice(0, 1).toUpperCase()}</span>
        {firstName}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={menuId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-3 w-60 overflow-hidden border border-[var(--hairline)] bg-white py-1 text-[15px] text-[var(--ink)] shadow-[0_16px_40px_-20px_rgb(0_0_0/0.35)]"
          >
            {[
              { href: "/prototipo/meus-carros", label: "Meus carros" },
              { href: "/prototipo/vender", label: "Cadastrar carro" },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block px-4 py-3 font-medium hover:bg-[var(--paper-2)]">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onSignOut();
                }}
                className="block w-full border-t border-[var(--hairline)] px-4 py-3 text-left font-medium text-[var(--error)] hover:bg-[var(--error-tint)]"
              >
                Sair
              </button>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/** ACE-03: Termos e Privacidade em todas as páginas. O rodapé do site (item 12) segue sem mudanças. */
function LegalStrip() {
  return (
    <div className="border-t border-[var(--hairline)] bg-[var(--paper-2)] text-[var(--ink)]">
      <div className="container-p flex flex-wrap items-center justify-between gap-3 py-5 text-[14px]">
        <span className="text-[var(--ink-mute)]">Protótipo para discussão. Nada do que você digita aqui sai deste navegador.</span>
        <span className="flex gap-5 font-medium">
          <Link href="/prototipo/termos" className="underline-offset-4 hover:underline">
            Termos de Uso
          </Link>
          <Link href="/prototipo/privacidade" className="underline-offset-4 hover:underline">
            Política de Privacidade
          </Link>
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   Lista de espera (FE-01: Lojista e Serviços são Fase 2)
   ---------------------------------------------------------------------- */

const fleetSizes = ["Até 10 carros", "10 a 30", "30 a 80", "Mais de 80"];

function WaitlistDialog({ kind, onClose }: { kind: WaitlistKind | null; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [choice, setChoice] = useState<string | null>(null);
  const [error, setError] = useState("");
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  const [lastKind, setLastKind] = useState(kind);
  if (kind !== lastKind) {
    setLastKind(kind);
    setSent(false);
    setChoice(null);
    setError("");
  }

  useEffect(() => {
    if (!kind) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const frame = requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>("input")?.focus());
    return () => {
      document.removeEventListener("keydown", onKey);
      cancelAnimationFrame(frame);
    };
  }, [kind, onClose]);

  const copy =
    kind === "parceiro"
      ? {
          title: "Seja um parceiro de serviços",
          lead: "Oficinas, lava-rápidos, despachantes e blindadoras. Entre na lista e a gente te chama quando a vitrine de serviços abrir.",
          name: "Nome da empresa",
          choiceLabel: "O que você oferece",
          choices: serviceCategories.map((c) => c.label),
        }
      : {
          title: "Sua frota na vitrine certa",
          lead: "Mais visibilidade para o seu estoque e leads qualificados. A área do lojista abre na Fase 2: entre na lista de espera.",
          name: "Nome da loja",
          choiceLabel: "Tamanho da frota",
          choices: fleetSizes,
        };

  return (
    <AnimatePresence>
      {kind && (
        <motion.div
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button type="button" aria-label="Fechar" onClick={onClose} className="absolute inset-0 bg-[rgb(26_33_41/0.72)]" />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="relative w-full max-w-xl overflow-hidden bg-white p-7 text-[var(--ink)] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.5)] sm:p-10"
          >
            <button type="button" onClick={onClose} aria-label="Fechar" className="absolute top-4 right-4 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-[var(--paper-2)]">
              <Close className="h-5 w-5" />
            </button>
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-start gap-5 py-4">
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 16 }}
                    className="grid h-14 w-14 place-items-center rounded-full bg-[var(--blue)] text-white"
                  >
                    <Check className="h-8 w-8" />
                  </motion.span>
                  <h2 id={titleId} className="t-display text-[clamp(1.9rem,3vw,2.5rem)]">
                    Você está na lista.
                  </h2>
                  <p className="t-lead text-[var(--body)]">
                    A gente te chama no WhatsApp assim que abrir. No produto, este cadastro cai no backoffice com a origem do clique.
                  </p>
                  <button type="button" onClick={onClose} className="btn btn-secondary mt-2">
                    Fechar
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -12 }}
                  noValidate
                  onSubmit={(event) => {
                    event.preventDefault();
                    const data = new FormData(event.currentTarget);
                    const phone = String(data.get("whatsapp") ?? "").replace(/\D/g, "");
                    if (String(data.get("nome") ?? "").trim().length < 2) return setError("Informe o nome.");
                    if (phone.length < 10) return setError("Informe o WhatsApp com DDD.");
                    setError("");
                    setSent(true);
                  }}
                  className="flex flex-col gap-6"
                >
                  <div className="pr-12">
                    <h2 id={titleId} className="t-display text-[clamp(1.9rem,3vw,2.5rem)]">
                      {copy.title}
                    </h2>
                    <p className="mt-4 text-[17px] leading-relaxed text-[var(--body)]">{copy.lead}</p>
                  </div>
                  <label className="flex flex-col gap-2 text-[14px] font-semibold">
                    {copy.name}
                    <input name="nome" autoComplete="organization" className="input" />
                  </label>
                  <fieldset>
                    <legend className="mb-3 text-[14px] font-semibold">{copy.choiceLabel}</legend>
                    <div className="flex flex-wrap gap-2">
                      {copy.choices.map((item) => (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={choice === item}
                          onClick={() => setChoice(item)}
                          className="chip"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="flex flex-col gap-2 text-[14px] font-semibold">
                    WhatsApp
                    <input
                      name="whatsapp"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="(11) 99999-9999"
                      className="input"
                    />
                  </label>
                  {error && (
                    <p role="alert" className="text-[15px] font-medium text-[var(--error)]">
                      {error}
                    </p>
                  )}
                  <button className="btn btn-primary btn-block">Entrar na lista de espera</button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/*
 * Google Tag Manager.
 *
 * O ID do contêiner não é segredo — aparece no HTML de qualquer site que o
 * carrega —, mas o carregamento é preso aos domínios de produção. Sem a
 * trava, um `npm run dev`, um preview da Vercel ou um teste automatizado
 * mandaria visitas e eventos para as contas reais (Analytics, anúncios) que o
 * contêiner alimenta.
 *
 * `NEXT_PUBLIC_GTM_ID` tem prioridade: com um ID de teste, confere o
 * mecanismo fora de produção; definido vazio no painel da Vercel, desliga o
 * GTM sem deploy de código.
 */

/** Contêiner da AutosFlow, enviado pelo Jhonny em 03/12/2026. */
const CONTAINER_ID = "GTM-WHGV39FM";

/**
 * Domínios em que o GTM pode carregar. O apex redireciona para o www, mas
 * entra na lista: se um dia passar a servir o site direto, a medição não para
 * em silêncio. Ao acrescentar domínio na Vercel, acrescentar aqui.
 */
const PRODUCTION_HOSTS = ["www.autosflow.com.br", "autosflow.com.br"];

const ENV_ID = process.env.NEXT_PUBLIC_GTM_ID;

function containerIdForThisHost(): string {
  if (ENV_ID !== undefined) return ENV_ID;
  if (typeof window === "undefined") return "";
  return PRODUCTION_HOSTS.includes(window.location.hostname)
    ? CONTAINER_ID
    : "";
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/**
 * Injeta a tag do contêiner uma única vez; seguro para chamar de novo. É o
 * snippet que o GTM gerou, reescrito como função: cria o `dataLayer`, registra
 * o início (`gtag('js', …)`) e carrega o `gtm.js`.
 *
 * A navegação entre páginas não recarrega o documento: para contar cada
 * página, o contêiner precisa de um acionador "Alteração no histórico".
 */
export function initGoogleTagManager(): void {
  if (typeof window === "undefined") return;
  if (document.querySelector("script[data-gtm]")) return;

  const id = containerIdForThisHost();
  if (id === "") return;

  window.dataLayer = window.dataLayer || [];
  // O gtm.js lê o objeto `arguments`, não um array: por isso `function`.
  const gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  } as (...args: unknown[]) => void;
  gtag("js", new Date());

  const script = document.createElement("script");
  script.async = true;
  script.dataset.gtm = id;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

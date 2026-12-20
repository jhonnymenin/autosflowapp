/**
 * Conteúdo da Análise de UX (protótipo).
 *
 * Personas e jornadas são HIPÓTESES a validar em entrevistas. Nenhum número
 * aqui é inventado: o que não foi medido aparece como "a medir" ou "a definir".
 * Os códigos seguem os pacotes do time: FE (home e serviços, 23/11/2026),
 * CAT (catálogo, 14/12/2026), ACE e VEI (conta e cadastro do carro, 16/12/2026).
 */

export const sections = [
  { id: "capa", label: "Início" },
  { id: "diagnostico", label: "Diagnóstico" },
  { id: "personas", label: "Quem usa" },
  { id: "jornadas", label: "Jornadas" },
  { id: "blocos", label: "Bloco a bloco" },
  { id: "conexoes", label: "Conexões" },
  { id: "fases", label: "Fases e decisões" },
  { id: "principios", label: "Princípios" },
  { id: "qualidade", label: "Qualidade" },
  { id: "funil", label: "Funil" },
] as const;

/* -------------------------------------------------------------------------
   Pacotes do time
   ---------------------------------------------------------------------- */

export type PackKey = "home" | "catalogo" | "conta";

export const packs: { key: PackKey; number: string; codes: string; label: string; date: string; lead: string }[] = [
  {
    key: "home",
    number: "01",
    codes: "FE",
    label: "Home e serviços",
    date: "23/11/2026",
    lead: "Os treze itens da home e dos serviços: o que é, por que existe e o evento que vamos medir.",
  },
  {
    key: "catalogo",
    number: "02",
    codes: "CAT",
    label: "Catálogo",
    date: "14/12/2026",
    lead: "Os seis itens do catálogo. Os eventos são sugestão nossa, no padrão do pacote 01: o pacote 02 ainda não nomeia eventos.",
  },
  {
    key: "conta",
    number: "03",
    codes: "ACE · VEI",
    label: "Conta e cadastro do carro",
    date: "16/12/2026",
    lead: "Os quinze itens de conta e de cadastro do carro. Eventos sugeridos por nós, como no catálogo. As telas que pedem conta levam ao login e voltam para cá.",
  },
];

/* -------------------------------------------------------------------------
   Diagnóstico: antes → agora
   ---------------------------------------------------------------------- */

export const diagnosis: { before: string; after: string; fe: string[] }[] = [
  {
    before: "A home só falava de comprar.",
    after: "As quatro frentes aparecem logo no topo: comprar, vender, lojista e serviços.",
    fe: ["FE-01"],
  },
  {
    before: "A busca ficava no meio da página e pedia vários filtros.",
    after: "Um campo só, logo abaixo do topo, que entende frases como “SUV automático até 130 mil”.",
    fe: ["FE-02"],
  },
  {
    before: "Os ícones de serviço não levavam a lugar nenhum.",
    after: "Cada serviço abre a vitrine de parceiros e uma página de detalhe com orçamento.",
    fe: ["FE-03", "FE-12", "FE-13"],
  },
  {
    before: "Um card grande ocupava a tela e dificultava comparar.",
    after: "Cards compactos, cinco por linha, com selos e carros ligados ao que a pessoa já buscou.",
    fe: ["FE-04"],
  },
  {
    before: "Poucos atalhos de busca.",
    after: "Tipos de carro e “Mais buscados” com a contagem real do estoque.",
    fe: ["FE-05"],
  },
  {
    before: "Para vender, um único botão de WhatsApp.",
    after: "Pré-avaliação com placa, km e WhatsApp: a pessoa vê uma faixa de valor e o time recebe o lead.",
    fe: ["FE-07"],
  },
  {
    before: "Um depoimento só, num cartão.",
    after: "Doze depoimentos reais passando, com nome e o carro que cada um comprou.",
    fe: ["FE-08"],
  },
  {
    before: "O selo Verified, nosso diferencial, escondido num cartão pequeno.",
    after: "Um banner de largura total com o que é checado em cada carro.",
    fe: ["FE-09"],
  },
  {
    before: "A loja aparecia, mas sem como marcar a visita.",
    after: "Agenda com dia e horário, mapa e “aberto agora”.",
    fe: ["FE-10"],
  },
  {
    before: "O fim da página não levava a lugar nenhum.",
    after: "“Continue sua busca”: links por preço, marca e carroceria que o Google também segue.",
    fe: ["FE-11"],
  },
  {
    before: "No catálogo, a lista de marcas mostrava várias com zero carros, e modelo e versão não conversavam com a marca.",
    after: "Marca libera modelo, modelo libera versão, e só aparece o que existe no estoque.",
    fe: ["CAT-01"],
  },
  {
    before: "Faixas de preço e de km prontas, quase todas com zero carros.",
    after: "Dois campos lado a lado, com máscara e exemplo, e um aviso quando o início passa do fim.",
    fe: ["CAT-02"],
  },
  {
    before: "Dois ou três filtros terminavam em tela vazia.",
    after: "Abaixo dos resultados, carros parecidos, cada um com o motivo da sugestão.",
    fe: ["CAT-04"],
  },
  {
    before: "O card juntava o nome numa frase só e mostrava a placa inteira.",
    after: "Marca, modelo e versão separados, selos sobre a foto e a placa mascarada no servidor: KMV***3.",
    fe: ["CAT-05"],
  },
  {
    before: "Um CPF com dígito errado criava a conta, já liberada e sem confirmar o e-mail.",
    after: "CPF, CNPJ e telefone conferidos no próprio campo, e um código de seis dígitos no e-mail antes de liberar.",
    fe: ["ACE-01", "ACE-02"],
  },
  {
    before: "Depois de sair, nome, telefone e e-mail continuavam na tela até recarregar.",
    after: "Sair limpa a tela na hora, em todas as abas abertas.",
    fe: ["ACE-06"],
  },
  {
    before: "O passo “Revisão e envio” não existia: o botão Avançar já enviava o carro.",
    after: "Um resumo para conferir, com “Editar” em cada parte, e só então “Enviar”.",
    fe: ["VEI-06"],
  },
  {
    before: "O mesmo carro aparecia com três valores diferentes e uma vistoria em data passada.",
    after: "Tela de sucesso, Meus carros e a linha do tempo contam a mesma história, com um valor só.",
    fe: ["VEI-07"],
  },
];

/* -------------------------------------------------------------------------
   Personas (hipóteses)
   ---------------------------------------------------------------------- */

export type PersonaKey = "comprador" | "proprietario" | "lojista" | "servicos";

export interface Persona {
  key: PersonaKey;
  role: string;
  name: string;
  sketch: string;
  photo: string;
  photoAlt: string;
  job: string;
  fears: string[];
  firstSee: string[];
  where: { label: string; href: string }[];
}

export const personas: Persona[] = [
  {
    key: "comprador",
    role: "Comprador",
    name: "Carla",
    sketch: "Quer um SUV automático até R$ 130 mil para a família.",
    photo: "/imagens/veiculos/reais/hyundai-creta-platinum-1-0-turbo-2022/01-ba8b76c9.jpg",
    photoAlt: "Hyundai Creta Platinum 2022 prata do estoque da AutosFlow, no showroom",
    job: "Quando decido trocar de carro, quero achar um carro confiável no meu orçamento sem gastar fins de semana rodando lojas.",
    fears: ["Cair em golpe", "Carro batido ou de leilão", "Pagar acima da FIPE", "Vendedor empurrando"],
    firstSee: ["Preço e km na cara", "Fotos do carro de verdade", "Laudo e histórico"],
    where: [
      { label: "Busca em linguagem natural (FE-02)", href: "/prototipo#busca" },
      { label: "Destaques (FE-04)", href: "/prototipo#destaques" },
      { label: "Catálogo (CAT-01 a CAT-06)", href: "/prototipo/catalogo" },
    ],
  },
  {
    key: "proprietario",
    role: "Proprietário que vende",
    name: "Marcos",
    sketch: "Quer vender o Onix 2024 para dar entrada num carro maior.",
    photo: "/imagens/prototipo/hero-vender.jpg",
    photoAlt: "Chave de carro passando de uma mão para outra, num showroom",
    job: "Quando preciso vender meu carro, quero saber quanto ele vale e vender sem dor de cabeça nem risco.",
    fears: ["Proposta muito abaixo do valor", "Golpe do comprador", "Burocracia da transferência", "Perder tempo com curioso"],
    firstSee: ["Uma faixa de valor", "Quem cuida de cada etapa", "Quanto tempo leva"],
    where: [
      { label: "Pré-avaliação com a placa (FE-07)", href: "/prototipo#vender" },
      { label: "Cadastro do carro (VEI-02 a VEI-06)", href: "/prototipo/vender" },
      { label: "Meus carros (VEI-07)", href: "/prototipo/meus-carros" },
    ],
  },
  {
    key: "lojista",
    role: "Lojista",
    name: "Paulo",
    sketch: "Loja com 40 carros no pátio, em Guarulhos.",
    photo: "/imagens/prototipo/hero-lojista.jpg",
    photoAlt: "Loja de carros iluminada ao anoitecer, com carros enfileirados",
    job: "Quando tenho carro parado no pátio, quero mais gente qualificada vendo meu estoque sem pagar por clique perdido.",
    fears: ["Lead frio", "Plataforma cara", "Retrabalho para cadastrar a frota"],
    firstSee: ["Quanto custa", "Que tipo de lead chega", "Quanto trabalho dá"],
    where: [{ label: "Banner e lista de espera (FE-01, Fase 2)", href: "/prototipo" }],
  },
  {
    key: "servicos",
    role: "Cliente de serviços",
    name: "Ana",
    sketch: "Precisa fazer a revisão dos 30 mil km antes de viajar.",
    photo: "/imagens/prototipo/svc-revisao.jpg",
    photoAlt: "Mecânico com um tablet inspecionando um carro no elevador",
    job: "Quando meu carro precisa de revisão, lavagem ou papelada, quero achar alguém de confiança perto de mim e saber o preço antes.",
    fears: ["Oficina que inventa serviço", "Preço surpresa", "Perder o dia esperando"],
    firstSee: ["Preço “a partir de”", "Onde fica e se está aberto", "O que está incluso"],
    where: [
      { label: "Faixa de serviços (FE-03)", href: "/prototipo" },
      { label: "Listagem (FE-12)", href: "/prototipo/servicos" },
      { label: "Detalhe (FE-13)", href: "/prototipo/servicos/revisao-preventiva" },
    ],
  },
];

/* -------------------------------------------------------------------------
   Jornadas: passos, ponto de contato e curva de emoção (0 = ansiedade,
   1 = confiança). Valores ilustrativos da hipótese, não medidos.
   ---------------------------------------------------------------------- */

export interface Step {
  title: string;
  thinks: string;
  feels: string;
  emotion: number;
  touch: { label: string; href?: string };
}

export const journeys: Record<PersonaKey, Step[]> = {
  comprador: [
    { title: "Chega pela home", thinks: "Será que aqui tem carro no meu orçamento?", feels: "Desconfiada", emotion: 0.28, touch: { label: "Topo com as quatro frentes", href: "/prototipo" } },
    { title: "Escreve o que quer", thinks: "Escrevi do meu jeito e ele entendeu.", feels: "Surpresa", emotion: 0.55, touch: { label: "Busca em linguagem natural", href: "/prototipo#busca" } },
    { title: "Compara os carros", thinks: "Foto do carro de verdade, km e preço na cara.", feels: "Interessada", emotion: 0.66, touch: { label: "Catálogo com filtros", href: "/prototipo/catalogo" } },
    { title: "Confere o laudo", thinks: "Laudo cautelar e histórico: menos medo de golpe.", feels: "Mais segura", emotion: 0.78, touch: { label: "Selo Verified", href: "/prototipo" } },
    { title: "Chama no WhatsApp", thinks: "Não precisei explicar qual era o carro.", feels: "Atendida", emotion: 0.84, touch: { label: "Página do carro (site atual)", href: "/veiculos" } },
    { title: "Agenda a visita", thinks: "Horário marcado, sem pressão.", feels: "Confiante", emotion: 0.95, touch: { label: "Visite a loja", href: "/prototipo#loja" } },
  ],
  proprietario: [
    { title: "Vê “Vender” no topo", thinks: "Eles também vendem o meu carro?", feels: "Curioso", emotion: 0.3, touch: { label: "Topo · Vender meu carro", href: "/prototipo" } },
    { title: "Digita a placa e a km", thinks: "Em meio minuto já tenho uma faixa de valor.", feels: "Animado", emotion: 0.6, touch: { label: "Pré-avaliação", href: "/prototipo#vender" } },
    { title: "Cria a conta", thinks: "Mais um cadastro? Foi rápido, e o código chegou no e-mail.", feels: "Paciente", emotion: 0.52, touch: { label: "Criar conta", href: "/prototipo/cadastro" } },
    { title: "Cadastra e confere", thinks: "A placa e a km já vieram; cada ajuste no preço está explicado.", feels: "No controle", emotion: 0.72, touch: { label: "Cadastrar carro", href: "/prototipo/vender" } },
    { title: "Acompanha a vistoria", thinks: "Sei o dia, o lugar e o que vem depois.", feels: "Seguro", emotion: 0.85, touch: { label: "Meus carros", href: "/prototipo/meus-carros" } },
    { title: "Venda e transferência", thinks: "Não precisei ir a despachante nenhum.", feels: "Resolvido", emotion: 0.96, touch: { label: "Serviço de transferência", href: "/prototipo/servicos/transferencia" } },
  ],
  lojista: [
    { title: "Vê o banner “Sou lojista”", thinks: "Mais um portal querendo meu dinheiro?", feels: "Cético", emotion: 0.22, touch: { label: "Topo · Sou lojista", href: "/prototipo" } },
    { title: "Lê a proposta", thinks: "Primeiro mês por conta: dá pra testar.", feels: "Curioso", emotion: 0.46, touch: { label: "Topo · Sou lojista", href: "/prototipo" } },
    { title: "Entra na lista de espera", thinks: "Foi rápido: nome, frota e WhatsApp.", feels: "Interessado", emotion: 0.6, touch: { label: "Lista de espera", href: "/prototipo" } },
    { title: "É chamado para o piloto", thinks: "Me mostraram o painel e o CRM.", feels: "Avaliando", emotion: 0.66, touch: { label: "Fase 2 · ainda não existe no protótipo" } },
    { title: "Cadastra a frota", thinks: "Subi o estoque sem retrabalho.", feels: "Satisfeito", emotion: 0.76, touch: { label: "Fase 2 · área do lojista" } },
    { title: "Recebe os primeiros leads", thinks: "Gente que já sabe qual carro quer.", feels: "Convencido", emotion: 0.92, touch: { label: "Fase 2 · painel de leads" } },
  ],
  servicos: [
    { title: "Toca em “Revisão”", thinks: "Achei sem procurar no Google.", feels: "Prática", emotion: 0.38, touch: { label: "Faixa de serviços", href: "/prototipo" } },
    { title: "Compara parceiros", thinks: "Preço “a partir de” e cidade, lado a lado.", feels: "No controle", emotion: 0.58, touch: { label: "Listagem de serviços", href: "/prototipo/servicos?categoria=revisao" } },
    { title: "Abre o detalhe", thinks: "Sei o que está incluso e quanto tempo leva.", feels: "Informada", emotion: 0.68, touch: { label: "Detalhe do serviço", href: "/prototipo/servicos/revisao-preventiva" } },
    { title: "Vê onde fica", thinks: "Aberto agora e perto de casa.", feels: "Tranquila", emotion: 0.78, touch: { label: "Mapa e horário", href: "/prototipo/servicos/revisao-preventiva" } },
    { title: "Pede o orçamento", thinks: "Nome e WhatsApp, e eu autorizei o contato.", feels: "Segura", emotion: 0.85, touch: { label: "Pedido de orçamento", href: "/prototipo/servicos/revisao-preventiva" } },
    { title: "Vai no dia marcado", thinks: "Sem fila, preço combinado.", feels: "Satisfeita", emotion: 0.95, touch: { label: "No parceiro" } },
  ],
};

/* -------------------------------------------------------------------------
   Bloco a bloco
   ---------------------------------------------------------------------- */

export interface Block {
  code: string;
  title: string;
  what: string;
  why: string;
  events: string[];
  phase: "Fase 1" | "Fase 2" | "Fase 1 + 2";
  status: "Em validação" | "Proposta";
  /** Prioridade dada no pacote (só os pacotes 02 e 03 têm). */
  prio?: "Alta" | "Média";
  /** Tela no protótipo. Sem href, o item ainda não tem tela. */
  href?: string;
  /** Observação curta, por exemplo quando o protótipo só simula o item. */
  note?: string;
}

export const blocks: Block[] = [
  { code: "FE-01", title: "Carrossel institucional", what: "As quatro frentes no topo, com vídeo e troca automática.", why: "A home só falava de comprar.", events: ["topo_frente_clicada", "lista_espera_lojista"], phase: "Fase 1 + 2", status: "Em validação", href: "/prototipo" },
  { code: "FE-02", title: "Busca em linguagem natural", what: "Campo livre que entende frases e mostra o que entendeu em chips editáveis.", why: "A busca pedia vários filtros no meio da página.", events: ["busca_natural_usada", "busca_sem_resultado", "busca_para_catalogo"], phase: "Fase 1", status: "Em validação", href: "/prototipo" },
  { code: "FE-03", title: "Faixa de serviços", what: "Cada categoria abre a listagem já filtrada.", why: "Os ícones não clicavam.", events: ["servico_categoria_clicada"], phase: "Fase 2", status: "Em validação", href: "/prototipo" },
  { code: "FE-04", title: "Destaques compactos", what: "Cards compactos, selos e personalização por histórico.", why: "O card grande ocupava espaço e não ajudava a comparar.", events: ["card_veiculo_clicado", "favorito_adicionado", "personalizacao_exibida"], phase: "Fase 1", status: "Em validação", href: "/prototipo#destaques" },
  { code: "FE-05", title: "Perfil e atalhos", what: "Tipos de carro e “Mais buscados” com contagem real.", why: "Os atalhos de busca eram poucos.", events: ["atalho_clicado"], phase: "Fase 1", status: "Em validação", href: "/prototipo#perfil" },
  { code: "FE-06", title: "Por que a AutosFlow", what: "Como funciona em três passos e números reais do estoque.", why: "O bloco existia, mas convertia pouco.", events: ["como_funciona_visto"], phase: "Fase 1", status: "Proposta", href: "/prototipo" },
  { code: "FE-07", title: "Pré-avaliação", what: "Placa, km e WhatsApp, com uma faixa de valor na hora.", why: "Captar carro é o motor do negócio e só havia um botão.", events: ["pre_avaliacao_iniciada", "lead_venda_home", "whatsapp_click"], phase: "Fase 1", status: "Proposta", href: "/prototipo#vender" },
  { code: "FE-08", title: "Depoimentos", what: "Clientes reais, um por vez e passando sem parar.", why: "Um cartão só não passava a sensação de muita gente.", events: ["depoimento_interacao"], phase: "Fase 1", status: "Em validação", href: "/prototipo#depoimentos" },
  { code: "FE-09", title: "Selo Verified", what: "Banner de largura total com o que é checado.", why: "O diferencial estava escondido.", events: ["verified_cta_clicado"], phase: "Fase 1", status: "Em validação", href: "/prototipo" },
  { code: "FE-10", title: "Visite a loja", what: "Agenda com dia e horário, mapa e “aberto agora”.", why: "Não havia como marcar a visita pelo site.", events: ["visita_agendada", "como_chegar_clicado"], phase: "Fase 1", status: "Proposta", href: "/prototipo#loja" },
  { code: "FE-11", title: "Continue sua busca", what: "Sanfona de categorias com links para o catálogo.", why: "Ajuda o Google a conhecer as páginas do catálogo.", events: ["tráfego orgânico por página (Search Console)"], phase: "Fase 1", status: "Em validação", href: "/prototipo#continue" },
  { code: "FE-12", title: "Serviços: listagem", what: "Vitrine de parceiros com filtros na URL.", why: "Serviços viram a quarta frente de receita.", events: ["servico_filtrado", "servico_card_clicado"], phase: "Fase 2", status: "Em validação", href: "/prototipo/servicos" },
  { code: "FE-13", title: "Serviços: detalhe", what: "Pedido de orçamento, contato, mapa e horário do parceiro.", why: "A pessoa quer saber o preço, como falar e onde ir.", events: ["orcamento_servico_enviado", "parceiro_whatsapp_click"], phase: "Fase 2", status: "Em validação", href: "/prototipo/servicos/lavagem-completa" },
];

export const catalogBlocks: Block[] = [
  { code: "CAT-01", title: "Marca, modelo e versão em cascata", what: "Três combos que se liberam em sequência, só com o que existe no estoque, e a frase livre volta com eles preenchidos.", why: "A lista de marcas mostrava várias com zero carros, e modelo e versão não conversavam com a marca.", events: ["catalogo_busca_texto", "catalogo_cascata_usada"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/catalogo" },
  { code: "CAT-02", title: "Ano, preço e km lado a lado", what: "Ano em dois seletores; preço e km em campos com máscara e exemplo, sem faixas prontas.", why: "Faixas prontas com zero carros e campos que repetiam a mesma função.", events: ["catalogo_faixa_aplicada"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/catalogo" },
  { code: "CAT-03", title: "Múltipla escolha, chips e URL", what: "Caixas de marcar com a contagem de cada opção, chips do que está ativo e tudo no endereço, para compartilhar.", why: "Cada critério aceitava uma opção só, e era difícil lembrar o que estava filtrado.", events: ["catalogo_filtro_aplicado", "catalogo_filtro_removido"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/catalogo" },
  { code: "CAT-04", title: "Talvez você se interesse", what: "Até quatro carros parecidos, separados dos resultados, cada um com o motivo.", why: "Com o estoque enxuto, dois ou três filtros terminavam em tela vazia.", events: ["relacionado_clicado"], phase: "Fase 1", status: "Em validação", prio: "Média", href: "/prototipo/catalogo" },
  { code: "CAT-05", title: "Card com selos e placa mascarada", what: "Laudo, placa mascarada e até dois selos sobre a foto; marca, modelo e versão separados; botão “Ver detalhes”.", why: "O nome vinha numa frase só e a placa aparecia inteira.", events: ["card_veiculo_clicado"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/catalogo" },
  { code: "CAT-06", title: "Estados, textos e navegação", what: "Contagem em linguagem comum, esqueleto ao carregar, vazio e erro com saída, ordenação e paginação na URL.", why: "Textos de sistema (“sincronizado do Backoffice”, “Preço: ate-30”) davam impressão de página em construção.", events: ["catalogo_sem_resultado", "catalogo_pagina"], phase: "Fase 1", status: "Proposta", prio: "Média", href: "/prototipo/catalogo" },
];

export const accountBlocks: Block[] = [
  { code: "ACE-01", title: "Cadastro que confere os dados", what: "CPF e CNPJ com dígito verificador, telefone com DDD e aviso quando o e-mail ou o documento já têm conta.", why: "Um CPF com dígito errado criava a conta.", events: ["cadastro_iniciado", "cadastro_erro_campo"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/cadastro" },
  { code: "ACE-02", title: "Código no e-mail", what: "Seis dígitos para confirmar o e-mail antes de liberar a conta, com reenvio e troca de e-mail.", why: "A conta nascia liberada, e o selo “Não verificado” não tinha como ser resolvido.", events: ["email_confirmado", "codigo_reenviado"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/confirmar" },
  { code: "ACE-03", title: "Termos e Privacidade", what: "Duas páginas próprias, aceite que começa desmarcado e registro da versão aceita.", why: "Os nomes não eram links, /termos e /privacidade davam 404 e o aceite já vinha marcado.", events: ["termos_aceitos"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/termos" },
  { code: "ACE-04", title: "Boas-vindas", what: "O que dá para fazer agora, em vez de um resumo técnico com o CPF inteiro.", why: "A tela falava em “Backoffice” e “Autenticado com Senha”.", events: ["boas_vindas_caminho"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/boas-vindas" },
  { code: "ACE-05", title: "Entrar e voltar ao ponto de origem", what: "Depois de entrar, a pessoa volta para onde estava; a senha se recupera por e-mail.", why: "O login sempre levava a /vender, e “Esqueci a senha” mandava falar com o suporte.", events: ["login", "senha_recuperada"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/entrar" },
  { code: "ACE-06", title: "Sair com segurança", what: "Sair limpa a tela na hora, em todas as abas abertas.", why: "Nome, telefone e e-mail ficavam na tela até recarregar.", events: ["logout"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/meus-carros" },
  { code: "ACE-07", title: "Comprador sem cadastro", what: "Navegação livre; nome e um código por WhatsApp ou e-mail só na hora de reservar ou agendar.", why: "Todo cadastro virava conta de vendedor.", events: ["identificacao_leve"], phase: "Fase 2", status: "Em validação", prio: "Média", note: "Fase 2: ainda sem tela no protótipo." },
  { code: "VEI-01", title: "Consulta pela placa", what: "A placa preenche marca, modelo, versão e ano para a pessoa só conferir.", why: "Nada acontecia depois de digitar a placa.", events: ["placa_consultada"], phase: "Fase 2", status: "Em validação", prio: "Média", href: "/prototipo/vender", note: "No protótipo, a placa ABC1D23 simula a consulta." },
  { code: "VEI-02", title: "Marca, modelo, versão e ano com busca", what: "Listas que filtram enquanto se digita, em cascata, sem o código 32000 e sem anos futuros.", why: "Mais de cem marcas num seletor sem busca, e modelo e versão misturados numa frase da FIPE.", events: ["cadastro_carro_iniciado"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/vender" },
  { code: "VEI-03", title: "Avaliação clara", what: "Valores só depois de escolher o carro, cada ajuste explicado e uma faixa: o preço final sai na vistoria.", why: "O painel mostrava números de exemplo e termos internos (M1, M2).", events: ["avaliacao_exibida"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/vender" },
  { code: "VEI-04", title: "Colisão, leilão e histórico", what: "As perguntas que pesam no preço, com respostas neutras por padrão e cada ajuste à vista.", why: "Abrir o bloco já somava 2%, e colisão e leilão não eram perguntados.", events: ["refinamento_respondido"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/vender" },
  { code: "VEI-05", title: "CEP e ponto de vistoria", what: "O CEP preenche o endereço e sugere o ponto credenciado mais perto, como a Checkmat.", why: "A equipe precisava ligar para combinar tudo.", events: ["ponto_vistoria_escolhido"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/vender" },
  { code: "VEI-06", title: "Revisão antes de enviar", what: "Um resumo para conferir, com “Editar” em cada parte, e só então “Enviar”.", why: "O passo 3 prometido não existia: “Avançar” já enviava.", events: ["cadastro_carro_enviado"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/vender" },
  { code: "VEI-07", title: "Status real e agenda", what: "Tela de sucesso, Meus carros e a linha do tempo contam a mesma história, com um valor só.", why: "O mesmo carro aparecia com três valores e uma vistoria em data passada.", events: ["status_carro_visto"], phase: "Fase 1", status: "Em validação", prio: "Alta", href: "/prototipo/meus-carros" },
  { code: "VEI-08", title: "O carro no backoffice", what: "Fluxo da equipe para agendar, registrar o laudo, aprovar e publicar.", why: "Tudo dependia de contato manual.", events: ["vistoria_registrada", "carro_publicado"], phase: "Fase 1", status: "Em validação", prio: "Média", href: "/prototipo/meus-carros", note: "Fica no backoffice. No protótipo, um controle de demonstração em Meus carros faz esse papel." },
];

export const blocksByPack: Record<PackKey, Block[]> = { home: blocks, catalogo: catalogBlocks, conta: accountBlocks };

export const allBlocks: Block[] = [...blocks, ...catalogBlocks, ...accountBlocks];

/* -------------------------------------------------------------------------
   Princípios
   ---------------------------------------------------------------------- */

export const principles = [
  {
    title: "O fluxo",
    text: "O nome vira a experiência. Cada tela leva ao próximo passo e nenhuma termina num beco sem saída. O rastro de luz da Marginal no topo é a mesma linha que mostra o caminho ao rolar.",
  },
  {
    title: "Prova real",
    text: "Só estoque, fotos e depoimentos de verdade. Os destaques usam as fotos da unidade anunciada. O que ainda é exemplo vem escrito como exemplo.",
  },
  {
    title: "Uma ação por tela",
    text: "Cada tela tem um botão principal: buscar, avaliar, agendar ou pedir orçamento. O resto apoia a decisão, não compete com ela.",
  },
  {
    title: "Movimento com propósito",
    text: "A animação explica: o banner troca, a placa confirma, a estrada do “como funciona” mostra o caminho. Para quem pede menos movimento no sistema, tudo aparece parado.",
  },
  {
    title: "Feito para o polegar",
    text: "Pensado primeiro para o celular: alvos grandes, a ação principal ao alcance do dedo e nada que dependa de passar o mouse.",
  },
];

/* -------------------------------------------------------------------------
   Qualidade e acessibilidade
   ---------------------------------------------------------------------- */

export const qualityDone = [
  "Contraste AA nos textos principais",
  "Foco visível e navegação completa pelo teclado",
  "Rótulo em todo campo e em todo botão só de ícone",
  "Respeita “reduzir movimento” do sistema",
  "Protótipo fora do Google: noindex e fora do sitemap",
  "Placa mascarada no servidor (KMV***3) em todas as telas novas",
  "Catálogo renderizado no servidor: os carros já estão no HTML",
  "Consentimento LGPD no pedido de orçamento",
  "Aceite dos Termos começa desmarcado e guarda a versão aceita",
  "Sair limpa os dados da tela em todas as abas abertas",
  "Erro de formulário no próprio campo, lido pelo leitor de tela",
  "Links do “Continue sua busca” no HTML mesmo com a sanfona fechada",
  "Dados de exemplo rotulados como exemplo",
];

export const qualityPending = [
  "Teste com leitor de tela (VoiceOver e TalkBack)",
  "Texto de consentimento e prazo de guarda dos leads, com o jurídico",
  "Banner de cookies e preferências guardadas (FE-04)",
  "Core Web Vitals medidos com o vídeo no topo",
  "Autorização de imagem dos clientes para fotos nos depoimentos",
  "Integração com o backoffice: leads, agenda e lista de espera",
  "Provedor de e-mail para o código, a recuperação de senha e os avisos (ACE-02, ACE-05, VEI-07)",
  "Textos de Termos e Privacidade escritos pelo jurídico (ACE-03)",
  "Teste de usabilidade com cinco pessoas por persona",
];

/* -------------------------------------------------------------------------
   Funis
   ---------------------------------------------------------------------- */

export const funnels: { front: string; steps: { label: string; event: string }[] }[] = [
  {
    front: "Comprar",
    steps: [
      { label: "Visita na home", event: "page_view" },
      { label: "Busca ou atalho", event: "busca_natural_usada · atalho_clicado" },
      { label: "Filtra o catálogo", event: "catalogo_filtro_aplicado" },
      { label: "Abre um carro", event: "card_veiculo_clicado" },
      { label: "Chama no WhatsApp", event: "whatsapp (já medido)" },
      { label: "Visita agendada", event: "visita_agendada" },
    ],
  },
  {
    front: "Vender",
    steps: [
      { label: "Visita na home", event: "page_view" },
      { label: "Começa a pré-avaliação", event: "pre_avaliacao_iniciada" },
      { label: "Cria a conta e confirma o e-mail", event: "cadastro_iniciado · email_confirmado" },
      { label: "Envia o carro", event: "cadastro_carro_enviado" },
      { label: "Vistoria feita", event: "vistoria_registrada (backoffice)" },
      { label: "Carro anunciado", event: "carro_publicado (backoffice)" },
    ],
  },
  {
    front: "Lojista",
    steps: [
      { label: "Visita na home", event: "page_view" },
      { label: "Abre a frente lojista", event: "topo_frente_clicada" },
      { label: "Entra na lista de espera", event: "lista_espera_lojista" },
      { label: "Piloto (Fase 2)", event: "backoffice" },
    ],
  },
  {
    front: "Serviços",
    steps: [
      { label: "Visita na home", event: "page_view" },
      { label: "Escolhe a categoria", event: "servico_categoria_clicada" },
      { label: "Abre o serviço", event: "servico_card_clicado" },
      { label: "Pede orçamento", event: "orcamento_servico_enviado" },
    ],
  },
];

/* -------------------------------------------------------------------------
   Fases e decisões em aberto (material de apoio, p. 13)
   ---------------------------------------------------------------------- */

export const phase1 = allBlocks.filter((block) => block.phase !== "Fase 2");
export const phase2 = allBlocks.filter((block) => block.phase === "Fase 2");

/** Um item de decisão; `proto` diz o que o protótipo assumiu enquanto isso. */
export type DecisionItem = string | { text: string; proto: string };

export interface DecisionGroup {
  fe: string;
  title: string;
  items: DecisionItem[];
}

export const decisions: DecisionGroup[] = [
  {
    fe: "FE-01",
    title: "Carrossel institucional",
    items: [
      "Para onde levar Lojista e Serviços enquanto a Fase 2 não existe (sugestão: lista de espera com WhatsApp).",
      "Textos e imagens dos slides.",
    ],
  },
  {
    fe: "FE-02",
    title: "Busca em linguagem natural",
    items: [
      "Qual provedor de IA usar e o teto de custo por mês.",
      "Cidade como filtro: o veículo tem localização cadastrada?",
    ],
  },
  {
    fe: "FE-04",
    title: "Destaques",
    items: [
      "Regras dos selos: quantos % abaixo da FIPE e limite de km por ano.",
      "Texto do banner de cookies e que preferências guardar (LGPD).",
    ],
  },
  { fe: "FE-05", title: "Perfil e atalhos", items: ["Lista final de atalhos e a ordem."] },
  { fe: "FE-06", title: "Por que a AutosFlow", items: ["Se entram a faixa de números e a página “Como funciona”."] },
  {
    fe: "FE-07",
    title: "Pré-avaliação",
    items: [
      "Se entra na Fase 1 e o que mostrar como estimativa (faixa ou só confirmação).",
      "Texto de consentimento e prazo de guarda dos dados do lead.",
    ],
  },
  { fe: "FE-08", title: "Depoimentos", items: ["Autorização de nome e foto de cada cliente."] },
  { fe: "FE-09", title: "Selo Verified", items: ["Texto final das verificações, evitando “garantia” até o jurídico validar."] },
  { fe: "FE-10", title: "Visite a loja", items: ["Horário real e quantas visitas cabem por horário."] },
  { fe: "FE-11", title: "Continue sua busca", items: ["Estrutura dos endereços (ex.: /carros/[marca]/[modelo]) e lista de categorias."] },
  {
    fe: "FE-12",
    title: "Serviços: listagem",
    items: [
      "Modelo comercial: só pedido de orçamento ou pagamento na plataforma.",
      "Lista inicial de categorias e parceiros reais.",
    ],
  },
  {
    fe: "FE-13",
    title: "Serviços: detalhe",
    items: [
      "Se o pedido vai direto ao parceiro ou passa pela AutosFlow.",
      "Consentimento para repassar o contato ao parceiro (LGPD).",
      "Mapa: ilustrativo, imagem estática ou Google incorporado.",
      "Telefone direto ou só depois de “Ver telefone”.",
    ],
  },
];

export const catalogDecisions: DecisionGroup[] = [
  {
    fe: "CAT-01",
    title: "Marca, modelo e versão",
    items: [
      { text: "Permitir mais de uma marca ou modelo ao mesmo tempo, ou uma de cada vez no começo.", proto: "uma de cada vez." },
      "Provedor de IA, custo e limite de uso do interpretador (a mesma resposta do FE-02).",
    ],
  },
  {
    fe: "CAT-02",
    title: "Ano, preço e km",
    items: [
      { text: "Filtrar pelo ano de fabricação ou pelo ano-modelo (a sugestão é o ano-modelo).", proto: "ano-modelo." },
      { text: "Valor invertido: só avisar (sugestão) ou trocar os valores sozinho.", proto: "só avisa." },
    ],
  },
  {
    fe: "CAT-03",
    title: "Múltipla escolha",
    items: [
      { text: "Manter a contagem ao lado de cada opção ou tirar para ficar mais limpo.", proto: "com a contagem." },
      "Quais filtros seguem públicos: passageiros, tração e o status “Reservado”.",
      "Lista dos selos que viram filtro, alinhada às regras do FE-04.",
    ],
  },
  {
    fe: "CAT-04",
    title: "Talvez você se interesse",
    items: [
      { text: "Variação de preço aceita (sugestão: 25%) e se entram carros de outras cidades.", proto: "25%; todo o estoque está em São Paulo." },
      { text: "Quando o bloco aparece: sempre ou só com poucos resultados (sugestão: até 8).", proto: "até 8 resultados." },
    ],
  },
  {
    fe: "CAT-05",
    title: "Card da listagem",
    items: [
      "Placa inteira na página do carro: para todos, só para quem entrou ou nunca.",
      { text: "Se o card ganha parcela estimada ou o botão de favoritar.", proto: "sem parcela; favoritar só no card da home." },
    ],
  },
  {
    fe: "CAT-06",
    title: "Estados e navegação",
    items: [
      { text: "“Carregar mais” ou paginação numerada com endereço próprio (melhor para o Google).", proto: "“Carregar mais”, com a página na URL." },
      { text: "Se as buscas recentes continuam, já que podem pedir consentimento de cookies.", proto: "ficam só neste navegador, com “Limpar”." },
    ],
  },
];

export const accountDecisions: DecisionGroup[] = [
  {
    fe: "ACE-01",
    title: "Validar o cadastro",
    items: [
      { text: "Tamanho mínimo da senha (sugestão: 8 caracteres, com letras e números).", proto: "8 caracteres, com letras e números." },
      "Se a mesma pessoa pode ter conta PF e PJ com o mesmo e-mail.",
    ],
  },
  {
    fe: "ACE-02",
    title: "Código no e-mail",
    items: [
      "Provedor de e-mail transacional (Resend, SES, SendGrid ou outro) e o custo.",
      "Se aceitamos confirmação por WhatsApp na Fase 2.",
      { text: "Se o cadastro do carro espera a confirmação (sugestão: sim).", proto: "espera; sem confirmar, a pessoa volta para o código." },
    ],
  },
  {
    fe: "ACE-03",
    title: "Termos e Privacidade",
    items: [
      "Quem escreve os textos (jurídico) e o prazo, que trava o lançamento.",
      { text: "Aceites separados para Termos e Privacidade, e um opcional para marketing.", proto: "um aceite para os dois e um opcional de comunicações." },
      "Se o aceite vale também para a identificação leve do comprador (ACE-07).",
    ],
  },
  {
    fe: "ACE-04",
    title: "Boas-vindas",
    items: [{ text: "Ordem dos caminhos: o carro primeiro ou o catálogo primeiro.", proto: "o carro primeiro." }, "Se mandamos um e-mail de boas-vindas com o mesmo conteúdo."],
  },
  {
    fe: "ACE-05",
    title: "Entrar e recuperar a senha",
    items: [
      "Duração da sessão (sugestão: 30 dias com “manter conectado”, 12 horas sem).",
      "Se oferecemos entrada por link mágico, sem senha.",
    ],
  },
  { fe: "ACE-06", title: "Sair", items: [{ text: "Para onde levar depois de sair: home (sugestão) ou login.", proto: "home." }] },
  {
    fe: "ACE-07",
    title: "Comprador sem cadastro",
    items: [
      "Canal do código: WhatsApp, e-mail ou os dois, e o custo do WhatsApp.",
      "Se o escrow exige CPF e aceite formal (jurídico e contador).",
      "Por quanto tempo a identificação vale.",
      "Se o comprador vira conta quando volta a comprar.",
    ],
  },
  {
    fe: "VEI-01",
    title: "Consulta pela placa",
    items: [
      "Qual serviço de consulta: custo por placa, cobertura e contrato.",
      "LGPD: base legal e o que guardamos do resultado.",
      "Se a consulta é cobrada do vendedor ou fica por conta do projeto.",
    ],
  },
  {
    fe: "VEI-02",
    title: "Marca, modelo, versão e ano",
    items: [
      "Regra para separar modelo e versão das frases da FIPE (manual ou por IA).",
      { text: "Se as marcas mais comuns aparecem primeiro.", proto: "aparecem." },
      "O que fazer com carros que a FIPE não lista.",
    ],
  },
  {
    fe: "VEI-03",
    title: "Avaliação",
    items: [
      { text: "Referência de km por ano (sugestão: 10 a 15 mil) e o peso de cada faixa.", proto: "abaixo de 10 mil, +2,5%; acima de 15 mil, −3% (exemplo)." },
      "Se o vendedor pode sugerir um preço, e como isso entra na faixa.",
      "Como explicamos a margem da AutosFlow ao vendedor.",
    ],
  },
  {
    fe: "VEI-04",
    title: "Colisão, leilão e histórico",
    items: [
      { text: "Percentuais de colisão e leilão, e se leilão impede o anúncio.", proto: "colisão −3%, −8% ou −15%; leilão −10%, depois de confirmar (exemplo)." },
      "Como o vistoriador confirma o que o vendedor respondeu.",
      { text: "Perguntar o número de donos no lugar de “único dono”.", proto: "as duas perguntas, amarradas para não se contradizerem." },
    ],
  },
  {
    fe: "VEI-05",
    title: "CEP e vistoria",
    items: [
      "Contrato e integração com a Checkmat, e se há mais de um ponto.",
      { text: "Se há vistoria móvel, e em quais regiões.", proto: "vistoria móvel onde não há ponto perto." },
      "Se o ponto escolhido já agenda direto ou se a equipe confirma.",
    ],
  },
  {
    fe: "VEI-06",
    title: "Revisão",
    items: [{ text: "Se pedimos um aceite “as informações estão corretas” antes de enviar.", proto: "pedimos." }, { text: "Se dá para salvar como rascunho e voltar depois.", proto: "rascunho salvo sozinho, neste navegador." }],
  },
  {
    fe: "VEI-07",
    title: "Depois do envio",
    items: [
      { text: "Quem agenda no começo: a equipe, à mão, ou o próprio vendedor.", proto: "a equipe; um controle de demonstração faz esse papel." },
      "Canais de aviso na primeira versão: e-mail, WhatsApp ou os dois.",
      { text: "Se o valor “Você recebe” aparece antes da vistoria.", proto: "aparece, como estimativa e com a explicação da margem." },
    ],
  },
  {
    fe: "VEI-08",
    title: "Backoffice",
    items: [
      "Quem da equipe opera, e com quais permissões.",
      "Se o laudo é registrado no backoffice ou pelo parceiro.",
      "Se publicar exige a aprovação de duas pessoas.",
    ],
  },
];

export const decisionsByPack: Record<PackKey, DecisionGroup[]> = {
  home: decisions,
  catalogo: catalogDecisions,
  conta: accountDecisions,
};

/* -------------------------------------------------------------------------
   Conexões entre os pacotes: lidos juntos, com o protótipo rodando.
   ---------------------------------------------------------------------- */

export interface Connection {
  title: string;
  codes: string[];
  /** O que acontece hoje, ou o que um pacote pede e o outro não prevê. */
  tension: string;
  /** O que sugerimos. */
  proposal: string;
  /** O que o protótipo já faz nesse ponto, quando faz. */
  proto?: string;
}

export const connections: { tier: string; lead: string; items: Connection[] }[] = [
  {
    tier: "Decidir antes de codar",
    lead: "Três respostas que evitam retrabalho entre o front e o back.",
    items: [
      {
        title: "Onde o catálogo vai morar",
        codes: ["CAT", "ACE", "VEI", "FE-11"],
        tension:
          "Os prompts dos pacotes 02 e 03 falam do sistema (Next.js 14, /catalog e /catalog/[id]). O site no ar é outro app, em Next.js 16, e cada carro já está no Google como /veiculos/[slug].",
        proposal:
          "Escolher qual app atende o público. Se for o /catalog, cada /veiculos/[slug] redireciona (301) para o endereço novo, para não perdermos o Google. Se for o site atual, ajustar os prompts para o Next.js 16.",
      },
      {
        title: "Um vocabulário só para a URL",
        codes: ["CAT-03", "FE-05", "FE-11", "FE-12"],
        tension:
          "O catálogo novo usa marca, modelo e precoMax. O site no ar usa make e price=ate-50. Os serviços usam categoria. São três jeitos de dizer a mesma coisa.",
        proposal: "Adotar o vocabulário do CAT em todo o site, inclusive nos atalhos da home, e redirecionar os endereços antigos.",
        proto: "Home, “Continue sua busca” e catálogo já usam o mesmo vocabulário.",
      },
      {
        title: "Um provedor de e-mail destrava três itens",
        codes: ["ACE-02", "ACE-05", "VEI-07"],
        tension: "O código de confirmação, a recuperação de senha e os avisos de status dependem do mesmo serviço de e-mail, que ainda não foi escolhido.",
        proposal: "Decidir o provedor primeiro. Uma decisão libera os três itens.",
        proto: "O código 123456 faz o papel do e-mail.",
      },
    ],
  },
  {
    tier: "Ligar as pontas",
    lead: "Pontos em que um pacote continua o outro.",
    items: [
      {
        title: "A placa da home precisa da consulta de placa",
        codes: ["FE-07", "VEI-01"],
        tension:
          "A pré-avaliação da home (Fase 1) pede a placa, mas a consulta pela placa ficou para a Fase 2. Sem ela, a placa não diz qual é o carro, e não há como mostrar uma faixa de valor.",
        proposal:
          "Na Fase 1, a home pede marca, modelo e ano com os mesmos combos do VEI-02, ou só confirma o recebimento. A placa fica como identificação.",
        proto: "A placa de demonstração ABC1D23 simula a consulta; qualquer outra cai nos combos.",
      },
      {
        title: "Um motor de avaliação só",
        codes: ["FE-07", "VEI-03", "VEI-07"],
        tension:
          "Home e cadastro calculam valor. Com dois cálculos, a pessoa vê dois números para o mesmo carro, que é o problema que o VEI-07 descreve (R$ 81.067, R$ 76.067 e R$ 77.207 em três telas).",
        proposal: "Uma função no backend, usada pela home, pelo cadastro e pelo Meus carros.",
        proto: "Com a placa de demonstração, home e cadastro mostram a mesma faixa (R$ 77.550 a R$ 80.720), do mesmo arquivo de regras.",
      },
      {
        title: "O lead da home continua no cadastro",
        codes: ["FE-07", "VEI-02"],
        tension: "Quem digitou placa e km na home teria de digitar tudo de novo para cadastrar o carro.",
        proposal: "O botão que leva ao cadastro carrega a placa e a km.",
        proto: "Da home, o cadastro já abre com placa e km preenchidos.",
      },
      {
        title: "Dois selos de confiança",
        codes: ["FE-09", "FE-04", "CAT-05"],
        tension: "A home fala em Verified; o catálogo, em “Laudo 98/100”. Ainda não está escrito como um se liga ao outro.",
        proposal:
          "Definir se Verified é laudo aprovado mais as checagens, e abaixo de que nota o carro perde o selo. O texto passa pelo jurídico, como já previsto no FE-09.",
      },
      {
        title: "Uma regra de placa em todo o site",
        codes: ["CAT-05", "FE-04"],
        tension: "O CAT-05 decide KMV***3. O site no ar usa outro padrão (PZI-1G••).",
        proposal: "Aplicar a máscara do CAT-05 no servidor, em todas as páginas, inclusive no site atual, antes mesmo do card novo.",
        proto: "As telas novas só recebem a placa já mascarada.",
      },
      {
        title: "O status real depende do backoffice",
        codes: ["VEI-07", "VEI-08"],
        tension:
          "O VEI-07, de prioridade alta, mostra status e agenda reais, que só existem quando o VEI-08, de prioridade média, der à equipe onde registrar isso.",
        proposal: "Subir o VEI-08 para alta, ou lançar o VEI-07 com os status mudados à mão pela equipe.",
        proto: "Um controle de demonstração em Meus carros faz o papel do backoffice.",
      },
      {
        title: "Eventos para medir o catálogo e o cadastro",
        codes: ["CAT", "ACE", "VEI"],
        tension: "O pacote 01 nomeia um evento por bloco. Os pacotes 02 e 03 ainda não, e o funil de venda fica sem o meio.",
        proposal: "Usar os nomes sugeridos no Bloco a bloco, no mesmo padrão do pacote 01.",
      },
    ],
  },
  {
    tier: "Ajustes de texto e detalhe",
    lead: "Coisas pequenas que mudam o que a pessoa entende da tela.",
    items: [
      {
        title: "“Você recebe” parece oferta de compra",
        codes: ["VEI-03", "VEI-07"],
        tension: "A AutosFlow não compra o carro, mas “Você recebe R$ X” soa como proposta. Com a FIPE ao lado, também deixa a margem à mostra.",
        proposal: "Falar em estimativa de venda antes da vistoria, e mostrar o valor líquido depois, com a comissão explicada (já em aberto no VEI-07).",
        proto: "O painel fala em faixa estimada de venda e explica, ao lado do líquido, que a AutosFlow não compra o carro.",
      },
      {
        title: "“Único dono” e “Donos” perguntam a mesma coisa",
        codes: ["VEI-04"],
        tension: "Duas perguntas sobre o mesmo dado, que podem se contradizer.",
        proposal: "Só “Quantos donos o carro já teve?”, como o próprio VEI-04 sugere.",
        proto: "As duas perguntas ficam amarradas: marcar “único dono” põe 1 em donos, e vice-versa.",
      },
      {
        title: "CPF logo no cadastro",
        codes: ["ACE-01"],
        tension: "A LGPD pede o mínimo de dados em cada etapa. O CPF serve ao contrato de venda, não ao login.",
        proposal: "Avaliar com o jurídico pedir o CPF só no envio do carro.",
      },
      {
        title: "Por que filtrar pelo final da placa",
        codes: ["CAT-03"],
        tension: "Em São Paulo, o final da placa define o rodízio e o mês do licenciamento, mas quem não sabe disso não entende o filtro.",
        proposal: "Uma linha de ajuda no próprio filtro.",
        proto: "O filtro explica o rodízio de São Paulo.",
      },
      {
        title: "Filtros com uma opção só",
        codes: ["CAT-03"],
        tension: "Hoje todo o estoque está em São Paulo. Um filtro de localização com uma opção não ajuda a escolher.",
        proposal: "Esconder o grupo enquanto ele tiver menos de duas opções.",
        proto: "Grupos com uma opção somem, com uma linha explicando por quê.",
      },
      {
        title: "Buscas recentes sem cookie",
        codes: ["CAT-06"],
        tension: "O CAT-06 pergunta se o histórico de buscas pede consentimento.",
        proposal: "Guardar só no aparelho, com um botão “Limpar”, e confirmar com o jurídico se isso dispensa o banner.",
        proto: "Ficam só neste navegador, em texto legível e com “Limpar”.",
      },
      {
        title: "Senha",
        codes: ["ACE-01"],
        tension: "Oito caracteres com letras e números atende ao começo.",
        proposal: "Aceitar frases longas e, mais adiante, recusar senhas que já vazaram em outros sites.",
      },
      {
        title: "Vistoria sem esperar a integração",
        codes: ["VEI-05"],
        tension: "A integração com a Checkmat depende de contrato.",
        proposal: "Lançar com a lista fixa dos pontos e a vistoria móvel. A integração entra depois, sem mudar a tela.",
        proto: "Três CEPs de teste sugerem o ponto; fora deles, vistoria móvel e WhatsApp da equipe.",
      },
    ],
  },
];

export const suggestedOrder = [
  { step: "Decidir", text: "Onde o catálogo mora, o vocabulário da URL e o provedor de e-mail." },
  { step: "Corrigir", text: "Sair (ACE-06), revisão (VEI-06), validação do cadastro (ACE-01) e a regra da placa: pequenos e sem dependências." },
  { step: "Construir", text: "O card do CAT-05, que serve à home e ao catálogo. O resto do catálogo se apoia nele." },
];

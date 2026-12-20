import type { Vehicle } from "@/types/vehicle";

/**
 * Single source of truth for the published stock.
 *
 * Desde 10/11/2026 a fonte é a planilha "AutosFlow | Central de Estoque e
 * Anúncios" (aba ESTOQUE), mantida pela equipe. O site publica exatamente os
 * veículos com status "Disponível" ali, com o código AF-### da planilha como
 * referência pública. Os carros de venda assistida (de terceiros, que ficam
 * com o proprietário) vêm da planilha "02 — Central de Estoque Online | Venda
 * Assistida", com código AO-### e `origin: "assistida"`. Preço e quilometragem são os da planilha; placa e
 * origem (loja/consignado), que a planilha não traz, vêm das tabelas de preços
 * anteriores (26/08 a 13/10/2026), cujo PDF não é publicado por trazer placas
 * completas.
 *
 * `sourceName` guarda a descrição como veio da fonte; `make`, `model` e
 * `version` são a mesma descrição normalizada para exibição. Nenhuma
 * especificação, opcional ou garantia é acrescentada sem estar na fonte.
 *
 * Só entra no site carro com fotos da própria unidade: nada de imagem
 * ilustrativa de modelo.
 *
 * A ORDEM desta lista é a vitrine: é a ordem padrão do estoque ("Destaques")
 * e a dos carros da home. Abre com os mais desejados e recentes, alterna
 * tipo de carro e faixa de preço nas primeiras posições e fecha com os de
 * entrada. Para atualizar, veja README.md.
 */
export const STOCK_ISSUED_AT = "12/12/2026";

/**
 * Revisões:
 * - 12/12: Central de Estoque Físico de 11/12. Entra o BMW X1 sDrive20i
 *   ActiveFlex 2021 preto (AF-031), 84.550 km, R$ 129.990, com as fotos
 *   profissionais da unidade tratadas pelo Tico. Foram feitas em outro
 *   showroom, por isso o carro fica fora de `professionalPhotos` e não abre a
 *   home. O C3 vermelho (AF-023) troca as fotos de celular pelas
 *   profissionais, feitas na loja; preço e km seguem os da planilha. Eclipse
 *   Cross (vendido) e Sonic (não será anunciado) ficam fora.
 * - 09/12: o Nivus Highline preto (AF-017) troca as fotos de celular pelas
 *   fotos profissionais da unidade na loja, enviadas pelo Tico no grupo da
 *   equipe em 08/12. Preço (99.990) e km seguem os da tabela.
 * - 08/12: Central de Estoque Físico de 08/12. Tracker volta a R$ 102.990,
 *   valor confirmado pelo Fábio e pelo Rodrigo (o 99.990 da tabela de 07/12
 *   era engano). Entra o Creta Platinum 1.0 Turbo AT 2022 prata (AF-030),
 *   44.535 km, R$ 114.990, com as fotos profissionais da unidade na loja.
 * - 07/12: tabela de preços da loja de 07/12 (PDF do sistema, enviado pelo
 *   Rodrigo no grupo da equipe), com a correção dele para o Corolla Cross
 *   XRE (139.990). Baixam Q3 (87.990), X1 (99.990), Onix (72.990), Tracker
 *   (99.990), C3 Picasso (39.990), Argo (58.990), Fit (65.990), Corolla
 *   Cross XRE (139.990) e Nivus (99.990). Saem Etios (AF-018) e Picanto
 *   (AF-021), a pedido da equipe. Creta Action passa a 2021/2022, como na
 *   tabela. Creta Platinum 2022 e Eclipse Cross entram quando chegarem as
 *   fotos da unidade.
 * - 05/12: Central de Estoque Físico de 04/12 e grupo da equipe. Entra o
 *   Creta Action 1.6 16V AT 2022 branco (AF-028), 39.140 km, R$ 89.990,
 *   liberado pela equipe, com fotos da unidade na loja. A Ranger passa a
 *   Storm 4x4 (antes Storm XLS), como a equipe pediu; a URL não muda.
 *   Eclipse Cross (AF-027) e Aircross seguem fora até a equipe liberar.
 * - 02/12: nova tabela comercial da equipe (grupo e Central de Estoque
 *   Físico de 02/12). Baixam Corolla Cross XRE (141.990), Argo (59.990), Q3
 *   (89.990), X1 (102.990), Creta Attitude (82.990), Etios (63.990), Ranger
 *   (152.990), Tracker (102.990) e Trailblazer (139.990). Saem EcoSport prata
 *   (AF-010) e Compass (AF-015), retirados pelos proprietários. O Eclipse
 *   Cross (AF-027) fica de fora até chegarem fotos e ficha.
 * - 01/12: sai o EcoSport SE 1.5 AT 2020/21 cinza (AF-026), vendido,
 *   conforme a equipe. O EcoSport prata (AF-010) segue à venda.
 * - 27/11: planilhas da Central de Operações de 26/11, veículos com "Site:
 *   status" Pendente. Entram Tracker LT 1.0 Turbo 2024 (AF-022), C3 GLX 1.4
 *   2012 (AF-023), C3 Picasso Exclusive 1.6 AT 2013/14 (AF-024), Trailblazer
 *   LTZ 2.8 Diesel 2017/18 (AF-025) e EcoSport SE 1.5 AT 2020/21 (AF-026),
 *   todos com fotos da unidade na loja. O Nivus azul (AF-011), também
 *   Pendente na planilha, segue fora: não está à venda, conforme a equipe.
 * - 23/11: sai o Nivus Highline 2024/25 azul (AF-011), que não está mais à
 *   venda, conforme a equipe.
 * - 17/11: planilhas da Central de Operações (estoque físico e venda
 *   assistida). Entram Ranger Storm XLS 3.2 Diesel 2021/22 (AF-020), Onix LT
 *   1.0 Turbo 2024 (AF-019) e Picanto EX 2015 (AF-021). Nivus 2025 baixa para
 *   R$ 129.990. Corolla Cross Hybrid com 38.243 km, confirmados pelo
 *   proprietário.
 * - 13/11: entra o primeiro carro de venda assistida, Corolla Cross XRX
 *   Hybrid 2024 (AO-001), no topo da vitrine. Quilometragem sob consulta
 *   até o proprietário confirmar; placa coberta nas fotos.
 * - 12/11: sai o Fiesta (vendido); entram Fit LX 2016 (AF-016), Nivus preto
 *   2022 (AF-017) e Etios Sedan Platinum 2018 (AF-018). Q3, X1, Creta
 *   Attitude e HB20 com fotos novas, feitas na AutosFlow. Lista em ordem de
 *   vitrine.
 * - 10/11: site alinhado à Central de Estoque. Saem os vendidos (Cerato e
 *   Creta Limited) e os que não constam na planilha (Eclipse Cross, Tracker,
 *   Onix LT Turbo 2024, Onix LT2, Onix LS, Sonic e Picanto). Entra o Compass
 *   Limited T270 (AF-015). Fiesta e Creta Attitude com valores novos; Fiesta,
 *   Nivus e EcoSport com a quilometragem da planilha.
 * - 26/10: saem Kicks e HR-V, que não estavam na loja.
 * - 21/10: saem 8 veículos fora da tabela; fotos profissionais.
 * - 13/10, 06/10, 30/09: tabelas de preços e pastas de fotos da equipe.
 */
export const STOCK_UPDATED_AT = "12/12/2026";

export const vehicles: Vehicle[] = [
  {
    ref: "AO-001",
    slug: "toyota-corolla-cross-xrx-hybrid",
    make: "Toyota",
    model: "Corolla Cross",
    version: "XRX Hybrid 1.8",
    sourceName: "TOYOTA COROLLA CROSS XRX HYBRID 1.8",
    yearShort: "24",
    year: "2024",
    yearSort: 2024,
    fuel: "Híbrido",
    color: "Branco",
    km: 38243,
    price: 155990,
    origin: "assistida",
    featured: false,
  },
  {
    ref: "AF-030",
    slug: "hyundai-creta-platinum-1-0-turbo-2022",
    make: "Hyundai",
    model: "Creta",
    version: "Platinum 1.0 Turbo AT",
    sourceName: "HYUNDAI CRETA PLATINUM 1.0 TB 12V FLEX AUT.",
    yearShort: "22/22",
    year: "2022/2022",
    yearSort: 2022,
    fuel: "Flex",
    color: "Prata",
    km: 44535,
    price: 114990,
    featured: true,
  },
  {
    ref: "AF-031",
    slug: "bmw-x1-sdrive20i-activeflex-2021",
    make: "BMW",
    model: "X1",
    version: "sDrive20i ActiveFlex",
    sourceName: "BMW X1 SDRIVE20I ACTIVEFLEX",
    yearShort: "21/21",
    year: "2021/2021",
    yearSort: 2021,
    fuel: "Flex",
    color: "Preta",
    km: 84550,
    price: 129990,
    featured: true,
  },
  {
    ref: "AF-020",
    slug: "ford-ranger-storm-xls-3-2-diesel",
    make: "Ford",
    model: "Ranger",
    version: "Storm 4x4 3.2 Diesel AT",
    sourceName: "FORD RANGER STORM 4X4 3.2 DIESEL",
    yearShort: "21/22",
    year: "2021/2022",
    yearSort: 2021,
    fuel: "Diesel",
    color: "Branca",
    km: 90000,
    price: 152990,
    featured: false,
  },
  {
    ref: "AF-028",
    slug: "hyundai-creta-action-1-6-at-2022",
    make: "Hyundai",
    model: "Creta",
    version: "Action 1.6 16V AT",
    sourceName: "HYUNDAI CRETA ACTION 1.6 16V AT",
    yearShort: "21/22",
    year: "2021/2022",
    yearSort: 2021,
    fuel: "Flex",
    color: "Branca",
    km: 39140,
    price: 89990,
    featured: true,
  },
  {
    ref: "AF-022",
    slug: "chevrolet-tracker-lt-1-0-turbo-2024",
    make: "Chevrolet",
    model: "Tracker",
    version: "LT 1.0 Turbo AT",
    sourceName: "CHEVROLET TRACKER LT 1.0 TURBO FLEX",
    yearShort: "24/24",
    year: "2024/2024",
    yearSort: 2024,
    fuel: "Flex",
    color: "Preta",
    km: 37836,
    price: 102990,
    featured: true,
  },
  {
    ref: "AF-025",
    slug: "chevrolet-trailblazer-ltz-2-8-diesel",
    make: "Chevrolet",
    model: "Trailblazer",
    version: "LTZ 2.8 Diesel AT",
    sourceName: "CHEVROLET TRAILBLAZER LTZ 2.8 DIESEL AT",
    yearShort: "17/18",
    year: "2017/2018",
    yearSort: 2017,
    fuel: "Diesel",
    color: "Preta",
    km: 167000,
    price: 139990,
    featured: true,
  },
  {
    ref: "AF-001",
    slug: "toyota-corolla-cross-xre-2-0",
    make: "Toyota",
    model: "Corolla Cross",
    version: "XRE 2.0",
    sourceName: "TOYOTA / CCROSS XRE 20",
    yearShort: "23/24",
    year: "2023/2024",
    yearSort: 2023,
    fuel: "Flex",
    color: "Cinza",
    km: 58000,
    plate: "EXR-5H55",
    price: 139990,
    origin: "consignado",
    featured: true,
  },
  {
    ref: "AF-006",
    slug: "hyundai-creta-16a-attitude",
    make: "Hyundai",
    model: "Creta",
    version: "16A Attitude",
    sourceName: "HYUNDAI / CRETA 16A ATTITUDE",
    yearShort: "20/21",
    year: "2020/2021",
    yearSort: 2020,
    fuel: "Flex",
    color: "Preta",
    km: 85137,
    plate: "ERZ-4H31",
    price: 82990,
    origin: "consignado",
    featured: false,
  },
  {
    ref: "AF-004",
    slug: "bmw-x1-s20i-active-flex",
    make: "BMW",
    model: "X1",
    version: "S20i Active Flex",
    sourceName: "BMW/X1 S20I ACTIVE FLEX",
    yearShort: "17/17",
    year: "2017/2017",
    yearSort: 2017,
    fuel: "Flex",
    color: "Prata",
    km: 97198,
    plate: "GEF-8H55",
    price: 99990,
    origin: "loja",
    featured: true,
  },
  {
    ref: "AF-003",
    slug: "audi-q3-1-4-tfsi",
    make: "Audi",
    model: "Q3",
    version: "1.4 TFSI",
    sourceName: "AUDI/Q3 1.4TFSI",
    yearShort: "17/17",
    year: "2017/2017",
    yearSort: 2017,
    fuel: "Flex",
    color: "Azul",
    km: 92261,
    plate: "PZI-1G13",
    price: 87990,
    origin: "loja",
    featured: true,
  },
  {
    ref: "AF-017",
    slug: "volkswagen-nivus-highline-tsi-2022",
    make: "Volkswagen",
    model: "Nivus",
    version: "Highline 1.0 TSI",
    sourceName: "VW NIVUS HIGHLINE TSI",
    yearShort: "22",
    year: "2022",
    yearSort: 2022,
    fuel: "Flex",
    color: "Preta",
    km: 53671,
    price: 99990,
    featured: false,
  },
  {
    ref: "AF-019",
    slug: "chevrolet-onix-lt-1-0-turbo-mt",
    make: "Chevrolet",
    model: "Onix",
    version: "LT 1.0 Turbo MT",
    sourceName: "CHEVROLET ONIX LT 1.0 TURBO MANUAL",
    yearShort: "24",
    year: "2024",
    yearSort: 2024,
    fuel: "Flex",
    color: "Cinza",
    km: 45000,
    price: 72990,
    featured: false,
  },
  {
    ref: "AF-016",
    slug: "honda-fit-lx-cvt",
    make: "Honda",
    model: "Fit",
    version: "LX 1.5 CVT",
    sourceName: "HONDA FIT LX FLEX CVT",
    yearShort: "16",
    year: "2016",
    yearSort: 2016,
    fuel: "Flex",
    color: "Prata",
    km: 100069,
    price: 65990,
    featured: false,
  },
  {
    ref: "AF-002",
    slug: "fiat-argo-1-0-mt",
    make: "Fiat",
    model: "Argo",
    version: "1.0 MT",
    sourceName: "FIAT/ARGO 1.0",
    yearShort: "22/22",
    year: "2022/2022",
    yearSort: 2022,
    fuel: "Flex",
    color: "Branca",
    km: 65298,
    plate: "RUH-4F38",
    price: 58990,
    origin: "consignado",
    featured: false,
  },
  {
    ref: "AF-008",
    slug: "hyundai-hb20-1-0-mt",
    make: "Hyundai",
    model: "HB20",
    version: "1.0 MT Comfort",
    sourceName: "HYUNDAI / HB20 10M COMFORT",
    yearShort: "17/17",
    year: "2017/2017",
    yearSort: 2017,
    fuel: "Flex",
    color: "Cinza",
    km: 133841,
    plate: "PZS-0C98",
    price: 49990,
    origin: "loja",
    featured: false,
  },
  {
    ref: "AF-024",
    slug: "citroen-c3-picasso-exclusive-1-6-at",
    make: "Citroën",
    model: "C3 Picasso",
    version: "Exclusive 1.6 AT",
    sourceName: "CITROEN C3 PICASSO EXCLUSIVE FLEX AUTOMATICO",
    yearShort: "13/14",
    year: "2013/2014",
    yearSort: 2013,
    fuel: "Flex",
    color: "Prata",
    km: 115000,
    price: 39990,
    featured: false,
  },
  {
    ref: "AF-023",
    slug: "citroen-c3-glx-1-4-2012",
    make: "Citroën",
    model: "C3",
    version: "GLX 1.4 MT",
    sourceName: "CITROEN C3 GLX 1.4 FLEX MANUAL",
    yearShort: "12/12",
    year: "2012/2012",
    yearSort: 2012,
    fuel: "Flex",
    color: "Vermelha",
    km: 156890,
    price: 27990,
    featured: false,
  },
];

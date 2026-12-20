# AutosFlow — direção de arte do protótipo (v3 · "Precisão")

## A ideia

**O logo da AutosFlow já é o sistema: "Autos" pesado, "Flow" leve.** O site
inteiro repete esse par: título em Archivo 700, texto em Archivo 300. Em volta
dele, a gramática de um site automotivo corporativo: tela branca, uma faixa
escura por destaque, um azul só para ação, cantos retos, linhas finas só onde
há formulário ou lista, nenhuma sombra em coisa parada.

A referência é a análise do sistema de design do site corporativo da BMW,
trazida pelo João em 20/12/2026. Usamos a **gramática**, não a marca: nada de
logo, nome, fonte, azul ou faixa tricolor da BMW. A identidade continua da
AutosFlow: o azul da marca (#1460f2, o mesmo do site), a Archivo, o logo, as
fotos reais do estoque, o vídeo de São Paulo à noite e a placa Mercosul.

A v2 ("Fluxo": fundo cinza-papel, pílulas, Archivo larga em caixa alta,
amarelo de sinalização, cursor próprio) saiu inteira. O que ficou dela: o
vídeo da Marginal no carrossel, a placa viva em "Vender", o odômetro e as
entradas por rolagem.

## Regra número um: o esquema do time manda

A estrutura vem do material de apoio de 23/11/2026 e do wireframe navegável
(FE-01 a FE-13). Esta direção de arte decide **como** cada bloco aparece, nunca
**quais** blocos existem, em que ordem, nem o fluxo de cada um.

- Ordem da home: 1 Carrossel institucional (3 banners: vender, lojista,
  serviços) · 2 Busca rápida (cartão logo abaixo do carrossel) · 3 Faixa de
  serviços (ícones) · 4 Destaques (5 por linha) · 5 Perfil e atalhos ·
  6 Por que a AutosFlow (4 cartões + como funciona + números) · 7 Venda seu
  carro · 8 Depoimentos (carrossel contínuo) · 9 Banner Selo Verified ·
  10 Visite a loja · 11 Continue sua busca · 12 Rodapé (o do site, sem mudanças).
- Blocos escuros: só o carrossel, a venda (7) e o banner Verified (9). O resto
  é claro.
- Navegação: Comprar · Vender · Serviços · Sou lojista · Entrar · Criar conta.
- Textos dos banners, títulos e atalhos seguem o wireframe; ajuste de texto
  segue por outro caminho (como diz o material).
- Ideia nova fora do esquema vira **proposta extra**, em página separada
  (ex.: `/prototipo/vitrine`), nunca dentro da home.

## Pacotes 02 e 03 (Lee, 14 e 16/12/2026)

Mesma regra número um: a estrutura, os blocos e os fluxos são os do material
do time (CAT-01 a CAT-06; ACE-01 a ACE-07; VEI-01 a VEI-08). O visual é o da
v3 ("Precisão"). Cada bloco tem `FeTag` com o código, status e fase do material.

### Rotas do protótipo

| Rota | Itens |
| --- | --- |
| `/prototipo/catalogo` | CAT-01 a CAT-06 (estoque real, 18 carros) |
| `/prototipo/cadastro` | ACE-01, ACE-03 |
| `/prototipo/confirmar` | ACE-02 (código de teste 123456) |
| `/prototipo/boas-vindas` | ACE-04 |
| `/prototipo/entrar` · `/prototipo/recuperar` | ACE-05 |
| `/prototipo/termos` · `/prototipo/privacidade` | ACE-03 (texto provisório) |
| `/prototipo/vender` · `/prototipo/vender/enviado` | VEI-01 a VEI-07 |
| `/prototipo/meus-carros` | VEI-07 (Meus carros e Vistorias contam a mesma história) |

Sair (ACE-06) fica no menu da conta, na navegação. ACE-07 (comprador sem
cadastro) e VEI-08 (backoffice) dependem de decisões e não viram tela; em Meus
carros há um controle "simular a equipe" que avança o status, para mostrar
o VEI-07 funcionando.

### Vocabulário da URL do catálogo (um só para o site inteiro)

`/prototipo/catalogo?q=&marca=&modelo=&versao=&anoDe=&anoAte=&precoMin=&precoMax=&kmMin=&kmMax=&cambio=&combustivel=&carroceria=&cor=&finalPlaca=&selos=&ordem=&pagina=`

- `marca`, `modelo`, `versao`: o nome como aparece (Honda, Civic, EX).
- Os de múltipla escolha vão separados por vírgula, em slug sem acento:
  `cambio=automatico,manual`, `combustivel=flex,diesel`,
  `carroceria=suv,hatch,sedan,picape`, `cor=preta,prata`, `finalPlaca=1,3`,
  `selos=verified,baixa-km,abaixo-fipe,super-preco`.
- Números sem máscara: `precoMax=80000`, `kmMax=40000`.
- `ordem`: `relevancia` (padrão), `menor-preco`, `maior-preco`, `menor-km`, `mais-novo`.
- A home (FE-02, FE-04, FE-05, FE-11) aponta para o catálogo com estes nomes.

### Dados e privacidade

- A placa só sai do servidor mascarada (CAT-05): `maskPlate` em `_lib/cars.ts`,
  KMV2A33 vira KMV***3. Nenhum componente de cliente importa `_lib/cars.ts`,
  `@/lib/site`, `@/lib/stock` ou `@/data/vehicles` (os três últimos levam as
  placas inteiras para o JavaScript do navegador).
- Nota de laudo e selos são exemplos (não há laudo no cadastro de hoje).
- Conta, sessão, rascunho e carros enviados vivem só no navegador
  (`_lib/session.ts`). Nada é enviado. Regras de formulário em `_lib/forms.ts`,
  avaliação em `_lib/valuation.ts` (um motor só para a home e o cadastro).

## Superfícies e cor (tokens em `prototipo.css`)

Os nomes dos tokens vêm da v2 (`--night`, `--paper`, `--ink`) para os
componentes seguirem funcionando; os valores são os da v3.

| Papel | Token | Valor |
| --- | --- | --- |
| Tela (fundo padrão) | `--paper` | `#ffffff` |
| Faixa suave, cartão sobre a tela | `--paper-2` | `#f7f7f7` |
| Degrau forte | `--paper-3` | `#ebebeb` |
| Fundo da foto do carro | `--card` | `#fafafa` |
| Tinta (títulos e texto) | `--ink` | `#262626` |
| Texto corrido | `--body` | `#3c3c3c` |
| Legenda, nota | `--ink-mute` | `#6b6b6b` |
| Desabilitado | `--ink-soft` | `#9a9a9a` |
| Linha fina | `--hairline` | `#e6e6e6` |
| Linha de campo | `--hairline-strong` | `#cccccc` |
| Faixa escura (azul-marinho) | `--night` | `#1a2129` |
| Cartão na faixa escura | `--night-2` | `#262e38` |
| Texto na faixa escura | `--on-night` / `--on-night-mute` | `#ffffff` / `#bbbbbb` |
| Azul da marca (a única ação) | `--blue` (`--blue-hover`, `--blue-active`) | `#1460f2` (`#0f55dc`, `#0b46b8`) |
| Azul legível no escuro | `--blue-glow` | `#6ea1ff` |
| Estado | `--success`, `--warning`, `--error` (+ `-tint`) | `#15803d`, `#b45309`, `#c81e1e` |

Regras:

- A página é branca. Duas faixas claras seguidas se separam pelo tom
  (`.paper` branca e `.soft` #f7f7f7 alternadas), nunca por linha ou sombra.
- Faixa escura (`.night`) só nos blocos escuros do esquema: carrossel (FE-01),
  venda (FE-07) e Verified (FE-09). O rodapé é o do site.
- Azul = ação: botão primário, link ativo, foco, opção escolhida. Um botão
  primário por tela. **Não existe mais amarelo**; `--signal` aponta para
  `--blue-glow` só para não quebrar código antigo. Verde e vermelho só para
  estado (sucesso, erro), nunca como enfeite.
- Nada de gradiente decorativo, brilho (glow) ou sombra de texto. O único
  degradê é o véu neutro sobre foto ou vídeo, para leitura.

## Tipografia: Archivo em dois pesos (largura normal, `wdth` 100)

| Classe | Peso | Tamanho (desktop) | Uso |
| --- | --- | --- | --- |
| `.t-mega` | 700 | até 84px, entrelinha 1.02 | o título do carrossel; uma vez por página |
| `.t-display` | 700 | até 54px, entrelinha 1.08 | título de seção (h2) e de página de formulário |
| `.t-title` | 700 | até 28px, entrelinha 1.2 | título de bloco, cartão grande, linha de lista |
| `.t-lead` | 300 | até 20px, entrelinha 1.55 | a frase logo abaixo do título |
| corpo | 300 | 16px, entrelinha 1.55 | texto corrido (definido em `.proto`) |
| `.t-spec` | 700, caixa alta, +0.115em | 13px | ficha técnica (ANO, KM), aba, rótulo de bloco |
| `.t-num` | 700, algarismos tabulares | conforme o lugar | preço, contador, odômetro |
| `.t-caption` | 400 | 13px | legenda de foto, nota |

- Os utilitários do Tailwind já seguem o sistema dentro de `.proto`:
  `font-medium` vira 400; `font-semibold`, `font-bold` e `font-extrabold`
  viram 700; `font-normal` e `font-light` viram 300. **Não existe 500 nem 600.**
- Nada abaixo de 13px. Sem espaçamento negativo forte, sem caixa alta em
  título, sem palavra de destaque colorida ou em itálico no título.
- Rótulo de bloco do wireframe (ex.: "Em destaque" acima de "Carros
  selecionados para você"): fica, em `.t-spec` cinza (`--ink-mute`), sem
  ponto colorido. Proibido inventar rótulo novo acima de título.

## Forma

- **Canto reto (0) em tudo**: botão, cartão, campo, foto, ficha, etiqueta,
  diálogo, menu. Os raios nomeados do Tailwind (`rounded-lg`, `rounded-xl`...)
  já valem 0 dentro de `.proto`; não use `rounded-[Npx]`.
- **Círculo** (`rounded-full`) só em: botão que é só ícone, avatar, ponto de
  status, polegar de régua, interruptor e indicador de carregamento.
- A placa Mercosul guarda o canto dela: é um objeto real, não interface.
- **Linha fina** (1px `--hairline`) só em campo de formulário, opção de
  configurador, lista de linhas (sanfona, ficha técnica, tabela) e na base da
  navegação. Cartão não tem borda: ele se separa pelo tom.
- **Sombra** só no que flutua: menu da conta, diálogo, aviso (toast), etiqueta FE.

## Componentes (classes em `prototipo.css`, peças em `_components/ui.tsx`)

- **Botão** `.btn` (48px de altura, 32px de lado, rótulo 14px 700):
  `.btn-primary` (azul) · `.btn-secondary` (branco com linha #ccc) ·
  `.btn-ink` · `.btn-white` (cheio, sobre o escuro) · `.btn-on-dark`
  (contorno branco, sobre o escuro) · `.btn-sm` (40px) · `.btn-block`.
  Em React: `PillLink` / `PillButton` (o nome ficou da v2) com `tone`
  `blue` | `ghost-paper` | `ink` | `white` | `ghost-night`, e `buttonClass()`.
  Sem seta, sem círculo, sem efeito magnético.
- **Link de texto** `.link-caps` / `TextLink`: caixa alta 13px 700 com "›"
  que anda 3px no hover. Para "ver todos", "saiba mais" e ações secundárias.
- **Campo** `.input`: 48px, linha #ccc, foco em tinta; erro em `--error`.
  Rótulo 14px 700 em cima, dica 14px cinza embaixo (`Field` em `account.tsx`).
- **Ficha de filtro** `.chip`: reta, linha #ccc; ativa (`aria-pressed`) em tinta cheia.
- **Opção de configurador** `.tile`: linha #ccc; escolhida (`aria-checked`,
  `aria-pressed` ou `.is-active`) com 2px azul.
- **Aba** `.tab`: caixa alta 13px 700 cinza; ativa em tinta com 2px embaixo.
- **Etiqueta** `.tag`: reta, branca, 13px 700, sobre foto (Laudo 96/100).
- **Cartão de carro**: foto em `--card`, canto reto, sem borda; embaixo
  marca em `.t-spec` cinza, modelo 18px 700, versão 14px 300, ficha (ano · km)
  14px, preço `.t-num` 20–22px, e `.link-caps` quando houver ação.
- **Ficha técnica**: valor 24–48px 700 em cima, rótulo `.t-spec` embaixo;
  células separadas por linha fina vertical.

## Grade e ritmo

- `.container-p`: largura máxima 1440px, margens `clamp(20px, 4vw, 64px)`.
- `.section-y`: 64–96px entre seções. Espaços em múltiplos de 8.
- Navegação: barra branca de 64px fixa no topo, links 15px 400, o ativo com
  2px de tinta embaixo, "Criar conta" em `.btn-primary .btn-sm`. As páginas
  compensam com `pt-[calc(4rem+…)]`.

## Movimento (Motion + Lenis)

Comedido. Rolagem suave (Lenis), entradas por rolagem (`Reveal`,
`WordReveal`, `MediaReveal`), troca de cor nos botões, a seta do link de
texto, o odômetro. Saíram: cursor próprio, botão magnético, letreiro que
inclina, contorno vazado, grão de filme. A abertura (uma vez por sessão) dura
pouco mais de um segundo e mostra o par "Autos"/"Flow". Tudo com
`prefers-reduced-motion`.

## Voz

Português do Brasil, frases curtas, sem jargão. "A gente" em vez de "nós".
Promessa central: **Seu carro no fluxo certo.** Nada de "garantia" (jurídico).
Prova só real: estoque, fotos e depoimentos autorizados. Exemplo é rotulado.

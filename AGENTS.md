# tema-mercato

O Mercato é um tema da vitrine nova da Yampi, para lojas de alimentos. A plataforma da Yampi monta o modelo de
cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o
uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets (Tomate, Oliva e Café).
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`, inclusive cabeçalho, rodapé e as das
  páginas de produto, vitrine e busca.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`:
  - `index.tsx`, o Worker, que também pré-carrega as fontes escolhidas para títulos e texto;
  - `page.tsx`, a moldura da página;
  - `shared.tsx`, o que as seções dividem: `Block` (fundo, tom e espaçamento), `Heading`, `Actions`, `Stamp` (o
    selo redondo com texto girando) e as imagens;
  - `card.tsx`, o card de produto e a grade; `listing.tsx`, a vitrine e a busca;
  - `icons.ts`, os ícones de traço; `client.tsx` e `island.tsx`, as ilhas; `shims/`, os substitutos de `next/*`.
- `styles/`: `fonts.css`, com as fontes, e `theme.css`, um CSS só, com os tokens em `:root`.
- `public/`: fontes, ícones (os SVGs que o editor mostra nas opções) e imagens, servidos em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, carrinho, variação, filtros, busca, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, filtros e sacola são popover e `<dialog>`;
   ordenação e paginação são links; carrosséis são `scroll-snap`; animações são CSS e respeitam
   `prefers-reduced-motion`. Uma ilha é um componente `'use client'`, exportado pelo nome, com duas pontas que
   usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
6. **Cor de seção é tom, não cor fixa.** As seções usam o campo `tone` (superfície, acento, destaque,
   invertido), que segue as cores globais e os presets; `Personalizado` é a saída para uma cor da loja.
7. **Ícone novo vai nos dois lugares:** o traçado em `src/icons.ts` e o SVG em `public/icons/`, que o editor
   mostra nas listas de ícones dos schemas.
8. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
9. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  o kit à sacola" (`addKit`, `KIT_LABELS`, da página de produto), com a palavra "sacola" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. A contagem regressiva
  é uma faixa no amarelo de destaque. Os ícones `lock` e `check` das garantias estão no `src/icons.ts`.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `badges`, `banners`,
  `carousel`, `delivery`, `faq`, `image-text`, `origin`, `perks`, `testimonials`, `text`, `ticker` e `video`. As
  outras (`categories`, `featured`, `hero`, `kits`, `recipes`, `seasonal` e `shelf`) ficaram de fora: listam
  outros produtos, levam para outras páginas da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  leva os painéis de fundo colorido até a borda, sem canto, dá à vitrine de 4 a 6 colunas e aumenta a galeria do
  produto; o texto longo (`.prose`) fica em 72ch.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: compacto, o padrão, com a descrição, os detalhes e a entrega numa coluna só ao lado das
  fotos (`.product-sheet`), e sanfonas ou abas, que seguem "Descrição e detalhes" das configurações gerais.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma tabela de duas colunas, com as linhas alternadas (`dl.specs`), e o resto fica como texto. O tema não
  inventa campos de produto: medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** empórios, mercearias finas, cafés, vinhos e alimentos artesanais, com produtor, safra e entrega.
- **Tom:** quente e apetitoso, de mercearia de bairro com alma de feira. Os textos são afetivos e coloquiais e
  contam a história da comida ("A pressa não combina com queijo bom", "O que está saindo do forno", "Quem
  provou, aprovou"): produtor, estação, despensa, mesa.
- **Tipografia:** Fraunces nos títulos, serifa encorpada no peso 600, com a linha justa (104%); Rubik no texto,
  sem serifa e de cantos arredondados, simpática. O nome do produto no card sai na fonte dos títulos. A Young
  Serif é a alternativa dos títulos, no Oliva; no Café, os rótulos viram Fraunces em itálico, como num cardápio.
- **Cores:** `--bg` creme, `--surface` palha, `--text` marrom-café, `--accent` vermelho-tomate (botão e aviso) e
  `--highlight` mostarda, que também é o selo de promoção (`--sale`), com texto escuro. `--save` verde; o rodapé
  é marrom.
- **Formas e ritmo:** cantos de 18px (`--r`, com `--r-small`), botão em pílula e cara de rótulo: desconto em selo
  redondo ou etiqueta, selos de orgânico e artesanal, preços pontilhados no cardápio. Cada seção pode ser faixa
  inteira ou bloco arredondado, com o seu tom; foto do card quadrada e inteira, que troca ao passar o mouse.
- **Variações:** cabeçalho à esquerda, no centro ou mínimo, com o menu em texto ou etiquetas; sacola lateral,
  flutuante ou central; rodapé em colunas, centralizado ou em faixa; card simples, em bloco ou com borda;
  galeria ao lado, embaixo ou em grade; filtros na lateral, no topo ou num painel; banner principal com o texto
  sobre a imagem, ao lado ou só a imagem; categorias em círculo, arco, quadrado ou etiqueta; produtos em grade,
  cardápio ou um em destaque.
- **Presets:** Tomate (o padrão), Oliva (oliva e terracota, Young Serif, botão reto em maiúsculas, cantos de
  4px, mais ar, card com borda e etiqueta, cabeçalho centralizado) e Café (café escuro com caramelo, Rubik em
  negrito e maiúsculas nos títulos, card em bloco, cabeçalho mínimo e transparente, rodapé em faixa).
- **Fotos:** comida de verdade, em luz natural quente: queijo, pão, café sendo passado, azeite, ingrediente cru
  sobre madeira e linho; do produtor, as mãos e o lugar. Sem rosto identificável nem rótulo de marca à mostra.
- **Evite:** cor fria, branco puro no fundo, foto fria de estúdio nos banners e a cara de folheto de
  supermercado: preço gritando, tudo em destaque, selo em cima de selo.

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, em 390, 768 e 1440 px de largura e nos
  três presets, na prévia de uma loja de teste: o `yampi theme push` devolve o link.
- Seção que depende de dados da loja (banners, coleção, produtos, avaliações) mostra um exemplo na prévia do
  editor e some na loja enquanto não tem o que mostrar.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.

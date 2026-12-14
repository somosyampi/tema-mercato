# Mercato

Tema da vitrine nova da Yampi para lojas de alimentos, empórios, cafés e bebidas: as seções, os modelos de
página e os componentes que desenham as páginas da loja. Tons quentes, etiquetas com cara de rótulo, selos
redondos e uma serifada com personalidade.

## Usar numa loja

Instale o Mercato pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que traz

- Seções de loja: banner principal, banners promocionais, carrossel de imagens, vitrine de coleção, produtos
  em destaque (em grade, cardápio ou um em destaque), categorias, imagem com texto, texto, depoimentos,
  perguntas frequentes, benefícios, vídeo e faixa animada.
- Seções de alimentos: receitas, kits e cestas, origem e produtor, como funciona a entrega, selos (orgânico,
  sem glúten, artesanal) e destaque da estação.
- Configurações globais de cores, fontes, botões, espaçamento e cantos, e estilos à escolha: cabeçalho (logo à
  esquerda, no centro ou mínimo; fixo ao rolar e transparente sobre o banner), menu do celular (gaveta ou tela
  cheia), sacola (lateral, flutuante ou central), rodapé (colunas, centralizado ou faixa), card (simples, em
  bloco ou com borda), galeria (miniaturas ao lado, embaixo ou em grade; descrição em acordeão ou abas) e
  filtros (lateral, barra no topo ou painel). Banner principal e categorias têm os seus estilos na seção. Os
  presets Tomate, Oliva e Café combinam esses estilos, e cada seção tem tons de fundo que acompanham o preset.

## Fontes

Do Google Fonts, com a licença SIL Open Font License, servidas pelo próprio tema (`public/fonts/`, só os
subconjuntos latino e latino estendido):

- [Fraunces](https://fonts.google.com/specimen/Fraunces), variável, com itálico;
- [Young Serif](https://fonts.google.com/specimen/Young+Serif);
- [Rubik](https://fonts.google.com/specimen/Rubik), variável.

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o que o catálogo de temas mostra.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS e os arquivos estáticos.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença é a MIT
([`LICENSE`](LICENSE)).

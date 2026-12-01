# Banners de demonstração

Banners do Mercato para a loja de demonstração e para divulgar o tema. Ficam fora de `public/`, então não vão no
pacote do tema. Os textos, preços e números são de exemplo, sem marca real.

## Principais

Para o **Banner principal**, com a disposição "Só a imagem". Cada um tem a versão de computador (2400×1000) e a
de celular (1080×1440), que vai na imagem para celular do banner.

| Banner | Campanha | Cores |
| --- | --- | --- |
| `principal-1` | Lançamento: torra da estação, R$ 49,90 | Café |
| `principal-2` | Coleção: queijos de montanha | Tomate |
| `principal-3` | Promoção: semana do azeite, até 25% off | Oliva |
| `principal-4` | Presente: cestas a partir de R$ 189,90 | Tomate |
| `principal-5` | Institucional: do produtor para a sua mesa | Tomate |

## Secundários

1200×800, para os **Banners promocionais** lado a lado ou o **Carrossel de imagens** com a proporção "A da
imagem".

| Banner | Tema | Cores |
| --- | --- | --- |
| `secundario-1` | Frete grátis acima de R$ 199 | Tomate |
| `secundario-2` | Mel de florada silvestre, R$ 38,90 | Tomate |
| `secundario-3` | Receita da semana: pão de azeitona | Café |
| `secundario-4` | Especiarias: leve 3, pague 2 | Oliva |

## Como refazer

Cada `.html` monta um banner com o `banners.css` e as fontes do tema, de `../../public/fonts`. A versão de
celular sai da mesma página numa janela mais alta que larga.

1. Baixe as fotos pelos links do [CREDITS.md](CREDITS.md) para a pasta `fotos/`, com os nomes de lá. Elas não vão
   para o git.
2. Exporte cada página pelo Chrome sem janela, no tamanho exato.
3. Converta para webp com `cwebp -q 82`.

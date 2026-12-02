---
name: Atelier Marés
description: Casas e interiores no litoral de Santa Catarina, vistos pelas frestas de uma veneziana.
colors:
  cal: "#edefec"
  sombra: "#dcdfda"
  verde: "#1f3a31"
  verde-2: "#2a4a40"
  granito: "#5e615b"
  ocre: "#a86f24"
  ocre-claro: "#d9a85a"
  musgo: "#c9d3c9"
  erro: "#9b3b2b"
typography:
  display-1:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.15rem + 4.6vw, 4.875rem)"
    fontWeight: 330
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  display-2:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.15rem + 2.3vw, 3.25rem)"
    fontWeight: 350
    lineHeight: 1.06
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 115"
  display-3:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.05rem + 0.75vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 112"
  lead:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "clamp(1.125rem, 1.02rem + 0.45vw, 1.375rem)"
    lineHeight: 1.5
  body:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "0.875rem"
    lineHeight: 1.45
  label:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 460
    lineHeight: 1.3
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 106"
  wordmark:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 480
    lineHeight: 1
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 122"
rounded:
  none: "0px"
spacing:
  gutter-min: "1.25rem"
  column-gap: "clamp(1rem, 2vw, 2rem)"
  rule-gap: "1.5rem"
  section-sm: "6rem"
  section-md: "7rem"
  section-lg: "10rem"
  container: "90rem"
components:
  button-dark:
    backgroundColor: "{colors.verde}"
    textColor: "{colors.cal}"
    rounded: "{rounded.none}"
    padding: "0.875rem 1.5rem"
    height: "3rem"
  button-dark-hover:
    backgroundColor: "{colors.verde-2}"
  button-light:
    backgroundColor: "{colors.cal}"
    textColor: "{colors.verde}"
    rounded: "{rounded.none}"
    padding: "0.875rem 1.5rem"
    height: "3rem"
  button-outline-light:
    textColor: "{colors.cal}"
    rounded: "{rounded.none}"
    padding: "0.875rem 1.5rem"
    height: "3rem"
  field:
    backgroundColor: "{colors.sombra}"
    textColor: "{colors.verde}"
    rounded: "{rounded.none}"
    padding: "0.75rem 0.875rem"
    height: "3.25rem"
  whatsapp-floating:
    backgroundColor: "{colors.verde}"
    textColor: "{colors.cal}"
    rounded: "{rounded.none}"
    size: "3.25rem"
  whatsapp-floating-hover:
    backgroundColor: "{colors.verde-2}"
---

# Design System: Atelier Marés

## Overview

**Creative North Star: "Luz em frestas"**

O site é uma fachada caiada do litoral catarinense. Paredes de texto em cal alternam com vãos de foto, e as fotos chegam atrás de venezianas verdes cujas lâminas se abrem com a rolagem. A tinta e a superfície são o mesmo verde da veneziana; o ocre aparece só como a luz que passa pela fresta: foco, estado ativo, seleção.

A densidade é baixa e arquitetônica. Os títulos são largos e leves (Archivo esticado, peso abaixo de 400), o texto corrido é serifado (Source Serif 4). Não há cartões, não há raio, não há sombra de elevação, não há degradê: tudo é tinta chapada. A estrutura vem de filetes finos de verde a 20%, de uma grade de 12 colunas usada de forma desencontrada (vãos de fachada, nunca três colunas iguais) e de grandes intervalos verticais de cal.

A página termina sempre numa superfície verde só: o bloco de contato e o rodapé compartilham o mesmo `verde`, sem divisão de cor entre eles.

**Key Characteristics:**
- Duas superfícies apenas: cal (parede) e verde (veneziana, contato, rodapé, menu do celular).
- Ocre raro e funcional: foco, item ativo, sublinhado em hover, seleção de texto.
- Títulos em Archivo largo e leve; texto em Source Serif 4 com eixo óptico.
- Fotos sempre em vão retangular, sem raio, sobre `sombra` enquanto carregam.
- Assinatura: a veneziana de lâminas que se abre com a rolagem e fica aberta.

## Colors

Uma paleta de fachada: cal mineral levemente fria, verde de veneziana profundo e um ocre que só aparece como luz.

### Primary
- **Verde-veneziana** (`verde`): tinta de todo o texto principal sobre cal e superfície inteira do bloco de contato, do rodapé, do menu do celular e das lâminas. Também o botão escuro.
- **Verde-veneziana aceso** (`verde-2`): só o hover do botão escuro.

### Secondary
- **Ocre-fresta** (`ocre`): contorno de foco (2px, offset 3px), sublinhado do item ativo do menu e dos filtros, sublinhado de link em hover, cursor de texto.
- **Ocre-claro** (`ocre-claro`): a mesma luz quando o fundo é verde (foco, item ativo do menu do celular, hover de link) e o fundo da seleção de texto. Também o filete de luz na borda inferior de cada lâmina.

### Neutral
- **Cal** (`cal`): fundo de todas as páginas e texto sobre verde.
- **Sombra de cal** (`sombra`): fundo dos campos do formulário e fundo de espera das fotos.
- **Granito** (`granito`): texto secundário sobre cal (apoio, legendas, rótulos de ficha, categorias, placeholder).
- **Musgo** (`musgo`): texto secundário sobre verde (contraste 8:1).
- **Telha** (`erro`): só mensagens e borda de campo inválido.

### Named Rules
**The Fresta Rule.** O ocre é luz, não decoração: aparece só em foco, estado ativo, hover de link e seleção. Nunca é fundo de botão, nunca preenche área.

**The Two Walls Rule.** Uma superfície é cal ou é verde. Não há terceira cor de fundo; `sombra` só existe dentro de campos e por trás de fotos.

**The Same-Ink Rule.** Sobre verde, o secundário é `musgo` e a luz é `ocre-claro`; sobre cal, o secundário é `granito` e a luz é `ocre`. Não troque os pares.

## Typography

**Display Font:** Archivo Variable (eixo de largura; fallback Archivo, ui-sans-serif, system-ui)
**Body Font:** Source Serif 4 Variable (eixo óptico; fallback Georgia, serif)

**Character:** Archivo esticado (106% a 122% de largura) e leve dá aos títulos a horizontalidade de uma verga; a serifa de texto com tamanho óptico automático traz a voz calma de quem projeta. Interface (menu, filtros, botões, ficha) é sempre Archivo; leitura é sempre serifa.

### Hierarchy
- **Display 1** (330, 118% largura, até 4.875rem, 1.02): o título de cada página e o nome do próximo projeto. Equilibrado (`text-wrap: balance`).
- **Display 2** (350, 115%, até 3.25rem, 1.06): títulos de seção, bloco de contato, itens do menu do celular.
- **Display 3** (400, 112%, até 1.75rem, 1.15): nome de projeto sob a foto, títulos de item, nomes da equipe.
- **Lead** (serifa, até 1.375rem, 1.5): frase de apoio sob títulos, máximo de 46 a 60ch.
- **Body** (serifa 400, 1.0625rem, 1.6): texto corrido, até 64ch nos projetos; `text-wrap: pretty`.
- **Caption** (serifa, 0.875rem, 1.45, `granito`): local, cidade e ano sob as fotos; avisos de exemplo.
- **Label** (460, 106%, 0.875rem, +0.01em, caixa normal): menu, filtros, botões, termos da ficha técnica, rótulos de formulário, categorias.
- **Wordmark** (480, 122%, 1.0625rem): só o nome "Atelier Marés" no cabeçalho, menu e rodapé.

### Named Rules
**The Wide-and-Light Rule.** Títulos ficam largos e leves (peso entre 330 e 400). Peso alto em display quebra a fachada.

**The No-Caps Rule.** Nenhum texto em caixa alta nem com espaçamento largo de rótulo; o label usa +0.01em e caixa normal.

## Layout

Contêiner único de até 90rem centralizado, com margem lateral `max(1.25rem, safe-area, min(4vw, 3.5rem))`. Dentro dele, uma grade de 12 colunas com espaço entre colunas de `clamp(1rem, 2vw, 2rem)`.

A grade é usada como fachada: projetos e fotos ocupam vãos de larguras diferentes (5, 7, 4, 6 colunas), começam em colunas deslocadas e descem com recuos verticais de 8rem a 10rem (`mt-32`/`mt-40`) para que nada fique alinhado como cartões. Fotos verticais andam em pares desencontrados; horizontais tomam as 12 colunas.

O casco da página é uma coluna flexível de altura mínima `100dvh` com o `main` crescendo (`flex-1`), para que o rodapé verde encoste na base mesmo em páginas curtas.

Seções são separadas por cal: 6rem a 7rem no celular, 10rem a 11rem no desktop. Quando uma seção precisa de abertura, ela começa com um filete de verde a 20% e 1.5rem de respiro acima do título. O cabeçalho mede 56px no celular e 72px a partir de 768px. No celular, tudo vira uma coluna; fotos de destaque passam para 4:5.

Proporções de foto recorrentes: 12:5 (abertura da página inicial, limitada no desktop a `100svh - 22rem` de altura para que legenda e título caibam na primeira tela), 16:7 (capa horizontal de projeto), 4:5, 3:4, 3:2, 4:3 e 16:10 nos vãos.

### Named Rules
**The Bays Rule.** Uma lista de obras nunca é uma grade de colunas iguais; cada item tem largura, coluna inicial e recuo próprios.

## Elevation & Depth

O sistema é plano. Profundidade vem de duas superfícies (cal e verde), de filetes finos e da própria veneziana, que fica literalmente na frente da foto. Não há sombra de elevação nem degradê em nenhuma peça, inclusive no botão fixo e nas lâminas. Os três usos de `box-shadow` abaixo são filetes de 1px, nunca sombras.

### Shadow Vocabulary
- **Filete de luz da lâmina** (`box-shadow: inset 0 -1px 0 rgb(217 168 90 / 0.6)`): só na borda inferior de cada lâmina da veneziana.
- **Contorno do botão vazado** (`box-shadow: inset 0 0 0 1px rgb(237 239 236 / 0.55)`): faz o papel de borda do botão claro vazado sobre verde.
- **Anel do botão fixo de WhatsApp** (`box-shadow: 0 0 0 1px rgb(237 239 236 / 0.6)`): filete de cal de 1px em volta do quadrado verde, para separá-lo quando passa sobre foto ou verde. É contorno, não elevação.

### Named Rules
**The Flat Wall Rule.** Nada tem sombra nem degradê: paredes, fotos, lâminas e o botão fixo são tinta chapada. `box-shadow` só desenha filetes de 1px.

## Shapes

Tudo tem canto reto (0px): fotos, botões, campos, blocos verdes, menu. Divisões são filetes de 1px em `verde` a 20% (sobre cal) ou `cal` a 20% (sobre verde). O campo de formulário é marcado só pela base: um filete de 1px em `verde` embaixo, sem caixa.

A lâmina da veneziana é `verde` chapado com o filete de luz ocre embaixo; sem degradê, sem volume.

O botão fixo de WhatsApp também é reto: um quadrado de 52px. Não há exceção de forma no sistema.

## Components

### Buttons
Retos, firmes e calmos; o toque responde com uma leve compressão.
- **Shape:** canto reto (0px), altura mínima de 3rem, Archivo 480 a 108% de largura, 0.9375rem.
- **Escuro:** fundo `verde`, texto `cal`; é o botão de envio do formulário. Hover em `verde-2`.
- **Claro:** fundo `cal`, texto `verde`, usado sobre verde (WhatsApp no bloco de contato). Hover em branco puro.
- **Vazado claro:** só contorno interno de cal a 55% e texto `cal`, sobre verde; hover leva o contorno a 100%.
- **Pressionado:** `scale(0.97)` em 140ms com `ease-out`. Hover só em dispositivos com ponteiro fino.

### Links
- **Link:** sublinhado de 1px a 0.3em do texto, na cor do texto; em hover vira ocre com 2px (ocre-claro sobre verde). Usado em chamadas como "Ver projetos" (com tipografia de label).
- **Link quieto:** sublinhado transparente que aparece em hover; usado nos nomes de projeto e nos links do rodapé.

### Inputs / Fields
- **Style:** fundo `sombra`, texto `verde`, sem caixa, só um filete de 1px `verde` na base, canto reto, altura mínima de 3.25rem, serifa. Rótulo em label acima.
- **Focus:** contorno ocre de 2px sem offset e fundo um tom mais claro (`#e5e8e3`).
- **Error:** base de 2px em `erro` e mensagem em `erro` logo abaixo.
- **Select:** seta desenhada em SVG verde à direita.

### Navigation
- **Desktop:** wordmark à esquerda, itens em label à direita com 2rem a 2.5rem entre eles; inativo em `granito`, hover e ativo em `verde`; o ativo ganha um traço ocre de 2px embaixo.
- **Celular:** botão de texto "Menu" abre um diálogo de tela inteira em `verde`; itens em Display 2 separados por filetes de cal a 20%, ativo em `ocre-claro`.
- **Filtros (Projetos):** mesma lógica do menu, com contagem em `granito` e números tabulares.

### Ficha técnica
Lista de termos e valores em duas colunas (7rem e o resto), cada linha entre filetes de verde a 20%. Termos em label `granito`, valores em serifa com números tabulares.

### Veneziana (componente de assinatura)
Doze lâminas horizontais de `verde` chapado por cima da foto (seis no celular), separadas por 1px por onde a foto aparece. Abrem com a rolagem só por `scaleY` a partir do topo (GSAP ScrollTrigger, scrub 0.6, escalonamento de 0.07). Fotos da primeira tela e capas de projeto chegam 72% abertas; destaques chegam 30% abertos. Depois de completa, a veneziana fica aberta. As lâminas são decorativas (`aria-hidden`) e só existem no modo de movimento completo; no modo leve as fotos só esmaecem, e sem GSAP as lâminas abrem sozinhas em 700ms.

### Próximo projeto
Fecha a página de projeto: um filete de verde a 20% sobre o nome do próximo projeto em Display 1 (link quieto) e, na linha de legenda abaixo, local e cidade seguidos de "Próximo projeto" em label `verde`. Nada fica acima do título. À direita, a capa em 4:5 nas colunas 10 a 12. O link "Todos os projetos" do topo fica abaixo do resumo, nunca acima do título.

### Bloco de contato
Superfície `verde` inteira antes do rodapé, com título em Display 2 nas 7 primeiras colunas e texto em `musgo` com botão claro (WhatsApp) e vazado (formulário) nas colunas 9 a 12, alinhados à base.

### Botão fixo de WhatsApp
Quadrado `verde` de 52px, sem raio e sem sombra, com anel de cal de 1px a 60%, no canto inferior direito, respeitando a área segura. Usa o botão escuro (hover em `verde-2`, pressão em `scale(0.97)`). Some na página de contato e enquanto o bloco de contato ou o rodapé estão na tela (desce 8px e esmaece em 200ms). A partir de 768px, também espera a abertura da página inicial sair da tela (`data-fab-clear-md`), para nunca encostar na foto principal nem na legenda.

### Movimento
Entradas de seção: opacidade e 12px de subida em 400ms com `ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`), conteúdo visível sem JS. Troca de página: esmaecimento de 220ms. Com movimento reduzido, só opacidade.

## Do's and Don'ts

### Do:
- **Do** usar só cal e verde como superfícies, e reservar ocre para foco, ativo, hover de link e seleção.
- **Do** apresentar obras em vãos de larguras e alturas diferentes na grade de 12 colunas, com recuos verticais.
- **Do** abrir seções com um filete de verde a 20% e 1.5rem de respiro, não com caixas.
- **Do** usar a veneziana nas fotos de primeira tela (72% aberta) e nos destaques (30% aberta), animando só `transform`.
- **Do** terminar cada página com o bloco de contato verde colado ao rodapé verde.
- **Do** usar `musgo` e `ocre-claro` sobre verde, e `granito` e `ocre` sobre cal.

### Don't:
- **Don't** arredondar cantos de nada: fotos, botões (inclusive o fixo de WhatsApp), campos ou blocos.
- **Don't** pôr sombra de elevação nem degradê em nenhuma peça, lâminas incluídas; `box-shadow` só serve para filetes de 1px.
- **Don't** colocar título por cima de foto em tela cheia nem montar grades de três cartões iguais.
- **Don't** usar texto em caixa alta, rótulos espaçados ou pequenos rótulos decorativos acima de títulos.
- **Don't** usar ocre como fundo de botão ou de área.
- **Don't** usar peso alto em títulos Archivo; ficam entre 330 e 400.

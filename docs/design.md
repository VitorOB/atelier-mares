# Atelier Marés Arquitetura: conceito e design

Parte 1 (sem código). Aguardando aprovação para a Parte 2.

Decisões já tomadas com você: sede fictícia em **Florianópolis**, **6 projetos de exemplo** (3 residenciais, 3 interiores). Os fatos do produto estão em [../PRODUCT.md](../PRODUCT.md).

---

## 1. Cliente e referências

### Quem contrata

Casais e famílias de alta renda, em geral entre 35 e 65 anos, que vão construir ou reformar uma casa, uma casa de praia ou um apartamento grande na Grande Florianópolis e no litoral catarinense. Chegam por indicação ou pelo Instagram, abrem o site no celular e comparam dois ou três escritórios antes de mandar mensagem.

**O que querem sentir:** calma e confiança. A sensação de que aquele escritório entende de luz, de terreno e de acabamento, e que a casa deles vai ficar pronta sem drama. Querem ver obras boas logo e se imaginar dentro delas.

**O que os faz desconfiar:**
- Site que fala demais de si ("excelência", "exclusividade", "sonhos") e mostra pouco.
- Fotos de banco de imagem genéricas, ou fotos de estilos e luzes diferentes misturadas.
- Números grandes sem fonte ("+500 projetos"), prêmios vagos.
- Lentidão, animação que segura o conteúdo, tela de carregamento.
- Não achar como falar com alguém, ou um formulário longo demais.

### Referências pesquisadas

Pesquisei no Awwwards (categorias Architecture e Real Estate). As páginas do Awwwards mostram prêmio, data, cores e tags, mas não as fontes nem o layout em detalhe, e não abri os sites em si. Então **o prêmio, a data e as tags são verificados; o "o que aproveitar" mistura essas tags com o que já sei desses sites e deve ser lido como suposição informada.** Godly e SiteInspire não retornaram resultados úteis na busca.

| Referência | Verificado | O que aproveitar |
|---|---|---|
| [Studio RHE](https://www.awwwards.com/sites/studio-rhe-1) (estúdio de arquitetura, Londres) | Site of the Day, dez/2022. Tags: Typography, Clean, Horizontal scroll navigation | **Tipografia:** a letra faz o papel de ornamento; grade limpa, nenhum enfeite além do tipo e da foto. |
| [Stewart & Partners](https://www.awwwards.com/sites/stewart-partners) (estúdio de arquitetura) | Site of the Day, ago/2024. Paleta só #000/#FFF. Tags: Minimal, Portfolio, Archive | **Ritmo e contenção:** lista de projetos como arquivo, com filtro simples; prova que pouca cor basta quando a foto é boa. |
| [Mea Suna Madeira](https://www.awwwards.com/sites/mea-suna-madeira) (imobiliário de luxo, litoral) | Honorable Mention, dez/2024. Cores #479D9C, #A7C5C3. Tags: Luxury, Storytelling, Transitions | **Paleta tirada do lugar:** as cores vêm da paisagem do litoral, não de um "tema de luxo". Ritmo de história, uma coisa de cada vez. |
| [Studio X](https://www.awwwards.com/inspiration_search/architecture/) (estúdio de interiores, Hong Kong/Singapura) | Site of the Day, abr/2026. Tags: Project View, Transitions, Process Hero, GSAP, Barba.js | **Interação:** o processo de trabalho ganha página própria e bem desenhada; transições suaves entre lista e projeto. |
| Norm Architects (Copenhague) | **Não verificado nesta pesquisa; conhecimento próprio.** | **Layout:** muito espaço em branco, texto pequeno e preciso, fotos com luz natural do dia todas do mesmo "clima". |

O padrão que todos evitam e que o Atelier Marés também vai evitar: foto em tela cheia com um título centralizado por cima, seguida de três cartões iguais.

---

## 2. Conceito

### A frase

> **Luz em frestas.**
> A casa se abre como uma veneziana: primeiro a luz entra pelas frestas, depois a vista inteira.

De onde vem: o nome fala de maré, mas a imagem mais forte do litoral de Florianópolis é a das casas açorianas de Santo Antônio de Lisboa e do Ribeirão da Ilha: parede caiada, vãos de janela em ritmo regular e venezianas pintadas de cor escura que filtram o sol forte. O escritório faz casas contemporâneas, então o site não copia o casario: ele usa **o mecanismo** da veneziana (filtrar a luz, abrir aos poucos) e **as cores** da fachada (cal e verde de veneziana), e nada de ornamento colonial.

Como a frase guia as decisões:
- **Layout:** a página é uma fachada. Paredes (áreas lisas de cal, com texto) e vãos (as fotos, em proporções de janela) se alternam num ritmo regular.
- **Efeito de assinatura:** as fotos dos projetos chegam fechadas por lâminas de veneziana, que abrem com a rolagem.
- **Cor:** cal como fundo, verde-veneziana como tinta e como superfície; o ocre é a única "luz" e só marca foco e estado ativo.
- **Texto:** pouco, concreto, sobre luz, vento, terreno e material.

### Paleta

| Nome | Hex | Uso | Contraste |
|---|---|---|---|
| Cal | `#EDEFEC` | Fundo principal (branco de cal, frio e mineral, não creme) | |
| Cal à sombra | `#DCDFDA` | Superfícies secundárias, ficha técnica, campos do formulário | |
| Verde-veneziana | `#1F3A31` | Texto principal, lâminas da veneziana, blocos inteiros (contato, rodapé) | 10,6:1 sobre cal |
| Granito | `#5E615B` | Texto secundário, legendas (cor dos costões de pedra) | 5,4:1 sobre cal, 4,7:1 sobre cal à sombra |
| Ocre de fresta | `#A86F24` | Só anel de foco, item ativo do menu e do filtro. Nunca texto pequeno | 3,7:1 sobre cal (ok para elementos que não são texto) |
| Ocre claro | `#D9A85A` | O mesmo papel do ocre quando o fundo é verde | 5,7:1 sobre verde |

Estratégia: **comprometida, mas sóbria.** O verde não é um detalhe: ocupa blocos inteiros (lâminas, contato, rodapé), como as venezianas ocupam a fachada. Não há gradiente, sombra decorativa nem vidro fosco.

### Fontes

| Papel | Fonte | Por quê |
|---|---|---|
| Títulos e marca | **Archivo**, variável, usada larga (eixo de largura entre 112 e 125) e leve (300–400) | Letra grotesca larga, como letreiro em verga de fachada moderna. A largura horizontal conversa com as lâminas da veneziana. Foge da combinação "serifa de alto contraste sobre creme", que é a cara de site feito por IA. |
| Texto corrido, ficha técnica, formulário | **Source Serif 4**, variável com tamanho óptico | Serifa de leitura, calma e precisa, com tamanho óptico para legendas pequenas e parágrafos. Claramente diferente da Archivo. |

Ambas gratuitas (Google Fonts), auto-hospedadas pelo Fontsource como no projeto-08. Escala tipográfica modular (razão 1,333), títulos de 2,25rem no celular a 4,875rem no desktop, texto em 1,0625rem com entrelinha 1,6, linhas de até 68 caracteres. Sem rótulos em caixa-alta espaçada, sem palavra destacada em itálico no meio do título.

### Tom da escrita

Primeira pessoa do plural, frases curtas, vocabulário de obra. Descreve o que se faz, não o quanto se é bom.

| Escrever assim | Não assim |
|---|---|
| "Projetamos a casa e o que vai dentro dela na mesma prancheta." | "Excelência e sofisticação em cada detalhe." |
| "A sala abre para o leste para pegar o sol da manhã e fugir do vento sul." | "Ambientes exclusivos que traduzem o seu estilo de vida." |
| "Conte sobre o terreno ou o apartamento. Respondemos pelo WhatsApp." | "Entre em contato e realize o seu sonho!" |

Palavras banidas: luxo, exclusivo, sofisticado, sonho, excelência, inovador, único. Nenhum número apresentado como fato (anos de mercado, projetos entregues, clientes).

---

## 3. Efeito de assinatura: a veneziana

**O que é:** as fotos grandes de projeto chegam cobertas por lâminas horizontais verde-veneziana. Conforme você rola, as lâminas giram e se recolhem uma a uma, de cima para baixo, e a foto aparece primeiro em frestas de luz e depois inteira. As lâminas fechadas são desenhadas como superfície de verdade (cada uma com um filete de luz na borda), não como um bloco liso.

**Onde aparece (e só ali):**
- A foto principal da página inicial (já chega **meio aberta**, ver abaixo).
- As fotos dos 3 projetos em destaque na página inicial.
- A foto de capa de cada página de projeto.

Galerias, lista de projetos, Escritório, Processo e Contato não usam o efeito.

**Técnica:** cada lâmina é um elemento por cima da foto, animado só com `transform: scaleY` (vai direto para a GPU, sem recalcular layout), ligado à rolagem pelo GSAP ScrollTrigger com `scrub`. A foto embaixo é uma `<img>` normal, com `alt`, sempre presente no HTML.

### Ele reforça a mensagem do escritório?

Sim. É o conceito em movimento: a luz filtrada pela veneziana é o tema do escritório (projetar com luz, vento e terreno do litoral) e o mecanismo vem da arquitetura local que o cliente conhece. Também diz "mostramos com calma, sem pressa": a foto se revela, não salta na tela. Um escritório de São Paulo não poderia usar esse efeito com a mesma verdade.

### Como fica no celular? Qual a versão leve?

| Situação | Comportamento |
|---|---|
| Desktop | 12 lâminas, abertura ligada à rolagem (scrub), rolagem suave com Lenis. |
| Celular comum | 6 lâminas mais altas, mesma abertura ligada à rolagem, rolagem **nativa** (sem Lenis, para não brigar com o dedo). |
| Versão leve: `prefers-reduced-motion`, aparelho fraco (menos de 4 núcleos ou até 4 GB de memória) ou modo economia de dados | **Sem lâminas.** A foto aparece com um esmaecimento de 200 ms quando entra na tela, e o GSAP nem é carregado. |

A versão leve é decidida antes de desenhar a página, então não pisca nem troca de estado depois de aberta.

### Ele atrasa o acesso ao conteúdo?

Não.
- Não há tela de carregamento nem animação de abertura. Título, menu, texto e botão de WhatsApp aparecem de imediato.
- A foto principal da página inicial começa com as lâminas **60% abertas**: já dá para ver a casa por inteiro através das frestas sem rolar. A rolagem só termina de abrir.
- As lâminas nunca seguram a rolagem: não há trecho "preso" (pin) na tela.
- O texto alternativo e a legenda estão sempre no HTML, e leitores de tela e buscadores ignoram as lâminas (`aria-hidden`).
- O GSAP só é carregado depois da primeira pintura, então não pesa na primeira dobra.

### O resto do site fica sóbrio

- Entradas: cada seção entra **uma vez**, como bloco, com 12 px de deslocamento e esmaecimento, 400 ms, curva `cubic-bezier(0.23, 1, 0.32, 1)`. O conteúdo é visível por padrão, e a animação só acontece se o JavaScript carregou.
- Troca de página: esmaecimento cruzado de 200 ms no conteúdo, sem foto "voando" de uma página para outra.
- Hover: sublinhado e troca de cor nos links, só em aparelhos com mouse. Fotos **não** dão zoom no hover.
- Botões: leve encolhimento (0,97) ao pressionar.
- Sem parallax, sem cursor personalizado, sem texto que se monta letra por letra, sem 3D.

---

## 4. Direção visual (registro da escolha)

A skill impeccable sorteia uma direção para não cair no visual padrão da categoria. Montei 7 direções a partir do mundo do cliente, em ordem de afinidade com o produto:

1. Monografia de arquitetura (o livro do escritório: pranchas grandes, legenda técnica, papel)
2. A luz ao longo do dia (a página muda do amanhecer ao entardecer)
3. **Cal e veneziana açoriana, em chave contemporânea** ← sorteada e proposta
4. Modernismo gráfico brasileiro (concreto, cobogó, grade rígida)
5. Prancha técnica (carimbo, planta, corte)
6. Tábua de marés (a leitura literal do nome)
7. Mostruário de materiais (pedra, madeira, linho)

O sorteio apontou a 3. Ela carrega bem o produto: é local, ninguém de fora pode copiar com a mesma verdade, e dá origem natural a um efeito de assinatura. **Risco honesto:** se mal executada, pode parecer rústica ou colonial. A defesa é usar só o mecanismo e as cores, com tipografia e layout contemporâneos e nenhum ornamento.

A skill também ofereceu seis "mundos desafiantes" de outro catálogo (pele de polvo, streetwear industrial, fanzine desenhado à mão, display de sete segmentos, vinheta de desenho animado, cidade em pixel art). Todos perdem para a direção 3 em identificação com o público e em clareza. De cada um, aproveitei uma disciplina, nunca a aparência:
- **Do display de sete segmentos:** o estado fechado é desenhado com o mesmo cuidado que o aberto. As lâminas fechadas são superfície acabada, não um bloco liso.
- **Da cidade em pixel art:** uma unidade única de medida. A altura da lâmina define o módulo de espaçamento vertical do site inteiro.
- **Do fanzine:** só o Processo tem numeração, porque só ele é de fato uma sequência. A numeração é a forma de percorrer a página.
- **Do streetwear industrial:** navegar é ler. Menu e ficha técnica usam nomes literais ("Projetos", "Área", "Local"), nada de rótulo criativo.
- **Da vinheta de desenho animado:** cada página de projeto tem um único ponto focal, a foto de capa.
- **Da pele de polvo:** o estado ativo aparece na própria superfície (o filtro ativo ganha a "fresta" de ocre), não num selo colado por cima.

**Alternativa que eu mesmo escolheria em primeiro lugar (direção 1, monografia de arquitetura):** sóbria e segura, mas é onde a maioria dos sites de arquitetura de alto padrão já está. Ficaria bonita e pouco memorável. Se preferir essa, é só dizer.

**Padrão da categoria, se você quiser jogar seguro:** foto em tela cheia, fundo branco, sans fina, menu mínimo. Fica disponível como escolha consciente, não como recomendação.

---

## 5. Mapa do site

```
/                         Início
/projetos                 Projetos (filtro: Todos | Residencial | Interiores)
/projetos/:slug           Página do projeto (6 projetos)
/escritorio               Escritório (sobre, abordagem, equipe)
/processo                 Processo (etapas do trabalho)
/contato                  Contato (formulário que abre o WhatsApp)
*                         404 (com link para Projetos)
```

Projetos de exemplo (fictícios, nomes provisórios):

| Projeto | Categoria | Local |
|---|---|---|
| Casa Costão | Residencial | Praia Mole, Florianópolis |
| Casa Lagoa | Residencial | Lagoa da Conceição, Florianópolis |
| Casa do Ribeirão | Residencial | Ribeirão da Ilha, Florianópolis |
| Apartamento Beira-Mar | Interiores | Beira-Mar Norte, Florianópolis |
| Apartamento Jurerê | Interiores | Jurerê Internacional, Florianópolis |
| Cobertura Centro | Interiores | Balneário Camboriú |

**Início:** abertura com a foto principal → 3 projetos em destaque → abordagem (texto curto, só parede) → processo resumido em uma linha de etapas, com link → bloco de contato verde → rodapé.

**Projetos:** filtro em botões de texto (com `aria-pressed`), contagem ("6 projetos"), grade em ritmo de fachada: vãos de tamanhos diferentes alternando posição, não três colunas iguais. Cada item: foto, nome, local, ano, categoria.

**Projeto:** capa com veneziana → título, local e ano → ficha técnica (Local, Ano, Área, Categoria, Escopo, Equipe) → texto de 2 a 3 parágrafos → galeria em ritmo variado (uma larga, um par, uma vertical) → próximo projeto.

**Escritório:** sobre (um parágrafo) → abordagem (3 princípios: luz, vento e terreno; casa e interior juntos; obra acompanhada) → equipe. **A equipe aparece sem retratos** (nome, função, uma linha), com espaço pronto para foto. Usar rosto de pessoa real do Unsplash como arquiteto fictício seria enganoso; o cliente real põe as próprias fotos.

**Processo:** 6 etapas numeradas (Conversa inicial, Visita ao terreno, Estudo preliminar, Anteprojeto, Projeto executivo e de interiores, Acompanhamento de obra). Cada uma diz o que acontece e o que o cliente recebe. Sem prazos, porque seriam números inventados.

**Contato:** formulário curto (nome, tipo de projeto, cidade, mensagem) → o botão "Enviar pelo WhatsApp" abre o WhatsApp com a mensagem montada. Ao lado: cidade, e-mail e Instagram (de exemplo). O botão fixo de WhatsApp (círculo verde-veneziana, canto inferior direito, respeitando a área segura do iPhone) aparece em todas as páginas, menos na de Contato, onde o formulário já cumpre o papel.

**Rodapé (todas as páginas):** contato, navegação, aviso "Projetos e equipe fictícios, para demonstração" (desligável no `siteConfig.ts`) e "Site desenvolvido por Vitor Otávio", com link para https://portfolio.vitorotavio.workers.dev.

---

## 6. Wireframe da página inicial

### Celular (375 × 667, área visível sem rolar)

```
┌─────────────────────────────────┐
│ Atelier Marés            Menu   │  56px, fundo cal
│                                 │
│ Casas e                         │  Archivo larga, 2,5rem
│ interiores no                   │  4 linhas, alinhada à esquerda
│ litoral de Santa                │
│ Catarina.                       │
│                                 │
│ Projetamos a casa e o que vai   │  Source Serif, 1rem, granito
│ dentro dela na mesma prancheta. │
│ Ver projetos                    │  link sublinhado
│ ┌─────────────────────────────┐ │
│ │▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔│ │  foto 4:5 com 6 lâminas
│ │ ░░ Casa Costão ░░░░░░░░░░░░ │ │  60% abertas: a casa já
│ │▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔│ │  aparece pelas frestas
│ │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░ │ │
├─┴───────────── dobra ─────────┴─┤  a foto é cortada pela
│                            (◉)  │  dobra, o que convida a rolar
└─────────────────────────────────┘  (◉) WhatsApp fixo, 48px
```

**O que se vê sem rolar:** a marca, o menu, a frase do escritório, a linha de apoio, o link "Ver projetos", o começo da foto da Casa Costão através das lâminas e o botão de WhatsApp.

### Desktop (1440 × 900, área visível sem rolar)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ Atelier Marés                          Projetos  Escritório  Processo  Contato │ 72px
│                                                                            │
│ Casas e interiores                                                         │ Archivo larga
│ no litoral de Santa Catarina.                                              │ ~6rem, 2 linhas,
│                                                                            │ ocupa 10 de 12 colunas
│ Projetamos a casa e o que vai              Casa Costão                     │
│ dentro dela na mesma prancheta.            Praia Mole, Florianópolis, 2024 │ legenda da foto,
│ Ver projetos                                                               │ alinhada à foto
│ ┌────────────────────────────────────────────────────────────────────────┐ │
│ │▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔│ │ foto larga 16:7,
│ │ ░░░░░░░░░░░░░░░ fachada da Casa Costão vista pelas frestas ░░░░░░░░░░ │ │ 12 lâminas 60%
│ │▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔│ │ abertas; a rolagem
│ │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │ │ termina de abrir
├─┴───────────────────────────────── dobra ──────────────────────────────────┴─┤
│                                                                       (◉)  │
└────────────────────────────────────────────────────────────────────────────┘
```

Composição: o título é a verga, a foto é o vão da janela, as lâminas são a veneziana. Nada de foto em tela cheia com texto por cima: título e foto ficam em faixas separadas, então o texto sempre tem contraste.

**O que se vê sem rolar:** menu completo, a frase do escritório em duas linhas largas, a linha de apoio, "Ver projetos", a legenda e cerca de dois terços da foto principal através das lâminas, e o WhatsApp.

### Abaixo da dobra (desktop)

```
  ┌────────────┐                         Casa Lagoa          ← projetos em destaque como vãos
  │  vão 3:4   │                         Lagoa da Conceição     de uma fachada: posições
  │ veneziana  │        ┌──────────────────────┐                diferentes na grade, cada um
  └────────────┘        │  vão 4:3 veneziana   │                com sua veneziana
  Apartamento           └──────────────────────┘
  Beira-Mar
  ────────────────────────────────────────────────────────────
  Abordagem (só texto, parede de cal, 3 princípios curtos)
  ────────────────────────────────────────────────────────────
  1 Conversa  2 Visita  3 Estudo  4 Anteprojeto  5 Executivo  6 Obra   Ver o processo
  ════════════════════════════════════════════════════════════
  █ Bloco verde-veneziana: "Conte sobre o seu projeto." [Falar pelo WhatsApp] █
  █ Rodapé                                                                     █
```

---

## 7. Fotos

Critério para escolher no Unsplash: **luz natural do dia**, céu claro ou nublado claro, materiais naturais (concreto aparente, madeira clara, pedra, linho, cal), vegetação de litoral. Nada de foto ao entardecer com luz amarela misturada com foto diurna, nada de render 3D, nada de móvel de catálogo com fundo infinito. Cada projeto terá de 4 a 6 fotos do mesmo "clima". Todas as URLs serão conferidas (se carregam de fato) na Parte 2, servidas no tamanho certo com os parâmetros de largura do Unsplash (`w`, `q`, `auto=format`) e `srcset`, com texto alternativo em português descrevendo o que está na foto.

---

## 8. Para a Parte 2 (resumo, sujeito à sua aprovação)

- **Animação:** GSAP + ScrollTrigger com `@gsap/react`, para a veneziana (abertura ligada à rolagem). Lenis para rolagem suave só no desktop e fora do `prefers-reduced-motion`. Entradas e transições em CSS puro, sem biblioteca. Justificativa: a skill do ScrollTrigger recomenda GSAP para animação ligada à rolagem com scrub; as skills de animação (animate, emil-design-eng, animation-performance) pedem a ferramenta mais barata para o resto e só `transform` e `opacity`.
- **Base de celular** (skill mobile-native): `100svh` na abertura, campos com 16 px (sem zoom no iPhone), hover só para mouse, área segura no botão de WhatsApp, `theme-color`.
- **SEO:** título, descrição e Open Graph por página, com pré-renderização no build como no projeto-08.
- Todo o conteúdo em `src/content/siteConfig.ts`, com projetos e equipe marcados como exemplo.

---

## 9. O que preciso que você aprove

1. O conceito **"Luz em frestas"** e a direção cal + veneziana (ou prefere a monografia, ou o padrão da categoria?).
2. A **veneziana** como efeito de assinatura.
3. Paleta e fontes (Archivo larga + Source Serif 4).
4. Equipe **sem retratos** de pessoas reais.
5. O aviso "Projetos e equipe fictícios" visível no rodapé do demo.

---

## 10. O que mudou na construção (Parte 2)

Registro das decisões que se afastaram do texto acima, por teste no navegador ou pela crítica da impeccable.

- **Abertura das lâminas:** a foto principal e a capa de cada projeto chegam **72% abertas** (com 60%, as barras pesavam demais). Os destaques da página inicial chegam **30% abertos**, para a obra sempre aparecer pelas frestas. Depois de abertas, as lâminas ficam abertas ao subir a página.
- **Cal mais fria:** de `#F2F1EC` para `#EDEFEC`. O detector da impeccable lia o tom anterior como "creme", justamente o que a seção 2 promete evitar.
- **Abertura no desktop:** a frase de apoio e "Ver projetos" ficam ao lado do título, e a foto passou de 16:7 para 12:5. Assim, foto e legenda cabem inteiras na primeira tela.
- **Fotos e projetos:** a crítica encontrou renders apresentados como obra concluída e um projeto com dois prédios diferentes. Cada projeto agora usa fotos reais de uma mesma sessão. Os residenciais são três casas do fotógrafo Alef Morais e a Casa Sambaqui usa a sessão de Caroline Badran. Os projetos passaram a ser Casa do Ribeirão, Casa Campeche e Casa Lagoa (residencial), e Casa Sambaqui, Apartamento Jurerê e Casa Cacupé (interiores).
- **Página inicial:** a abordagem virou uma frase com uma foto ao lado, e o processo virou uma frase com link. Os três princípios ficam só no Escritório, agora com exemplos dos projetos.
- **Marcação de exemplo:** além do rodapé, cada ficha técnica traz "Projeto de exemplo" e a equipe traz "Equipe de exemplo". Tudo se desliga com `demo.showNotice`.
- **Contato:** "Onde atendemos" e "Depois da mensagem" no lugar de "Onde estamos". Sem número cadastrado, o formulário avisa que é um demo.
- **Botão fixo de WhatsApp:** some enquanto o bloco verde de contato ou o rodapé estão na tela.
- **Revisão final da impeccable:** as lâminas perderam o degradê que simulava volume e viraram verde chapado com o filete de ocre, como o contrato pede ("sem gradiente"). O botão fixo de WhatsApp virou um quadrado verde sem sombra. O link de volta saiu de cima do título do projeto ("Todos os projetos", abaixo do resumo). Em telas mais baixas de desktop, a foto principal recorta a altura para a legenda continuar na primeira tela.

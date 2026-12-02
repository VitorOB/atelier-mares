---
version: 1
slug: "src-pages-home-tsx"
primary_target: "src/pages/Home.tsx"
related_targets: ["src/pages/Projetos.tsx","src/pages/Projeto.tsx"]
---

Scope: site inteiro do Atelier Marés (Início, Projetos, Projeto, Escritório, Processo, Contato). Mode: experience (Início, Projetos, Projeto) / read (Escritório, Processo) / operate (Contato).
Audience: clientes de alto padrão do litoral de SC, no celular, comparando escritórios. Action: ver obras e mandar mensagem pelo WhatsApp com nome, tipo, cidade.
Constraints: conteúdo todo em src/content/siteConfig.ts; projetos e equipe fictícios marcados; sem números como fatos; equipe sem retratos.
Memorable moment: a veneziana abrindo sobre a foto da casa.

## Direction contract

THESIS: "Luz em frestas". A página é uma fachada caiada: paredes de texto alternam com vãos de foto, e as fotos chegam atrás de venezianas que abrem com a rolagem. Recusa a foto em tela cheia com título por cima e a grade de três cartões iguais.
OWN-WORLD: cal #EDEFEC de fundo, verde-veneziana #1F3A31 como tinta e como superfície inteira (lâminas, contato, rodapé), granito #5E615B secundário, ocre #A86F24 só como luz (foco, ativo). Archivo larga e leve nos títulos, Source Serif 4 no texto. Sem raio, sem sombra, sem gradiente; lâminas com filete de luz.
STORY: o visitante vê uma casa pelas frestas, entende que é um escritório do litoral que projeta casa e interior juntos, percorre projetos com ficha técnica, entende o processo e manda mensagem pelo WhatsApp com o formulário ou o botão fixo.
FIRST VIEWPORT: desktop 1440: header 72px; título largo em 2 linhas (até 4.875rem) em 9 colunas, com a linha de apoio e "Ver projetos" nas 3 colunas da direita, alinhados à base do título; abaixo, a foto 12:5 da Casa do Ribeirão com 12 lâminas 72% abertas e a legenda (nome à esquerda, local e ano à direita), tudo dentro dos 900px. Mobile 375: header 56px, título em 3 linhas, apoio, link, foto 4:5 (versão em pé da mesma casa) com 6 lâminas, legenda, WhatsApp fixo 52px.
FORM: direção 3 de 7 da lista própria (cal e veneziana açoriana em chave contemporânea). seed:82f4a776f3723276. Assinatura: veneziana scrubbed (GSAP ScrollTrigger, scaleY), 72% aberta na primeira tela, 30% nos destaques, fica aberta depois de completa; versão leve = fade.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

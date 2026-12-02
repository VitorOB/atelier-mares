# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite + Tailwind CSS + React Router, no padrão dos outros demos do autor (ver ../projeto-08). Deploy na Vercel. Biblioteca de animação escolhida na Parte 2 conforme o efeito de assinatura aprovado.

## Users

Primário: pessoas e casais de alta renda (em geral 35–65 anos) que vão construir ou reformar casa, casa de praia ou apartamento de alto padrão na Grande Florianópolis e litoral catarinense. Chegam pelo Instagram, por indicação ou por busca, quase sempre pelo celular, e comparam dois ou três escritórios antes de mandar mensagem.

Secundário (uso do demo): arquitetos que já têm site e recebem este demo do autor como proposta. Eles avaliam se este site está claramente acima do que têm hoje.

## Product Purpose

Site institucional e portfólio do Atelier Marés Arquitetura, escritório fictício de projetos residenciais e de interiores de alto padrão sediado em Florianópolis. Sucesso: o visitante vê projetos de qualidade nos primeiros segundos, entende como o escritório trabalha e manda uma mensagem pelo WhatsApp já com nome, tipo de projeto e cidade.

Uso real: peça de portfólio do autor (Vitor Otávio) e base que será entregue a um cliente real, com textos, fotos e contato trocados.

## Positioning

Escritório pequeno e autoral do litoral sul, que projeta casa e interior juntos: arquitetura e marcenaria pensadas na mesma prancheta, com atenção à luz, ao vento e ao terreno de encosta e beira-mar.

## Capabilities and Constraints

- Páginas: Início, Projetos (filtro Residencial / Interiores), página de cada projeto, Escritório, Processo, Contato.
- 6 projetos de exemplo (3 residenciais, 3 interiores), cada um com galeria, ficha técnica e texto curto.
- Contato só por WhatsApp: botão fixo discreto e formulário (nome, tipo de projeto, cidade, mensagem) que monta a mensagem.
- Todo o conteúdo editável em src/content/siteConfig.ts. Nenhum texto fixo nos componentes.
- Fotos gratuitas do Unsplash por URL, com texto alternativo em português.
- Sem 3D nem maquetes navegáveis. Um único efeito de assinatura.
- Rodapé: "Site desenvolvido por Vitor Otávio" com link para https://portfolio.vitorotavio.workers.dev

## Brand Commitments

- Nome: Atelier Marés Arquitetura. Sede: Florianópolis, SC (fictícia, escolhida pelo autor).
- Idioma: português do Brasil.
- Sofisticado, atual e sem cara de site feito por IA.

## Evidence on Hand

Nenhuma. Projetos, equipe e textos são fictícios e devem ser marcados como exemplo no siteConfig.ts. Proibido inventar prêmios, publicações, número de clientes, anos de mercado ou qualquer número apresentado como fato.

## Product Principles

1. As obras falam primeiro: foto e projeto antes de qualquer frase sobre o escritório.
2. Nada que pareça vender demais. Um escritório de alto padrão convence pelo silêncio e pela precisão.
3. O caminho até a conversa é curto: em qualquer página, o WhatsApp está a um toque.
4. Fácil de entregar: trocar conteúdo não exige mexer em componente.

## Accessibility & Inclusion

WCAG AA de contraste, foco visível, navegação por teclado, prefers-reduced-motion respeitado (efeito de assinatura cai para versão leve), fluido em celulares fracos.

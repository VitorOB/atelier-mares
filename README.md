# Atelier Marés Arquitetura

Site demonstrativo de um escritório de arquitetura e interiores de alto padrão (fictício). React, TypeScript, Vite, Tailwind CSS e React Router. O conceito e as decisões de design estão em [docs/design.md](docs/design.md).

## Rodar no computador

```bash
npm install
npm run dev       # abre em http://localhost:5173
npm run build     # gera o site final em dist/ (com uma página HTML pronta para cada endereço)
npm run preview   # mostra o resultado do build
```

## Trocar o conteúdo

**Todo o texto do site está em um arquivo só: `src/content/siteConfig.ts`.** Nenhum componente tem texto fixo.

- **Nome, cidade e região:** bloco `business`.
- **Projetos:** lista `projects`. Cada projeto tem título, categoria (`"residencial"` ou `"interiores"`), local, ano, área, escopo, situação, resumo, texto em parágrafos, capa e galeria. O `slug` vira o endereço (`/projetos/casa-do-ribeirao`). Para criar um projeto, copie um bloco inteiro e troque os dados.
- **Projeto da foto de abertura e destaques da página inicial:** `pages.home.heroProject` e `pages.home.featured` (use os `slug`s).
- **Equipe:** lista `team`. A foto é opcional; sem ela, aparece só o nome.
- **Etapas do processo:** lista `steps`.
- **Títulos e descrições do Google e do compartilhamento:** campo `seo` de cada página em `pages`. Nos projetos, `seoDescription`.

> Os projetos, a equipe e as fichas técnicas atuais são **fictícios**. Ao entregar para um cliente real, troque todos e mude `demo.showNotice` para `false`, o que tira o aviso do rodapé.

## Trocar as fotos

Cada foto é criada com `photo(id, largura, altura, textoAlternativo, credito)`:

- **Unsplash:** o `id` é o trecho depois de `photo-` no endereço da imagem (`https://images.unsplash.com/photo-XXXX`). O site pede a foto já no tamanho certo e em WebP.
- **Fotos próprias do cliente:** coloque o arquivo em `public/fotos/` (de preferência em `.webp`, com até 2400 px de largura) e, no lugar de `photo(...)`, escreva o objeto direto:

  ```ts
  { src: "/fotos/casa-praia-fachada.webp", width: 2400, height: 1600, alt: "Fachada da casa vista do jardim", credit: "" }
  ```

- **Largura e altura** só servem para a proporção (pode ser `3` e `2`). Elas reservam o espaço da foto e evitam que a página "pule".
- **Texto alternativo:** descreva o que aparece na foto, em uma frase.
- A **capa** de cada projeto recebe as lâminas de veneziana. Capas horizontais ocupam a largura toda; verticais ficam ao lado do título. `coverMobile` é opcional: uma versão em pé da capa para o celular.

## Trocar o WhatsApp e os contatos

No bloco `business` de `src/content/siteConfig.ts`:

```ts
whatsapp: "5548999999999",                   // só números, com 55 e DDD
email: "contato@escritorio.com.br",          // vazio = não aparece
instagram: "https://instagram.com/escritorio",
instagramHandle: "@escritorio",
```

Com `whatsapp` vazio, o botão abre o WhatsApp para a pessoa escolher o contato. As mensagens prontas ficam em `whatsappMessages` e `contactForm.template`.

## Publicar na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel, clique em **Add New → Project** e importe o repositório. A Vercel reconhece o Vite sozinha (build `npm run build`, pasta `dist`).
3. Depois de publicar, troque `site.url` em `siteConfig.ts` pelo endereço final (sem barra no fim) e publique de novo. Esse endereço vai para o Google, o sitemap e o compartilhamento.

O `vercel.json` já cuida de endereços sem `.html` e do cache dos arquivos.

## Movimento e desempenho

- O efeito de assinatura (lâminas de veneziana que abrem com a rolagem) usa GSAP com ScrollTrigger. A rolagem suave usa Lenis, só no computador com mouse.
- As duas bibliotecas só são baixadas depois da primeira pintura.
- Com "reduzir movimento" ligado, em aparelhos fracos ou no modo economia de dados, o site não mostra lâminas: as fotos só esmaecem ao entrar na tela.

---

Site desenvolvido por [Vitor Otávio](https://portfolio.vitorotavio.workers.dev).

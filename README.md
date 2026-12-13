# Pousada Mundo Verde — Trancoso, Bahia

Site oficial da **Pousada Mundo Verde** (Trancoso, Bahia), construído com **Next.js 16**, **React 19**, **Tailwind CSS 4** e **GSAP**.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build e verificação de produção

```bash
npm run lint
npm run build
npm run start
```

## Deploy na Vercel

1. Conecte o repositório no painel da Vercel (ou execute `vercel --prod` na raiz do projeto).
2. A pasta local `MATERIAIS/` está ignorada em `.gitignore` e `.vercelignore` para manter o deploy leve.
3. Antes de ativar o domínio final, revise `siteUrl`, `companyEmail` e `dpoEmail` em `lib/data.ts` e `public/llms.txt` caso deseje alterar o domínio ou e-mails institucionais.

## Estrutura principal

- `lib/data.ts` — Dados oficiais da pousada, acomodações, galeria, avaliações, FAQ e WhatsApp.
- `app/layout.tsx` — Metadata, OpenGraph, fontes e Schema.org (`LodgingBusiness`, `WebSite`, `FAQPage`).
- `app/robots.ts` & `app/sitemap.ts` — Regras de indexação e sitemap dinâmico.
- `public/llms.txt` — Resumo estruturado para buscadores e assistentes de IA.
- `next.config.ts` — Headers de segurança HTTP (CSP, HSTS, X-Frame-Options, nosniff, Permissions-Policy, COOP) e otimização de imagens.

## Licença

O código-fonte deste projeto está licenciado sob a licença MIT. Consulte o arquivo LICENSE para mais detalhes.

O nome Pousada Mundo Verde, o logotipo, as fotos, os vídeos, os textos, as avaliações, os dados de contato e os demais materiais da marca não fazem parte dessa licença. Todos os direitos sobre esses materiais ficam reservados aos seus respectivos donos, e o uso deles exige autorização prévia.

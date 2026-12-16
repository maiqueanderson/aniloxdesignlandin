# Anilox Design — site oficial

Site da Anilox Design (agência de marketing digital e design gráfico, Lauro de Freitas/BA), publicado em https://www.aniloxdesign.com.br pela Vercel a partir deste repositório (`main` = produção).

## Stack

- Next.js (App Router, páginas estáticas/SSG) + TypeScript + Tailwind CSS 4
- GSAP + ScrollTrigger + Lenis (animações de rolagem: hero com máscara tipográfica, cortina pinada, reveals por linha, faixa tipográfica com scrub, títulos verticais)
- Fontes Outfit (display) + Inter (texto) via `next/font`

## Estrutura

- `src/app/page.tsx` — home (componente `src/components/Site.tsx`)
- Páginas locais de SEO: `/agencia-de-marketing-digital-lauro-de-freitas`, `/gestao-de-redes-sociais-lauro-de-freitas`, `/marketing-digital-salvador`
- `src/app/sitemap.ts` / `src/app/robots.ts` — SEO técnico
- Schema JSON-LD (ProfessionalService + FAQPage) em `layout.tsx` e nas páginas

## Desenvolvimento

```bash
npm install
npm run dev
npm run build
```

## Publicação

Push na `main` publica em produção na Vercel. Mudanças grandes vão primeiro numa branch (ex.: `novo-site-2027`), que gera um preview da Vercel para aprovação antes do merge.

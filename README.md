# Portfólio — Willian Rafael

Portfólio pessoal de Willian Rafael, desenvolvedor front-end em Nova Odessa, SP.
Publicado em https://wiiur.github.io/Portf-lio-/

## Stack

- React 19 (Create React App) com CSS Modules e tokens de design em `src/index.css`
- GSAP + ScrollTrigger para animação (`src/hooks/useReveal.js`, `useMagnetic.js`),
  sempre respeitando `prefers-reduced-motion`
- Conteúdo centralizado em `src/data/portfolio.js` — editar lá atualiza o site

## Rodando localmente

```bash
npm install
npm start        # desenvolvimento
npm test         # testes
npm run build    # build de produção em build/
```

## Deploy

GitHub Pages, a partir da branch `gh-pages`:

```bash
npm run deploy   # build + publica em gh-pages
```

## Histórico

- `docs/AUDIT-2026-12-15.md` — auditoria que motivou o redesign de dezembro/2026
- `docs/screenshots-2026-12-15/` — antes/depois (desktop 1440px e mobile 390px)

# cv

Portfólio e currículo online de Vinícius Manara Martins, em React + Vite + TypeScript.

Site: https://vinimartins.github.io/cv/

## Desenvolvimento

```
npm ci
npm run dev
```

Checagens: `npm run lint`, `npm test`, `npm run build`.

## Publicação

- Cada PR para `main` mergeia sozinho quando o CI passa (auto-merge).
- Cada merge na `main` publica o site no GitHub Pages (workflow `Deploy Pages`).
- As métricas do AEEPET são sincronizadas todo dia a partir do repositório privado do sistema.

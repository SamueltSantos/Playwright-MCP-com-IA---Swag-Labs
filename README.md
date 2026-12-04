# Playwright MCP - Swag Labs

Projeto de testes automatizados end-to-end com Playwright para o Swag Labs.

## Requisitos

- Node.js 22
- npm

## Instalacao

```bash
npm ci
npx playwright install --with-deps chromium
```

## Executar os testes

```bash
npm run test:chromium
```

Para executar todos os projetos configurados:

```bash
npm test
```

Para visualizar o relatorio HTML:

```bash
npm run show-report
```

## GitHub Actions

O workflow `.github/workflows/playwright.yml` executa os testes no Chromium em:

- push para `main` ou `develop`;
- pull request para `main`;
- acionamento manual pela aba Actions.

Relatorios e artefatos de falha sao enviados como artefatos do GitHub Actions.

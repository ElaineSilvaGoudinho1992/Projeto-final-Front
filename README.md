# Gerador de Senhas - Frontend

Interface web para gerar senhas e visualizar historico recente com um layout moderno.

## Visao geral

- Gera senhas com tamanho configuravel
- Exibe senha atual e status
- Lista historico das ultimas geracoes

## Stack

| Tecnologia | Versao |
| --- | --- |
| Node.js | 20 (node:20-alpine) |
| React | 19.2.6 |
| Vite | 8.0.12 |
| ESLint | 10.3.0 |

## Como rodar

### Docker (recomendado)

No diretorio raiz do repositorio:

docker compose up --build

Frontend: http://localhost:5173
Backend: http://localhost:3000

### Local

cd front-gerador-senha
npm install
npm run dev

## API

O frontend consome a API em http://localhost:3000.
Se o backend estiver em outro host/porta, ajuste o endereco em src/App.jsx.

## Scripts

- npm run dev: ambiente local com HMR
- npm run build: build de producao
- npm run preview: preview do build
- npm run lint: lint do projeto

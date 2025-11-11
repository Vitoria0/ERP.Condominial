# ERP Modular para Gestão Condominial

Este repositório contém um monorepo com Frontend em Angular 17+ (SSR, Apollo, JWT) e Backend em .NET 8 (ASP.NET Core, GraphQL HotChocolate, EF Core, PostgreSQL), além de Docker e CI/CD.

## Estrutura

```
/erp-condominial
├── backend-dotnet/
│   ├── PagueVeloz.ERP.Api/
│   └── PagueVeloz.ERP.Tests/
└── frontend-angular/
```

## Requisitos

- Node 20+ / npm 10+
- .NET 8 SDK
- Docker e docker-compose

## Executando com Docker

1. Copie o `.env.example` para `.env` se desejar sobrescrever variáveis.
2. Rode:

```bash
docker compose up --build
```

Serviços:

- Backend GraphQL: http://localhost:4000/graphql
- Frontend (SSR via Nginx): http://localhost:4200
- Postgres: localhost:5432 (db: erpdb, user: erp, password: erp_password)

## Desenvolvimento local

Backend:

```bash
cd backend-dotnet/PagueVeloz.ERP.Api
dotnet restore
dotnet ef database update
dotnet run
```

Frontend:

```bash
cd frontend-angular
npm install
npm run dev:ssr
```

## Testes

Backend (xUnit):

```bash
cd backend-dotnet/PagueVeloz.ERP.Tests
dotnet test
```

Frontend (Jest + Cypress):

```bash
cd frontend-angular
npm run test
npm run e2e
```

## Scripts úteis

Backend:

- `dotnet ef migrations add <Nome>`
- `dotnet ef database update`

Frontend:

- `npm run dev:ssr` (SSR dev)
- `npm run build:ssr` (build SSR)
- `npm run serve:ssr` (rodar SSR build)

## Licença

MIT. Veja LICENSE.

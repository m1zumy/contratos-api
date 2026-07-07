# Contratos API

API REST em **Fastify + TypeScript**, consultando **PostgreSQL via Supabase**, criada para substituir uma API legada em **Google Apps Script** que lia dados diretamente de uma planilha Google Sheets.

> Este repositório é também um projeto de estudo: a migração está sendo feita passo a passo para aprender Fastify, TypeScript, APIs REST, PostgreSQL e Supabase na prática.

## Contexto

A API original rodava como um Web App do Google Apps Script (`doGet`), lendo uma planilha inteira, filtrando os dados em memória e agrupando linhas em contratos. Os dados já foram migrados para uma tabela PostgreSQL (`Contratos`) no Supabase. O objetivo desta API é manter o mesmo comportamento e formato de resposta da versão antiga, mas consultando o banco diretamente em vez de escanear uma planilha.

## Stack

- [Fastify](https://fastify.dev/) — servidor HTTP
- [TypeScript](https://www.typescriptlang.org/)
- [Supabase](https://supabase.com/) (`@supabase/supabase-js`) — acesso ao PostgreSQL
- [Zod](https://zod.dev/) — validação de dados
- [dotenv](https://github.com/motdotla/dotenv) — variáveis de ambiente
- Deploy planejado no [Railway](https://railway.app/)

## Status

Projeto em desenvolvimento inicial. Progresso até agora:

- [x] Estrutura de pastas (`routes`, `controllers`, `services`, `repositories`, `plugins`, `config`)
- [x] Servidor Fastify subindo (`src/server.ts`)
- [x] Variáveis de ambiente (`.env`, `.gitignore`)
- [x] Conexão com Supabase validada
- [ ] Repository de contratos
- [ ] Service (filtros, agrupamento, formatação — regras herdadas do Apps Script)
- [ ] Rota `GET /contratos` com validação (Zod) e autenticação por API key
- [ ] Tratamento de erros padronizado
- [ ] Deploy no Railway

## Rodando localmente

1. Clone o repositório e instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo de exemplo de variáveis de ambiente e preencha com suas credenciais do Supabase:

   ```bash
   cp .env.example .env
   ```

   Variáveis necessárias:

   | Variável | Descrição |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Chave publicável (uso client-side, não usada pelo backend) |
   | `SUPABASE_SERVICE_ROLE_KEY` | Chave `service_role` — acesso total ao banco, **nunca commitar ou expor** |
   | `PORT` | Porta em que o servidor vai escutar (ex: `3000`) |

3. Suba o servidor em modo desenvolvimento:

   ```bash
   npx tsx src/server.ts
   ```

## Estrutura de pastas

```
src/
  config/         # leitura/validação de variáveis de ambiente
  plugins/         # conexões externas (Supabase, etc.)
  routes/          # definição das rotas HTTP
  controllers/      # tradução requisição HTTP <-> service
  services/         # regras de negócio (filtros, agrupamento, formatação)
  repositories/      # acesso direto ao banco de dados
  server.ts         # ponto de entrada, cria e inicia o Fastify
```

# UnisoBarber

Sistema de agendamento para barbearia com dois fluxos: cliente e barbeiro/admin. O projeto funciona com dados mockados, sem banco de dados, e já está organizado em frontend e backend.

## Como rodar o projeto

### Backend

1. `cd backend`
2. `cp .env.example .env` (opcional para ajustar porta)
3. `npm install`
4. `npm run dev`

A API sobe em `http://localhost:3333/api`.

### Frontend

1. `cd frontend`
2. `cp .env.example .env` (opcional para ajustar URL da API)
3. `npm install`
4. `npm run dev`

O app abre em `http://localhost:5173`.

## Credenciais do painel

- Email: `admin@unisobarber.com`
- Senha: `123456`

## Estrutura de pastas

```
/frontend
  /src
    /components
    /pages
    /routes
    /services
    /types
    /data
    /hooks
    /utils
    /styles

/backend
  /src
    /config
    /controllers
    /routes
    /services
    /data
    /types
    /utils
    app.ts
    server.ts
```

## Observações

- Não há banco de dados. Os dados são mantidos em memória no backend.
- As personalizações do app ficam salvas na API enquanto o backend estiver rodando.
- O frontend consome todas as rotas descritas no desafio.


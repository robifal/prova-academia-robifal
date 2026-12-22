# Academia: studios e suas aulas

Prova prática de recuperação de Programação Web II. Node, Express, EJS e Prisma com SQLite.

## Como rodar

```bash
npm install
npx prisma migrate deploy
node server.js
```

Abra http://localhost:3000/aulas. Não precisa de `.env`: o caminho do banco está no `prisma/schema.prisma`.

## Testes

```bash
npm test
```

Testam os services com repositories falsos (sem banco) e a validação da data.

## Camadas

`rota -> validação -> controller -> service -> repository -> banco`

- **middlewares:** formato e campos obrigatórios (400)
- **controllers:** leem o `req` e respondem no `res`
- **services:** regras de negócio (404, 409, 422)
- **repositories:** único lugar que usa o Prisma
- **routes/index.js:** monta tudo com injeção de dependências

## Rotas

| Método | Caminho | Status |
|---|---|---|
| GET | `/` | redireciona para `/aulas` |
| GET | `/aulas` | página HTML |
| POST | `/api/studios` | 201, 400 |
| GET | `/api/studios` | 200 |
| POST | `/api/aulas` | 201, 400, 404 |
| GET | `/api/aulas` | 200 |
| POST | `/api/alunos` | 201, 400, 409 |
| POST | `/api/matriculas` | 201, 400, 404, 409, 422 |
| GET | `/api/aulas/:id/alunos` | 200, 404 |

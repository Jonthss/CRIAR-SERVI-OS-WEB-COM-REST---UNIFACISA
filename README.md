# Projeto UniAcesso — Aplicação Full Stack (Node.js, React e MySQL)

Aplicação web completa para **cadastro e login de usuários**, desenvolvida na **UNIFACISA**, cobrindo configuração do ambiente, arquitetura em camadas no back-end, autenticação com JWT e `bcrypt`, persistência em MySQL via Docker e interface em React com TypeScript e Vite.

---

## Tecnologias e Ferramentas

* **Back-end:** Node.js (linha 26.x LTS), Express, CORS, `jsonwebtoken` (JWT), `bcrypt`, `mysql2`
* **Banco de dados:** MySQL em container Docker (`docker-compose.yml`, volume persistente e script `init.sql`)
* **Front-end:** React, TypeScript, Vite e React Router
* **Testes de API:** Postman / Thunder Client

---

## Arquitetura e Estrutura de Pastas

O back-end é organizado em camadas para separar responsabilidades (`routes` → `controllers` → `repositories` → `models`, além de `middlewares` e `database`), evitando misturar regras HTTP, validação, acesso a dados e formato das entidades:

```text
projeto-fullstack/
├── .github/
│   └── copilot-instructions.md
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── .gitignore
│   └── src/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── repositories/
│       ├── routes/
│       └── database/
├── database/
│   └── init.sql
├── frontend/
│   └── ... (React + TypeScript + Vite)
├── docker-compose.yml
└── README.md
```

---

## Configuração do Ambiente

### 1. Variáveis de ambiente

Crie o arquivo `backend/.env` (ignorado pelo Git via `.gitignore`) com as configurações do servidor, token e banco de dados:

```env
PORT=3000
JWT_SECRET=sua-chave-secreta-aqui

DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=app
DB_PASSWORD=sua-senha-do-banco
DB_NAME=fullstack_db
```

Crie também o arquivo `frontend/.env` para informar a URL da API ao front-end:

```env
VITE_API_URL=http://localhost:3000
```

### 2. Banco de dados com Docker

Na raiz do projeto (`projeto-fullstack/`), suba o container do MySQL com o Docker Compose:

```bash
docker compose up -d
```

Comandos úteis do dia a dia:

```bash
docker compose ps
docker compose logs -f mysql
docker compose stop
docker compose down
# Apenas quando quiser apagar o volume e recriar do zero:
# docker compose down -v
```

---

## Como Executar o Projeto

### Back-end

Entre na pasta `backend`, instale as dependências e inicie o servidor em modo de desenvolvimento:

```bash
cd backend
npm install
npm run dev
```

O servidor inicia por padrão em `http://localhost:3000`.

### Front-end

Em outro terminal, a partir da raiz do projeto, entre na pasta `frontend`, instale as dependências e rode o Vite:

```bash
cd frontend
npm install
npm run dev
```

A aplicação front-end abre por padrão em `http://localhost:5173`.

---

## Rotas e Funcionalidades da API

* `GET /aluno` e `GET /aluno/:matricula` — Rotas iniciais de teste do servidor
* `POST /usuarios` — Cadastra usuário (valida campos obrigatórios, gera hash da senha com `bcrypt`, remove máscara do CPF e retorna `201 Created` sem o campo `senhaHash`; retorna `409 Conflict` se o e-mail já existir)
* `GET /usuarios` — Lista os usuários cadastrados (`200 OK`, sem expor `senhaHash`)
* `GET /usuarios/:id` — Busca usuário por ID (`200 OK` ou `404 Not Found`)
* `PUT /usuarios/:id` — Atualiza dados do usuário (`200 OK`, `404 Not Found` ou `409 Conflict`)
* `DELETE /usuarios/:id` — Remove usuário (`204 No Content` ou `404 Not Found`)
* `POST /auth/login` — Autentica com `email` e `senha`, retornando `200 OK` com `{ "token": "..." }` ou `401 Unauthorized` (`"Credenciais inválidas"`)

---

## Segurança e Boas Práticas

* Senhas armazenadas com `bcrypt` e omitidas na serialização JSON via `toJSON()` no model `Usuario`
* Mesma resposta `401` (`"Credenciais inválidas"`) para e-mail inexistente ou senha incorreta, evitando enumeração de usuários
* Queries parametrizadas (`?`) no `mysql2` para prevenir SQL Injection
* `.env` e `node_modules/` fora do versionamento no `.gitignore`
* CORS configurado para a origem do front-end (`http://localhost:5173`)

---

## Autor

**Jonathas Oliveira** — UNIFACISA

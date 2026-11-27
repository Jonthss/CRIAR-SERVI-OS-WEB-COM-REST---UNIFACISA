# Projeto UniAcesso — Aplicação Full Stack (Node.js, React e MySQL)

Aplicação web completa para **cadastro e login de utilizadores**, desenvolvida no âmbito da disciplina da **UNIFACISA**, cobrindo desde a configuração do ambiente e arquitectura em camadas até persistência em MySQL via Docker e interface em React com TypeScript[cite: 7, 14, 19, 62].

---

## Tecnologias e Ferramentas

* **Back-end:** Node.js (linha 26.x LTS), Express, CORS, `jsonwebtoken` (JWT), `bcrypt`, `mysql2`[cite: 7, 8, 14]
* **Base de dados:** MySQL em container Docker (`docker-compose.yml`, volume persistente e script de inicialização `init.sql`)[cite: 7, 46, 58]
* **Front-end:** React, TypeScript, Vite e React Router[cite: 7, 64, 78]
* **Testes de API:** Postman / Thunder Client[cite: 19, 30]

---

## Arquitectura e Estrutura de Pastas

O back-end segue uma divisão em camadas para separar responsabilidades (`routes` → `controllers` → `repositories` → `models`, além de `middlewares` e `database`), evitando que regras de HTTP ou acesso a dados fiquem misturados[cite: 19, 20, 29]:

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

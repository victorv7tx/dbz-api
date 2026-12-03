# 🐲 Dragon Ball Z API

API RESTful desenvolvida em **NestJS** com **TypeORM** e **SQLite**, autenticacao via **JWT**, documentação interativa com **Swagger** e um painel web em HTML/CSS (`public/index.html`) para visualização e testes rápidos.

## 🎯 Motivação

O projeto nasceu com o objetivo de aplicar conceitos fundamentais de desenvolvimento backend — como arquitetura modular, persistência relacional, autenticação e documentação de API — utilizando um tema envolvente. O universo de **Dragon Ball Z** facilita a modelagem de entidades e relacionamentos do domínio, especialmente a relação **1:N entre Personagens (`Character`) e Transformações (`Transformation`)**, onde um personagem pode possuir várias transformações associadas.

## 🛠️ Tecnologias Utilizadas

* **NestJS** — Estrutura modular da aplicação e injeção de dependências
* **TypeORM + SQLite (`better-sqlite3`)** — Mapeamento objeto-relacional e persistência local
* **JWT + bcrypt** — Autenticação por token e hash seguro de senhas
* **class-validator / class-transformer** — Validação de dados de entrada nos DTOs
* **Swagger (`@nestjs/swagger`)** — Documentação interativa dos endpoints
* **HTML / CSS / JavaScript** — Interface web servida em `public/index.html`

## ✨ Principais Funcionalidades

* **Seed automático de dados:** ao iniciar a aplicação com o banco vazio, popula automaticamente os 6 personagens iniciais do universo DBZ.
* **Relacionamento 1:N:** cada personagem (`Character`) pode ter múltiplas transformações (`Transformation`) vinculadas.
* **Autenticação JWT:** cadastro e login de utilizadores com proteção nas rotas de escrita/remoção.
* **Documentação Swagger:** disponível em `/api/docs` após iniciar o servidor.
* **Painel web:** disponível em `/` (`public/index.html`) com visual temático e ações rápidas pela interface.

## 🚀 Como Executar o Projeto

1. **Instale as dependências:**
   ```bash
   npm install
  
  
   Execute a aplicação em modo de desenvolvimento:

Bash
npm run start:dev

Acesse:

Painel web: http://localhost:3000

Swagger UI: http://localhost:3000/api/docs

🔌 Principais Rotas
POST /auth/register — Cadastra um novo utilizador

POST /auth/login — Autentica e retorna o access_token JWT

GET /characters — Lista os personagens e suas transformações

GET /characters/:id — Busca um personagem específico por ID

POST /characters — Cria um novo personagem (requer JWT)

DELETE /characters/:id — Remove um personagem por ID (requer JWT)

GET /transformations — Lista as transformações

POST /transformations — Cria uma transformação vinculada a um personagem (requer JWT)

📄 Documentação e Material de Apoio (PDF)
Caso queiras consultar ou baixar os documentos de apoio diretamente pelo repositório:

📘 * 📘 [Roteiro de Apresentação (PDF)](./Roteiro_apresentacao_DBZ.pdf) (PDF)

📄 Documentação em PDF


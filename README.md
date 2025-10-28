# Biblioteca API - NestJS + Prisma + MySQL

Este projeto implementa uma API REST para gerenciamento de uma biblioteca, conforme as especificações do trabalho final.

## Tecnologias Utilizadas

*   **NestJS**: Framework para aplicações Node.js eficientes e escaláveis.
*   **Prisma**: ORM para acesso ao banco de dados.
*   **MySQL**: Banco de dados relacional.
*   **JWT**: Autenticação e Autorização.

## Pré-requisitos

*   Node.js (versão 18+)
*   npm ou yarn
*   MySQL (versão 8+)
*   Git

## Configuração do Projeto

1.  **Clone o repositório:**
    \`\`\`bash
    git clone [LINK_DO_REPOSITORIO]
    cd biblioteca-api-manus
    \`\`\`

2.  **Instale as dependências:**
    \`\`\`bash
    npm install
    \`\`\`

3.  **Configure o Banco de Dados:**
    Crie um arquivo `.env` na raiz do projeto e configure a URL de conexão com o seu banco de dados MySQL.

    **.env**
    \`\`\`
    DATABASE_URL="mysql://user:password@localhost:3306/biblioteca_db"
    JWT_SECRET="SEGREDO_MUITO_SECRETO"
    \`\`\`
    *Substitua `user`, `password` e `biblioteca_db` pelos seus dados.*

4.  **Execute as Migrações do Prisma:**
    Este comando criará as tabelas no seu banco de dados e gerará o cliente Prisma.

    \`\`\`bash
    npx prisma migrate dev --name init
    \`\`\`

5.  **Popule o Banco de Dados (Seed):**
    Este comando criará um usuário administrador padrão e alguns livros.

    *   **Usuário Admin:** `email: admin@biblioteca.com`, `senha: admin123`

    \`\`\`bash
    npm run seed
    \`\`\`

## Execução da Aplicação

\`\`\`bash
npm run start:dev
\`\`\`

A API estará disponível em `http://localhost:3000`.

## Rotas da API

### Autenticação e Usuários

| Método | Rota | Descrição | Proteção |
| :--- | :--- | :--- | :--- |
| `POST` | `/users/register` | Cria um novo usuário (padrão: `STUDENT`). | Nenhuma |
| `POST` | `/auth/login` | Realiza login e retorna um token JWT. | Nenhuma |

### Livros (Books)

| Método | Rota | Descrição | Papéis Necessários |
| :--- | :--- | :--- | :--- |
| `POST` | `/books` | Cria um novo livro. | `ADMIN`, `COORDINATOR` |
| `GET` | `/books` | Lista todos os livros. | Todos |
| `GET` | `/books/:id` | Busca um livro por ID. | Todos |
| `PATCH` | `/books/:id` | Atualiza um livro. | `ADMIN`, `COORDINATOR` |
| `DELETE` | `/books/:id` | Remove um livro. | `ADMIN`, `COORDINATOR` |

### Empréstimos (Loans)

| Método | Rota | Descrição | Papéis Necessários |
| :--- | :--- | :--- | :--- |
| `POST` | `/loans/borrow` | Empresta um livro (requer `bookId` no body). | Todos |
| `PATCH` | `/loans/return/:bookId` | Devolve um livro. | Todos |
| `GET` | `/loans/active` | Lista empréstimos ativos. | `ADMIN`, `COORDINATOR` |

## Collection do Postman

A collection do Postman será fornecida na raiz do repositório para facilitar os testes.
*   Variável de ambiente `{{base_url}}`: `http://localhost:3000`
*   Variável de ambiente `{{jwt}}`: Armazenará o token JWT após o login.

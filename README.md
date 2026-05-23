# 📝 Blog Project

Este projeto é um sistema de blog funcional desenvolvido com foco na aplicação prática de conceitos modernos de desenvolvimento Web.

---

### 🖋️ Palavras do Autor

> "Este projeto prioriza a **praticidade e a aplicação técnica**. O objetivo principal foi consolidar conhecimentos obtidos em cursos e estudos independentes, utilizando um desafio pessoal de desenvolvimento em menos de **24 horas (1 dia)**."

---

## 🚀 Tecnologias Utilizadas

O projeto utiliza uma stack robusta e moderna:

*   **Framework:** [Next.js 15+](https://nextjs.org/) (App Router)
*   **Interface:** [React 19](https://react.dev/)
*   **ORM:** [Prisma](https://www.prisma.io/)
*   **Database:** [PostgreSQL](https://www.postgresql.org/) (via Docker)
*   **Autenticação:** Estratégia baseada em Tokens com [Jose](https://github.com/panva/jose) e [Bcryptjs](https://github.com/dcodeIO/bcrypt.js)
*   **Estilização:** CSS Modules (Foco em escopo local e performance)
*   **Infraestrutura:** Docker & Docker Compose

## ✨ Funcionalidades

- 🔐 **Autenticação Completa:** Fluxo de Registro, Login e Logout.
- 📬 **Gestão de Posts:** Criação de conteúdos com upload de imagens.
- 📑 **Feed de Notícias:** Visualização dinâmica dos posts cadastrados.
- 🔍 **Detalhes do Post:** Visualização expandida de cada publicação.
- 📱 **Layout Modular:** Componentização avançada para reaproveitamento de código.

## 🛠️ Como Iniciar o Projeto

### Pré-requisitos

Certifique-se de ter instalado:
- **Node.js** (LTS recomendado)
- **Docker** & **Docker Compose**

### Execução Local

1.  **Clone e Instale:**
    ```bash
    git clone <url-do-repositorio>
    cd blog
    npm install
    ```

2.  **Configuração de Ambiente:**
    Crie um arquivo `.env` na raiz:
    ```env
    DATABASE_URL="postgresql://postgres@localhost:5432/blog?schema=public"
    JWT_SECRET="sua_chave_secreta_aqui"
    ```

3.  **Suba o Banco de Dados:**
    ```bash
    docker-compose up -d
    ```

4.  **Sincronize o Banco (Prisma):**
    ```bash
    npx prisma migrate dev
    ```

5.  **Inicie o App:**
    ```bash
    npm run dev
    ```

Acesse em: `http://localhost:3000`

## 🗄️ Gerenciamento de Dados

Para explorar os dados salvos no banco de forma visual, utilize o **Prisma Studio**:
```bash
npx prisma studio
```

---
*Desenvolvido com foco em fundamentos de arquitetura e performance.*

# GlowMatch

Este repositório contém o código-fonte para o projeto GlowMatch. Aqui você encontrará instruções detalhadas sobre como rodar o projeto tanto com Docker quanto localmente.

<details>
<summary>Passos para rodar com Docker</summary>

### Requisitos

Antes de iniciar, certifique-se de que os seguintes requisitos estão instalados em sua máquina (computador):

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

### Passos para Executar

1. **Clone o repositório:**

```sh
git clone git@github.com:webacademyufam/hands-on-t4-03-glowmatch.git
cd hands-on-t4-03-glowmatch
code .
```

2. **Configure as variáveis de ambiente:**

Copie o arquivo de ambiente de exemplo (.env.example) para um novo arquivo .env e ajuste os valores conforme necessário.

3. **Build e execução dos containers Docker:**

Execute o seguinte comando para construir e iniciar os containers Docker em segundo plano:

```sh
docker compose up --build -d
```

Após a execução, os serviços estarão disponíveis nas seguintes portas:

- **PostgreSQL:** Porta 5433
- **Backend:** Porta 3333
- **Frontend:** Porta 3000

4. **Acessando os serviços:**

- **PostgreSQL:** Acesse via cliente PostgreSQL em `localhost:5433`
- **Frontend:** Acesse via navegador em [http://localhost:3000](http://localhost:3000)
- **Backend:** Acesse via navegador em [http://localhost:3333/api-docs](http://localhost:3333/api-docs)

5. **Parando os serviços Docker:**

Para parar todos os containers, execute:

```sh
docker compose down
```

6. **Garantindo que o banco de dados esteja com a migração correta**

   - Navegue até a pasta do backend: `cd backend/`
   - Execute as migrações do banco de dados:

     ```sh
     npx prisma db push
     npx prisma generate
     ```

</details>

<details>
<summary>Passos para rodar localmente</summary>

### Requisitos

Para rodar o projeto localmente, você precisará dos seguintes requisitos:

- [Node.js (LTS)](https://nodejs.org/pt)
- NPM (gerenciador de pacotes do Node)
- **PostgreSQL**: Você precisa ter o PostgreSQL instalado localmente ou rodando em um container Docker.

  - Se for rodar localmente, instale o [PostgreSQL](https://www.postgresql.org/download/).
  - Se preferir rodar o PostgreSQL em Docker, use o seguinte comando para iniciar o container:

    ```sh
    docker run --name postgres -e POSTGRES_PASSWORD=123456 -p 5433:5432 -d postgres
    ```

    Isso criará um container do PostgreSQL na porta 5433.

### Passos para Executar

1. **Clone o repositório:**

   ```sh
   git clone git@github.com:webacademyufam/hands-on-t4-03-glowmatch.git
   cd hands-on-t4-03-glowmatch
   code .
   ```

2. **Configure as variáveis de ambiente:**

   Copie o arquivo `.env.example` para um novo arquivo `.env` e ajuste os valores conforme necessário, garantindo que as variáveis de banco de dados (`DATABASE_URL`) apontem para sua instância local do PostgreSQL (ou o container).

3. **Instale as dependências:**

   Execute o comando abaixo para instalar as dependências do projeto:

   ```sh
   npm install
   ```

4. **Execute as migrações do banco de dados (Backend):**

   No diretório do backend, execute:

   ```sh
   npx prisma db push
   npx prisma generate
   ```

   Ou, se preferir, pode rodar o script diretamente:

   ```sh
   npm run prisma-push-gen
   ```

5. **Inicie o projeto:**

   - **Backend:** Inicie o servidor do backend com o comando:

     ```sh
     npm run start:dev
     ```

   - **Frontend:** Inicie o servidor de desenvolvimento do frontend:

     ```sh
     npm run dev
     ```

Agora, o projeto estará rodando localmente. Acesse o frontend em [http://localhost:3000](http://localhost:3000) e as APIs em [http://localhost:3333/api-docs](http://localhost:3333/api-docs).

</details>

<details>
<summary>Passos para rodar o banco de dados `Postgress` de forma isolada</summary>

### Requisitos

Os mesmos dos outros passos com docker.

### Passos para Executar

Execute o comando `docker compose -f docker-compose.development.yml up -d`

Você poderá usar o host: [DATABASE_URL="postgresql://user:password@localhost:5432/glowmatch"]

</details>

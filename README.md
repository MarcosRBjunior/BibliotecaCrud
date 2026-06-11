# API REST de Livros e Autores

Projeto de API REST desenvolvido com Node.js, Express e MongoDB/Mongoose para cadastrar, listar, atualizar e remover autores e livros.

## Sobre o projeto

Esta API foi criada para praticar a estrutura de um backend em Node com separacao por camadas:

- `server.js` inicia a aplicacao.
- `src/app.js` configura o Express e a conexao com o banco.
- `src/routes/` centraliza as rotas.
- `src/controllers/` contem a logica das operacoes.
- `src/models/` define os schemas do MongoDB.
- `src/config/dbConnect.js` faz a conexao com o banco de dados.

O projeto trabalha com dois recursos principais:

- Autores
- Livros

No cadastro de livro, o autor e associado ao registro usando o schema de autor.

## Tecnologias

- Node.js
- Express
- MongoDB
- Mongoose
- dotenv
- nodemon

## Requisitos

- Node.js instalado
- MongoDB local ou remoto
- Arquivo `.env` com a variavel de conexao do banco

## Instalacao

1. Instale as dependencias:

```bash
npm install
```

2. Crie o arquivo `.env` na raiz do projeto e adicione a string de conexao:

```env
DB_CONNECTION_STRING=sua_string_de_conexao_mongodb
```

3. Inicie a aplicacao em modo desenvolvimento:

```bash
npm run dev
```

O servidor sobe na porta `3000`.

## Endpoints

### Rota inicial

- `GET /`

Retorna uma mensagem simples de teste da aplicacao.

### Autores

- `GET /autores` - lista todos os autores
- `GET /autores/:id` - busca um autor por ID
- `POST /autores` - cadastra um autor
- `PUT /autores/:id` - atualiza um autor
- `DELETE /autores/:id` - remove um autor

Exemplo de payload para autor:

```json
{
  "nome": "Machado de Assis",
  "nacionalidade": "Brasileira"
}
```

### Livros

- `GET /livros` - lista todos os livros
- `GET /livros/:id` - busca um livro por ID
- `GET /livros/busca?editora=NomeDaEditora` - filtra livros por editora
- `POST /livros` - cadastra um livro
- `PUT /livros/:id` - atualiza um livro
- `DELETE /livros/:id` - remove um livro

Exemplo de payload para livro:

```json
{
  "titulo": "Dom Casmurro",
  "editora": "Editora Exemplo",
  "preco": 49.9,
  "paginas": 256,
  "autor": "id_do_autor"
}
```

## Estrutura do projeto

```bash
.
├── server.js
├── package.json
└── src
    ├── app.js
    ├── config
    │   └── dbConnect.js
    ├── controllers
    │   ├── autorController.js
    │   └── livroController.js
    ├── models
    │   ├── Autor.js
    │   └── Livro.js
    └── routes
        ├── autoresRoutes.js
        ├── index.js
        └── livrosRoutes.js
```

## Observacoes

- O projeto usa `dotenv/config` para carregar as variaveis de ambiente automaticamente.
- O banco e conectado com Mongoose antes de a aplicacao escutar a porta.
- Os dados estao organizados em rotas, controllers e models para facilitar manutencao.


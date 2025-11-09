# Gerenciador de Tarefas e Documentos (Simples)

Projeto simples contendo um frontend estático e um backend em Node.js (Express).
Feito para ser fácil de rodar e entender.

## Requisitos
- Node.js (versão 14+)
- npm (ou yarn)

## Como executar.
1. Abra um terminal na pasta `backend`.
2. Rode:
   ```bash
   npm install
   npm start
   ```
3. Abra `http://localhost:3000` no seu navegador.
O servidor serve o frontend estático e a API (rotas em `/api/*`).

## Estrutura
```
gerenciador_tarefas/
├─ backend/           # servidor Express + API
│  ├─ package.json
│  └─ index.js
├─ frontend/          # arquivos estáticos (HTML, CSS, JS)
│  ├─ index.html
│  ├─ styles.css
│  └─ app.js
├─ diagrams/
│  ├─ CasoDeUso.png
│  └─ DiagramaDeClasses.png
└─ README.md
```

## Rotas principais da API
- `GET /api/tasks` — lista tarefas
- `POST /api/tasks` — cria tarefa `{ title }`
- `PUT /api/tasks/:id` — atualiza tarefa
- `DELETE /api/tasks/:id` — remove tarefa
- `GET /api/docs` — lista documentos
- `POST /api/docs` — cria documento `{ title, content }`
- `PUT /api/docs/:id` — atualiza documento
- `DELETE /api/docs/:id` — remove documento

## Diagrama de Caso de Uso
Arquivo: `CasoDeUso.png` — mostra Ator: Usuário e casos: Gerenciar Tarefas (Criar, Editar, Remover, Listar) e Gerenciar Documentos (Criar, Editar, Remover, Listar).

## Diagrama de Classes
Arquivo: `DiagramaDeClasses.png`

Classes principais do sistema:

- **Task**
  - Atributos:
    - `id` : number
    - `title` : string
    - `completed` : boolean

- **Document**
  - Atributos:
    - `id` : number
    - `title` : string
    - `content` : string

- **Server (API Controllers)**
  - Métodos (operações da API):
    - `createTask()`
    - `updateTask()`
    - `deleteTask()`
    - `getTasks()`
    - `attachDocument()`

Relações:
- Uma **Task** pode ter **0..*** Documents.
- O **Server** gerencia tanto Tasks quanto Documents.

## Observações
- Os dados são mantidos em memória (reiniciar o servidor apaga tudo). Ideal para protótipos.
- Para persistência simples, você pode modificar `index.js` para salvar em um arquivo JSON ou usar uma pequena DB como SQLite.

-- Fim --

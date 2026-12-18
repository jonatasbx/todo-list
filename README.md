# Todo List

App de lista de tarefas organizado por projetos, feito como parte do currículo de JavaScript do [The Odin Project](https://www.theodinproject.com/).

**🔗 Acesse:** [https://jonatasbx.github.io/todo-list/](https://jonatasbx.github.io/todo-list/)


## Funcionalidades

- Criar, selecionar e excluir projetos (o projeto "Geral" é fixo)
- Criar tarefas com título, descrição, data e prioridade
- Ver e editar os detalhes de uma tarefa
- Marcar tarefas como concluídas
- Excluir tarefas
- Cores por prioridade (baixa, média, alta) e datas no formato brasileiro
- Tudo fica salvo no navegador (`localStorage`) e volta ao recarregar a página
- Layout responsivo (uma coluna no celular)

## Tecnologias

- JavaScript (ES Modules, classes)
- HTML e CSS (Grid, Flexbox, variáveis CSS, `<dialog>`)
- [webpack](https://webpack.js.org/) para empacotar o código
- [date-fns](https://date-fns.org/) para formatar datas
- [gh-pages](https://www.npmjs.com/package/gh-pages) para publicar no GitHub Pages

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) instalado.

```bash
git clone https://github.com/jonatasbx/todo-list.git
cd todo-list
npm install
npm run dev
```

Depois, abra `http://localhost:8080` no navegador.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento com recarga automática |
| `npm run build` | gera a pasta `dist/` |
| `npm run deploy` | build de produção e publicação na branch `gh-pages` |

## Arquitetura

```
src/
├── logic/              dados e regras (nunca mexe na tela)
│   ├── todo.js           classe Todo
│   ├── project.js        classe Project
│   ├── projectManager.js o "cérebro": única porta para ler e mudar os dados
│   └── storage.js        grava e lê no localStorage
├── ui/                 tela
│   ├── projectsView.js   desenha a barra lateral e o título (renderAll)
│   ├── todosView.js      desenha a lista de tarefas
│   └── events.js         ouve o usuário, chama a lógica e pede redesenho
├── template.html
├── styles.css
└── index.js            só liga as peças: renderAll() + initEvents()
```

Fluxo de cada ação: **evento → gerenciador (muda e salva) → renderAll (redesenha a partir dos dados)**.

## O que aprendi

- **Separar responsabilidades:** a lógica não sabe nada da tela, e cada arquivo responde a uma pergunta (muda dados? desenha? reage?).
- **Fonte única da verdade:** os dados moram no gerenciador; a tela é só um espelho, redesenhado a cada mudança.
- **Classes e encapsulamento:** getters que devolvem cópias e um módulo com estado privado.
- **Delegação de eventos:** um único ouvinte na lista, com `closest` e `data-id`, para itens que nascem e morrem.
- **Validação em duas camadas:** `required` no HTML e regras na lógica (título vazio, projeto padrão protegido).
- **Persistência:** `JSON.stringify`/`JSON.parse` no `localStorage` e a **reidratação** dos objetos para recuperar os métodos.
- **Datas:** guardar no formato ISO e só formatar na tela, com `parseISO` para evitar o erro de fuso horário.
- **Fluxo de Git:** issue → branch → commits pequenos → pull request, com milestones e labels.
- **webpack:** modo desenvolvimento x produção, source maps e deploy no GitHub Pages.

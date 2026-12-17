// Tela das tarefas: só DESENHA o que o gerenciador tem. Não muda dados, não ouve cliques.
import { getSelectedProject } from "../logic/projectManager.js";

function renderTodos() {
  const list = document.getElementById("todo-list");
  list.replaceChildren(); // limpa e redesenha do zero

  const todos = getSelectedProject().getTodos();

  if (todos.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-message";
    empty.textContent = "Nenhuma tarefa ainda";
    list.appendChild(empty);
    return;
  }

    for (const todo of todos) {
    const item = document.createElement("li");
    item.className = "todo-item";
    item.dataset.id = todo.id;
    item.dataset.priority = todo.priority;
    // H11: ACRESCENTA a classe só se a tarefa estiver feita (não apaga o todo-item)
    item.classList.toggle("completed", todo.completed);

    // H11: a caixinha é um ESPELHO do dado
    const todoComplete = document.createElement("input");
    todoComplete.type = "checkbox";
    todoComplete.className = "todo-check";
    todoComplete.checked = todo.completed;
    todoComplete.setAttribute("aria-label", `Concluir: ${todo.title}`);

    // H10: o título é um BOTÃO (teclado + alvo próprio para abrir a tarefa)
    const title = document.createElement("button");
    title.type = "button";
    title.className = "todo-title";
    title.textContent = todo.title;

    const date = document.createElement("span");
    date.className = "todo-date";
    date.textContent = todo.dueDate || "Sem data";

    item.append(todoComplete, title, date);
    list.appendChild(item);
  }
}

export { renderTodos };

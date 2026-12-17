// Tela das tarefas: só DESENHA o que o gerenciador tem. Não muda dados, não ouve cliques.
import { format, parseISO } from "date-fns"; // sem "./": vem do node_modules
import { getSelectedProject } from "../logic/projectManager.js";

// H13: o dado fica "2026-12-20"; só a TELA mostra "20/12/2026"
function formatDueDate(dueDate) {
  if (!dueDate) return "Sem data";

  // parseISO lê no fuso do usuário (new Date() leria em UTC e mostraria um dia a menos)
  return format(parseISO(dueDate), "dd/MM/yyyy"); // MM = mês, mm = minuto!
}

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
    date.textContent = formatDueDate(todo.dueDate); // H13

    // H12: botão de excluir, com nome para leitores de tela
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "todo-delete";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", `Excluir: ${todo.title}`);

    item.append(todoComplete, title, date, deleteBtn);
    list.appendChild(item);
  }
}

export { renderTodos };

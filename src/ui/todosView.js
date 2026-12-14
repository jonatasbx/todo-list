// Camada de tela: desenha as tarefas do projeto selecionado. Só LÊ a lógica.
import { getSelectedProject } from "../logic/projectManager.js";

function renderTodos() {
  const list = document.querySelector("#todo-list");
  list.replaceChildren();

  const todos = getSelectedProject().getTodos(); // projeto aberto → suas tarefas

  // Etapa 2: estado vazio
  if (todos.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-message";
    empty.textContent = "Nenhuma tarefa ainda";
    list.append(empty);
    return; // tratou o caso especial, sai
  }

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = "todo-item";
    item.dataset.id = todo.id;             // as H10 a H12 vão usar
    item.dataset.priority = todo.priority; // Etapa 3: o CSS escolhe a cor

    const title = document.createElement("span");
    title.className = "todo-title";
    title.textContent = todo.title;

    const date = document.createElement("span");
    date.className = "todo-date";
    date.textContent = todo.dueDate || "Sem data"; // formato brasileiro: H13

    item.append(title, date); // append aceita vários elementos de uma vez
    list.append(item);
  });
}

export { renderTodos };

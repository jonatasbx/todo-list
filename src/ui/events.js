// Camada de eventos: OUVE o usuário, chama a lógica e pede redesenho.
import { renderAll } from "./projectsView.js";
import {
  selectProject,
  createProject,
  addTodo,
  updateTodo,
  getSelectedProject,
  toggleTodo,
} from "../logic/projectManager.js";

// ===== Estado da janela =====
// null = criando; um id = editando essa tarefa. Só a janela usa, por isso mora aqui.
let editingTodoId = null;

// ===== Ferramentas =====
function closeProjectForm() {
  const form = document.getElementById("new-project-form");
  form.hidden = true;
  form.reset();
  document.getElementById("project-error").textContent = "";
}

// Uma porta só para abrir a janela: sem tarefa = criar, com tarefa = editar.
function openTodoDialog(todo) {
  document.getElementById("todo-error").textContent = "";

  if (todo) {
    // caminho inverso da H9: objeto → campos
    document.getElementById("todo-title").value = todo.title;
    document.getElementById("todo-description").value = todo.description;
    document.getElementById("todo-due-date").value = todo.dueDate;
    document.getElementById("todo-priority").value = todo.priority;
    editingTodoId = todo.id;
    document.getElementById("todo-dialog-title").textContent = "Editar tarefa";
  } else {
    document.getElementById("todo-form").reset();
    editingTodoId = null;
    document.getElementById("todo-dialog-title").textContent = "Nova tarefa";
  }

  document.getElementById("todo-dialog").showModal();
}

function closeTodoDialog() {
  document.getElementById("todo-form").reset();
  document.getElementById("todo-error").textContent = "";
  editingTodoId = null;
  document.getElementById("todo-dialog").close();
}

// ===== Trabalho dos sensores (sem addEventListener aqui) =====
function handleNewProject(event) {
  event.preventDefault();

  const project = createProject(document.getElementById("new-project-name").value);
  if (!project) {
    document.getElementById("project-error").textContent = "Dê um nome ao projeto";
    return;
  }

  selectProject(project.id);
  closeProjectForm();
  renderAll();
}

function handleTodoClick(event) {
  const titleButton = event.target.closest(".todo-title");
  if (!titleButton) return; // clicou fora do título: ignora

  const id = titleButton.closest(".todo-item").dataset.id;
  const todo = getSelectedProject().getTodo(id);
  if (!todo) return;

  openTodoDialog(todo);
}

// Antigo handleNewTodo: agora serve para os dois modos.
function handleTodoSubmit(event) {
  event.preventDefault();

  const todoData = {
    title: document.getElementById("todo-title").value,
    description: document.getElementById("todo-description").value,
    dueDate: document.getElementById("todo-due-date").value,
    priority: document.getElementById("todo-priority").value,
  };

  const projectId = getSelectedProject().id;
  const todo = editingTodoId
    ? updateTodo(projectId, editingTodoId, todoData)
    : addTodo(projectId, todoData);

  if (!todo) {
    document.getElementById("todo-error").textContent = "Dê um título à tarefa";
    return;
  }

  closeTodoDialog();
  renderAll();
}

// H11: a caixinha só AVISA; quem muda o dado é a lógica
function handleTodoCheck(event) {
  if (!event.target.matches(".todo-check")) return; // não foi na caixinha: ignora

  const id = event.target.closest(".todo-item").dataset.id;
  toggleTodo(getSelectedProject().id, id);
  renderAll(); // redesenha: caixinha e riscado copiam o dado novo
}

// ===== Instalação dos sensores (uma vez, chamada pelo index.js) =====
function initEvents() {
  // H6: trocar o projeto selecionado
  document.getElementById("project-list").addEventListener("click", (event) => {
    const button = event.target.closest(".project-btn");
    if (!button) return;

    selectProject(button.dataset.id);
    renderAll();
  });

  // H7: projeto
  const projectForm = document.getElementById("new-project-form");

  document.getElementById("new-project-btn").addEventListener("click", () => {
    projectForm.hidden = false;
    document.getElementById("new-project-name").focus();
  });
  document.getElementById("cancel-project-btn").addEventListener("click", closeProjectForm);
  projectForm.addEventListener("submit", handleNewProject);

  // H9 + H10: tarefas
  // arrow function: se passasse openTodoDialog direto, ele receberia o EVENTO como se fosse tarefa
  document.getElementById("new-todo-btn").addEventListener("click", () => openTodoDialog());
  document.getElementById("cancel-todo-btn").addEventListener("click", closeTodoDialog);
  document.getElementById("todo-form").addEventListener("submit", handleTodoSubmit);
  document.getElementById("todo-list").addEventListener("click", handleTodoClick);
  document.getElementById("todo-list").addEventListener("change", handleTodoCheck);
}

export { initEvents };

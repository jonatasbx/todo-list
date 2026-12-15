// Camada de eventos: OUVE o usuário, chama a lógica e pede redesenho.
import { renderAll } from "./projectsView.js";
import { selectProject, createProject, addTodo, getSelectedProject } from "../logic/projectManager.js";

// ===== Ferramentas =====
function closeProjectForm() {
  const form = document.getElementById("new-project-form");
  form.hidden = true;
  form.reset();
  document.getElementById("project-error").textContent = "";
}

function closeTodoDialog() {
  document.getElementById("todo-form").reset();
  document.getElementById("todo-error").textContent = "";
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

function handleNewTodo(event) {
  event.preventDefault();

  // dados puros: a mesma forma que o Todo espera (H2)
  const todoData = {
    title: document.getElementById("todo-title").value,
    description: document.getElementById("todo-description").value,
    dueDate: document.getElementById("todo-due-date").value,
    priority: document.getElementById("todo-priority").value,
  };

  const todo = addTodo(getSelectedProject().id, todoData);
  if (!todo) {
    document.getElementById("todo-error").textContent = "Dê um título à tarefa";
    return;
  }

  closeTodoDialog();
  renderAll(); // o todosView da H8 desenha a tarefa nova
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

  // H9: tarefas
  const todoDialog = document.getElementById("todo-dialog");

  document.getElementById("new-todo-btn").addEventListener("click", () => {
    todoDialog.showModal(); // o foco vai para o primeiro campo sozinho
  });
  document.getElementById("cancel-todo-btn").addEventListener("click", closeTodoDialog);
  document.getElementById("todo-form").addEventListener("submit", handleNewTodo);
}

export { initEvents };

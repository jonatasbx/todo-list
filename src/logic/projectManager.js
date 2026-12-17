// Gerenciador: o CÉREBRO. Único caminho para ler e mudar os dados do app.
import Project from "./project.js";
import Todo from "./todo.js";

// estado privado do módulo: ninguém de fora acessa direto
const projects = [new Project({ name: "Geral" })];
let selectedProjectId = projects[0].id;

function getProjects() {
  return [...projects];
}

function createProject(name) {
  const cleanName = name.trim();
  if (cleanName === "") return null;

  const project = new Project({ name: cleanName });
  projects.push(project);
  return project;
}

function getProject(id) {
  return projects.find((project) => project.id === id);
}

function selectProject(id) {
  if (getProject(id)) {
    selectedProjectId = id;
  }
}

function getSelectedProject() {
  return getProject(selectedProjectId);
}

// regra única para "título válido", usada ao criar e ao editar
function isEmptyTitle(title) {
  return !title || title.trim() === "";
}

function addTodo(projectId, todoData) {
  const project = getProject(projectId);
  if (!project) return null;
  if (isEmptyTitle(todoData.title)) return null;

  const todo = new Todo(todoData); // o constructor já faz o trim do título
  project.addTodo(todo);
  return todo;
}

// H10: editar uma tarefa que já existe
function updateTodo(projectId, todoId, changes) {
  const project = getProject(projectId);
  if (!project) return null;

  const todo = project.getTodo(todoId);
  if (!todo) return null;

  if (isEmptyTitle(changes.title)) return null;

  todo.update(changes); // o update da H2 faz o trim e confere a prioridade
  return todo;
}

// H11: inverter concluída / não concluída
function toggleTodo(projectId, todoId) {
  const project = getProject(projectId);
  if (!project) return null;

  const todo = project.getTodo(todoId);
  if (!todo) return null;

  todo.toggleComplete(); // existe desde a H2
  return todo;
}

// H12: excluir. Acha ANTES de remover, para ter o que devolver.
function deleteTodo(projectId, todoId) {
  const project = getProject(projectId);
  if (!project) return null;

  const todo = project.getTodo(todoId);
  if (!todo) return null;

  project.removeTodo(todoId); // existe desde a H3
  return todo;
}

export {
  getProjects,
  createProject,
  getProject,
  selectProject,
  getSelectedProject,
  addTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
};

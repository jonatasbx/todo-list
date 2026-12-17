// Gerenciador: o CÉREBRO. Único caminho para ler e mudar os dados do app.
import Project from "./project.js";
import Todo from "./todo.js";
import { saveData } from "./storage.js";

// estado privado do módulo: ninguém de fora acessa direto
const projects = [new Project({ name: "Geral" })];
let selectedProjectId = projects[0].id;

// H15: grava o estado atual. Interno (sem export): só o gerenciador decide quando salvar.
function save() {
  saveData({ projects, selectedProjectId });
}

function getProjects() {
  return [...projects];
}

function createProject(name) {
  const cleanName = name.trim();
  if (cleanName === "") return null;

  const project = new Project({ name: cleanName });
  projects.push(project);
  save();
  return project;
}

function getProject(id) {
  return projects.find((project) => project.id === id);
}

function selectProject(id) {
  if (getProject(id)) {
    selectedProjectId = id;
    save();
  }
}

function getSelectedProject() {
  return getProject(selectedProjectId);
}

// H14: o primeiro projeto é o PADRÃO e nunca sai (sempre existe um projeto aberto)
function isDefaultProject(id) {
  return projects[0].id === id;
}

function deleteProject(id) {
  if (isDefaultProject(id)) return null; // invariante: o padrão é protegido

  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return null;

  const project = projects[index];
  projects.splice(index, 1); // const não deixa trocar o array, então remove dentro dele

  // excluiu o projeto aberto? volta para o padrão
  if (selectedProjectId === id) {
    selectedProjectId = projects[0].id;
  }

  save();
  return project; // as tarefas saem junto, porque moram dentro dele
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
  save();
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
  save();
  return todo;
}

// H11: inverter concluída / não concluída
function toggleTodo(projectId, todoId) {
  const project = getProject(projectId);
  if (!project) return null;

  const todo = project.getTodo(todoId);
  if (!todo) return null;

  todo.toggleComplete(); // existe desde a H2
  save();
  return todo;
}

// H12: excluir. Acha ANTES de remover, para ter o que devolver.
function deleteTodo(projectId, todoId) {
  const project = getProject(projectId);
  if (!project) return null;

  const todo = project.getTodo(todoId);
  if (!todo) return null;

  project.removeTodo(todoId); // existe desde a H3
  save();
  return todo;
}

export {
  getProjects,
  createProject,
  getProject,
  selectProject,
  getSelectedProject,
  isDefaultProject,
  deleteProject,
  addTodo,
  updateTodo,
  toggleTodo,
  deleteTodo,
};

// Camada de eventos: OUVE o usuário, chama a lógica e pede redesenho.
import { renderAll } from "./projectsView.js";
import { selectProject, createProject, addTodo, getSelectedProject } from "../logic/projectManager.js";

// Ferramenta: esconde e limpa o formulário
function closeProjectForm() {
  const form = document.getElementById("new-project-form");
  form.hidden = true;
  form.reset();
  document.getElementById("project-error").textContent = "";
}

function closeTodoDialog(){
  const todoForm = document.getElementById("todo-form");
  const todoDialog = document.getElementById("todo-dialog")
  todoForm.reset();
  document.getElementById("todo-error").textContent = "";
  todoDialog.close();
}

// Trabalho do submit: cria, trata erro, seleciona, fecha e redesenha. SEM addEventListener aqui.
function handleNewProject(event) {
  event.preventDefault(); // aqui sim: impede o form de recarregar a página

  const nameInput = document.getElementById("new-project-name");
  const project = createProject(nameInput.value);

  if (!project) { // a lógica respondeu "não criei" → a tela fala com o usuário
    document.getElementById("project-error").textContent = "Dê um nome ao projeto";
    return;
  }

  selectProject(project.id); // o projeto novo já abre selecionado
  closeProjectForm();
  renderAll();
}

function handleNewTodo(event){
  event.preventDefault();

  const project = getSelectedProject()
  addTodo(project, event)
  if (!todo) { // a lógica respondeu "não criei" → a tela fala com o usuário
    document.getElementById("todo-error").textContent = "Dê um nome à tarefa";
    return;
  }
  closeTodoDialog();
  renderAll();
}

function initEvents() {
  // H6: trocar o projeto selecionado
  const projectList = document.getElementById("project-list");
  projectList.addEventListener("click", (event) => {
    const button = event.target.closest(".project-btn");
    if (!button) return;

    selectProject(button.dataset.id);
    renderAll();
  });

  // H7: abrir, cancelar e enviar o formulário
  const newProjectBtn = document.getElementById("new-project-btn");
  const projectForm = document.getElementById("new-project-form");
  const projectCancelBtn = document.getElementById("cancel-project-btn");

  newProjectBtn.addEventListener("click", () => {
    form.hidden = false;
    document.getElementById("new-project-name").focus();
  });

  projectCancelBtn.addEventListener("click", closeProjectForm);
  projectForm.addEventListener("submit", handleNewProject); // um sensor só, instalado uma vez


  //H9: Todos
  const newTodoBtn = document.getElementById("new-todo-btn");
  const todoForm= document.getElementById("todo-form");
  const todoDialog= document.getElementById("todo-dialog");
  const todoCancelBtn = document.getElementById("cancel-todo-btn");

  newTodoBtn.addEventListener("click", () => {
    todoDialog.showModal();
    document.getElementById("todo-title").focus();
  });

  todoCancelBtn.addEventListener("click", closeTodoDialog);
  todoForm.addEventListener("submit", handleNewTodo);
}



export { initEvents };

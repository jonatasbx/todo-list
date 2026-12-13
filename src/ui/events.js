// Camada de eventos: OUVE o usuário, chama a lógica e pede redesenho.
import { renderAll } from "./projectsView.js";
import { selectProject, createProject } from "../logic/projectManager.js";

// Ferramenta: esconde e limpa o formulário
function closeProjectForm() {
  const form = document.getElementById("new-project-form");
  form.hidden = true;
  form.reset();
  document.getElementById("project-error").textContent = "";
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
  const form = document.getElementById("new-project-form");
  const cancelBtn = document.getElementById("cancel-project-btn");

  newProjectBtn.addEventListener("click", () => {
    form.hidden = false;
    document.getElementById("new-project-name").focus();
  });

  cancelBtn.addEventListener("click", closeProjectForm);
  form.addEventListener("submit", handleNewProject); // um sensor só, instalado uma vez
}

export { initEvents };

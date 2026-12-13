// Camada de eventos: OUVE o usuário, chama a lógica e pede redesenho.
import { renderAll } from "./projectsView.js";
import { selectProject } from "../logic/projectManager.js";

// Ferramenta: esconde e limpa o formulário (usada no Cancelar e, na etapa 4, ao criar)
function closeProjectForm() {
  const form = document.getElementById("new-project-form");
  form.hidden = true;
  form.reset(); // limpa todos os campos do formulário
  document.getElementById("project-error").textContent = "";
}

function initEvents() {
  // Sensor da H6: trocar o projeto selecionado
  const projectList = document.getElementById("project-list");
  projectList.addEventListener("click", (event) => {
    const button = event.target.closest(".project-btn");
    if (!button) return;

    selectProject(button.dataset.id);
    renderAll();
  });

  // Sensores da H7: abrir e cancelar o formulário
  const newProjectBtn = document.getElementById("new-project-btn");
  const form = document.getElementById("new-project-form");
  const nameInput = document.getElementById("new-project-name");
  const cancelBtn = document.getElementById("cancel-project-btn");

  newProjectBtn.addEventListener("click", () => {
    form.hidden = false;
    nameInput.focus();
  });

  cancelBtn.addEventListener("click", closeProjectForm); // a função, sem ()
}

export { initEvents };

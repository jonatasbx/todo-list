// Tela dos projetos: só DESENHA o que o gerenciador tem.
import { getProjects, getSelectedProject, isDefaultProject } from "../logic/projectManager.js";
import { renderTodos } from "./todosView.js";

function renderProjects() {
  const list = document.getElementById("project-list");
  list.replaceChildren(); // limpa e redesenha do zero

  const selectedId = getSelectedProject().id;

  for (const project of getProjects()) {
    const item = document.createElement("li");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-btn";
    button.dataset.id = project.id;
    button.textContent = project.name;
    if (project.id === selectedId) {
      button.setAttribute("aria-current", "true");
    }
    item.appendChild(button);

    // H14: o padrão não tem ✕ (a lógica também recusa, mas a tela nem oferece)
    if (!isDefaultProject(project.id)) {
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "project-delete";
      deleteBtn.dataset.id = project.id;
      deleteBtn.textContent = "✕";
      deleteBtn.setAttribute("aria-label", `Excluir projeto: ${project.name}`);
      item.appendChild(deleteBtn);
    }

    list.appendChild(item);
  }
}

function renderProjectTitle() {
  document.getElementById("project-title").textContent = getSelectedProject().name;
}

// redesenha tudo que depende dos dados
function renderAll() {
  renderProjects();
  renderProjectTitle();
  renderTodos();
}

export { renderProjects, renderProjectTitle, renderAll };

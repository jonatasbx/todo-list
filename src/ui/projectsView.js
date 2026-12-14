// Camada de tela: só LÊ a lógica e DESENHA no DOM. Não muda estado.
import { getProjects, getSelectedProject, getProject } from "../logic/projectManager.js"; // ../ porque estamos em src/ui/
import { renderTodos } from "./todosView.js";

function renderProjects() {
  const list = document.querySelector("#project-list");
  list.replaceChildren(); // esvazia a lista antes de desenhar de novo
  const selectedId = getSelectedProject().id;

  getProjects().forEach((project) => {
    const item = document.createElement("li");
    const button = document.createElement("button");

    button.type = "button";
    button.className = "project-btn";
    button.dataset.id = project.id;       // vira data-id="..." no HTML
    button.textContent = project.name;    // textContent: o nome é tratado como texto, nunca como HTML

    if(button.dataset.id === selectedId){
        button.setAttribute("aria-current","true")
    }
    item.append(button);
    list.append(item);
  });
}


function renderProjectTitle() {
  const title = document.getElementById("project-title");
  title.textContent = getSelectedProject().name; // sem a volta pelo getProject
}

//Um unico ponto para redesenhar a tela
function renderAll(){
  renderProjects()
  renderProjectTitle();
  renderTodos();
}

export { renderProjects, renderProjectTitle, renderAll };

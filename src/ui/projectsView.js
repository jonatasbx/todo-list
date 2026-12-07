// Camada de tela: só LÊ a lógica e DESENHA no DOM. Não muda estado.
import { getProjects } from "../logic/projectManager.js"; // ../ porque estamos em src/ui/

function renderProjects() {
  const list = document.querySelector("#project-list");
  list.replaceChildren(); // esvazia a lista antes de desenhar de novo

  getProjects().forEach((project) => {
    const item = document.createElement("li");
    const button = document.createElement("button");

    button.type = "button";
    button.className = "project-btn";
    button.dataset.id = project.id;       // vira data-id="..." no HTML
    button.textContent = project.name;    // textContent: o nome é tratado como texto, nunca como HTML

    item.append(button);
    list.append(item);
  });
}

export { renderProjects };

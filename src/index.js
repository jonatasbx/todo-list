import "./styles.css";
import { renderProjects, renderProjectTitle } from "./ui/projectsView.js";
import { createProject, selectProject, getSelectedProject } from "./logic/projectManager.js"; // TESTE: só para ver vários projetos

createProject("Estudos");
createProject("Casa");

getSelectedProject();
renderProjects();
renderProjectTitle()


const list = document.getElementById("project-list");

list.addEventListener("click", (event)=>{
    const button = event.target.closest(".project-btn");
    if(!button) return;

    const id = button.dataset.id;
    selectProject(id);
    renderProjects();
    renderProjectTitle()
})

import "./styles.css";
import { renderProjects } from "./ui/projectsView.js";
import { createProject, selectProject } from "./logic/projectManager.js"; // TESTE: só para ver vários projetos

console.log("funcionou de novo!");
renderProjects();

const list = document.getElementById("project-list");

list.addEventListener("click", (event)=>{
    const button = event.target.closest(".project-btn");
    if(!button) return;

    const id = button.dataset.id;
    selectProject(id);
    renderProjects()
})

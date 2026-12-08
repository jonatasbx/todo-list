import { renderAll } from "./projectsView.js";
import { createProject, selectProject, getSelectedProject } from "../logic/projectManager.js";

function initEvents(){
createProject("Estudos");
createProject("Casa");

getSelectedProject();
renderAll()


const list = document.getElementById("project-list");

list.addEventListener("click", (event)=>{
    const button = event.target.closest(".project-btn");
    if(!button) return;

    const id = button.dataset.id;
    selectProject(id);
    renderAll();
})
}

export {initEvents}

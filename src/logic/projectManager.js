// .src/logic/projectManager.js
//Porta única da lógica: guarda todos os projetos e é por aqui que tela e storage

import Project from "./project.js"
import Todo from "./todo.js"

let projects = [new Project({name:"Geral"})];

function getProjects(){
    return [...projects]
};

function createProject(name){
    if(!name || name.trim()==="") return null;
    const project = new Project({name: name.trim()});
    projects.push(project)
    return project
};

function getProject(id){
    return projects.find((project)=>project.id === id)
}

export {getProjects, createProject, getProject};





// src/logic/projectManager.js
//Porta única da lógica: guarda todos os projetos e é por aqui que tela e storage

import Project from "./project.js"
import Todo from "./todo.js"

const PROJECTS = [new Project({name:"Geral"})];

let selectedProjectId = PROJECTS[0].id

function getProjects(){
    return [...PROJECTS]
};

function createProject(name){
    if(!name || name.trim()==="") return null;
    const project = new Project({name: name.trim()});
    PROJECTS.push(project)
    return project
};

function getProject(id){
    return PROJECTS.find((project)=>project.id === id)
}

function selectProject(id){
    if(PROJECTS.find((project)=>project.id === id)){
        selectedProjectId = id;
    }
}

function getSelectedProject(){
    return getProject(selectedProjectId)
}


export {getProjects, createProject, getProject, selectProject, getSelectedProject};





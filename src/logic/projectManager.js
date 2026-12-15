// src/logic/projectManager.js
//Porta única da lógica: guarda todos os projetos e é por aqui que tela e storage

import Project from "./project.js"
import Todo from "./todo.js"

const projects = [new Project({name:"Geral"})];

let selectedProjectId = projects[0].id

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

function selectProject(id){
    if(projects.find((project)=>project.id === id)){
        selectedProjectId = id;
    }
}

function getSelectedProject(){
    return getProject(selectedProjectId)
}

// Recebe dados puros (do formulário), cria a tarefa e entrega ao projeto certo
function addTodo(idProjeto,todoData){
    const project = getProject(idProjeto);
    if(!project) return null;

    const title = todoData.title;
    if(!title || title.trim() === "") return null;
    
    const todo = new Todo(todoData);
    project.addTodo(todo);
    return todo;
}


export {getProjects, createProject, getProject, selectProject, getSelectedProject, addTodo};





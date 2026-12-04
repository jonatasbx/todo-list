// .src/logc/projectManager
//Gerenciador de projetos e tarefas, esse é o cerebro da aplicação

import Project from "./project.js"
// import Todo from "todo.js"

let projects = new Project({name:"Geral"});

function getProjects(){
    return projects
};

export {getProjects}





// src/logic/todo.js
// Modelo de tarefa: só dados e regras. Nenhum código de tela aqui

//Valores aceitos para prioridade: o "contrato" entre a logica e a tela
const PRIORITIES =["baixa","media","alta"];
const DEFAULT_PRIORITY = "media";

//Campos que o update pode alterar
const EDITABLE_FIELDS = ["title","description","dueDate","priority"];

//Função auxiliar (fica fora da classe, privada do módulo): devolve a prioridade recebida se for valida, senão a padrão.
function validPriority(priority){
    return PRIORITIES.includes(priority)? priority : DEFAULT_PRIORITY;
}

export default class Todo {
    //Recebe um objeto e ja desmonta em variaveis
        constructor({id=crypto.randomUUID(),title,description = "", dueDate = "", priority = DEFAULT_PRIORITY}, completed=false){
            this.id = id;
            this.title = title.trim();
            this.description = description;
            this.dueDate = dueDate;
            this.priority = validPriority(priority);
            this.completed = completed
        }

        toggleComplete(){
            this.completed = !this.completed
        }

        //Changes = objeto só com o que mudou, ex: {title: "Novo", priority: "alta"}
        update(changes){
            for(const field of EDITABLE_FIELDS){
                if(changes[field] !== undefined){
                    this[field] = changes[field];
                }
            }
            this.title = this.title.trim();
            this.priority = validPriority(this.priority);
        }
}

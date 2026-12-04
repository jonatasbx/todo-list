// .src/logic/project.js

export default class Project{
    //todos é um array de tarefas que formam o projeto
    constructor({name}){
        this.id = crypto.randomUUID();
        this.name = name;
        this.todos = []
    }

    addTodo(todo){
        this.todos.push(todo);
    }

    getTodos(){
        return [...this.todos];
    }

    removeTodo(id){
        this.todos = this.todos.filter((todo)=> todo.id !== id);
    }
}

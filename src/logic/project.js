// Projeto: um nome e a sua lista de tarefas. Só GUARDA; não sabe nada de tela.
class Project {
  constructor({ id= crypto.randomUUID(), name }) {
    this.id = id;
    this.name = name;
    this.todos = [];
  }

  addTodo(todo) {
    this.todos.push(todo);
  }

  // cópia: quem pede a lista não consegue bagunçar o array original
  getTodos() {
    return [...this.todos];
  }

  // H10: UMA tarefa pelo id. find devolve o item (ou undefined), nunca um array.
  getTodo(id) {
    return this.todos.find((todo) => todo.id === id);
  }

  removeTodo(id) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
}

export default Project;

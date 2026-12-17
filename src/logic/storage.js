// Armazenamento: só GRAVA e LÊ texto no navegador. Não sabe o que é projeto ou tarefa.
const STORAGE_KEY = "todo-list-odin";

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); // objeto → texto
  } catch (error) {
    // navegação privada ou armazenamento cheio: avisa e o app continua funcionando
    console.error("Não foi possível salvar os dados", error);
  }
}

export { saveData };

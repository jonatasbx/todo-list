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

// H16: texto → objeto (ainda "pelado"; quem reidrata é o gerenciador)
function loadData() {
  const text = localStorage.getItem(STORAGE_KEY);
  if (text === null) return null; // nunca salvou nada

  try {
    return JSON.parse(text);
  } catch (error) {
    // texto quebrado (ex.: editado no F12): trata como se não houvesse nada
    console.error("Dados salvos ilegíveis", error);
    return null;
  }
}

export { saveData, loadData };

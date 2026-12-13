import "./styles.css";
import { renderAll } from "./ui/projectsView.js";
import { initEvents } from "./ui/events.js";
import { createProject } from "./logic/projectManager.js"; // TESTE

createProject("Estudos"); // TESTE
createProject("Casa");    // TESTE

renderAll();
initEvents();

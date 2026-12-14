const screens = {
  start: document.getElementById("start-screen"),
  intro: document.getElementById("intro-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};
const form = document.getElementById("student-form");
const attemptWarning = document.getElementById("attempt-warning");
const STORAGE_KEY = "evaluacion_python_saw_v2_completada";
const ATTEMPT_KEY = "evaluacion_python_saw_v2_iniciada";

let estudiante = { nombre: "", curso: "" };
let indice = 0;
let puntaje = 0;
let tiempoRestante = 20;
let temporizador = null;
let respondida = false;
let transicionPendiente = null;

function intentoRegistrado() {
  return localStorage.getItem(STORAGE_KEY) !== null ||
         localStorage.getItem(ATTEMPT_KEY) !== null;
}
function bloquearFormulario() {
  attemptWarning.textContent = "Este navegador ya registra un intento de esta evaluación. No se puede iniciar otra vez.";
  attemptWarning.classList.remove("hidden");
  form.querySelectorAll("input, button").forEach(el => el.disabled = true);
}
function mostrarPantalla(nombre) {
  Object.values(screens).forEach(s => s.classList.add("hidden"));
  screens[nombre].classList.remove("hidden");
}
function efectoAlerta() {
  const flash = document.getElementById("red-flash");
  flash.classList.remove("flash");
  void flash.offsetWidth;
  flash.classList.add("flash");
}
if (intentoRegistrado()) bloquearFormulario();

form.addEventListener("submit", event => {
  event.preventDefault();
  if (intentoRegistrado()) { bloquearFormulario(); return; }
  const nombre = document.getElementById("student-name").value.trim();
  const curso = document.getElementById("student-course").value.trim();
  if (!nombre || !curso) return;

  estudiante = { nombre, curso };
  // El intento se bloquea antes de mostrar la introducción.
  localStorage.setItem(ATTEMPT_KEY, JSON.stringify({
    nombre, curso, fecha: new Date().toISOString()
  }));
  mostrarPantalla("intro");
  efectoAlerta();
});

document.getElementById("begin-quiz").addEventListener("click", () => {
  mostrarPantalla("quiz");
  indice = 0;
  puntaje = 0;
  mostrarPregunta();
  efectoAlerta();
});

function mostrarPregunta() {
  clearInterval(temporizador);
  clearTimeout(transicionPendiente);
  respondida = false;
  tiempoRestante = 20;
  const actual = preguntas[indice];

  document.getElementById("question-counter").textContent =
    `PREGUNTA ${String(indice + 1).padStart(2, "0")} / ${preguntas.length}`;
  document.getElementById("time-left").textContent = tiempoRestante;
  document.getElementById("timer")?.classList.remove("urgent");
  document.querySelector(".timer").classList.remove("urgent");
  document.getElementById("progress-bar").style.width =
    `${((indice + 1) / preguntas.length) * 100}%`;
  document.getElementById("question-type").textContent = actual.tipo;
  document.getElementById("question-text").textContent = actual.pregunta;

  const codeBlock = document.getElementById("code-block");
  if (actual.codigo) {
    codeBlock.classList.remove("hidden");
    document.getElementById("code-content").textContent = actual.codigo;
  } else {
    codeBlock.classList.add("hidden");
    document.getElementById("code-content").textContent = "";
  }
  document.getElementById("question-instruction").textContent = actual.instruccion;

  const answers = document.getElementById("answers");
  answers.innerHTML = "";
  actual.opciones.forEach((opcion, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + i);
    const label = document.createElement("span");
    label.textContent = opcion;
    button.append(letter, label);
    button.addEventListener("click", () => seleccionarRespuesta(i, button));
    answers.appendChild(button);
  });

  temporizador = setInterval(() => {
    tiempoRestante--;
    document.getElementById("time-left").textContent = tiempoRestante;
    if (tiempoRestante <= 5) document.querySelector(".timer").classList.add("urgent");
    if (tiempoRestante <= 5) efectoAlerta();
    if (tiempoRestante <= 0) {
      clearInterval(temporizador);
      avanzarPregunta();
    }
  }, 1000);
}

function seleccionarRespuesta(opcionElegida, boton) {
  if (respondida) return;
  respondida = true;
  clearInterval(temporizador);
  if (opcionElegida === preguntas[indice].correcta) puntaje++;
  document.querySelectorAll(".answer").forEach(btn => btn.disabled = true);
  boton.classList.add("selected");
  transicionPendiente = setTimeout(avanzarPregunta, 500);
}

function avanzarPregunta() {
  if (respondida === false) respondida = true; // Tiempo agotado: cuenta como incorrecta.
  clearInterval(temporizador);
  if (indice < preguntas.length - 1) {
    indice++;
    mostrarPregunta();
  } else {
    finalizarEvaluacion();
  }
}

function finalizarEvaluacion() {
  clearInterval(temporizador);
  const resultado = {
    nombre: estudiante.nombre,
    curso: estudiante.curso,
    puntaje,
    total: preguntas.length,
    fecha: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resultado));
  localStorage.removeItem(ATTEMPT_KEY);

  mostrarPantalla("result");
  document.getElementById("final-score").textContent = puntaje;
  document.getElementById("result-name").textContent = estudiante.nombre;
  document.getElementById("result-course").textContent = estudiante.curso;
  document.getElementById("correct-count").textContent = `${puntaje} de ${preguntas.length}`;
  document.getElementById("incorrect-count").textContent = `${preguntas.length - puntaje} de ${preguntas.length}`;

  let mensaje = "Debes reforzar los fundamentos. Practica las variables, print() e input().";
  if (puntaje >= 9) mensaje = "Excelente. Has superado la prueba con un resultado sobresaliente.";
  else if (puntaje >= 7) mensaje = "Buen trabajo. Tienes una base sólida de Python.";
  else if (puntaje >= 5) mensaje = "Vas avanzando. Repasa los conceptos y sigue practicando.";
  document.getElementById("result-message").textContent = mensaje;
  efectoAlerta();
}

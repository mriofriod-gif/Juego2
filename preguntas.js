// 10 preguntas mixtas: selección múltiple y completar código.
const preguntas = [
  {
    tipo: "SELECCIÓN MÚLTIPLE",
    pregunta: "¿Qué es Python?",
    codigo: "",
    instruccion: "Selecciona la definición correcta.",
    opciones: ["Un sistema operativo", "Un lenguaje de programación", "Una marca de computadora", "Un navegador web"],
    correcta: 1
  },
  {
    tipo: "COMPLETAR CÓDIGO",
    pregunta: "¿Qué sentencia falta para mostrar el mensaje en pantalla?",
    codigo: "________(\"Hola, mundo\")",
    instruccion: "Elige la función que completa correctamente la instrucción.",
    opciones: ["input", "print", "str", "int"],
    correcta: 1
  },
  {
    tipo: "IDENTIFICAR VARIABLE",
    pregunta: "¿Qué opción completa correctamente esta asignación?",
    codigo: "nombre _____ \"Ana\"",
    instruccion: "Selecciona el operador que permite asignar el texto a la variable.",
    opciones: ["==", "=", "!=", "+"],
    correcta: 1
  },
  {
    tipo: "COMPLETAR CÓDIGO",
    pregunta: "¿Qué función falta para pedir el nombre del usuario?",
    codigo: "nombre = ______(\"Escribe tu nombre: \")",
    instruccion: "Selecciona la función que recibe datos desde el teclado.",
    opciones: ["print", "input", "type", "len"],
    correcta: 1
  },
  {
    tipo: "¿CUÁL ES LA RESPUESTA?",
    pregunta: "¿Qué tipo de dato corresponde al valor \"Python\"?",
    codigo: "lenguaje = \"Python\"",
    instruccion: "Identifica el tipo de dato almacenado en la variable.",
    opciones: ["int", "float", "str", "bool"],
    correcta: 2
  },
  {
    tipo: "COMPLETAR CÓDIGO",
    pregunta: "¿Qué palabra debe ir en el espacio para convertir la entrada en entero?",
    codigo: "edad = ______(input(\"Ingresa tu edad: \"))",
    instruccion: "Elige la función de conversión adecuada.",
    opciones: ["str", "float", "int", "print"],
    correcta: 2
  },
  {
    tipo: "IDENTIFICAR VARIABLE",
    pregunta: "¿Cuál es el nombre de la variable en este código?",
    codigo: "temperatura = 28.5",
    instruccion: "Selecciona el identificador que almacena el valor.",
    opciones: ["28.5", "temperatura", "float", "print"],
    correcta: 1
  },
  {
    tipo: "COMPLETAR CÓDIGO",
    pregunta: "¿Qué función falta para mostrar el valor de la variable?",
    codigo: "curso = \"Informática\"\n________(curso)",
    instruccion: "Elige la sentencia que imprime el contenido de la variable.",
    opciones: ["input", "print", "int", "str"],
    correcta: 1
  },
  {
    tipo: "¿CUÁL ES LA RESPUESTA?",
    pregunta: "Si el usuario escribe 15 en este programa, ¿qué tipo de dato devuelve input() antes de convertirlo?",
    codigo: "edad = input(\"Edad: \")",
    instruccion: "Recuerda que input() recibe inicialmente la información como texto.",
    opciones: ["int", "float", "str", "bool"],
    correcta: 2
  },
  {
    tipo: "COMPLETAR CÓDIGO",
    pregunta: "¿Qué variable debe ir en el espacio para mostrar el nombre que ingresó el usuario?",
    codigo: "nombre = input(\"Tu nombre: \")\nprint(________)",
    instruccion: "Selecciona la variable que contiene la respuesta ingresada.",
    opciones: ["input", "nombre", "print", "str"],
    correcta: 1
  }
];

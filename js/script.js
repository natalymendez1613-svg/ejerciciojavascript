console.log("=== DETECTOR DE SUPERHÉROES ===");

let nombre = prompt("¿Cuál es tu nombre?");
let comida = prompt("¿Cuál es tu comida favorita?");
let animal = prompt("Elige un animal:");
let color = prompt("Elige un color:");

console.log("Nombre:", nombre);
console.log("Comida favorita:", comida);
console.log("Animal:", animal);
console.log("Color:", color);

alert(
"🦸 ¡Tu identidad secreta ha sido descubierta! 🦸\n\n" +
"Nombre: " + nombre +
"\nSuperhéroe: Capitán " + animal +
"\nTraje: Color " + color +
"\nCombustible: " + comida +
"\n\n¡La ciudad necesita tu ayuda!"
);

console.log("Programa finalizado.");
/**
 * En una variable tienes el lado de un cuadrado, debes escribir un programa que te calcule el
área y el perímetro del cuadrado.
El área la calculas como lado multiplicado por lado. El perímetro es la suma de los cuatro
lados. *
 */
const LADO = Number(prompt("Ingrese el lado del cuadrado: "));
var area = LADO*LADO;
var perimetro = 4*LADO;
console.log("El area es: " + area + ", el perimetro es: " + perimetro);
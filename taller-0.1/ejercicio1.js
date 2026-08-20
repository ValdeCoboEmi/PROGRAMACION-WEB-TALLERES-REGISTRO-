/**
 * Has hecho una compra y sabes el precio del producto y su iva (13%).
Haz un código que te calcule el precio total que vas a pagar por tu compra utilizando
variables.

Recuerda que para calcular el total debes sumar al precio el resultado de multiplicar
precio por el iva y dividir por 100.
 * 
 */
const PRECIO_PRODCUTO = Number(prompt("Ingrese el precio del producto: "));
var iva = PRECIO_PRODCUTO * 0.13;
var precioFinal = PRECIO_PRODCUTO+Number(iva);
console.log(precioFinal);

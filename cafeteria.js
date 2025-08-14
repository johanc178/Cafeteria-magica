function saludarCliente(nombre = "Mi mejor cliente") {
    console.log(`¡Hola, ${nombre}! Bienvenido a la Cafetería Mágica.`);
}

function calcularTotal(precio1, precio2) {
    return precio1 + precio2;
}

let nombreCliente = prompt("Ingresa tu nombre:");
saludarCliente(nombreCliente);

let precioProducto1 = parseFloat(prompt("Ingresa el precio del primer producto:"));
let precioProducto2 = parseFloat(prompt("Ingresa el precio del segundo producto:"));

console.log(`El total a pagar es: $${calcularTotal(precioProducto1, precioProducto2).toFixed(2)}`);

const NOMBRE_NEGOCIOS = "Patitas Limpias";

const tarifaCorte = 1000;
const tarifaLavado = 2000;
const tarifaCorteLavado = 3000;

let nombreCliente;
let nombrePerro;
let telefonoCliente;
let tamano;
let servicio;
let precio = 0;
let duracionMinutos = 0;

let fechahora = "";
let aceptado = false;

let factor = 1;
let respuesta;
let precioFinal = precio * factor;


nombreCliente = prompt("Ingrese el nombre del duenio:");
nombrePerro = prompt("Ingrese el nombre de la mascota:");
telefonoCliente = prompt("Ingrese el telefono:");
tamano = prompt("Seleccione tamaño (chico, mediano, grande):");
servicio = prompt("Seleccione servicio (corte, lavado, corte+lavado):");

if (servicio === "corte") {
  precio = tarifaCorte;
  duracionMinutos = 30;
} else if (servicio =="lavado") {
  precio = tarifaLavado;
  duracionMinutos = 60;
} else if (servicio === "corte+lavado") {
  precio = tarifaCorteLavado;
  duracionMinutos = 90;
}


while (!aceptado) {
  fechahora = prompt("Ingresar Fecha y Hora deseada (ejemplo: 09-12-2026 09:40):");
  
  respuesta = prompt(`Confirma el turno para ${fechahora}? SI o NO:`);
  if (respuesta === "S") {
    aceptado = true;
  } else {
    alert("No se confirmo el turno. Por favor, ingrese un nuevo horario.");
  }
}


if (tamano === "chico") {
  factor = 1;
} else if (tamano === "mediano") {
  factor = 1.5;
} else if (tamano === "grande") {
  factor = 2;
}


console.log("=== TURNO CONFIRMADO ===");
console.log(`Dueño: ${nombreCliente} | Teléfono: ${telefonoCliente}`);
console.log(`Mascota: ${nombrePerro} (${tamano})`);
console.log(`Servicio: ${servicio} (${duracionMinutos} min)`);
console.log(`Fecha y hora: ${fechahora}`);
console.log(`Precio final: $${precioFinal}`);
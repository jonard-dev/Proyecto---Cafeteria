/* ==========================================================
   script.js
   Cafetería Artesanal El Buen Sabor | Pedido interactivo
   Proyecto final: Programación de Aplicaciones Web I

   Qué hace este archivo:
   1. Guarda los productos (datos) en un arreglo.
   2. Dibuja la lista de productos dentro del formulario.
   3. Calcula el total parcial mientras el cliente elige.
   4. Valida el formulario al enviarlo.
   5. Muestra mensajes de error o el resumen del pedido.

   Importante: es una SIMULACIÓN. No se envía ni se cobra nada.
   ========================================================== */

"use strict";

/* ----------------------------------------------------------
   1. DATOS (const: valores que no cambian)
   ---------------------------------------------------------- */
const MONEDA = "RD$";
const CANTIDAD_MAXIMA = 20; // límite razonable por producto

// Cada producto es un objeto con id, nombre, descripción y precio.
const productos = [
  {
    id: "sandwich-pavo",
    nombre: "Sándwich de Pavo y Queso Gouda",
    descripcion: "Pechuga ahumada, queso fundido y aderezo en pan ciabatta",
    precio: 280,
  },
  {
    id: "croissant-jamon",
    nombre: "Croissant de Jamón Serrano",
    descripcion: "Hojaldre horneado con mantequilla y jamón curado",
    precio: 220,
  },
  {
    id: "tostada-aguacate",
    nombre: "Tostada de Aguacate y Masa Madre",
    descripcion: "Pan artesanal, aguacate fresco, semillas y aceite de oliva",
    precio: 195,
  },
  {
    id: "cheesecake",
    nombre: "Cheesecake de Frutos Rojos",
    descripcion: "Tarta de queso horneada con mermelada casera",
    precio: 210,
  },
  {
    id: "bagel",
    nombre: "Bagel Tostado con Queso Crema",
    descripcion: "Semillas de sésamo con queso crema suave",
    precio: 175,
  },
];

/* ----------------------------------------------------------
   2. REFERENCIAS AL DOM (elementos de la página que usamos)
   ---------------------------------------------------------- */
const formulario = document.querySelector("#form-pedido");
const listaProductos = document.querySelector("#lista-productos");
const totalParcial = document.querySelector("#total-parcial");
const campoNombre = document.querySelector("#nombre");
const campoContacto = document.querySelector("#contacto");
const zonaMensajes = document.querySelector("#mensajes");
const zonaResumen = document.querySelector("#resumen");
const botonLimpiar = document.querySelector("#btn-limpiar");

// Patrones (expresiones regulares) para comprobar formatos
const patronNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]{3,60}$/;
const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const patronTelefono = /^\+?[\d\s()-]+$/;

/* ----------------------------------------------------------
   3. FUNCIONES AUXILIARES
   ---------------------------------------------------------- */

// Convierte 1295 en "RD$ 1,295.00"
function formatearMonto(valor) {
  return (
    MONEDA +
    " " +
    valor.toLocaleString("es-DO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

// Una cantidad es válida si es un número entero entre 1 y el máximo.
// Usa operadores de comparación (!==, >, <=) y lógicos (&&).
function esCantidadValida(texto) {
  const cantidad = Number(texto);
  return (
    texto !== "" &&
    Number.isInteger(cantidad) &&
    cantidad > 0 &&
    cantidad <= CANTIDAD_MAXIMA
  );
}

// Crea (con el DOM) la fila de un producto: casilla + texto + cantidad
function crearFilaProducto(producto) {
  const fila = document.createElement("div");
  fila.className = "fila-producto";

  const casilla = document.createElement("input");
  casilla.type = "checkbox";
  casilla.id = "chk-" + producto.id;
  casilla.value = producto.id;

  const etiqueta = document.createElement("label");
  etiqueta.htmlFor = casilla.id;
  etiqueta.className = "info-producto";

  const nombre = document.createElement("strong");
  nombre.textContent = producto.nombre;

  const detalle = document.createElement("span");
  detalle.textContent =
    producto.descripcion + " · " + formatearMonto(producto.precio);

  etiqueta.append(nombre, detalle);

  const cantidad = document.createElement("input");
  cantidad.type = "number";
  cantidad.id = "cant-" + producto.id;
  cantidad.className = "cantidad";
  cantidad.min = "1";
  cantidad.max = String(CANTIDAD_MAXIMA);
  cantidad.setAttribute("value", "1"); // valor por defecto (lo restaura reset)
  cantidad.disabled = true; // se activa al marcar la casilla
  cantidad.setAttribute("aria-label", "Cantidad de " + producto.nombre);

  fila.append(casilla, etiqueta, cantidad);
  return fila;
}

// Dibuja todos los productos del arreglo dentro del formulario
function pintarProductos() {
  for (const producto of productos) {
    listaProductos.appendChild(crearFilaProducto(producto));
  }
}

// Devuelve los productos marcados, con el texto de cantidad escrito
function leerSeleccion() {
  const seleccion = [];
  for (const producto of productos) {
    const casilla = document.querySelector("#chk-" + producto.id);
    const campoCantidad = document.querySelector("#cant-" + producto.id);
    if (casilla.checked) {
      seleccion.push({
        producto: producto,
        campo: campoCantidad,
        texto: campoCantidad.value.trim(),
      });
    }
  }
  return seleccion;
}

// Suma precio x cantidad de lo seleccionado (solo cantidades válidas)
function actualizarTotalParcial() {
  let total = 0;
  for (const item of leerSeleccion()) {
    if (esCantidadValida(item.texto)) {
      total += item.producto.precio * Number(item.texto);
    }
  }
  totalParcial.textContent = formatearMonto(total);
}

// Quita las marcas rojas de los campos
function limpiarErrores() {
  for (const campo of formulario.querySelectorAll(".campo-error")) {
    campo.classList.remove("campo-error");
  }
}

/* ----------------------------------------------------------
   4. VALIDACIÓN
   Revisa todo y devuelve una lista de errores (vacía = todo bien)
   ---------------------------------------------------------- */
function validarPedido() {
  const errores = [];
  const seleccion = leerSeleccion();

  // 4.1 Al menos un producto
  if (seleccion.length === 0) {
    errores.push("Selecciona al menos un producto.");
  }

  // 4.2 Cantidad de cada producto: no vacía, entera, mayor que 0
  for (const item of seleccion) {
    if (item.texto === "") {
      errores.push('Indica la cantidad de "' + item.producto.nombre + '".');
      item.campo.classList.add("campo-error");
    } else if (!esCantidadValida(item.texto)) {
      errores.push(
        'La cantidad de "' +
          item.producto.nombre +
          '" debe ser un número entero entre 1 y ' +
          CANTIDAD_MAXIMA +
          "."
      );
      item.campo.classList.add("campo-error");
    }
  }

  // 4.3 Nombre del cliente
  const nombre = campoNombre.value.trim();
  if (nombre === "") {
    errores.push("Escribe tu nombre.");
    campoNombre.classList.add("campo-error");
  } else if (!patronNombre.test(nombre)) {
    errores.push("El nombre debe tener entre 3 y 60 letras, sin números.");
    campoNombre.classList.add("campo-error");
  }

  // 4.4 Dato de contacto: correo O teléfono (operador lógico ||)
  const contacto = campoContacto.value.trim();
  const digitos = contacto.replace(/\D/g, ""); // solo los números
  const esCorreo = patronCorreo.test(contacto);
  const esTelefono =
    patronTelefono.test(contacto) && digitos.length >= 10 && digitos.length <= 15;

  if (contacto === "") {
    errores.push("Escribe un teléfono o un correo electrónico.");
    campoContacto.classList.add("campo-error");
  } else if (!(esCorreo || esTelefono)) {
    errores.push(
      "El contacto no parece válido. Usa un correo (nombre@dominio.com) o un teléfono de 10 dígitos."
    );
    campoContacto.classList.add("campo-error");
  }

  return { errores, seleccion, nombre, contacto };
}

/* ----------------------------------------------------------
   5. MOSTRAR RESULTADOS DENTRO DE LA PÁGINA (sin alert)
   ---------------------------------------------------------- */
function mostrarErrores(errores) {
  zonaMensajes.textContent = "";
  zonaMensajes.className = "mensajes error";

  const titulo = document.createElement("p");
  titulo.textContent = "Revisa lo siguiente antes de continuar:";
  const lista = document.createElement("ul");
  for (const mensaje of errores) {
    const li = document.createElement("li");
    li.textContent = mensaje;
    lista.appendChild(li);
  }
  zonaMensajes.append(titulo, lista);
}

function mostrarConfirmacion(texto) {
  zonaMensajes.textContent = "";
  zonaMensajes.className = "mensajes ok";
  const parrafo = document.createElement("p");
  parrafo.textContent = texto;
  zonaMensajes.appendChild(parrafo);
}

// Agrega una celda de tabla a una fila
function agregarCelda(fila, texto, esNumerica) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  if (esNumerica) {
    celda.className = "num";
  }
  fila.appendChild(celda);
}

// Dibuja el resumen: productos, cantidades, subtotales y total
function mostrarResumen(datos) {
  zonaResumen.textContent = "";

  const titulo = document.createElement("h3");
  titulo.textContent = "Resumen de tu pedido";

  const cliente = document.createElement("p");
  cliente.textContent =
    "Cliente: " + datos.nombre + " | Contacto: " + datos.contacto;

  const tabla = document.createElement("table");
  tabla.innerHTML =
    "<thead><tr><th>Producto</th><th class='num'>Cantidad</th>" +
    "<th class='num'>Precio</th><th class='num'>Subtotal</th></tr></thead>";

  const cuerpo = document.createElement("tbody");
  let total = 0;

  for (const item of datos.seleccion) {
    const cantidad = Number(item.texto);
    const subtotal = item.producto.precio * cantidad; // operador aritmético
    total += subtotal;

    const fila = document.createElement("tr");
    agregarCelda(fila, item.producto.nombre, false);
    agregarCelda(fila, String(cantidad), true);
    agregarCelda(fila, formatearMonto(item.producto.precio), true);
    agregarCelda(fila, formatearMonto(subtotal), true);
    cuerpo.appendChild(fila);
  }

  const pie = document.createElement("tfoot");
  const filaTotal = document.createElement("tr");
  const etiquetaTotal = document.createElement("th");
  etiquetaTotal.colSpan = 3;
  etiquetaTotal.className = "num";
  etiquetaTotal.textContent = "Total del pedido";
  const valorTotal = document.createElement("td");
  valorTotal.className = "num total-final";
  valorTotal.textContent = formatearMonto(total);
  filaTotal.append(etiquetaTotal, valorTotal);
  pie.appendChild(filaTotal);

  tabla.append(cuerpo, pie);

  const envoltura = document.createElement("div");
  envoltura.className = "tabla-scroll";
  envoltura.appendChild(tabla);

  const nota = document.createElement("p");
  nota.className = "nota-simulacion";
  nota.textContent =
    "Simulación académica: este pedido no se envió ni se cobró. Precios en pesos dominicanos (RD$).";

  zonaResumen.append(titulo, cliente, envoltura, nota);
  zonaResumen.hidden = false;
}

/* ----------------------------------------------------------
   6. EVENTOS (respuestas a acciones del usuario)
   ---------------------------------------------------------- */

// 6.1 "change": al marcar o desmarcar una casilla
listaProductos.addEventListener("change", function (evento) {
  const objetivo = evento.target;
  if (objetivo.type === "checkbox") {
    const campoCantidad = document.querySelector("#cant-" + objetivo.value);
    campoCantidad.disabled = !objetivo.checked; // activa/desactiva la cantidad
  }
  actualizarTotalParcial();
});

// 6.2 "input": mientras el cliente escribe una cantidad
listaProductos.addEventListener("input", actualizarTotalParcial);

// 6.3 "submit": al enviar el formulario
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // detiene el envío normal: el formulario NO continúa
  limpiarErrores();
  zonaResumen.hidden = true;

  const datos = validarPedido();

  if (datos.errores.length > 0) {
    mostrarErrores(datos.errores);
  } else {
    mostrarConfirmacion("Datos validados. ¡Gracias por tu pedido!");
    mostrarResumen(datos);
    zonaResumen.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// 6.4 "click": botón Limpiar
botonLimpiar.addEventListener("click", function () {
  formulario.reset();
  for (const campo of listaProductos.querySelectorAll(".cantidad")) {
    campo.disabled = true;
  }
  limpiarErrores();
  zonaMensajes.textContent = "";
  zonaMensajes.className = "mensajes";
  zonaResumen.hidden = true;
  actualizarTotalParcial();
});

/* ----------------------------------------------------------
   7. INICIO: lo que se ejecuta al cargar la página
   ---------------------------------------------------------- */
pintarProductos();
actualizarTotalParcial();

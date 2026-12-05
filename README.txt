CAFETERÍA ARTESANAL EL BUEN SABOR
Proyecto final: Programación de Aplicaciones Web I (UFHEC)

INTEGRANTES
-----------
- Jonard: header y banner, integración, pedido interactivo (JavaScript) y Docker
- Geordany: bebidas
- Orlando: menú de alimentos y precios
- Tibo: pie de página y contacto
- Omar: sobre nosotros

DESCRIPCIÓN
-----------
Sitio web de una cafetería que evolucionó de página informativa a una
aplicación interactiva: el cliente elige productos del menú, indica cantidades,
completa sus datos y recibe un resumen con subtotales y total.

FUNCIONALIDADES IMPLEMENTADAS
-----------------------------
- Página de inicio con nombre, eslogan, imagen y navegación.
- Secciones: Nosotros, Bebidas, Menú con precios, Pedido y Contacto.
- Pedido interactivo (script.js):
  * Selección de uno o varios productos y su cantidad.
  * Total parcial que se actualiza mientras se elige.
  * Validación: al menos un producto, cantidades enteras mayores que cero,
    nombre y un contacto válido (correo o teléfono).
  * Mensajes de error y resumen mostrados dentro de la página (sin alert).
  * Resumen con productos, cantidades, subtotales y total.
- Diseño adaptable a escritorio y celular.
- Los pedidos son una simulación: no se envía ni se cobra nada.

ESTRUCTURA
----------
index.html     Página principal
estilos.css    Estilos
script.js      Lógica del pedido
img/           Imágenes
Dockerfile     Imagen de Docker (nginx)

CÓMO ABRIRLO
------------
Opción 1: abrir index.html con el navegador.

Opción 2: con Docker
  docker build -t cafeteria-local .
  docker run -d --name cafeteria -p 8080:80 cafeteria-local
  Abrir http://localhost:8080 en el navegador.
  Para detenerlo: docker stop cafeteria && docker rm cafeteria

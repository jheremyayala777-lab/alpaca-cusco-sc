# Alpaca Cusco SC

Maqueta frontend de una tienda de prendas y accesorios inspirados en la tradición textil de Cusco.

## Experiencia visual
- Diseño responsive para celular, tablet y escritorio.
- Identidad visual en tonos crema, terracota, marrón y dorado.
- Catálogo de 12 productos de demostración con filtros por categoría.
- Vista rápida de productos en ventana modal.
- Miniaturas seleccionables para cambiar las fotografías de cada producto.
- Efectos sutiles de zoom, movimiento y transiciones.
- Galería horizontal de seis imágenes con controles y barra de progreso.
- Contador de selección demostrativo y contacto por WhatsApp configurable.

## Cómo probar
Abre `index.html` en un navegador. Para desarrollo local, también puedes usar Live Server en VS Code.

## Antes de publicar
1. Reemplaza los productos, precios, descripciones y fotografías de demostración en `js/products.js`.
2. Configura `WHATSAPP_NUMBER` en `js/main.js` con el número real en formato internacional, sin `+`, espacios ni guiones.
3. Comprueba que tienes autorización para usar las fotografías y reemplázalas por imágenes propias del negocio cuando sea posible.
4. Completa dirección, políticas de cambios, privacidad y condiciones de venta.
5. Prueba enlaces, imágenes, navegación y visualización en distintos celulares.

## Importante
Esta versión sigue siendo una demostración frontend. El contador de selección no es un carrito persistente: no hay inventario, base de datos, cuentas de clientes, checkout ni pagos electrónicos. Para vender en línea se necesita integrar un backend y/o una pasarela de pagos.

Las fotografías externas se cargan desde Unsplash, por lo que requieren conexión a internet. Verifica cada imagen y su licencia antes de usar el sitio comercialmente.

## Publicación
Puede desplegarse como sitio estático en Cloudflare Pages o GitHub Pages.
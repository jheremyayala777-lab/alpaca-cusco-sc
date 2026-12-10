# Alpaca Cusco SC

Primera maqueta frontend de una tienda de artesanías y prendas inspiradas en la tradición textil de Cusco.

## Incluye
- Diseño responsive para celular y escritorio.
- Catálogo de demostración con filtros.
- Galería horizontal de imágenes.
- Contador de selección de productos (no es un carrito persistente ni procesa pagos).
- Acceso de contacto por WhatsApp configurable.
- Secciones de inicio, colección, historia, galería y contacto.

## Cómo probar
Abre `index.html` en un navegador. Para desarrollo local, también puedes usar la extensión Live Server de VS Code.

## Antes de publicar
1. Reemplaza los productos, precios y fotografías de demostración en `js/products.js`.
2. Configura `WHATSAPP_NUMBER` en `js/main.js` con el número real en formato internacional, sin `+`.
3. Verifica que tienes autorización para usar las fotografías y reemplázalas por imágenes propias del negocio.
4. Completa dirección, políticas de cambios, privacidad y condiciones de venta.
5. Prueba enlaces, navegación y visualización en distintos celulares.

## Importante
Esta versión es una demostración frontend. No tiene inventario, base de datos, cuentas de clientes, carrito de compra real, checkout ni pagos electrónicos. Esas funciones requieren backend y/o integración con una pasarela de pagos.

## Publicación
Puede desplegarse como sitio estático en Cloudflare Pages una vez revisados y reemplazados los contenidos de demostración.
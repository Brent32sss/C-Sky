# C-Sky – Tienda de ropa de verano (proyecto educativo)

Sitio web de demostración de una tienda en línea. Base hecha con HTML, CSS y JavaScript propios; se integraron tres frameworks CSS para aplicar y comparar sus enfoques.

## Tecnologías y versiones

| Tecnología | Versión | Uso |
|---|---|---|
| HTML5 / CSS3 / JavaScript | ES6+ | Estructura, estilos propios (`Css/estilos.css`) y lógica (`Js/script.js`) |
| Bootstrap (CSS y JS completos) | 5.3.3 | Rejilla, Accordion, Toast, Badges, Cards y Offcanvas |
| Tailwind CSS (CDN) | 3.4.17 | Utilidades con prefijo `tw-`, sin preflight |
| Bulma (versión con prefijo `bulma-`) | 1.0.2 | Componentes en `carrito.html` y `cuenta.html` |
| Google Fonts | – | Tipografía Jost |

## Cómo ejecutarlo

1. Descomprimir la carpeta `C-SKY`.
2. Abrir `index.html` en el navegador (Chrome, Edge, Firefox o Safari actuales).
3. Mantener conexión a internet: los frameworks y la fuente se cargan por CDN.

No requiere instalación ni servidor.

## Estructura

```
C-SKY/
├── index.html, novedades.html, categorias.html, producto.html
├── camisas.html, tops.html, vestidos.html, shorts.html, bottoms.html
├── accesorios.html, calzado.html, carrito.html, cuenta.html
├── Css/estilos.css
├── Js/script.js
└── img/
```

## Dónde se usa cada framework

- **Bootstrap:** `index.html` (sección "¿Por qué elegirnos?"), `carrito.html` y `cuenta.html` (grid).
- **Tailwind:** footer de las páginas, resumen del carrito e iconos de `cuenta.html`.
- **Bulma:** notificación y etiquetas del carrito; columnas, cajas y campos de `cuenta.html`.

## Funcionalidades

Menú hamburguesa, detalle de producto por URL (`producto.html?producto=Camisa%20Brisa`), carrito con `localStorage`, registro e inicio de sesión de prueba y carrusel de ofertas. Los pedidos, precios y cuentas son demostrativos y solo se guardan en el navegador.

## Componentes de Bootstrap 5.3.3

- **Accordion:** preguntas frecuentes en `index.html` (`#faq`).
- **Toast:** avisos al agregar o eliminar productos, crear cuenta, iniciar sesión y registrar un pedido (`mostrarToast` en `Js/script.js`).
- **Badges:** Nuevo, Oferta, descuento y categoría en las tarjetas de producto.
- **Cards:** tarjetas de producto (`card`, `card-img-top`, `card-body`, `card-footer`) en las páginas de prendas, accesorios, calzado y novedades.
- **Offcanvas:** panel lateral del carrito (`#panelCarrito`) disponible desde el icono Carrito del menú.
- **Modal:** vista rápida de producto (`#modalProducto`), con datos del catálogo de `Js/script.js`.
- **Badges:** además de Nuevo, Oferta y descuento, incluye "Destacado".

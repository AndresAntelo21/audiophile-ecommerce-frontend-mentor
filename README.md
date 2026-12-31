# Audiophile

Tienda del reto Audiophile de Frontend Mentor construida con Next.js y App Router.

## Ejecución

Necesitas Node.js 20.9 o superior. Ejecuta `npm install` y `npm run dev`; abre http://localhost:3000. Para validar la compilación usa `npm run build` y para las pruebas `npm test`.

## Estructura

- `app`: rutas, diseño principal y API del catálogo.
- `components`: estructura compartida de la tienda.
- `lib/product-data.json`: datos del catálogo.
- `public/scripts`: interacción de la tienda y carrito.
- `public/assets`: recursos originales del reto.

El carrito se guarda en localStorage. El checkout valida los campos y muestra una confirmación local; no procesa pagos, no envía correos ni guarda pedidos en un servidor. El IVA del 20 % está incluido en el subtotal y el envío es de $50.

Las páginas de catálogo se renderizan en el servidor para mostrar el contenido desde la primera respuesta. Las animaciones usan Motion y respetan la preferencia del sistema de movimiento reducido. El menú móvil y el carrito necesitan JavaScript; el carrito se recupera al abrir el checkout.

Los estilos de la interfaz utilizan utilidades de Tailwind CSS. La hoja `app/globals.css` conserva únicamente la configuración, los estilos base de elementos nativos y la animación compartida.

## Sitio publicado

Puedes visitar la tienda en https://audiophile-ecommerce-frontend-mento.vercel.app. Los cambios enviados a la rama `main` se despliegan en Vercel.

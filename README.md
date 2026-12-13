# Artesanal Marketplace — Frontend Web (Estilo Mercado Libre / Amazon)

Aplicación web modular (HTML5, CSS3 y JavaScript ES6 sin dependencias externas) conectada al backend **Artesanal Marketplace API** (`Artesanal-Marketplace-Backend`) y lista para desplegarse en **GitHub Pages** mediante **GitHub Actions**.

## Funcionalidades principales
- **Home y Catálogo E-commerce:** Buscador global por categoría y texto, filtros de envío gratis, ordenamiento (*menor precio*, *mayor precio*, *mejor calificados*) y tarjetas con insignia de descuento y favoritos.
- **Ficha de Producto (`#/producto/{id}`):** Galería multi-imagen con miniaturas interactivas, ficha técnica artesanal, *Buy Box*, tarjeta del vendedor verificado, **Preguntas y Respuestas** al vendedor y **Opiniones/Reseñas** con desglose de estrellas.
- **Perfil Público de Tienda (`#/tienda/{idVendedor}`):** Presentación del taller artesanal, reputación, ventas completadas y catálogo filtrado.
- **Carrito y Checkout Multi-Paso (`#/carrito`, `#/checkout`):** Cupones de descuento (`ARTESANO10`, `BIENVENIDO15`), direcciones guardadas, **agregar tarjeta de pago** con vista previa interactiva, confirmación y rastreo visual en **Mis Pedidos** (`#/mis-pedidos`).
- **Mi Cuenta, Favoritos, Panel Vendedor y Administración:** Gestión de direcciones/tarjetas, lista de deseos, control de estados de envío, publicación multi-imagen de productos y reporte analítico de ventas.
- **Botones de datos de prueba:** En todos los formularios (login, registro, preguntas, reseñas, direcciones, tarjetas y alta de productos).
- **Modo Dual automático (Live API + Modo Demo GitHub Pages):** Si el backend en `http://localhost:5161` está activo, consume SQL Server en vivo; si se abre desde GitHub Pages sin servidor encendido, activa automáticamente el almacenamiento demo en `localStorage`.

## Cómo ejecutarlo localmente
```bash
python -m http.server 5500
```
Abre `http://localhost:5500`.

## Despliegue en GitHub Pages
El repositorio incluye `.github/workflows/deploy-pages.yml`. En GitHub ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions** para publicar automáticamente:
- **Tienda principal:** `https://cesarp-prado.github.io/Artesanal-Marketplace/`
- **Presentación Interactiva 3D con Guía IA:** `https://cesarp-prado.github.io/Artesanal-Marketplace/presentacion/`

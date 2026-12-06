# Artesanal Marketplace — Frontend Web

Interfaz web ligera (HTML5, CSS3 y JavaScript modular sin dependencias) diseñada para consumir los servicios REST de **Artesanal Marketplace API** (`Artesanal-Marketplace-Backend`).

## Funcionalidades incluidas
- **Catálogo público:** Búsqueda por nombre, filtro por categoría y disponibilidad en tiempo real.
- **Autenticación JWT y RBAC:** Registro, inicio de sesión y botones de acceso rápido para probar los roles `Cliente`, `Vendedor` y `Administrador`.
- **Carrito y pedidos (Cliente):** Validación de dirección mediante servicio de geolocalización, creación de orden transaccional, simulación de pago webhook y consulta de historial (`Mis Pedidos`).
- **Panel de Vendedor:** Alta, edición y desactivación lógica de productos propios junto con métricas de ventas y productos más vendidos.
- **Panel de Administración:** Consulta de usuarios filtrada por rol.

## Cómo ejecutarlo localmente

1. Asegúrate de tener corriendo el backend en `http://localhost:5161` (ver repositorio `Artesanal-Marketplace-Backend`).
2. Sirve esta carpeta con cualquier servidor estático local, por ejemplo:

```bash
python -m http.server 5500
```

3. Abre en tu navegador:
   - `http://localhost:5500`

> Desde el campo superior **API** puedes cambiar la URL base si el backend corre en otro puerto.

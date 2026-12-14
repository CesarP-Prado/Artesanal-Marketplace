<div align="center">

# 🏺 Mercado Artesanal — Frontend Web & Presentación 3D

**Plataforma e-commerce para talleres artesanales mexicanos (estilo Mercado Libre / Amazon) + Presentación Interactiva guiada por personaje 2.5D/3D.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript ES6+](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-En_Línea-014F83?style=for-the-badge&logo=githubpages&logoColor=white)](https://cesarp-prado.github.io/Artesanal-Marketplace/)
[![Backend API](https://img.shields.io/badge/Backend-ASP.NET_Core_9-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://github.com/CesarP-Prado/Artesanal-Marketplace-Backend)

[🛒 Abrir Tienda (.io)](https://cesarp-prado.github.io/Artesanal-Marketplace/) · [🎭 Ver Presentación Interactiva](https://cesarp-prado.github.io/Artesanal-Marketplace/presentacion/) · [⚙️ Repositorio Backend](https://github.com/CesarP-Prado/Artesanal-Marketplace-Backend)

</div>

---

## 📌 Descripción General

**Mercado Artesanal** conecta directamente a talleres de **Oaxaca, Chiapas, Taxco y Michoacán** con compradores de todo el país mediante una experiencia de comercio electrónico moderna, sin dependencias ni frameworks externos en el cliente.

El proyecto opera con **Modo Dual Automático**:
- **En GitHub Pages (`*.github.io`):** Si no detecta un servidor local encendido, activa automáticamente el **Modo Demo local** (`js/mockStore.js` sobre `localStorage`) con los 14 productos, 4 talleres, reseñas, preguntas y flujos de compra precargados.
- **Conectado al Backend local (`ASP.NET Core + SQL Server`):** Permite apuntar la propia página `.io` (o una copia local) hacia `http://localhost:5161` desde el modal **`API`** para consumir datos reales en vivo con JWT, procedimientos almacenados y validación geográfica.

```mermaid
flowchart LR
    U["👤 Navegador Web<br/>(GitHub Pages .io o Local :5500)"] --> R{"¿Modo Demo activo?"}
    R -- "Sí (sin servidor)" --> M["💾 js/mockStore.js<br/>(localStorage en navegador)"]
    R -- "No (API en vivo)" --> API["⚙️ ASP.NET Core 9 API<br/>(http://localhost:5161)"]
    API --> SQL[("🗄️ SQL Server 2022<br/>27 Stored Procedures")]
    API --> EXT["🌍 OpenStreetMap / Webhooks"]
```

---

## ✨ Funcionalidades Principales

| Módulo | Qué incluye |
| :--- | :--- |
| **🏠 Catálogo y Búsqueda** | Buscador por nombre y categoría, filtro de **envío gratis**, ordenamiento (*relevancia, menor precio, mayor precio, mejor calificados*), insignias de descuento y favoritos. |
| **🔎 Ficha de Producto (`#/producto/{id}`)** | Galería multi-imagen interactiva, ficha técnica artesanal (*materiales, técnica, origen*), *Buy Box*, tarjeta de reputación del taller, **Preguntas y Respuestas** y **Reseñas** con desglose de estrellas. |
| **🏪 Tiendas Públicas (`#/tienda/{idVendedor}`)** | Perfil propio por taller con ubicación, biografía, calificación promedio y catálogo filtrado. |
| **🛒 Carrito y Checkout (`#/carrito`, `#/checkout`)** | Cupones de descuento (`ARTESANO10`, `BIENVENIDO15`), gestión de direcciones, **alta de tarjeta con vista previa interactiva** y confirmación con rastreo visual en **Mis Pedidos** (`#/mis-pedidos`). |
| **🛠️ Panel Vendedor y Admin** | Control de estados de envío (*Confirmado → En preparación → Enviado → Entregado*), publicación multi-imagen, respuestas a clientes y métricas analíticas. |
| **🧪 Botones de Datos de Prueba** | Rellenado automático a 1 clic en login, registro, preguntas, reseñas, direcciones, tarjetas y alta de productos. |
| **🎭 Presentación Interactiva (`/presentacion/`)** | Guía animado 2.5D con *lip-sync* por Web Audio, voz conversacional, tipografía cinética, reacciones al comportamiento del usuario y portal 3D hacia la tienda. |

---

## 🌐 Cómo usar la página `.io` con tu Backend local

Puedes usar la tienda desplegada en **`https://cesarp-prado.github.io/Artesanal-Marketplace/`** de dos formas:

### Opción 1 — Modo Demo instantáneo (sin instalar nada)
1. Entra a [`https://cesarp-prado.github.io/Artesanal-Marketplace/`](https://cesarp-prado.github.io/Artesanal-Marketplace/).
2. Verás la insignia **`● Modo Demo (GitHub Pages)`** en la barra superior.
3. Usa los botones de inicio rápido en **"Mi Cuenta & Listas"** o rellena cualquier formulario con el botón **Datos de prueba**.

### Opción 2 — Página `.io` conectada a tu Backend local + SQL Server
1. Levanta primero el backend local en `http://localhost:5161` siguiendo la guía de [Artesanal-Marketplace-Backend](https://github.com/CesarP-Prado/Artesanal-Marketplace-Backend) (o en la sección inferior de este README).
2. Abre [`https://cesarp-prado.github.io/Artesanal-Marketplace/`](https://cesarp-prado.github.io/Artesanal-Marketplace/) en **Google Chrome** o **Microsoft Edge**.
3. En la esquina derecha de la barra de categorías, haz clic en el botón **`API`** (o **`Cambiar modo`**).
4. En el modal **Conexión Backend / Modo Demo**:
   - Verifica que **URL Base de la API REST** sea `http://localhost:5161`.
   - Haz clic en **`⚡ Probar conexión`** (debe responder *HTTP 200* y desmarcar automáticamente **Usar Modo Demo local**).
   - Pulsa **`Aplicar configuración`**.
5. La insignia superior cambiará a **`● API en vivo (SQL Server)`** y todas las consultas, logins JWT, carritos y pedidos correrán directo contra tu SQL Server local.

> **Nota sobre navegadores:** Chrome y Edge en escritorio consideran `http://localhost` un origen seguro cuando se llama desde `https://*.github.io`. Si usas Firefox/Safari estricto o pruebas desde otro dispositivo, ejecuta también el frontend en local (paso siguiente).

---

## 💻 Cómo montar ambos repositorios en local (paso a paso)

### Requisitos previos
- **Git**
- **SDK de .NET 9.0** (`dotnet --version`)
- **Docker Desktop** *(recomendado para SQL Server 2022)* o **SQL Server 2022 local** con `sqlcmd` / SSMS
- **Python 3** (o Node.js / extensión *Live Server* de VS Code) para servir archivos estáticos del frontend

### 1. Clonar ambos repositorios
```bash
git clone https://github.com/CesarP-Prado/Artesanal-Marketplace-Backend.git
git clone https://github.com/CesarP-Prado/Artesanal-Marketplace.git
```

### 2. Levantar SQL Server y la API Backend (`:5161`)
```bash
cd Artesanal-Marketplace-Backend

# Levantar contenedor SQL Server 2022 (puerto 1433)
docker compose up -d
```
Espera ~10 segundos a que SQL Server inicialice y ejecuta los dos scripts de base de datos:
```powershell
# PowerShell (Windows)
Get-Content DatabaseScripts/01_esquema_inicial.sql -Raw | docker exec -i artesanal-sqlserver /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "Artesanal2026!" -C
Get-Content DatabaseScripts/02_stored_procedures.sql -Raw | docker exec -i artesanal-sqlserver /opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P "Artesanal2026!" -C
```
*(Si usas Linux/macOS/Git Bash: reemplaza `Get-Content ... -Raw |` por `docker exec -i artesanal-sqlserver /opt/mssql-tools18/bin/sqlcmd ... -i` o `cat ... |`).*

Luego compila y arranca la API:
```bash
dotnet restore
dotnet build
dotnet run
```
Al iniciar por primera vez, **`DatabaseSeeder`** poblará automáticamente los usuarios, 4 talleres, 14 productos, reseñas y pedidos iniciales.  
Swagger UI quedará disponible en **`http://localhost:5161/swagger`**.

### 3. Levantar Frontend + Presentación en local (`:5500`)
En una segunda terminal:
```bash
cd Artesanal-Marketplace
python -m http.server 5500
```
*(Alternativa con Node.js: `npx serve -p 5500 .`)*

Abre en tu navegador:
- **Tienda Frontend:** [`http://localhost:5500/`](http://localhost:5500/) *(en `localhost` desactiva el Modo Demo por defecto y se conecta directo a `http://localhost:5161`)*
- **Presentación Interactiva 3D:** [`http://localhost:5500/presentacion/`](http://localhost:5500/presentacion/)

---

## 🔑 Cuentas Demo y Cupones Precargados

| Rol | Correo | Contraseña | Descripción |
| :--- | :--- | :--- | :--- |
| **Cliente** | `cliente@artesanal.mx` | `Cliente123!` | Compra, reseñas, preguntas, favoritos y rastreo |
| **Vendedor (Oaxaca)** | `vendedor@artesanal.mx` | `Vendedor123!` | Taller Barro y Copal Oaxaca |
| **Vendedor (Chiapas)** | `textiles@artesanal.mx` | `Vendedor123!` | Manos Textiles de Chiapas |
| **Vendedor (Taxco)** | `plateria@artesanal.mx` | `Vendedor123!` | Platería Filigrana Taxco |
| **Vendedor (Michoacán)** | `palma@artesanal.mx` | `Vendedor123!` | Arte en Palma y Madera Michoacán |
| **Administrador** | `admin@artesanal.mx` | `Admin123!` | Gestión global de usuarios y reportes |

- **Cupones activos en Checkout:** `ARTESANO10` (`10%` de descuento) y `BIENVENIDO15` (`15%` de descuento).

---

## 📁 Estructura del Repositorio

```text
Artesanal-Marketplace/
├── .github/workflows/
│   └── deploy-pages.yml      # Despliegue automático a GitHub Pages
├── css/
│   └── styles.css            # Estilos responsive (tema claro Mercado Libre/Amazon)
├── js/
│   ├── api.js                # Cliente REST + interruptor automático Demo / Live
│   ├── app.js                # Vistas, estado, modales y flujos e-commerce
│   └── mockStore.js          # Motor demo en localStorage (14 productos y talleres)
├── presentacion/
│   ├── assets/               # Renders 3D del personaje guía
│   ├── audio/                # 14 locuciones WAV generadas con Gemini TTS
│   ├── css/showcase.css      # Layout adaptable para laptop y desktop
│   ├── js/characterRig.js    # Rig SVG 2.5D articulado con lip-sync y expresiones
│   ├── js/showcase.js        # Máquina de estados, tipografía cinética y eventos
│   └── index.html            # Presentación interactiva con guía
├── index.html                # Entrada principal de la tienda
└── README.md
```

---

## 🚀 Despliegue en GitHub Pages

El flujo [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) publica automáticamente en cada `push` a `main`:
1. Ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
2. URLs publicadas:
   - **Tienda principal:** `https://cesarp-prado.github.io/Artesanal-Marketplace/`
   - **Presentación Interactiva:** `https://cesarp-prado.github.io/Artesanal-Marketplace/presentacion/`

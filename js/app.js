import {
  apiRequest,
  clearAuth,
  getApiBase,
  getAuth,
  isDemoMode,
  saveAuth,
  setApiBase,
  setDemoMode,
} from "./api.js";

const FALLBACK_IMG = "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80";

const state = {
  categories: [],
  products: [],
  favoritesIds: new Set(),
  cart: JSON.parse(localStorage.getItem("artesanal_cart_v2") || "[]"),
  coupon: localStorage.getItem("artesanal_coupon") || "",
  activeCategory: "",
  activeSearch: "",
  activeSort: "",
  freeShipOnly: false,
};

const $ = (id) => document.getElementById(id);

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function money(val) {
  return `$${Number(val || 0).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function stars(rating) {
  const n = Math.round(Number(rating || 0));
  return "★".repeat(Math.max(0, Math.min(5, n))) + "☆".repeat(Math.max(0, 5 - n));
}

function showToast(msg, isError = false) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.toggle("error", isError);
  t.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.add("hidden"), 3500);
}

function toggleModal(id, open) {
  $(id).classList.toggle("hidden", !open);
}

function saveCart() {
  localStorage.setItem("artesanal_cart_v2", JSON.stringify(state.cart));
  $("cartCount").textContent = String(state.cart.reduce((acc, i) => acc + i.cantidad, 0));
}

function updateModeUI() {
  const badge = $("modeBadge");
  const demo = isDemoMode();
  badge.textContent = demo ? "● Modo Demo (GitHub Pages)" : "● API en vivo (SQL Server)";
  badge.classList.toggle("demo", demo);
  $("chkDemoMode").checked = demo;
  $("apiBaseInput").value = getApiBase();
}

function updateAuthUI() {
  const user = getAuth()?.usuario;
  const authArea = $("authArea");

  if (!user) {
    authArea.innerHTML = `<button type="button" class="account-trigger" id="btnOpenAuth">Hola, identifícate<strong>Mi Cuenta &amp; Listas</strong></button>`;
    $("btnOpenAuth").addEventListener("click", () => toggleModal("authModal", true));
    state.favoritesIds = new Set();
    $("favCount").textContent = "0";
    return;
  }

  const vendorLink = ["Vendedor", "Administrador"].includes(user.rol)
    ? `<a href="#/vendedor">Panel de Vendedor</a>` : "";
  const adminLink = user.rol === "Administrador"
    ? `<a href="#/admin">Administración</a>` : "";

  authArea.innerHTML = `
    <div class="account-menu">
      <button type="button" class="account-trigger" id="btnToggleAccountMenu">
        Hola, ${esc(user.nombre.split(" ")[0])} (${esc(user.rol)})
        <strong>Mi Cuenta ▾</strong>
      </button>
      <div class="account-dropdown hidden" id="accountDropdown">
        <a href="#/cuenta">Mi Cuenta (Direcciones y Tarjetas)</a>
        <a href="#/mis-pedidos">Mis Pedidos y Rastreo</a>
        <a href="#/favoritos">Mis Favoritos</a>
        ${vendorLink}
        ${adminLink}
        <button type="button" id="btnLogout">Cerrar Sesión</button>
      </div>
    </div>
  `;

  $("btnToggleAccountMenu").addEventListener("click", (e) => {
    e.stopPropagation();
    $("accountDropdown").classList.toggle("hidden");
  });
  $("btnLogout").addEventListener("click", () => {
    clearAuth();
    updateAuthUI();
    window.location.hash = "#/";
    showToast("Sesión cerrada.");
  });
}

// ---------- CARGA INICIAL ----------
async function loadCategories() {
  try {
    const res = await apiRequest("/api/categorias");
    state.categories = res.data || [];
    $("globalCatSelect").innerHTML = `<option value="">Todas</option>` +
      state.categories.map((c) => `<option value="${c.idCategoria}">${esc(c.nombre)}</option>`).join("");
    $("prodCategory").innerHTML = state.categories.map((c) => `<option value="${c.idCategoria}">${esc(c.nombre)}</option>`).join("");
    $("subbarCategories").innerHTML = `<button class="cat-chip ${!state.activeCategory ? "active" : ""}" data-cat="">Todas</button>` +
      state.categories.map((c) => `<button class="cat-chip ${state.activeCategory == c.idCategoria ? "active" : ""}" data-cat="${c.idCategoria}">${esc(c.nombre)}</button>`).join("");

    $("subbarCategories").querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.dataset.cat;
        $("globalCatSelect").value = state.activeCategory;
        window.location.hash = "#/";
        loadProducts();
      });
    });
  } catch (err) {
    showToast(err.message, true);
  }
}

async function syncFavoritesIds() {
  if (!getAuth()) return;
  try {
    const res = await apiRequest("/api/favoritos", { auth: true });
    state.favoritesIds = new Set((res.data || []).map((p) => p.idProducto));
    $("favCount").textContent = String(state.favoritesIds.size);
  } catch { /* ignore */ }
}

async function loadProducts() {
  const params = new URLSearchParams();
  if (state.activeCategory) params.set("categoriaId", state.activeCategory);
  if (state.activeSearch) params.set("nombre", state.activeSearch);
  if (state.activeSort) params.set("orden", state.activeSort);
  const qs = params.toString() ? `?${params.toString()}` : "";

  try {
    const res = await apiRequest(`/api/productos${qs}`);
    let items = res.data || [];
    if (state.freeShipOnly) items = items.filter((p) => p.envioGratis);
    state.products = items;
    renderProductGrid("catalogGrid", items);
    $("resultsCount").textContent = `${items.length} artesanía${items.length === 1 ? "" : "s"}`;
  } catch (err) {
    $("catalogGrid").innerHTML = `<div class="card">Error cargando catálogo: ${esc(err.message)}</div>`;
  }
}

function renderProductGrid(containerId, items) {
  const grid = $(containerId);
  if (!items.length) {
    grid.innerHTML = `<div class="card">No se encontraron productos con estos filtros.</div>`;
    return;
  }

  grid.innerHTML = items.map((p) => {
    const isFav = state.favoritesIds.has(p.idProducto);
    const pct = p.precioAnterior && p.precioAnterior > p.precio
      ? Math.round((1 - p.precio / p.precioAnterior) * 100)
      : 0;
    return `
      <article class="product-card">
        <a href="#/producto/${p.idProducto}" class="card-media">
          <img src="${esc(p.imagenUrl || FALLBACK_IMG)}" alt="${esc(p.nombre)}" onerror="this.src='${FALLBACK_IMG}'" />
          ${pct > 0 ? `<span class="discount-badge">${pct}% OFF</span>` : ""}
        </a>
        <button type="button" class="fav-float ${isFav ? "active" : ""}" data-fav-id="${p.idProducto}" title="Guardar en favoritos">♥</button>
        <div class="card-body">
          <a href="#/producto/${p.idProducto}" class="card-title">${esc(p.nombre)}</a>
          <div class="rating-row">${stars(p.calificacionPromedio || 5)} <span>(${p.totalResenas || 0})</span></div>
          <div class="price-block">
            ${p.precioAnterior ? `<span class="old-price">${money(p.precioAnterior)}</span>` : ""}
            <span class="curr-price">${money(p.precio)}</span>
          </div>
          ${p.envioGratis ? `<div class="free-ship">Envío gratis · ${esc(p.tiempoEnvio || "Llega en 2-4 días")}</div>` : `<div class="muted-text">${esc(p.tiempoEnvio || "")}</div>`}
          <div class="seller-line">Por <a href="#/tienda/${p.idVendedor}"><strong>${esc(p.vendedor)}</strong></a> · ${esc(p.ciudadVendedor)}</div>
          <button type="button" class="btn btn-primary btn-sm full-width" data-add-cart="${p.idProducto}" ${p.stock < 1 ? "disabled" : ""}>
            ${p.stock < 1 ? "Agotado" : "Agregar al carrito"}
          </button>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-add-cart]").forEach((b) => {
    b.addEventListener("click", () => {
      const prod = items.find((x) => x.idProducto === Number(b.dataset.addCart));
      if (prod) addToCart(prod, 1);
    });
  });

  grid.querySelectorAll("[data-fav-id]").forEach((b) => {
    b.addEventListener("click", () => toggleFavorite(Number(b.dataset.favId)));
  });
}

async function toggleFavorite(idProducto) {
  if (!getAuth()) {
    toggleModal("authModal", true);
    showToast("Inicia sesión para guardar favoritos.", true);
    return;
  }
  const exists = state.favoritesIds.has(idProducto);
  try {
    await apiRequest(`/api/favoritos/${idProducto}`, { method: exists ? "DELETE" : "POST", auth: true });
    if (exists) state.favoritesIds.delete(idProducto);
    else state.favoritesIds.add(idProducto);
    $("favCount").textContent = String(state.favoritesIds.size);
    showToast(exists ? "Eliminado de favoritos." : "Guardado en favoritos.");
    route();
  } catch (err) {
    showToast(err.message, true);
  }
}

function addToCart(prod, qty = 1) {
  const existing = state.cart.find((c) => c.idProducto === prod.idProducto);
  if (existing) {
    if (existing.cantidad + qty > prod.stock) {
      showToast(`Solo hay ${prod.stock} unidades disponibles.`, true);
      return;
    }
    existing.cantidad += qty;
  } else {
    state.cart.push({
      idProducto: prod.idProducto,
      nombre: prod.nombre,
      precio: prod.precio,
      imagenUrl: prod.imagenUrl || FALLBACK_IMG,
      stock: prod.stock,
      cantidad: qty,
    });
  }
  saveCart();
  showToast(`"${prod.nombre}" agregado al carrito.`);
}

// ---------- VISTA: DETALLE DE PRODUCTO ----------
async function renderProductDetail(idProducto) {
  const box = $("productDetailContainer");
  box.innerHTML = `<div class="card">Cargando ficha de producto...</div>`;
  try {
    const res = await apiRequest(`/api/productos/${idProducto}`);
    const p = res.data;
    const imgs = (p.imagenes && p.imagenes.length) ? p.imagenes : [p.imagenUrl || FALLBACK_IMG];
    const pct = p.precioAnterior && p.precioAnterior > p.precio ? Math.round((1 - p.precio / p.precioAnterior) * 100) : 0;
    const user = getAuth()?.usuario;
    const canAnswer = user && (user.rol === "Administrador" || user.idUsuario === p.idVendedor);

    const counts = [5, 4, 3, 2, 1].map((s) => ({
      star: s,
      count: (p.resenas || []).filter((r) => r.calificacion === s).length,
    }));
    const totalRev = (p.resenas || []).length || 1;

    const related = state.products.filter((x) => x.idCategoria === p.idCategoria && x.idProducto !== p.idProducto).slice(0, 4);

    box.innerHTML = `
      <div class="breadcrumb">
        <a href="#/">Inicio</a> <span>›</span>
        <a href="#/" data-crumb-cat="${p.idCategoria}">${esc(p.categoria)}</a> <span>›</span>
        <strong>${esc(p.nombre)}</strong>
      </div>

      <div class="detail-grid">
        <div class="gallery-wrap">
          <div class="thumbs-col">
            ${imgs.map((u, idx) => `
              <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-thumb="${esc(u)}">
                <img src="${esc(u)}" alt="Miniatura ${idx + 1}" onerror="this.src='${FALLBACK_IMG}'" />
              </button>
            `).join("")}
          </div>
          <div class="main-viewer">
            <img id="detailMainImg" src="${esc(imgs[0])}" alt="${esc(p.nombre)}" onerror="this.src='${FALLBACK_IMG}'" />
          </div>
        </div>

        <div>
          <span class="badge">${esc(p.categoria)}</span> · <span class="muted-text">${p.totalVendidos || 0} vendidos</span>
          <h1 style="margin:8px 0 6px; font-size:1.45rem;">${esc(p.nombre)}</h1>
          <div class="rating-row" style="margin-bottom:10px;">
            ${stars(p.calificacionPromedio || 5)} <span>${Number(p.calificacionPromedio || 5).toFixed(1)} (${p.totalResenas || 0} opiniones)</span>
          </div>
          <div class="price-block" style="margin-bottom:10px;">
            ${p.precioAnterior ? `<span class="old-price">${money(p.precioAnterior)}</span>` : ""}
            <span class="curr-price" style="font-size:1.8rem;">${money(p.precio)}</span>
            ${pct > 0 ? `<span class="badge badge-ok">${pct}% OFF</span>` : ""}
          </div>
          <p>${esc(p.descripcion)}</p>

          <h4>Ficha técnica artesanal</h4>
          <table class="specs-table">
            <tr><td>Materiales</td><td>${esc(p.materiales || "Insumos artesanales naturales")}</td></tr>
            <tr><td>Técnica</td><td>${esc(p.tecnica || "Elaboración manual tradicional")}</td></tr>
            <tr><td>Origen</td><td>${esc(p.origen || p.ciudadVendedor)}</td></tr>
            <tr><td>Tiempo de envío</td><td>${esc(p.tiempoEnvio || "Llega en 2-4 días")}</td></tr>
          </table>
        </div>

        <div>
          <div class="buy-box">
            <div class="${p.envioGratis ? "free-ship" : "muted-text"}" style="font-size:0.95rem;">
              ${p.envioGratis ? "Envío GRATIS a todo el país" : "Envío estándar disponible"}
            </div>
            <p class="muted-text">Stock disponible: <strong>${p.stock} unidades</strong></p>
            <div class="form-stack">
              <label>Cantidad
                <select id="detailQty">
                  ${Array.from({ length: Math.min(10, Math.max(1, p.stock)) }, (_, i) => `<option value="${i + 1}">${i + 1} unidad${i > 0 ? "es" : ""}</option>`).join("")}
                </select>
              </label>
              <button type="button" class="btn btn-amber full-width" id="btnBuyNow" ${p.stock < 1 ? "disabled" : ""}>Comprar ahora</button>
              <button type="button" class="btn btn-primary full-width" id="btnDetailAddCart" ${p.stock < 1 ? "disabled" : ""}>Agregar al carrito</button>
              <button type="button" class="btn btn-outline full-width" id="btnDetailFav">
                ${state.favoritesIds.has(p.idProducto) ? "♥ En tus favoritos" : "♡ Guardar en favoritos"}
              </button>
            </div>
            <p class="muted-text" style="margin-top:10px; font-size:0.8rem;">✓ Compra Protegida: recibe tu artesanía o te devolvemos tu dinero.</p>
          </div>

          <div class="seller-box">
            <small class="muted-text">Vendido por taller verificado</small>
            <h4 style="margin:4px 0;">${esc(p.vendedor)} ${p.vendedorVerificado ? '<span class="badge badge-ok">Verificado</span>' : ""}</h4>
            <p class="muted-text" style="margin:4px 0 10px;">Ubicación: ${esc(p.ciudadVendedor)}</p>
            <a href="#/tienda/${p.idVendedor}" class="btn btn-outline btn-sm full-width">Ver perfil del vendedor</a>
          </div>
        </div>
      </div>

      <!-- Preguntas y Respuestas -->
      <div class="qa-section">
        <div class="section-head">
          <h3>Preguntas y respuestas al vendedor</h3>
          <button type="button" class="btn btn-outline btn-sm" id="btnFillQuestionDemo">Llenar pregunta de prueba</button>
        </div>
        <form id="questionForm" class="inline-controls" style="margin-bottom:14px;">
          <input type="text" id="questionInput" style="flex:1; padding:10px; border:1px solid var(--border); border-radius:8px;" placeholder="Escribe tu duda sobre medidas, cuidados o envíos..." required />
          <button type="submit" class="btn btn-primary">Preguntar</button>
        </form>
        <div id="qaList">
          ${(p.preguntas || []).length ? p.preguntas.map((q) => `
            <div class="qa-item">
              <div><strong>${esc(q.pregunta)}</strong> <small class="muted-text">· ${esc(q.autor)}</small></div>
              ${q.respuesta
                ? `<div class="qa-answer"><strong>Respuesta del taller:</strong> ${esc(q.respuesta)}</div>`
                : canAnswer
                  ? `<div class="inline-controls" style="margin-top:8px;">
                      <input type="text" id="ans_${q.idPregunta}" placeholder="Responder al comprador..." style="flex:1; padding:6px 10px; border:1px solid var(--border); border-radius:6px;" />
                      <button type="button" class="btn btn-sm btn-primary" data-ans-btn="${q.idPregunta}">Responder</button>
                    </div>`
                  : `<small class="muted-text">Pendiente de respuesta del vendedor.</small>`
              }
            </div>
          `).join("") : `<p class="muted-text">Aún no hay preguntas. ¡Sé el primero en consultar al artesano!</p>`}
        </div>
      </div>

      <!-- Reseñas -->
      <div class="reviews-section">
        <div class="section-head">
          <h3>Opiniones de compradores</h3>
          <button type="button" class="btn btn-outline btn-sm" id="btnFillReviewDemo">Rellenar reseña de prueba</button>
        </div>
        <div class="rating-summary">
          <div>
            <div class="big-score">${Number(p.calificacionPromedio || 5).toFixed(1)}</div>
            <div class="rating-row">${stars(p.calificacionPromedio || 5)}</div>
            <small class="muted-text">${p.totalResenas || 0} calificaciones</small>
          </div>
          <div>
            ${counts.map((c) => `
              <div class="bar-row">
                <span>${c.star} ★</span>
                <div class="bar-track"><div class="bar-fill" style="width:${Math.round((c.count / totalRev) * 100)}%"></div></div>
                <span>${c.count}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <form id="reviewForm" class="form-stack card" style="margin-bottom:16px; background:#f8fafc;">
          <div class="grid-2">
            <label>Calificación
              <select id="revStars">
                <option value="5">5 estrellas — Excelente</option>
                <option value="4">4 estrellas — Muy bueno</option>
                <option value="3">3 estrellas — Bueno</option>
                <option value="2">2 estrellas — Regular</option>
                <option value="1">1 estrella — Mejorable</option>
              </select>
            </label>
            <label>Título breve
              <input type="text" id="revTitle" placeholder="Ej. Acabado impecable" />
            </label>
          </div>
          <label>Tu opinión
            <textarea id="revComment" rows="2" required placeholder="Cuéntanos tu experiencia con esta artesanía..."></textarea>
          </label>
          <button type="submit" class="btn btn-primary btn-sm" style="width:fit-content;">Publicar opinión</button>
        </form>

        ${(p.resenas || []).length ? p.resenas.map((r) => `
          <div class="review-item">
            <div class="rating-row">${stars(r.calificacion)} <strong>${esc(r.titulo || "")}</strong></div>
            <p style="margin:4px 0;">${esc(r.comentario)}</p>
            <small class="muted-text">Por ${esc(r.autor)} · ${new Date(r.fecha).toLocaleDateString("es-MX")}</small>
          </div>
        `).join("") : `<p class="muted-text">Todavía no hay reseñas escritas para este producto.</p>`}
      </div>

      ${related.length ? `<h3 style="margin-bottom:12px;">Productos relacionados</h3><div id="relatedGrid" class="products-grid"></div>` : ""}
    `;

    if (related.length) renderProductGrid("relatedGrid", related);

    box.querySelectorAll("[data-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        box.querySelectorAll(".thumb-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        $("detailMainImg").src = btn.dataset.thumb;
      });
    });

    box.querySelector("[data-crumb-cat]")?.addEventListener("click", () => {
      state.activeCategory = String(p.idCategoria);
      $("globalCatSelect").value = state.activeCategory;
      loadProducts();
    });

    $("btnDetailAddCart").addEventListener("click", () => addToCart(p, Number($("detailQty").value)));
    $("btnBuyNow").addEventListener("click", () => {
      addToCart(p, Number($("detailQty").value));
      window.location.hash = "#/checkout";
    });
    $("btnDetailFav").addEventListener("click", () => toggleFavorite(p.idProducto));

    $("btnFillQuestionDemo").addEventListener("click", () => {
      $("questionInput").value = "¿Cuentan con envío protegido y empaque especial para regalo?";
    });
    $("btnFillReviewDemo").addEventListener("click", () => {
      $("revStars").value = "5";
      $("revTitle").value = "Trabajo artesanal sobresaliente";
      $("revComment").value = "Excelente atención del taller, los detalles hechos a mano superaron mis expectativas.";
    });

    $("questionForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!getAuth()) return toggleModal("authModal", true);
      try {
        await apiRequest(`/api/productos/${p.idProducto}/preguntas`, {
          method: "POST", auth: true, body: { pregunta: $("questionInput").value.trim() },
        });
        showToast("Pregunta enviada al vendedor.");
        renderProductDetail(p.idProducto);
      } catch (err) { showToast(err.message, true); }
    });

    box.querySelectorAll("[data-ans-btn]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const qid = btn.dataset.ansBtn;
        const val = $(`ans_${qid}`).value.trim();
        if (!val) return;
        try {
          await apiRequest(`/api/productos/preguntas/${qid}/responder`, {
            method: "POST", auth: true, body: { respuesta: val },
          });
          showToast("Respuesta publicada.");
          renderProductDetail(p.idProducto);
        } catch (err) { showToast(err.message, true); }
      });
    });

    $("reviewForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!getAuth()) return toggleModal("authModal", true);
      try {
        await apiRequest(`/api/productos/${p.idProducto}/resenas`, {
          method: "POST", auth: true,
          body: {
            calificacion: Number($("revStars").value),
            titulo: $("revTitle").value.trim(),
            comentario: $("revComment").value.trim(),
          },
        });
        showToast("Opinión publicada.");
        renderProductDetail(p.idProducto);
      } catch (err) { showToast(err.message, true); }
    });
  } catch (err) {
    box.innerHTML = `<div class="card">No se pudo cargar el producto: ${esc(err.message)}</div>`;
  }
}

// ---------- VISTA: TIENDA PUBLICA ----------
async function renderStoreProfile(idVendedor) {
  const box = $("storeProfileContainer");
  box.innerHTML = `<div class="card">Cargando perfil del taller...</div>`;
  try {
    const res = await apiRequest(`/api/tiendas/${idVendedor}`);
    const s = res.data;
    box.innerHTML = `
      <div class="store-banner">
        <div>
          <span class="badge badge-ok">Artesano Verificado</span>
          <h1 style="margin:8px 0 4px;">${esc(s.nombre)}</h1>
          <p style="margin:0 0 8px; color:#dbeafe;">${esc(s.descripcionTaller)}</p>
          <small>Ciudad: <strong>${esc(s.ciudad)}</strong></small>
        </div>
        <div class="stats-grid" style="margin:0; min-width:300px;">
          <div class="stat-card" style="color:var(--ink);"><small>Reputación</small><strong>${Number(s.calificacionPromedio).toFixed(1)} ★</strong></div>
          <div class="stat-card" style="color:var(--ink);"><small>Ventas</small><strong>${s.ventasCompletadas}</strong></div>
        </div>
      </div>
      <h3>Catálogo del taller (${s.productos.length} piezas)</h3>
      <div id="storeProductsGrid" class="products-grid"></div>
    `;
    renderProductGrid("storeProductsGrid", s.productos || []);
  } catch (err) {
    box.innerHTML = `<div class="card">${esc(err.message)}</div>`;
  }
}

// ---------- VISTA: CARRITO ----------
function renderCartView() {
  const box = $("cartViewContainer");
  if (!state.cart.length) {
    box.innerHTML = `
      <div class="card">
        <h2>Tu carrito está vacío</h2>
        <p class="muted-text">Explora nuestras artesanías mexicanas y agrega tus favoritas.</p>
        <a href="#/" class="btn btn-primary">Ir al catálogo</a>
      </div>`;
    return;
  }

  const subtotal = state.cart.reduce((a, i) => a + i.precio * i.cantidad, 0);
  const pct = state.coupon.toUpperCase() === "ARTESANO10" ? 0.10 : state.coupon.toUpperCase() === "BIENVENIDO15" ? 0.15 : 0;
  const discount = subtotal * pct;
  const total = subtotal - discount;

  box.innerHTML = `
    <div class="cart-layout">
      <div class="card">
        <h2>Carrito de Compras (${state.cart.reduce((a, i) => a + i.cantidad, 0)} productos)</h2>
        ${state.cart.map((item, idx) => `
          <div class="cart-line">
            <img src="${esc(item.imagenUrl || FALLBACK_IMG)}" alt="${esc(item.nombre)}" />
            <div>
              <a href="#/producto/${item.idProducto}"><strong>${esc(item.nombre)}</strong></a>
              <div class="muted-text">${money(item.precio)} c/u</div>
              <div class="qty-ctrl" style="margin-top:8px;">
                <button type="button" data-qty-dec="${idx}">-</button>
                <span>${item.cantidad}</span>
                <button type="button" data-qty-inc="${idx}">+</button>
              </div>
            </div>
            <div style="text-align:right;">
              <strong>${money(item.precio * item.cantidad)}</strong><br/>
              <button type="button" class="btn btn-sm btn-danger" style="margin-top:8px;" data-rm-idx="${idx}">Eliminar</button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="card">
        <h3>Resumen de compra</h3>
        <div class="form-stack">
          <div class="section-head" style="margin:0;"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
          <div class="section-head" style="margin:0;"><span>Envío</span><strong class="free-ship">Gratis</strong></div>
          ${discount > 0 ? `<div class="section-head" style="margin:0;"><span>Descuento (${esc(state.coupon)})</span><strong class="free-ship">-${money(discount)}</strong></div>` : ""}
          <hr style="width:100%; border:none; border-top:1px solid var(--border);"/>
          <div class="section-head" style="margin:0; font-size:1.15rem;"><strong>Total</strong><strong>${money(total)}</strong></div>

          <div class="inline-controls">
            <input type="text" id="couponInput" value="${esc(state.coupon)}" placeholder="Cupón (ej. ARTESANO10)" style="flex:1;" />
            <button type="button" class="btn btn-outline btn-sm" id="btnApplyCoupon">Aplicar</button>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btnDemoCoupon">Usar cupón demo ARTESANO10</button>
          <a href="#/checkout" class="btn btn-amber full-width">Continuar compra</a>
        </div>
      </div>
    </div>
  `;

  box.querySelectorAll("[data-qty-dec]").forEach((b) => b.addEventListener("click", () => {
    const i = state.cart[Number(b.dataset.qtyDec)];
    if (i.cantidad > 1) i.cantidad -= 1;
    saveCart(); renderCartView();
  }));
  box.querySelectorAll("[data-qty-inc]").forEach((b) => b.addEventListener("click", () => {
    const i = state.cart[Number(b.dataset.qtyInc)];
    if (i.cantidad < (i.stock || 99)) i.cantidad += 1;
    saveCart(); renderCartView();
  }));
  box.querySelectorAll("[data-rm-idx]").forEach((b) => b.addEventListener("click", () => {
    state.cart.splice(Number(b.dataset.rmIdx), 1);
    saveCart(); renderCartView();
  }));
  $("btnApplyCoupon").addEventListener("click", () => {
    state.coupon = $("couponInput").value.trim().toUpperCase();
    localStorage.setItem("artesanal_coupon", state.coupon);
    renderCartView();
  });
  $("btnDemoCoupon").addEventListener("click", () => {
    state.coupon = "ARTESANO10";
    localStorage.setItem("artesanal_coupon", state.coupon);
    renderCartView();
    showToast("Cupón ARTESANO10 (10% OFF) aplicado.");
  });
}

// ---------- VISTA: CHECKOUT MULTI-PASO Y TARJETAS ----------
async function renderCheckoutView() {
  const box = $("checkoutViewContainer");
  const session = getAuth();
  if (!session) {
    box.innerHTML = `<div class="card"><h3>Inicia sesión para finalizar tu compra</h3><button type="button" class="btn btn-primary" id="btnCheckoutAuth">Iniciar Sesión</button></div>`;
    $("btnCheckoutAuth").addEventListener("click", () => toggleModal("authModal", true));
    return;
  }
  if (!state.cart.length) {
    window.location.hash = "#/carrito";
    return;
  }

  let addresses = [];
  let cards = [];
  try {
    const [aRes, cRes] = await Promise.all([
      apiRequest("/api/cuenta/direcciones", { auth: true }),
      apiRequest("/api/cuenta/tarjetas", { auth: true }),
    ]);
    addresses = aRes.data || [];
    cards = cRes.data || [];
  } catch { /* ignore */ }

  const subtotal = state.cart.reduce((a, i) => a + i.precio * i.cantidad, 0);
  const pct = state.coupon.toUpperCase() === "ARTESANO10" ? 0.10 : state.coupon.toUpperCase() === "BIENVENIDO15" ? 0.15 : 0;
  const discount = subtotal * pct;
  const total = subtotal - discount;

  box.innerHTML = `
    <div class="checkout-layout">
      <div class="stack-list">
        <div class="card">
          <div class="section-head">
            <h3>1. Dirección de envío</h3>
            <button type="button" class="btn btn-outline btn-sm" id="btnFillAddrDemo">Rellenar dirección de prueba</button>
          </div>
          ${addresses.length ? `
            <label style="font-size:0.86rem; font-weight:600; display:block; margin-bottom:10px;">Elegir dirección guardada:
              <select id="savedAddrSelect" style="width:100%; padding:8px; margin-top:4px; border-radius:6px; border:1px solid var(--border);">
                ${addresses.map((a) => `<option value="${esc(a.direccionCompleta)}">${esc(a.alias)} — ${esc(a.direccionCompleta)}</option>`).join("")}
                <option value="__new__">+ Usar otra dirección</option>
              </select>
            </label>
          ` : ""}
          <input type="text" id="chkAddressInput" value="${esc(addresses[0]?.direccionCompleta || "")}" placeholder="Calle, número, colonia, ciudad y estado" style="width:100%; padding:10px; border:1px solid var(--border); border-radius:8px;" />
        </div>

        <div class="card">
          <div class="section-head">
            <h3>2. Método de pago</h3>
            <button type="button" class="btn btn-outline btn-sm" id="btnToggleNewCard">+ Agregar tarjeta</button>
          </div>
          <label style="font-size:0.86rem; font-weight:600; display:block; margin-bottom:10px;">Seleccionar método:
            <select id="savedCardSelect" style="width:100%; padding:8px; margin-top:4px; border-radius:6px; border:1px solid var(--border);">
              ${cards.map((c) => `<option value="${esc(c.marca)} •••• ${esc(c.ultimos4)}">${esc(c.alias)} (${esc(c.marca)} •••• ${esc(c.ultimos4)} · Exp ${esc(c.expiracion)})</option>`).join("")}
              <option value="Pago Sandbox (Webhook)">Pago Sandbox instantáneo</option>
            </select>
          </label>

          <form id="inlineCardForm" class="form-stack hidden" style="margin-top:12px; padding-top:12px; border-top:1px solid var(--border);">
            <div class="credit-card-preview">
              <div id="ccBrandPreview">VISA</div>
              <div class="cc-num" id="ccNumPreview">•••• •••• •••• 4242</div>
              <div class="cc-foot">
                <span id="ccNamePreview">TITULAR DE LA TARJETA</span>
                <span id="ccExpPreview">09/29</span>
              </div>
            </div>
            <div class="inline-end">
              <button type="button" class="btn btn-outline btn-sm" id="btnFillCardDemo">Rellenar tarjeta de prueba</button>
            </div>
            <div class="grid-2">
              <label>Número de tarjeta (demo)
                <input type="text" id="ccNumber" maxlength="19" placeholder="4532 0192 8834 4242" required />
              </label>
              <label>Alias
                <input type="text" id="ccAlias" placeholder="Ej. Visa Personal" required />
              </label>
            </div>
            <label>Nombre del titular
              <input type="text" id="ccHolder" required />
            </label>
            <div class="grid-3">
              <label>Red
                <select id="ccBrand"><option value="Visa">Visa</option><option value="Mastercard">Mastercard</option></select>
              </label>
              <label>Exp (MM/AA)
                <input type="text" id="ccExp" placeholder="08/29" required />
              </label>
              <label>CVV
                <input type="password" id="ccCvv" maxlength="4" placeholder="123" required />
              </label>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">Guardar tarjeta y seleccionar</button>
          </form>
        </div>
      </div>

      <div class="card">
        <h3>3. Revisar y pagar</h3>
        <div class="form-stack">
          ${state.cart.map((i) => `<div class="section-head" style="margin:0;"><span>${i.cantidad}× ${esc(i.nombre)}</span><strong>${money(i.precio * i.cantidad)}</strong></div>`).join("")}
          <hr style="width:100%; border:none; border-top:1px solid var(--border);"/>
          ${discount > 0 ? `<div class="section-head" style="margin:0;"><span>Descuento (${esc(state.coupon)})</span><strong class="free-ship">-${money(discount)}</strong></div>` : ""}
          <div class="section-head" style="margin:0; font-size:1.2rem;"><strong>Total a pagar</strong><strong>${money(total)}</strong></div>
          <label class="checkbox-inline">
            <input type="checkbox" id="chkAutoConfirmPay" checked />
            Confirmar pago automáticamente (simular aprobación de pasarela)
          </label>
          <button type="button" class="btn btn-amber full-width" id="btnPlaceOrder">Confirmar y Pagar Pedido</button>
        </div>
      </div>
    </div>
  `;

  $("savedAddrSelect")?.addEventListener("change", (e) => {
    if (e.target.value !== "__new__") $("chkAddressInput").value = e.target.value;
    else $("chkAddressInput").value = "";
  });

  $("btnFillAddrDemo").addEventListener("click", () => {
    $("chkAddressInput").value = "Av. Revolución 1020, Zona Centro, Tijuana, B.C.";
  });

  $("btnToggleNewCard").addEventListener("click", () => $("inlineCardForm").classList.toggle("hidden"));

  const syncCardPreview = () => {
    const digits = $("ccNumber").value.replace(/\D/g, "").slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, "$1 ").trim() || "•••• •••• •••• 4242";
    $("ccNumPreview").textContent = formatted;
    $("ccNamePreview").textContent = ($("ccHolder").value || "TITULAR DE LA TARJETA").toUpperCase();
    $("ccExpPreview").textContent = $("ccExp").value || "09/29";
    $("ccBrandPreview").textContent = $("ccBrand").value.toUpperCase();
  };
  ["ccNumber", "ccHolder", "ccExp", "ccBrand"].forEach((id) => $(id).addEventListener("input", syncCardPreview));

  $("btnFillCardDemo").addEventListener("click", () => {
    $("ccNumber").value = "4532 8910 2231 4821";
    $("ccAlias").value = "Visa Oro Demo";
    $("ccHolder").value = session.usuario.nombre;
    $("ccBrand").value = "Visa";
    $("ccExp").value = "10/29";
    $("ccCvv").value = "456";
    syncCardPreview();
  });

  $("inlineCardForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const digits = $("ccNumber").value.replace(/\D/g, "");
    if (digits.length < 4) return showToast("Ingresa al menos 4 dígitos de tarjeta.", true);
    try {
      const res = await apiRequest("/api/cuenta/tarjetas", {
        method: "POST", auth: true,
        body: {
          alias: $("ccAlias").value.trim(),
          titular: $("ccHolder").value.trim(),
          marca: $("ccBrand").value,
          ultimos4: digits.slice(-4),
          expiracion: $("ccExp").value.trim(),
        },
      });
      showToast("Tarjeta guardada.");
      renderCheckoutView();
    } catch (err) { showToast(err.message, true); }
  });

  $("btnPlaceOrder").addEventListener("click", async () => {
    const dir = $("chkAddressInput").value.trim();
    if (dir.length < 6) return showToast("Ingresa una dirección de envío válida.", true);
    try {
      const res = await apiRequest("/api/pedidos", {
        method: "POST", auth: true,
        body: {
          direccionEnvio: dir,
          metodoPagoResumen: $("savedCardSelect").value,
          cupon: state.coupon || null,
          items: state.cart.map((i) => ({ idProducto: i.idProducto, cantidad: i.cantidad })),
        },
      });
      if ($("chkAutoConfirmPay").checked) {
        await apiRequest("/api/pagos/simular-checkout", {
          method: "POST", auth: true,
          body: { idPedido: res.data.idPedido, aprobar: true },
        });
      }
      state.cart = [];
      state.coupon = "";
      localStorage.removeItem("artesanal_coupon");
      saveCart();
      showToast(`¡Pedido #${res.data.idPedido} confirmado!`);
      loadProducts();
      window.location.hash = "#/mis-pedidos";
    } catch (err) {
      showToast(err.message, true);
    }
  });
}

// ---------- VISTA: MIS PEDIDOS CON RASTREO ----------
async function loadClientOrders() {
  if (!getAuth()) return (window.location.hash = "#/");
  const box = $("ordersList");
  try {
    const res = await apiRequest("/api/pedidos/mis-pedidos", { auth: true });
    const orders = res.data || [];
    if (!orders.length) {
      box.innerHTML = `<div class="card">Aún no has realizado pedidos. <a href="#/">Explorar catálogo</a></div>`;
      return;
    }

    const stages = ["Confirmado", "En preparación", "Enviado", "Entregado"];
    box.innerHTML = orders.map((o) => {
      const badgeClass = o.estado === "Pagado" ? "badge-ok" : o.estado === "Fallido" ? "badge-fail" : "badge-warn";
      const currentIdx = stages.indexOf(o.estadoEnvio);
      return `
        <div class="card">
          <div class="section-head">
            <div>
              <strong>Pedido #${o.idPedido}</strong> · ${new Date(o.fecha).toLocaleString("es-MX")}
              <span class="badge ${badgeClass}">${esc(o.estado)}</span>
              <span class="badge">${esc(o.estadoEnvio)}</span>
            </div>
            <strong>${money(o.total)}</strong>
          </div>
          <p class="muted-text" style="margin:4px 0;">Envío: ${esc(o.direccionEnvio)} · Pago: ${esc(o.metodoPagoResumen || "Sandbox")}</p>
          ${o.estado === "Pagado" ? `
            <div class="timeline">
              ${stages.map((st, idx) => `<div class="step-dot ${idx <= (currentIdx >= 0 ? currentIdx : 0) ? "done" : ""}">${st}</div>`).join("")}
            </div>
          ` : ""}
          <div>
            ${o.detalles.map((d) => `<div style="padding:4px 0;">${d.cantidad}× <strong>${esc(d.nombreProducto)}</strong> (${money(d.precioUnitario)})</div>`).join("")}
          </div>
          ${o.estado === "Pendiente" ? `
            <div class="inline-controls" style="margin-top:10px;">
              <button type="button" class="btn btn-amber btn-sm" data-sim-pay="${o.idPedido}" data-ok="true">Pagar ahora (Simular éxito)</button>
              <button type="button" class="btn btn-danger btn-sm" data-sim-pay="${o.idPedido}" data-ok="false">Simular fallo</button>
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    box.querySelectorAll("[data-sim-pay]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await apiRequest("/api/pagos/simular-checkout", {
            method: "POST", auth: true,
            body: { idPedido: Number(btn.dataset.simPay), aprobar: btn.dataset.ok === "true" },
          });
          showToast("Pago actualizado.");
          loadClientOrders();
          loadProducts();
        } catch (err) { showToast(err.message, true); }
      });
    });
  } catch (err) {
    box.innerHTML = `<div class="card">${esc(err.message)}</div>`;
  }
}

// ---------- VISTA: MI CUENTA ----------
async function renderAccountView() {
  const box = $("accountViewContainer");
  const session = getAuth();
  if (!session) return (window.location.hash = "#/");

  const [aRes, cRes] = await Promise.all([
    apiRequest("/api/cuenta/direcciones", { auth: true }),
    apiRequest("/api/cuenta/tarjetas", { auth: true }),
  ]);
  const addresses = aRes.data || [];
  const cards = cRes.data || [];

  box.innerHTML = `
    <h2>Mi Cuenta — ${esc(session.usuario.nombre)}</h2>
    <div class="two-col-panel">
      <div class="card">
        <div class="section-head">
          <h3>Mis Direcciones</h3>
          <button type="button" class="btn btn-outline btn-sm" id="btnAccFillAddr">Datos de prueba</button>
        </div>
        <div class="stack-list" style="margin-bottom:14px;">
          ${addresses.map((a) => `
            <div class="section-head" style="margin:0; padding:8px; border:1px solid var(--border); border-radius:8px;">
              <div><strong>${esc(a.alias)}</strong><br/><small>${esc(a.direccionCompleta)}</small></div>
              <button type="button" class="btn btn-sm btn-danger" data-del-addr="${a.idDireccion}">Eliminar</button>
            </div>
          `).join("") || `<p class="muted-text">No hay direcciones guardadas.</p>`}
        </div>
        <form id="accAddrForm" class="form-stack">
          <input type="text" id="accAddrAlias" placeholder="Alias (ej. Casa, Trabajo)" required />
          <input type="text" id="accAddrFull" placeholder="Dirección completa" required />
          <button type="submit" class="btn btn-primary btn-sm">Agregar dirección</button>
        </form>
      </div>

      <div class="card">
        <div class="section-head">
          <h3>Mis Tarjetas Guardadas</h3>
          <button type="button" class="btn btn-outline btn-sm" id="btnAccFillCard">Tarjeta de prueba</button>
        </div>
        <div class="stack-list" style="margin-bottom:14px;">
          ${cards.map((c) => `
            <div class="section-head" style="margin:0; padding:8px; border:1px solid var(--border); border-radius:8px;">
              <div><strong>${esc(c.alias)}</strong><br/><small>${esc(c.marca)} •••• ${esc(c.ultimos4)} · Exp ${esc(c.expiracion)}</small></div>
              <button type="button" class="btn btn-sm btn-danger" data-del-card="${c.idMetodoPago}">Eliminar</button>
            </div>
          `).join("") || `<p class="muted-text">No hay tarjetas guardadas.</p>`}
        </div>
        <form id="accCardForm" class="form-stack">
          <div class="grid-2">
            <input type="text" id="accCardAlias" placeholder="Alias" required />
            <input type="text" id="accCardHolder" placeholder="Titular" required />
          </div>
          <div class="grid-3">
            <select id="accCardBrand"><option value="Visa">Visa</option><option value="Mastercard">Mastercard</option></select>
            <input type="text" id="accCardLast4" maxlength="4" placeholder="Últimos 4" required />
            <input type="text" id="accCardExp" placeholder="MM/AA" required />
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Guardar tarjeta</button>
        </form>
      </div>
    </div>
  `;

  $("btnAccFillAddr").addEventListener("click", () => {
    $("accAddrAlias").value = "Taller / Oficina";
    $("accAddrFull").value = "Blvd. Agua Caliente 4558, Aviación, Tijuana, B.C.";
  });
  $("btnAccFillCard").addEventListener("click", () => {
    $("accCardAlias").value = "Mastercard Clásica";
    $("accCardHolder").value = session.usuario.nombre;
    $("accCardBrand").value = "Mastercard";
    $("accCardLast4").value = "8819";
    $("accCardExp").value = "11/28";
  });

  $("accAddrForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/api/cuenta/direcciones", { method: "POST", auth: true, body: { alias: $("accAddrAlias").value, direccionCompleta: $("accAddrFull").value } });
      showToast("Dirección guardada.");
      renderAccountView();
    } catch (err) { showToast(err.message, true); }
  });
  $("accCardForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/api/cuenta/tarjetas", {
        method: "POST", auth: true,
        body: { alias: $("accCardAlias").value, titular: $("accCardHolder").value, marca: $("accCardBrand").value, ultimos4: $("accCardLast4").value, expiracion: $("accCardExp").value },
      });
      showToast("Tarjeta guardada.");
      renderAccountView();
    } catch (err) { showToast(err.message, true); }
  });
  box.querySelectorAll("[data-del-addr]").forEach((b) => b.addEventListener("click", async () => {
    await apiRequest(`/api/cuenta/direcciones/${b.dataset.delAddr}`, { method: "DELETE", auth: true });
    renderAccountView();
  }));
  box.querySelectorAll("[data-del-card]").forEach((b) => b.addEventListener("click", async () => {
    await apiRequest(`/api/cuenta/tarjetas/${b.dataset.delCard}`, { method: "DELETE", auth: true });
    renderAccountView();
  }));
}

// ---------- VISTA: PANEL VENDEDOR & ADMIN ----------
async function loadVendorDashboard() {
  try {
    const [salesRes, prodRes, ordRes] = await Promise.all([
      apiRequest("/api/vendedor/ventas", { auth: true }),
      apiRequest("/api/vendedor/mis-productos", { auth: true }),
      apiRequest("/api/vendedor/pedidos", { auth: true }),
    ]);
    const rep = salesRes.data;
    const myProds = prodRes.data || [];
    const orders = ordRes.data || [];

    $("vendorStats").innerHTML = `
      <div class="stat-card"><small>Ingresos confirmados</small><strong>${money(rep.totalIngresos)}</strong></div>
      <div class="stat-card"><small>Órdenes pagadas</small><strong>${rep.ordenesPagadas}</strong></div>
      <div class="stat-card"><small>Unidades vendidas</small><strong>${rep.unidadesVendidas}</strong></div>
    `;
    $("vendorTopProducts").innerHTML = rep.productosTop.length
      ? `<table><thead><tr><th>Producto</th><th>Unidades</th><th>Ingresos</th></tr></thead><tbody>
          ${rep.productosTop.map((t) => `<tr><td>${esc(t.nombre)}</td><td>${t.unidades}</td><td>${money(t.ingresos)}</td></tr>`).join("")}
        </tbody></table>` : `<p class="muted-text">Sin ventas confirmadas aún.</p>`;

    $("vendorOrdersList").innerHTML = orders.length
      ? `<table><thead><tr><th>Pedido</th><th>Cliente</th><th>Total</th><th>Envío</th></tr></thead><tbody>
          ${orders.map((o) => `
            <tr>
              <td>#${o.idPedido} <span class="badge">${esc(o.estado)}</span></td>
              <td>${esc(o.cliente)}</td>
              <td>${money(o.total)}</td>
              <td>
                <select data-ship-order="${o.idPedido}" style="padding:4px; border-radius:6px;">
                  ${["Confirmado", "En preparación", "Enviado", "Entregado"].map((s) => `<option value="${s}" ${o.estadoEnvio === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
              </td>
            </tr>
          `).join("")}
        </tbody></table>` : `<p class="muted-text">No hay pedidos aún.</p>`;

    $("vendorOrdersList").querySelectorAll("[data-ship-order]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        try {
          await apiRequest(`/api/vendedor/pedidos/${sel.dataset.shipOrder}/estado-envio`, {
            method: "PATCH", auth: true, body: { estadoEnvio: sel.value },
          });
          showToast(`Pedido #${sel.dataset.shipOrder} marcado como "${sel.value}".`);
        } catch (err) { showToast(err.message, true); }
      });
    });

    $("vendorProductsList").innerHTML = `<table><thead><tr><th>Nombre</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr></thead><tbody>
      ${myProds.map((p) => `
        <tr>
          <td><a href="#/producto/${p.idProducto}"><strong>${esc(p.nombre)}</strong></a></td>
          <td>${money(p.precio)}</td>
          <td>${p.stock}</td>
          <td>
            <button type="button" class="btn btn-sm btn-outline" data-edit-prod="${p.idProducto}">Editar</button>
            <button type="button" class="btn btn-sm btn-danger" data-del-prod="${p.idProducto}">Desactivar</button>
          </td>
        </tr>
      `).join("")}
    </tbody></table>`;

    $("vendorProductsList").querySelectorAll("[data-edit-prod]").forEach((b) => {
      b.addEventListener("click", async () => {
        const det = await apiRequest(`/api/productos/${b.dataset.editProd}`);
        const p = det.data;
        $("productModalTitle").textContent = "Editar Artesanía";
        $("prodId").value = String(p.idProducto);
        $("prodName").value = p.nombre;
        $("prodDesc").value = p.descripcion || "";
        $("prodPrice").value = p.precio;
        $("prodOldPrice").value = p.precioAnterior || "";
        $("prodStock").value = p.stock;
        $("prodCategory").value = String(p.idCategoria);
        $("prodOrigin").value = p.origen || "";
        $("prodMaterials").value = p.materiales || "";
        $("prodTechnique").value = p.tecnica || "";
        $("prodImages").value = (p.imagenes || []).join("\n");
        $("prodFreeShip").checked = !!p.envioGratis;
        toggleModal("productModal", true);
      });
    });

    $("vendorProductsList").querySelectorAll("[data-del-prod]").forEach((b) => {
      b.addEventListener("click", async () => {
        await apiRequest(`/api/productos/${b.dataset.delProd}`, { method: "DELETE", auth: true });
        showToast("Producto desactivado.");
        loadVendorDashboard();
        loadProducts();
      });
    });
  } catch (err) { showToast(err.message, true); }
}

async function loadAdminUsers() {
  const rol = $("adminRoleFilter").value;
  const qs = rol ? `?rol=${encodeURIComponent(rol)}` : "";
  try {
    const res = await apiRequest(`/api/admin/usuarios${qs}`, { auth: true });
    $("adminUsersTable").innerHTML = `<table><thead><tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Rol</th><th>Ciudad</th></tr></thead><tbody>
      ${(res.data || []).map((u) => `<tr><td>#${u.idUsuario}</td><td>${esc(u.nombre)}</td><td>${esc(u.correo)}</td><td><span class="badge">${esc(u.rol)}</span></td><td>${esc(u.ciudad || "-")}</td></tr>`).join("")}
    </tbody></table>`;
  } catch (err) { showToast(err.message, true); }
}

// ---------- ROUTER POR HASH ----------
async function route() {
  const hash = window.location.hash || "#/";
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  $("accountDropdown")?.classList.add("hidden");

  if (hash.startsWith("#/producto/")) {
    $("view-product").classList.add("active");
    await renderProductDetail(Number(hash.split("/")[2]));
  } else if (hash.startsWith("#/tienda/")) {
    $("view-store").classList.add("active");
    await renderStoreProfile(Number(hash.split("/")[2]));
  } else if (hash === "#/carrito") {
    $("view-cart").classList.add("active");
    renderCartView();
  } else if (hash === "#/checkout") {
    $("view-checkout").classList.add("active");
    await renderCheckoutView();
  } else if (hash === "#/mis-pedidos") {
    $("view-orders").classList.add("active");
    await loadClientOrders();
  } else if (hash === "#/favoritos") {
    $("view-favorites").classList.add("active");
    if (!getAuth()) {
      $("favoritesGrid").innerHTML = `<div class="card">Inicia sesión para ver tus favoritos.</div>`;
    } else {
      const res = await apiRequest("/api/favoritos", { auth: true });
      renderProductGrid("favoritesGrid", res.data || []);
    }
  } else if (hash === "#/cuenta") {
    $("view-account").classList.add("active");
    await renderAccountView();
  } else if (hash === "#/vendedor") {
    $("view-vendor").classList.add("active");
    await loadVendorDashboard();
  } else if (hash === "#/admin") {
    $("view-admin").classList.add("active");
    await loadAdminUsers();
  } else {
    $("view-home").classList.add("active");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- EVENTOS GLOBALES ----------
function bindEvents() {
  window.addEventListener("hashchange", route);
  window.addEventListener("click", () => $("accountDropdown")?.classList.add("hidden"));
  window.addEventListener("artesanal:mode-changed", () => {
    updateModeUI();
    showToast("Backend local no detectado: activado Modo Demo automático.");
  });

  document.querySelectorAll("[data-close]").forEach((b) => {
    b.addEventListener("click", () => toggleModal(b.dataset.close, false));
  });

  $("globalSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.activeCategory = $("globalCatSelect").value;
    state.activeSearch = $("globalSearchInput").value.trim();
    window.location.hash = "#/";
    loadProducts();
  });

  $("sortSelect").addEventListener("change", () => { state.activeSort = $("sortSelect").value; loadProducts(); });
  $("freeShipOnly").addEventListener("change", () => { state.freeShipOnly = $("freeShipOnly").checked; loadProducts(); });

  $("btnToggleMode").addEventListener("click", () => {
    setDemoMode(!isDemoMode());
    clearAuth();
    updateModeUI();
    updateAuthUI();
    loadCategories();
    loadProducts();
    window.location.hash = "#/";
    showToast(isDemoMode() ? "Modo Demo activado." : "Conectado a API en vivo.");
  });

  $("btnConfigApi").addEventListener("click", () => {
    updateModeUI();
    $("apiPingStatus").className = "api-ping-status hidden";
    $("apiPingStatus").textContent = "";
    toggleModal("apiModal", true);
  });

  $("btnTestApiPing").addEventListener("click", async () => {
    const rawUrl = $("apiBaseInput").value.trim().replace(/\/+$/, "");
    const statusEl = $("apiPingStatus");
    if (!rawUrl) {
      statusEl.className = "api-ping-status err";
      statusEl.textContent = "Ingresa una URL base válida (ej. http://localhost:5161).";
      return;
    }
    statusEl.className = "api-ping-status";
    statusEl.textContent = `Probando conexión con ${rawUrl}/api/categorias...`;

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    try {
      const res = await fetch(`${rawUrl}/api/categorias`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      $("chkDemoMode").checked = false;
      statusEl.className = "api-ping-status ok";
      statusEl.textContent = "✅ Backend detectado en vivo (HTTP 200). Modo Demo desmarcado; haz clic en «Aplicar configuración».";
    } catch {
      clearTimeout(timer);
      statusEl.className = "api-ping-status err";
      statusEl.textContent = "⚠️ No se pudo conectar al backend local. Verifica que SQL Server y `dotnet run` estén activos en esa URL, o mantén el Modo Demo.";
    }
  });

  $("btnSaveApiSettings").addEventListener("click", () => {
    setApiBase($("apiBaseInput").value.trim());
    setDemoMode($("chkDemoMode").checked);
    updateModeUI();
    toggleModal("apiModal", false);
    loadCategories();
    loadProducts();
    showToast("Configuración guardada.");
  });

  $("switchLogin").addEventListener("click", () => {
    $("switchLogin").classList.add("active"); $("switchRegister").classList.remove("active");
    $("loginForm").classList.remove("hidden"); $("registerForm").classList.add("hidden");
    $("authModalTitle").textContent = "Iniciar Sesión";
  });
  $("switchRegister").addEventListener("click", () => {
    $("switchRegister").classList.add("active"); $("switchLogin").classList.remove("active");
    $("registerForm").classList.remove("hidden"); $("loginForm").classList.add("hidden");
    $("authModalTitle").textContent = "Crear Cuenta";
  });

  document.querySelectorAll("[data-demo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const map = {
        cliente: ["cliente@artesanal.mx", "Cliente123!"],
        vendedor: ["vendedor@artesanal.mx", "Vendedor123!"],
        admin: ["admin@artesanal.mx", "Admin123!"],
      };
      const [e, p] = map[btn.dataset.demo];
      $("loginEmail").value = e;
      $("loginPassword").value = p;
    });
  });

  $("btnFillRegisterDemo").addEventListener("click", () => {
    $("regName").value = "Taller Cerámica Tonalá";
    $("regEmail").value = `taller_${Date.now().toString().slice(-4)}@artesanal.mx`;
    $("regPassword").value = "Artesano2026!";
    $("regRole").value = "Vendedor";
    $("regCity").value = "Tonalá, Jalisco";
  });

  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await apiRequest("/api/auth/login", { method: "POST", body: { correo: $("loginEmail").value.trim(), password: $("loginPassword").value } });
      saveAuth(res.data);
      updateAuthUI();
      await syncFavoritesIds();
      toggleModal("authModal", false);
      showToast(`Bienvenido, ${res.data.usuario.nombre}.`);
      route();
    } catch (err) { showToast(err.message, true); }
  });

  $("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/api/auth/register", {
        method: "POST",
        body: { nombre: $("regName").value.trim(), correo: $("regEmail").value.trim(), password: $("regPassword").value, rol: $("regRole").value, ciudad: $("regCity").value.trim() },
      });
      showToast("Cuenta creada. Ahora puedes iniciar sesión.");
      $("switchLogin").click();
      $("loginEmail").value = $("regEmail").value.trim();
    } catch (err) { showToast(err.message, true); }
  });

  $("btnNewProduct").addEventListener("click", () => {
    $("productModalTitle").textContent = "Publicar Artesanía";
    $("productForm").reset();
    $("prodId").value = "";
    toggleModal("productModal", true);
  });

  $("btnFillProductDemo").addEventListener("click", () => {
    $("prodName").value = "Árbol de la Vida policromado";
    $("prodDesc").value = "Escultura tradicional elaborada en barro cocido y pintada a mano con pigmentos naturales.";
    $("prodPrice").value = "1150";
    $("prodOldPrice").value = "1390";
    $("prodStock").value = "7";
    $("prodCategory").value = "1";
    $("prodOrigin").value = "Metepec, Estado de México";
    $("prodMaterials").value = "Barro rojo y esmalte mineral";
    $("prodTechnique").value = "Modelado y policromado manual";
    $("prodImages").value = "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80\nhttps://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80";
  });

  $("productForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = $("prodId").value;
    const imgs = $("prodImages").value.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
    const body = {
      nombre: $("prodName").value.trim(),
      descripcion: $("prodDesc").value.trim(),
      precio: Number($("prodPrice").value),
      precioAnterior: $("prodOldPrice").value ? Number($("prodOldPrice").value) : null,
      stock: Number($("prodStock").value),
      idCategoria: Number($("prodCategory").value),
      origen: $("prodOrigin").value.trim() || null,
      materiales: $("prodMaterials").value.trim() || null,
      tecnica: $("prodTechnique").value.trim() || null,
      envioGratis: $("prodFreeShip").checked,
      imagenUrl: imgs[0] || null,
      imagenesUrls: imgs,
    };
    try {
      await apiRequest(id ? `/api/productos/${id}` : "/api/productos", { method: id ? "PUT" : "POST", body, auth: true });
      toggleModal("productModal", false);
      showToast(id ? "Producto actualizado." : "Producto publicado.");
      loadVendorDashboard();
      loadProducts();
    } catch (err) { showToast(err.message, true); }
  });

  $("btnRefreshOrders").addEventListener("click", loadClientOrders);
  $("btnRefreshAdmin").addEventListener("click", loadAdminUsers);
}

saveCart();
updateModeUI();
updateAuthUI();
bindEvents();
await loadCategories();
await syncFavoritesIds();
await loadProducts();
await route();

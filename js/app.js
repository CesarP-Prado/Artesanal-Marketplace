import {
  apiRequest,
  clearAuth,
  getApiBase,
  getAuth,
  saveAuth,
  setApiBase,
} from "./api.js";

const FALLBACK_IMG = "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=600&q=80";

const state = {
  categories: [],
  products: [],
  cart: JSON.parse(localStorage.getItem("artesanal_cart") || "[]"),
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

function showToast(msg, isError = false) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.toggle("error", isError);
  t.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.add("hidden"), 3500);
}

function money(val) {
  return `$${Number(val || 0).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function saveCart() {
  localStorage.setItem("artesanal_cart", JSON.stringify(state.cart));
  const count = state.cart.reduce((acc, i) => acc + i.cantidad, 0);
  $("cartCount").textContent = String(count);
}

function toggleModal(id, open) {
  $(id).classList.toggle("hidden", !open);
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  $(`view-${viewName}`).classList.add("active");
  document.querySelector(`.nav-btn[data-view="${viewName}"]`)?.classList.add("active");

  if (viewName === "orders") loadClientOrders();
  if (viewName === "vendor") loadVendorDashboard();
  if (viewName === "admin") loadAdminUsers();
}

function updateAuthUI() {
  const session = getAuth();
  const user = session?.usuario;
  const authArea = $("authArea");

  $("tabOrders").classList.toggle("hidden", !user || user.rol !== "Cliente");
  $("tabVendor").classList.toggle("hidden", !user || !["Vendedor", "Administrador"].includes(user.rol));
  $("tabAdmin").classList.toggle("hidden", !user || user.rol !== "Administrador");

  if (!user) {
    authArea.innerHTML = `<button class="btn btn-primary" id="btnOpenAuth">Iniciar Sesión</button>`;
    $("btnOpenAuth").addEventListener("click", () => toggleModal("authModal", true));
    return;
  }

  authArea.innerHTML = `
    <div class="user-chip">
      <span><strong>${esc(user.nombre)}</strong> · ${esc(user.rol)}</span>
      <button class="btn btn-sm btn-outline" id="btnLogout">Salir</button>
    </div>
  `;
  $("btnLogout").addEventListener("click", () => {
    clearAuth();
    updateAuthUI();
    switchView("catalog");
    showToast("Sesión cerrada.");
  });
}

async function loadCategories() {
  try {
    const res = await apiRequest("/api/categorias");
    state.categories = res.data || [];
    const filter = $("categoryFilter");
    const prodCat = $("prodCategory");
    filter.innerHTML = `<option value="">Todas las categorías</option>` +
      state.categories.map((c) => `<option value="${c.idCategoria}">${c.nombre}</option>`).join("");
    prodCat.innerHTML = state.categories.map((c) => `<option value="${c.idCategoria}">${c.nombre}</option>`).join("");
  } catch (err) {
    showToast(`No se pudieron cargar categorías: ${err.message}`, true);
  }
}

async function loadProducts() {
  const categoriaId = $("categoryFilter").value;
  const nombre = $("searchInput").value.trim();
  const params = new URLSearchParams();
  if (categoriaId) params.set("categoriaId", categoriaId);
  if (nombre) params.set("nombre", nombre);
  const qs = params.toString() ? `?${params.toString()}` : "";

  try {
    const res = await apiRequest(`/api/productos${qs}`);
    state.products = res.data || [];
    renderCatalog();
  } catch (err) {
    $("catalogGrid").innerHTML = `<div class="card">Error conectando con la API (${err.message}). Verifica que el backend esté activo en ${getApiBase()}.</div>`;
  }
}

function renderCatalog() {
  const grid = $("catalogGrid");
  if (!state.products.length) {
    grid.innerHTML = `<div class="card">No se encontraron productos activos con esos filtros.</div>`;
    return;
  }

  grid.innerHTML = state.products.map((p) => `
    <article class="product-card">
      <img class="product-img" src="${esc(p.imagenUrl || FALLBACK_IMG)}" alt="${esc(p.nombre)}" onerror="this.src='${FALLBACK_IMG}'" />
      <div class="product-body">
        <span class="badge">${esc(p.categoria)}</span>
        <h3 class="product-title">${esc(p.nombre)}</h3>
        <p class="product-desc">${esc(p.descripcion || "Artesanía local elaborada a mano.")}</p>
        <div class="product-meta">
          <span>Taller: ${esc(p.vendedor)}</span>
          <span>Stock: ${p.stock}</span>
        </div>
        <div class="product-meta">
          <span class="price">${money(p.precio)}</span>
          <button class="btn btn-primary btn-sm" data-add-cart="${p.idProducto}" ${p.stock < 1 ? "disabled" : ""}>
            ${p.stock < 1 ? "Agotado" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-add-cart]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.addCart)));
  });
}

function addToCart(idProducto) {
  const prod = state.products.find((p) => p.idProducto === idProducto);
  if (!prod) return;

  const existing = state.cart.find((c) => c.idProducto === idProducto);
  if (existing) {
    if (existing.cantidad >= prod.stock) {
      showToast("No hay más inventario disponible para este producto.", true);
      return;
    }
    existing.cantidad += 1;
  } else {
    state.cart.push({ idProducto: prod.idProducto, nombre: prod.nombre, precio: prod.precio, cantidad: 1 });
  }
  saveCart();
  showToast(`"${prod.nombre}" agregado al carrito.`);
}

function renderCart() {
  const container = $("cartItemsContainer");
  if (!state.cart.length) {
    container.innerHTML = `<p>Tu carrito está vacío.</p>`;
    $("cartTotal").textContent = "$0.00";
    return;
  }

  let total = 0;
  container.innerHTML = state.cart.map((item, idx) => {
    const sub = item.precio * item.cantidad;
    total += sub;
    return `
      <div class="cart-row">
        <div>
          <strong>${item.nombre}</strong><br />
          <small>${item.cantidad} × ${money(item.precio)}</small>
        </div>
        <div>
          <strong>${money(sub)}</strong>
          <button class="btn btn-sm btn-danger" data-rm-cart="${idx}">Quitar</button>
        </div>
      </div>
    `;
  }).join("");

  $("cartTotal").textContent = money(total);
  container.querySelectorAll("[data-rm-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cart.splice(Number(btn.dataset.rmCart), 1);
      saveCart();
      renderCart();
    });
  });
}

async function handleCheckout(e) {
  e.preventDefault();
  const session = getAuth();
  if (!session || session.usuario.rol !== "Cliente") {
    toggleModal("cartModal", false);
    toggleModal("authModal", true);
    showToast("Inicia sesión con una cuenta de Cliente para confirmar tu pedido.", true);
    return;
  }
  if (!state.cart.length) {
    showToast("Agrega al menos un producto al carrito.", true);
    return;
  }

  try {
    const body = {
      direccionEnvio: $("shippingAddress").value.trim(),
      items: state.cart.map((i) => ({ idProducto: i.idProducto, cantidad: i.cantidad })),
    };
    const res = await apiRequest("/api/pedidos", { method: "POST", body, auth: true });
    state.cart = [];
    saveCart();
    toggleModal("cartModal", false);
    showToast(`Pedido #${res.data.idPedido} creado (${money(res.data.total)}).`);
    loadProducts();
    switchView("orders");
  } catch (err) {
    showToast(err.message, true);
  }
}

async function loadClientOrders() {
  try {
    const res = await apiRequest("/api/pedidos/mis-pedidos", { auth: true });
    const orders = res.data || [];
    const box = $("ordersList");
    if (!orders.length) {
      box.innerHTML = `<div class="card">Aún no tienes pedidos registrados.</div>`;
      return;
    }

    box.innerHTML = orders.map((o) => {
      const badgeClass = o.estado === "Pagado" ? "badge-ok" : o.estado === "Fallido" ? "badge-fail" : "badge-warn";
      return `
        <div class="card">
          <div class="section-head">
            <div>
              <strong>Pedido #${o.idPedido}</strong> · ${new Date(o.fecha).toLocaleString("es-MX")}
              <span class="badge ${badgeClass}">${o.estado}</span>
            </div>
            <strong>${money(o.total)}</strong>
          </div>
          <p><small>Envío: ${esc(o.direccionEnvio)}</small></p>
          <ul>
            ${o.detalles.map((d) => `<li>${d.cantidad} × ${esc(d.nombreProducto)} (${money(d.precioUnitario)})</li>`).join("")}
          </ul>
          ${o.estado === "Pendiente" ? `
            <div class="inline-controls">
              <button class="btn btn-primary btn-sm" data-sim-pay="${o.idPedido}" data-ok="true">Simular Pago Exitoso</button>
              <button class="btn btn-danger btn-sm" data-sim-pay="${o.idPedido}" data-ok="false">Simular Pago Fallido</button>
            </div>
          ` : ""}
        </div>
      `;
    }).join("");

    box.querySelectorAll("[data-sim-pay]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await apiRequest("/api/pagos/simular-checkout", {
            method: "POST",
            auth: true,
            body: { idPedido: Number(btn.dataset.simPay), aprobar: btn.dataset.ok === "true" },
          });
          showToast("Estado de pago actualizado.");
          loadClientOrders();
          loadProducts();
        } catch (err) {
          showToast(err.message, true);
        }
      });
    });
  } catch (err) {
    showToast(err.message, true);
  }
}

async function loadVendorDashboard() {
  try {
    const [salesRes, prodRes] = await Promise.all([
      apiRequest("/api/vendedor/ventas", { auth: true }),
      apiRequest("/api/vendedor/mis-productos", { auth: true }),
    ]);
    const rep = salesRes.data;
    const myProds = prodRes.data || [];

    $("vendorStats").innerHTML = `
      <div class="stat-card"><small>Ingresos confirmados</small><strong>${money(rep.totalIngresos)}</strong></div>
      <div class="stat-card"><small>Órdenes pagadas</small><strong>${rep.ordenesPagadas}</strong></div>
      <div class="stat-card"><small>Unidades vendidas</small><strong>${rep.unidadesVendidas}</strong></div>
    `;

    $("vendorTopProducts").innerHTML = rep.productosTop.length
      ? `<table><thead><tr><th>Producto</th><th>Unidades</th><th>Ingresos</th></tr></thead><tbody>
          ${rep.productosTop.map((t) => `<tr><td>${t.nombre}</td><td>${t.unidades}</td><td>${money(t.ingresos)}</td></tr>`).join("")}
        </tbody></table>`
      : `<p>Aún no hay ventas pagadas registradas.</p>`;

    $("vendorProductsList").innerHTML = myProds.length
      ? `<table><thead><tr><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr></thead><tbody>
          ${myProds.map((p) => `
            <tr>
              <td>${p.nombre}</td>
              <td>${p.categoria}</td>
              <td>${money(p.precio)}</td>
              <td>${p.stock}</td>
              <td>
                <button class="btn btn-sm btn-outline" data-edit-prod="${p.idProducto}">Editar</button>
                <button class="btn btn-sm btn-danger" data-del-prod="${p.idProducto}">Desactivar</button>
              </td>
            </tr>
          `).join("")}
        </tbody></table>`
      : `<p>No tienes productos registrados.</p>`;

    $("vendorProductsList").querySelectorAll("[data-edit-prod]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = myProds.find((x) => x.idProducto === Number(b.dataset.editProd));
        if (!p) return;
        $("productModalTitle").textContent = "Editar Producto";
        $("prodId").value = String(p.idProducto);
        $("prodName").value = p.nombre;
        $("prodDesc").value = p.descripcion || "";
        $("prodPrice").value = p.precio;
        $("prodStock").value = p.stock;
        $("prodCategory").value = String(p.idCategoria);
        $("prodImage").value = p.imagenUrl || "";
        toggleModal("productModal", true);
      });
    });

    $("vendorProductsList").querySelectorAll("[data-del-prod]").forEach((b) => {
      b.addEventListener("click", async () => {
        try {
          await apiRequest(`/api/productos/${b.dataset.delProd}`, { method: "DELETE", auth: true });
          showToast("Producto desactivado.");
          loadVendorDashboard();
          loadProducts();
        } catch (err) {
          showToast(err.message, true);
        }
      });
    });
  } catch (err) {
    showToast(err.message, true);
  }
}

async function loadAdminUsers() {
  const rol = $("adminRoleFilter").value;
  const qs = rol ? `?rol=${encodeURIComponent(rol)}` : "";
  try {
    const res = await apiRequest(`/api/admin/usuarios${qs}`, { auth: true });
    const users = res.data || [];
    $("adminUsersTable").innerHTML = `
      <table>
        <thead><tr><th>ID</th><th>Nombre</th><th>Correo</th><th>Rol</th><th>Estado</th></tr></thead>
        <tbody>
          ${users.map((u) => `
            <tr>
              <td>#${u.idUsuario}</td>
              <td>${u.nombre}</td>
              <td>${u.correo}</td>
              <td><span class="badge">${u.rol}</span></td>
              <td>${u.activo ? "Activo" : "Inactivo"}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  } catch (err) {
    showToast(err.message, true);
  }
}

function bindEvents() {
  $("apiBaseInput").value = getApiBase();
  $("btnSaveApi").addEventListener("click", () => {
    setApiBase($("apiBaseInput").value.trim());
    loadCategories();
    loadProducts();
    showToast("URL de API actualizada.");
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => toggleModal(btn.dataset.close, false));
  });

  $("btnSearch").addEventListener("click", loadProducts);
  $("categoryFilter").addEventListener("change", loadProducts);
  $("btnCart").addEventListener("click", () => {
    renderCart();
    toggleModal("cartModal", true);
  });

  $("switchLogin").addEventListener("click", () => {
    $("switchLogin").classList.add("active");
    $("switchRegister").classList.remove("active");
    $("loginForm").classList.remove("hidden");
    $("registerForm").classList.add("hidden");
    $("authModalTitle").textContent = "Iniciar Sesión";
  });

  $("switchRegister").addEventListener("click", () => {
    $("switchRegister").classList.add("active");
    $("switchLogin").classList.remove("active");
    $("registerForm").classList.remove("hidden");
    $("loginForm").classList.add("hidden");
    $("authModalTitle").textContent = "Crear Cuenta";
  });

  document.querySelectorAll("[data-demo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const map = {
        cliente: ["cliente@artesanal.mx", "Cliente123!"],
        vendedor: ["vendedor@artesanal.mx", "Vendedor123!"],
        admin: ["admin@artesanal.mx", "Admin123!"],
      };
      const [email, pass] = map[btn.dataset.demo];
      $("loginEmail").value = email;
      $("loginPassword").value = pass;
    });
  });

  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await apiRequest("/api/auth/login", {
        method: "POST",
        body: { correo: $("loginEmail").value.trim(), password: $("loginPassword").value },
      });
      saveAuth(res.data);
      updateAuthUI();
      toggleModal("authModal", false);
      showToast(`Bienvenido, ${res.data.usuario.nombre}.`);
    } catch (err) {
      showToast(err.message, true);
    }
  });

  $("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/api/auth/register", {
        method: "POST",
        body: {
          nombre: $("regName").value.trim(),
          correo: $("regEmail").value.trim(),
          password: $("regPassword").value,
          rol: $("regRole").value,
        },
      });
      showToast("Cuenta creada. Ahora puedes iniciar sesión.");
      $("switchLogin").click();
      $("loginEmail").value = $("regEmail").value.trim();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  $("checkoutForm").addEventListener("submit", handleCheckout);
  $("btnRefreshOrders").addEventListener("click", loadClientOrders);
  $("btnRefreshAdmin").addEventListener("click", loadAdminUsers);

  $("btnNewProduct").addEventListener("click", () => {
    $("productModalTitle").textContent = "Nuevo Producto";
    $("productForm").reset();
    $("prodId").value = "";
    toggleModal("productModal", true);
  });

  $("productForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = $("prodId").value;
    const body = {
      nombre: $("prodName").value.trim(),
      descripcion: $("prodDesc").value.trim(),
      precio: Number($("prodPrice").value),
      stock: Number($("prodStock").value),
      idCategoria: Number($("prodCategory").value),
      imagenUrl: $("prodImage").value.trim() || null,
    };
    try {
      await apiRequest(id ? `/api/productos/${id}` : "/api/productos", {
        method: id ? "PUT" : "POST",
        body,
        auth: true,
      });
      toggleModal("productModal", false);
      showToast(id ? "Producto actualizado." : "Producto creado.");
      loadVendorDashboard();
      loadProducts();
    } catch (err) {
      showToast(err.message, true);
    }
  });
}

saveCart();
updateAuthUI();
bindEvents();
loadCategories();
loadProducts();

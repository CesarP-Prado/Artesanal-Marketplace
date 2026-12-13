import { CharacterRig } from "./characterRig.js";

const CHAPTERS = [
  {
    id: 0,
    pill: "1. Visión",
    tag: "CAPÍTULO 1 / 5",
    tech: "Propuesta de Valor",
    title: "Un canal propio para artesanos mexicanos",
    lead: "Mercado Artesanal conecta directamente a talleres locales con compradores de todo el país, eliminando la venta desorganizada por mensajes.",
    analogyTitle: "💡 En palabras simples:",
    analogy: "Antes, los artesanos dependían solo de publicaciones sueltas en redes sociales que se pierden rápido. Ahora tienen su propia tienda organizada, con inventario real y pagos rastreables.",
    audio: "audio/01_intro.mp3",
    pose: "presenting",
    callouts: ["BIENVENIDO", "MERCADO ARTESANAL", "VENTA DIRECTA", "SIN REDES SUELTAS"],
    subtitle: "¡Hola! Qué gusto tenerte por aquí. Soy tu guía en esta presentación de Mercado Artesanal, una plataforma creada para que artesanos y productores locales vendan sus piezas en línea sin depender solo de redes sociales.",
    features: [
      { title: "4 Talleres Verificados", text: "Oaxaca, Chiapas, Taxco y Michoacán con perfiles propios de tienda." },
      { title: "14 Piezas Catalogadas", text: "Alfarería, textiles, madera tallada, joyería y cestería." },
      { title: "3 Roles Claros (RBAC)", text: "Cliente comprador, Vendedor artesano y Administrador." },
      { title: "Modo Dual Automático", text: "Funciona en vivo con SQL Server y también en demo sobre GitHub Pages." },
    ],
  },
  {
    id: 1,
    pill: "2. Frontend",
    tag: "CAPÍTULO 2 / 5",
    tech: "HTML5 · CSS3 · JS Modular",
    title: "Frontend estilo Mercado Libre y Amazon",
    lead: "Diseñado para que comprar artesanías sea tan familiar e intuitivo como en las plataformas más grandes del mundo.",
    analogyTitle: "🍽️ Analogía del Restaurante (El Comedor):",
    analogy: "Piensa en el Frontend como el comedor y la vitrina de un restaurante: todo luce atractivo, ordenado y fácil de pedir, desde las fotos del platillo hasta el carrito.",
    audio: "audio/02_frontend.mp3",
    pose: "pointing",
    callouts: ["EL FRONTEND", "EL COMEDOR", "MERCADO LIBRE / AMAZON", "CARRITO Y RASTREO"],
    subtitle: "Empecemos por lo que ves en pantalla: el Frontend. Piensa en esto como el comedor y la vitrina de un restaurante. Está inspirado en tiendas reales como Mercado Libre y Amazon, con galería de fotos, preguntas al vendedor, reseñas, carrito, tarjetas y rastreo de envío.",
    features: [
      { title: "Ficha Multi-Imagen", text: "Galería con miniaturas, ficha técnica artesanal y porcentaje de descuento." },
      { title: "Preguntas y Reseñas", text: "Sección Q&A directa al taller y opiniones con desglose de estrellas." },
      { title: "Checkout con Tarjetas", text: "Direcciones guardadas, tarjeta visual interactiva y cupones de descuento." },
      { title: "Rastreo de Pedidos", text: "Línea de tiempo paso a paso: Confirmado → En preparación → Enviado → Entregado." },
    ],
  },
  {
    id: 2,
    pill: "3. Backend",
    tag: "CAPÍTULO 3 / 5",
    tech: "ASP.NET Core · SQL Server · JWT",
    title: "Backend robusto y persistencia transaccional",
    lead: "Toda la lógica crítica de negocio, seguridad e inventario vive protegida del lado del servidor con 27 procedimientos almacenados.",
    analogyTitle: "👨‍🍳 Analogía del Restaurante (La Cocina y el Almacén):",
    analogy: "Imagina que el Backend es la cocina y el almacén: el cliente nunca entra ahí desde su mesa, pero ahí se valida su identidad, se revisa que sí queden ingredientes (stock) y se guarda cada ticket sin errores.",
    audio: "audio/03_backend.mp3",
    pose: "presenting",
    callouts: ["EL BACKEND", "COCINA Y ALMACÉN", "TOKENS JWT + ROLES", "SQL SERVER ACID"],
    subtitle: "Ahora bien, ¿qué hace que todo funcione seguro? Imagina que el Backend en ASP.NET Core es como la cocina y el almacén de ese restaurante: el cliente nunca entra ahí, pero todo lo que disfruta en su mesa se prepara, se valida con tokens de seguridad y roles, y se guarda en SQL Server sin perder inventario.",
    features: [
      { title: "Seguridad JWT + PBKDF2", text: "Tokens firmados, refresh tokens rotatorios y contraseñas con sal aleatoria." },
      { title: "Transacciones ACID", text: "sp_CrearPedido bloquea filas (UPDLOCK) para evitar vender piezas agotadas." },
      { title: "Control de Propiedad", text: "Cada vendedor solo edita sus productos y responde sus preguntas." },
      { title: "Contrato GeneralResponse", text: "Respuestas uniformes (success, message, data) y documentación Swagger." },
    ],
  },
  {
    id: 3,
    pill: "4. Integraciones",
    tag: "CAPÍTULO 4 / 5",
    tech: "IHttpClientFactory · OpenStreetMap · Webhooks",
    title: "Conectado con servicios externos reales",
    lead: "En lugar de reinventar mapas o pasarelas, el backend consume APIs externas usando clientes HTTP nombrados que evitan agotar sockets.",
    analogyTitle: "🚚 Analogía de Reparto y Caja:",
    analogy: "Es como usar un repartidor con GPS real para verificar la dirección de entrega y una terminal bancaria que avisa por radio (webhook) en cuanto el pago fue aprobado.",
    audio: "audio/04_integraciones.mp3",
    pose: "pointing",
    callouts: ["APIS EXTERNAS", "OPENSTREETMAP", "CUPONES", "WEBHOOKS SEGUROS"],
    subtitle: "Además, nuestra API no trabaja aislada: usa una fábrica de clientes HTTP para conectarse con servicios externos, validando tu dirección con mapas reales de OpenStreetMap, aplicando cupones y confirmando pagos mediante webhooks seguros.",
    features: [
      { title: "Nominatim / OpenStreetMap", text: "Normaliza direcciones de envío y obtiene coordenadas geográficas reales." },
      { title: "Webhook HMAC-SHA256", text: "Valida firma criptográfica X-Webhook-Signature antes de marcar Pagado." },
      { title: "IHttpClientFactory", text: "Pool optimizado de conexiones HTTP con timeouts y respaldo automático." },
      { title: "Notificaciones Desacopladas", text: "Preparado para enviar alertas al cliente y al artesano tras cada compra." },
    ],
  },
  {
    id: 4,
    pill: "5. ¡Pruébalo!",
    tag: "CAPÍTULO 5 / 5",
    tech: "GitHub Pages · GitHub Actions",
    title: "Explora el producto completo ahora mismo",
    lead: "Todo el proyecto cuenta con datos precargados y botones de datos de prueba en cada formulario para que evalúes el flujo completo en segundos.",
    analogyTitle: "🚀 Listo para explorar:",
    analogy: "Haz clic en la ventana flotante aquí abajo para abrir la tienda real. Si no tienes el servidor local encendido, la web activa su Modo Demo automático para que pruebes todo sin trabas.",
    audio: "audio/05_cta_github.mp3",
    pose: "pointing",
    highlightPortal: true,
    callouts: ["¡PRUÉBALO!", "VENTANA 3D", "GITHUB PAGES", "¡DATE UNA VUELTA!"],
    subtitle: "Y lo mejor: no tienes que imaginarlo, ya puedes probarlo tú mismo. Haz clic en la ventana flotante que ves aquí a mi lado para entrar al Marketplace en GitHub Pages, o revisa el código completo. ¡Adelante, date una vuelta!",
    features: [
      { title: "Cuentas Demo a 1 Clic", text: "Prueba roles de Cliente, Vendedor o Administrador desde el login." },
      { title: "Cupones Activos", text: "Usa ARTESANO10 (10% OFF) o BIENVENIDO15 (15% OFF) en tu carrito." },
      { title: "CI/CD con GitHub Actions", text: "Compilación .NET automática en backend y despliegue directo a Pages." },
      { title: "Repositorios Públicos", text: "Código fuente limpio, documentado y con Docker listo para SQL Server." },
    ],
  },
];

const POSE_IMAGES = {
  idle: "assets/personaje_base.jpg",
  presenting: "assets/personaje_base.jpg",
  calm_down: "assets/pose_calm_down.jpg",
  lord_pride: "assets/pose_lord_pride.jpg",
  crying: "assets/pose_crying.jpg",
  pointing: "assets/pose_pointing.jpg",
};

const $ = (id) => document.getElementById(id);

const rig = new CharacterRig($("rigContainer"));

const appState = {
  started: false,
  muted: false,
  useRig: true,
  currentIdx: 0,
  isPlaying: false,
  inReaction: false,
  hasTriggeredMouseJoke: false,
  hasTriggeredLeaveJoke: false,
  awayTimer15s: null,
  dramaTimers: [],
  audio: new Audio(),
  audioCtx: null,
  analyser: null,
  freqData: null,
  lastMouse: { x: 0, y: 0, t: 0, burst: 0 },
};

// ---------- ANALIZADOR DE AUDIO PARA LIP-SYNC EN VIVO ----------
function initAudioAnalyser() {
  if (appState.analyser) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const src = ctx.createMediaElementSource(appState.audio);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    src.connect(analyser);
    analyser.connect(ctx.destination);
    appState.audioCtx = ctx;
    appState.analyser = analyser;
    appState.freqData = new Uint8Array(analyser.frequencyBinCount);
  } catch {
    // Si file:// restringe MediaElementSource, usa envolvente de habla fallback
    appState.analyser = null;
  }
}

function pumpLipSync() {
  if (!appState.audio.paused && !appState.audio.ended) {
    let energy = 0;
    if (appState.analyser && appState.freqData) {
      appState.analyser.getByteFrequencyData(appState.freqData);
      let sum = 0;
      const bins = Math.min(18, appState.freqData.length);
      for (let i = 1; i < bins; i++) sum += appState.freqData[i];
      energy = Math.min(1, (sum / (bins * 115)));
    } else {
      const t = performance.now() * 0.015;
      energy = 0.25 + Math.abs(Math.sin(t) * Math.cos(t * 0.73)) * 0.7;
    }
    rig.setSpeaking(true);
    rig.setMouthEnergy(energy);

    // Sincroniza tipografía cinética + tarjetas destacadas con el avance del audio
    if (!appState.inReaction && appState.audio.duration > 0) {
      const pct = appState.audio.currentTime / appState.audio.duration;
      const chap = CHAPTERS[appState.currentIdx];
      const beatIdx = Math.min(chap.callouts.length - 1, Math.floor(pct * chap.callouts.length));
      setKineticCallout(chap.callouts[beatIdx]);
      highlightFeatureBeat(beatIdx);
    }
  } else {
    rig.setSpeaking(false);
  }
  requestAnimationFrame(pumpLipSync);
}
requestAnimationFrame(pumpLipSync);

function setKineticCallout(text) {
  const el = $("kineticCallout");
  if (el.textContent === text) return;
  el.textContent = text;
  el.classList.remove("pop");
  void el.offsetWidth;
  el.classList.add("pop");
}

function highlightFeatureBeat(beatIdx) {
  const items = $("featureGrid").querySelectorAll(".feature-item");
  items.forEach((el, i) => {
    if (i <= beatIdx) el.classList.add("visible");
    el.classList.toggle("active-beat", i === beatIdx);
  });
}

// ---------- CONTROL DE PERSONAJE Y AUDIO ----------
function setPose(poseKey, badgeText = null, badgeMode = "") {
  rig.setPose(poseKey);

  const img = $("characterImg");
  const target = POSE_IMAGES[poseKey] || POSE_IMAGES.idle;
  if (img.getAttribute("src") !== target) {
    img.style.opacity = "0.65";
    img.src = target;
    img.onload = () => { img.style.opacity = "1"; };
  }

  if (badgeText !== null) {
    const b = $("characterMoodBadge");
    b.textContent = badgeText;
    b.className = "character-badge" + (badgeMode ? ` ${badgeMode}` : "");
  }
}

function setSpeakingUI(speaking) {
  $("voiceBars").classList.toggle("active", speaking);
  $("btnPlayPause").textContent = speaking ? "⏸ Pausar" : "▶ Reproducir";
}

function playAudioFile(src, subtitle) {
  return new Promise((resolve) => {
    if (appState.audioCtx?.state === "suspended") {
      appState.audioCtx.resume().catch(() => {});
    }
    appState.audio.pause();
    appState.audio.src = src;
    appState.audio.muted = appState.muted;
    $("subtitleText").textContent = subtitle;
    setSpeakingUI(true);

    const finish = () => {
      setSpeakingUI(false);
      resolve();
    };

    appState.audio.onended = finish;
    appState.audio.onerror = finish;
    appState.audio.play().catch(finish);
  });
}

// ---------- RENDER DE CAPITULOS ----------
function renderPills() {
  $("chapterPills").innerHTML = CHAPTERS.map((c, idx) => `
    <button type="button" class="chapter-pill ${idx === appState.currentIdx ? "active" : ""}" data-chap="${idx}">
      ${c.pill}
    </button>
  `).join("");

  $("chapterPills").querySelectorAll("[data-chap]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      playChapter(Number(btn.dataset.chap));
    });
  });
}

function renderSlide(idx, showAllImmediately = false) {
  const c = CHAPTERS[idx];
  $("slideTag").textContent = c.tag;
  $("slideTech").textContent = c.tech;
  $("slideTitle").textContent = c.title;
  $("slideLead").textContent = c.lead;
  $("analogyLabel").textContent = c.analogyTitle;
  $("analogyText").textContent = c.analogy;
  $("featureGrid").innerHTML = c.features.map((f) => `
    <div class="feature-item ${showAllImmediately ? "visible" : ""}">
      <strong>${f.title}</strong>
      <span>${f.text}</span>
    </div>
  `).join("");
  setKineticCallout(c.callouts[0]);
  $("floating3dWindow").classList.toggle("highlighted", !!c.highlightPortal);
  renderPills();
}

async function playChapter(idx) {
  if (idx < 0 || idx >= CHAPTERS.length) return;
  appState.currentIdx = idx;
  appState.isPlaying = true;
  const c = CHAPTERS[idx];
  renderSlide(idx, false);
  setPose(c.pose, `● Explicando (${idx + 1}/${CHAPTERS.length})`);

  window.dispatchEvent(new CustomEvent("showcase:chapter", { detail: { index: idx } }));

  await playAudioFile(c.audio, c.subtitle);

  // Asegura que todas las tarjetas queden visibles al terminar
  $("featureGrid").querySelectorAll(".feature-item").forEach((el) => {
    el.classList.add("visible");
    el.classList.remove("active-beat");
  });

  if (appState.isPlaying && !appState.inReaction && appState.currentIdx === idx) {
    if (idx < CHAPTERS.length - 1) {
      await new Promise((r) => setTimeout(r, 600));
      if (appState.isPlaying && !appState.inReaction) {
        playChapter(idx + 1);
      }
    } else {
      appState.isPlaying = false;
      setPose("pointing", "✓ Guía completada");
    }
  }
}

// ---------- REACCIONES HUMORISTICAS Y DRAMATICAS ----------
async function triggerMouseInterruption() {
  if (!appState.started || appState.inReaction) return;
  appState.hasTriggeredMouseJoke = true;
  appState.inReaction = true;
  appState.isPlaying = false;

  setPose("calm_down", "✋ ¡Oye, tranquilo!", "react");
  setKineticCallout("¡OYE, TRANQUILO VIEJO!");
  await playAudioFile("audio/react_mouse.mp3", "“¡Oye, tranquilo viejo! Estoy tratando de explicar...”");

  appState.inReaction = false;
  playChapter(appState.currentIdx);
}

function clearDramaTimers() {
  clearTimeout(appState.awayTimer15s);
  appState.dramaTimers.forEach((t) => clearTimeout(t));
  appState.dramaTimers = [];
}

async function runReturnDramaSequence() {
  if (appState.inReaction) return;
  appState.inReaction = true;
  appState.isPlaying = false;
  clearDramaTimers();

  setPose("lord_pride", "👑 ¿Ah sí volviste?...", "drama");
  setKineticCallout("¿SOLO ME VAS A CERRAR?");

  const cryTimer = setTimeout(() => {
    if (appState.inReaction) {
      setPose("crying", "😭 Drama total...", "drama");
      setKineticCallout("COMO TODOS... 😭");
    }
  }, 2600);
  appState.dramaTimers.push(cryTimer);

  await playAudioFile(
    "audio/react_return_drama.mp3",
    "“Ah... ¿sí volviste para que me pueda presentar?... ¿o solo me vas a cerrar como todos?...”"
  );

  await new Promise((r) => setTimeout(r, 650));
  setPose("pointing", "😌 Retomando compostura");
  setKineticCallout("CONTINUEMOS");
  await playAudioFile(
    "audio/react_composure.mp3",
    "“Qué bueno que no te fuiste, me alegra. Continuemos.”"
  );

  appState.inReaction = false;
  playChapter(appState.currentIdx);
}

function setupBehaviorListeners() {
  window.addEventListener("mousemove", (e) => {
    if (!appState.started || appState.hasTriggeredMouseJoke || appState.inReaction || !appState.isPlaying) return;
    const now = performance.now();
    const dt = now - appState.lastMouse.t;
    if (appState.lastMouse.t > 0 && dt > 0 && dt < 180) {
      const dist = Math.hypot(e.clientX - appState.lastMouse.x, e.clientY - appState.lastMouse.y);
      const speed = dist / dt;
      if (speed > 3.2) {
        appState.lastMouse.burst += 1;
        if (appState.lastMouse.burst >= 3) {
          triggerMouseInterruption();
        }
      } else {
        appState.lastMouse.burst = Math.max(0, appState.lastMouse.burst - 1);
      }
    }
    appState.lastMouse.x = e.clientX;
    appState.lastMouse.y = e.clientY;
    appState.lastMouse.t = now;
  });

  $("characterStage").addEventListener("click", (e) => {
    if (e.target.closest("button, summary, details")) return;
    if (appState.started && !appState.hasTriggeredMouseJoke && appState.isPlaying) {
      triggerMouseInterruption();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (!appState.started) return;

    if (document.hidden) {
      if (!appState.hasTriggeredLeaveJoke) {
        appState.hasTriggeredLeaveJoke = true;
        appState.isPlaying = false;
        appState.audio.pause();
        setSpeakingUI(false);

        playAudioFile(
          "audio/react_leave_fast.mp3",
          "“Oye... ni siquiera me dejaste presentarme, qué grosero.”"
        );

        clearTimeout(appState.awayTimer15s);
        appState.awayTimer15s = setTimeout(() => {
          if (document.hidden) {
            playAudioFile("audio/react_still_away.mp3", "“Hey... ¡sigo aquí!”");
          }
        }, 15000);
      }
    } else {
      clearTimeout(appState.awayTimer15s);
      if (appState.hasTriggeredLeaveJoke && !appState.inReaction) {
        appState.hasTriggeredLeaveJoke = false;
        runReturnDramaSequence();
      }
    }
  });

  $("btnTestMouseReact").addEventListener("click", () => {
    appState.hasTriggeredMouseJoke = false;
    triggerMouseInterruption();
  });

  $("btnTestDramaReact").addEventListener("click", async () => {
    setKineticCallout("¡QUÉ GROSERO!");
    await playAudioFile("audio/react_leave_fast.mp3", "“Oye... ni siquiera me dejaste presentarme, qué grosero.”");
    await runReturnDramaSequence();
  });
}

// ---------- EFECTO 3D INTERACTIVO EN LA VENTANA FLOTANTE ----------
function setupFloatingCardTilt() {
  const card = $("floating3dWindow");
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.animation = "none";
    card.style.transform = `rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.animation = "";
  });
}

// ---------- FONDO 3D SUTIL CON THREE.JS ----------
async function initThreeBackground() {
  try {
    const THREE = await import("https://unpkg.com/three@0.170.0/build/three.module.js");
    const canvas = $("bg3dCanvas");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 12);

    const amb = new THREE.AmbientLight(0xffffff, 0.85);
    const dir = new THREE.DirectionalLight(0xffffff, 1.1);
    dir.position.set(6, 8, 6);
    scene.add(amb, dir);

    const group = new THREE.Group();
    group.position.set(4.5, 0.4, -2);
    scene.add(group);

    const matBlue = new THREE.MeshStandardMaterial({ color: 0x014f83, roughness: 0.3, metalness: 0.2, transparent: true, opacity: 0.18 });
    const matAmber = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.25, metalness: 0.25, transparent: true, opacity: 0.24 });

    const torus = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.14, 18, 64), matBlue);
    const torus2 = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.1, 16, 48), matAmber);
    torus2.rotation.x = Math.PI / 3;
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 0), matBlue);
    group.add(torus, torus2, core);

    let targetRotY = 0;
    window.addEventListener("showcase:chapter", (e) => {
      targetRotY = e.detail.index * 0.65;
    });

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    function animate() {
      requestAnimationFrame(animate);
      torus.rotation.y += 0.004;
      torus.rotation.x += 0.002;
      torus2.rotation.z -= 0.005;
      core.rotation.y += (targetRotY - core.rotation.y) * 0.04 + 0.005;
      renderer.render(scene, camera);
    }
    animate();
  } catch { /* fallback silencioso */ }
}

// ---------- INICIO Y CONTROLES ----------
$("btnStartExperience").addEventListener("click", () => {
  initAudioAnalyser();
  appState.started = true;
  $("welcomeOverlay").classList.add("hidden");
  playChapter(0);
});

$("btnPlayPause").addEventListener("click", () => {
  initAudioAnalyser();
  if (!appState.started) {
    appState.started = true;
    $("welcomeOverlay").classList.add("hidden");
    playChapter(appState.currentIdx);
    return;
  }
  if (appState.audio.paused) {
    appState.isPlaying = true;
    if (appState.audio.src) {
      appState.audio.play().catch(() => playChapter(appState.currentIdx));
      setSpeakingUI(true);
    } else {
      playChapter(appState.currentIdx);
    }
  } else {
    appState.isPlaying = false;
    appState.audio.pause();
    setSpeakingUI(false);
  }
});

$("btnPrevStep").addEventListener("click", () => {
  if (appState.currentIdx > 0) playChapter(appState.currentIdx - 1);
});

$("btnNextStep").addEventListener("click", () => {
  if (appState.currentIdx < CHAPTERS.length - 1) playChapter(appState.currentIdx + 1);
});

$("btnMuteToggle").addEventListener("click", () => {
  appState.muted = !appState.muted;
  appState.audio.muted = appState.muted;
  $("btnMuteToggle").textContent = appState.muted ? "🔇 Silencio" : "🔊 Audio";
});

$("btnAvatarMode").addEventListener("click", () => {
  appState.useRig = !appState.useRig;
  $("rigContainer").classList.toggle("hidden", !appState.useRig);
  $("characterImg").classList.toggle("hidden", appState.useRig);
  $("btnAvatarMode").textContent = appState.useRig ? "🎭 Rig Fluido" : "🖼️ Renders 3D";
});

renderSlide(0, true);
setupBehaviorListeners();
setupFloatingCardTilt();
initThreeBackground();

// Rig Articulado 2.5D en SVG con Física Spring, Parpadeo Autónomo, Arcos de Brazos y Lip-Sync Real (Web Audio)

const POSES = {
  idle: {
    bodyX: 0, bodyY: 0, bodyRot: 0,
    headX: 0, headY: 0, headRot: 0,
    browL: 0, browR: 0, browTilt: 0,
    eyeScaleY: 1, lidTop: 0,
    armL: 8, forearmL: -12,
    armR: -8, forearmR: 12,
    handL: "open", handR: "open",
    cry: false, sweat: false,
  },
  presenting: {
    bodyX: 0, bodyY: 0, bodyRot: -1.5,
    headX: 2, headY: -1, headRot: 2,
    browL: -2, browR: -2, browTilt: 0,
    eyeScaleY: 1, lidTop: 0,
    armL: -28, forearmL: -42,
    armR: -10, forearmR: 18,
    handL: "open", handR: "open",
    cry: false, sweat: false,
  },
  calm_down: {
    bodyX: -8, bodyY: 6, bodyRot: -6,
    headX: -4, headY: 2, headRot: -5,
    browL: -6, browR: -6, browTilt: 4,
    eyeScaleY: 1.18, lidTop: 0,
    armL: -62, forearmL: -58,
    armR: 62, forearmR: 58,
    handL: "stop", handR: "stop",
    cry: false, sweat: true,
  },
  lord_pride: {
    bodyX: 0, bodyY: -4, bodyRot: 2,
    headX: 0, headY: -6, headRot: -6,
    browL: -4, browR: 1, browTilt: -6,
    eyeScaleY: 0.85, lidTop: 0.42,
    armL: -25, forearmL: -85, // mano sobre el pecho
    armR: 18, forearmR: 25,   // brazo atrás
    handL: "open", handR: "open",
    cry: false, sweat: false,
  },
  crying: {
    bodyX: 0, bodyY: 12, bodyRot: 4,
    headX: 0, headY: 10, headRot: 9,
    browL: 4, browR: 4, browTilt: -10,
    eyeScaleY: 0.25, lidTop: 0.9,
    armL: -95, forearmL: -92, // antebrazo cubriendo ojos
    armR: -12, forearmR: 20,
    handL: "open", handR: "open",
    cry: true, sweat: false,
  },
  pointing: {
    bodyX: 2, bodyY: -2, bodyRot: 2,
    headX: 3, headY: -2, headRot: 3,
    browL: -3, browR: -3, browTilt: 0,
    eyeScaleY: 1, lidTop: 0,
    armL: -78, forearmL: -18, // extendido señalando a la ventana 3D a la derecha
    armR: -12, forearmR: 18,
    handL: "point", handR: "open",
    cry: false, sweat: false,
  },
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export class CharacterRig {
  constructor(container) {
    this.container = container;
    this.poseName = "idle";
    this.mouthOpen = 0;
    this.isSpeaking = false;
    this.blinkVal = 0;
    this.nextBlinkAt = performance.now() + 2600;
    this.cur = { ...POSES.idle };
    this._renderSvg();
    this._bindParts();
    this._startLoop();
  }

  setPose(name) {
    this.poseName = POSES[name] ? name : "idle";
  }

  setMouthEnergy(energy01) {
    this.mouthOpen = Math.max(0, Math.min(1, energy01));
  }

  setSpeaking(flag) {
    this.isSpeaking = flag;
    if (!flag) this.mouthOpen = 0;
  }

  _renderSvg() {
    this.container.innerHTML = `
      <svg viewBox="-15 0 390 432" preserveAspectRatio="xMidYMid meet" width="100%" height="100%" aria-label="Guía 3D articulado de Mercado Artesanal">
        <defs>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f5c7a3"/>
            <stop offset="100%" stop-color="#e3a67d"/>
          </linearGradient>
          <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#272b33"/>
            <stop offset="100%" stop-color="#14171c"/>
          </linearGradient>
          <linearGradient id="pantsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#262930"/>
            <stop offset="100%" stop-color="#181a1f"/>
          </linearGradient>
          <linearGradient id="capGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2c3038"/>
            <stop offset="100%" stop-color="#111318"/>
          </linearGradient>
          <radialGradient id="shadowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(15,23,42,0.22)"/>
            <stop offset="100%" stop-color="rgba(15,23,42,0)"/>
          </radialGradient>
        </defs>

        <!-- Sombra suave en el suelo -->
        <ellipse id="rigShadow" cx="180" cy="416" rx="74" ry="12" fill="url(#shadowGrad)"/>

        <!-- Piernas + Tenis blancos (fijas al suelo para peso realista) -->
        <g id="rigLegs">
          <!-- Pierna izquierda (pantalla der) -->
          <rect x="184" y="274" width="38" height="118" rx="14" fill="url(#pantsGrad)"/>
          <rect x="216" y="314" width="9" height="32" rx="3" fill="#1e2127"/>
          <!-- Pierna derecha (pantalla izq) -->
          <rect x="138" y="274" width="38" height="118" rx="14" fill="url(#pantsGrad)"/>
          <rect x="135" y="314" width="9" height="32" rx="3" fill="#1e2127"/>
          <!-- Tenis blancos -->
          <path d="M132 390 Q132 380 156 380 Q176 380 176 392 L176 404 Q176 410 154 410 Q130 410 132 390 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M133 403 L175 403" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
          <path d="M184 392 Q184 380 204 380 Q228 380 228 390 Q230 410 206 410 Q184 410 184 392 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M185 403 L227 403" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
        </g>

        <!-- Cuerpo superior (se inclina y respira) -->
        <g id="rigUpper" transform="translate(180, 278)">
          <!-- Brazo derecho (detrás cuando va atrás, delante si gesticula) -->
          <g id="rigArmR" transform="translate(-52, -108)">
            <rect x="-12" y="0" width="24" height="58" rx="12" fill="url(#skinGrad)"/>
            <!-- Manga corta -->
            <path d="M-15 -6 Q0 -12 16 -4 L18 24 L-16 24 Z" fill="url(#shirtGrad)"/>
            <g id="rigForearmR" transform="translate(0, 52)">
              <rect x="-10" y="0" width="20" height="54" rx="10" fill="url(#skinGrad)"/>
              <g id="rigHandR" transform="translate(0, 52)">
                <ellipse cx="0" cy="8" rx="12" ry="13" fill="url(#skinGrad)"/>
                <rect x="-11" y="2" width="5" height="14" rx="2.5" fill="url(#skinGrad)"/>
                <rect x="-4" y="4" width="5" height="16" rx="2.5" fill="url(#skinGrad)"/>
                <rect x="3" y="4" width="5" height="15" rx="2.5" fill="url(#skinGrad)"/>
                <rect x="9" y="2" width="5" height="12" rx="2.5" fill="url(#skinGrad)"/>
              </g>
            </g>
          </g>

          <!-- Torso playera negra -->
          <path d="M-50 -116 Q0 -128 50 -116 L46 6 Q0 12 -46 6 Z" fill="url(#shirtGrad)"/>
          <!-- Cuello -->
          <rect x="-16" y="-140" width="32" height="30" rx="12" fill="#dc9e76"/>

          <!-- Cabeza articulada -->
          <g id="rigHead" transform="translate(0, -182)">
            <!-- Orejas -->
            <ellipse cx="-48" cy="4" rx="9" ry="14" fill="#e3a67d"/>
            <ellipse cx="48" cy="4" rx="9" ry="14" fill="#e3a67d"/>

            <!-- Cráneo / Rostro (calvo arriba) -->
            <rect x="-46" y="-56" width="92" height="114" rx="44" fill="url(#skinGrad)"/>

            <!-- Barba completa en los lados + patillas + bigote + candado -->
            <path d="M-45 -10 C-47 28 -36 58 0 60 C36 58 47 28 45 -10 L39 -10 C38 18 28 40 0 42 C-28 40 -38 18 -39 -10 Z" fill="#232023"/>
            <!-- Bigote y candado conectados alrededor de la boca -->
            <path d="M-21 20 Q0 12 21 20 Q18 27 0 25 Q-18 27 -21 20 Z" fill="#232023"/>
            <path d="M-19 22 C-21 44 -14 55 0 56 C14 55 21 44 19 22 L13 24 C14 39 9 47 0 48 C-9 47 -14 39 -13 24 Z" fill="#232023"/>

            <!-- Boca con Lip-Sync -->
            <g id="rigMouth" transform="translate(0, 32)">
              <path id="mouthOuter" d="M-11 0 Q0 5 11 0 Q0 2 -11 0 Z" fill="#7f1d1d"/>
              <path id="mouthTeeth" d="M-8 -1 Q0 2 8 -1 Z" fill="#ffffff" opacity="0"/>
              <ellipse id="mouthTongue" cx="0" cy="4" rx="5" ry="2.5" fill="#f87171" opacity="0"/>
            </g>

            <!-- Nariz 3D suave -->
            <path d="M-3 -4 Q0 14 4 15 Q-2 18 -6 14" fill="none" stroke="#c9855c" stroke-width="2.6" stroke-linecap="round"/>

            <!-- Ojos -->
            <g id="rigEyes" transform="translate(0, -6)">
              <g id="eyeL" transform="translate(-20, 0)">
                <ellipse cx="0" cy="0" rx="10" ry="11" fill="#ffffff"/>
                <circle cx="0" cy="1" r="6" fill="#2b1d14"/>
                <circle cx="0" cy="1" r="3" fill="#0f172a"/>
                <circle cx="-2" cy="-2" r="2" fill="#ffffff"/>
                <rect id="lidL" x="-11" y="-12" width="22" height="0" rx="4" fill="#ecc09e"/>
              </g>
              <g id="eyeR" transform="translate(20, 0)">
                <ellipse cx="0" cy="0" rx="10" ry="11" fill="#ffffff"/>
                <circle cx="0" cy="1" r="6" fill="#2b1d14"/>
                <circle cx="0" cy="1" r="3" fill="#0f172a"/>
                <circle cx="-2" cy="-2" r="2" fill="#ffffff"/>
                <rect id="lidR" x="-11" y="-12" width="22" height="0" rx="4" fill="#ecc09e"/>
              </g>
            </g>

            <!-- Cejas expresivas -->
            <path id="browL" d="M-31 -22 Q-20 -26 -10 -22" fill="none" stroke="#1e1b18" stroke-width="4.2" stroke-linecap="round"/>
            <path id="browR" d="M10 -22 Q20 -26 31 -22" fill="none" stroke="#1e1b18" stroke-width="4.2" stroke-linecap="round"/>

            <!-- Lentes / Anteojos modernos -->
            <g id="rigGlasses" transform="translate(0, -6)">
              <rect x="-35" y="-13" width="29" height="23" rx="6" fill="rgba(255,255,255,0.12)" stroke="#1e293b" stroke-width="3.2"/>
              <rect x="6" y="-13" width="29" height="23" rx="6" fill="rgba(255,255,255,0.12)" stroke="#1e293b" stroke-width="3.2"/>
              <path d="M-6 -4 Q0 -7 6 -4" fill="none" stroke="#1e293b" stroke-width="3"/>
              <line x1="-45" y1="-4" x2="-35" y2="-4" stroke="#1e293b" stroke-width="2.8"/>
              <line x1="35" y1="-4" x2="45" y2="-4" stroke="#1e293b" stroke-width="2.8"/>
            </g>

            <!-- Gorra negra lisa -->
            <g id="rigCap">
              <path d="M-47 -22 C-47 -64 47 -64 47 -22 Z" fill="url(#capGrad)"/>
              <path d="M-48 -24 Q0 -34 52 -20 Q56 -12 40 -12 Q0 -21 -44 -16 Q-52 -16 -48 -24 Z" fill="#0f1115"/>
              <circle cx="0" cy="-57" r="3.5" fill="#2c3038"/>
            </g>

            <!-- Lágrimas animadas (visibles solo en modo crying) -->
            <g id="rigTears" opacity="0">
              <path d="M-24 6 Q-28 16 -24 22 Q-20 16 -24 6 Z" fill="#38bdf8"/>
              <path d="M24 6 Q20 16 24 22 Q28 16 24 6 Z" fill="#38bdf8"/>
            </g>

            <!-- Gota cómica de estrés (visible en calm_down) -->
            <path id="rigSweat" d="M38 -36 Q32 -25 38 -20 Q44 -25 38 -36 Z" fill="#60a5fa" opacity="0"/>
          </g>

          <!-- Brazo izquierdo (pantalla derecha — gesticula, señala y cubre ojos al llorar) -->
          <g id="rigArmL" transform="translate(52, -108)">
            <rect x="-12" y="0" width="24" height="58" rx="12" fill="url(#skinGrad)"/>
            <path d="M-16 -4 Q0 -12 15 -6 L16 24 L-18 24 Z" fill="url(#shirtGrad)"/>
            <g id="rigForearmL" transform="translate(0, 52)">
              <rect x="-10" y="0" width="20" height="54" rx="10" fill="url(#skinGrad)"/>
              <g id="rigHandL" transform="translate(0, 52)">
                <ellipse cx="0" cy="8" rx="12" ry="13" fill="url(#skinGrad)"/>
                <rect x="-13" y="2" width="5" height="12" rx="2.5" fill="url(#skinGrad)"/>
                <rect x="-7" y="4" width="5" height="15" rx="2.5" fill="url(#skinGrad)"/>
                <rect x="0" y="4" width="5" height="16" rx="2.5" fill="url(#skinGrad)"/>
                <rect x="7" y="2" width="5" height="14" rx="2.5" fill="url(#skinGrad)"/>
              </g>
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  _bindParts() {
    const q = (id) => this.container.querySelector(`#${id}`);
    this.el = {
      upper: q("rigUpper"),
      head: q("rigHead"),
      armL: q("rigArmL"),
      forearmL: q("rigForearmL"),
      armR: q("rigArmR"),
      forearmR: q("rigForearmR"),
      browL: q("browL"),
      browR: q("browR"),
      eyeL: q("eyeL"),
      eyeR: q("eyeR"),
      lidL: q("lidL"),
      lidR: q("lidR"),
      mouthOuter: q("mouthOuter"),
      mouthTeeth: q("mouthTeeth"),
      mouthTongue: q("mouthTongue"),
      tears: q("rigTears"),
      sweat: q("rigSweat"),
    };
  }

  _startLoop() {
    const tick = (now) => {
      const target = POSES[this.poseName] || POSES.idle;
      const ease = 0.14;

      for (const k of ["bodyX", "bodyY", "bodyRot", "headX", "headY", "headRot", "browL", "browR", "browTilt", "eyeScaleY", "lidTop", "armL", "forearmL", "armR", "forearmR"]) {
        this.cur[k] = lerp(this.cur[k], target[k], ease);
      }

      // Movimientos orgánicos secundarios (arcos continuos al hablar + respiración)
      const t = now * 0.001;
      const breathY = Math.sin(t * 2.1) * 2.2;
      const talkEnergy = this.isSpeaking ? this.mouthOpen : 0;
      const gestureWave = this.isSpeaking && this.poseName !== "crying" && this.poseName !== "calm_down"
        ? Math.sin(t * 5.2) * (6 + talkEnergy * 8)
        : 0;
      const headBob = this.isSpeaking
        ? Math.sin(t * 6.5) * (1.8 + talkEnergy * 3.5)
        : Math.sin(t * 1.6) * 0.8;
      const sobBounce = target.cry ? Math.abs(Math.sin(t * 8.5)) * 4.5 : 0;

      // Parpadeo autónomo natural
      if (now >= this.nextBlinkAt && !target.cry) {
        this.blinkVal = 1;
        this.nextBlinkAt = now + 2600 + Math.random() * 2400;
      }
      this.blinkVal = lerp(this.blinkVal, 0, 0.25);

      const bx = this.cur.bodyX;
      const by = 278 + this.cur.bodyY + breathY + sobBounce;
      this.el.upper.setAttribute("transform", `translate(${(180 + bx).toFixed(2)}, ${by.toFixed(2)}) rotate(${this.cur.bodyRot.toFixed(2)})`);

      const hx = this.cur.headX;
      const hy = -182 + this.cur.headY + headBob;
      const hRot = this.cur.headRot + (this.isSpeaking ? Math.sin(t * 2.9) * 2.4 : 0);
      this.el.head.setAttribute("transform", `translate(${hx.toFixed(2)}, ${hy.toFixed(2)}) rotate(${hRot.toFixed(2)})`);

      // Brazos y antebrazos con rotación orgánica
      this.el.armL.setAttribute("transform", `translate(52, -108) rotate(${(this.cur.armL + gestureWave).toFixed(2)})`);
      this.el.forearmL.setAttribute("transform", `translate(0, 52) rotate(${(this.cur.forearmL - gestureWave * 0.6).toFixed(2)})`);
      this.el.armR.setAttribute("transform", `translate(-52, -108) rotate(${(this.cur.armR - gestureWave * 0.4).toFixed(2)})`);
      this.el.forearmR.setAttribute("transform", `translate(0, 52) rotate(${(this.cur.forearmR + gestureWave * 0.3).toFixed(2)})`);

      // Cejas & Ojos
      const bL = this.cur.browL - talkEnergy * 2.5;
      const bR = this.cur.browR - talkEnergy * 2.5;
      this.el.browL.setAttribute("transform", `translate(0, ${bL.toFixed(2)}) rotate(${this.cur.browTilt.toFixed(2)}, -20, -23)`);
      this.el.browR.setAttribute("transform", `translate(0, ${bR.toFixed(2)}) rotate(${(-this.cur.browTilt).toFixed(2)}, 20, -23)`);

      const lidH = Math.min(24, Math.max(0, (this.cur.lidTop + this.blinkVal) * 24));
      this.el.lidL.setAttribute("height", lidH.toFixed(1));
      this.el.lidR.setAttribute("height", lidH.toFixed(1));
      this.el.eyeL.setAttribute("transform", `translate(-20, 0) scale(1, ${this.cur.eyeScaleY.toFixed(2)})`);
      this.el.eyeR.setAttribute("transform", `translate(20, 0) scale(1, ${this.cur.eyeScaleY.toFixed(2)})`);

      // Lip-sync en tiempo real conectado al volumen del audio
      const m = this.isSpeaking ? Math.max(0.08, talkEnergy) : 0;
      if (target.cry) {
        this.el.mouthOuter.setAttribute("d", "M-10 4 Q0 -5 10 4 Q0 0 -10 4 Z");
        this.el.mouthTeeth.setAttribute("opacity", "0");
        this.el.mouthTongue.setAttribute("opacity", "0");
      } else if (m < 0.12) {
        this.el.mouthOuter.setAttribute("d", "M-11 0 Q0 6 11 0 Q0 3 -11 0 Z");
        this.el.mouthTeeth.setAttribute("opacity", "0");
        this.el.mouthTongue.setAttribute("opacity", "0");
      } else {
        const openH = 3 + m * 11;
        const w = 10 + m * 2.5;
        this.el.mouthOuter.setAttribute("d", `M-${w.toFixed(1)} -1 Q0 ${(openH + 2).toFixed(1)} ${w.toFixed(1)} -1 Q0 -3 -${w.toFixed(1)} -1 Z`);
        this.el.mouthTeeth.setAttribute("d", `M-${(w - 2).toFixed(1)} -1 Q0 2 ${(w - 2).toFixed(1)} -1 L${(w - 3).toFixed(1)} 2 L-${(w - 3).toFixed(1)} 2 Z`);
        this.el.mouthTeeth.setAttribute("opacity", m > 0.25 ? "1" : "0");
        this.el.mouthTongue.setAttribute("cy", (openH * 0.52).toFixed(1));
        this.el.mouthTongue.setAttribute("opacity", m > 0.45 ? "1" : "0");
      }

      // Lágrimas y gota cómica
      this.el.tears.setAttribute("opacity", target.cry ? "1" : "0");
      if (target.cry) {
        this.el.tears.setAttribute("transform", `translate(0, ${((t * 40) % 14).toFixed(1)})`);
      }
      this.el.sweat.setAttribute("opacity", target.sweat ? "1" : "0");

      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

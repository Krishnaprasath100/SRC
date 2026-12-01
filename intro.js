const loginPath = 'login.html';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = document.getElementById('re-canvas');

let isNavigating = false;

function navigateToLogin(immediate = false) {
  if (isNavigating) return;
  isNavigating = true;

  if (reducedMotion || immediate) {
    window.location.replace(loginPath);
    return;
  }

  document.body.classList.add('intro-exiting');
  window.setTimeout(() => window.location.replace(loginPath), 460);
}

// Automatically navigate to the login page after the animation finishes
const exitDelay = reducedMotion ? 260 : 5400;
window.setTimeout(() => navigateToLogin(false), exitDelay);

/* ==========================================================================
   60fps HiDPI Realistic Real-Estate Architectural Animation Engine
   ========================================================================== */
if (canvas) {
  const ctx = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  let dpr = 1;
  let mouseX = 0;
  let mouseY = 0;
  let smoothMX = 0;
  let smoothMY = 0;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      mouseX = (e.clientX / Math.max(W, 1) - 0.5) * 2;
      mouseY = (e.clientY / Math.max(H, 1) - 0.5) * 2;
    }, { passive: true });
  }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutBack = (t) => {
    const c1 = 1.15;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  // Realistic luxury real-estate buildings (natural stone, sky-glass, concrete & timber)
  const desktopBuildings = [
    { nx: 0.055, w: 0.088, h: 0.28, delay: 0.20, type: 'limestone', top: '#ece4d9', bot: '#d4c6b5', side: '#b3a18d', frame: '#786858', cols: 3, rows: 6, balconies: true },
    { nx: 0.158, w: 0.098, h: 0.41, delay: 0.46, type: 'glass',     top: '#5282a1', bot: '#234763', side: '#183349', frame: '#a8d0e6', cols: 4, rows: 10, spire: true },
    { nx: 0.272, w: 0.090, h: 0.24, delay: 0.72, type: 'timber',    top: '#f2f4f7', bot: '#d9e0e8', side: '#b8c3cf', frame: '#b47b4a', cols: 3, rows: 5, balconies: true },
    { nx: 0.642, w: 0.092, h: 0.26, delay: 0.98, type: 'botanical', top: '#eae5dd', bot: '#cfc7bc', side: '#b0a79b', frame: '#52796f', cols: 3, rows: 6, balconies: true, green: true },
    { nx: 0.748, w: 0.100, h: 0.43, delay: 1.24, type: 'landmark',  top: '#3e7894', bot: '#1a425a', side: '#112d40', frame: '#9bd3e4', cols: 4, rows: 11, spire: true },
    { nx: 0.862, w: 0.088, h: 0.31, delay: 1.50, type: 'sandstone', top: '#e4d7c7', bot: '#c7b59f', side: '#a6927b', frame: '#5c5346', cols: 3, rows: 7, balconies: false }
  ];

  const mobileBuildings = [
    { nx: 0.035, w: 0.160, h: 0.25, delay: 0.20, type: 'limestone', top: '#ece4d9', bot: '#d4c6b5', side: '#b3a18d', frame: '#786858', cols: 2, rows: 6, balconies: true },
    { nx: 0.215, w: 0.175, h: 0.36, delay: 0.50, type: 'glass',     top: '#5282a1', bot: '#234763', side: '#183349', frame: '#a8d0e6', cols: 3, rows: 8, spire: true },
    { nx: 0.615, w: 0.160, h: 0.26, delay: 0.82, type: 'botanical', top: '#eae5dd', bot: '#cfc7bc', side: '#b0a79b', frame: '#52796f', cols: 2, rows: 6, balconies: true, green: true },
    { nx: 0.795, w: 0.170, h: 0.37, delay: 1.14, type: 'landmark',  top: '#3e7894', bot: '#1a425a', side: '#112d40', frame: '#9bd3e4', cols: 3, rows: 9, spire: true }
  ];

  // Layered sunlit clouds drifting across the sky
  const clouds = [
    { x: 0.06, y: 0.24, s: 1.18, speed: 0.011, alpha: 0.92 },
    { x: 0.28, y: 0.16, s: 0.82, speed: 0.007, alpha: 0.78 },
    { x: 0.52, y: 0.27, s: 1.25, speed: 0.010, alpha: 0.88 },
    { x: 0.76, y: 0.18, s: 0.95, speed: 0.008, alpha: 0.84 },
    { x: 0.92, y: 0.30, s: 1.05, speed: 0.012, alpha: 0.80 }
  ];

  // Animated flying birds gliding across the sky
  const birds = [
    { x0: -0.05, y0: 0.34, speed: 0.085, size: 11,  flap: 9.5,  phase: 0.0, bob: 7, color: '#27446b' },
    { x0: -0.10, y0: 0.31, speed: 0.088, size: 9.5, flap: 10.2, phase: 1.1, bob: 6, color: '#32537d' },
    { x0: -0.13, y0: 0.37, speed: 0.082, size: 9.0, flap: 9.8,  phase: 2.3, bob: 5, color: '#27446b' },
    { x0: -0.18, y0: 0.33, speed: 0.086, size: 8.0, flap: 10.6, phase: 3.4, bob: 6, color: '#3f6391' },
    { x0: 0.18,  y0: 0.25, speed: 0.062, size: 7.5, flap: 11.0, phase: 0.7, bob: 4, color: '#4d73a3' },
    { x0: 0.13,  y0: 0.23, speed: 0.064, size: 6.5, flap: 11.6, phase: 2.0, bob: 4, color: '#5f85b5' },
    { x0: 0.36,  y0: 0.39, speed: 0.072, size: 8.5, flap: 9.2,  phase: 4.1, bob: 5, color: '#2b4d78' }
  ];

  function drawCloud(cx, cy, scale, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    ctx.fillStyle = `rgba(186, 214, 238, ${(alpha * 0.48).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(26, 13, 48, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(-8, 4, 18, 0, Math.PI * 2);
    ctx.arc(10, -4, 24, 0, Math.PI * 2);
    ctx.arc(34, -8, 28, 0, Math.PI * 2);
    ctx.arc(58, -1, 21, 0, Math.PI * 2);
    ctx.arc(72, 6, 14, 0, Math.PI * 2);
    ctx.arc(30, 8, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBird(b, t, px) {
    const progress = (b.x0 + t * b.speed) % 1.28;
    const x = (progress - 0.10) * W + px * 0.7;
    const y = b.y0 * H + Math.sin(t * 2.2 + b.phase) * b.bob - progress * 22;
    const wingY = Math.sin(t * b.flap + b.phase) * b.size * 0.68;
    const s = b.size;

    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = b.color;
    ctx.lineWidth = Math.max(1.5, s * 0.17);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(-s, wingY);
    ctx.quadraticCurveTo(-s * 0.45, -Math.abs(wingY) * 0.45 - s * 0.32, 0, 0);
    ctx.quadraticCurveTo(s * 0.45, -Math.abs(wingY) * 0.45 - s * 0.32, s, wingY);
    ctx.stroke();
    ctx.restore();
  }

  // Soft distant atmospheric skyline for photographic depth
  function drawDistantSkyline(t, groundY, px) {
    const fade = easeOutCubic(clamp01((t - 0.15) / 1.1));
    if (fade <= 0) return;

    ctx.save();
    ctx.globalAlpha = fade * 0.24;
    ctx.fillStyle = '#9db7d1';
    const blocks = [
      [0.01, 0.06, 0.18], [0.11, 0.07, 0.26], [0.22, 0.06, 0.22],
      [0.34, 0.05, 0.15], [0.58, 0.06, 0.17], [0.69, 0.07, 0.29],
      [0.81, 0.06, 0.24], [0.91, 0.07, 0.19]
    ];
    blocks.forEach(([nx, nw, nh]) => {
      const bx = W * nx + px * 0.35;
      const bw = W * nw;
      const bh = H * nh * fade;
      ctx.fillRect(bx, groundY - bh, bw, bh);
    });
    ctx.restore();
  }

  function drawBuilding(b, t, groundY, px) {
    const localT = clamp01((t - b.delay) / 0.82);
    if (localT <= 0) return;

    const isMobile = W < 640;
    const pop = easeOutBack(localT);
    const bw = isMobile ? Math.max(42, W * b.w) : Math.max(64, W * b.w);
    const fullH = Math.max(isMobile ? 102 : 126, H * b.h);
    const bh = fullH * pop;
    const x = W * b.nx + px;
    const y = groundY - bh;
    const depth = Math.min(isMobile ? 11 : 22, bw * 0.2);
    const isGlassTower = b.type === 'glass' || b.type === 'landmark';

    ctx.save();
    ctx.globalAlpha = Math.min(1, localT * 2.2);

    // Soft ground contact shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.10)';
    ctx.beginPath();
    ctx.ellipse(x + bw * 0.55, groundY + 2, bw * 0.65, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // 1. 2.5D Shaded Perspective Side Wall
    ctx.fillStyle = b.side;
    ctx.beginPath();
    if (b.type === 'landmark') {
      ctx.moveTo(x + bw, y + 20);
      ctx.lineTo(x + bw + depth, y + 30);
      ctx.lineTo(x + bw + depth, groundY);
      ctx.lineTo(x + bw, groundY);
    } else {
      ctx.moveTo(x + bw, y);
      ctx.lineTo(x + bw + depth, y + 12);
      ctx.lineTo(x + bw + depth, groundY);
      ctx.lineTo(x + bw, groundY);
    }
    ctx.closePath();
    ctx.fill();

    // Subtle side-wall floor bands
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 0.8;
    const sideFloors = Math.max(4, b.rows);
    for (let f = 1; f < sideFloors; f++) {
      const fy = y + (bh * f) / sideFloors;
      if (fy > y + 22 && fy < groundY - 10) {
        ctx.beginPath();
        ctx.moveTo(x + bw + 2, fy);
        ctx.lineTo(x + bw + depth - 2, fy + 6);
        ctx.stroke();
      }
    }

    // 2. Main Architectural Front Facade
    const grad = ctx.createLinearGradient(x, y, x + bw * 0.35, groundY);
    grad.addColorStop(0, b.top);
    grad.addColorStop(1, b.bot);
    ctx.fillStyle = grad;

    ctx.beginPath();
    if (b.type === 'landmark') {
      ctx.moveTo(x, groundY);
      ctx.lineTo(x, y + 26);
      ctx.lineTo(x + bw * 0.48, y);
      ctx.lineTo(x + bw, y + 20);
      ctx.lineTo(x + bw, groundY);
    } else {
      ctx.rect(x, y, bw, bh);
    }
    ctx.closePath();
    ctx.fill();

    // Crisp sunlit architectural left edge highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // 3. Rooftop Architectural Crown, Penthouse & Spire
    if (b.type !== 'landmark') {
      // Crisp parapet cap / cornice
      ctx.fillStyle = b.frame;
      ctx.fillRect(x - 2, y - 3, bw + 4, 4);
    }
    if (b.spire && pop > 0.65) {
      const cw = bw * 0.58;
      const ch = 18 * pop;
      const cx = x + (bw - cw) * 0.5;
      const crownY = b.type === 'landmark' ? y + 4 : y - ch;
      if (b.type !== 'landmark') {
        ctx.fillStyle = b.side;
        ctx.fillRect(cx, crownY, cw, ch);
        ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
        ctx.fillRect(cx + 5, crownY + 4, cw - 10, ch - 8);
      }
      // Slender brushed-steel architectural spire
      const spireBaseY = b.type === 'landmark' ? y : crownY;
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + bw * 0.5, spireBaseY);
      ctx.lineTo(x + bw * 0.5, spireBaseY - 26 * pop);
      ctx.stroke();

      if (Math.sin(t * 5 + b.delay) > 0.15) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.85)';
        ctx.beginPath();
        ctx.arc(x + bw * 0.5, spireBaseY - 26 * pop, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Vertical Timber Louvers (for modern timber-concrete building)
    if (b.type === 'timber') {
      ctx.fillStyle = 'rgba(180, 123, 74, 0.82)';
      const louverX = x + bw * 0.06;
      for (let l = 0; l < 4; l++) {
        ctx.fillRect(louverX + l * 3.5, y + 8, 1.8, Math.max(0, bh - 34));
      }
    }

    // 5. Realistic Sky-Reflecting Windows, Mullions & Balconies
    const padX = bw * (b.type === 'timber' ? 0.22 : 0.11);
    const padTop = b.type === 'landmark' ? 34 : 14;
    const lobbyH = Math.min(26, bh * 0.16);
    const usableW = bw - padX * 2;
    const usableH = Math.max(0, bh - padTop - lobbyH - 8);
    const cellW = usableW / b.cols;
    const cellH = usableH / b.rows;

    for (let r = 0; r < b.rows; r++) {
      const rowY = y + padTop + r * cellH;
      const winDelay = b.delay + 0.30 + (b.rows - r) * 0.032;
      const winT = clamp01((t - winDelay) / 0.28);
      if (winT <= 0) continue;

      for (let c = 0; c < b.cols; c++) {
        const wx = x + padX + c * cellW + cellW * 0.12;
        const wy = rowY + cellH * 0.16;
        const ww = Math.max(5, cellW * 0.76);
        const wh = Math.max(5, cellH * 0.62);

        // Recessed window frame
        ctx.fillStyle = isGlassTower ? 'rgba(15, 35, 56, 0.55)' : 'rgba(51, 65, 85, 0.35)';
        ctx.fillRect(wx - 1, wy - 1, ww + 2, wh + 2);

        // Realistic glass pane (sky reflection vs warm interior room light)
        const isWarmRoom = (r * 3 + c * 5 + Math.floor(b.delay * 10)) % 7 === 0;
        if (isWarmRoom) {
          const warmGrad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
          warmGrad.addColorStop(0, `rgba(254, 243, 199, ${(0.88 * winT).toFixed(2)})`);
          warmGrad.addColorStop(1, `rgba(251, 191, 36, ${(0.55 * winT).toFixed(2)})`);
          ctx.fillStyle = warmGrad;
        } else {
          const glassGrad = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
          glassGrad.addColorStop(0, `rgba(219, 240, 255, ${(0.82 * winT).toFixed(2)})`);
          glassGrad.addColorStop(0.5, `rgba(125, 179, 212, ${(0.68 * winT).toFixed(2)})`);
          glassGrad.addColorStop(1, `rgba(43, 86, 118, ${(0.82 * winT).toFixed(2)})`);
          ctx.fillStyle = glassGrad;
        }
        ctx.fillRect(wx, wy, ww, wh);
      }

      // Horizontal glass-curtain spandrel mullions on towers
      if (isGlassTower) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.fillRect(x + 2, rowY + cellH - 1.5, bw - 4, 1.5);
      }

      // Projecting concrete balconies + glass railing + botanical greenery on residential blocks
      if (b.balconies && r % 2 === 1 && cellH > 12) {
        const balY = rowY + cellH * 0.78;
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x + padX - 3, balY, usableW + 6, 2.8);
        ctx.fillStyle = 'rgba(186, 230, 253, 0.42)';
        ctx.fillRect(x + padX - 2, balY - 4.5, usableW + 4, 4.5);
        if (b.green) {
          ctx.fillStyle = '#2d6a4f';
          ctx.fillRect(x + padX + 2, balY - 3, usableW * 0.32, 3);
          ctx.fillStyle = '#40916c';
          ctx.fillRect(x + padX + usableW * 0.62, balY - 3, usableW * 0.28, 3);
        }
      }
    }

    // 6. Double-Height Illuminated Ground Entrance Lobby
    if (bh > 52) {
      const lx = x + bw * 0.18;
      const lw = bw * 0.64;
      const ly = groundY - lobbyH;
      const lobbyGrad = ctx.createLinearGradient(lx, ly, lx, groundY);
      lobbyGrad.addColorStop(0, 'rgba(30, 58, 82, 0.88)');
      lobbyGrad.addColorStop(0.55, 'rgba(254, 243, 199, 0.78)');
      lobbyGrad.addColorStop(1, 'rgba(253, 224, 71, 0.42)');
      ctx.fillStyle = lobbyGrad;
      ctx.fillRect(lx, ly, lw, lobbyH);

      // Entrance canopy overhang
      ctx.fillStyle = '#334155';
      ctx.fillRect(lx - 4, ly - 2.5, lw + 8, 3);

      // Lobby vertical mullions
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx + lw * 0.33, ly); ctx.lineTo(lx + lw * 0.33, groundY);
      ctx.moveTo(lx + lw * 0.66, ly); ctx.lineTo(lx + lw * 0.66, groundY);
      ctx.stroke();
    }

    // 7. Subtle Natural Sunlight Glass Reflection Sweep
    if (isGlassTower) {
      ctx.save();
      ctx.beginPath();
      if (b.type === 'landmark') {
        ctx.moveTo(x, groundY);
        ctx.lineTo(x, y + 26);
        ctx.lineTo(x + bw * 0.48, y);
        ctx.lineTo(x + bw, y + 20);
        ctx.lineTo(x + bw, groundY);
      } else {
        ctx.rect(x, y, bw, bh);
      }
      ctx.closePath();
      ctx.clip();

      const sheenX = x + ((t * 42 + b.delay * 85) % (bw + 140)) - 70;
      const sheenGrad = ctx.createLinearGradient(sheenX, y, sheenX + 46, y + 95);
      sheenGrad.addColorStop(0, 'rgba(255,255,255,0)');
      sheenGrad.addColorStop(0.5, 'rgba(255,255,255,0.22)');
      sheenGrad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheenGrad;
      ctx.beginPath();
      ctx.moveTo(sheenX, y);
      ctx.lineTo(sheenX + 36, y);
      ctx.lineTo(sheenX - 28, groundY);
      ctx.lineTo(sheenX - 64, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawTowerCrane(t, groundY, px) {
    const localT = clamp01((t - 1.60) / 0.8);
    if (localT <= 0) return;

    const isMobile = W < 640;
    const rise = easeOutCubic(localT);
    const baseX = W * (isMobile ? 0.45 : 0.39) + px * 1.1;
    const mastH = Math.min(isMobile ? 200 : 275, H * (isMobile ? 0.30 : 0.37)) * rise;
    const topY = groundY - mastH;
    const jibLen = Math.min(isMobile ? 115 : 185, W * (isMobile ? 0.28 : 0.14)) * rise;
    const counterLen = jibLen * 0.38;

    ctx.save();
    ctx.globalAlpha = Math.min(1, localT * 1.8);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.4;
    const mw = 12;
    ctx.beginPath();
    ctx.moveTo(baseX - mw / 2, groundY);
    ctx.lineTo(baseX - mw / 2, topY);
    ctx.moveTo(baseX + mw / 2, groundY);
    ctx.lineTo(baseX + mw / 2, topY);
    const steps = Math.max(4, Math.floor(mastH / 18));
    for (let i = 0; i < steps; i++) {
      const y1 = groundY - (i * mastH) / steps;
      const y2 = groundY - ((i + 1) * mastH) / steps;
      ctx.moveTo(baseX - mw / 2, y1);
      ctx.lineTo(baseX + mw / 2, y2);
      ctx.moveTo(baseX + mw / 2, y1);
      ctx.lineTo(baseX - mw / 2, y2);
    }
    ctx.stroke();

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(baseX - 9, topY + 6, 18, 13);
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(baseX - 9, topY + 6, 18, 13);

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(baseX - counterLen, topY + 6);
    ctx.lineTo(baseX + jibLen, topY + 6);
    ctx.stroke();

    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(baseX, topY - 22 * rise);
    ctx.lineTo(baseX + jibLen * 0.92, topY + 6);
    ctx.moveTo(baseX, topY - 22 * rise);
    ctx.lineTo(baseX - counterLen * 0.92, topY + 6);
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.fillRect(baseX - counterLen, topY + 6, 22, 13);

    if (localT > 0.55) {
      const workT = t - 2.05;
      const trolleyFrac = 0.58 + 0.24 * Math.sin(workT * 0.85);
      const trolleyX = baseX + jibLen * trolleyFrac;
      const cableLen = 50 + 22 * Math.sin(workT * 1.15);
      const sway = Math.sin(workT * 2.1) * 0.06;

      ctx.fillStyle = '#ea580c';
      ctx.fillRect(trolleyX - 6, topY + 4, 12, 7);

      ctx.save();
      ctx.translate(trolleyX, topY + 11);
      ctx.rotate(sway);

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, cableLen);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, cableLen + 4, 4, 0, Math.PI);
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.fillRect(-20, cableLen + 8, 40, 7);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-20, cableLen + 8, 40, 2);
      ctx.restore();
    }

    ctx.restore();
  }

  /* Realistic, Anatomically Proportioned Site Professionals & Equipment */
  function drawWorker(x, groundY, t, delay, role) {
    const localT = clamp01((t - delay) / 0.58);
    if (localT <= 0) return;
    const pop = easeOutBack(localT);

    ctx.save();
    ctx.translate(x, groundY);
    ctx.scale(pop, pop);
    ctx.globalAlpha = Math.min(1, localT * 2);

    const isWalker = role === 'walker';
    const isSurveyor = role === 'surveyor';
    const isBlueprint = role === 'blueprint';

    // Natural walking cycle (thigh/knee/foot phase) & gentle breathing/posture motion
    const phase = t * 5.2;
    const bob = isWalker ? Math.abs(Math.sin(phase)) * -2.2 : Math.sin(t * 2 + delay) * 0.5;
    const strideA = isWalker ? Math.sin(phase) : 0;
    const strideB = isWalker ? -Math.sin(phase) : 0;
    const torsoLean = isSurveyor ? 0.14 : isWalker ? 0.06 : 0;

    // Ground contact shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 1, 14, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Helper to draw articulated leg + work boot
    const drawLeg = (hipX, stride, isBack) => {
      const hipY = -24 + bob;
      const kneeX = hipX + stride * 4.5 + (isWalker ? 1.5 : 0);
      const kneeY = -12 + bob - Math.max(0, stride) * 1.8;
      const footX = hipX + stride * 8.5;
      const footY = -2 - Math.max(0, stride) * 2.2;

      // Tapered work trousers
      ctx.strokeStyle = isBack ? '#1e293b' : '#334155';
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(footX, footY - 1.5);
      ctx.stroke();

      // Rugged leather work boot + sole
      ctx.fillStyle = isBack ? '#3f2a1d' : '#5c3d28';
      ctx.beginPath();
      ctx.roundRect(footX - 2.6, footY - 2.8, 7.8, 4.2, 1.8);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(footX - 2.6, footY + 0.6, 8, 1.4);
    };

    // Back leg
    drawLeg(-2.5, strideB, true);
    // Front leg
    drawLeg(2.5, strideA, false);

    // Upper body group (subtle natural lean & breathing)
    ctx.save();
    ctx.translate(0, -24 + bob);
    ctx.rotate(torsoLean);

    // Rolled blueprint tube slung across architect's back
    if (isBlueprint) {
      ctx.save();
      ctx.rotate(-0.42);
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.roundRect(-10, -22, 4.2, 19, 1.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#20a8b2';
      ctx.fillRect(-10, -22, 4.2, 3);
      ctx.restore();
    }

    // Back arm (shirt sleeve + natural hand)
    const backArmAngle = isWalker ? strideA * 0.42 : isBlueprint ? -0.35 : isSurveyor ? -0.55 : 0;
    ctx.save();
    ctx.translate(-5.5, -16.5);
    ctx.rotate(backArmAngle);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-2.5, 9);
    ctx.lineTo(isBlueprint ? 7 : isSurveyor ? 10 : 1, isBlueprint ? 11 : isSurveyor ? 5 : 15);
    ctx.stroke();
    ctx.restore();

    // Collared work shirt torso underneath vest
    ctx.fillStyle = isBlueprint ? '#f1f5f9' : '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(-7.5, -19.5, 15, 20.5, 4.5);
    ctx.fill();

    // Tailored High-Visibility Safety Vest with V-neck cut & dual reflective bands
    const vestGrad = ctx.createLinearGradient(-7, -19, 7, 0);
    if (isSurveyor) {
      vestGrad.addColorStop(0, '#fb923c');
      vestGrad.addColorStop(1, '#ea580c');
    } else if (isWalker) {
      vestGrad.addColorStop(0, '#facc15');
      vestGrad.addColorStop(1, '#ca8a04');
    } else {
      vestGrad.addColorStop(0, '#2dd4bf');
      vestGrad.addColorStop(1, '#0f766e');
    }
    ctx.fillStyle = vestGrad;
    ctx.beginPath();
    ctx.moveTo(-7.2, -19);
    ctx.lineTo(-2.6, -19);
    ctx.lineTo(0, -13.5);
    ctx.lineTo(2.6, -19);
    ctx.lineTo(7.2, -19);
    ctx.lineTo(7.6, 0.5);
    ctx.lineTo(-7.6, 0.5);
    ctx.closePath();
    ctx.fill();

    // Crisp silver reflective safety stripes (horizontal + vertical)
    ctx.fillStyle = 'rgba(248, 250, 252, 0.92)';
    ctx.fillRect(-7.4, -7.5, 14.8, 2.1);
    ctx.fillRect(-7.4, -3.5, 14.8, 2.1);
    ctx.fillRect(-5.2, -18.5, 1.8, 12);
    ctx.fillRect(3.4, -18.5, 1.8, 12);

    // Belt
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-7.4, -0.8, 14.8, 2.2);

    // Neck & anatomically shaded head
    ctx.fillStyle = '#d69e72';
    ctx.fillRect(-2.1, -22.5, 4.2, 4);
    ctx.fillStyle = '#e5b085';
    ctx.beginPath();
    ctx.ellipse(0.4, -26.5, 4.8, 5.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Natural hair / ear contour
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(-2.6, -27, 2.6, Math.PI * 0.5, Math.PI * 1.6);
    ctx.fill();

    // Contoured 3D Construction Safety Helmet (Hard Hat) with brim & crown ridge
    const hatColor = isBlueprint ? '#f8fafc' : isSurveyor ? '#facc15' : '#f8fafc';
    const hatShade = isBlueprint ? '#cbd5e1' : isSurveyor ? '#ca8a04' : '#cbd5e1';
    const hatGrad = ctx.createLinearGradient(-5, -35, 5, -28);
    hatGrad.addColorStop(0, hatColor);
    hatGrad.addColorStop(1, hatShade);
    ctx.fillStyle = hatGrad;
    ctx.beginPath();
    ctx.arc(0.2, -28.8, 6.2, Math.PI * 1.04, -0.04);
    ctx.closePath();
    ctx.fill();

    // Center helmet rib & forward sun visor brim
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -34.8);
    ctx.lineTo(1.5, -29.2);
    ctx.stroke();

    ctx.fillStyle = hatShade;
    ctx.beginPath();
    ctx.roundRect(-6.5, -29.6, 15.2, 2.1, 1);
    ctx.fill();

    // Front articulated arm + role-specific realistic equipment
    ctx.save();
    ctx.translate(5.2, -16.5);
    const frontArmAngle = isWalker ? strideB * 0.35 : Math.sin(t * 2.2 + delay) * 0.05;
    ctx.rotate(frontArmAngle);

    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    if (isBlueprint) {
      ctx.lineTo(3.5, 7);
      ctx.lineTo(10.5, 5.5);
    } else if (isSurveyor) {
      ctx.lineTo(5.5, 4);
      ctx.lineTo(12, 1.5);
    } else {
      ctx.lineTo(3, 7.5);
      ctx.lineTo(8.5, 6);
    }
    ctx.stroke();

    // Hand
    ctx.fillStyle = '#e5b085';
    const hx = isBlueprint ? 11 : isSurveyor ? 12.5 : 9;
    const hy = isBlueprint ? 5.5 : isSurveyor ? 1.5 : 6;
    ctx.beginPath();
    ctx.arc(hx, hy, 2, 0, Math.PI * 2);
    ctx.fill();

    // Role Equipment 1: Unrolled Architectural Blueprint with Floorplan Grid
    if (isBlueprint) {
      ctx.save();
      ctx.translate(10, 0);
      ctx.rotate(-0.18);
      ctx.fillStyle = '#eff6ff';
      ctx.strokeStyle = '#1d4ed8';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(0, -3, 15, 11, 1.2);
      ctx.fill();
      ctx.stroke();
      // Tiny floorplan grid lines inside blueprint
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(2.5, 0.5); ctx.lineTo(12.5, 0.5);
      ctx.moveTo(2.5, 3.8); ctx.lineTo(9.5, 3.8);
      ctx.moveTo(6.5, -1);  ctx.lineTo(6.5, 6.2);
      ctx.stroke();
      ctx.restore();
    }

    // Role Equipment 3: Rugged Field Tablet with Glowing Site Map Screen
    if (isWalker) {
      ctx.save();
      ctx.translate(7.5, 1.5);
      ctx.rotate(-0.32);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(0, 0, 8.5, 10.5, 1.5);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(1.2, 1.4, 6.1, 7.6);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fillRect(2, 2.5, 4.4, 1.2);
      ctx.fillRect(2, 4.8, 3.2, 1);
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();

    // Role Equipment 2: Realistic Total Station Optical Theodolite + Heavy-Duty Tripod + Safety Cone
    if (isSurveyor) {
      const tx = 27;
      const headY = -36;

      // Heavy-duty dual-strut yellow & aluminum surveyor tripod legs
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx - 2, headY + 2); ctx.lineTo(tx - 12, 0);
      ctx.moveTo(tx + 2, headY + 2); ctx.lineTo(tx + 12, 0);
      ctx.stroke();

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tx, headY + 2); ctx.lineTo(tx, 0);
      ctx.stroke();

      // Tripod mounting plate & leveling screws
      ctx.fillStyle = '#334155';
      ctx.fillRect(tx - 7, headY - 1, 14, 3.5);

      // Total Station body (yellow/graphite survey instrument)
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(tx - 5.5, headY - 11, 11, 10, 2);
      ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(tx - 3.2, headY - 9, 6.4, 5.5);

      // Optical telescope barrel + eyepiece + objective lens
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(tx - 8.5, headY - 7.5, 17.5, 3.2);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(tx + 8.5, headY - 7.5, 1.8, 3.2);

      // Pulsing precision optical survey laser beam + target reticle
      const beamLen = Math.min(155, W * 0.125);
      const pulse = 0.5 + 0.5 * Math.sin(t * 6.2);
      ctx.strokeStyle = `rgba(16, 185, 129, ${(0.35 + pulse * 0.55).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(tx + 10.5, headY - 5.9);
      ctx.lineTo(tx + 10.5 + beamLen, headY - 5.9);
      ctx.stroke();
      ctx.setLineDash([]);

      // Laser lock-on target dot with soft ring
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(tx + 10.5 + beamLen, headY - 5.9, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(16, 185, 129, ${(0.25 + pulse * 0.4).toFixed(2)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(tx + 10.5 + beamLen, headY - 5.9, 5 + pulse * 2.5, 0, Math.PI * 2);
      ctx.stroke();

      // Compact reflective orange safety cone beside the tripod
      const cx = tx - 19;
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.moveTo(cx, -11);
      ctx.lineTo(cx - 4.5, -1);
      ctx.lineTo(cx + 4.5, -1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 2.3, -6.5, 4.6, 2);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(cx - 5.5, -1.5, 11, 1.8);
    }

    ctx.restore();
  }

  /* Sleek Inspire / Matrice-Style Professional Aerial Cinema Drone */
  function drawProRotor(cx, cy, rx, ry, t, phase) {
    ctx.save();
    ctx.translate(cx, cy);

    // Feathered high-speed spinning rotor disc blur
    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.22)');
    grad.addColorStop(0.65, 'rgba(51, 65, 85, 0.14)');
    grad.addColorStop(0.92, 'rgba(148, 163, 184, 0.25)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sweeping twin carbon blades
    const ang = t * 42 + phase;
    const bx = Math.cos(ang) * rx * 0.94;
    const by = Math.sin(ang) * ry * 0.82;
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.62)';
    ctx.lineWidth = 1.7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-bx, -by);
    ctx.lineTo(bx, by);
    ctx.stroke();

    // Brushed aluminum spinner cap
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.ellipse(0, 0, 2.6, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawDrone(t, groundY, px) {
    const localT = clamp01((t - 2.05) / 0.95);
    if (localT <= 0) return;

    const isMobile = W < 640;
    const flightT = Math.max(0, t - 2.05);

    // Smooth cinematic cruise from upper-right to graceful mid-sky hover
    const glide = easeOutCubic(clamp01(flightT / 2.5));
    const hoverX = Math.sin(flightT * 1.1) * (isMobile ? 16 : 36);
    const hoverY = Math.sin(flightT * 1.8) * 6 + Math.cos(flightT * 0.9) * 3.5;
    const dx = W * 0.93 - glide * (W * (isMobile ? 0.37 : 0.35)) + hoverX + px * 1.3;
    const dy = H * (isMobile ? 0.34 : 0.31) + hoverY;

    // Velocity-matched natural banking angle
    const vx = -(1 - glide) * 0.13 + Math.cos(flightT * 1.1) * 0.04;
    const tilt = Math.max(-0.16, Math.min(0.12, vx));

    ctx.save();
    ctx.translate(dx, dy);
    const scale = isMobile ? 0.84 : 1.08;
    ctx.scale(scale, scale);
    ctx.globalAlpha = Math.min(1, localT * 1.75);

    // Live Aerial LiDAR Scanning Beam while flying (emitted from stabilized camera pod)
    const scanOriginX = -4;
    const scanOriginY = 17;
    const scanH = Math.max(100, (groundY - dy - 42) / scale);
    const sweepOffset = Math.sin(t * 2.4) * 26;
    const halfSpread = 52 + Math.sin(t * 3.1) * 7;

    const beamGrad = ctx.createLinearGradient(scanOriginX, scanOriginY, scanOriginX + sweepOffset, scanOriginY + scanH);
    beamGrad.addColorStop(0, 'rgba(32, 168, 178, 0.34)');
    beamGrad.addColorStop(0.45, 'rgba(56, 189, 248, 0.14)');
    beamGrad.addColorStop(1, 'rgba(16, 185, 129, 0.02)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(scanOriginX, scanOriginY);
    ctx.lineTo(scanOriginX + sweepOffset - halfSpread, scanOriginY + scanH);
    ctx.lineTo(scanOriginX + sweepOffset + halfSpread, scanOriginY + scanH);
    ctx.closePath();
    ctx.fill();

    // Subtle crisp beam edges
    ctx.strokeStyle = 'rgba(32, 168, 178, 0.28)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(scanOriginX, scanOriginY);
    ctx.lineTo(scanOriginX + sweepOffset - halfSpread, scanOriginY + scanH);
    ctx.moveTo(scanOriginX, scanOriginY);
    ctx.lineTo(scanOriginX + sweepOffset + halfSpread, scanOriginY + scanH);
    ctx.stroke();

    // Cascading LiDAR laser scan lines moving down through the beam
    for (let s = 0; s < 3; s++) {
      const frac = ((t * 0.72 + s * 0.33) % 1);
      const sy = scanOriginY + frac * scanH;
      const sxCenter = scanOriginX + sweepOffset * frac;
      const sHalfW = halfSpread * frac;
      const lineAlpha = (1 - frac) * 0.65;
      ctx.strokeStyle = `rgba(32, 168, 178, ${lineAlpha.toFixed(2)})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(sxCenter - sHalfW, sy);
      ctx.lineTo(sxCenter + sHalfW, sy);
      ctx.stroke();
    }

    // Sparkling LiDAR point-cloud scan hits along the bottom scan band
    for (let d = -2; d <= 2; d++) {
      const dotX = scanOriginX + sweepOffset + d * (halfSpread * 0.36) + Math.sin(t * 7 + d) * 3;
      const dotY = scanOriginY + scanH - 6 + Math.cos(t * 5 + d * 1.4) * 5;
      const dotAlpha = 0.35 + 0.5 * Math.abs(Math.sin(t * 6 + d));
      ctx.fillStyle = `rgba(16, 185, 129, ${dotAlpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(dotX, dotY, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.rotate(tilt);

    // 1. Rear gull-wing carbon H-frame booms (perspective depth)
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -3);
    ctx.lineTo(-22, -10);
    ctx.lineTo(-37, -10);
    ctx.moveTo(8, -3);
    ctx.lineTo(22, -10);
    ctx.lineTo(37, -10);
    ctx.stroke();

    // Rear motors & spinning rotors
    [-37, 37].forEach((mx, i) => {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(mx - 3.6, -15.5, 7.2, 6.5, 2);
      ctx.fill();
      drawProRotor(mx, -16.8, 18, 3.6, t, i * 2.1 + 0.5);
    });

    // 2. Retractable V-angle carbon landing struts under side booms
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-24, -1); ctx.lineTo(-27, 13);
    ctx.moveTo(24, -1);  ctx.lineTo(27, 13);
    ctx.stroke();

    // 3. Faceted stealth-graphite central airframe
    const frameGrad = ctx.createLinearGradient(0, -10, 0, 7);
    frameGrad.addColorStop(0, '#475569');
    frameGrad.addColorStop(0.45, '#1e293b');
    frameGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = frameGrad;
    ctx.beginPath();
    ctx.moveTo(-23, 0);
    ctx.lineTo(-14, -8);
    ctx.lineTo(14, -8);
    ctx.lineTo(23, 0);
    ctx.lineTo(15, 6.5);
    ctx.lineTo(-15, 6.5);
    ctx.closePath();
    ctx.fill();

    // Brushed titanium-silver top canopy plate
    const capGrad = ctx.createLinearGradient(0, -8, 0, -2);
    capGrad.addColorStop(0, '#f1f5f9');
    capGrad.addColorStop(1, '#94a3b8');
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.moveTo(-12, -7.8);
    ctx.lineTo(12, -7.8);
    ctx.lineTo(16, -2.5);
    ctx.lineTo(-16, -2.5);
    ctx.closePath();
    ctx.fill();

    // Crisp teal telemetry accent bar on chassis
    ctx.fillStyle = '#20a8b2';
    ctx.fillRect(-9, 0.5, 18, 2);

    // 4. Front swept H-frame carbon booms (wider & closer)
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(-13, 0);
    ctx.lineTo(-29, -3);
    ctx.lineTo(-47, -3);
    ctx.moveTo(13, 0);
    ctx.lineTo(29, -3);
    ctx.lineTo(47, -3);
    ctx.stroke();

    // Subtle brushed highlight on front booms
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-15, -1.2); ctx.lineTo(-45, -4.2);
    ctx.moveTo(15, -1.2);  ctx.lineTo(45, -4.2);
    ctx.stroke();

    // Front metallic motors, aviation wingtip strobes & high-speed rotors
    const strobe = 0.5 + 0.5 * Math.sin(t * 8);
    [-47, 47].forEach((mx, i) => {
      const mGrad = ctx.createLinearGradient(mx - 4.5, 0, mx + 4.5, 0);
      mGrad.addColorStop(0, '#0f172a');
      mGrad.addColorStop(0.5, '#64748b');
      mGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = mGrad;
      ctx.beginPath();
      ctx.roundRect(mx - 4.5, -9.5, 9, 9, 2.2);
      ctx.fill();

      // Subtle glowing red (left) / green (right) navigation strobe
      const isLeft = i === 0;
      const halo = ctx.createRadialGradient(mx, 0.8, 0.5, mx, 0.8, 6.5);
      halo.addColorStop(0, isLeft ? `rgba(239,68,68,${strobe.toFixed(2)})` : `rgba(34,197,94,${strobe.toFixed(2)})`);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(mx, 0.8, 6.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isLeft ? '#ef4444' : '#22c55e';
      ctx.beginPath();
      ctx.arc(mx, 0.8, 1.8, 0, Math.PI * 2);
      ctx.fill();

      drawProRotor(mx, -11.2, 22, 4.4, t, i * 2.5);
    });

    // 5. Underslung Stabilized Cinema Camera Pod (counter-rotates to stay level)
    ctx.save();
    ctx.translate(-3, 8.5);
    ctx.rotate(-tilt * 0.94);

    // Quick-release gimbal yoke
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -2.5); ctx.lineTo(-4, 2);
    ctx.moveTo(4, -2.5);  ctx.lineTo(4, 2);
    ctx.stroke();

    // Compact matte-black cinema camera body
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(-7, 1, 14, 10, 3);
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    // Multi-coated optical lens + subtle sapphire glint
    const lensGrad = ctx.createRadialGradient(-2.5, 5, 0.5, -1.5, 6, 3.2);
    lensGrad.addColorStop(0, '#7dd3fc');
    lensGrad.addColorStop(0.45, '#0369a1');
    lensGrad.addColorStop(1, '#020617');
    ctx.fillStyle = lensGrad;
    ctx.beginPath();
    ctx.arc(-1.5, 6, 3.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.beginPath();
    ctx.arc(-2.6, 4.8, 0.9, 0, Math.PI * 2);
    ctx.fill();

    // Tiny blinking REC indicator dot
    if (Math.sin(t * 4.5) > 0) {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(4.2, 3.4, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    ctx.restore();
  }

  function drawTree(x, groundY, t, delay) {
    const localT = clamp01((t - delay) / 0.5);
    if (localT <= 0) return;
    const pop = easeOutBack(localT);
    ctx.save();
    ctx.translate(x, groundY);
    ctx.scale(pop, pop);

    ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#6b4423';
    ctx.fillRect(-2.5, -20, 5, 20);
    ctx.fillStyle = '#2d6a4f';
    ctx.beginPath();
    ctx.arc(0, -30, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#40916c';
    ctx.beginPath();
    ctx.arc(6, -26, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#52b788';
    ctx.beginPath();
    ctx.arc(-5, -32, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const startTime = performance.now();

  function render(now) {
    const t = reducedMotion ? 4.5 : (now - startTime) / 1000;
    smoothMX += (mouseX - smoothMX) * 0.06;
    smoothMY += (mouseY - smoothMY) * 0.06;
    const px = smoothMX * -12;
    const groundY = H * 0.87;
    const isMobile = W < 640;
    const activeBuildings = isMobile ? mobileBuildings : desktopBuildings;
    const cloudScale = isMobile ? 0.65 : 1;
    const workerScale = isMobile ? 0.82 : 1;

    ctx.clearRect(0, 0, W, H);

    // Warm morning sun glow in upper-left sky
    const sunGrad = ctx.createRadialGradient(W * 0.14, H * 0.14, 10, W * 0.14, H * 0.14, W * 0.38);
    sunGrad.addColorStop(0, 'rgba(254, 243, 199, 0.52)');
    sunGrad.addColorStop(1, 'rgba(254, 243, 199, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle architectural grid
    ctx.strokeStyle = 'rgba(32, 168, 178, 0.045)';
    ctx.lineWidth = 1;
    const grid = 64;
    ctx.beginPath();
    for (let gx = (px % grid); gx < W; gx += grid) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, groundY);
    }
    for (let gy = 0; gy < groundY; gy += grid) {
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
    }
    ctx.stroke();

    // Drifting sunlit clouds
    clouds.forEach((c) => {
      const cx = ((c.x + t * c.speed) % 1.22 - 0.12) * W + px * 0.5;
      const cy = (isMobile ? c.y + 0.07 : c.y) * H;
      drawCloud(cx, cy, c.s * cloudScale, c.alpha);
    });

    // Flying birds
    birds.forEach((b) => drawBird(b, t, px));

    // Distant hazy city skyline for natural depth
    drawDistantSkyline(t, groundY, px);

    // Ground horizon line
    const lineT = easeOutCubic(clamp01(t / 0.75));
    const halfSpan = W * 0.47 * lineT;
    const hGrad = ctx.createLinearGradient(W / 2 - halfSpan, groundY, W / 2 + halfSpan, groundY);
    hGrad.addColorStop(0, 'rgba(71, 85, 105, 0)');
    hGrad.addColorStop(0.2, 'rgba(100, 116, 139, 0.45)');
    hGrad.addColorStop(0.5, 'rgba(32, 168, 178, 0.65)');
    hGrad.addColorStop(0.8, 'rgba(100, 116, 139, 0.45)');
    hGrad.addColorStop(1, 'rgba(71, 85, 105, 0)');
    ctx.strokeStyle = hGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - halfSpan, groundY);
    ctx.lineTo(W / 2 + halfSpan, groundY);
    ctx.stroke();

    // Soft landscaped foreground strip
    const gGrad = ctx.createLinearGradient(0, groundY, 0, H);
    gGrad.addColorStop(0, 'rgba(64, 145, 108, 0.09)');
    gGrad.addColorStop(1, 'rgba(37, 99, 235, 0.02)');
    ctx.fillStyle = gGrad;
    ctx.fillRect(0, groundY, W, H - groundY);

    // Realistic luxury real-estate buildings popping up one by one
    activeBuildings.forEach((b) => drawBuilding(b, t, groundY, px));

    // Construction Tower Crane
    drawTowerCrane(t, groundY, px);

    // Lush natural trees
    drawTree(W * (isMobile ? 0.41 : 0.365) + px, groundY, t, 1.82);
    drawTree(W * (isMobile ? 0.60 : 0.635) + px, groundY, t, 1.96);

    // Articulated site workers
    ctx.save();
    if (isMobile) {
      ctx.translate(0, groundY * (1 - workerScale));
      ctx.scale(1, workerScale);
    }
    const walkerX = W * (isMobile ? 0.54 : 0.57) + Math.min(W * 0.06, Math.max(0, t - 2.45) * 16) + px;
    drawWorker(W * (isMobile ? 0.44 : 0.45) + px, groundY, t, 1.92, 'blueprint');
    drawWorker(W * (isMobile ? 0.50 : 0.51) + px, groundY, t, 2.18, 'surveyor');
    drawWorker(walkerX, groundY, t, 2.42, 'walker');
    ctx.restore();

    // Redesigned sleek cinema/survey drone
    drawDrone(t, groundY, px);

    if (!isNavigating && !reducedMotion) {
      window.requestAnimationFrame(render);
    }
  }

  window.requestAnimationFrame(render);
}

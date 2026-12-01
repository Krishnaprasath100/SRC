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
   60fps HiDPI Colorful Real-Estate Architectural Animation Engine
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
    const c1 = 1.35;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  // Rich, colorful modern real estate buildings (desktop vs compact mobile layouts)
  const desktopBuildings = [
    { nx: 0.06, w: 0.084, h: 0.28, delay: 0.20, style: 'tower',   top: '#e07a5f', bot: '#b84b39', side: '#8f3628', trim: '#ffd6a5', cols: 3, rows: 7 },
    { nx: 0.16, w: 0.095, h: 0.40, delay: 0.46, style: 'stepped', top: '#20a8b2', bot: '#0f6e78', side: '#0b4f57', trim: '#a5f3fc', cols: 4, rows: 10 },
    { nx: 0.27, w: 0.088, h: 0.23, delay: 0.72, style: 'modern',  top: '#f4a261', bot: '#c9742e', side: '#9a531b', trim: '#fef3c7', cols: 3, rows: 5 },
    { nx: 0.65, w: 0.090, h: 0.25, delay: 0.98, style: 'modern',  top: '#10b981', bot: '#047857', side: '#065f46', trim: '#a7f3d0', cols: 3, rows: 6 },
    { nx: 0.75, w: 0.098, h: 0.41, delay: 1.24, style: 'angled',  top: '#2563eb', bot: '#1e3a8a', side: '#172554', trim: '#bfdbfe', cols: 4, rows: 11 },
    { nx: 0.86, w: 0.086, h: 0.30, delay: 1.50, style: 'tower',   top: '#7c3aed', bot: '#4c1d95', side: '#3b0764', trim: '#ddd6fe', cols: 3, rows: 8 }
  ];

  const mobileBuildings = [
    { nx: 0.04, w: 0.155, h: 0.24, delay: 0.20, style: 'tower',   top: '#e07a5f', bot: '#b84b39', side: '#8f3628', trim: '#ffd6a5', cols: 2, rows: 6 },
    { nx: 0.22, w: 0.170, h: 0.34, delay: 0.50, style: 'stepped', top: '#20a8b2', bot: '#0f6e78', side: '#0b4f57', trim: '#a5f3fc', cols: 3, rows: 8 },
    { nx: 0.62, w: 0.155, h: 0.26, delay: 0.82, style: 'modern',  top: '#10b981', bot: '#047857', side: '#065f46', trim: '#a7f3d0', cols: 2, rows: 6 },
    { nx: 0.79, w: 0.165, h: 0.36, delay: 1.14, style: 'angled',  top: '#2563eb', bot: '#1e3a8a', side: '#172554', trim: '#bfdbfe', cols: 3, rows: 9 }
  ];

  // Layered sunlit clouds drifting across the sky
  const clouds = [
    { x: 0.06, y: 0.24, s: 1.18, speed: 0.011, alpha: 0.92 },
    { x: 0.28, y: 0.16, s: 0.82, speed: 0.007, alpha: 0.78 },
    { x: 0.52, y: 0.27, s: 1.25, speed: 0.010, alpha: 0.88 },
    { x: 0.76, y: 0.18, s: 0.95, speed: 0.008, alpha: 0.84 },
    { x: 0.92, y: 0.30, s: 1.05, speed: 0.012, alpha: 0.80 }
  ];

  // Animated flying birds (flocking across the open sky with individual wingbeats)
  const birds = [
    { x0: -0.05, y0: 0.34, speed: 0.085, size: 11, flap: 9.5,  phase: 0.0, bob: 7,  color: '#1e3a6d' },
    { x0: -0.10, y0: 0.31, speed: 0.088, size: 9.5, flap: 10.2, phase: 1.1, bob: 6,  color: '#254a85' },
    { x0: -0.13, y0: 0.37, speed: 0.082, size: 9.0, flap: 9.8,  phase: 2.3, bob: 5,  color: '#1e3a6d' },
    { x0: -0.18, y0: 0.33, speed: 0.086, size: 8.0, flap: 10.6, phase: 3.4, bob: 6,  color: '#335c99' },
    { x0: 0.18,  y0: 0.25, speed: 0.062, size: 7.5, flap: 11.0, phase: 0.7, bob: 4,  color: '#3b6ea5' },
    { x0: 0.13,  y0: 0.23, speed: 0.064, size: 6.5, flap: 11.6, phase: 2.0, bob: 4,  color: '#4f82b8' },
    { x0: 0.36,  y0: 0.39, speed: 0.072, size: 8.5, flap: 9.2,  phase: 4.1, bob: 5,  color: '#1f497d' }
  ];

  const particles = Array.from({ length: 24 }, (_, i) => ({
    x: (i * 0.043 + 0.03) % 1,
    y: 0.35 + ((i * 0.17) % 0.58),
    r: 1.5 + (i % 3) * 0.8,
    speed: 0.014 + (i % 4) * 0.006,
    phase: i * 0.7,
    color: i % 3 === 0 ? 'rgba(32, 168, 178, 0.35)' : i % 3 === 1 ? 'rgba(245, 158, 11, 0.32)' : 'rgba(37, 99, 235, 0.30)'
  }));

  function drawCloud(cx, cy, scale, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Soft sky-blue cloud underside shadow
    ctx.fillStyle = `rgba(186, 218, 245, ${(alpha * 0.55).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(26, 13, 48, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bright fluffy sunlit cloud puffs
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

    // Graceful curved flapping wings
    ctx.beginPath();
    ctx.moveTo(-s, wingY);
    ctx.quadraticCurveTo(-s * 0.45, -Math.abs(wingY) * 0.45 - s * 0.32, 0, 0);
    ctx.quadraticCurveTo(s * 0.45, -Math.abs(wingY) * 0.45 - s * 0.32, s, wingY);
    ctx.stroke();

    ctx.restore();
  }

  function drawBuilding(b, t, groundY, px) {
    const localT = clamp01((t - b.delay) / 0.78);
    if (localT <= 0) return;

    const isMobile = W < 640;
    const pop = easeOutBack(localT);
    const bw = isMobile ? Math.max(38, W * b.w) : Math.max(54, W * b.w);
    const fullH = Math.max(isMobile ? 96 : 118, H * b.h);
    const bh = fullH * pop;
    const x = W * b.nx + px;
    const y = groundY - bh;
    const depth = Math.min(isMobile ? 10 : 20, bw * 0.18);

    ctx.save();
    ctx.globalAlpha = Math.min(1, localT * 2.2);

    // 2.5D shaded side wall
    ctx.fillStyle = b.side;
    ctx.beginPath();
    if (b.style === 'angled') {
      ctx.moveTo(x + bw, y + 18);
      ctx.lineTo(x + bw + depth, y + 28);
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

    // Main vibrant architectural facade
    const grad = ctx.createLinearGradient(x, y, x, groundY);
    grad.addColorStop(0, b.top);
    grad.addColorStop(1, b.bot);
    ctx.fillStyle = grad;

    ctx.beginPath();
    if (b.style === 'angled') {
      ctx.moveTo(x, groundY);
      ctx.lineTo(x, y + 22);
      ctx.lineTo(x + bw * 0.5, y);
      ctx.lineTo(x + bw, y + 18);
      ctx.lineTo(x + bw, groundY);
    } else {
      ctx.rect(x, y, bw, bh);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = b.trim;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Stepped crown & blinking beacon
    if (b.style === 'stepped' && pop > 0.6) {
      const cw = bw * 0.64;
      const ch = 22 * pop;
      const cx = x + (bw - cw) * 0.5;
      ctx.fillStyle = b.top;
      ctx.fillRect(cx, y - ch, cw, ch);
      ctx.strokeStyle = b.trim;
      ctx.strokeRect(cx, y - ch, cw, ch);

      ctx.beginPath();
      ctx.moveTo(x + bw * 0.5, y - ch);
      ctx.lineTo(x + bw * 0.5, y - ch - 26 * pop);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      if (Math.sin(t * 7 + b.delay) > 0) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(x + bw * 0.5, y - ch - 26 * pop, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Diagonal sunlit glass reflection sweep
    ctx.save();
    ctx.clip();
    const sheenX = x + ((t * 58 + b.delay * 90) % (bw + 120)) - 60;
    const sheenGrad = ctx.createLinearGradient(sheenX, y, sheenX + 44, y + 90);
    sheenGrad.addColorStop(0, 'rgba(255,255,255,0)');
    sheenGrad.addColorStop(0.5, 'rgba(255,255,255,0.24)');
    sheenGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheenGrad;
    ctx.beginPath();
    ctx.moveTo(sheenX, y);
    ctx.lineTo(sheenX + 34, y);
    ctx.lineTo(sheenX - 24, groundY);
    ctx.lineTo(sheenX - 58, groundY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Warm sunlit & sky-tinted windows lighting up floor by floor
    const padX = bw * 0.14;
    const padTop = b.style === 'angled' ? 32 : 16;
    const usableW = bw - padX * 2;
    const usableH = Math.max(0, bh - padTop - 16);
    const cellW = usableW / b.cols;
    const cellH = usableH / b.rows;

    for (let r = 0; r < b.rows; r++) {
      for (let c = 0; c < b.cols; c++) {
        const winDelay = b.delay + 0.35 + (b.rows - r) * 0.035 + c * 0.02;
        const winT = clamp01((t - winDelay) / 0.25);
        if (winT <= 0) continue;
        const wx = x + padX + c * cellW + cellW * 0.14;
        const wy = y + padTop + r * cellH + cellH * 0.2;
        const ww = Math.max(4, cellW * 0.72);
        const wh = Math.max(4, cellH * 0.56);
        const shimmer = 0.58 + 0.32 * Math.sin(t * 2.2 + r * 0.9 + c * 1.3);
        ctx.fillStyle = (r + c) % 3 === 0
          ? `rgba(254, 240, 138, ${(winT * shimmer).toFixed(2)})`
          : `rgba(224, 242, 254, ${(winT * shimmer * 0.92).toFixed(2)})`;
        ctx.fillRect(wx, wy, ww, wh);
      }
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

    // Classic construction safety-yellow lattice mast
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.5;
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

    // Operator cab (glass + amber frame)
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(baseX - 9, topY + 6, 18, 13);
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(baseX - 9, topY + 6, 18, 13);

    // Horizontal jib + tie cables
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(baseX - counterLen, topY + 6);
    ctx.lineTo(baseX + jibLen, topY + 6);
    ctx.stroke();

    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(baseX, topY - 22 * rise);
    ctx.lineTo(baseX + jibLen * 0.92, topY + 6);
    ctx.moveTo(baseX, topY - 22 * rise);
    ctx.lineTo(baseX - counterLen * 0.92, topY + 6);
    ctx.stroke();

    // Concrete counterweight block
    ctx.fillStyle = '#475569';
    ctx.fillRect(baseX - counterLen, topY + 6, 22, 13);

    // Moving trolley + hoisting coral-orange steel girder
    if (localT > 0.55) {
      const workT = t - 2.05;
      const trolleyFrac = 0.58 + 0.24 * Math.sin(workT * 0.85);
      const trolleyX = baseX + jibLen * trolleyFrac;
      const cableLen = 50 + 22 * Math.sin(workT * 1.15);
      const sway = Math.sin(workT * 2.1) * 0.065;

      ctx.fillStyle = '#ea580c';
      ctx.fillRect(trolleyX - 6, topY + 4, 12, 7);

      ctx.save();
      ctx.translate(trolleyX, topY + 11);
      ctx.rotate(sway);

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, cableLen);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, cableLen + 4, 4, 0, Math.PI);
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-20, cableLen + 8, 40, 7);
      ctx.fillStyle = '#fca5a5';
      ctx.fillRect(-20, cableLen + 8, 40, 2);
      ctx.restore();
    }

    ctx.restore();
  }

  function drawWorker(x, groundY, t, delay, role) {
    const localT = clamp01((t - delay) / 0.55);
    if (localT <= 0) return;
    const pop = easeOutBack(localT);

    ctx.save();
    ctx.translate(x, groundY);
    ctx.scale(pop, pop);
    ctx.globalAlpha = Math.min(1, localT * 2);

    // Ground shadow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    const stride = role === 'walker' ? Math.sin(t * 5.2) * 5.5 : 0;
    const armSwing = role === 'walker' ? -stride * 0.7 : Math.sin(t * 2.5 + delay) * 2;

    // Work trousers
    ctx.strokeStyle = '#1e3a5f';
    ctx.lineWidth = 3.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, -18);
    ctx.lineTo(-3 - stride, -1);
    ctx.moveTo(2, -18);
    ctx.lineTo(3 + stride, -1);
    ctx.stroke();

    // High-visibility colorful safety vests
    ctx.fillStyle = role === 'surveyor' ? '#f97316' : role === 'walker' ? '#eab308' : '#10b981';
    ctx.beginPath();
    ctx.roundRect(-7, -36, 14, 19, 4);
    ctx.fill();
    // Reflective tape stripe
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(-7, -26, 14, 2.5);

    // Arms
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-6, -33);
    ctx.lineTo(-11, -22 + armSwing);
    ctx.moveTo(6, -33);
    if (role === 'blueprint') {
      ctx.lineTo(13, -27);
    } else {
      ctx.lineTo(11, -22 - armSwing);
    }
    ctx.stroke();

    // Blueprint sheet
    if (role === 'blueprint') {
      ctx.fillStyle = '#eff6ff';
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 1.4;
      ctx.fillRect(10, -33, 13, 10);
      ctx.strokeRect(10, -33, 13, 10);
    }

    // Head
    ctx.fillStyle = '#e5a97c';
    ctx.beginPath();
    ctx.arc(0, -42, 5.2, 0, Math.PI * 2);
    ctx.fill();

    // Bright safety hard hat
    ctx.fillStyle = role === 'surveyor' ? '#facc15' : role === 'walker' ? '#f97316' : '#facc15';
    ctx.beginPath();
    ctx.arc(0, -44, 6.4, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(-8, -45, 16, 2);

    // Yellow surveying tripod + glowing emerald/cyan laser
    if (role === 'surveyor') {
      const tx = 24;
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx, -34); ctx.lineTo(tx - 10, 0);
      ctx.moveTo(tx, -34); ctx.lineTo(tx, 0);
      ctx.moveTo(tx, -34); ctx.lineTo(tx + 10, 0);
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(tx - 6, -40, 12, 7);

      const beamLen = Math.min(145, W * 0.12);
      const pulse = 0.55 + 0.45 * Math.sin(t * 6);
      ctx.strokeStyle = `rgba(16, 185, 129, ${pulse.toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(tx + 6, -36.5);
      ctx.lineTo(tx + 6 + beamLen, -36.5);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(tx + 6 + beamLen, -36.5, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawDrone(t, groundY, px) {
    const localT = clamp01((t - 2.30) / 0.9);
    if (localT <= 0) return;

    const isMobile = W < 640;
    const flightT = Math.max(0, t - 2.30);
    const startX = W * 0.90;
    const dx = startX - Math.min(W * 0.42, flightT * (W * 0.12)) + Math.sin(flightT * 1.4) * (isMobile ? 16 : 28) + px * 1.4;
    const dy = H * (isMobile ? 0.35 : 0.30) + Math.sin(flightT * 2.1) * 12;
    const tilt = -0.10 + Math.cos(flightT * 1.4) * 0.07;

    ctx.save();
    ctx.translate(dx, dy);
    if (isMobile) ctx.scale(0.8, 0.8);
    ctx.globalAlpha = Math.min(1, localT * 1.8);

    // Colorful volumetric cyan-emerald LiDAR scan cone
    const scanH = Math.max(95, groundY - dy - 120);
    const scanW = 58 + Math.sin(t * 4) * 10;
    const coneGrad = ctx.createLinearGradient(0, 10, 0, scanH);
    coneGrad.addColorStop(0, 'rgba(6, 182, 212, 0.38)');
    coneGrad.addColorStop(0.55, 'rgba(16, 185, 129, 0.14)');
    coneGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(-scanW, scanH);
    ctx.lineTo(scanW, scanH);
    ctx.closePath();
    ctx.fill();

    const scanLineY = 18 + ((t * 95) % Math.max(40, scanH - 24));
    const ratio = scanLineY / scanH;
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.78)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-scanW * ratio, scanLineY);
    ctx.lineTo(scanW * ratio, scanLineY);
    ctx.stroke();

    ctx.rotate(tilt);

    // Arms
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.lineTo(34, 0);
    ctx.stroke();

    // Skids
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, 6); ctx.lineTo(-17, 15);
    ctx.moveTo(12, 6); ctx.lineTo(17, 15);
    ctx.moveTo(-21, 15); ctx.lineTo(21, 15);
    ctx.stroke();

    // Sleek white + royal blue + orange-accent fuselage
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-16, -6, 32, 12, 6);
    ctx.fill();
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#f97316';
    ctx.fillRect(-7, -2, 14, 4);

    // Camera gimbal
    ctx.fillStyle = '#06b6d4';
    ctx.beginPath();
    ctx.arc(0, 9, 4.4, 0, Math.PI * 2);
    ctx.fill();

    // High-speed spinning rotors
    const rotorW = 14 + Math.sin(t * 48) * 10;
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.78)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-34 - rotorW, -6); ctx.lineTo(-34 + rotorW, -6);
    ctx.moveTo(34 - rotorW, -6); ctx.lineTo(34 + rotorW, -6);
    ctx.stroke();

    // Red & green aviation navigation LEDs
    const ledOn = Math.sin(t * 9) > 0;
    ctx.fillStyle = ledOn ? '#ef4444' : '#94a3b8';
    ctx.beginPath();
    ctx.arc(-34, -2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = ledOn ? '#22c55e' : '#94a3b8';
    ctx.beginPath();
    ctx.arc(34, -2, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawTree(x, groundY, t, delay) {
    const localT = clamp01((t - delay) / 0.5);
    if (localT <= 0) return;
    const pop = easeOutBack(localT);
    ctx.save();
    ctx.translate(x, groundY);
    ctx.scale(pop, pop);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-2.5, -20, 5, 20);
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.arc(0, -29, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.arc(6, -26, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4ade80';
    ctx.beginPath();
    ctx.arc(-5, -31, 7, 0, Math.PI * 2);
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

    ctx.clearRect(0, 0, W, H);

    // Soft warm sunlit sky glow in upper-left corner
    const sunGrad = ctx.createRadialGradient(W * 0.14, H * 0.14, 10, W * 0.14, H * 0.14, W * 0.36);
    sunGrad.addColorStop(0, 'rgba(254, 243, 199, 0.45)');
    sunGrad.addColorStop(1, 'rgba(254, 243, 199, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle architectural grid
    ctx.strokeStyle = 'rgba(32, 168, 178, 0.055)';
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

    const isMobile = W < 640;
    const activeBuildings = isMobile ? mobileBuildings : desktopBuildings;
    const cloudScale = isMobile ? 0.65 : 1;
    const workerScale = isMobile ? 0.82 : 1;

    // Drifting sunlit clouds
    clouds.forEach((c) => {
      const cx = ((c.x + t * c.speed) % 1.22 - 0.12) * W + px * 0.5;
      const cy = (isMobile ? c.y + 0.07 : c.y) * H;
      drawCloud(cx, cy, c.s * cloudScale, c.alpha);
    });

    // Flying birds gliding & flapping across the sky
    birds.forEach((b) => drawBird(b, t, px));

    // Colorful rising particles
    particles.forEach((p) => {
      const py = ((p.y - t * p.speed + 1) % 0.85) * H;
      const pxx = p.x * W + Math.sin(t * 1.2 + p.phase) * 14;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(pxx, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Colorful site horizon datum line
    const lineT = easeOutCubic(clamp01(t / 0.75));
    const halfSpan = W * 0.46 * lineT;
    const hGrad = ctx.createLinearGradient(W / 2 - halfSpan, groundY, W / 2 + halfSpan, groundY);
    hGrad.addColorStop(0, 'rgba(32,168,178,0)');
    hGrad.addColorStop(0.2, 'rgba(16,185,129,0.75)');
    hGrad.addColorStop(0.5, 'rgba(37,99,235,0.85)');
    hGrad.addColorStop(0.8, 'rgba(245,158,11,0.75)');
    hGrad.addColorStop(1, 'rgba(32,168,178,0)');
    ctx.strokeStyle = hGrad;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(W / 2 - halfSpan, groundY);
    ctx.lineTo(W / 2 + halfSpan, groundY);
    ctx.stroke();

    // Soft landscaped ground strip below horizon
    const gGrad = ctx.createLinearGradient(0, groundY, 0, H);
    gGrad.addColorStop(0, 'rgba(16, 185, 129, 0.10)');
    gGrad.addColorStop(1, 'rgba(37, 99, 235, 0.02)');
    ctx.fillStyle = gGrad;
    ctx.fillRect(0, groundY, W, H - groundY);

    // Buildings popping up one by one
    activeBuildings.forEach((b) => drawBuilding(b, t, groundY, px));

    // Yellow Tower Crane
    drawTowerCrane(t, groundY, px);

    // Lush green landscaping trees
    drawTree(W * (isMobile ? 0.41 : 0.365) + px, groundY, t, 1.82);
    drawTree(W * (isMobile ? 0.60 : 0.635) + px, groundY, t, 1.96);

    // Articulated colorful workers popping up one by one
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

    // Colorful Survey Drone patrolling overhead
    drawDrone(t, groundY, px);

    if (!isNavigating && !reducedMotion) {
      window.requestAnimationFrame(render);
    }
  }

  window.requestAnimationFrame(render);
}

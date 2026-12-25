// ==========================================================================
// 0xMANDA // LIVE CYBERPUNK 2077 WALLPAPER ENGINE (REAL-TIME 60FPS CANVAS)
// Multi-layer animated Night City skyline, sweeping volumetric searchlights,
// flickering neon towers, flying spinner traffic trails, drifting neon mist,
// 3D moving cyber-grid highway, diagonal rain, floating holo-shards & Matrix!
// ==========================================================================

export class CyberWorldCanvas {
  constructor(canvas, onFps) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.onFps = onFps;
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    this.scrollProgress = 0;
    this.scrollSmooth = 0;
    this.time = 0;

    this.overdrive = false;
    this.matrixMode = false;
    this.matrixTimer = 0;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.palette = {
      primary: '#FCEE0A',
      primaryRgb: '252, 238, 10',
      cyan: '#00F0FF',
      cyanRgb: '0, 240, 255',
      crimson: '#FF003C',
      crimsonRgb: '255, 0, 60',
      skyTop: '#04060b',
      skyMid: '#0b1020',
      skyLow: '#170d1e',
    };

    this.buildingsFar = [];
    this.buildingsMid = [];
    this.buildingsNear = [];
    this.searchlights = [];
    this.clouds = [];
    this.spinners = [];
    this.rain = [];
    this.embers = [];
    this.holoRings = [];
    this.matrixDrops = [];
    this.scanY = -120;
    this.lightningAlpha = 0;
    this.nextLightningAt = 6500;

    this.frames = 0;
    this.lastFpsCheck = performance.now();
    this.lastTime = performance.now();
    this.rafId = null;

    this.hexGlyphs = '0123456789ABCDEFアイウエオカキクケコサシスセソ0xMANDA';

    this.resize();
    this.buildNightCity();
    this.bindEvents();
  }

  setAccentTheme(theme) {
    if (theme === 'cyan') {
      this.palette = {
        primary: '#00F0FF',
        primaryRgb: '0, 240, 255',
        cyan: '#FCEE0A',
        cyanRgb: '252, 238, 10',
        crimson: '#FF003C',
        crimsonRgb: '255, 0, 60',
        skyTop: '#030811',
        skyMid: '#071726',
        skyLow: '#111c2b',
      };
    } else if (theme === 'crimson') {
      this.palette = {
        primary: '#FF003C',
        primaryRgb: '255, 0, 60',
        cyan: '#00F0FF',
        cyanRgb: '0, 240, 255',
        crimson: '#FCEE0A',
        crimsonRgb: '252, 238, 10',
        skyTop: '#0a0408',
        skyMid: '#1a0914',
        skyLow: '#250c19',
      };
    } else {
      this.palette = {
        primary: '#FCEE0A',
        primaryRgb: '252, 238, 10',
        cyan: '#00F0FF',
        cyanRgb: '0, 240, 255',
        crimson: '#FF003C',
        crimsonRgb: '255, 0, 60',
        skyTop: '#04060c',
        skyMid: '#0b1021',
        skyLow: '#180d22',
      };
    }
  }

  triggerMatrixBurst(durationMs = 9000) {
    this.matrixMode = true;
    this.matrixTimer = performance.now() + durationMs;
    this.initMatrixDrops();
  }

  setOverdrive(active) {
    this.overdrive = active;
    if (active) {
      this.triggerMatrixBurst(14000);
    }
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.initMatrixDrops();
  }

  // Deterministic pseudo-random helper for balanced architectural skyline
  rand(min, max) {
    return min + Math.random() * (max - min);
  }

  createSkylineLayer(count, minW, maxW, minHFrac, maxHFrac, depth, colorFill) {
    const list = [];
    const span = this.width + 280;
    const step = span / count;
    for (let i = 0; i < count; i++) {
      const w = this.rand(minW, maxW);
      const h = this.height * this.rand(minHFrac, maxHFrac);
      const x = -140 + i * step + this.rand(-step * 0.25, step * 0.25);
      const hasSpire = Math.random() < 0.42;
      const spireH = hasSpire ? this.rand(24, 72) : 0;
      const hasStepTop = Math.random() < 0.55;
      const neonSide = Math.random() < 0.72 ? (Math.random() < 0.5 ? 'left' : 'right') : null;
      const neonTint = ['cyan', 'primary', 'crimson'][Math.floor(Math.random() * 3)];

      // Pre-generate animated window rows
      const cols = Math.max(2, Math.floor((w - 14) / (depth > 0.6 ? 13 : 10)));
      const rows = Math.max(4, Math.floor((h - 32) / (depth > 0.6 ? 18 : 13)));
      const windows = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() < 0.36) {
            windows.push({
              rx: 8 + c * ((w - 16) / cols),
              ry: 18 + r * ((h - 36) / rows),
              w: depth > 0.6 ? 6 : 4,
              h: depth > 0.6 ? 7 : 5,
              tint: Math.random() < 0.62 ? 'cyan' : Math.random() < 0.85 ? 'primary' : 'crimson',
              flickerSpeed: this.rand(0.4, 3.2),
              phase: this.rand(0, Math.PI * 2),
              baseAlpha: this.rand(0.18, 0.72),
            });
          }
        }
      }

      // Holographic rooftop billboard / neon block
      const hasBillboard = depth > 0.35 && Math.random() < 0.45;
      const billboard = hasBillboard
        ? {
            w: Math.min(w * 0.82, this.rand(36, 92)),
            h: this.rand(16, 44),
            yOff: this.rand(24, Math.max(36, h * 0.42)),
            tint: ['primary', 'cyan', 'crimson'][Math.floor(Math.random() * 3)],
            phase: this.rand(0, Math.PI * 2),
            bars: Math.floor(this.rand(2, 5)),
          }
        : null;

      list.push({
        x,
        w,
        h,
        depth,
        colorFill,
        hasSpire,
        spireH,
        hasStepTop,
        neonSide,
        neonTint,
        neonPhase: this.rand(0, Math.PI * 2),
        beaconPhase: this.rand(0, Math.PI * 2),
        windows,
        billboard,
      });
    }
    return list;
  }

  buildNightCity() {
    const isMobile = this.width < 768;

    // 3 parallax layers of Night City megabuildings
    this.buildingsFar = this.createSkylineLayer(
      isMobile ? 11 : 20,
      isMobile ? 48 : 66,
      isMobile ? 96 : 138,
      0.34,
      0.66,
      0.25,
      '#090e1c'
    );
    this.buildingsMid = this.createSkylineLayer(
      isMobile ? 8 : 15,
      isMobile ? 56 : 78,
      isMobile ? 115 : 165,
      0.24,
      0.54,
      0.55,
      '#0b101d'
    );
    this.buildingsNear = this.createSkylineLayer(
      isMobile ? 5 : 9,
      isMobile ? 64 : 90,
      isMobile ? 130 : 185,
      0.14,
      0.36,
      0.9,
      '#070912'
    );

    // Volumetric Night City sky searchlights sweeping across the clouds
    this.searchlights = Array.from({ length: isMobile ? 3 : 5 }, (_, idx) => ({
      originX: this.width * (0.14 + idx * (0.72 / Math.max(1, (isMobile ? 3 : 5) - 1))),
      baseAngle: -Math.PI / 2 + this.rand(-0.35, 0.35),
      sweepAmp: this.rand(0.24, 0.48),
      speed: this.rand(0.28, 0.62),
      phase: this.rand(0, Math.PI * 2),
      width: this.rand(65, 130),
      tint: idx % 3 === 0 ? 'cyan' : idx % 3 === 1 ? 'primary' : 'crimson',
    }));

    // Volumetric glowing atmospheric neon mist / clouds
    this.clouds = Array.from({ length: isMobile ? 5 : 9 }, () => ({
      x: this.rand(-150, this.width + 150),
      y: this.rand(this.height * 0.08, this.height * 0.68),
      rx: this.rand(180, 420),
      ry: this.rand(60, 145),
      vx: this.rand(0.14, 0.42) * (Math.random() < 0.5 ? 1 : -1),
      tint: ['cyan', 'crimson', 'primary'][Math.floor(Math.random() * 3)],
      alpha: this.rand(0.035, 0.085),
    }));

    // Flying cyberpunk vehicles (spinners) streaking between megabuildings
    const spinnerCount = isMobile ? 10 : 22;
    this.spinners = Array.from({ length: spinnerCount }, () => this.makeSpinner(true));

    // Multi-depth cyberpunk neon rain
    const rainCount = isMobile ? 55 : 115;
    this.rain = Array.from({ length: rainCount }, () => this.makeRainDrop(true));

    // Floating holographic embers / data packets
    const emberCount = isMobile ? 22 : 48;
    this.embers = Array.from({ length: emberCount }, () => this.makeEmber(true));

    // Floating holographic sky rings / drones
    this.holoRings = Array.from({ length: isMobile ? 2 : 4 }, () => ({
      x: this.rand(this.width * 0.15, this.width * 0.85),
      y: this.rand(this.height * 0.16, this.height * 0.52),
      r: this.rand(28, 62),
      rot: this.rand(0, Math.PI * 2),
      rotSpeed: this.rand(0.004, 0.014) * (Math.random() < 0.5 ? 1 : -1),
      driftPhase: this.rand(0, Math.PI * 2),
      tint: Math.random() < 0.6 ? 'cyan' : 'primary',
    }));
  }

  makeSpinner(randomX = false) {
    const dir = Math.random() < 0.5 ? 1 : -1;
    const depth = this.rand(0.25, 1);
    return {
      x: randomX ? this.rand(-120, this.width + 120) : dir === 1 ? -140 : this.width + 140,
      y: this.rand(this.height * 0.16, this.height * 0.72),
      vy: this.rand(-0.08, 0.08),
      speed: (1.6 + depth * 4.4) * dir,
      dir,
      depth,
      size: 2.2 + depth * 3.8,
      trailLen: 42 + depth * 120,
      tint: dir === 1 ? 'cyan' : 'crimson',
      accent: Math.random() < 0.25 ? 'primary' : dir === 1 ? 'cyan' : 'crimson',
    };
  }

  makeRainDrop(randomY = false) {
    const depth = Math.random();
    const tintRoll = Math.random();
    return {
      x: Math.random() * (this.width + 260) - 130,
      y: randomY ? Math.random() * this.height : -40 - Math.random() * 140,
      len: 14 + depth * 34,
      speed: 6.5 + depth * 12,
      drift: -1.6 - depth * 2.4,
      alpha: 0.09 + depth * 0.24,
      width: depth > 0.78 ? 1.45 : 0.85,
      tint: tintRoll < 0.58 ? 'cyan' : tintRoll < 0.84 ? 'primary' : 'crimson',
    };
  }

  makeEmber(randomY = false) {
    const tintRoll = Math.random();
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : this.height + Math.random() * 60,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -0.4 - Math.random() * 0.9,
      size: 1.4 + Math.random() * 2.6,
      alpha: 0.2 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
      tint: tintRoll < 0.5 ? 'primary' : tintRoll < 0.84 ? 'cyan' : 'crimson',
    };
  }

  initMatrixDrops() {
    const colWidth = 26;
    const cols = Math.ceil(this.width / colWidth);
    this.matrixDrops = Array.from({ length: cols }, (_, idx) => ({
      x: idx * colWidth + 8,
      y: Math.random() * -this.height,
      speed: 3.0 + Math.random() * 5.6,
      glyph: this.hexGlyphs[Math.floor(Math.random() * this.hexGlyphs.length)],
    }));
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.buildNightCity();
    });

    window.addEventListener(
      'pointermove',
      (e) => {
        this.mouse.tx = e.clientX / Math.max(1, this.width);
        this.mouse.ty = e.clientY / Math.max(1, this.height);
      },
      { passive: true }
    );

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      this.scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
  }

  start() {
    if (this.reducedMotion) {
      this.draw(performance.now());
      return;
    }

    const loop = (now) => {
      const dt = Math.min(34, now - this.lastTime) / 16.67;
      this.lastTime = now;
      this.time += dt * 0.0167;

      this.update(dt, now);
      this.draw(now);

      this.frames++;
      if (now - this.lastFpsCheck >= 650) {
        const fps = Math.round((this.frames * 1000) / (now - this.lastFpsCheck));
        this.frames = 0;
        this.lastFpsCheck = now;
        if (this.onFps) this.onFps(Math.min(120, Math.max(30, fps)));
      }

      this.rafId = requestAnimationFrame(loop);
    };

    this.rafId = requestAnimationFrame(loop);
  }

  update(dt, now) {
    this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.05 * dt;
    this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.05 * dt;
    this.scrollSmooth += (this.scrollProgress - this.scrollSmooth) * 0.07 * dt;

    const speedMul = this.overdrive ? 1.75 : 1;
    const windOffset = (this.mouse.x - 0.5) * 3.2;

    // Drift neon mist clouds
    for (const c of this.clouds) {
      c.x += c.vx * dt * speedMul;
      if (c.x - c.rx > this.width + 160) c.x = -c.rx - 100;
      if (c.x + c.rx < -160) c.x = this.width + c.rx + 100;
    }

    // Move flying spinner traffic
    for (let i = 0; i < this.spinners.length; i++) {
      const s = this.spinners[i];
      s.x += s.speed * dt * speedMul;
      s.y += (s.vy + Math.sin(this.time * 1.4 + i) * 0.06) * dt;
      if ((s.dir === 1 && s.x - s.trailLen > this.width + 160) || (s.dir === -1 && s.x + s.trailLen < -160)) {
        this.spinners[i] = this.makeSpinner(false);
      }
    }

    // Move rain
    for (let i = 0; i < this.rain.length; i++) {
      const r = this.rain[i];
      r.x += (r.drift + windOffset * 0.35) * dt * speedMul;
      r.y += r.speed * dt * speedMul;
      if (r.y > this.height + 50 || r.x < -160 || r.x > this.width + 160) {
        this.rain[i] = this.makeRainDrop(false);
      }
    }

    // Move holographic embers with cursor repulsion
    const mx = this.mouse.x * this.width;
    const my = this.mouse.y * this.height;
    for (let i = 0; i < this.embers.length; i++) {
      const e = this.embers[i];
      e.phase += 0.03 * dt;
      e.x += (e.vx + Math.sin(e.phase) * 0.35) * dt * speedMul;
      e.y += e.vy * dt * speedMul;

      const dx = e.x - mx;
      const dy = e.y - my;
      const distSq = dx * dx + dy * dy;
      if (distSq < 20000 && distSq > 1) {
        const force = (1 - distSq / 20000) * 1.5 * dt;
        e.x += (dx / Math.sqrt(distSq)) * force;
        e.y += (dy / Math.sqrt(distSq)) * force;
      }

      if (e.y < -30 || e.x < -40 || e.x > this.width + 40) {
        this.embers[i] = this.makeEmber(false);
      }
    }

    // Rotate floating holo rings
    for (const ring of this.holoRings) {
      ring.rot += ring.rotSpeed * dt * speedMul;
    }

    // Scanner sweep
    this.scanY += (this.overdrive ? 2.6 : 1.25) * dt;
    if (this.scanY > this.height + 180) {
      this.scanY = -160;
    }

    // Subtle atmospheric distant cyber-lightning flash
    if (now > this.nextLightningAt) {
      this.lightningAlpha = this.overdrive ? 0.24 : 0.14;
      this.nextLightningAt = now + this.rand(this.overdrive ? 3200 : 7500, this.overdrive ? 7000 : 14500);
    }
    if (this.lightningAlpha > 0.002) {
      this.lightningAlpha *= Math.pow(0.88, dt);
    } else {
      this.lightningAlpha = 0;
    }

    // Matrix burst / Overdrive data cascade
    if (this.matrixMode) {
      if (now > this.matrixTimer && !this.overdrive) {
        this.matrixMode = false;
      } else {
        for (const d of this.matrixDrops) {
          d.y += d.speed * dt * 1.3;
          if (Math.random() < 0.09) {
            d.glyph = this.hexGlyphs[Math.floor(Math.random() * this.hexGlyphs.length)];
          }
          if (d.y > this.height + 30) {
            d.y = -30 - Math.random() * 240;
          }
        }
      }
    }
  }

  getTintHex(name) {
    return this.palette[name] || this.palette.cyan;
  }

  getTintRgb(name) {
    if (name === 'primary') return this.palette.primaryRgb;
    if (name === 'crimson') return this.palette.crimsonRgb;
    return this.palette.cyanRgb;
  }

  drawSkyAndAtmosphere(ctx, camX, camY) {
    // 1. Deep Night City sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, this.height);
    sky.addColorStop(0, this.palette.skyTop);
    sky.addColorStop(0.55, this.palette.skyMid);
    sky.addColorStop(0.86, this.palette.skyLow);
    sky.addColorStop(1, '#05060b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, this.width, this.height);

    // Distant horizon neon mega-glow (vivid Cyberpunk Night City atmospheric bloom)
    const horizonY = this.height * 0.78 - this.scrollSmooth * 55 + camY * 0.15;
    const glow = ctx.createRadialGradient(
      this.width * 0.54 + camX * 0.25,
      horizonY,
      20,
      this.width * 0.54 + camX * 0.25,
      horizonY,
      this.width * 0.78
    );
    glow.addColorStop(0, `rgba(${this.palette.crimsonRgb}, 0.36)`);
    glow.addColorStop(0.32, `rgba(${this.palette.cyanRgb}, 0.22)`);
    glow.addColorStop(0.68, `rgba(${this.palette.primaryRgb}, 0.08)`);
    glow.addColorStop(1, 'rgba(5, 6, 11, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, this.width, this.height);

    // Distant storm lightning flash
    if (this.lightningAlpha > 0.004) {
      ctx.fillStyle = `rgba(${this.palette.cyanRgb}, ${this.lightningAlpha})`;
      ctx.fillRect(0, 0, this.width, this.height * 0.75);
    }

    // 2. Volumetric sweeping Night City sky searchlights
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const light of this.searchlights) {
      const angle = light.baseAngle + Math.sin(this.time * light.speed + light.phase) * light.sweepAmp;
      const ox = light.originX + camX * 0.28;
      const oy = this.height * 0.86;
      const len = this.height * 1.2;
      const ex = ox + Math.cos(angle) * len;
      const ey = oy + Math.sin(angle) * len;
      const perpX = -Math.sin(angle) * light.width;
      const perpY = Math.cos(angle) * light.width;

      const grad = ctx.createLinearGradient(ox, oy, ex, ey);
      const rgb = this.getTintRgb(light.tint);
      grad.addColorStop(0, `rgba(${rgb}, 0.26)`);
      grad.addColorStop(0.5, `rgba(${rgb}, 0.11)`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(ox - 12, oy);
      ctx.lineTo(ox + 12, oy);
      ctx.lineTo(ex + perpX, ey + perpY);
      ctx.lineTo(ex - perpX, ey - perpY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 3. Drifting atmospheric neon clouds/fog
    for (const c of this.clouds) {
      const cx = c.x + camX * 0.2;
      const cy = c.y + camY * 0.15;
      const rgb = this.getTintRgb(c.tint);
      const cg = ctx.createRadialGradient(cx, cy, 10, cx, cy, c.rx);
      cg.addColorStop(0, `rgba(${rgb}, ${c.alpha * 1.65})`);
      cg.addColorStop(1, `rgba(${rgb}, 0)`);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(cx, cy, c.rx, c.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Floating distant holographic HUD rings in the sky
    for (const ring of this.holoRings) {
      const rx = ring.x + camX * 0.32;
      const ry = ring.y + Math.sin(this.time * 0.8 + ring.driftPhase) * 14 + camY * 0.2;
      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(ring.rot);
      ctx.strokeStyle = `rgba(${this.getTintRgb(ring.tint)}, 0.34)`;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([14, 9, 4, 9]);
      ctx.beginPath();
      ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-ring.rot * 1.8);
      ctx.strokeStyle = `rgba(${this.palette.primaryRgb}, 0.24)`;
      ctx.setLineDash([6, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, ring.r * 0.68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawSkylineLayer(ctx, buildings, camX, camY, baseOffsetY) {
    const horizonFloor = this.height * 0.86 + baseOffsetY;
    for (const b of buildings) {
      const px = b.x + camX * b.depth;
      const py = horizonFloor - b.h + camY * b.depth * 0.45 - this.scrollSmooth * (75 * b.depth);

      // Main brutalist skyscraper silhouette
      ctx.fillStyle = b.colorFill;
      ctx.fillRect(px, py, b.w, b.h + 240);

      // Stepped cyberpunk crown
      if (b.hasStepTop) {
        const crownW = b.w * 0.64;
        ctx.fillRect(px + (b.w - crownW) / 2, py - 18, crownW, 18);
      }

      // Antenna spire + blinking crimson aviation beacon
      if (b.hasSpire) {
        const sx = px + b.w * 0.5;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx, py - (b.hasStepTop ? 18 : 0));
        ctx.lineTo(sx, py - b.spireH);
        ctx.stroke();

        const blink = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(this.time * 2.6 + b.beaconPhase), 3);
        ctx.fillStyle = `rgba(${this.palette.crimsonRgb}, ${blink})`;
        ctx.beginPath();
        ctx.arc(sx, py - b.spireH, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Animated neon vertical edge strip
      if (b.neonSide) {
        const pulse = 0.56 + 0.44 * Math.sin(this.time * 2.1 + b.neonPhase);
        const rgb = this.getTintRgb(b.neonTint);
        const edgeX = b.neonSide === 'left' ? px + 2 : px + b.w - 4;
        ctx.fillStyle = `rgba(${rgb}, ${pulse * (0.62 + b.depth * 0.38)})`;
        ctx.fillRect(edgeX, py + 10, 2.8, b.h * 0.78);
      }

      // Living flickering skyscraper windows
      for (const win of b.windows) {
        const flick = 0.55 + 0.45 * Math.sin(this.time * win.flickerSpeed + win.phase);
        const a = Math.min(0.95, win.baseAlpha * flick * (0.62 + b.depth * 0.52));
        ctx.fillStyle = `rgba(${this.getTintRgb(win.tint)}, ${a})`;
        ctx.fillRect(px + win.rx, py + win.ry, win.w, win.h);
      }

      // Pulsing holographic billboard panels (no gibberish text — abstract cyber-bars)
      if (b.billboard) {
        const bb = b.billboard;
        const bx = px + (b.w - bb.w) / 2;
        const by = py + bb.yOff;
        const pulse = 0.65 + 0.35 * Math.sin(this.time * 2.8 + bb.phase);
        const rgb = this.getTintRgb(bb.tint);

        ctx.fillStyle = `rgba(${rgb}, ${0.22 * pulse})`;
        ctx.fillRect(bx, by, bb.w, bb.h);
        ctx.strokeStyle = `rgba(${rgb}, ${0.85 * pulse})`;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(bx, by, bb.w, bb.h);

        // Animated scanning progress bar inside billboard
        const scanOff = ((this.time * 24 + bb.phase * 10) % bb.h);
        ctx.fillStyle = `rgba(${rgb}, ${0.65 * pulse})`;
        ctx.fillRect(bx + 4, by + 5, bb.w * 0.68, 3);
        ctx.fillRect(bx + 4, by + 11, bb.w * 0.44, 2.5);
        ctx.fillRect(bx, by + scanOff, bb.w, 2);
      }
    }
  }

  drawSpinners(ctx, minDepth, maxDepth, camX, camY) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const s of this.spinners) {
      if (s.depth < minDepth || s.depth > maxDepth) continue;
      const sx = s.x + camX * s.depth * 0.7;
      const sy = s.y + camY * s.depth * 0.35;
      const tailX = sx - s.dir * s.trailLen;

      const rgb = this.getTintRgb(s.accent);
      const grad = ctx.createLinearGradient(sx, sy, tailX, sy);
      grad.addColorStop(0, `rgba(${rgb}, ${Math.min(1, 0.95 * s.depth + 0.15)})`);
      grad.addColorStop(0.42, `rgba(${rgb}, ${0.42 * s.depth})`);
      grad.addColorStop(1, `rgba(${rgb}, 0)`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = s.size * 0.95;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(tailX, sy);
      ctx.stroke();

      // Bright vehicle core headlight
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.75 * s.depth;
      ctx.beginPath();
      ctx.ellipse(sx, sy, s.size * 1.1, s.size * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  drawPerspectiveCyberGrid(ctx, camX) {
    const horizonY = this.height * 0.81;
    const gridH = this.height - horizonY;
    if (gridH <= 10) return;

    // Dark wet ground plane reflection backdrop
    const ground = ctx.createLinearGradient(0, horizonY, 0, this.height);
    ground.addColorStop(0, 'rgba(7, 9, 16, 0.78)');
    ground.addColorStop(0.35, 'rgba(6, 8, 14, 0.92)');
    ground.addColorStop(1, '#04050a');
    ctx.fillStyle = ground;
    ctx.fillRect(0, horizonY, this.width, gridH);

    // Glowing horizon neon rim line
    const rim = ctx.createLinearGradient(0, 0, this.width, 0);
    rim.addColorStop(0, `rgba(${this.palette.cyanRgb}, 0.12)`);
    rim.addColorStop(0.32, `rgba(${this.palette.cyanRgb}, 0.85)`);
    rim.addColorStop(0.55, `rgba(${this.palette.primaryRgb}, 0.95)`);
    rim.addColorStop(0.82, `rgba(${this.palette.crimsonRgb}, 0.82)`);
    rim.addColorStop(1, `rgba(${this.palette.crimsonRgb}, 0.12)`);
    ctx.strokeStyle = rim;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(this.width, horizonY);
    ctx.stroke();

    // Animated rushing 3D horizontal scanlines (Synthwave/Cyberpunk highway speed)
    const speed = this.overdrive ? 1.85 : 0.82;
    const numRows = 12;
    ctx.lineWidth = 1.25;
    for (let i = 0; i < numRows; i++) {
      const progress = ((i / numRows) + (this.time * speed) % 1) % 1;
      const eased = Math.pow(progress, 2.2);
      const y = horizonY + eased * gridH;
      const alpha = 0.08 + eased * 0.42;
      ctx.strokeStyle = `rgba(${this.palette.cyanRgb}, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }

    // Converging perspective vertical lines
    const vanishX = this.width * 0.5 + camX * 0.85;
    const cols = 16;
    for (let c = -cols; c <= cols; c++) {
      const bottomX = vanishX + c * (this.width * 0.125);
      const distFactor = Math.max(0, 1 - Math.abs(c) / cols);
      ctx.strokeStyle = `rgba(${c % 3 === 0 ? this.palette.primaryRgb : this.palette.cyanRgb}, ${0.1 + distFactor * 0.28})`;
      ctx.beginPath();
      ctx.moveTo(vanishX + c * 18, horizonY);
      ctx.lineTo(bottomX, this.height);
      ctx.stroke();
    }
  }

  drawWeatherAndEffects(ctx, now) {
    // Kiroshi horizontal scanner sweep
    const scanGrad = ctx.createLinearGradient(0, this.scanY - 40, 0, this.scanY + 40);
    scanGrad.addColorStop(0, 'rgba(0, 240, 255, 0)');
    scanGrad.addColorStop(
      0.5,
      this.overdrive ? `rgba(${this.palette.crimsonRgb}, 0.085)` : `rgba(${this.palette.cyanRgb}, 0.048)`
    );
    scanGrad.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = scanGrad;
    ctx.fillRect(0, this.scanY - 40, this.width, 80);

    // Diagonal Neon Cyberpunk Rain
    ctx.lineCap = 'round';
    for (const r of this.rain) {
      ctx.strokeStyle = this.getTintHex(r.tint);
      ctx.globalAlpha = r.alpha;
      ctx.lineWidth = r.width;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x + r.drift * 2.4, r.y - r.len);
      ctx.stroke();
    }

    // Floating holographic embers
    for (const e of this.embers) {
      const pulse = 0.62 + 0.38 * Math.sin(now * 0.004 + e.phase);
      ctx.fillStyle = this.getTintHex(e.tint);
      ctx.globalAlpha = e.alpha * pulse;
      ctx.fillRect(e.x, e.y, e.size, e.size);
    }

    // Matrix / Overdrive Data Cascade
    if (this.matrixMode) {
      ctx.font = '600 13px "Share Tech Mono", monospace';
      for (const d of this.matrixDrops) {
        ctx.fillStyle = this.overdrive ? this.palette.primary : this.palette.cyan;
        ctx.globalAlpha = 0.34;
        ctx.fillText(d.glyph, d.x, d.y);
        ctx.globalAlpha = 0.12;
        ctx.fillText(d.glyph, d.x, d.y - 18);
      }
    }

    ctx.globalAlpha = 1;
  }

  draw(now) {
    const ctx = this.ctx;
    // Continuous subtle automatic breathing camera drift + mouse parallax!
    const autoDriftX = Math.sin(this.time * 0.28) * 18;
    const autoDriftY = Math.cos(this.time * 0.21) * 8;
    const camX = (0.5 - this.mouse.x) * 54 + autoDriftX;
    const camY = (0.5 - this.mouse.y) * 26 + autoDriftY;

    // Layer 1: Sky, volumetric beams, clouds, floating holo rings
    this.drawSkyAndAtmosphere(ctx, camX, camY);

    // Layer 2: Distant Megabuilding skyline + Far Flying Spinners
    this.drawSkylineLayer(ctx, this.buildingsFar, camX, camY, -12);
    this.drawSpinners(ctx, 0, 0.55, camX, camY);

    // Layer 3: Mid-Ground Neon Towers + Mid/Near Flying Spinners
    this.drawSkylineLayer(ctx, this.buildingsMid, camX, camY, 8);
    this.drawSpinners(ctx, 0.55, 1.1, camX, camY);

    // Layer 4: Foreground Dark Brutalist Silhouette Towers
    this.drawSkylineLayer(ctx, this.buildingsNear, camX, camY, 26);

    // Layer 5: Moving 3D Perspective Cyber-Grid Floor
    this.drawPerspectiveCyberGrid(ctx, camX);

    // Layer 6: Rain, Embers, Scanner Sweep, Matrix Cascade
    this.drawWeatherAndEffects(ctx, now);
  }
}

// Three distinct, cute snowy Washington University in St. Louis (WashU) backgrounds:
// 1) 'storybook' — Snowing Brookings Quad (Iconic Brookings Hall twin towers & archway)
// 2) 'blueprint' — Danforth Dorm / South 40 (Collegiate Gothic dorms, gables, dormers & clocktower)
// 3) 'kawaii'    — Sam Fox School Pink Edition (Modern glass studio facade, sawtooth roofs & pink winter sky)

window.ArchBackgrounds = (function () {
  const snowflakes = [];

  function initSnow(count) {
    snowflakes.length = 0;
    for (let i = 0; i < count; i++) {
      snowflakes.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.5 + Math.random() * 3.2,
        speed: 0.03 + Math.random() * 0.055,
        drift: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.5
      });
    }
  }
  initSnow(85);

  function drawPineTree(ctx, x, y, scale, fill, snowFill, outline) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#5c4033';
    ctx.fillRect(-3.5, -10, 7, 12);

    const tiers = [
      { y: -10, w: 22, h: 18 },
      { y: -23, w: 18, h: 16 },
      { y: -35, w: 13, h: 15 }
    ];
    tiers.forEach((tier) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(0, tier.y - tier.h);
      ctx.lineTo(tier.w, tier.y);
      ctx.quadraticCurveTo(0, tier.y + 4, -tier.w, tier.y);
      ctx.closePath();
      ctx.fill();
      if (outline) {
        ctx.strokeStyle = outline;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.fillStyle = snowFill;
      ctx.beginPath();
      ctx.moveTo(0, tier.y - tier.h);
      ctx.lineTo(tier.w * 0.52, tier.y - tier.h * 0.45);
      ctx.quadraticCurveTo(0, tier.y - tier.h * 0.3, -tier.w * 0.52, tier.y - tier.h * 0.45);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  }

  function drawCampusLamp(ctx, x, y, scale, glowColor, poleColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const grad = ctx.createRadialGradient(0, -48, 2, 0, -48, 26);
    grad.addColorStop(0, glowColor);
    grad.addColorStop(1, 'rgba(255, 240, 200, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -48, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = poleColor;
    ctx.fillRect(-2, -44, 4, 44);
    ctx.fillRect(-5, -4, 10, 4);

    ctx.fillStyle = '#fff5cc';
    ctx.beginPath();
    ctx.arc(0, -48, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, -52, 5, Math.PI, 0);
    ctx.fill();

    ctx.restore();
  }

  // =========================================================================
  // 1. SNOWING BROOKINGS QUAD (Mockup 1: storybook)
  // =========================================================================
  function drawBrookingsHall(ctx, cx, groundY, w, time) {
    ctx.save();
    const scale = Math.min(1.15, Math.max(0.68, w / 520));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const stoneMain = '#a85a5e';
    const stoneDark = '#8c454a';
    const limestone = '#ede4d5';
    const roofColor = '#4a5568';
    const snowColor = '#ffffff';
    const strokeColor = '#3a252a';
    const winGlow = '#ffd97d';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2.2;

    // Wings
    ctx.fillStyle = stoneMain;
    ctx.beginPath();
    ctx.roundRect(-215, -108, 430, 108, 4);
    ctx.fill();
    ctx.stroke();

    const drawWingRoof = (rx, rw) => {
      ctx.fillStyle = roofColor;
      ctx.beginPath();
      ctx.moveTo(rx - 6, -108);
      ctx.lineTo(rx + rw * 0.14, -142);
      ctx.lineTo(rx + rw * 0.86, -142);
      ctx.lineTo(rx + rw + 6, -108);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = snowColor;
      ctx.beginPath();
      ctx.moveTo(rx + 2, -108);
      ctx.lineTo(rx + rw * 0.15, -142);
      ctx.lineTo(rx + rw * 0.85, -142);
      ctx.lineTo(rx + rw - 2, -108);
      ctx.quadraticCurveTo(rx + rw * 0.72, -116, rx + rw * 0.5, -108);
      ctx.quadraticCurveTo(rx + rw * 0.28, -116, rx + 2, -108);
      ctx.closePath();
      ctx.fill();
    };
    drawWingRoof(-215, 145);
    drawWingRoof(70, 145);

    ctx.fillStyle = limestone;
    ctx.fillRect(-215, -112, 430, 6);
    ctx.fillRect(-215, -60, 430, 4);

    // Center gatehouse
    ctx.fillStyle = stoneDark;
    ctx.beginPath();
    ctx.roundRect(-78, -142, 156, 142, 4);
    ctx.fill();
    ctx.stroke();

    // Twin Brookings Towers
    const drawTower = (tx) => {
      ctx.fillStyle = stoneMain;
      ctx.beginPath();
      ctx.roundRect(tx - 24, -198, 48, 198, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = limestone;
      ctx.fillRect(tx - 26, -198, 52, 6);
      ctx.fillRect(tx - 25, -142, 50, 5);
      ctx.fillRect(tx - 25, -86, 50, 4);

      for (let b = -22; b <= 16; b += 12) {
        ctx.fillStyle = limestone;
        ctx.fillRect(tx + b, -210, 8, 12);
        ctx.strokeRect(tx + b, -210, 8, 12);
        ctx.fillStyle = snowColor;
        ctx.beginPath();
        ctx.ellipse(tx + b + 4, -211, 5.5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = winGlow;
      ctx.beginPath();
      ctx.moveTo(tx - 7, -152);
      ctx.lineTo(tx - 7, -172);
      ctx.quadraticCurveTo(tx, -184, tx + 7, -172);
      ctx.lineTo(tx + 7, -152);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(tx - 6, -98);
      ctx.lineTo(tx - 6, -118);
      ctx.quadraticCurveTo(tx, -126, tx + 6, -118);
      ctx.lineTo(tx + 6, -98);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    };
    drawTower(-66);
    drawTower(66);

    // Center battlement crest
    ctx.fillStyle = limestone;
    ctx.fillRect(-42, -150, 84, 8);
    ctx.strokeRect(-42, -150, 84, 8);
    ctx.fillStyle = snowColor;
    ctx.beginPath();
    ctx.roundRect(-42, -154, 84, 6, 3);
    ctx.fill();

    // Gothic Archway
    ctx.fillStyle = '#2b2029';
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.lineTo(-26, -42);
    ctx.quadraticCurveTo(0, -68, 26, -42);
    ctx.lineTo(26, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = limestone;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const archGlow = ctx.createRadialGradient(0, -24, 2, 0, -24, 30);
    archGlow.addColorStop(0, 'rgba(255, 215, 130, 0.55)');
    archGlow.addColorStop(1, 'rgba(255, 215, 130, 0)');
    ctx.fillStyle = archGlow;
    ctx.fillRect(-24, -56, 48, 56);

    // Big gothic window
    ctx.fillStyle = winGlow;
    ctx.beginPath();
    ctx.moveTo(-20, -78);
    ctx.lineTo(-20, -110);
    ctx.quadraticCurveTo(0, -130, 20, -110);
    ctx.lineTo(20, -78);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -120);
    ctx.lineTo(0, -78);
    ctx.moveTo(-20, -96);
    ctx.lineTo(20, -96);
    ctx.stroke();

    // Wing windows
    const wingXs = [-190, -158, -126, 126, 158, 190];
    wingXs.forEach((wx, idx) => {
      const warm = Math.sin(time * 1.4 + idx * 1.7) * 0.08 + 0.92;
      ctx.save();
      ctx.globalAlpha = warm;
      ctx.fillStyle = winGlow;
      ctx.beginPath();
      ctx.roundRect(wx - 7, -96, 14, 24, [7, 7, 2, 2]);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(wx - 7, -46, 14, 24, [7, 7, 2, 2]);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Plaque
    ctx.fillStyle = limestone;
    ctx.beginPath();
    ctx.roundRect(-24, -71, 48, 10, 2);
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = '#5e2c34';
    ctx.font = 'bold 6.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WASH U', 0, -63.8);

    ctx.restore();
  }

  // =========================================================================
  // 2. DANFORTH DORM / SOUTH 40 (Mockup 2: blueprint)
  // Cozy Collegiate Gothic dormitories, snowy pitched gables, dormers, clocktower!
  // =========================================================================
  function drawDanforthDorm(ctx, cx, groundY, w, time) {
    ctx.save();
    const scale = Math.min(1.15, Math.max(0.68, w / 520));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const brickWall = '#224f82';
    const brickWing = '#1c4472';
    const trim = '#b5e3ff';
    const roofSlate = '#112f54';
    const snow = '#eef9ff';
    const stroke = '#8bd4ff';
    const warmDormWin = '#ffe599';
    const dimDormWin = '#7ac5f0';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.7;

    // South 40 Clocktower rising behind the right residential wing!
    ctx.fillStyle = '#183b66';
    ctx.beginPath();
    ctx.roundRect(118, -225, 44, 225, 3);
    ctx.fill();
    ctx.stroke();

    // Clocktower pointed spire roof + snow
    ctx.fillStyle = roofSlate;
    ctx.beginPath();
    ctx.moveTo(114, -225);
    ctx.lineTo(140, -264);
    ctx.lineTo(166, -225);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(122, -225);
    ctx.lineTo(140, -262);
    ctx.lineTo(158, -225);
    ctx.quadraticCurveTo(140, -231, 122, -225);
    ctx.closePath();
    ctx.fill();

    // Glowing Clock Face
    ctx.fillStyle = '#fff9df';
    ctx.beginPath();
    ctx.arc(140, -196, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Clock hands (11:55 PM studio crunch!)
    ctx.strokeStyle = '#112f54';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(140, -196);
    ctx.lineTo(140, -205);
    ctx.moveTo(140, -196);
    ctx.lineTo(146, -193);
    ctx.stroke();

    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.7;

    // Left & Right Danforth Residential Dorm Wings
    ctx.fillStyle = brickWing;
    ctx.beginPath();
    ctx.roundRect(-220, -120, 440, 120, 4);
    ctx.fill();
    ctx.stroke();

    // Steep pitched slate roof across the dorm complex
    ctx.fillStyle = roofSlate;
    ctx.beginPath();
    ctx.moveTo(-228, -120);
    ctx.lineTo(-195, -162);
    ctx.lineTo(195, -162);
    ctx.lineTo(228, -120);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Snow blanket across the dorm roof
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(-218, -120);
    ctx.lineTo(-192, -160);
    ctx.lineTo(192, -160);
    ctx.lineTo(218, -120);
    ctx.quadraticCurveTo(140, -128, 80, -120);
    ctx.quadraticCurveTo(0, -128, -80, -120);
    ctx.quadraticCurveTo(-150, -128, -218, -120);
    ctx.closePath();
    ctx.fill();

    // Cute Dormer Windows popping out of the snowy roof!
    const dormerXs = [-165, -105, 105, 165];
    dormerXs.forEach((dx) => {
      ctx.fillStyle = brickWall;
      ctx.fillRect(dx - 13, -148, 26, 26);
      ctx.strokeRect(dx - 13, -148, 26, 26);

      // Little pointed dormer roof + snow cap
      ctx.fillStyle = roofSlate;
      ctx.beginPath();
      ctx.moveTo(dx - 17, -148);
      ctx.lineTo(dx, -166);
      ctx.lineTo(dx + 17, -148);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = snow;
      ctx.beginPath();
      ctx.moveTo(dx - 13, -148);
      ctx.lineTo(dx, -164);
      ctx.lineTo(dx + 13, -148);
      ctx.closePath();
      ctx.fill();

      // Lit dormer window
      ctx.fillStyle = warmDormWin;
      ctx.fillRect(dx - 7, -142, 14, 15);
      ctx.strokeRect(dx - 7, -142, 14, 15);
    });

    // Center Gabled Danforth Dorm Entryway!
    ctx.fillStyle = brickWall;
    ctx.beginPath();
    ctx.moveTo(-66, 0);
    ctx.lineTo(-66, -138);
    ctx.lineTo(0, -190);
    ctx.lineTo(66, -138);
    ctx.lineTo(66, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Thick snowy gable trim
    ctx.strokeStyle = snow;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-70, -136);
    ctx.lineTo(0, -192);
    ctx.lineTo(70, -136);
    ctx.stroke();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.7;

    // Limestone floor-divider bands
    ctx.fillStyle = trim;
    ctx.fillRect(-220, -82, 440, 4);
    ctx.fillRect(-220, -42, 440, 4);

    // Cozy residential dorm windows (3 floors, mix of warm late-night lights & blue curtains!)
    const cols = [-192, -158, -124, -90, 90, 124, 158, 192];
    const rows = [-110, -72, -32];
    cols.forEach((wx, ci) => {
      rows.forEach((wy, ri) => {
        const isLit = (ci + ri) % 3 !== 1;
        ctx.fillStyle = isLit ? warmDormWin : dimDormWin;
        ctx.save();
        ctx.globalAlpha = isLit ? (0.86 + Math.sin(time * 1.5 + ci + ri) * 0.08) : 0.45;
        ctx.beginPath();
        ctx.roundRect(wx - 8, wy, 16, 22, 3);
        ctx.fill();
        ctx.stroke();
        // Window crossbars
        ctx.strokeStyle = '#14355c';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx, wy + 22);
        ctx.moveTo(wx - 8, wy + 11);
        ctx.lineTo(wx + 8, wy + 11);
        ctx.stroke();
        ctx.restore();
      });
    });

    // Center Gable Trio Dorm Window (2nd floor lounge!)
    ctx.fillStyle = warmDormWin;
    ctx.beginPath();
    ctx.roundRect(-30, -122, 60, 32, [10, 10, 3, 3]);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#14355c';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-10, -122);
    ctx.lineTo(-10, -90);
    ctx.moveTo(10, -122);
    ctx.lineTo(10, -90);
    ctx.stroke();

    // Cozy Arched Dorm Doorway
    ctx.fillStyle = '#0c213d';
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.lineTo(-22, -38);
    ctx.quadraticCurveTo(0, -56, 22, -38);
    ctx.lineTo(22, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = trim;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Small "SOUTH 40" carved lintel
    ctx.fillStyle = trim;
    ctx.beginPath();
    ctx.roundRect(-32, -74, 64, 11, 2);
    ctx.fill();
    ctx.fillStyle = '#103159';
    ctx.font = 'bold 7px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SOUTH 40', 0, -66);

    ctx.restore();
  }

  // =========================================================================
  // 3. SAM FOX SCHOOL — PINK EDITION (Mockup 3: kawaii)
  // Modern pink-and-glass architecture studio pavilion (Weil / Kemper / Steinberg vibes!)
  // =========================================================================
  function drawSamFoxPink(ctx, cx, groundY, w, time) {
    ctx.save();
    const scale = Math.min(1.15, Math.max(0.68, w / 520));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const wallBlush = '#ffd6e4';
    const wallRose = '#f5a9c2';
    const limestonePink = '#fff2f6';
    const glassBg = '#ffeaf2';
    const glassGlow = '#fff6cc';
    const roofBerry = '#a86485';
    const snow = '#ffffff';
    const stroke = '#6e455b';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.1;

    // Back modern sawtooth studio skylights (signature architecture school roof!)
    for (let i = -2; i <= 1; i++) {
      const sx = i * 74 - 10;
      ctx.fillStyle = roofBerry;
      ctx.beginPath();
      ctx.moveTo(sx, -138);
      ctx.lineTo(sx + 56, -172);
      ctx.lineTo(sx + 74, -138);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Snow draped on angled skylight slope
      ctx.fillStyle = snow;
      ctx.beginPath();
      ctx.moveTo(sx + 4, -138);
      ctx.lineTo(sx + 56, -170);
      ctx.lineTo(sx + 60, -162);
      ctx.lineTo(sx + 16, -138);
      ctx.closePath();
      ctx.fill();

      // Glowing studio skylight glass pane
      ctx.fillStyle = glassGlow;
      ctx.beginPath();
      ctx.moveTo(sx + 56, -168);
      ctx.lineTo(sx + 72, -138);
      ctx.lineTo(sx + 56, -138);
      ctx.closePath();
      ctx.fill();
    }

    // Main Contemporary Sam Fox Studio Pavilion (Cantilevered upper floor!)
    ctx.fillStyle = wallBlush;
    ctx.beginPath();
    ctx.roundRect(-216, -138, 432, 76, 8);
    ctx.fill();
    ctx.stroke();

    // Thick creamy snow cap along modern flat cantilever roof
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.roundRect(-220, -144, 440, 12, 6);
    ctx.fill();
    ctx.stroke();

    // Ground-floor recessed glass atrium & pink colonnade pillars
    ctx.fillStyle = wallRose;
    ctx.beginPath();
    ctx.roundRect(-194, -62, 388, 62, 4);
    ctx.fill();
    ctx.stroke();

    // Panoramic Upper-Floor Architecture Studio Curtain Wall Windows!
    const studioGlow = ctx.createLinearGradient(0, -128, 0, -72);
    studioGlow.addColorStop(0, '#fff7d6');
    studioGlow.addColorStop(1, glassBg);
    ctx.fillStyle = studioGlow;
    ctx.beginPath();
    ctx.roundRect(-198, -126, 396, 54, 5);
    ctx.fill();
    ctx.stroke();

    // Cute tiny architectural studio silhouettes glowing inside the glass!
    ctx.fillStyle = 'rgba(210, 125, 160, 0.35)';
    // Pin-up boards & drafting lamps inside
    ctx.fillRect(-175, -104, 34, 30);
    ctx.fillRect(-115, -96, 26, 22);
    ctx.fillRect(88, -102, 32, 28);
    ctx.fillRect(142, -94, 28, 20);
    // Tiny model pyramid & arch silhouettes
    ctx.beginPath();
    ctx.moveTo(-45, -72);
    ctx.lineTo(-28, -98);
    ctx.lineTo(-11, -72);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(32, -72, 16, Math.PI, 0);
    ctx.fill();

    // Crisp white/pink architectural curtain-wall mullions
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    for (let mx = -158; mx <= 158; mx += 40) {
      ctx.beginPath();
      ctx.moveTo(mx, -126);
      ctx.lineTo(mx, -72);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-198, -99);
    ctx.lineTo(198, -99);
    ctx.stroke();

    // Ground-floor glass gallery windows + cute modern columns
    ctx.fillStyle = '#fff3f8';
    ctx.fillRect(-174, -56, 348, 56);
    ctx.strokeRect(-174, -56, 348, 56);

    // Warm gallery interior glow
    const galGlow = ctx.createRadialGradient(0, -26, 6, 0, -26, 130);
    galGlow.addColorStop(0, 'rgba(255, 224, 150, 0.55)');
    galGlow.addColorStop(1, 'rgba(255, 210, 230, 0.1)');
    ctx.fillStyle = galGlow;
    ctx.fillRect(-172, -54, 344, 52);

    // Modern pink limestone colonnade columns
    const colXs = [-180, -110, -45, 45, 110, 180];
    colXs.forEach((px) => {
      ctx.fillStyle = limestonePink;
      ctx.beginPath();
      ctx.roundRect(px - 6, -62, 12, 62, 2);
      ctx.fill();
      ctx.stroke();
    });

    // Cute sculptural pink Sam Fox entrance canopy & sign!
    ctx.fillStyle = '#ff8fb1';
    ctx.beginPath();
    ctx.roundRect(-52, -70, 104, 16, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 8.5px "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SAM FOX SCHOOL', 0, -59.2);

    // Subtle sparkle on glass
    const sparkleAlpha = 0.5 + 0.4 * Math.sin(time * 2.5);
    ctx.fillStyle = `rgba(255, 255, 255, ${sparkleAlpha})`;
    ctx.beginPath();
    ctx.arc(-140, -114, 3, 0, Math.PI * 2);
    ctx.arc(124, -112, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawBackground(ctx, w, h, cameraY, theme, time) {
    const parallax = Math.min(cameraY * 0.35, h * 0.62);
    const groundY = h - 42 + parallax;

    // 1. DISTINCT SKY GRADIENT PER SCENE
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    if (theme === 'blueprint') {
      // Danforth Dorm crisp starry midnight-blue winter sky
      sky.addColorStop(0, '#0a2244');
      sky.addColorStop(0.55, '#143c72');
      sky.addColorStop(1, '#265fa3');
    } else if (theme === 'kawaii') {
      // Sam Fox Pink dreamy pastel winter sky
      sky.addColorStop(0, '#ffb8d1');
      sky.addColorStop(0.48, '#ffdbe8');
      sky.addColorStop(1, '#fff3f7');
    } else {
      // Snowing Brookings Quad warm winter twilight
      sky.addColorStop(0, '#2b3964');
      sky.addColorStop(0.45, '#595885');
      sky.addColorStop(0.78, '#c68a9b');
      sky.addColorStop(1, '#f4d3c5');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // 2. THEME-SPECIFIC SKY DETAILS
    if (theme === 'blueprint') {
      // Subtle drafting grid + crisp winter stars over Danforth Dorm
      ctx.strokeStyle = 'rgba(145, 212, 255, 0.1)';
      ctx.lineWidth = 1;
      const grid = 28;
      const offY = (cameraY * 0.35) % grid;
      for (let gx = 0; gx < w; gx += grid) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = offY; gy < h; gy += grid) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }
      for (let i = 0; i < 16; i++) {
        const sx = ((i * 79 + 22) % (w - 24)) + 12;
        const sy = ((i * 47 + 16) % 190) + 14;
        const a = 0.35 + 0.55 * Math.abs(Math.sin(time * 1.6 + i));
        ctx.fillStyle = `rgba(215, 242, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (theme === 'kawaii') {
      // Fluffy clouds & twinkling pastel stars over Pink Sam Fox
      const drawCloud = (cx, cy, s) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(s, s);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.arc(20, -4, 18, 0, Math.PI * 2);
        ctx.arc(-20, -2, 16, 0, Math.PI * 2);
        ctx.arc(8, -14, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      const drift = (time * 8) % (w + 160);
      drawCloud((drift % (w + 160)) - 80, 90 + parallax * 0.14, 1.0);
      drawCloud(((drift + w * 0.55) % (w + 160)) - 80, 145 + parallax * 0.12, 0.78);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      for (let i = 0; i < 12; i++) {
        const sx = ((i * 97 + 40) % (w - 40)) + 20;
        const sy = ((i * 53 + 25) % 180) + 20;
        const pulse = 0.6 + 0.4 * Math.sin(time * 3 + i);
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(pulse, pulse);
        ctx.beginPath();
        ctx.moveTo(0, -5);
        ctx.lineTo(1.5, -1.5);
        ctx.lineTo(5, 0);
        ctx.lineTo(1.5, 1.5);
        ctx.lineTo(0, 5);
        ctx.lineTo(-1.5, 1.5);
        ctx.lineTo(-5, 0);
        ctx.lineTo(-1.5, -1.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else {
      // Crescent moon & winter stars over Snowing Brookings Quad
      const moonX = w * 0.82;
      const moonY = 82 + parallax * 0.08;
      ctx.save();
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 52);
      moonGlow.addColorStop(0, 'rgba(255, 245, 205, 0.55)');
      moonGlow.addColorStop(1, 'rgba(255, 245, 205, 0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 52, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff6d6';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#33406d';
      ctx.beginPath();
      ctx.arc(moonX + 7, moonY - 5, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      for (let i = 0; i < 18; i++) {
        const sx = ((i * 83 + 31) % (w - 30)) + 15;
        const sy = ((i * 41 + 18) % 210) + 15;
        const a = 0.35 + 0.55 * Math.abs(Math.sin(time * 1.8 + i));
        ctx.fillStyle = `rgba(255, 248, 224, ${a})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 + (i % 2) * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 3. DISTANT SNOWY HILLS & DISTINCT WASHU CAMPUS BUILDING
    if (groundY < h + 240) {
      ctx.fillStyle =
        theme === 'blueprint' ? 'rgba(26, 78, 138, 0.72)' :
        theme === 'kawaii' ? '#ffeef5' : '#d6dce8';
      ctx.beginPath();
      ctx.moveTo(0, groundY + 12);
      ctx.quadraticCurveTo(w * 0.25, groundY - 26, w * 0.5, groundY - 8);
      ctx.quadraticCurveTo(w * 0.78, groundY - 30, w, groundY - 4);
      ctx.lineTo(w, h + 120);
      ctx.lineTo(0, h + 120);
      ctx.closePath();
      ctx.fill();

      // Draw the unique WashU landmark for each mockup!
      if (theme === 'blueprint') {
        drawDanforthDorm(ctx, w / 2, groundY - 4, w, time);
      } else if (theme === 'kawaii') {
        drawSamFoxPink(ctx, w / 2, groundY - 4, w, time);
      } else {
        drawBrookingsHall(ctx, w / 2, groundY - 4, w, time);
      }

      // Flanking snowy pine trees & campus lamps
      const pineFill =
        theme === 'blueprint' ? '#1c5c8f' :
        theme === 'kawaii' ? '#8fd3c7' : '#3d6b5e';
      const pineSnow = theme === 'blueprint' ? '#d9f3ff' : '#ffffff';
      const pineOut = theme === 'blueprint' ? '#8fd3ff' : (theme === 'kawaii' ? '#6e455b' : '#263834');

      drawPineTree(ctx, w * 0.1, groundY + 4, 1.02, pineFill, pineSnow, pineOut);
      drawPineTree(ctx, w * 0.19, groundY + 8, 0.8, pineFill, pineSnow, pineOut);
      drawPineTree(ctx, w * 0.82, groundY + 7, 0.84, pineFill, pineSnow, pineOut);
      drawPineTree(ctx, w * 0.91, groundY + 4, 1.04, pineFill, pineSnow, pineOut);

      const lampGlow = theme === 'blueprint' ? 'rgba(255, 232, 155, 0.45)' : 'rgba(255, 224, 145, 0.55)';
      const lampPole = theme === 'blueprint' ? '#85ceff' : (theme === 'kawaii' ? '#7a5167' : '#373545');
      drawCampusLamp(ctx, w * 0.27, groundY + 6, 0.88, lampGlow, lampPole);
      drawCampusLamp(ctx, w * 0.73, groundY + 6, 0.88, lampGlow, lampPole);

      // Foreground snowy ground
      ctx.fillStyle =
        theme === 'blueprint' ? '#164b84' :
        theme === 'kawaii' ? '#ffffff' : '#f4f7fc';
      ctx.beginPath();
      ctx.moveTo(0, groundY + 2);
      ctx.quadraticCurveTo(w * 0.5, groundY - 10, w, groundY + 2);
      ctx.lineTo(w, h + 140);
      ctx.lineTo(0, h + 140);
      ctx.closePath();
      ctx.fill();

      if (theme === 'blueprint') {
        ctx.strokeStyle = '#9be0ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, groundY + 2);
        ctx.quadraticCurveTo(w * 0.5, groundY - 10, w, groundY + 2);
        ctx.stroke();
      }
    }

    // 4. GENTLE FALLING SNOWFLAKES
    ctx.save();
    for (let i = 0; i < snowflakes.length; i++) {
      const f = snowflakes[i];
      const fy = ((f.y + time * f.speed) % 1.06) * h - 10;
      const fx = ((f.x + Math.sin(time * f.drift + f.phase) * 0.025 + 1) % 1) * w;

      ctx.fillStyle = theme === 'blueprint'
        ? `rgba(218, 246, 255, ${f.alpha})`
        : `rgba(255, 255, 255, ${f.alpha})`;

      ctx.beginPath();
      ctx.arc(fx, fy, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  return {
    drawBackground
  };
})();

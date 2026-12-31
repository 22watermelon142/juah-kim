// Three distinct, cute snowy Washington University in St. Louis (WashU) backgrounds:
// 1) 'storybook' — Snowing Brookings Quad (Brookings Hall twin towers & archway)
// 2) 'blueprint' — Danforth Dorm (Terracotta brick & cream stone gables, wide entry, green gooseneck lamps)
// 3) 'kawaii'    — Sam Fox (Weil Hall glass curtain wall, cantilever, wood WEIL portal, Calder sculpture & glass pavilion)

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

  // Signature South 40 / Danforth Dorm dark-green gooseneck lamppost!
  function drawGreenGooseneckLamp(ctx, x, y, scale, flip) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * (flip || 1), scale);

    // Warm pool of light
    const grad = ctx.createRadialGradient(12, -44, 2, 12, -44, 24);
    grad.addColorStop(0, 'rgba(255, 236, 165, 0.55)');
    grad.addColorStop(1, 'rgba(255, 236, 165, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(12, -44, 24, 0, Math.PI * 2);
    ctx.fill();

    // Dark-teal/green pole & curved gooseneck arm
    ctx.strokeStyle = '#146b5c';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -48);
    ctx.quadraticCurveTo(0, -56, 12, -52);
    ctx.stroke();

    // Green dome shade + snow cap
    ctx.fillStyle = '#187d6b';
    ctx.beginPath();
    ctx.arc(12, -48, 6.5, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(12, -51, 5.5, Math.PI, 0);
    ctx.fill();

    // Glowing bulb underneath
    ctx.fillStyle = '#fff5c2';
    ctx.beginPath();
    ctx.arc(12, -47, 3, 0, Math.PI);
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

    ctx.fillStyle = stoneDark;
    ctx.beginPath();
    ctx.roundRect(-78, -142, 156, 142, 4);
    ctx.fill();
    ctx.stroke();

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

    ctx.fillStyle = limestone;
    ctx.fillRect(-42, -150, 84, 8);
    ctx.strokeRect(-42, -150, 84, 8);
    ctx.fillStyle = snowColor;
    ctx.beginPath();
    ctx.roundRect(-42, -154, 84, 6, 3);
    ctx.fill();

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
  // 2. DANFORTH DORM (Based directly on Danforth House reference photo!)
  // Warm salmon-terracotta brick, cream limestone horizontal bands,
  // prominent pointed gables, stacked white-grid windows, wide entry arch,
  // and dark-green gooseneck lamps!
  // =========================================================================
  function drawDanforthDorm(ctx, cx, groundY, w, time) {
    ctx.save();
    const scale = Math.min(1.14, Math.max(0.68, w / 520));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const brick = '#d68b6b';
    const brickDark = '#bd7254';
    const cream = '#e9dec7';
    const creamShade = '#d9ccb2';
    const roofGrey = '#5b6673';
    const snow = '#ffffff';
    const stroke = '#3b2c2a';
    const winLit = '#ffe9a6';
    const winBlue = '#9bc0d9';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;

    // Pitched grey roof across the 4-story dorm wings + thick snow layer
    ctx.fillStyle = roofGrey;
    ctx.beginPath();
    ctx.moveTo(-228, -138);
    ctx.lineTo(-208, -164);
    ctx.lineTo(208, -164);
    ctx.lineTo(228, -138);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(-220, -138);
    ctx.lineTo(-204, -162);
    ctx.lineTo(204, -162);
    ctx.lineTo(220, -138);
    ctx.quadraticCurveTo(130, -144, 60, -138);
    ctx.quadraticCurveTo(-20, -144, -100, -138);
    ctx.quadraticCurveTo(-165, -144, -220, -138);
    ctx.closePath();
    ctx.fill();

    // Small rooftop vent dormer (visible on left of center gable in photo!)
    ctx.fillStyle = cream;
    ctx.fillRect(-108, -166, 18, 22);
    ctx.strokeRect(-108, -166, 18, 22);
    ctx.fillStyle = roofGrey;
    ctx.beginPath();
    ctx.moveTo(-112, -166);
    ctx.lineTo(-99, -178);
    ctx.lineTo(-86, -166);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Main 4-story warm salmon-brick wings
    ctx.fillStyle = brick;
    ctx.beginPath();
    ctx.roundRect(-220, -138, 440, 138, 3);
    ctx.fill();
    ctx.stroke();

    // Signature cream limestone horizontal spandrel bands across wings
    ctx.fillStyle = cream;
    ctx.fillRect(-220, -138, 440, 26); // top cream band
    ctx.fillRect(-220, -104, 440, 7);
    ctx.fillRect(-220, -70, 440, 7);
    ctx.fillRect(-220, -36, 440, 6);

    // Helper for multi-pane white-mullioned dorm windows!
    const drawMultiPaneWindow = (wx, wy, ww, wh, lit) => {
      ctx.fillStyle = lit ? winLit : winBlue;
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(wx, wy, ww, wh);
      // Grid mullions
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      const cols = ww > 24 ? 3 : 2;
      for (let c = 1; c < cols; c++) {
        ctx.moveTo(wx + (ww / cols) * c, wy);
        ctx.lineTo(wx + (ww / cols) * c, wy + wh);
      }
      ctx.moveTo(wx, wy + wh / 2);
      ctx.lineTo(wx + ww, wy + wh / 2);
      ctx.stroke();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.1;
      ctx.strokeRect(wx, wy, ww, wh);
    };

    // Wing windows (3 upper floors + ground floor)
    const wingCols = [-198, -124, 92, 146, 186];
    const wingRows = [-132, -96, -62, -26];
    wingCols.forEach((wx, ci) => {
      wingRows.forEach((wy, ri) => {
        const isLit = ((ci * 3 + ri) % 3) !== 1;
        const ww = Math.abs(wx) > 170 ? 22 : 28;
        drawMultiPaneWindow(wx, wy, ww, 20, isLit);
      });
    });

    // Left secondary pointed brick gable (visible on left side of Danforth photo!)
    const drawGableBay = (gx, gw, gh, isMain) => {
      const half = gw / 2;
      // Brick gable silhouette
      ctx.fillStyle = isMain ? brick : brickDark;
      ctx.beginPath();
      ctx.moveTo(gx - half, 0);
      ctx.lineTo(gx - half, -gh);
      ctx.lineTo(gx, -gh - (isMain ? 44 : 34));
      ctx.lineTo(gx + half, -gh);
      ctx.lineTo(gx + half, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cream stone limestone trim along gable peak + snow cap!
      ctx.strokeStyle = cream;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(gx - half - 2, -gh);
      ctx.lineTo(gx, -gh - (isMain ? 45 : 35));
      ctx.lineTo(gx + half + 2, -gh);
      ctx.stroke();

      ctx.strokeStyle = snow;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(gx - half - 2, -gh - 2);
      ctx.lineTo(gx, -gh - (isMain ? 48 : 38));
      ctx.lineTo(gx + half + 2, -gh - 2);
      ctx.stroke();

      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.8;

      // Iconic stacked cream precast bay cladding on floors 2-4!
      ctx.fillStyle = cream;
      ctx.fillRect(gx - half + 6, -gh + 4, gw - 12, gh - 46);
      ctx.strokeRect(gx - half + 6, -gh + 4, gw - 12, gh - 46);

      // Subtle stone cornice dividers
      ctx.fillStyle = creamShade;
      ctx.fillRect(gx - half + 6, -gh + 36, gw - 12, 5);
      ctx.fillRect(gx - half + 6, -gh + 70, gw - 12, 5);

      // 3 stacked wide multi-pane dorm window bays!
      const bayRows = [-gh + 12, -gh + 46, -gh + 80];
      bayRows.forEach((by, idx) => {
        const lit = (idx + (isMain ? 0 : 1)) % 2 === 0;
        const innerW = gw - 24;
        drawMultiPaneWindow(gx - innerW / 2, by, innerW, 20, lit);
      });

      // Wide rectangular/flat-arched brick breezeway entrance at ground level (Main Gable)
      if (isMain) {
        ctx.fillStyle = '#332524';
        ctx.beginPath();
        ctx.moveTo(gx - 30, 0);
        ctx.lineTo(gx - 30, -32);
        ctx.quadraticCurveTo(gx, -38, gx + 30, -32);
        ctx.lineTo(gx + 30, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Warm entrance vestibule glow & glass doors inside
        ctx.fillStyle = 'rgba(255, 224, 145, 0.32)';
        ctx.fillRect(gx - 18, -26, 36, 26);
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(gx - 12, -24, 11, 24);
        ctx.strokeRect(gx + 1, -24, 11, 24);
      }
    };

    drawGableBay(-156, 62, 142, false);
    drawGableBay(0, 116, 150, true);

    // Cute green courtyard park bench in front (matching the photo!)
    ctx.fillStyle = '#186b5b';
    ctx.fillRect(-108, -11, 26, 5);
    ctx.fillRect(-108, -5, 26, 3);
    ctx.fillStyle = '#243038';
    ctx.fillRect(-105, -5, 3, 5);
    ctx.fillRect(-88, -5, 3, 5);

    ctx.restore();
  }

  // =========================================================================
  // 3. SAM FOX SCHOOL — WEIL HALL (Based directly on Weil Hall reference photo!)
  // Sleek 3-story glass curtain-wall box, cantilevered right wing,
  // warm wood recessed "WEIL" portal, red-and-black Calder sculpture,
  // and circular curved glass pavilion on the left — in cute snowy pink!
  // =========================================================================
  function drawSamFoxWeil(ctx, cx, groundY, w, time) {
    ctx.save();
    const scale = Math.min(1.14, Math.max(0.68, w / 520));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const stroke = '#5e3d4f';
    const frameSlate = '#80697a';
    const roofPenthouse = '#bfa3b2';
    const woodWarm = '#9c5228';
    const woodDark = '#6e3718';
    const snow = '#ffffff';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;

    // Rooftop mechanical louvered penthouse on upper left (matching Weil Hall photo!)
    ctx.fillStyle = roofPenthouse;
    ctx.beginPath();
    ctx.roundRect(-162, -162, 92, 18, 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(94, 61, 79, 0.35)';
    ctx.lineWidth = 1;
    for (let lx = -156; lx < -74; lx += 6) {
      ctx.beginPath();
      ctx.moveTo(lx, -162);
      ctx.lineTo(lx, -144);
      ctx.stroke();
    }

    // Kemper / Steinberg sawtooth gallery roof peeking on far left (just like photo!)
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.8;
    ctx.fillStyle = '#f2c6d4';
    ctx.fillRect(-230, -82, 54, 82);
    ctx.strokeRect(-230, -82, 54, 82);
    for (let k = 0; k < 3; k++) {
      const kx = -226 + k * 18;
      ctx.fillStyle = '#a8c6d8';
      ctx.beginPath();
      ctx.moveTo(kx, -82);
      ctx.lineTo(kx + 12, -96);
      ctx.lineTo(kx + 16, -82);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Ground-floor recessed lobby on left/center (under the upper glass box)
    ctx.fillStyle = '#ffe9b8';
    ctx.fillRect(-176, -42, 240, 42);
    ctx.strokeRect(-176, -42, 240, 42);

    // Tall signature warm-wood recessed "WEIL" entrance portal!
    ctx.fillStyle = woodWarm;
    ctx.fillRect(64, -74, 48, 74);
    ctx.strokeRect(64, -74, 48, 74);
    ctx.fillStyle = woodDark;
    ctx.fillRect(72, -38, 32, 38); // entry doors
    ctx.fillStyle = '#fff3d6';
    ctx.font = 'bold 8px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WEIL', 88, -50);

    // Cantilever overhang shadow on the right of WEIL entrance!
    ctx.fillStyle = 'rgba(72, 46, 62, 0.35)';
    ctx.fillRect(112, -62, 90, 10);

    // Main 3-Story All-Glass Curtain-Wall Volume (spanning left + cantilevered right!)
    // Warm golden glowing studio interior gradient!
    const glassGrad = ctx.createLinearGradient(0, -144, 0, -40);
    glassGrad.addColorStop(0, '#c8dceb');    // frosted translucent top band
    glassGrad.addColorStop(0.32, '#e2e6ec');
    glassGrad.addColorStop(0.36, '#ffe596'); // glowing 2nd & 3rd floor studios!
    glassGrad.addColorStop(1, '#ffd478');

    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    // Main left-to-center glass body + cantilevered right wing (floating at y = -62!)
    ctx.moveTo(-176, -42);
    ctx.lineTo(-176, -144);
    ctx.lineTo(202, -144);
    ctx.lineTo(202, -62);
    ctx.lineTo(112, -62);
    ctx.lineTo(112, -74);
    ctx.lineTo(64, -74);
    ctx.lineTo(64, -42);
    ctx.closePath();
    ctx.fill();

    // Glowing studio ceiling strip lights inside the glass (iconic Weil Hall look!)
    ctx.strokeStyle = 'rgba(255, 252, 232, 0.85)';
    ctx.lineWidth = 2;
    for (let sx = -160; sx <= 186; sx += 26) {
      ctx.beginPath();
      ctx.moveTo(sx, -104);
      ctx.lineTo(sx + 10, -104);
      ctx.stroke();
      if (sx < 56) {
        ctx.beginPath();
        ctx.moveTo(sx, -72);
        ctx.lineTo(sx + 10, -72);
        ctx.stroke();
      }
    }

    // Crisp glass curtain-wall vertical & horizontal mullions
    ctx.strokeStyle = frameSlate;
    ctx.lineWidth = 1.25;
    for (let mx = -176; mx <= 202; mx += 18) {
      const bottomY = mx > 112 ? -62 : (mx >= 64 ? -74 : -42);
      ctx.beginPath();
      ctx.moveTo(mx, -144);
      ctx.lineTo(mx, bottomY);
      ctx.stroke();
    }
    // Horizontal floor slab lines
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-176, -108);
    ctx.lineTo(202, -108);
    ctx.moveTo(-176, -74);
    ctx.lineTo(202, -74);
    ctx.stroke();

    // Outer crisp building border
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-176, -42);
    ctx.lineTo(-176, -144);
    ctx.lineTo(202, -144);
    ctx.lineTo(202, -62);
    ctx.lineTo(112, -62);
    ctx.lineTo(112, -74);
    ctx.lineTo(64, -74);
    ctx.lineTo(64, -42);
    ctx.closePath();
    ctx.stroke();

    // Cute thick snow blanket along the flat Weil Hall roof!
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.roundRect(-180, -150, 386, 9, 4.5);
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Iconic RED-AND-BLACK Calder Sculpture in front of WEIL entrance!
    ctx.save();
    ctx.translate(78, 0);
    // Red pyramid base
    ctx.fillStyle = '#e52b2b';
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.lineTo(-3, -24);
    ctx.lineTo(14, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3b1822';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    // Black sculptural Calder mobile fins!
    ctx.fillStyle = '#1d1b22';
    ctx.beginPath();
    ctx.ellipse(-10, -28, 3.5, 9, -0.35, 0, Math.PI * 2);
    ctx.ellipse(5, -31, 4, 10, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1d1b22';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-3, -23);
    ctx.lineTo(-10, -28);
    ctx.moveTo(-3, -23);
    ctx.lineTo(5, -31);
    ctx.stroke();
    ctx.restore();

    // Iconic Circular Curved Glass Pavilion (Dan Graham pavilion!) on the front-left lawn!
    ctx.save();
    ctx.translate(-145, 2);
    // Back translucent curved glass wall
    ctx.fillStyle = 'rgba(180, 232, 238, 0.42)';
    ctx.beginPath();
    ctx.roundRect(-58, -44, 116, 44, [24, 24, 12, 12]);
    ctx.fill();
    // Curved glass rim & vertical glass seams
    ctx.strokeStyle = '#5c7e8c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, -42, 58, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 58, 8, 0, 0, Math.PI);
    ctx.stroke();
    for (let gx = -46; gx <= 46; gx += 23) {
      ctx.beginPath();
      ctx.moveTo(gx, -42);
      ctx.lineTo(gx, 0);
      ctx.stroke();
    }
    // Delicate snow rim on top of curved glass pavilion
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -44, 56, 6, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    ctx.restore();

    // Subtle sparkle on Weil Hall glass
    const sparkleAlpha = 0.5 + 0.4 * Math.sin(time * 2.5);
    ctx.fillStyle = `rgba(255, 255, 255, ${sparkleAlpha})`;
    ctx.beginPath();
    ctx.arc(-110, -124, 3, 0, Math.PI * 2);
    ctx.arc(146, -120, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawBackground(ctx, w, h, cameraY, theme, time) {
    const parallax = Math.min(cameraY * 0.35, h * 0.62);
    const groundY = h - 42 + parallax;

    // 1. DISTINCT SKY GRADIENT PER SCENE
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    if (theme === 'blueprint') {
      // Danforth Dorm crisp snowy winter sky (deep cobalt to bright winter blue)
      sky.addColorStop(0, '#0d2b57');
      sky.addColorStop(0.55, '#1e508f');
      sky.addColorStop(1, '#4c86c4');
    } else if (theme === 'kawaii') {
      // Sam Fox dreamy pastel pink snowy sky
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
      // Subtle drafting grid + crisp winter clouds/stars over Danforth Dorm
      ctx.strokeStyle = 'rgba(180, 226, 255, 0.08)';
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
      for (let i = 0; i < 14; i++) {
        const sx = ((i * 79 + 22) % (w - 24)) + 12;
        const sy = ((i * 47 + 16) % 180) + 14;
        const a = 0.35 + 0.5 * Math.abs(Math.sin(time * 1.6 + i));
        ctx.fillStyle = `rgba(225, 245, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (theme === 'kawaii') {
      // Fluffy clouds & twinkling pastel stars over Sam Fox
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
        theme === 'blueprint' ? '#c8dff2' :
        theme === 'kawaii' ? '#ffeef5' : '#d6dce8';
      ctx.beginPath();
      ctx.moveTo(0, groundY + 12);
      ctx.quadraticCurveTo(w * 0.25, groundY - 26, w * 0.5, groundY - 8);
      ctx.quadraticCurveTo(w * 0.78, groundY - 30, w, groundY - 4);
      ctx.lineTo(w, h + 120);
      ctx.lineTo(0, h + 120);
      ctx.closePath();
      ctx.fill();

      // Draw each unique WashU landmark!
      if (theme === 'blueprint') {
        drawDanforthDorm(ctx, w / 2, groundY - 4, w, time);
        // Signature green gooseneck lampposts on the Danforth Dorm walkway!
        drawGreenGooseneckLamp(ctx, w * 0.16, groundY + 6, 0.95, 1);
        drawGreenGooseneckLamp(ctx, w * 0.84, groundY + 6, 0.95, -1);
      } else if (theme === 'kawaii') {
        drawSamFoxWeil(ctx, w / 2, groundY - 4, w, time);
        // Clean modern lamp posts flanking Weil Hall
        drawCampusLamp(ctx, w * 0.83, groundY + 5, 0.9, 'rgba(255, 232, 160, 0.55)', '#5c3c4c');
      } else {
        drawBrookingsHall(ctx, w / 2, groundY - 4, w, time);
        drawPineTree(ctx, w * 0.1, groundY + 4, 1.02, '#3d6b5e', '#ffffff', '#263834');
        drawPineTree(ctx, w * 0.19, groundY + 8, 0.8, '#3d6b5e', '#ffffff', '#263834');
        drawPineTree(ctx, w * 0.82, groundY + 7, 0.84, '#3d6b5e', '#ffffff', '#263834');
        drawPineTree(ctx, w * 0.91, groundY + 4, 1.04, '#3d6b5e', '#ffffff', '#263834');
        drawCampusLamp(ctx, w * 0.27, groundY + 6, 0.88, 'rgba(255, 224, 145, 0.55)', '#373545');
        drawCampusLamp(ctx, w * 0.73, groundY + 6, 0.88, 'rgba(255, 224, 145, 0.55)', '#373545');
      }

      // Foreground snowy ground
      ctx.fillStyle =
        theme === 'blueprint' ? '#eef6fc' :
        theme === 'kawaii' ? '#ffffff' : '#f4f7fc';
      ctx.beginPath();
      ctx.moveTo(0, groundY + 2);
      ctx.quadraticCurveTo(w * 0.5, groundY - 10, w, groundY + 2);
      ctx.lineTo(w, h + 140);
      ctx.lineTo(0, h + 140);
      ctx.closePath();
      ctx.fill();
    }

    // 4. GENTLE FALLING SNOWFLAKES
    ctx.save();
    for (let i = 0; i < snowflakes.length; i++) {
      const f = snowflakes[i];
      const fy = ((f.y + time * f.speed) % 1.06) * h - 10;
      const fx = ((f.x + Math.sin(time * f.drift + f.phase) * 0.025 + 1) % 1) * w;

      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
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

// Seven distinct, cute snowy Washington University in St. Louis (WashU) campus buildings (~75% canvas height):
// 1) 'sam-fox'        — Sam Fox (Givens Hall: neoclassical limestone facade, pilasters, tall studio windows, pink snow)
// 2) 'hillman'        — Hillman Hall (Twin red-stone corner towers + sweeping curved dark-glass center pavilion)
// 3) 'brookings'      — Brookings Quad (Brookings Hall twin crenellated towers & central gothic archway)
// 4) 'olin'           — Olin Library (Waffle-grid concrete upper facade, glowing octagonal skylight, George Washington statue)
// 5) 'duc'            — DUC (Danforth University Center: collegiate gothic stone, triple arched cloister, chimney & gables)
// 6) 'bd'             — BD (Bear's Den / South 40: glowing cafe storefronts, green awnings, string fairy lights & trees)
// 7) 'danforth'       — Danforth House (Salmon brick & cream stone gabled dorm, wide entry arch, green gooseneck lamps)

window.ArchBackgrounds = (function () {
  const snowflakes = [];

  function initSnow(count) {
    snowflakes.length = 0;
    for (let i = 0; i < count; i++) {
      snowflakes.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.5 + Math.random() * 3.1,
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

  function drawGreenGooseneckLamp(ctx, x, y, scale, flip) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * (flip || 1), scale);

    const grad = ctx.createRadialGradient(12, -44, 2, 12, -44, 24);
    grad.addColorStop(0, 'rgba(255, 236, 165, 0.55)');
    grad.addColorStop(1, 'rgba(255, 236, 165, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(12, -44, 24, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#146b5c';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -48);
    ctx.quadraticCurveTo(0, -56, 12, -52);
    ctx.stroke();

    ctx.fillStyle = '#187d6b';
    ctx.beginPath();
    ctx.arc(12, -48, 6.5, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(12, -51, 5.5, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = '#fff5c2';
    ctx.beginPath();
    ctx.arc(12, -47, 3, 0, Math.PI);
    ctx.fill();
    ctx.restore();
  }

  // =========================================================================
  // LEVEL 1: SAM FOX (Givens Hall — the neoclassical limestone building on the right!)
  // =========================================================================
  function drawSamFoxGivens(ctx, cx, groundY, w, h, time) {
    ctx.save();
    const scale = Math.min((h * 0.74) / 168, Math.max(1.0, w / 250));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const limestone = '#ebe1d0';
    const stoneTrim = '#d9ccb6';
    const stoneDark = '#c2b299';
    const winGlow = '#ffe9a8';
    const winFrame = '#4e4249';
    const stroke = '#59424f';
    const snow = '#ffffff';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.9;

    // Main Beaux-Arts Indiana Limestone block
    ctx.fillStyle = limestone;
    ctx.beginPath();
    ctx.roundRect(-218, -148, 436, 148, 3);
    ctx.fill();
    ctx.stroke();

    // Central raised classical pediment parapet
    ctx.fillStyle = stoneTrim;
    ctx.beginPath();
    ctx.moveTo(-64, -148);
    ctx.lineTo(-48, -162);
    ctx.lineTo(48, -162);
    ctx.lineTo(64, -148);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Heavy neoclassical stone cornice & frieze along top
    ctx.fillStyle = stoneTrim;
    ctx.fillRect(-224, -152, 448, 10);
    ctx.strokeRect(-224, -152, 448, 10);

    // Thick snowy blanket along top cornice & pediment!
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.roundRect(-226, -158, 452, 8, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-54, -156);
    ctx.lineTo(-48, -166);
    ctx.lineTo(48, -166);
    ctx.lineTo(54, -156);
    ctx.closePath();
    ctx.fill();

    // Rusticated ground-floor base ledge
    ctx.fillStyle = stoneDark;
    ctx.fillRect(-218, -32, 436, 32);
    ctx.strokeRect(-218, -32, 436, 32);
    ctx.fillStyle = stoneTrim;
    ctx.fillRect(-221, -36, 442, 6);
    ctx.strokeRect(-221, -36, 442, 6);

    // Tall vertical classical pilasters dividing the bays (signature Givens Hall rhythm!)
    const pilasterXs = [-206, -166, -126, -86, -46, 46, 86, 126, 166, 206];
    pilasterXs.forEach((px) => {
      ctx.fillStyle = stoneTrim;
      ctx.fillRect(px - 6, -142, 12, 106);
      ctx.strokeRect(px - 6, -142, 12, 106);
      // Decorative capital block at top
      ctx.fillStyle = stoneDark;
      ctx.fillRect(px - 8, -142, 16, 6);
    });

    // Tall 2-story architecture studio windows between pilasters (glowing warmly!)
    const bayXs = [-186, -146, -106, -66, 66, 106, 146, 186];
    bayXs.forEach((bx, idx) => {
      const warm = 0.88 + Math.sin(time * 1.4 + idx) * 0.08;
      ctx.save();
      ctx.globalAlpha = warm;

      // Upper studio window (tall dark-framed grid)
      ctx.fillStyle = winGlow;
      ctx.fillRect(bx - 11, -130, 22, 42);
      ctx.strokeStyle = winFrame;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(bx - 11, -130, 22, 42);
      ctx.beginPath();
      ctx.moveTo(bx, -130);
      ctx.lineTo(bx, -88);
      ctx.moveTo(bx - 11, -109);
      ctx.lineTo(bx + 11, -109);
      ctx.stroke();

      // Lower studio window
      ctx.fillRect(bx - 11, -78, 22, 34);
      ctx.strokeRect(bx - 11, -78, 22, 34);
      ctx.beginPath();
      ctx.moveTo(bx, -78);
      ctx.lineTo(bx, -44);
      ctx.moveTo(bx - 11, -61);
      ctx.lineTo(bx + 11, -61);
      ctx.stroke();

      // Ground-floor basement studio window
      ctx.fillStyle = '#ffd98a';
      ctx.fillRect(bx - 10, -24, 20, 18);
      ctx.strokeRect(bx - 10, -24, 20, 18);
      ctx.restore();
    });

    // Iconic Center Arched Window & Formal Classical Portal!
    ctx.fillStyle = stoneTrim;
    ctx.fillRect(-38, -142, 76, 142);
    ctx.strokeRect(-38, -142, 76, 142);

    // Tall Palladian arched window above entrance
    ctx.fillStyle = winGlow;
    ctx.beginPath();
    ctx.moveTo(-14, -68);
    ctx.lineTo(-14, -116);
    ctx.arc(0, -116, 14, Math.PI, 0);
    ctx.lineTo(14, -68);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = winFrame;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -130);
    ctx.lineTo(0, -68);
    ctx.moveTo(-14, -100);
    ctx.lineTo(14, -100);
    ctx.stroke();

    // Recessed stone doorway at base
    ctx.fillStyle = '#47363e';
    ctx.fillRect(-16, -42, 32, 42);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(-16, -42, 32, 42);

    // Subtle engraved frieze label
    ctx.fillStyle = '#6b535e';
    ctx.font = 'bold 6.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SAM FOX · GIVENS', 0, -145);

    ctx.restore();
  }

  // =========================================================================
  // LEVEL 2: HILLMAN HALL (Twin stone corner towers + sweeping curved glass center!)
  // =========================================================================
  function drawHillmanHall(ctx, cx, groundY, w, h, time) {
    ctx.save();
    const scale = Math.min((h * 0.74) / 172, Math.max(1.0, w / 255));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const stone = '#9c7d78';
    const limestone = '#e5dfd5';
    const glassDark = '#2a4a5e';
    const glassGlow = '#a9dcf0';
    const stroke = '#2c2f3b';
    const snow = '#ffffff';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;

    // Sweeping curved 2-story dark glass back wing connecting the two towers
    const glassGrad = ctx.createLinearGradient(0, -124, 0, 0);
    glassGrad.addColorStop(0, '#3a627a');
    glassGrad.addColorStop(0.55, '#598aa3');
    glassGrad.addColorStop(1, '#ffe5a3'); // warm interior glow at ground floor!

    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.moveTo(-148, 0);
    ctx.lineTo(-148, -122);
    ctx.quadraticCurveTo(0, -132, 148, -110);
    ctx.lineTo(148, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Vertical dark-glass curtain wall mullions on back wing
    ctx.strokeStyle = 'rgba(22, 34, 46, 0.6)';
    ctx.lineWidth = 1.2;
    for (let gx = -134; gx <= 134; gx += 16) {
      ctx.beginPath();
      ctx.moveTo(gx, -120);
      ctx.lineTo(gx, 0);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-148, -62);
    ctx.lineTo(148, -62);
    ctx.stroke();

    // Prominent Forward Curved Glass Rotunda Pavilion in the center (signature Hillman!)
    const rotGrad = ctx.createLinearGradient(0, -104, 0, 0);
    rotGrad.addColorStop(0, '#2e5168');
    rotGrad.addColorStop(0.6, '#487994');
    rotGrad.addColorStop(1, '#ffd98a');
    ctx.fillStyle = rotGrad;
    ctx.beginPath();
    ctx.moveTo(-78, 0);
    ctx.lineTo(-78, -96);
    ctx.quadraticCurveTo(0, -114, 78, -96);
    ctx.lineTo(78, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Signature vertical white/limestone fins on the curved glass rotunda!
    const finXs = [-66, -44, -22, 0, 22, 44, 66];
    finXs.forEach((fx) => {
      ctx.fillStyle = limestone;
      ctx.fillRect(fx - 2.5, -102, 5, 102);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.strokeRect(fx - 2.5, -102, 5, 102);
    });

    // Snow cap on curved glass roof
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(-80, -96);
    ctx.quadraticCurveTo(0, -116, 80, -96);
    ctx.quadraticCurveTo(0, -107, -80, -96);
    ctx.closePath();
    ctx.fill();

    // Iconic Twin Stone Corner Towers (left & right!)
    const drawHillmanTower = (tx, flip) => {
      ctx.save();
      ctx.translate(tx, 0);
      ctx.scale(flip, 1);

      // Main stone tower body
      ctx.fillStyle = stone;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-38, -162, 76, 162, 3);
      ctx.fill();
      ctx.stroke();

      // Limestone vertical bay frame on outer corner
      ctx.fillStyle = limestone;
      ctx.fillRect(-32, -162, 30, 162);
      ctx.strokeRect(-32, -162, 30, 162);

      // Crenellated limestone top ridges (just like photo!)
      for (let c = -30; c <= -6; c += 8) {
        ctx.fillStyle = limestone;
        ctx.fillRect(c, -170, 5, 9);
        ctx.strokeRect(c, -170, 5, 9);
      }

      // Snow cap on tower roof
      ctx.fillStyle = snow;
      ctx.beginPath();
      ctx.roundRect(-40, -166, 80, 7, 3.5);
      ctx.fill();

      // Tall narrow slit windows in limestone bay (3 floors)
      const wYs = [-142, -96, -46];
      wYs.forEach((wy) => {
        ctx.fillStyle = '#ffe9a6';
        for (let wx = -28; wx <= -10; wx += 9) {
          ctx.fillRect(wx, wy, 5.5, 24);
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 1.1;
          ctx.strokeRect(wx, wy, 5.5, 24);
        }
        // Accent window on stone side
        ctx.fillStyle = glassGlow;
        ctx.fillRect(10, wy + 2, 12, 20);
        ctx.strokeRect(10, wy + 2, 12, 20);
      });

      ctx.restore();
    };

    drawHillmanTower(-172, 1);
    drawHillmanTower(172, -1);

    ctx.restore();
  }

  // =========================================================================
  // LEVEL 3: BROOKINGS QUAD (Brookings Hall twin crenellated towers & archway)
  // =========================================================================
  function drawBrookingsHall(ctx, cx, groundY, w, h, time) {
    ctx.save();
    const scale = Math.min((h * 0.75) / 212, Math.max(1.0, w / 230));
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
  // LEVEL 4: OLIN LIBRARY (Waffle-grid facade, octagonal skylight, George Washington statue!)
  // =========================================================================
  function drawOlinLibrary(ctx, cx, groundY, w, h, time) {
    ctx.save();
    const scale = Math.min((h * 0.74) / 168, Math.max(1.0, w / 260));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const concrete = '#c9c2b8';
    const concreteDark = '#9e978e';
    const canopy = '#5a5f66';
    const warmGlow = '#ffd978';
    const stroke = '#2d2d36';
    const snow = '#ffffff';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.9;

    // Signature Octagonal Glowing Rooftop Skylight Lantern (slightly right of center, just like photo!)
    ctx.save();
    ctx.translate(64, -124);
    ctx.fillStyle = '#ffe58f';
    ctx.beginPath();
    ctx.roundRect(-30, -28, 60, 28, 2);
    ctx.fill();
    ctx.stroke();
    // Skylight window vertical bars
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.3;
    for (let sx = -18; sx <= 18; sx += 12) {
      ctx.beginPath();
      ctx.moveTo(sx, -28);
      ctx.lineTo(sx, 0);
      ctx.stroke();
    }
    // Flared octagonal roof cap + snow
    ctx.fillStyle = '#4f545c';
    ctx.beginPath();
    ctx.moveTo(-38, -26);
    ctx.lineTo(-26, -38);
    ctx.lineTo(26, -38);
    ctx.lineTo(38, -26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(-32, -29);
    ctx.lineTo(-25, -39);
    ctx.lineTo(25, -39);
    ctx.lineTo(32, -29);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Ground-floor wide glass arcade glowing warmly
    ctx.fillStyle = warmGlow;
    ctx.fillRect(-218, -56, 436, 56);
    ctx.strokeRect(-218, -56, 436, 56);

    // Interior bookshelves / warm study glow lines
    ctx.strokeStyle = 'rgba(130, 90, 45, 0.35)';
    ctx.lineWidth = 1.4;
    for (let gx = -200; gx <= 200; gx += 20) {
      ctx.beginPath();
      ctx.moveTo(gx, -56);
      ctx.lineTo(gx, 0);
      ctx.stroke();
    }

    // Long flat overhanging entrance canopy
    ctx.fillStyle = canopy;
    ctx.fillRect(-228, -62, 456, 8);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(-228, -62, 456, 8);
    // Snow on canopy lip
    ctx.fillStyle = snow;
    ctx.fillRect(-226, -65, 452, 4);

    // Clearstory glass band between canopy and waffle upper facade
    ctx.fillStyle = '#ffeaa0';
    ctx.fillRect(-204, -76, 408, 14);
    ctx.strokeRect(-204, -76, 408, 14);

    // Iconic Mid-Century Modern Precast Concrete Waffle-Grid Upper Facade!
    ctx.fillStyle = warmGlow;
    ctx.fillRect(-216, -124, 432, 48);

    // Deep concrete waffle grid cells!
    ctx.strokeStyle = concrete;
    ctx.lineWidth = 4;
    for (let wx = -216; wx <= 216; wx += 14) {
      ctx.beginPath();
      ctx.moveTo(wx, -124);
      ctx.lineTo(wx, -76);
      ctx.stroke();
    }
    for (let wy = -124; wy <= -76; wy += 12) {
      ctx.beginPath();
      ctx.moveTo(-216, wy);
      ctx.lineTo(216, wy);
      ctx.stroke();
    }

    // Outer concrete waffle frame
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.strokeRect(-216, -124, 432, 48);

    // Solid stone plaque: "JOHN M. OLIN LIBRARY" (right of center, under skylight!)
    ctx.fillStyle = concrete;
    ctx.fillRect(34, -122, 60, 44);
    ctx.strokeStyle = concreteDark;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(34, -122, 60, 44);
    ctx.fillStyle = '#5c5750';
    ctx.font = 'bold 6.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('JOHN M. OLIN', 64, -104);
    ctx.fillText('LIBRARY', 64, -95);

    // Thick snow blanket on top of Olin Library roof!
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.roundRect(-220, -130, 440, 8, 4);
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Iconic George Washington Bronze Statue on Circular Stone Plaza Pedestal in front!
    ctx.save();
    ctx.translate(10, 4);
    // Low circular stone planter wall
    ctx.fillStyle = '#8f5d52';
    ctx.beginPath();
    ctx.roundRect(-52, -12, 104, 14, 6);
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Snow-dusted planter top
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.ellipse(0, -12, 50, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Red-granite statue pedestal
    ctx.fillStyle = '#6e3f3a';
    ctx.fillRect(-13, -44, 26, 32);
    ctx.strokeRect(-13, -44, 26, 32);
    // Bronze George Washington silhouette
    ctx.fillStyle = '#332924';
    ctx.beginPath();
    ctx.roundRect(-8, -72, 16, 28, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -78, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  // =========================================================================
  // LEVEL 5: DUC (Danforth University Center — Collegiate Gothic stone, triple arches, chimney!)
  // =========================================================================
  function drawDUC(ctx, cx, groundY, w, h, time) {
    ctx.save();
    const scale = Math.min((h * 0.74) / 184, Math.max(1.0, w / 250));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const stone = '#9c6e63';
    const stoneDark = '#82584f';
    const limestone = '#efe6d8';
    const roofSlate = '#44505e';
    const winGlow = '#ffe294';
    const stroke = '#362624';
    const snow = '#ffffff';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;

    // White octagonal cupola lantern on the far right (visible in DUC photo!)
    ctx.fillStyle = limestone;
    ctx.fillRect(156, -152, 22, 30);
    ctx.strokeRect(156, -152, 22, 30);
    ctx.fillStyle = winGlow;
    ctx.fillRect(161, -146, 12, 14);
    ctx.fillStyle = roofSlate;
    ctx.beginPath();
    ctx.arc(167, -152, 11, Math.PI, 0);
    ctx.fill();
    ctx.stroke();

    // Tall signature terracotta-brick chimney rising above the DUC roof!
    ctx.fillStyle = '#c46c44';
    ctx.fillRect(8, -172, 24, 52);
    ctx.strokeRect(8, -172, 24, 52);
    ctx.fillStyle = limestone;
    ctx.fillRect(5, -175, 30, 6);
    ctx.strokeRect(5, -175, 30, 6);
    ctx.fillStyle = snow;
    ctx.fillRect(6, -179, 28, 4);

    // Steep pitched slate roof + snow blanket across main DUC hall
    ctx.fillStyle = roofSlate;
    ctx.beginPath();
    ctx.moveTo(-195, -114);
    ctx.lineTo(-165, -154);
    ctx.lineTo(185, -154);
    ctx.lineTo(205, -114);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(-188, -114);
    ctx.lineTo(-162, -152);
    ctx.lineTo(182, -152);
    ctx.lineTo(198, -114);
    ctx.quadraticCurveTo(80, -122, 0, -114);
    ctx.quadraticCurveTo(-90, -122, -188, -114);
    ctx.closePath();
    ctx.fill();

    // Main Missouri Red-Granite DUC Wall
    ctx.fillStyle = stone;
    ctx.beginPath();
    ctx.roundRect(-195, -114, 390, 114, 3);
    ctx.fill();
    ctx.stroke();

    // Prominent Left Pointed Limestone-Trimmed Gable (foreground of DUC photo!)
    ctx.fillStyle = stoneDark;
    ctx.beginPath();
    ctx.moveTo(-198, 0);
    ctx.lineTo(-198, -114);
    ctx.lineTo(-142, -174);
    ctx.lineTo(-86, -114);
    ctx.lineTo(-86, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Limestone coping & snow on left gable
    ctx.strokeStyle = limestone;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-200, -114);
    ctx.lineTo(-142, -175);
    ctx.lineTo(-84, -114);
    ctx.stroke();
    ctx.strokeStyle = snow;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-200, -117);
    ctx.lineTo(-142, -178);
    ctx.lineTo(-84, -117);
    ctx.stroke();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.8;

    // Oval medallion window in left gable + ribbon window below
    ctx.fillStyle = winGlow;
    ctx.beginPath();
    ctx.ellipse(-142, -134, 8, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillRect(-182, -104, 80, 22);
    ctx.strokeStyle = limestone;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-182, -104, 80, 22);

    // Second pointed gable on right side
    ctx.fillStyle = stoneDark;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(64, 0);
    ctx.lineTo(64, -114);
    ctx.lineTo(106, -154);
    ctx.lineTo(148, -114);
    ctx.lineTo(148, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = snow;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(62, -115);
    ctx.lineTo(106, -156);
    ctx.lineTo(150, -115);
    ctx.stroke();

    // Signature Triple Arched Stone Cloister Arcade along the ground floor!
    const archXs = [-52, -4, 44];
    archXs.forEach((ax) => {
      ctx.fillStyle = '#332422';
      ctx.beginPath();
      ctx.moveTo(ax - 17, 0);
      ctx.lineTo(ax - 17, -28);
      ctx.arc(ax, -28, 17, Math.PI, 0);
      ctx.lineTo(ax + 17, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = limestone;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Warm cloister light
      ctx.fillStyle = 'rgba(255, 220, 140, 0.32)';
      ctx.fillRect(ax - 12, -32, 24, 32);
    });

    // Long horizontal 2nd-floor gothic mullion window above the arches
    ctx.fillStyle = winGlow;
    ctx.fillRect(-74, -96, 86, 26);
    ctx.strokeStyle = limestone;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-74, -96, 86, 26);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.2;
    for (let mx = -60; mx < 10; mx += 14) {
      ctx.beginPath();
      ctx.moveTo(mx, -96);
      ctx.lineTo(mx, -70);
      ctx.stroke();
    }

    // Projecting Limestone Oriel Bay Window (signature detail in DUC photo!)
    ctx.fillStyle = limestone;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(12, -108);
    ctx.lineTo(36, -108);
    ctx.lineTo(36, -64);
    ctx.lineTo(24, -52);
    ctx.lineTo(12, -64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = winGlow;
    ctx.fillRect(16, -98, 16, 24);
    ctx.strokeRect(16, -98, 16, 24);

    // Right wing windows & arched entrance
    ctx.fillStyle = winGlow;
    ctx.fillRect(82, -96, 48, 22);
    ctx.strokeRect(82, -96, 48, 22);
    ctx.fillStyle = '#332422';
    ctx.beginPath();
    ctx.moveTo(92, 0);
    ctx.lineTo(92, -32);
    ctx.arc(106, -32, 14, Math.PI, 0);
    ctx.lineTo(120, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = limestone;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();
  }

  // =========================================================================
  // LEVEL 6: BD (Bear's Den / South 40 — glowing cafe storefronts, green awnings, string lights!)
  // =========================================================================
  function drawBearsDen(ctx, cx, groundY, w, h, time) {
    ctx.save();
    const scale = Math.min((h * 0.74) / 172, Math.max(1.0, w / 250));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const upperWall = '#e3d9d2';
    const brickAccent = '#b8857a';
    const trimWhite = '#f5f0ea';
    const awningGreen = '#1d6b57';
    const cafeRed = '#9e3b38';
    const winWarm = '#ffe18c';
    const stroke = '#33282e';
    const snow = '#ffffff';

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.9;

    // Multi-story South 40 Center building above Bear's Den
    ctx.fillStyle = upperWall;
    ctx.beginPath();
    ctx.roundRect(-218, -162, 436, 162, 3);
    ctx.fill();
    ctx.stroke();

    // Brick vertical center & side accent piers
    ctx.fillStyle = brickAccent;
    ctx.fillRect(-108, -162, 92, 108);
    ctx.fillRect(68, -162, 86, 108);
    ctx.strokeRect(-108, -162, 92, 108);
    ctx.strokeRect(68, -162, 86, 108);

    // Snow blanket along roofline
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.roundRect(-222, -168, 444, 9, 4.5);
    ctx.fill();
    ctx.stroke();

    // Upper residential/common windows (2 floors above BD)
    const uCols = [-194, -154, -92, -48, 8, 42, 84, 122, 170];
    const uRows = [-148, -110];
    uCols.forEach((wx, ci) => {
      uRows.forEach((wy, ri) => {
        const lit = (ci + ri) % 3 !== 0;
        ctx.fillStyle = lit ? winWarm : '#8aa2b8';
        ctx.fillRect(wx, wy, 24, 24);
        ctx.strokeStyle = trimWhite;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(wx, wy, 24, 24);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(wx + 12, wy);
        ctx.lineTo(wx + 12, wy + 24);
        ctx.moveTo(wx, wy + 12);
        ctx.lineTo(wx + 24, wy + 12);
        ctx.stroke();
      });
    });

    // Horizontal stone cornice separating upper floors from Bear's Den ground-floor dining hall
    ctx.fillStyle = trimWhite;
    ctx.fillRect(-220, -76, 440, 8);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-220, -76, 440, 8);

    // Ground-floor Bear's Den glowing glass dining storefronts!
    ctx.fillStyle = '#ffe596';
    ctx.fillRect(-212, -68, 424, 68);
    ctx.strokeRect(-212, -68, 424, 68);

    // Red-framed cozy BD cafe entrance bay in center-left (just like photo!)
    ctx.fillStyle = cafeRed;
    ctx.fillRect(-102, -68, 82, 68);
    ctx.strokeRect(-102, -68, 82, 68);
    ctx.fillStyle = '#fff0b3';
    ctx.fillRect(-94, -56, 66, 56);
    ctx.strokeStyle = cafeRed;
    ctx.lineWidth = 2;
    ctx.strokeRect(-94, -56, 66, 56);

    // Storefront window panes across BD
    ctx.strokeStyle = '#524448';
    ctx.lineWidth = 1.6;
    for (let sx = -190; sx <= 190; sx += 28) {
      ctx.beginPath();
      ctx.moveTo(sx, -68);
      ctx.lineTo(sx, 0);
      ctx.stroke();
    }

    // Signature Green Fabric Awnings over BD windows (with cute snow rims!)
    const drawAwning = (ax, aw) => {
      ctx.fillStyle = awningGreen;
      ctx.beginPath();
      ctx.moveTo(ax, -72);
      ctx.lineTo(ax + aw, -72);
      ctx.lineTo(ax + aw + 6, -56);
      ctx.lineTo(ax - 6, -56);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = snow;
      ctx.fillRect(ax, -74, aw, 4);
    };
    drawAwning(-196, 76);
    drawAwning(12, 78);
    drawAwning(118, 76);

    // Small "BEAR'S DEN" sign above entrance
    ctx.fillStyle = '#2b2024';
    ctx.beginPath();
    ctx.roundRect(-84, -74, 48, 12, 3);
    ctx.fill();
    ctx.fillStyle = '#ffe599';
    ctx.font = 'bold 6.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText("BEAR'S DEN", -60, -65.5);

    // Festive Glowing Courtyard String Lights crisscrossing in front of BD!
    const drawStringLights = (x1, y1, x2, y2, sag) => {
      ctx.strokeStyle = 'rgba(45, 36, 42, 0.7)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + sag, x2, y2);
      ctx.stroke();

      const bulbs = 11;
      for (let i = 1; i < bulbs; i++) {
        const u = i / bulbs;
        const bx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
        const by = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * ((y1 + y2) / 2 + sag) + u * u * y2;
        const glow = 0.75 + 0.25 * Math.sin(time * 3 + i * 0.9);
        ctx.fillStyle = `rgba(255, 240, 175, ${glow})`;
        ctx.beginPath();
        ctx.arc(bx, by + 2, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    drawStringLights(-210, -56, -20, -48, 18);
    drawStringLights(-20, -48, 210, -56, 18);
    drawStringLights(-170, -40, 170, -40, 22);

    ctx.restore();
  }

  // =========================================================================
  // LEVEL 7: DANFORTH HOUSE (Salmon brick & cream stone gabled dorm!)
  // =========================================================================
  function drawDanforthHouse(ctx, cx, groundY, w, h, time) {
    ctx.save();
    const scale = Math.min((h * 0.75) / 198, Math.max(1.0, w / 240));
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

    ctx.fillStyle = brick;
    ctx.beginPath();
    ctx.roundRect(-220, -138, 440, 138, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = cream;
    ctx.fillRect(-220, -138, 440, 26);
    ctx.fillRect(-220, -104, 440, 7);
    ctx.fillRect(-220, -70, 440, 7);
    ctx.fillRect(-220, -36, 440, 6);

    const drawMultiPaneWindow = (wx, wy, ww, wh, lit) => {
      ctx.fillStyle = lit ? winLit : winBlue;
      ctx.fillRect(wx, wy, ww, wh);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(wx, wy, ww, wh);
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

    const wingCols = [-198, -124, 92, 146, 186];
    const wingRows = [-132, -96, -62, -26];
    wingCols.forEach((wx, ci) => {
      wingRows.forEach((wy, ri) => {
        const isLit = ((ci * 3 + ri) % 3) !== 1;
        const ww = Math.abs(wx) > 170 ? 22 : 28;
        drawMultiPaneWindow(wx, wy, ww, 20, isLit);
      });
    });

    const drawGableBay = (gx, gw, gh, isMain) => {
      const half = gw / 2;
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

      ctx.fillStyle = cream;
      ctx.fillRect(gx - half + 6, -gh + 4, gw - 12, gh - 46);
      ctx.strokeRect(gx - half + 6, -gh + 4, gw - 12, gh - 46);

      ctx.fillStyle = creamShade;
      ctx.fillRect(gx - half + 6, -gh + 36, gw - 12, 5);
      ctx.fillRect(gx - half + 6, -gh + 70, gw - 12, 5);

      const bayRows = [-gh + 12, -gh + 46, -gh + 80];
      bayRows.forEach((by, idx) => {
        const lit = (idx + (isMain ? 0 : 1)) % 2 === 0;
        const innerW = gw - 24;
        drawMultiPaneWindow(gx - innerW / 2, by, innerW, 20, lit);
      });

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

    ctx.fillStyle = '#186b5b';
    ctx.fillRect(-108, -11, 26, 5);
    ctx.fillRect(-108, -5, 26, 3);
    ctx.fillStyle = '#243038';
    ctx.fillRect(-105, -5, 3, 5);
    ctx.fillRect(-88, -5, 3, 5);

    ctx.restore();
  }

  function drawBackground(ctx, w, h, cameraY, levelId, time) {
    const parallax = Math.min(cameraY * 0.35, h * 0.62);
    const groundY = h - 42 + parallax;

    // 1. DISTINCT WINTER SKY PER CAMPUS BUILDING
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    switch (levelId) {
      case 'sam-fox':
        sky.addColorStop(0, '#ffb8d1');
        sky.addColorStop(0.5, '#ffdbe8');
        sky.addColorStop(1, '#fff3f7');
        break;
      case 'hillman':
        sky.addColorStop(0, '#78b5d6');
        sky.addColorStop(0.55, '#c2e2f2');
        sky.addColorStop(1, '#eef7fc');
        break;
      case 'brookings':
        sky.addColorStop(0, '#2b3964');
        sky.addColorStop(0.45, '#595885');
        sky.addColorStop(0.78, '#c68a9b');
        sky.addColorStop(1, '#f4d3c5');
        break;
      case 'olin':
        sky.addColorStop(0, '#1c2547');
        sky.addColorStop(0.55, '#3b4878');
        sky.addColorStop(1, '#7c7fa6');
        break;
      case 'duc':
        sky.addColorStop(0, '#2a4d82');
        sky.addColorStop(0.55, '#648ec2');
        sky.addColorStop(1, '#d8e4f0');
        break;
      case 'bd':
        sky.addColorStop(0, '#1c2238');
        sky.addColorStop(0.52, '#3d395c');
        sky.addColorStop(1, '#8c6e7c');
        break;
      case 'danforth':
      default:
        sky.addColorStop(0, '#0d2b57');
        sky.addColorStop(0.55, '#1e508f');
        sky.addColorStop(1, '#4c86c4');
        break;
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // 2. SKY ACCENTS (stars / clouds)
    const isNight = levelId === 'brookings' || levelId === 'olin' || levelId === 'bd' || levelId === 'danforth';
    if (isNight) {
      for (let i = 0; i < 18; i++) {
        const sx = ((i * 83 + 31) % (w - 30)) + 15;
        const sy = ((i * 41 + 18) % 210) + 15;
        const a = 0.35 + 0.55 * Math.abs(Math.sin(time * 1.8 + i));
        ctx.fillStyle = `rgba(255, 248, 224, ${a})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 + (i % 2) * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      const drawCloud = (cx, cy, s) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(s, s);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.arc(20, -4, 18, 0, Math.PI * 2);
        ctx.arc(-20, -2, 16, 0, Math.PI * 2);
        ctx.arc(8, -14, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      const drift = (time * 7) % (w + 180);
      drawCloud((drift % (w + 180)) - 90, 76 + parallax * 0.14, 1.0);
      drawCloud(((drift + w * 0.55) % (w + 180)) - 90, 128 + parallax * 0.12, 0.8);
    }

    // 3. DISTANT SNOWY HILLS + THE LEVEL'S WASHU BUILDING (~75% height)
    if (groundY < h + 260) {
      ctx.fillStyle = levelId === 'sam-fox' ? '#ffeef5' : (isNight ? '#cad5e6' : '#e6eff7');
      ctx.beginPath();
      ctx.moveTo(0, groundY + 12);
      ctx.quadraticCurveTo(w * 0.25, groundY - 26, w * 0.5, groundY - 8);
      ctx.quadraticCurveTo(w * 0.78, groundY - 30, w, groundY - 4);
      ctx.lineTo(w, h + 120);
      ctx.lineTo(0, h + 120);
      ctx.closePath();
      ctx.fill();

      switch (levelId) {
        case 'sam-fox':
          drawSamFoxGivens(ctx, w / 2, groundY - 4, w, h, time);
          drawCampusLamp(ctx, w * 0.12, groundY + 6, 1.25, 'rgba(255, 232, 160, 0.55)', '#5c3c4c');
          drawCampusLamp(ctx, w * 0.88, groundY + 6, 1.25, 'rgba(255, 232, 160, 0.55)', '#5c3c4c');
          break;
        case 'hillman':
          drawHillmanHall(ctx, w / 2, groundY - 4, w, h, time);
          drawPineTree(ctx, w * 0.08, groundY + 6, 1.3, '#3c6e5c', '#ffffff', '#243a33');
          drawPineTree(ctx, w * 0.92, groundY + 6, 1.3, '#3c6e5c', '#ffffff', '#243a33');
          break;
        case 'brookings':
          drawBrookingsHall(ctx, w / 2, groundY - 4, w, h, time);
          drawPineTree(ctx, w * 0.08, groundY + 4, 1.4, '#3d6b5e', '#ffffff', '#263834');
          drawPineTree(ctx, w * 0.92, groundY + 4, 1.42, '#3d6b5e', '#ffffff', '#263834');
          drawCampusLamp(ctx, w * 0.24, groundY + 6, 1.2, 'rgba(255, 224, 145, 0.55)', '#373545');
          drawCampusLamp(ctx, w * 0.76, groundY + 6, 1.2, 'rgba(255, 224, 145, 0.55)', '#373545');
          break;
        case 'olin':
          drawOlinLibrary(ctx, w / 2, groundY - 4, w, h, time);
          drawCampusLamp(ctx, w * 0.14, groundY + 6, 1.2, 'rgba(255, 224, 145, 0.55)', '#373545');
          drawCampusLamp(ctx, w * 0.86, groundY + 6, 1.2, 'rgba(255, 224, 145, 0.55)', '#373545');
          break;
        case 'duc':
          drawDUC(ctx, w / 2, groundY - 4, w, h, time);
          drawPineTree(ctx, w * 0.08, groundY + 6, 1.25, '#3d6b5e', '#ffffff', '#263834');
          drawCampusLamp(ctx, w * 0.88, groundY + 6, 1.2, 'rgba(255, 224, 145, 0.55)', '#373545');
          break;
        case 'bd':
          drawBearsDen(ctx, w / 2, groundY - 4, w, h, time);
          drawCampusLamp(ctx, w * 0.15, groundY + 6, 1.25, 'rgba(255, 232, 160, 0.65)', '#22332f');
          drawCampusLamp(ctx, w * 0.85, groundY + 6, 1.25, 'rgba(255, 232, 160, 0.65)', '#22332f');
          break;
        case 'danforth':
        default:
          drawDanforthHouse(ctx, w / 2, groundY - 4, w, h, time);
          drawGreenGooseneckLamp(ctx, w * 0.12, groundY + 6, 1.3, 1);
          drawGreenGooseneckLamp(ctx, w * 0.88, groundY + 6, 1.3, -1);
          break;
      }

      // Foreground snowy ground
      ctx.fillStyle = levelId === 'sam-fox' ? '#ffffff' : '#f4f7fc';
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

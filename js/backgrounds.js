// Cartoonish, cozy snowy Washington University in St. Louis (WashU) backgrounds
// Tailored for each of the 3 visual mockups:
// 1) 'storybook' — Cozy Winter Twilight Snowglobe over Brookings Hall
// 2) 'blueprint' — Sam Fox Architectural Elevation Blueprint in Falling Snow
// 3) 'kawaii'    — Pastel Kawaii Winter Wonderland Brookings Castle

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
    // Trunk
    ctx.fillStyle = '#5c4033';
    ctx.fillRect(-3.5, -10, 7, 12);

    // 3 cute rounded pine tiers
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
      // Snow cap on tier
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

    // Warm halo
    const grad = ctx.createRadialGradient(0, -48, 2, 0, -48, 26);
    grad.addColorStop(0, glowColor);
    grad.addColorStop(1, 'rgba(255, 240, 200, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -48, 26, 0, Math.PI * 2);
    ctx.fill();

    // Post
    ctx.fillStyle = poleColor;
    ctx.fillRect(-2, -44, 4, 44);
    ctx.fillRect(-5, -4, 10, 4);

    // Lantern globe
    ctx.fillStyle = '#fff5cc';
    ctx.beginPath();
    ctx.arc(0, -48, 5.5, 0, Math.PI * 2);
    ctx.fill();
    // Tiny snow cap on lamp
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, -52, 5, Math.PI, 0);
    ctx.fill();

    ctx.restore();
  }

  // Iconic WashU Brookings Hall Collegiate Gothic silhouette!
  function drawBrookingsHall(ctx, cx, groundY, w, theme, time) {
    ctx.save();
    const scale = Math.min(1.15, Math.max(0.68, w / 520));
    ctx.translate(cx, groundY);
    ctx.scale(scale, scale);

    const isBlueprint = theme === 'blueprint';
    const isKawaii = theme === 'kawaii';

    const stoneMain = isBlueprint ? 'rgba(28, 78, 145, 0.55)' : (isKawaii ? '#e6a8b8' : '#a85a5e'); // WashU red Missouri granite!
    const stoneDark = isBlueprint ? 'rgba(18, 54, 108, 0.7)' : (isKawaii ? '#d68da2' : '#8c454a');
    const limestone = isBlueprint ? '#b9e6ff' : (isKawaii ? '#fff4f7' : '#ede4d5');
    const roofColor = isBlueprint ? 'rgba(20, 62, 120, 0.85)' : (isKawaii ? '#7e739e' : '#4a5568');
    const snowColor = isBlueprint ? 'rgba(235, 249, 255, 0.9)' : '#ffffff';
    const strokeColor = isBlueprint ? '#a8e1ff' : (isKawaii ? '#694a5c' : '#3a252a');
    const winGlow = isBlueprint ? 'rgba(150, 232, 255, 0.55)' : (isKawaii ? '#fff3b0' : '#ffd97d');

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = isBlueprint ? 1.5 : 2.2;

    // Left & right gothic wings
    ctx.fillStyle = stoneMain;
    ctx.beginPath();
    ctx.roundRect(-215, -108, 430, 108, 4);
    ctx.fill();
    ctx.stroke();

    // Pitched snowy roofs on left & right wings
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

      // Thick cute snow blanket along roof ridge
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

    // Limestone horizontal trim band
    ctx.fillStyle = limestone;
    ctx.fillRect(-215, -112, 430, 6);
    ctx.fillRect(-215, -60, 430, 4);

    // Center Brookings Gatehouse block
    ctx.fillStyle = stoneDark;
    ctx.beginPath();
    ctx.roundRect(-78, -142, 156, 142, 4);
    ctx.fill();
    ctx.stroke();

    // Iconic Twin Octagonal Brookings Towers!
    const drawTower = (tx) => {
      // Main shaft
      ctx.fillStyle = stoneMain;
      ctx.beginPath();
      ctx.roundRect(tx - 24, -198, 48, 198, 3);
      ctx.fill();
      ctx.stroke();

      // Limestone quoins / horizontal moldings
      ctx.fillStyle = limestone;
      ctx.fillRect(tx - 26, -198, 52, 6);
      ctx.fillRect(tx - 25, -142, 50, 5);
      ctx.fillRect(tx - 25, -86, 50, 4);

      // Crenellations / gothic battlements on top of tower!
      ctx.fillStyle = limestone;
      for (let b = -22; b <= 16; b += 12) {
        ctx.fillRect(tx + b, -210, 8, 12);
        ctx.strokeRect(tx + b, -210, 8, 12);
        // Cute snow puff on each battlement!
        ctx.fillStyle = snowColor;
        ctx.beginPath();
        ctx.ellipse(tx + b + 4, -211, 5.5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = limestone;
      }

      // Tall gothic lancet window on tower
      ctx.fillStyle = winGlow;
      ctx.beginPath();
      ctx.moveTo(tx - 7, -152);
      ctx.lineTo(tx - 7, -172);
      ctx.quadraticCurveTo(tx, -184, tx + 7, -172);
      ctx.lineTo(tx + 7, -152);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Lower tower window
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

    // Center battlement crest between twin towers
    ctx.fillStyle = limestone;
    ctx.fillRect(-42, -150, 84, 8);
    ctx.strokeRect(-42, -150, 84, 8);
    // Cute snow drape over center crest
    ctx.fillStyle = snowColor;
    ctx.beginPath();
    ctx.roundRect(-42, -154, 84, 6, 3);
    ctx.fill();

    // Iconic Brookings Gothic Archway (center entrance!)
    ctx.fillStyle = isBlueprint ? 'rgba(10, 34, 72, 0.85)' : '#2b2029';
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.lineTo(-26, -42);
    ctx.quadraticCurveTo(0, -68, 26, -42);
    ctx.lineTo(26, 0);
    ctx.closePath();
    ctx.fill();
    // Limestone arch frame
    ctx.strokeStyle = limestone;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Warm cozy glow inside archway
    const archGlow = ctx.createRadialGradient(0, -24, 2, 0, -24, 30);
    archGlow.addColorStop(0, isBlueprint ? 'rgba(130, 225, 255, 0.4)' : 'rgba(255, 215, 130, 0.55)');
    archGlow.addColorStop(1, 'rgba(255, 215, 130, 0)');
    ctx.fillStyle = archGlow;
    ctx.fillRect(-24, -56, 48, 56);

    // Big gothic rose/mullion window above archway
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
    // Window mullions
    ctx.beginPath();
    ctx.moveTo(0, -120);
    ctx.lineTo(0, -78);
    ctx.moveTo(-20, -96);
    ctx.lineTo(20, -96);
    ctx.stroke();

    // Cozy glowing windows along left & right wings
    const wingXs = [-190, -158, -126, 126, 158, 190];
    wingXs.forEach((wx, idx) => {
      // Subtle cozy twinkle
      const warm = (Math.sin(time * 1.4 + idx * 1.7) * 0.08 + 0.92);
      ctx.save();
      ctx.globalAlpha = warm;
      ctx.fillStyle = winGlow;
      // Upper window
      ctx.beginPath();
      ctx.roundRect(wx - 7, -96, 14, 24, [7, 7, 2, 2]);
      ctx.fill();
      ctx.stroke();
      // Lower window
      ctx.beginPath();
      ctx.roundRect(wx - 7, -46, 14, 24, [7, 7, 2, 2]);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Subtle "WASH U" carved banner plaque over the archway!
    ctx.fillStyle = limestone;
    ctx.beginPath();
    ctx.roundRect(-24, -71, 48, 10, 2);
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = isBlueprint ? '#14437a' : '#5e2c34';
    ctx.font = 'bold 6.5px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WASH U', 0, -63.8);

    ctx.restore();
  }

  function drawBackground(ctx, w, h, cameraY, theme, time) {
    // Parallax factor: as tower climbs, Brookings Hall gently descends into view below
    const parallax = Math.min(cameraY * 0.35, h * 0.62);
    const groundY = h - 42 + parallax;

    // 1. SKY GRADIENT
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    if (theme === 'blueprint') {
      sky.addColorStop(0, '#0a254d');
      sky.addColorStop(0.55, '#123e7a');
      sky.addColorStop(1, '#1b559e');
    } else if (theme === 'kawaii') {
      sky.addColorStop(0, '#b8dcf8');
      sky.addColorStop(0.48, '#f7d9e8');
      sky.addColorStop(1, '#fff3e8');
    } else {
      // Cozy Storybook Winter Twilight
      sky.addColorStop(0, '#2b3964');
      sky.addColorStop(0.45, '#595885');
      sky.addColorStop(0.78, '#c68a9b');
      sky.addColorStop(1, '#f4d3c5');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // 2. THEME-SPECIFIC SKY DETAILS
    if (theme === 'blueprint') {
      // Architectural drafting grid in the sky!
      ctx.strokeStyle = 'rgba(145, 212, 255, 0.12)';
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

      // Elevation ruler ticks on left margin
      ctx.strokeStyle = 'rgba(175, 228, 255, 0.35)';
      ctx.fillStyle = 'rgba(175, 228, 255, 0.55)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      for (let i = 0; i < 12; i++) {
        const ey = h - 60 - i * 70 + (parallax % 70);
        if (ey > 20 && ey < h - 20) {
          ctx.beginPath();
          ctx.moveTo(8, ey);
          ctx.lineTo(20, ey);
          ctx.stroke();
        }
      }
    } else if (theme === 'kawaii') {
      // Fluffy pastel clouds & twinkling cute stars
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
      const drift = (time * 8) % (w + 160);
      drawCloud(((drift) % (w + 160)) - 80, 95 + parallax * 0.15, 1.0);
      drawCloud(((drift + w * 0.55) % (w + 160)) - 80, 150 + parallax * 0.12, 0.78);

      // Sparkle stars
      ctx.fillStyle = 'rgba(255, 250, 210, 0.9)';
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
      // Storybook crescent moon & warm winter stars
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

      // Twinkling winter stars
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

    // 3. DISTANT SNOWY QUAD HILLS
    if (groundY < h + 240) {
      ctx.fillStyle =
        theme === 'blueprint' ? 'rgba(26, 78, 138, 0.7)' :
        theme === 'kawaii' ? '#f4eef7' : '#d6dce8';
      ctx.beginPath();
      ctx.moveTo(0, groundY + 12);
      ctx.quadraticCurveTo(w * 0.25, groundY - 26, w * 0.5, groundY - 8);
      ctx.quadraticCurveTo(w * 0.78, groundY - 30, w, groundY - 4);
      ctx.lineTo(w, h + 120);
      ctx.lineTo(0, h + 120);
      ctx.closePath();
      ctx.fill();

      // 4. WASHU BROOKINGS HALL!
      drawBrookingsHall(ctx, w / 2, groundY - 4, w, theme, time);

      // 5. SNOWY PINE TREES & CAMPUS LAMPS FLANKING THE QUAD
      const pineFill =
        theme === 'blueprint' ? '#16538a' :
        theme === 'kawaii' ? '#7ec4b6' : '#3d6b5e';
      const pineSnow = theme === 'blueprint' ? '#bfeaff' : '#ffffff';
      const pineOut = theme === 'blueprint' ? '#8fd3ff' : (theme === 'kawaii' ? '#584452' : '#263834');

      drawPineTree(ctx, w * 0.11, groundY + 4, 1.05, pineFill, pineSnow, pineOut);
      drawPineTree(ctx, w * 0.2, groundY + 8, 0.82, pineFill, pineSnow, pineOut);
      drawPineTree(ctx, w * 0.82, groundY + 7, 0.85, pineFill, pineSnow, pineOut);
      drawPineTree(ctx, w * 0.91, groundY + 4, 1.08, pineFill, pineSnow, pineOut);

      const lampGlow = theme === 'blueprint' ? 'rgba(130, 225, 255, 0.45)' : 'rgba(255, 224, 145, 0.55)';
      const lampPole = theme === 'blueprint' ? '#85ceff' : '#373545';
      drawCampusLamp(ctx, w * 0.28, groundY + 6, 0.9, lampGlow, lampPole);
      drawCampusLamp(ctx, w * 0.72, groundY + 6, 0.9, lampGlow, lampPole);

      // 6. FOREGROUND SNOWY QUAD GROUND
      ctx.fillStyle =
        theme === 'blueprint' ? '#13467d' :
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

    // 7. GENTLE FALLING SNOWFLAKES (animated!)
    ctx.save();
    for (let i = 0; i < snowflakes.length; i++) {
      const f = snowflakes[i];
      const fy = ((f.y + time * f.speed) % 1.06) * h - 10;
      const fx = ((f.x + Math.sin(time * f.drift + f.phase) * 0.025 + 1) % 1) * w;

      ctx.fillStyle = theme === 'blueprint'
        ? `rgba(210, 244, 255, ${f.alpha})`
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

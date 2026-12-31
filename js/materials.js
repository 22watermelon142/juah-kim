// Architecture school supplies & materials renderer
// Each material has realistic proportions, cute stylized details, and architecture-school authenticity

window.ArchMaterials = (function () {
  const CATALOG = [
    {
      id: 'cutting-mat',
      name: 'Cutting Mat',
      tag: 'BASE',
      width: 158,
      height: 24,
      weight: 1.4,
      grip: 1.2,
      tip: 'Self-healing studio essential'
    },
    {
      id: 'foam-board',
      name: 'Foam Board',
      tag: 'FOAMCORE',
      width: 148,
      height: 26,
      weight: 0.85,
      grip: 1.05,
      tip: 'Crisp 3/16" white foamcore'
    },
    {
      id: 'cardboard',
      name: 'Corrugated Cardboard',
      tag: 'CHIPBOARD',
      width: 144,
      height: 28,
      weight: 0.95,
      grip: 1.1,
      tip: 'Study model classic'
    },
    {
      id: 'basswood',
      name: 'Basswood Sticks',
      tag: 'WOOD',
      width: 138,
      height: 26,
      weight: 0.9,
      grip: 1.0,
      tip: 'Bundled 1/8" basswood strips'
    },
    {
      id: 'scale-ruler',
      name: 'Scale Ruler',
      tag: 'SCALE',
      width: 152,
      height: 24,
      weight: 1.1,
      grip: 0.95,
      tip: 'Triangular architect scale'
    },
    {
      id: 'laptop',
      name: 'Studio Laptop',
      tag: 'RHINO / CAD',
      width: 136,
      height: 30,
      weight: 1.3,
      grip: 1.05,
      tip: 'Running Rhino 3D + 47 tabs'
    },
    {
      id: 'blueprints',
      name: 'Rolled Blueprints',
      tag: 'PLANS',
      width: 132,
      height: 30,
      weight: 0.8,
      grip: 0.9,
      tip: 'Final crit floorplans'
    },
    {
      id: 'model-stairs',
      name: 'Model Stairs',
      tag: 'MODEL',
      width: 126,
      height: 34,
      weight: 0.85,
      grip: 0.95,
      tip: 'Hand-cut white stair study'
    },
    {
      id: 'xacto',
      name: 'X-Acto Knife Set',
      tag: 'TOOLS',
      width: 140,
      height: 24,
      weight: 0.95,
      grip: 0.92,
      tip: 'Fresh #11 blade + safety cap'
    },
    {
      id: 'sketchbook',
      name: 'Arch Sketchbook',
      tag: 'STUDIO',
      width: 134,
      height: 28,
      weight: 1.15,
      grip: 1.1,
      tip: 'Grid pages & site sketches'
    },
    {
      id: 't-square',
      name: 'Drafting Triangle',
      tag: 'DRAFTING',
      width: 144,
      height: 24,
      weight: 0.9,
      grip: 1.0,
      tip: '30-60-90 acrylic set'
    }
  ];

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function getOutlineColor(theme) {
    if (theme === 'blueprint') return '#d7f3ff';
    if (theme === 'kawaii') return '#5c4152';
    return '#3b2d2f';
  }

  // Draws a material centered at (0, 0) with size (w, h)
  function drawMaterial(ctx, typeId, w, h, theme, opts) {
    const x = -w / 2;
    const y = -h / 2;
    const outline = getOutlineColor(theme);
    const isBlueprint = theme === 'blueprint';
    const isKawaii = theme === 'kawaii';

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Subtle drop shadow
    ctx.save();
    ctx.fillStyle = isBlueprint ? 'rgba(6, 24, 52, 0.35)' : 'rgba(42, 28, 38, 0.16)';
    roundRectPath(ctx, x + 2, y + 4, w, h, 6);
    ctx.fill();
    ctx.restore();

    switch (typeId) {
      case 'cutting-mat': {
        // Iconic dark-teal/emerald self-healing cutting mat
        const matFill = isBlueprint ? '#0d6b6e' : (isKawaii ? '#2f9e8f' : '#1f7a68');
        const matTop = isBlueprint ? '#148a8d' : (isKawaii ? '#42b8a6' : '#2a947e');
        roundRectPath(ctx, x, y, w, h, 5);
        ctx.fillStyle = matFill;
        ctx.fill();

        // Top highlight strip
        roundRectPath(ctx, x + 2, y + 2, w - 4, h * 0.42, 3);
        ctx.fillStyle = matTop;
        ctx.fill();

        // Crisp white measurement grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1;
        for (let gx = x + 12; gx < x + w - 8; gx += 12) {
          ctx.beginPath();
          ctx.moveTo(gx, y + 3);
          ctx.lineTo(gx, y + h - 3);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(x + 6, y + h / 2);
        ctx.lineTo(x + w - 6, y + h / 2);
        ctx.stroke();

        // Tiny inch ticks along top edge
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.font = 'bold 7px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('1   2   3   4   5   6   7', 0, y + 9);

        roundRectPath(ctx, x, y, w, h, 5);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      }

      case 'foam-board': {
        // White foamcore sheet with visible foam sandwich edge
        roundRectPath(ctx, x, y, w, h, 4);
        ctx.fillStyle = isBlueprint ? '#e6f7ff' : '#faf8f5';
        ctx.fill();

        // Top & bottom paper faces
        ctx.fillStyle = isBlueprint ? '#ffffff' : '#ffffff';
        ctx.fillRect(x + 2, y + 2, w - 4, 5);
        ctx.fillStyle = isBlueprint ? '#bfe8ff' : '#e6e0d8';
        ctx.fillRect(x + 2, y + h - 7, w - 4, 5);

        // Foamcore center dots texture
        ctx.fillStyle = isBlueprint ? '#9fd3f0' : '#d8d2ca';
        for (let fx = x + 10; fx < x + w - 8; fx += 14) {
          ctx.beginPath();
          ctx.arc(fx, y + h / 2, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }

        // Cute pencil cut guideline
        ctx.strokeStyle = '#6da7c4';
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x + 16, y + h / 2);
        ctx.lineTo(x + w - 16, y + h / 2);
        ctx.stroke();
        ctx.setLineDash([]);

        roundRectPath(ctx, x, y, w, h, 4);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      }

      case 'cardboard': {
        // Warm kraft corrugated cardboard with visible wavy flute middle!
        roundRectPath(ctx, x, y, w, h, 4);
        ctx.fillStyle = isKawaii ? '#d9a477' : '#c99262';
        ctx.fill();

        // Top kraft liner
        ctx.fillStyle = isKawaii ? '#e8b98e' : '#d8a577';
        ctx.fillRect(x + 2, y + 2, w - 4, 6);

        // Corrugated flute band in middle
        ctx.fillStyle = '#9e6b43';
        ctx.fillRect(x + 2, y + 9, w - 4, h - 16);

        // Wavy flute arches
        ctx.strokeStyle = '#e5b88c';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        const midY = y + h / 2 + 1;
        for (let cx = x + 6; cx <= x + w - 6; cx += 8) {
          if (cx === x + 6) ctx.moveTo(cx, midY);
          ctx.quadraticCurveTo(cx + 2, midY - 4, cx + 4, midY);
          ctx.quadraticCurveTo(cx + 6, midY + 4, cx + 8, midY);
        }
        ctx.stroke();

        // Cute piece of cream masking tape on one side
        ctx.fillStyle = 'rgba(247, 238, 206, 0.9)';
        ctx.fillRect(x + w * 0.68, y + 1, 22, h - 2);
        ctx.strokeStyle = 'rgba(180, 160, 120, 0.5)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x + w * 0.68, y + 1, 22, h - 2);

        roundRectPath(ctx, x, y, w, h, 4);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      }

      case 'basswood': {
        // Stack of pale architectural basswood sticks tied with studio tape
        const rows = 2;
        const rowH = h / rows;
        for (let r = 0; r < rows; r++) {
          const ry = y + r * rowH;
          roundRectPath(ctx, x + (r === 0 ? 3 : 0), ry, w - (r === 0 ? 6 : 0), rowH, 3);
          ctx.fillStyle = r === 0 ? '#ebd3ad' : '#dec092';
          ctx.fill();

          // Wood grain lines
          ctx.strokeStyle = 'rgba(155, 114, 67, 0.32)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + 12, ry + rowH * 0.45);
          ctx.lineTo(x + w - 14, ry + rowH * 0.45);
          ctx.stroke();

          ctx.strokeStyle = outline;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
        // Two teal/blue drafting tape bands holding bundle together
        const tapeColor = isKawaii ? '#ff8fb1' : '#35a79c';
        ctx.fillStyle = tapeColor;
        ctx.fillRect(x + 22, y - 1, 10, h + 2);
        ctx.fillRect(x + w - 32, y - 1, 10, h + 2);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 22, y - 1, 10, h + 2);
        ctx.strokeRect(x + w - 32, y - 1, 10, h + 2);
        break;
      }

      case 'scale-ruler': {
        // Iconic aluminum triangular architect scale ruler with red/blue/green groove
        roundRectPath(ctx, x, y, w, h, 4);
        const grad = ctx.createLinearGradient(0, y, 0, y + h);
        grad.addColorStop(0, '#f4f7fa');
        grad.addColorStop(0.5, '#dde4ec');
        grad.addColorStop(1, '#bcc7d4');
        ctx.fillStyle = grad;
        ctx.fill();

        // Colored center groove (signature architect scale stripe!)
        const stripeColors = ['#e04f5f', '#2f80ed', '#27ae60'];
        const stripeColor = stripeColors[(opts && opts.variant ? opts.variant : 0) % 3];
        ctx.fillStyle = stripeColor;
        ctx.fillRect(x + 5, y + h * 0.42, w - 10, 5);

        // Crisp ruler tick marks along top & bottom
        ctx.strokeStyle = '#2d3748';
        ctx.lineWidth = 1;
        for (let tx = x + 8; tx <= x + w - 8; tx += 5) {
          const isMajor = ((tx - x) % 15 === 8);
          ctx.beginPath();
          ctx.moveTo(tx, y + 1);
          ctx.lineTo(tx, y + (isMajor ? 7 : 4));
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(tx, y + h - 1);
          ctx.lineTo(tx, y + h - (isMajor ? 6 : 3.5));
          ctx.stroke();
        }

        roundRectPath(ctx, x, y, w, h, 4);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      }

      case 'laptop': {
        // Sleek silver studio laptop (closed/slightly propped with Rhino CAD sticker & glowing edge!)
        // Base chassis
        roundRectPath(ctx, x, y + h * 0.45, w, h * 0.55, 5);
        ctx.fillStyle = '#cfd7e0';
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Top lid / slightly angled screen housing
        roundRectPath(ctx, x + 5, y, w - 10, h * 0.54, 4);
        ctx.fillStyle = '#e8eef5';
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Glowing cyan/teal CAD screen slit & tiny indicator LED
        ctx.fillStyle = '#38c7bd';
        ctx.fillRect(x + 14, y + h * 0.44, w - 28, 3);

        // Cute WashU / Arch stickers on laptop lid!
        // Little blueprint square sticker
        ctx.fillStyle = '#2b6cb0';
        ctx.fillRect(x + 22, y + 3, 14, 9);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(x + 24, y + 5, 10, 5);

        // Little pink pig sticker!
        ctx.fillStyle = '#ff9eb5';
        ctx.beginPath();
        ctx.arc(x + w - 28, y + 7.5, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Center notch on base
        ctx.fillStyle = '#8b98a8';
        ctx.fillRect(-10, y + h * 0.55, 20, 3);
        break;
      }

      case 'blueprints': {
        // Two rolled architectural blueprints bundled together
        const rollH = h * 0.56;
        // Back roll
        roundRectPath(ctx, x + 6, y, w - 12, rollH, rollH / 2);
        ctx.fillStyle = '#e8f4fc';
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Front main blueprint roll
        roundRectPath(ctx, x, y + h * 0.36, w, h * 0.64, 9);
        ctx.fillStyle = '#2b6cb0';
        ctx.fill();

        // White architectural grid lines on blueprint
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 16, y + h * 0.58);
        ctx.lineTo(x + w - 16, y + h * 0.58);
        ctx.moveTo(x + 16, y + h * 0.78);
        ctx.lineTo(x + w - 16, y + h * 0.78);
        ctx.stroke();

        // Spiral scroll end on right side
        ctx.fillStyle = '#f0f8ff';
        ctx.beginPath();
        ctx.ellipse(x + w - 8, y + h * 0.68, 6, h * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2b6cb0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x + w - 8, y + h * 0.68, 3, 0, Math.PI * 1.5);
        ctx.stroke();

        // Red rubber band in center
        ctx.fillStyle = '#e85d75';
        ctx.fillRect(-5, y - 1, 10, h + 2);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(-5, y - 1, 10, h + 2);

        roundRectPath(ctx, x, y + h * 0.36, w, h * 0.64, 9);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      }

      case 'model-stairs': {
        // White architectural foamcore model staircase (iconic studio model!)
        // Flat base plinth so it balances cleanly
        const steps = 6;
        const baseH = 9;
        roundRectPath(ctx, x, y + h - baseH, w, baseH, 3);
        ctx.fillStyle = '#e6e2dc';
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Stepped white architectural stair treads rising from both sides into a flat top landing
        const stairH = (h - baseH) / 3;
        for (let i = 0; i < 3; i++) {
          const inset = i * 14;
          const sy = y + h - baseH - (i + 1) * stairH;
          const sw = w - inset * 2;
          ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#f3f0eb';
          ctx.fillRect(x + inset, sy, sw, stairH + 1);
          ctx.strokeStyle = outline;
          ctx.lineWidth = 1.7;
          ctx.strokeRect(x + inset, sy, sw, stairH);

          // Tiny shadow line under tread
          ctx.fillStyle = 'rgba(130, 145, 165, 0.28)';
          ctx.fillRect(x + inset + 2, sy + stairH - 2, sw - 4, 2);
        }
        // Subtle vertical step marks
        ctx.strokeStyle = 'rgba(90, 100, 115, 0.25)';
        ctx.lineWidth = 1;
        for (let k = 1; k < steps; k++) {
          const sx = x + (w / steps) * k;
          ctx.beginPath();
          ctx.moveTo(sx, y + h - baseH + 1);
          ctx.lineTo(sx, y + h - 1);
          ctx.stroke();
        }
        break;
      }

      case 'xacto': {
        // Architectural X-Acto precision knife resting on its flat tray/case!
        // Tray base (translucent studio case)
        roundRectPath(ctx, x, y + 3, w, h - 3, 6);
        ctx.fillStyle = isKawaii ? '#ffd6e5' : '#d6e8e6';
        ctx.fill();
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Metallic silver X-Acto barrel inside
        const ky = y + h * 0.52;
        ctx.fillStyle = '#d9e2ec';
        roundRectPath(ctx, x + 12, ky - 5, w - 42, 10, 4);
        ctx.fill();
        ctx.strokeStyle = '#4a5568';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Knurled grip crosshatch near blade
        ctx.strokeStyle = '#718096';
        ctx.lineWidth = 1;
        for (let gx = x + w - 52; gx < x + w - 34; gx += 4) {
          ctx.beginPath();
          ctx.moveTo(gx, ky - 4);
          ctx.lineTo(gx + 2, ky + 4);
          ctx.stroke();
        }

        // Sharp #11 triangular blade (with cute clear safety cap!)
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(x + w - 30, ky - 4);
        ctx.lineTo(x + w - 10, ky);
        ctx.lineTo(x + w - 30, ky + 4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#4a5568';
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // Teal collar ring
        ctx.fillStyle = '#20b2aa';
        ctx.fillRect(x + w - 34, ky - 5, 5, 10);
        break;
      }

      case 'sketchbook': {
        // Black hardcover architecture sketchbook with grid pages & elastic band
        roundRectPath(ctx, x, y, w, h, 5);
        ctx.fillStyle = '#2c2f3a';
        ctx.fill();

        // Cream grid pages block visible in middle
        ctx.fillStyle = '#faf4e6';
        ctx.fillRect(x + 6, y + 5, w - 12, h - 10);

        // Page lines
        ctx.strokeStyle = 'rgba(180, 170, 150, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + 8, y + h * 0.42);
        ctx.lineTo(x + w - 8, y + h * 0.42);
        ctx.moveTo(x + 8, y + h * 0.62);
        ctx.lineTo(x + w - 8, y + h * 0.62);
        ctx.stroke();

        // Teal bookmark ribbon / elastic strap
        ctx.fillStyle = '#2ec4b6';
        ctx.fillRect(x + w - 26, y, 8, h);

        roundRectPath(ctx, x, y, w, h, 5);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      }

      case 't-square':
      default: {
        // Translucent teal/acrylic drafting straightedge & triangle
        roundRectPath(ctx, x, y, w, h, 4);
        ctx.fillStyle = isKawaii ? 'rgba(130, 224, 212, 0.88)' : 'rgba(64, 196, 184, 0.86)';
        ctx.fill();

        // Inner beveled cutout window (classic drafting triangle vibe)
        roundRectPath(ctx, x + 24, y + 6, w - 48, h - 12, 3);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.fill();

        // Crisp millimeter ticks
        ctx.strokeStyle = '#1b4d4a';
        ctx.lineWidth = 1;
        for (let tx = x + 10; tx < x + w - 8; tx += 8) {
          ctx.beginPath();
          ctx.moveTo(tx, y + h - 1);
          ctx.lineTo(tx, y + h - 5);
          ctx.stroke();
        }

        roundRectPath(ctx, x, y, w, h, 4);
        ctx.strokeStyle = outline;
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      }
    }

    // Subtle sheen highlight on top edge
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.fillRect(x + 6, y + 2, w - 12, 2.5);

    ctx.restore();
  }

  function getBaseMaterial() {
    return CATALOG[0];
  }

  function getRandomMaterial(index) {
    // Pool excludes the base cutting-mat on normal drops (or includes it rarely!)
    const pool = CATALOG.slice(1);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    return {
      ...pick,
      variant: index % 3
    };
  }

  return {
    CATALOG,
    drawMaterial,
    getBaseMaterial,
    getRandomMaterial
  };
})();

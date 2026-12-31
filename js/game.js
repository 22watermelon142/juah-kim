// Core interactive Architecture School Survival stacking engine
// Supports 3 playable mockups: 'storybook', 'blueprint', 'kawaii'

(function () {
  const MOCKUPS = {
    storybook: {
      id: 'storybook',
      title: 'Snowy Brookings',
      subtitle: 'Cozy Storybook Snowglobe',
      badge: 'Mockup 1 · Cozy Storybook',
      swingSpeedBase: 1.55,
      swingSpeedStep: 0.065,
      maxOverhangRatio: 0.62,
      perfectTolerance: 10,
      hasPlumbGuide: false,
      hasWind: false,
      comboMultiplier: false,
      startPrompt: 'Tap or press Space to stack architecture supplies under the snowy WashU towers!',
      quotes: [
        'Snowy Brookings looks so cozy!',
        'Hold tight, little piggy!',
        'Fresh #11 X-Acto blade ready!',
        'Rhino hasn\'t crashed yet!',
        'All-nighter studio energy!'
      ],
      pigQuotes: ['oink!', 'snort ♥', 'oink oink!', 'hard hat on!'],
      collapseLines: [
        'Studio crit survived… mostly!',
        'The foamcore gave in to gravity!',
        'Time for a hot cocoa break on the Quad!'
      ]
    },
    blueprint: {
      id: 'blueprint',
      title: 'Sam Fox Draft',
      subtitle: 'Architectural Blueprint Studio',
      badge: 'Mockup 2 · Blueprint Studio',
      swingSpeedBase: 1.75,
      swingSpeedStep: 0.075,
      maxOverhangRatio: 0.56,
      perfectTolerance: 9,
      hasPlumbGuide: true,
      hasWind: true,
      comboMultiplier: false,
      startPrompt: 'Align each studio material along the plumb axis. Watch structural stability!',
      quotes: [
        'Check the 1/8" = 1\'-0" scale!',
        'Cantilever within tolerance!',
        'Center of mass holding steady!',
        'Givens Hall would approve!',
        'Pin-up ready elevation!'
      ],
      pigQuotes: ['oink.dwg', 'structural!', 'plumb!', 'oink!'],
      collapseLines: [
        'Cantilever exceeded structural limit!',
        'Back to the cutting mat for Revision 2!',
        'Professor says: "Interesting deconstructivism."'
      ]
    },
    kawaii: {
      id: 'kawaii',
      title: 'Piggy Studio Pop',
      subtitle: 'Pastel Kawaii Arcade',
      badge: 'Mockup 3 · Kawaii Arcade',
      swingSpeedBase: 1.65,
      swingSpeedStep: 0.08,
      maxOverhangRatio: 0.6,
      perfectTolerance: 12,
      hasPlumbGuide: false,
      hasWind: false,
      comboMultiplier: true,
      startPrompt: 'Chain PERFECT drops for mega combos & watch piggy cheer you on!',
      quotes: [
        'OINK-TASTIC stack!!',
        'Studio Queen vibes ✨',
        'Teal kicks firmly planted!',
        'Cute model, 10/10 crit!',
        'Snowy WashU magic ❄️'
      ],
      pigQuotes: ['oink ✨', 'yay!! ♥', 'wee!!', 'snort ★'],
      collapseLines: [
        'Whoopsie! Piggy tumble!',
        'Too much caffeine, too little glue!',
        'So cute though — try one more tower!'
      ]
    }
  };

  const LANDMARKS = [
    { min: 0, label: 'WashU Snowy Quad' },
    { min: 3, label: 'Brookings Archway' },
    { min: 6, label: 'Sam Fox Studio Window' },
    { min: 10, label: 'Brookings Twin Towers' },
    { min: 15, label: 'Above the Campus Pines' },
    { min: 20, label: 'St. Louis Skyline View' },
    { min: 26, label: 'Into the Snow Clouds!' }
  ];

  // DOM references
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const appEl = document.getElementById('app');

  const scoreValEl = document.getElementById('scoreVal');
  const bestValEl = document.getElementById('bestVal');
  const heightValEl = document.getElementById('heightVal');
  const stabilityFillEl = document.getElementById('stabilityFill');
  const stabilityTextEl = document.getElementById('stabilityText');
  const landmarkBadgeEl = document.getElementById('landmarkBadge');
  const nextNameEl = document.getElementById('nextName');
  const nextTipEl = document.getElementById('nextTip');
  const nextPreviewCanvas = document.getElementById('nextPreviewCanvas');
  const nextPreviewCtx = nextPreviewCanvas.getContext('2d');

  const overlayStart = document.getElementById('overlayStart');
  const overlayOver = document.getElementById('overlayOver');
  const startTitleEl = document.getElementById('startTitle');
  const startDescEl = document.getElementById('startDesc');
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');
  const overTitleEl = document.getElementById('overTitle');
  const overQuoteEl = document.getElementById('overQuote');
  const overScoreEl = document.getElementById('overScore');
  const overBlocksEl = document.getElementById('overBlocks');
  const overBestEl = document.getElementById('overBest');
  const muteBtn = document.getElementById('muteBtn');
  const resetMiniBtn = document.getElementById('resetMiniBtn');
  const mockupButtons = Array.from(document.querySelectorAll('.mockup-btn'));

  // Game state
  let currentTheme = 'storybook';
  let mode = 'start'; // 'start' | 'playing' | 'gameover'
  let time = 0;
  let lastTs = 0;

  let width = 480;
  let height = 640;

  let stack = []; // placed blocks: { x, y, w, h, id, name, variant, squash, landTime }
  let active = null; // swinging or falling block
  let nextMat = null;
  let fallingDebris = []; // tumbling blocks on collapse
  let particles = []; // sparkles, hearts, snow puffs
  let popups = []; // floating text popups

  let score = 0;
  let combo = 0;
  let blocksPlaced = 0;
  let stability = 100; // 0..100
  let towerLean = 0; // visual sway angle (radians)
  let towerLeanVel = 0;
  let cameraY = 0;
  let targetCameraY = 0;

  let charMood = 'idle'; // 'idle' | 'wobble' | 'celebrate' | 'fall'
  let charMoodTimer = 0;
  let charJump = 0;
  let charJumpVel = 0;
  let charSpeech = null; // { text, who: 'girl'|'pig', timer }
  let windForce = 0;

  function getBestKey(theme) {
    return `washu_arch_stack_best_${theme}`;
  }

  function loadBest(theme) {
    try {
      return parseInt(localStorage.getItem(getBestKey(theme)) || '0', 10) || 0;
    } catch {
      return 0;
    }
  }

  function saveBest(theme, val) {
    try {
      localStorage.setItem(getBestKey(theme), String(val));
    } catch {}
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.floor(rect.width));
    height = Math.max(460, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawNextPreview() {
    const w = nextPreviewCanvas.width;
    const h = nextPreviewCanvas.height;
    nextPreviewCtx.clearRect(0, 0, w, h);
    if (!nextMat) return;
    nextPreviewCtx.save();
    nextPreviewCtx.translate(w / 2, h / 2);
    const scale = Math.min((w - 16) / nextMat.width, (h - 10) / nextMat.height, 0.88);
    nextPreviewCtx.scale(scale, scale);
    window.ArchMaterials.drawMaterial(
      nextPreviewCtx,
      nextMat.id,
      nextMat.width,
      nextMat.height,
      currentTheme,
      { variant: nextMat.variant }
    );
    nextPreviewCtx.restore();
  }

  function updateHUD() {
    const cfg = MOCKUPS[currentTheme];
    scoreValEl.textContent = String(score);
    bestValEl.textContent = String(Math.max(loadBest(currentTheme), score));

    const feet = (blocksPlaced * 2.5).toFixed(1);
    heightValEl.textContent = currentTheme === 'blueprint'
      ? `+${Math.floor(blocksPlaced * 2.5)}'-${(blocksPlaced % 2) * 6}"`
      : `${feet} ft`;

    const stabClamped = Math.max(0, Math.min(100, Math.round(stability)));
    stabilityFillEl.style.width = `${stabClamped}%`;
    stabilityTextEl.textContent = `${stabClamped}%`;
    stabilityFillEl.dataset.level =
      stabClamped > 65 ? 'good' : stabClamped > 35 ? 'warn' : 'danger';

    // Landmark
    let lm = LANDMARKS[0].label;
    for (let i = LANDMARKS.length - 1; i >= 0; i--) {
      if (blocksPlaced >= LANDMARKS[i].min) {
        lm = LANDMARKS[i].label;
        break;
      }
    }
    landmarkBadgeEl.textContent = lm;

    if (nextMat) {
      nextNameEl.textContent = nextMat.name;
      nextTipEl.textContent = nextMat.tip;
      drawNextPreview();
    }

    startTitleEl.textContent = cfg.title;
    startDescEl.textContent = cfg.startPrompt;
  }

  function getBaseY() {
    return height - 64;
  }

  function initTower() {
    stack = [];
    fallingDebris = [];
    particles = [];
    popups = [];
    score = 0;
    combo = 0;
    blocksPlaced = 0;
    stability = 100;
    towerLean = 0;
    towerLeanVel = 0;
    cameraY = 0;
    targetCameraY = 0;
    charMood = 'idle';
    charMoodTimer = 0;
    charJump = 0;
    charJumpVel = 0;
    charSpeech = null;
    windForce = 0;

    // Foundation cutting mat resting on the snowy WashU quad!
    const base = window.ArchMaterials.getBaseMaterial();
    stack.push({
      id: base.id,
      name: base.name,
      w: base.width,
      h: base.height,
      x: width / 2,
      y: getBaseY(),
      variant: 0,
      squash: 0,
      landTime: 0
    });

    nextMat = window.ArchMaterials.getRandomMaterial(1);
    spawnActiveBlock();
    updateHUD();
  }

  function spawnActiveBlock() {
    const cfg = MOCKUPS[currentTheme];
    const mat = nextMat || window.ArchMaterials.getRandomMaterial(blocksPlaced + 1);
    nextMat = window.ArchMaterials.getRandomMaterial(blocksPlaced + 2);

    const topBlock = stack[stack.length - 1];
    const swingHeight = topBlock.y - 145;
    const speed = cfg.swingSpeedBase + Math.min(blocksPlaced, 18) * cfg.swingSpeedStep;
    const range = Math.min(width * 0.34, 155);

    active = {
      id: mat.id,
      name: mat.name,
      w: mat.width,
      h: mat.height,
      variant: mat.variant || 0,
      state: 'swing', // 'swing' | 'drop'
      phase: Math.random() < 0.5 ? -Math.PI * 0.45 : Math.PI * 0.45,
      speed,
      range,
      centerX: width / 2,
      x: width / 2,
      y: swingHeight,
      vy: 0
    };

    // Slight studio draft in Blueprint mockup above level 5
    if (cfg.hasWind && blocksPlaced >= 5) {
      windForce = (Math.random() - 0.5) * 18;
    } else {
      windForce = 0;
    }

    updateHUD();
  }

  function addPopup(text, x, y, color) {
    popups.push({
      text,
      x,
      y,
      vy: -42,
      life: 1.15,
      maxLife: 1.15,
      color: color || '#ffffff'
    });
  }

  function spawnBurst(x, y, count, kind) {
    const palette =
      currentTheme === 'kawaii'
        ? ['#ff85a2', '#ffd166', '#4ecdc4', '#ffffff']
        : currentTheme === 'blueprint'
          ? ['#9be0ff', '#ffffff', '#38d9a9']
          : ['#ffd97d', '#ffffff', '#4ecdc4', '#ff9eb5'];

    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 45 + Math.random() * 95;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        r: 2.5 + Math.random() * 3.5,
        color: palette[i % palette.length],
        life: 0.75 + Math.random() * 0.45,
        maxLife: 1.1,
        kind: kind || 'dot'
      });
    }
  }

  function dropActive() {
    if (mode !== 'playing' || !active || active.state !== 'swing') return;
    active.state = 'drop';
    active.vy = 140;
    window.ArchAudio.playDrop();
  }

  function triggerCollapse(missedBlock) {
    mode = 'gameover';
    charMood = 'fall';
    window.ArchAudio.playCollapse();

    const cfg = MOCKUPS[currentTheme];
    const dir = missedBlock && stack.length > 0
      ? (missedBlock.x >= stack[stack.length - 1].x ? 1 : -1)
      : (towerLean >= 0 ? 1 : -1);

    // Turn top blocks + missed block into tumbling debris
    if (missedBlock) {
      fallingDebris.push({
        ...missedBlock,
        vx: dir * (70 + Math.random() * 60),
        vy: -60,
        angle: 0,
        vAngle: dir * (2.5 + Math.random() * 2.5)
      });
    }

    const collapseFrom = Math.max(1, stack.length - 5);
    for (let i = stack.length - 1; i >= collapseFrom; i--) {
      const b = stack[i];
      fallingDebris.push({
        ...b,
        vx: dir * (35 + (i - collapseFrom) * 28 + Math.random() * 30),
        vy: -40 - Math.random() * 70,
        angle: 0,
        vAngle: dir * (1.8 + Math.random() * 2.6)
      });
    }
    stack.length = collapseFrom;
    active = null;

    // Save high score
    const prevBest = loadBest(currentTheme);
    const newBest = Math.max(prevBest, score);
    saveBest(currentTheme, newBest);
    updateHUD();

    // Show Game Over card after a brief dramatic tumble
    setTimeout(() => {
      if (mode !== 'gameover') return;
      overTitleEl.textContent = blocksPlaced >= 10 ? 'Amazing Architecture!' : 'Timber!!';
      overQuoteEl.textContent = cfg.collapseLines[Math.floor(Math.random() * cfg.collapseLines.length)];
      overScoreEl.textContent = String(score);
      overBlocksEl.textContent = String(blocksPlaced);
      overBestEl.textContent = String(newBest);
      overlayOver.classList.remove('hidden');
    }, 680);
  }

  function handleLanding() {
    const cfg = MOCKUPS[currentTheme];
    const top = stack[stack.length - 1];
    const dx = active.x - top.x;
    const absDx = Math.abs(dx);
    const maxAllowed = (top.w * 0.5 + active.w * 0.5) * cfg.maxOverhangRatio;

    if (absDx > maxAllowed) {
      // Missed or overbalanced!
      triggerCollapse(active);
      return;
    }

    // Calculate center-of-mass stability across the tower
    const overhangRatio = absDx / maxAllowed; // 0 = centered, 1 = edge
    const isPerfect = absDx <= cfg.perfectTolerance;

    let landedX = active.x;
    if (isPerfect) {
      // Crisp magnetic snap for satisfying feel!
      landedX = top.x + dx * 0.2;
      combo += 1;
      stability = Math.min(100, stability + 9);
    } else {
      combo = 0;
      stability -= overhangRatio * 24;
    }

    // Cumulative lean check (tower center of mass vs base)
    let sumX = 0;
    for (let i = 1; i < stack.length; i++) sumX += stack[i].x;
    sumX += landedX;
    const avgX = sumX / stack.length;
    const baseOffset = Math.abs(avgX - stack[0].x);
    if (baseOffset > 52) {
      stability -= (baseOffset - 52) * 0.45;
    }

    // Place block on stack
    const placedY = top.y - (top.h / 2 + active.h / 2) + 2;
    const placed = {
      id: active.id,
      name: active.name,
      w: active.w,
      h: active.h,
      x: landedX,
      y: placedY,
      variant: active.variant,
      squash: 1,
      landTime: time
    };
    stack.push(placed);
    blocksPlaced += 1;

    // Points
    let pts = 100;
    if (isPerfect) {
      pts += cfg.comboMultiplier ? 60 * combo : 50;
    }
    score += pts;

    // Kick tower lean slightly according to offset
    towerLeanVel += (dx / 120) * 0.32;

    // Girl & Pig happy hop up onto the new block!
    charJump = 2;
    charJumpVel = 240;

    if (stability <= 8) {
      triggerCollapse(null);
      return;
    }

    // Audio & FX
    if (isPerfect) {
      window.ArchAudio.playPerfect(combo);
      const label = cfg.comboMultiplier && combo > 1
        ? `PERFECT x${combo}! +${pts}`
        : `PERFECT! +${pts}`;
      addPopup(label, landedX, placedY - 24, '#ffe066');
      spawnBurst(landedX, placedY, currentTheme === 'kawaii' ? 16 : 10, 'star');
      charMood = 'celebrate';
      charMoodTimer = 1.2;
    } else {
      window.ArchAudio.playLand(blocksPlaced);
      addPopup(`+${pts}`, landedX, placedY - 20, '#ffffff');
      spawnBurst(landedX, placedY + placed.h / 2, 6, 'dot');
      if (stability < 45) {
        charMood = 'wobble';
        charMoodTimer = 1.4;
      } else {
        charMood = 'celebrate';
        charMoodTimer = 0.6;
      }
    }

    // Pig hard-hat celebration at level 5!
    if (blocksPlaced === 5) {
      window.ArchAudio.playOink();
      charSpeech = { who: 'pig', text: 'hard hat unlocked!', timer: 2.6 };
    } else if (blocksPlaced % 3 === 0) {
      const who = Math.random() < 0.45 ? 'pig' : 'girl';
      const list = who === 'pig' ? cfg.pigQuotes : cfg.quotes;
      if (who === 'pig') window.ArchAudio.playOink();
      charSpeech = {
        who,
        text: list[Math.floor(Math.random() * list.length)],
        timer: 2.2
      };
    }

    // Pan camera upward smoothly to keep top of stack comfortably framed
    const desiredScreenY = height * 0.62;
    const worldTopY = placedY;
    targetCameraY = Math.max(0, desiredScreenY - worldTopY);

    spawnActiveBlock();
  }

  function update(dt) {
    time += dt;

    // Smooth camera follow
    cameraY += (targetCameraY - cameraY) * Math.min(1, dt * 5.2);

    // Gentle spring sway of tower based on stability
    const wobbleAmp = Math.max(0, (70 - stability) / 70) * 0.055;
    const targetLean = Math.sin(time * 2.4) * wobbleAmp;
    towerLeanVel += (targetLean - towerLean) * 14 * dt;
    towerLeanVel *= Math.pow(0.18, dt);
    towerLean += towerLeanVel * dt;

    // Squash decay on placed blocks
    for (let i = 0; i < stack.length; i++) {
      if (stack[i].squash > 0) {
        stack[i].squash = Math.max(0, stack[i].squash - dt * 5.5);
      }
    }

    // Character hop physics
    if (charJump > 0 || charJumpVel > 0) {
      charJump += charJumpVel * dt;
      charJumpVel -= 780 * dt;
      if (charJump <= 0) {
        charJump = 0;
        charJumpVel = 0;
      }
    }

    if (charMoodTimer > 0) {
      charMoodTimer -= dt;
      if (charMoodTimer <= 0 && mode === 'playing') {
        charMood = stability < 45 ? 'wobble' : 'idle';
      }
    }

    if (charSpeech) {
      charSpeech.timer -= dt;
      if (charSpeech.timer <= 0) charSpeech = null;
    }

    // Active block movement
    if (mode === 'playing' && active) {
      if (active.state === 'swing') {
        active.phase += active.speed * dt;
        active.x = active.centerX + Math.sin(active.phase) * active.range;
        const top = stack[stack.length - 1];
        active.y = top.y - 148 + Math.cos(active.phase * 2) * 5;
      } else if (active.state === 'drop') {
        active.vy += 1280 * dt;
        active.y += active.vy * dt;
        active.x += windForce * dt;

        const top = stack[stack.length - 1];
        const targetY = top.y - (top.h / 2 + active.h / 2) + 2;
        if (active.y >= targetY) {
          active.y = targetY;
          handleLanding();
        }
      }
    }

    // Tumbling debris
    for (let i = fallingDebris.length - 1; i >= 0; i--) {
      const d = fallingDebris[i];
      d.vy += 980 * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.angle += d.vAngle * dt;
      if (d.y > height + cameraY + 120) {
        fallingDebris.splice(i, 1);
      }
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += 260 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    // Floating popups
    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y += pop.vy * dt;
      pop.life -= dt;
      if (pop.life <= 0) popups.splice(i, 1);
    }
  }

  function drawSpeechBubble(x, y, text) {
    ctx.save();
    ctx.font = '700 11px "Nunito", "Quicksand", sans-serif';
    const tw = ctx.measureText(text).width;
    const padX = 10;
    const bw = tw + padX * 2;
    const bh = 24;
    const bx = Math.max(12, Math.min(width - bw - 12, x - bw / 2));
    const by = y - bh;

    ctx.fillStyle = currentTheme === 'blueprint' ? 'rgba(13, 52, 102, 0.94)' : 'rgba(255, 255, 255, 0.96)';
    ctx.strokeStyle = currentTheme === 'blueprint' ? '#9be0ff' : '#4a3540';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 10);
    ctx.fill();
    ctx.stroke();

    // Little tail
    ctx.beginPath();
    ctx.moveTo(x - 4, by + bh - 1);
    ctx.lineTo(x, by + bh + 6);
    ctx.lineTo(x + 4, by + bh - 1);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = currentTheme === 'blueprint' ? '#e8f8ff' : '#3a2630';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + bw / 2, by + bh / 2 + 0.5);
    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // 1. WashU Snowy Cartoon Background
    window.ArchBackgrounds.drawBackground(ctx, width, height, cameraY, currentTheme, time);

    // 2. World transform (camera pan + subtle tower lean around foundation)
    ctx.save();
    ctx.translate(0, cameraY);

    const base = stack[0];
    const pivotX = base ? base.x : width / 2;
    const pivotY = base ? base.y + base.h / 2 : getBaseY();

    // Blueprint plumb guide line (Mockup 2 signature feature!)
    if (MOCKUPS[currentTheme].hasPlumbGuide && stack.length > 0 && mode === 'playing') {
      const top = stack[stack.length - 1];
      ctx.save();
      ctx.strokeStyle = 'rgba(130, 232, 255, 0.42)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(top.x, top.y - 210);
      ctx.lineTo(top.x, top.y - top.h / 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Draw stacked tower with realistic sway around foundation pivot
    ctx.save();
    ctx.translate(pivotX, pivotY);
    ctx.rotate(towerLean);
    ctx.translate(-pivotX, -pivotY);

    for (let i = 0; i < stack.length; i++) {
      const b = stack[i];
      ctx.save();
      ctx.translate(b.x, b.y);
      const sx = 1 + b.squash * 0.08;
      const sy = 1 - b.squash * 0.12;
      ctx.scale(sx, sy);
      window.ArchMaterials.drawMaterial(ctx, b.id, b.w, b.h, currentTheme, { variant: b.variant });
      ctx.restore();
    }

    // Draw Girl & Cute Small Pet Pig balancing on top of the highest stacked block!
    if (stack.length > 0) {
      const top = stack[stack.length - 1];
      const surfaceY = top.y - top.h / 2 + 1;
      const girlX = top.x - 16;
      const pigX = top.x + 24;

      window.ArchCharacters.drawGirl(ctx, girlX, surfaceY, {
        mood: charMood,
        time,
        tilt: towerLean,
        jumpOffset: charJump,
        theme: currentTheme
      });

      window.ArchCharacters.drawPig(ctx, pigX, surfaceY, {
        mood: charMood,
        time,
        jumpOffset: charJump * 0.92,
        hasHardHat: blocksPlaced >= 5,
        theme: currentTheme
      });

      if (charSpeech && mode === 'playing') {
        const sx = charSpeech.who === 'pig' ? pigX + 6 : girlX;
        const sy = charSpeech.who === 'pig' ? surfaceY - 36 - charJump : surfaceY - 76 - charJump;
        drawSpeechBubble(sx, sy, charSpeech.text);
      }
    }

    ctx.restore(); // end tower lean

    // 3. Draw active swinging / dropping architectural material
    if (active && mode === 'playing') {
      ctx.save();
      // Cute crane string / drafting cable when swinging
      if (active.state === 'swing') {
        const topAnchorY = active.y - 90;
        ctx.strokeStyle = currentTheme === 'blueprint'
          ? 'rgba(165, 228, 255, 0.7)'
          : (currentTheme === 'kawaii' ? 'rgba(255, 143, 177, 0.8)' : 'rgba(255, 245, 225, 0.75)');
        ctx.lineWidth = 2;
        ctx.setLineDash(currentTheme === 'blueprint' ? [4, 3] : []);
        ctx.beginPath();
        ctx.moveTo(active.centerX, topAnchorY);
        ctx.lineTo(active.x, active.y - active.h / 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Little hook/clip
        ctx.fillStyle = currentTheme === 'kawaii' ? '#ff85a2' : '#ffd166';
        ctx.beginPath();
        ctx.arc(active.x, active.y - active.h / 2 - 2, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.translate(active.x, active.y);
      window.ArchMaterials.drawMaterial(ctx, active.id, active.w, active.h, currentTheme, {
        variant: active.variant
      });
      ctx.restore();
    }

    // 4. Tumbling debris on collapse
    for (let i = 0; i < fallingDebris.length; i++) {
      const d = fallingDebris[i];
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.angle);
      window.ArchMaterials.drawMaterial(ctx, d.id, d.w, d.h, currentTheme, { variant: d.variant });
      ctx.restore();
    }

    // 5. Particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Floating score / combo popups
    for (let i = 0; i < popups.length; i++) {
      const pop = popups[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
      ctx.font = '800 15px "Nunito", "Quicksand", sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = 'rgba(30, 20, 30, 0.55)';
      ctx.lineWidth = 3.5;
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.restore();
    }

    ctx.restore(); // end camera pan

    // Blueprint wind indicator overlay if active
    if (MOCKUPS[currentTheme].hasWind && Math.abs(windForce) > 2 && mode === 'playing') {
      ctx.save();
      ctx.fillStyle = 'rgba(13, 52, 102, 0.78)';
      ctx.strokeStyle = '#9be0ff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(width - 116, 14, 102, 24, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#d7f3ff';
      ctx.font = '700 11px monospace';
      ctx.textAlign = 'center';
      const arrow = windForce > 0 ? '→' : '←';
      ctx.fillText(`DRAFT ${arrow} ${Math.abs(windForce).toFixed(0)}`, width - 65, 30);
      ctx.restore();
    }
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.04, (ts - lastTs) / 1000);
    lastTs = ts;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  function startGame() {
    mode = 'playing';
    overlayStart.classList.add('hidden');
    overlayOver.classList.add('hidden');
    initTower();
  }

  function setMockup(themeId) {
    if (!MOCKUPS[themeId]) return;
    currentTheme = themeId;
    appEl.dataset.theme = themeId;

    mockupButtons.forEach((btn) => {
      const isSelected = btn.dataset.mockup === themeId;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    // Keep current tower if already playing, or re-render seamlessly!
    updateHUD();
    drawNextPreview();
  }

  // Event bindings
  mockupButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setMockup(btn.dataset.mockup);
    });
  });

  startBtn.addEventListener('click', startGame);
  restartBtn.addEventListener('click', startGame);
  resetMiniBtn.addEventListener('click', startGame);

  muteBtn.addEventListener('click', () => {
    const isMuted = window.ArchAudio.toggleMute();
    muteBtn.textContent = isMuted ? '🔇 Sound Off' : '🔊 Sound On';
  });

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (mode === 'start') {
      startGame();
    } else if (mode === 'playing') {
      dropActive();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowDown' || e.code === 'Enter') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      if (mode === 'start') {
        startGame();
      } else if (mode === 'playing') {
        dropActive();
      } else if (mode === 'gameover') {
        startGame();
      }
    }
  });

  window.addEventListener('resize', () => {
    resizeCanvas();
    if (stack.length > 0 && mode === 'start') {
      initTower();
    }
  });

  // Boot
  resizeCanvas();
  setMockup('storybook');
  initTower();
  requestAnimationFrame(loop);
})();

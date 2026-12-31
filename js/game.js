// Core interactive Architecture School Survival stacking engine
// Supports 3 distinct scenes/mockups:
// 1) 'storybook' — Snowing Brookings Quad
// 2) 'blueprint' — Danforth Dorm (South 40)
// 3) 'kawaii'    — Sam Fox School (Pink)

(function () {
  const MOCKUPS = {
    storybook: {
      id: 'storybook',
      title: 'Brookings Quad',
      swingSpeedBase: 1.55,
      swingSpeedStep: 0.065,
      maxOverhangRatio: 0.62,
      perfectTolerance: 10,
      hasPlumbGuide: false,
      comboMultiplier: false,
      startPrompt: 'Click, tap, or press Space to drop architecture supplies onto the stack!',
      collapseLines: [
        'Studio crit survived… mostly!',
        'The foamcore gave in to gravity!',
        'Time for hot cocoa on the Quad!'
      ]
    },
    blueprint: {
      id: 'blueprint',
      title: 'Danforth Dorm',
      swingSpeedBase: 1.7,
      swingSpeedStep: 0.07,
      maxOverhangRatio: 0.58,
      perfectTolerance: 9,
      hasPlumbGuide: true,
      comboMultiplier: false,
      startPrompt: 'Line up each studio supply along the guide and build past the South 40 clocktower!',
      collapseLines: [
        'Cantilever exceeded structural limit!',
        'Back to the cutting mat for Revision 2!',
        'Late-night dorm desk collapse!'
      ]
    },
    kawaii: {
      id: 'kawaii',
      title: 'Sam Fox',
      swingSpeedBase: 1.65,
      swingSpeedStep: 0.075,
      maxOverhangRatio: 0.6,
      perfectTolerance: 12,
      hasPlumbGuide: false,
      comboMultiplier: true,
      startPrompt: 'Stack studio supplies outside Sam Fox and chain combos for extra points!',
      collapseLines: [
        'Whoopsie! Piggy tumble!',
        'Too much caffeine, too little glue!',
        'So cute though — try one more tower!'
      ]
    }
  };

  // DOM references
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const appEl = document.getElementById('app');

  const scoreValEl = document.getElementById('scoreVal');
  const bestValEl = document.getElementById('bestVal');
  const heightValEl = document.getElementById('heightVal');
  const stabilityFillEl = document.getElementById('stabilityFill');
  const stabilityTextEl = document.getElementById('stabilityText');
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

  let stack = [];
  let active = null;
  let nextMat = null;
  let fallingDebris = [];
  let particles = [];
  let popups = [];

  let score = 0;
  let combo = 0;
  let blocksPlaced = 0;
  let stability = 100;
  let towerLean = 0;
  let towerLeanVel = 0;
  let cameraY = 0;
  let targetCameraY = 0;

  let charMood = 'idle';
  let charMoodTimer = 0;
  let charJump = 0;
  let charJumpVel = 0;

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
    const hoverHeight = topBlock.y - 142;
    const speed = cfg.swingSpeedBase + Math.min(blocksPlaced, 18) * cfg.swingSpeedStep;
    const range = Math.min(width * 0.28, 210);

    active = {
      id: mat.id,
      name: mat.name,
      w: mat.width,
      h: mat.height,
      variant: mat.variant || 0,
      state: 'glide', // 'glide' | 'drop'
      phase: Math.random() < 0.5 ? -Math.PI * 0.45 : Math.PI * 0.45,
      speed,
      range,
      centerX: width / 2,
      x: width / 2,
      y: hoverHeight,
      vy: 0
    };

    updateHUD();
  }

  function addPopup(text, x, y, color) {
    popups.push({
      text,
      x,
      y,
      vy: -42,
      life: 0.95,
      maxLife: 0.95,
      color: color || '#ffffff'
    });
  }

  function spawnBurst(x, y, count) {
    const palette =
      currentTheme === 'kawaii'
        ? ['#ff85a2', '#ffd166', '#4ecdc4', '#ffffff']
        : currentTheme === 'blueprint'
          ? ['#9be0ff', '#ffffff', '#38d9a9']
          : ['#ffd97d', '#ffffff', '#4ecdc4', '#ff9eb5'];

    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 45 + Math.random() * 90;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        r: 2.4 + Math.random() * 3.2,
        color: palette[i % palette.length],
        life: 0.7 + Math.random() * 0.4,
        maxLife: 1.0
      });
    }
  }

  function dropActive() {
    if (mode !== 'playing' || !active || active.state !== 'glide') return;
    active.state = 'drop';
    active.vy = 180;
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

    const prevBest = loadBest(currentTheme);
    const newBest = Math.max(prevBest, score);
    saveBest(currentTheme, newBest);
    updateHUD();

    setTimeout(() => {
      if (mode !== 'gameover') return;
      overTitleEl.textContent = 'Game Over';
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
      triggerCollapse(active);
      return;
    }

    const overhangRatio = absDx / maxAllowed;
    const isPerfect = absDx <= cfg.perfectTolerance;

    let landedX = active.x;
    if (isPerfect) {
      landedX = top.x + dx * 0.2;
      combo += 1;
      stability = Math.min(100, stability + 9);
    } else {
      combo = 0;
      stability -= overhangRatio * 24;
    }

    let sumX = 0;
    for (let i = 1; i < stack.length; i++) sumX += stack[i].x;
    sumX += landedX;
    const avgX = sumX / stack.length;
    const baseOffset = Math.abs(avgX - stack[0].x);
    if (baseOffset > 52) {
      stability -= (baseOffset - 52) * 0.45;
    }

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

    let pts = 100;
    if (isPerfect) {
      pts += cfg.comboMultiplier ? 60 * combo : 50;
    }
    score += pts;

    towerLeanVel += (dx / 120) * 0.32;

    // Girl & Pig hop up onto the newly placed block
    charJump = 2;
    charJumpVel = 240;

    if (stability <= 8) {
      triggerCollapse(null);
      return;
    }

    if (isPerfect) {
      window.ArchAudio.playPerfect(combo);
      const label = cfg.comboMultiplier && combo > 1 ? `x${combo} +${pts}` : `+${pts}`;
      addPopup(label, landedX, placedY - 22, '#ffe066');
      spawnBurst(landedX, placedY, currentTheme === 'kawaii' ? 14 : 9);
      charMood = 'celebrate';
      charMoodTimer = 1.0;
    } else {
      window.ArchAudio.playLand(blocksPlaced);
      addPopup(`+${pts}`, landedX, placedY - 18, '#ffffff');
      spawnBurst(landedX, placedY + placed.h / 2, 5);
      if (stability < 45) {
        charMood = 'wobble';
        charMoodTimer = 1.4;
      } else {
        charMood = 'celebrate';
        charMoodTimer = 0.55;
      }
    }

    if (blocksPlaced === 5) {
      window.ArchAudio.playOink();
    }

    const desiredScreenY = height * 0.62;
    targetCameraY = Math.max(0, desiredScreenY - placedY);

    spawnActiveBlock();
  }

  function update(dt) {
    time += dt;

    cameraY += (targetCameraY - cameraY) * Math.min(1, dt * 5.2);

    const wobbleAmp = Math.max(0, (70 - stability) / 70) * 0.055;
    const targetLean = Math.sin(time * 2.4) * wobbleAmp;
    towerLeanVel += (targetLean - towerLean) * 14 * dt;
    towerLeanVel *= Math.pow(0.18, dt);
    towerLean += towerLeanVel * dt;

    for (let i = 0; i < stack.length; i++) {
      if (stack[i].squash > 0) {
        stack[i].squash = Math.max(0, stack[i].squash - dt * 5.5);
      }
    }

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

    if (mode === 'playing' && active) {
      if (active.state === 'glide') {
        active.phase += active.speed * dt;
        active.x = active.centerX + Math.sin(active.phase) * active.range;
        const top = stack[stack.length - 1];
        active.y = top.y - 142;
      } else if (active.state === 'drop') {
        active.vy += 1350 * dt;
        active.y += active.vy * dt;

        const top = stack[stack.length - 1];
        const targetY = top.y - (top.h / 2 + active.h / 2) + 2;
        if (active.y >= targetY) {
          active.y = targetY;
          handleLanding();
        }
      }
    }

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

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vy += 260 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const pop = popups[i];
      pop.y += pop.vy * dt;
      pop.life -= dt;
      if (pop.life <= 0) popups.splice(i, 1);
    }
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // 1. Distinct WashU Snowy Background
    window.ArchBackgrounds.drawBackground(ctx, width, height, cameraY, currentTheme, time);

    // 2. World transform
    ctx.save();
    ctx.translate(0, cameraY);

    const base = stack[0];
    const pivotX = base ? base.x : width / 2;
    const pivotY = base ? base.y + base.h / 2 : getBaseY();

    // Subtle vertical alignment guide for Danforth Blueprint mockup
    if (MOCKUPS[currentTheme].hasPlumbGuide && stack.length > 0 && mode === 'playing') {
      const top = stack[stack.length - 1];
      ctx.save();
      ctx.strokeStyle = 'rgba(130, 232, 255, 0.35)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(top.x, top.y - 190);
      ctx.lineTo(top.x, top.y - top.h / 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Stacked tower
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

    // Juah in the center with her brownish Pomeranian (left) and cute pet pig (right)!
    if (stack.length > 0) {
      const top = stack[stack.length - 1];
      const surfaceY = top.y - top.h / 2 + 1;
      const pomX = top.x - 36;
      const girlX = top.x;
      const pigX = top.x + 36;

      window.ArchCharacters.drawPomeranian(ctx, pomX, surfaceY, {
        mood: charMood,
        time,
        jumpOffset: charJump * 0.95,
        theme: currentTheme
      });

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
        jumpOffset: charJump * 0.9,
        hasHardHat: blocksPlaced >= 5,
        theme: currentTheme
      });
    }

    ctx.restore();

    // 3. Active architecture material gliding cleanly above (no tether/string!)
    if (active && mode === 'playing') {
      ctx.save();
      ctx.translate(active.x, active.y);
      window.ArchMaterials.drawMaterial(ctx, active.id, active.w, active.h, currentTheme, {
        variant: active.variant
      });
      ctx.restore();
    }

    // 4. Tumbling debris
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

    // 6. Floating score popups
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

    ctx.restore();
  }

  function loop(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.04, (ts - lastTs) / 1000);
    lastTs = ts;

    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  function blurFocused() {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
  }

  function startGame() {
    blurFocused();
    mode = 'playing';
    overlayStart.classList.add('hidden');
    overlayOver.classList.add('hidden');
    initTower();
  }

  function setMockup(themeId) {
    if (!MOCKUPS[themeId]) return;
    blurFocused();
    currentTheme = themeId;
    appEl.dataset.theme = themeId;

    mockupButtons.forEach((btn) => {
      const isSelected = btn.dataset.mockup === themeId;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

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
    blurFocused();
    const isMuted = window.ArchAudio.toggleMute();
    muteBtn.textContent = isMuted ? '🔇 Sound Off' : '🔊 Sound On';
  });

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    blurFocused();
    if (mode === 'start') {
      startGame();
    } else if (mode === 'playing') {
      dropActive();
    }
  });

  // Always capture Space / ArrowDown cleanly on laptop keyboards!
  window.addEventListener('keydown', (e) => {
    const isSpace = e.code === 'Space' || e.key === ' ' || e.keyCode === 32;
    const isDown = e.code === 'ArrowDown' || e.key === 'ArrowDown';
    const isEnter = e.code === 'Enter' || e.key === 'Enter';

    if (isSpace || isDown) {
      e.preventDefault();
      if (e.repeat) return;
      if (mode === 'start') {
        startGame();
      } else if (mode === 'playing') {
        dropActive();
      } else if (mode === 'gameover') {
        startGame();
      }
      return;
    }

    if (isEnter && mode !== 'playing') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      startGame();
    }
  });

  window.addEventListener('resize', () => {
    const oldWidth = width;
    resizeCanvas();
    const dx = (width - oldWidth) / 2;
    if (stack.length > 0) {
      if (mode === 'start') {
        initTower();
      } else {
        for (let i = 0; i < stack.length; i++) stack[i].x += dx;
        if (active) {
          active.centerX = width / 2;
          active.x += dx;
          active.range = Math.min(width * 0.28, 210);
        }
      }
    }
  });

  // Boot
  resizeCanvas();
  setMockup('storybook');
  initTower();
  requestAnimationFrame(loop);
})();

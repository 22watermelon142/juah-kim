// Juah Kim — 7-Level WashU Campus Walk Stacking Game
// Sam Fox -> Hillman -> Brookings Quad -> Olin Library -> DUC -> BD -> Danforth House (End Goal!)

(function () {
  const LEVELS = [
    {
      id: 'sam-fox',
      num: 1,
      name: 'Sam Fox',
      uiTheme: 'kawaii',
      target: 6,
      swingSpeedBase: 1.5,
      swingSpeedStep: 0.055,
      maxOverhangRatio: 0.62,
      perfectTolerance: 11
    },
    {
      id: 'hillman',
      num: 2,
      name: 'Hillman',
      uiTheme: 'storybook',
      target: 6,
      swingSpeedBase: 1.6,
      swingSpeedStep: 0.06,
      maxOverhangRatio: 0.61,
      perfectTolerance: 11
    },
    {
      id: 'brookings',
      num: 3,
      name: 'Brookings Quad',
      uiTheme: 'storybook',
      target: 7,
      swingSpeedBase: 1.68,
      swingSpeedStep: 0.06,
      maxOverhangRatio: 0.6,
      perfectTolerance: 10
    },
    {
      id: 'olin',
      num: 4,
      name: 'Olin Library',
      uiTheme: 'blueprint',
      target: 7,
      swingSpeedBase: 1.76,
      swingSpeedStep: 0.065,
      maxOverhangRatio: 0.59,
      perfectTolerance: 10
    },
    {
      id: 'duc',
      num: 5,
      name: 'DUC',
      uiTheme: 'storybook',
      target: 8,
      swingSpeedBase: 1.84,
      swingSpeedStep: 0.065,
      maxOverhangRatio: 0.58,
      perfectTolerance: 10
    },
    {
      id: 'bd',
      num: 6,
      name: 'BD',
      uiTheme: 'storybook',
      target: 8,
      swingSpeedBase: 1.92,
      swingSpeedStep: 0.07,
      maxOverhangRatio: 0.57,
      perfectTolerance: 9
    },
    {
      id: 'danforth',
      num: 7,
      name: 'Danforth House',
      uiTheme: 'blueprint',
      target: 9,
      swingSpeedBase: 2.0,
      swingSpeedStep: 0.07,
      maxOverhangRatio: 0.56,
      perfectTolerance: 9,
      isGoal: true
    }
  ];

  // DOM references
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const appEl = document.getElementById('app');

  const scoreValEl = document.getElementById('scoreVal');
  const bestValEl = document.getElementById('bestVal');
  const heightValEl = document.getElementById('heightVal');
  const progressTitleEl = document.getElementById('progressTitle');
  const progressTextEl = document.getElementById('progressText');
  const progressFillEl = document.getElementById('progressFill');
  const stabilityFillEl = document.getElementById('stabilityFill');
  const stabilityTextEl = document.getElementById('stabilityText');
  const nextNameEl = document.getElementById('nextName');
  const nextTipEl = document.getElementById('nextTip');
  const nextPreviewCanvas = document.getElementById('nextPreviewCanvas');
  const nextPreviewCtx = nextPreviewCanvas.getContext('2d');

  const overlayStart = document.getElementById('overlayStart');
  const overlayClear = document.getElementById('overlayClear');
  const overlayOver = document.getElementById('overlayOver');

  const startTitleEl = document.getElementById('startTitle');
  const startDescEl = document.getElementById('startDesc');
  const startBtn = document.getElementById('startBtn');

  const clearTitleEl = document.getElementById('clearTitle');
  const clearDescEl = document.getElementById('clearDesc');
  const clearScoreEl = document.getElementById('clearScore');
  const clearNextBtn = document.getElementById('clearNextBtn');
  const cozyBedBtn = document.getElementById('cozyBedBtn');
  const clearBeginBtn = document.getElementById('clearBeginBtn');
  const cozyBar = document.getElementById('cozyBar');
  const cozyEndlessBtn = document.getElementById('cozyEndlessBtn');
  const cozyRestartBtn = document.getElementById('cozyRestartBtn');

  const overTitleEl = document.getElementById('overTitle');
  const overScoreEl = document.getElementById('overScore');
  const overBlocksEl = document.getElementById('overBlocks');
  const overBestEl = document.getElementById('overBest');
  const restartBtn = document.getElementById('restartBtn');
  const overBeginBtn = document.getElementById('overBeginBtn');

  const muteBtn = document.getElementById('muteBtn');
  const resetMiniBtn = document.getElementById('resetMiniBtn');
  const levelButtons = Array.from(document.querySelectorAll('.level-btn'));

  // Game state
  let levelIndex = 0;
  let clearedLevels = new Set();
  let endlessMode = false;
  let mode = 'start'; // 'start' | 'playing' | 'cleared' | 'cozy' | 'gameover'
  let cozyElapsed = 0;
  let time = 0;
  let lastTs = 0;

  let width = 640;
  let height = 640;

  let stack = [];
  let active = null;
  let nextMat = null;
  let fallingDebris = [];
  let particles = [];
  let popups = [];

  let totalScore = 0;
  let levelStartScore = 0;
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

  function getLevel() {
    return LEVELS[levelIndex];
  }

  function loadBest() {
    try {
      return parseInt(localStorage.getItem('juah_kim_washu_best') || '0', 10) || 0;
    } catch {
      return 0;
    }
  }

  function saveBest(val) {
    try {
      localStorage.setItem('juah_kim_washu_best', String(val));
    } catch {}
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, Math.floor(rect.width));
    height = Math.max(420, Math.floor(rect.height));
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawNextPreview() {
    const w = nextPreviewCanvas.width;
    const h = nextPreviewCanvas.height;
    nextPreviewCtx.clearRect(0, 0, w, h);
    if (!nextMat) return;
    const lvl = getLevel();
    nextPreviewCtx.save();
    nextPreviewCtx.translate(w / 2, h / 2);
    const scale = Math.min((w - 16) / nextMat.width, (h - 10) / nextMat.height, 0.88);
    nextPreviewCtx.scale(scale, scale);
    window.ArchMaterials.drawMaterial(
      nextPreviewCtx,
      nextMat.id,
      nextMat.width,
      nextMat.height,
      lvl.uiTheme,
      { variant: nextMat.variant }
    );
    nextPreviewCtx.restore();
  }

  function updateLevelPills() {
    levelButtons.forEach((btn, idx) => {
      const lvl = LEVELS[idx];
      const isCurrent = idx === levelIndex;
      const isDone = clearedLevels.has(lvl.id);
      btn.classList.toggle('active', isCurrent);
      btn.classList.toggle('cleared', isDone && !isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
      const check = isDone ? '✓ ' : `${lvl.num}. `;
      btn.textContent = `${check}${lvl.name}`;
    });
  }

  function updateHUD() {
    const lvl = getLevel();
    appEl.dataset.theme = lvl.uiTheme;
    scoreValEl.textContent = String(totalScore);
    bestValEl.textContent = String(Math.max(loadBest(), totalScore));
    heightValEl.textContent = `${(blocksPlaced * 2.5).toFixed(1)} ft`;

    // Building clearance progress
    if (endlessMode) {
      progressTitleEl.textContent = `Lv. ${lvl.num} · ${lvl.name} (Endless)`;
      progressTextEl.textContent = `${blocksPlaced} stacked`;
      progressFillEl.style.width = '100%';
    } else {
      progressTitleEl.textContent = `Lv. ${lvl.num} / ${LEVELS.length} · ${lvl.name}`;
      progressTextEl.textContent = `${Math.min(blocksPlaced, lvl.target)} / ${lvl.target}`;
      const pct = Math.min(100, Math.round((blocksPlaced / lvl.target) * 100));
      progressFillEl.style.width = `${pct}%`;
    }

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

    startTitleEl.textContent = `Level ${lvl.num}: ${lvl.name}`;
    startDescEl.textContent = lvl.isGoal
      ? `Final stop! Stack ${lvl.target} studio supplies to reach Danforth House.`
      : `Stack ${lvl.target} studio supplies to clear ${lvl.name} and move on to ${LEVELS[levelIndex + 1].name}.`;

    updateLevelPills();
  }

  function getBaseY() {
    return height - 64;
  }

  function initTower() {
    stack = [];
    fallingDebris = [];
    particles = [];
    popups = [];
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
    const lvl = getLevel();
    const mat = nextMat || window.ArchMaterials.getRandomMaterial(blocksPlaced + 1);
    nextMat = window.ArchMaterials.getRandomMaterial(blocksPlaced + 2);

    const topBlock = stack[stack.length - 1];
    const hoverHeight = topBlock.y - 142;
    const speed = lvl.swingSpeedBase + Math.min(blocksPlaced, 18) * lvl.swingSpeedStep;
    const range = Math.min(width * 0.28, 210);

    active = {
      id: mat.id,
      name: mat.name,
      w: mat.width,
      h: mat.height,
      variant: mat.variant || 0,
      state: 'glide',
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
    const palette = ['#ff85a2', '#ffd166', '#4ecdc4', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = 45 + Math.random() * 95;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35,
        r: 2.5 + Math.random() * 3.4,
        color: palette[i % palette.length],
        life: 0.75 + Math.random() * 0.45,
        maxLife: 1.1
      });
    }
  }

  function dropActive() {
    if (mode !== 'playing' || !active || active.state !== 'glide') return;
    active.state = 'drop';
    active.vy = 180;
    window.ArchAudio.playDrop();
  }

  function triggerLevelClear() {
    const lvl = getLevel();
    mode = 'cleared';
    active = null;
    clearedLevels.add(lvl.id);
    charMood = 'celebrate';
    charMoodTimer = 3;

    const top = stack[stack.length - 1];
    spawnBurst(top.x, top.y - 40, 26);
    window.ArchAudio.playPerfect(5);

    const newBest = Math.max(loadBest(), totalScore);
    saveBest(newBest);
    updateHUD();

    if (lvl.isGoal) {
      clearTitleEl.textContent = 'Danforth House Reached!';
      clearDescEl.textContent = 'You made it all the way across WashU from Sam Fox to Danforth House!';
      cozyBedBtn.classList.remove('hidden');
      clearNextBtn.textContent = 'Keep Stacking (Endless)';
      clearNextBtn.classList.remove('primary-btn');
      clearNextBtn.classList.add('secondary-btn');
      clearBeginBtn.textContent = 'Play Again from Sam Fox';
    } else {
      const nextLvl = LEVELS[levelIndex + 1];
      clearTitleEl.textContent = `${lvl.name} Cleared!`;
      clearDescEl.textContent = `Next stop on campus: ${nextLvl.name} (Level ${nextLvl.num} of ${LEVELS.length}).`;
      cozyBedBtn.classList.add('hidden');
      clearNextBtn.textContent = `Continue to ${nextLvl.name} →`;
      clearNextBtn.classList.add('primary-btn');
      clearNextBtn.classList.remove('secondary-btn');
      clearBeginBtn.textContent = 'Restart from Sam Fox';
    }
    clearScoreEl.textContent = String(totalScore);

    setTimeout(() => {
      if (mode === 'cleared') overlayClear.classList.remove('hidden');
    }, 520);
  }

  function triggerCollapse(missedBlock) {
    mode = 'gameover';
    charMood = 'fall';
    window.ArchAudio.playCollapse();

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

    const newBest = Math.max(loadBest(), totalScore);
    saveBest(newBest);
    updateHUD();

    const lvl = getLevel();
    setTimeout(() => {
      if (mode !== 'gameover') return;
      overTitleEl.textContent = 'Game Over';
      overScoreEl.textContent = String(totalScore);
      overBlocksEl.textContent = String(blocksPlaced);
      overBestEl.textContent = String(newBest);
      restartBtn.textContent = `Continue (${lvl.name})`;
      overlayOver.classList.remove('hidden');
    }, 680);
  }

  function handleLanding() {
    const lvl = getLevel();
    const top = stack[stack.length - 1];
    const dx = active.x - top.x;
    const absDx = Math.abs(dx);
    const maxAllowed = (top.w * 0.5 + active.w * 0.5) * lvl.maxOverhangRatio;

    if (absDx > maxAllowed) {
      triggerCollapse(active);
      return;
    }

    const overhangRatio = absDx / maxAllowed;
    const isPerfect = absDx <= lvl.perfectTolerance;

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

    let pts = 100 + (isPerfect ? 50 + Math.min(combo, 5) * 20 : 0);
    totalScore += pts;

    towerLeanVel += (dx / 120) * 0.32;
    charJump = 2;
    charJumpVel = 240;

    if (stability <= 8) {
      triggerCollapse(null);
      return;
    }

    if (isPerfect) {
      window.ArchAudio.playPerfect(combo);
      addPopup(combo > 1 ? `x${combo} +${pts}` : `+${pts}`, landedX, placedY - 22, '#ffe066');
      spawnBurst(landedX, placedY, 12);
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

    // Check building clearance!
    if (!endlessMode && blocksPlaced >= lvl.target) {
      triggerLevelClear();
      return;
    }

    spawnActiveBlock();
  }

  function update(dt) {
    time += dt;
    if (mode === 'cozy') {
      cozyElapsed += dt;
      return;
    }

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

    if (mode === 'cozy') {
      window.ArchCharacters.drawCozyBedScene(ctx, width, height, cozyElapsed, time);
      return;
    }

    const lvl = getLevel();

    // 1. Level's WashU Campus Building Background
    window.ArchBackgrounds.drawBackground(ctx, width, height, cameraY, lvl.id, time);

    // 2. World transform
    ctx.save();
    ctx.translate(0, cameraY);

    const base = stack[0];
    const pivotX = base ? base.x : width / 2;
    const pivotY = base ? base.y + base.h / 2 : getBaseY();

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
      window.ArchMaterials.drawMaterial(ctx, b.id, b.w, b.h, lvl.uiTheme, { variant: b.variant });
      ctx.restore();
    }

    // Juah in the center with her fluffy brownish Pomeranian (left) and cute pet pig (right)!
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
        theme: lvl.uiTheme
      });

      window.ArchCharacters.drawGirl(ctx, girlX, surfaceY, {
        mood: charMood,
        time,
        tilt: towerLean,
        jumpOffset: charJump,
        theme: lvl.uiTheme
      });

      window.ArchCharacters.drawPig(ctx, pigX, surfaceY, {
        mood: charMood,
        time,
        jumpOffset: charJump * 0.9,
        hasHardHat: blocksPlaced >= 5,
        theme: lvl.uiTheme
      });
    }

    ctx.restore();

    // 3. Active gliding material (no tether!)
    if (active && mode === 'playing') {
      ctx.save();
      ctx.translate(active.x, active.y);
      window.ArchMaterials.drawMaterial(ctx, active.id, active.w, active.h, lvl.uiTheme, {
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
      window.ArchMaterials.drawMaterial(ctx, d.id, d.w, d.h, lvl.uiTheme, { variant: d.variant });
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

  function hideAllOverlays() {
    overlayStart.classList.add('hidden');
    overlayClear.classList.add('hidden');
    overlayOver.classList.add('hidden');
    cozyBar.classList.add('hidden');
  }

  function startCozyBedEnding() {
    blurFocused();
    mode = 'cozy';
    cozyElapsed = 0;
    hideAllOverlays();
    window.ArchAudio.playPerfect(4);
    setTimeout(() => {
      if (mode === 'cozy') cozyBar.classList.remove('hidden');
    }, 1800);
  }

  function startCurrentLevel(keepScore) {
    blurFocused();
    if (!keepScore) {
      totalScore = levelStartScore;
    } else {
      levelStartScore = totalScore;
    }
    endlessMode = false;
    mode = 'playing';
    hideAllOverlays();
    initTower();
  }

  function restartFromBeginning() {
    blurFocused();
    levelIndex = 0;
    clearedLevels.clear();
    totalScore = 0;
    levelStartScore = 0;
    endlessMode = false;
    mode = 'playing';
    hideAllOverlays();
    initTower();
  }

  function continueAfterClear() {
    blurFocused();
    const lvl = getLevel();
    if (lvl.isGoal) {
      // Keep stacking endlessly on Danforth House!
      endlessMode = true;
      mode = 'playing';
      hideAllOverlays();
      spawnActiveBlock();
      updateHUD();
    } else {
      levelIndex += 1;
      levelStartScore = totalScore;
      endlessMode = false;
      mode = 'playing';
      hideAllOverlays();
      initTower();
    }
  }

  function jumpToLevel(idx) {
    if (idx < 0 || idx >= LEVELS.length) return;
    blurFocused();
    levelIndex = idx;
    endlessMode = false;
    levelStartScore = totalScore;
    hideAllOverlays();
    mode = 'playing';
    initTower();
  }

  // Event bindings
  levelButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => jumpToLevel(idx));
  });

  startBtn.addEventListener('click', () => startCurrentLevel(true));
  clearNextBtn.addEventListener('click', continueAfterClear);
  cozyBedBtn.addEventListener('click', startCozyBedEnding);
  cozyEndlessBtn.addEventListener('click', continueAfterClear);
  cozyRestartBtn.addEventListener('click', restartFromBeginning);
  clearBeginBtn.addEventListener('click', restartFromBeginning);
  restartBtn.addEventListener('click', () => startCurrentLevel(false));
  overBeginBtn.addEventListener('click', restartFromBeginning);
  resetMiniBtn.addEventListener('click', restartFromBeginning);

  muteBtn.addEventListener('click', () => {
    blurFocused();
    const isMuted = window.ArchAudio.toggleMute();
    muteBtn.textContent = isMuted ? '🔇 Sound Off' : '🔊 Sound On';
  });

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    blurFocused();
    if (mode === 'start') {
      startCurrentLevel(true);
    } else if (mode === 'playing') {
      dropActive();
    }
  });

  window.addEventListener('keydown', (e) => {
    const isSpace = e.code === 'Space' || e.key === ' ' || e.keyCode === 32;
    const isDown = e.code === 'ArrowDown' || e.key === 'ArrowDown';
    const isEnter = e.code === 'Enter' || e.key === 'Enter';

    if (isSpace || isDown) {
      e.preventDefault();
      if (e.repeat) return;
      if (mode === 'start') {
        startCurrentLevel(true);
      } else if (mode === 'playing') {
        dropActive();
      } else if (mode === 'cleared') {
        continueAfterClear();
      } else if (mode === 'gameover') {
        startCurrentLevel(false);
      }
      return;
    }

    if (isEnter && mode !== 'playing') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      if (mode === 'cleared') continueAfterClear();
      else startCurrentLevel(mode === 'start');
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

  // Boot at Level 1 (Sam Fox)
  resizeCanvas();
  initTower();
  requestAnimationFrame(loop);
})();

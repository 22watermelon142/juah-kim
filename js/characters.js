// Cute cartoon characters:
// 1) Asian woman with medium-length shoulder-length black hair, white puffer jacket,
//    black pants, and teal-and-white shoes!
// 2) Her adorable small pink pet pig (architecture assistant, earns tiny hard hat at level 5+)

window.ArchCharacters = (function () {
  function drawGirl(ctx, x, y, state) {
    // state: { mood: 'idle'|'wobble'|'celebrate'|'fall', time, tilt, jumpOffset, theme }
    const t = state.time || 0;
    const mood = state.mood || 'idle';
    const jump = state.jumpOffset || 0;
    const breathe = Math.sin(t * 3.2) * 1.3;
    const outline = state.theme === 'blueprint' ? '#1c2b3a' : '#2f2228';

    ctx.save();
    ctx.translate(x, y - jump);
    if (mood === 'wobble') {
      ctx.rotate(Math.sin(t * 14) * 0.08 + (state.tilt || 0) * 0.4);
    } else if (mood === 'fall') {
      ctx.rotate(Math.sin(t * 18) * 0.28);
    } else if (mood === 'celebrate') {
      ctx.rotate(Math.sin(t * 10) * 0.06);
    }

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Ground shadow on top of block
    if (jump < 20) {
      ctx.fillStyle = 'rgba(30, 20, 30, 0.18)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 18 * (1 - jump / 35), 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- TEAL AND WHITE SHOES ---
    const drawShoe = (sx, flip) => {
      ctx.save();
      ctx.translate(sx, -4);
      // White chunky sneaker sole
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-8, 0, 16, 4.5, 2.5);
      ctx.fill();
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Teal upper sneaker body
      ctx.fillStyle = '#1fb5a9';
      ctx.beginPath();
      ctx.moveTo(-7, 0);
      ctx.quadraticCurveTo(-6, -7, 0, -6.5);
      ctx.quadraticCurveTo(6.5, -6, 7.5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // White sneaker stripe / laces detail
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-2 * flip, -4.5);
      ctx.lineTo(2.5 * flip, -2.5);
      ctx.moveTo(-1 * flip, -2.8);
      ctx.lineTo(3 * flip, -1.2);
      ctx.stroke();
      ctx.restore();
    };

    const legSpread = mood === 'wobble' ? 9 : 6.5;
    drawShoe(-legSpread, -1);
    drawShoe(legSpread, 1);

    // --- RELAXED WIDE-LEG BLACK PANTS ---
    ctx.fillStyle = '#1b1d24';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    // Left wide leg
    ctx.beginPath();
    ctx.roundRect(-legSpread - 5.5, -24, 11.5, 18, 3.5);
    ctx.fill();
    ctx.stroke();
    // Right wide leg
    ctx.beginPath();
    ctx.roundRect(legSpread - 6, -24, 11.5, 18, 3.5);
    ctx.fill();
    ctx.stroke();
    // Subtle crease highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.11)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-legSpread - 1.2, -21);
    ctx.lineTo(-legSpread - 1.2, -9);
    ctx.moveTo(legSpread - 1.2, -21);
    ctx.lineTo(legSpread - 1.2, -9);
    ctx.stroke();

    // --- BACK HAIR & CUTE MESSY SIDE BUN (Black hair tucked into scarf!) ---
    const headY = -53 + breathe;
    ctx.fillStyle = '#1b1a21';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.7;

    // Cute messy bun peeking out on the upper-left side (just like her photo!)
    ctx.beginPath();
    ctx.ellipse(-14.5, headY - 7.5, 5.2, 4.4, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Soft shoulder-length back hair tucked into the cozy scarf
    ctx.beginPath();
    ctx.moveTo(-15.5, headY - 4);
    ctx.quadraticCurveTo(-18, headY + 9, -15, headY + 18);
    ctx.quadraticCurveTo(0, headY + 21, 15, headY + 18);
    ctx.quadraticCurveTo(18, headY + 9, 15.5, headY - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // --- WARM CREAM-WHITE PUFFER JACKET ---
    const bodyY = -43 + breathe * 0.7;

    // Puffer arms
    const armAngle =
      mood === 'wobble' ? -0.95 + Math.sin(t * 16) * 0.25 :
      mood === 'celebrate' ? -2.2 + Math.sin(t * 12) * 0.2 :
      mood === 'fall' ? -2.5 :
      0.32 + Math.sin(t * 3.2) * 0.06;

    const drawPufferArm = (side) => {
      ctx.save();
      ctx.translate(side * 13.5, bodyY + 6);
      ctx.rotate(side * armAngle);
      // Warm cream-white puffy sleeve
      ctx.fillStyle = '#f6efe4';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-5, -2, 10, 17, 5);
      ctx.fill();
      ctx.stroke();
      // Sleeve baffle stitch
      ctx.strokeStyle = '#d8cdbc';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-4, 6);
      ctx.lineTo(4, 6);
      ctx.stroke();
      // Cute hand
      ctx.fillStyle = '#f5cfb2';
      ctx.beginPath();
      ctx.arc(0, 16, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    };

    drawPufferArm(-1);
    drawPufferArm(1);

    // Main cream-white puffer torso
    ctx.fillStyle = '#faf4ea';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.roundRect(-14.5, bodyY, 29, 23, 9);
    ctx.fill();
    ctx.stroke();

    // Soft warm shading on puffer bottom
    ctx.fillStyle = 'rgba(218, 204, 184, 0.45)';
    ctx.beginPath();
    ctx.roundRect(-13, bodyY + 13, 26, 8.5, 6);
    ctx.fill();

    // Quilted horizontal puffer seams
    ctx.strokeStyle = '#d8cdbc';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-13, bodyY + 8);
    ctx.quadraticCurveTo(0, bodyY + 10, 13, bodyY + 8);
    ctx.moveTo(-13.5, bodyY + 16);
    ctx.quadraticCurveTo(0, bodyY + 18, 13.5, bodyY + 16);
    ctx.stroke();

    // --- CHUNKY CREAM FRINGED WINTER SCARF (Signature look from her photo!) ---
    const scarfY = bodyY + 1;

    // Two long hanging scarf tails down the front of the jacket
    ctx.fillStyle = '#f4ebdc';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.5;
    // Left longer scarf panel
    ctx.beginPath();
    ctx.roundRect(-9.5, scarfY + 5, 9, 20, 2.5);
    ctx.fill();
    ctx.stroke();
    // Right scarf panel
    ctx.beginPath();
    ctx.roundRect(1, scarfY + 5, 8.5, 16, 2.5);
    ctx.fill();
    ctx.stroke();

    // Cute vertical scarf tassels/fringe hanging below both panels!
    ctx.strokeStyle = '#e4d6c0';
    ctx.lineWidth = 1.4;
    for (let fx = -8.5; fx <= -1.5; fx += 2.3) {
      ctx.beginPath();
      ctx.moveTo(fx, scarfY + 25);
      ctx.lineTo(fx, scarfY + 29.5);
      ctx.stroke();
    }
    for (let fx = 2; fx <= 8.5; fx += 2.2) {
      ctx.beginPath();
      ctx.moveTo(fx, scarfY + 21);
      ctx.lineTo(fx, scarfY + 25);
      ctx.stroke();
    }

    // Big cozy wrapped neck loop of the scarf
    ctx.fillStyle = '#fbf5ea';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.roundRect(-14.5, scarfY - 4.5, 29, 10.5, 5.5);
    ctx.fill();
    ctx.stroke();

    // Subtle diagonal fold crease on wrapped scarf
    ctx.strokeStyle = '#ded1bc';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-10, scarfY + 1);
    ctx.quadraticCurveTo(0, scarfY + 3.5, 10, scarfY - 1);
    ctx.stroke();

    // --- HEAD & FACE ---
    ctx.fillStyle = '#fad8bc';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, headY, 13.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rosy winter cheeks
    ctx.fillStyle = 'rgba(255, 138, 158, 0.42)';
    ctx.beginPath();
    ctx.ellipse(-7, headY + 3.2, 3.1, 1.9, 0, 0, Math.PI * 2);
    ctx.ellipse(7, headY + 3.2, 3.1, 1.9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eyes
    const blink = (Math.sin(t * 2.1) > 0.96) && mood === 'idle';
    ctx.strokeStyle = '#1f191d';
    ctx.fillStyle = '#1f191d';
    ctx.lineWidth = 1.8;

    if (mood === 'celebrate' || blink) {
      ctx.beginPath();
      ctx.arc(-4.8, headY + 0.5, 2.8, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(4.8, headY + 0.5, 2.8, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else if (mood === 'wobble' || mood === 'fall') {
      ctx.beginPath();
      ctx.arc(-4.8, headY, 2.3, 0, Math.PI * 2);
      ctx.arc(4.8, headY, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-4.2, headY - 0.7, 0.85, 0, Math.PI * 2);
      ctx.arc(5.4, headY - 0.7, 0.85, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(-4.8, headY + 0.2, 2.0, 2.2, 0, 0, Math.PI * 2);
      ctx.ellipse(4.8, headY + 0.2, 2.0, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-4.2, headY - 0.6, 0.8, 0, Math.PI * 2);
      ctx.arc(5.4, headY - 0.6, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mouth
    ctx.strokeStyle = '#3a2228';
    ctx.lineWidth = 1.5;
    if (mood === 'celebrate') {
      ctx.fillStyle = '#e86f83';
      ctx.beginPath();
      ctx.arc(0, headY + 4.2, 3.0, 0, Math.PI);
      ctx.fill();
      ctx.stroke();
    } else if (mood === 'wobble' || mood === 'fall') {
      ctx.beginPath();
      ctx.ellipse(0, headY + 5, 2.0, 2.4, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, headY + 3.5, 2.8, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    // --- FRONT HAIR (Soft center-parted black hair with wispy face-framing strands!) ---
    ctx.fillStyle = '#1b1a21';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.arc(0, headY - 1.5, 14.5, Math.PI * 1.03, Math.PI * 1.97);
    ctx.quadraticCurveTo(10, headY - 5, 1.5, headY - 9.5);
    ctx.quadraticCurveTo(-1.5, headY - 9.5, -10, headY - 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft face-framing strands curving into her scarf
    ctx.beginPath();
    ctx.moveTo(-13.8, headY - 4);
    ctx.quadraticCurveTo(-15.5, headY + 5, -12, headY + 12);
    ctx.quadraticCurveTo(-10, headY + 6, -10.8, headY - 2);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(13.8, headY - 4);
    ctx.quadraticCurveTo(15.5, headY + 5, 12, headY + 12);
    ctx.quadraticCurveTo(10, headY + 6, 10.8, headY - 2);
    ctx.closePath();
    ctx.fill();

    // Subtle hair shine
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, headY - 2, 10.5, Math.PI * 1.18, Math.PI * 1.46);
    ctx.stroke();

    // Tiny sweat drop if wobbling
    if (mood === 'wobble') {
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath();
      ctx.moveTo(16, headY - 10);
      ctx.quadraticCurveTo(19, headY - 5, 16, headY - 3.5);
      ctx.quadraticCurveTo(13, headY - 5, 16, headY - 10);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawPig(ctx, x, y, state) {
    // state: { mood, time, jumpOffset, hasHardHat, theme }
    const t = state.time || 0;
    const mood = state.mood || 'idle';
    const jump = state.jumpOffset || 0;
    const bob = Math.sin(t * 4.5 + 1.2) * 1.1;
    const outline = state.theme === 'blueprint' ? '#243447' : '#57333e';

    ctx.save();
    ctx.translate(x, y - jump);
    if (mood === 'celebrate') {
      ctx.rotate(Math.sin(t * 14) * 0.12);
    } else if (mood === 'wobble') {
      ctx.rotate(Math.sin(t * 18) * 0.1);
    } else if (mood === 'fall') {
      ctx.rotate(Math.sin(t * 20) * 0.35);
    }

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Shadow
    if (jump < 18) {
      ctx.fillStyle = 'rgba(40, 20, 30, 0.16)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 13 * (1 - jump / 30), 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Curly little tail on left side
    ctx.strokeStyle = '#ff9eb5';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-12, -10 + bob);
    ctx.bezierCurveTo(-18, -12 + bob, -18, -18 + bob, -14, -17 + bob);
    ctx.stroke();

    // Four tiny cute hooves
    ctx.fillStyle = '#5c3c45';
    ctx.beginPath();
    ctx.roundRect(-9, -4.5, 4, 4.5, 1.5);
    ctx.roundRect(-2, -4.5, 4, 4.5, 1.5);
    ctx.roundRect(5, -4.5, 4, 4.5, 1.5);
    ctx.fill();

    // Chubby round pink body
    ctx.fillStyle = '#ffb5c8';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -11.5 + bob, 13.5, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Soft belly highlight
    ctx.fillStyle = 'rgba(255, 232, 239, 0.55)';
    ctx.beginPath();
    ctx.ellipse(-2, -14 + bob, 7, 4, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Cute floppy pig ears (wiggle slightly!)
    const earWiggle = Math.sin(t * 7) * 0.08;
    ctx.fillStyle = '#ff96b2';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.6;
    // Left ear
    ctx.save();
    ctx.translate(2, -19 + bob);
    ctx.rotate(-0.35 + earWiggle);
    ctx.beginPath();
    ctx.ellipse(0, -2, 3.8, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Right ear
    ctx.save();
    ctx.translate(10, -18.5 + bob);
    ctx.rotate(0.4 - earWiggle);
    ctx.beginPath();
    ctx.ellipse(0, -2, 3.6, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Cute pig head (facing right-ish / 3/4 view toward viewer)
    ctx.fillStyle = '#ffb5c8';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(7.5, -13 + bob, 8.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rosy cheek
    ctx.fillStyle = 'rgba(255, 110, 145, 0.45)';
    ctx.beginPath();
    ctx.ellipse(5, -10.5 + bob, 2.2, 1.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#24181c';
    ctx.strokeStyle = '#24181c';
    ctx.lineWidth = 1.5;
    if (mood === 'celebrate') {
      ctx.beginPath();
      ctx.arc(5.5, -14.2 + bob, 1.8, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(11.2, -14.2 + bob, 1.8, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(5.5, -14.5 + bob, 1.6, 0, Math.PI * 2);
      ctx.arc(11.5, -14.5 + bob, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(6, -15 + bob, 0.6, 0, Math.PI * 2);
      ctx.arc(12, -15 + bob, 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Iconic round piggy snout!
    ctx.fillStyle = '#ff8fab';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(9.5, -11.2 + bob, 4.4, 3.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Two tiny nostrils
    ctx.fillStyle = '#6e2c3e';
    ctx.beginPath();
    ctx.ellipse(8.2, -11.2 + bob, 0.85, 1.2, 0, 0, Math.PI * 2);
    ctx.ellipse(10.8, -11.2 + bob, 0.85, 1.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bonus cute yellow architecture hard hat when tower reaches level 5+!
    if (state.hasHardHat) {
      ctx.save();
      ctx.translate(7.5, -20.5 + bob);
      ctx.fillStyle = '#ffd43b';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 1, 6.2, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Hard hat brim
      ctx.beginPath();
      ctx.roundRect(-7.5, 0, 15, 2.5, 1.2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawFluffyPuff(ctx, cx, cy, rx, ry, bumps, puffAmp) {
    ctx.beginPath();
    const steps = bumps * 2;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const rScale = i % 2 === 0 ? 1 + puffAmp : 1 - puffAmp * 0.55;
      const px = cx + Math.cos(a) * rx * rScale;
      const py = cy + Math.sin(a) * ry * rScale;
      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        const prevA = ((i - 0.5) / steps) * Math.PI * 2;
        const ctrlScale = 1 + puffAmp * 1.15;
        const cpx = cx + Math.cos(prevA) * rx * ctrlScale;
        const cpy = cy + Math.sin(prevA) * ry * ctrlScale;
        ctx.quadraticCurveTo(cpx, cpy, px, py);
      }
    }
    ctx.closePath();
  }

  function drawPomeranian(ctx, x, y, state) {
    // Extra-fluffy brownish/sable Pomeranian (poofy fur cloud body, big mane ruff, feathery plume tail!)
    const t = state.time || 0;
    const mood = state.mood || 'idle';
    const jump = state.jumpOffset || 0;
    const bob = Math.sin(t * 5.2 + 0.5) * 1.1;
    const outline = state.theme === 'blueprint' ? '#243447' : '#4a2e1f';

    ctx.save();
    ctx.translate(x, y - jump);
    if (mood === 'celebrate') {
      ctx.rotate(Math.sin(t * 15) * 0.12);
    } else if (mood === 'wobble') {
      ctx.rotate(Math.sin(t * 18) * 0.1);
    } else if (mood === 'fall') {
      ctx.rotate(Math.sin(t * 20) * 0.35);
    }

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Ground shadow
    if (jump < 18) {
      ctx.fillStyle = 'rgba(40, 24, 16, 0.16)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 13 * (1 - jump / 30), 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Extra-fluffy wagging Pomeranian plume tail curled over back
    const wag = Math.sin(t * 10) * 0.18;
    ctx.save();
    ctx.translate(-10.5, -12 + bob);
    ctx.rotate(-0.32 + wag);
    ctx.fillStyle = '#a36438';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.6;
    drawFluffyPuff(ctx, -2, -7, 6.8, 9.8, 9, 0.14);
    ctx.fill();
    ctx.stroke();
    // Cream-tan feathery fur tips on tail
    ctx.fillStyle = '#f0d6b3';
    drawFluffyPuff(ctx, -1, -8, 3.8, 5.8, 7, 0.12);
    ctx.fill();
    ctx.restore();

    // Little furry paws peeking under the floof
    ctx.fillStyle = '#dfb88d';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(-8.5, -4.5, 4.5, 4.5, 2);
    ctx.roundRect(-1.5, -4.5, 4.5, 4.5, 2);
    ctx.roundRect(5.2, -4.5, 4.5, 4.5, 2);
    ctx.fill();
    ctx.stroke();

    // Poofy furry cloud-shaped sable-brown body!
    ctx.fillStyle = '#b97846';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.7;
    drawFluffyPuff(ctx, -0.5, -11.5 + bob, 13.5, 10.2, 12, 0.11);
    ctx.fill();
    ctx.stroke();

    // Subtle darker sable fur streaks on back
    ctx.strokeStyle = 'rgba(110, 58, 28, 0.42)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-7, -15 + bob);
    ctx.lineTo(-4, -12 + bob);
    ctx.moveTo(-3, -17 + bob);
    ctx.lineTo(0, -14 + bob);
    ctx.moveTo(-6, -10 + bob);
    ctx.lineTo(-2.5, -8.5 + bob);
    ctx.stroke();

    // Big poofy cream-tan Pomeranian chest ruff / mane!
    ctx.fillStyle = '#f3ddc0';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.4;
    drawFluffyPuff(ctx, 5.5, -9.8 + bob, 7.6, 6.4, 9, 0.13);
    ctx.fill();
    ctx.stroke();

    // Pointy fluffy sable ears with dark-brown ear-tip fur
    const earTwitch = Math.sin(t * 6.5 + 1) * 0.06;
    const drawPomEar = (ex, ey, rot) => {
      ctx.save();
      ctx.translate(ex, ey + bob);
      ctx.rotate(rot);
      ctx.fillStyle = '#854c28';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-4.4, 2.5);
      ctx.quadraticCurveTo(-2.5, -4, 0, -9.5);
      ctx.quadraticCurveTo(2.5, -4, 4.4, 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Fluffy inner ear tuft
      ctx.fillStyle = '#ebd0b0';
      ctx.beginPath();
      ctx.moveTo(-2.2, 1.5);
      ctx.quadraticCurveTo(0, -4.5, 2.2, 1.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    drawPomEar(0.2, -21.2, -0.24 + earTwitch);
    drawPomEar(9.8, -20.8, 0.26 - earTwitch);

    // Super-fluffy Pomeranian head with tufted cheeks & crown floof!
    ctx.fillStyle = '#c88650';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.7;
    drawFluffyPuff(ctx, 5, -14.5 + bob, 10.2, 8.8, 11, 0.11);
    ctx.fill();
    ctx.stroke();

    // Fluffy lighter cream/golden muzzle & cheek puffs
    ctx.fillStyle = '#f5e2c8';
    drawFluffyPuff(ctx, 6.4, -11.8 + bob, 6.4, 4.6, 8, 0.1);
    ctx.fill();

    // Soft sable forehead fur tufts
    ctx.fillStyle = 'rgba(115, 62, 30, 0.38)';
    ctx.beginPath();
    ctx.ellipse(5, -19.2 + bob, 5.8, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bright dark eyes
    ctx.fillStyle = '#1e1410';
    ctx.strokeStyle = '#1e1410';
    ctx.lineWidth = 1.5;
    if (mood === 'celebrate') {
      ctx.beginPath();
      ctx.arc(3, -15.2 + bob, 1.8, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(9.2, -15.2 + bob, 1.8, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(3, -15.4 + bob, 1.7, 0, Math.PI * 2);
      ctx.arc(9.4, -15.4 + bob, 1.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(3.5, -15.9 + bob, 0.65, 0, Math.PI * 2);
      ctx.arc(9.9, -15.9 + bob, 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    // Tiny black button nose
    ctx.fillStyle = '#241815';
    ctx.beginPath();
    ctx.ellipse(6.8, -12.8 + bob, 1.7, 1.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cute happy Pom smile + tiny pink tongue
    ctx.strokeStyle = '#3d2418';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(5.5, -11.4 + bob, 1.4, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(8.1, -11.4 + bob, 1.4, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();

    if (mood === 'celebrate' || mood === 'idle') {
      ctx.fillStyle = '#ff85a2';
      ctx.beginPath();
      ctx.ellipse(6.8, -10 + bob, 1.4, 1.7, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  return {
    drawGirl,
    drawPig,
    drawPomeranian
  };
})();

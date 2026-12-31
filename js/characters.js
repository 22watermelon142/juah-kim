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

  // Cozy Danforth House dorm bedroom animation:
  // Juah, her fluffy brownish Pomeranian, and her pink pig jump into bed and get all cozied up!
  function drawCozyBedScene(ctx, w, h, elapsed, time) {
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // 1. Warm cozy dorm bedroom wall gradient
    const wall = ctx.createLinearGradient(0, 0, 0, h);
    wall.addColorStop(0, '#2a243d');
    wall.addColorStop(0.55, '#3e3352');
    wall.addColorStop(1, '#4c3a4f');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, w, h);

    // Warm wooden floor
    const floorY = h * 0.78;
    ctx.fillStyle = '#5c4138';
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.fillStyle = '#47312a';
    ctx.fillRect(0, floorY, w, 5);

    // Soft cream bedside rug
    ctx.fillStyle = 'rgba(248, 236, 224, 0.85)';
    ctx.beginPath();
    ctx.ellipse(w * 0.5, floorY + 34, Math.min(220, w * 0.36), 24, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Snowy Danforth dorm window in background!
    const winW = Math.min(180, w * 0.34);
    const winH = Math.min(140, h * 0.28);
    const winX = w * 0.5 - winW / 2;
    const winY = h * 0.12;

    // Night winter sky outside window
    const winSky = ctx.createLinearGradient(0, winY, 0, winY + winH);
    winSky.addColorStop(0, '#0d2247');
    winSky.addColorStop(1, '#26508a');
    ctx.fillStyle = winSky;
    ctx.beginPath();
    ctx.roundRect(winX, winY, winW, winH, 8);
    ctx.fill();

    // Gentle snow falling outside the window (clipped!)
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(winX, winY, winW, winH, 8);
    ctx.clip();
    // Crescent moon outside
    ctx.fillStyle = '#fff5cc';
    ctx.beginPath();
    ctx.arc(winX + winW * 0.76, winY + 28, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#132d59';
    ctx.beginPath();
    ctx.arc(winX + winW * 0.76 + 5, winY + 25, 10, 0, Math.PI * 2);
    ctx.fill();
    // Falling snow dots outside window
    for (let i = 0; i < 24; i++) {
      const fx = winX + (((i * 37 + time * 12) % winW));
      const fy = winY + (((i * 29 + time * (18 + (i % 4) * 6)) % winH));
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(fx, fy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    // Snow sill at bottom of window
    ctx.fillStyle = '#eef7ff';
    ctx.fillRect(winX, winY + winH - 12, winW, 12);
    ctx.restore();

    // White wooden window frame & panes
    ctx.strokeStyle = '#efe5d8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(winX, winY, winW, winH, 8);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(winX + winW / 2, winY);
    ctx.lineTo(winX + winW / 2, winY + winH);
    ctx.moveTo(winX, winY + winH / 2);
    ctx.lineTo(winX + winW, winY + winH / 2);
    ctx.stroke();

    // =========================================================================
    // STUDIO GHIBLI "WHISPER OF THE HEART" POSTERS & COZY DORM WALL DECOR!
    // =========================================================================
    const drawPosterFrame = (px, py, pw, ph, rot, drawArt) => {
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rot);
      // Soft wall shadow
      ctx.fillStyle = 'rgba(18, 12, 26, 0.32)';
      ctx.fillRect(-pw / 2 + 3, -ph / 2 + 4, pw, ph);
      // Cream poster border
      ctx.fillStyle = '#faf2e6';
      ctx.strokeStyle = '#3c2a30';
      ctx.lineWidth = 1.6;
      ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      ctx.strokeRect(-pw / 2, -ph / 2, pw, ph);

      // Inner artwork clipped cleanly
      const pad = 4;
      ctx.save();
      ctx.beginPath();
      ctx.rect(-pw / 2 + pad, -ph / 2 + pad, pw - pad * 2, ph - pad * 2);
      ctx.clip();
      drawArt(-pw / 2 + pad, -ph / 2 + pad, pw - pad * 2, ph - pad * 2);
      ctx.restore();

      // Cute pastel washi tape strips at top corners!
      ctx.fillStyle = 'rgba(255, 198, 214, 0.85)';
      ctx.fillRect(-pw / 2 - 3, -ph / 2 - 2, 13, 5);
      ctx.fillRect(pw / 2 - 10, -ph / 2 - 2, 13, 5);
      ctx.restore();
    };

    const leftSpace = winX - 18;
    const rightStart = winX + winW + 18;
    const rightSpace = w - rightStart - 16;

    if (leftSpace > 72) {
      // POSTER 1 (Upper-Left): Iconic Baron Humbert von Gikkingen ("Whisper of the Heart")!
      const p1W = Math.min(82, leftSpace * 0.56);
      const p1H = p1W * 1.32;
      const p1X = Math.max(p1W / 2 + 14, winX * 0.36);
      const p1Y = h * 0.24;
      drawPosterFrame(p1X, p1Y, p1W, p1H, -0.04, (ax, ay, aw, ah) => {
        // Warm antique-shop golden sunset gradient
        const g = ctx.createLinearGradient(0, ay, 0, ay + ah);
        g.addColorStop(0, '#4f355c');
        g.addColorStop(0.45, '#c97b5d');
        g.addColorStop(1, '#f4d08c');
        ctx.fillStyle = g;
        ctx.fillRect(ax, ay, aw, ah);
        // Archway glow behind Baron
        ctx.fillStyle = 'rgba(255, 244, 200, 0.35)';
        ctx.beginPath();
        ctx.arc(ax + aw / 2, ay + ah * 0.48, aw * 0.36, 0, Math.PI * 2);
        ctx.fill();
        // Baron cat statuette in dapper cream suit & top hat!
        const bx = ax + aw / 2;
        const by = ay + ah * 0.62;
        // Cream suit coat
        ctx.fillStyle = '#faf3e3';
        ctx.beginPath();
        ctx.moveTo(bx - aw * 0.22, ay + ah);
        ctx.lineTo(bx - aw * 0.14, by - 2);
        ctx.lineTo(bx + aw * 0.14, by - 2);
        ctx.lineTo(bx + aw * 0.22, ay + ah);
        ctx.closePath();
        ctx.fill();
        // Red bow tie
        ctx.fillStyle = '#c94a52';
        ctx.beginPath();
        ctx.arc(bx, by + 1, 3, 0, Math.PI * 2);
        ctx.fill();
        // Baron ginger-gold cat head & pointy ears
        ctx.fillStyle = '#d9914e';
        ctx.beginPath();
        ctx.moveTo(bx - 10, by - 14);
        ctx.lineTo(bx - 12, by - 24);
        ctx.lineTo(bx - 3, by - 18);
        ctx.lineTo(bx + 3, by - 18);
        ctx.lineTo(bx + 12, by - 24);
        ctx.lineTo(bx + 10, by - 14);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(bx, by - 11, 10, 0, Math.PI * 2);
        ctx.fill();
        // Iconic glowing emerald-green eyes!
        ctx.fillStyle = '#2ecc71';
        ctx.beginPath();
        ctx.arc(bx - 3.6, by - 11.5, 2, 0, Math.PI * 2);
        ctx.arc(bx + 3.6, by - 11.5, 2, 0, Math.PI * 2);
        ctx.fill();
        // Dapper top hat
        ctx.fillStyle = '#e8dcc8';
        ctx.fillRect(bx - 12, by - 22, 24, 3);
        ctx.fillRect(bx - 8, by - 33, 16, 11);
        // Tiny title strip at bottom
        ctx.fillStyle = 'rgba(42, 24, 36, 0.72)';
        ctx.fillRect(ax, ay + ah - 13, aw, 13);
        ctx.fillStyle = '#fff3d6';
        ctx.font = 'bold 5.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('WHISPER OF', bx, ay + ah - 7);
        ctx.fillText('THE HEART', bx, ay + ah - 2);
      });

      // POSTER 2 (Lower-Left): Moon the Chubby Cat on the Tama Hills Rooftop!
      const p2W = Math.min(72, leftSpace * 0.48);
      const p2H = p2W * 1.15;
      const p2X = Math.min(winX - p2W / 2 - 14, p1X + p1W * 0.65);
      const p2Y = h * 0.47;
      if (leftSpace > 125) {
        drawPosterFrame(p2X, p2Y, p2W, p2H, 0.05, (ax, ay, aw, ah) => {
          // Dreamy blue Ghibli sky + fluffy cloud
          const g = ctx.createLinearGradient(0, ay, 0, ay + ah);
          g.addColorStop(0, '#5a9fd4');
          g.addColorStop(0.65, '#b8e0f5');
          g.addColorStop(1, '#f4d9c6');
          ctx.fillStyle = g;
          ctx.fillRect(ax, ay, aw, ah);
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.beginPath();
          ctx.arc(ax + aw * 0.3, ay + ah * 0.25, 10, 0, Math.PI * 2);
          ctx.arc(ax + aw * 0.46, ay + ah * 0.22, 8, 0, Math.PI * 2);
          ctx.fill();
          // Terracotta hillside roofs
          ctx.fillStyle = '#c46c52';
          ctx.fillRect(ax, ay + ah * 0.72, aw, ah * 0.28);
          // Chubby cream-and-grey cat Moon sitting proudly!
          const mx = ax + aw * 0.54;
          const my = ay + ah * 0.66;
          ctx.fillStyle = '#ede3d5';
          ctx.beginPath();
          ctx.ellipse(mx, my, 12, 10, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(mx - 4, my - 10, 7.5, 0, Math.PI * 2);
          ctx.fill();
          // Grey tabby spots & ears
          ctx.fillStyle = '#7b7882';
          ctx.beginPath();
          ctx.ellipse(mx + 4, my - 2, 6, 4.5, 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(mx - 10, my - 15);
          ctx.lineTo(mx - 9, my - 21);
          ctx.lineTo(mx - 4, my - 16);
          ctx.moveTo(mx - 2, my - 16);
          ctx.lineTo(mx + 2, my - 21);
          ctx.lineTo(mx + 3, my - 15);
          ctx.fill();
          // Sleepy Moon eyes
          ctx.fillStyle = '#2d252b';
          ctx.fillRect(mx - 7, my - 11, 2.5, 1.5);
          ctx.fillRect(mx - 2, my - 11, 2.5, 1.5);
        });
      }

      // Cozy Wooden Wall Shelf on Left with Mini Architecture Model & Books!
      const shelfW = Math.min(110, leftSpace * 0.72);
      const shelfX = Math.max(14, winX * 0.16);
      const shelfY = h * 0.62;
      ctx.fillStyle = '#8b5e46';
      ctx.strokeStyle = '#33201b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(shelfX, shelfY, shelfW, 8, 3);
      ctx.fill();
      ctx.stroke();
      // Stacked books & mini potted plant + white model stairs on shelf
      ctx.fillStyle = '#e07a5f';
      ctx.fillRect(shelfX + 8, shelfY - 18, 7, 18);
      ctx.fillStyle = '#3d9970';
      ctx.fillRect(shelfX + 16, shelfY - 22, 7, 22);
      ctx.fillStyle = '#f2cc8f';
      ctx.fillRect(shelfX + 24, shelfY - 16, 7, 16);
      // Mini white architecture model on shelf
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(shelfX + 42, shelfY - 12, 22, 12);
      ctx.fillRect(shelfX + 47, shelfY - 19, 12, 7);
      // Tiny potted succulent
      ctx.fillStyle = '#d4826a';
      ctx.fillRect(shelfX + shelfW - 22, shelfY - 11, 12, 11);
      ctx.fillStyle = '#5fb896';
      ctx.beginPath();
      ctx.arc(shelfX + shelfW - 16, shelfY - 14, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    if (rightSpace > 72) {
      // POSTER 3 (Upper-Right): Iconic Dawn Over Tokyo Hills & Seiji's Violin ("Whisper of the Heart")!
      const p3W = Math.min(86, rightSpace * 0.56);
      const p3H = p3W * 1.28;
      const p3X = Math.min(w - p3W / 2 - 14, rightStart + rightSpace * 0.58);
      const p3Y = h * 0.25;
      drawPosterFrame(p3X, p3Y, p3W, p3H, 0.04, (ax, ay, aw, ah) => {
        // Iconic pink-gold sunrise over misty blue hills!
        const g = ctx.createLinearGradient(0, ay, 0, ay + ah);
        g.addColorStop(0, '#5a6da8');
        g.addColorStop(0.42, '#f2a2b0');
        g.addColorStop(0.72, '#ffe1a8');
        g.addColorStop(1, '#6882ad');
        ctx.fillStyle = g;
        ctx.fillRect(ax, ay, aw, ah);
        // Rising golden sun
        ctx.fillStyle = '#fff5cc';
        ctx.beginPath();
        ctx.arc(ax + aw * 0.5, ay + ah * 0.58, 12, 0, Math.PI * 2);
        ctx.fill();
        // Misty Tokyo hills silhouette
        ctx.fillStyle = '#546994';
        ctx.beginPath();
        ctx.moveTo(ax, ay + ah);
        ctx.lineTo(ax, ay + ah * 0.72);
        ctx.quadraticCurveTo(ax + aw * 0.35, ay + ah * 0.58, ax + aw * 0.65, ay + ah * 0.7);
        ctx.quadraticCurveTo(ax + aw * 0.85, ay + ah * 0.62, ax + aw, ay + ah * 0.72);
        ctx.lineTo(ax + aw, ay + ah);
        ctx.closePath();
        ctx.fill();
        // Warm wooden Seiji's Violin resting diagonally!
        ctx.save();
        ctx.translate(ax + aw * 0.52, ay + ah * 0.48);
        ctx.rotate(-0.42);
        ctx.fillStyle = '#a84f2b';
        ctx.beginPath();
        ctx.ellipse(0, 6, 9, 12, 0, 0, Math.PI * 2);
        ctx.ellipse(0, -5, 7, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        // Violin neck & strings
        ctx.fillStyle = '#4a2518';
        ctx.fillRect(-1.5, -24, 3, 24);
        ctx.restore();
        // Tiny golden music notes floating
        ctx.fillStyle = '#fff8dc';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('♪', ax + aw * 0.22, ay + ah * 0.32);
        ctx.fillText('♫', ax + aw * 0.74, ay + ah * 0.26);
        // Japanese title band ("耳をすませば")
        ctx.fillStyle = 'rgba(42, 24, 36, 0.72)';
        ctx.fillRect(ax, ay + ah - 13, aw, 13);
        ctx.fillStyle = '#fff3d6';
        ctx.font = 'bold 6px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('耳をすませば', ax + aw / 2, ay + ah - 4);
      });

      // POSTER 4 (Mid-Right): Glowing Geode Crystal & Starlight Clock Poster!
      if (rightSpace > 125) {
        const p4W = Math.min(68, rightSpace * 0.44);
        const p4H = p4W * 1.18;
        const p4X = rightStart + p4W / 2 + 6;
        const p4Y = h * 0.47;
        drawPosterFrame(p4X, p4Y, p4W, p4H, -0.05, (ax, ay, aw, ah) => {
          const g = ctx.createLinearGradient(0, ay, 0, ay + ah);
          g.addColorStop(0, '#143340');
          g.addColorStop(1, '#26696e');
          ctx.fillStyle = g;
          ctx.fillRect(ax, ay, aw, ah);
          // Glowing emerald-teal geode crystal cluster!
          const gx = ax + aw / 2;
          const gy = ay + ah * 0.56;
          const glow = ctx.createRadialGradient(gx, gy, 2, gx, gy, 22);
          glow.addColorStop(0, 'rgba(130, 255, 228, 0.85)');
          glow.addColorStop(1, 'rgba(130, 255, 228, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(gx, gy, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#5eead4';
          ctx.beginPath();
          ctx.moveTo(gx - 8, gy + 10);
          ctx.lineTo(gx - 12, gy - 4);
          ctx.lineTo(gx - 4, gy - 14);
          ctx.lineTo(gx + 3, gy - 4);
          ctx.lineTo(gx + 10, gy - 10);
          ctx.lineTo(gx + 12, gy + 10);
          ctx.closePath();
          ctx.fill();
          // Tiny golden stars
          ctx.fillStyle = '#ffe999';
          ctx.beginPath();
          ctx.arc(ax + 12, ay + 14, 1.5, 0, Math.PI * 2);
          ctx.arc(ax + aw - 12, ay + 18, 1.8, 0, Math.PI * 2);
          ctx.arc(ax + aw * 0.5, ay + 10, 1.3, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }

    // Warm fairy lights draped across the bedroom wall!
    ctx.strokeStyle = 'rgba(235, 215, 195, 0.5)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(w * 0.12, winY + 8);
    ctx.quadraticCurveTo(w * 0.5, winY + 46, w * 0.88, winY + 8);
    ctx.stroke();
    for (let i = 1; i <= 11; i++) {
      const u = i / 12;
      const lx = (1 - u) * (1 - u) * (w * 0.12) + 2 * (1 - u) * u * (w * 0.5) + u * u * (w * 0.88);
      const ly = (1 - u) * (1 - u) * (winY + 8) + 2 * (1 - u) * u * (winY + 46) + u * u * (winY + 8);
      const pulse = 0.72 + 0.28 * Math.sin(time * 3 + i * 0.8);
      const lg = ctx.createRadialGradient(lx, ly + 3, 1, lx, ly + 3, 12);
      lg.addColorStop(0, `rgba(255, 238, 168, ${pulse})`);
      lg.addColorStop(1, 'rgba(255, 238, 168, 0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly + 3, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff8d6';
      ctx.beginPath();
      ctx.arc(lx, ly + 3, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Cozy Nightstand & Warm Glowing Lamp on right side of bed
    const cx = w * 0.5;
    const bedW = Math.min(310, w * 0.66);
    const bedY = floorY - 14;
    const nsX = cx + bedW * 0.5 + 34;

    if (nsX + 26 < w - 10) {
      ctx.fillStyle = '#8b5e46';
      ctx.strokeStyle = '#33201b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(nsX - 24, floorY - 56, 48, 56, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath();
      ctx.arc(nsX, floorY - 38, 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Warm bedside lamp glow
      const lampGlow = ctx.createRadialGradient(nsX, floorY - 82, 4, nsX, floorY - 82, 74);
      lampGlow.addColorStop(0, 'rgba(255, 224, 148, 0.52)');
      lampGlow.addColorStop(1, 'rgba(255, 224, 148, 0)');
      ctx.fillStyle = lampGlow;
      ctx.beginPath();
      ctx.arc(nsX, floorY - 82, 74, 0, Math.PI * 2);
      ctx.fill();

      // Lamp stem & shade
      ctx.fillStyle = '#e8d8c5';
      ctx.fillRect(nsX - 4, floorY - 72, 8, 16);
      ctx.fillStyle = '#fff0cc';
      ctx.beginPath();
      ctx.moveTo(nsX - 18, floorY - 72);
      ctx.lineTo(nsX - 11, floorY - 94);
      ctx.lineTo(nsX + 11, floorY - 94);
      ctx.lineTo(nsX + 18, floorY - 72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 4. Animation phases:
    // Phase 1 (0..1.15s): Juah, Pomeranian & Pig jump in a happy arc into the bed!
    // Phase 2 (1.15..2.2s): Mattress squishes + fluffy blanket pulls up snugly over them!
    // Phase 3 (2.2s+): Cozy breathing, floating zzz & tiny hearts!
    const jumpDur = 1.15;
    const tuckDur = 1.05;
    const jumpT = Math.min(1, elapsed / jumpDur);
    const tuckT = Math.max(0, Math.min(1, (elapsed - jumpDur) / tuckDur));
    const isSnuggled = elapsed >= jumpDur;

    // Gentle mattress bounce right when they land!
    const landBounce = isSnuggled
      ? Math.exp(-(elapsed - jumpDur) * 5.5) * Math.sin((elapsed - jumpDur) * 18) * 9
      : 0;

    // 5. COZY DORM BED (Wooden headboard, fluffy mattress & pillows!)
    ctx.save();
    ctx.translate(cx, bedY + landBounce * 0.4);

    // Wooden headboard
    ctx.fillStyle = '#8b5e46';
    ctx.strokeStyle = '#33201b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(-bedW / 2, -108, bedW, 92, [14, 14, 4, 4]);
    ctx.fill();
    ctx.stroke();

    // Inner headboard panel detail
    ctx.fillStyle = '#a17056';
    ctx.beginPath();
    ctx.roundRect(-bedW / 2 + 12, -96, bedW - 24, 52, 8);
    ctx.fill();

    // Fluffy white pillows!
    ctx.fillStyle = '#fff9f2';
    ctx.strokeStyle = '#5c4752';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-bedW * 0.38, -76, bedW * 0.35, 34, 14);
    ctx.roundRect(bedW * 0.03, -76, bedW * 0.35, 34, 14);
    ctx.fill();
    ctx.stroke();

    // Mattress base
    ctx.fillStyle = '#f5eee6';
    ctx.strokeStyle = '#33201b';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-bedW / 2 - 4, -44, bedW + 8, 44, 10);
    ctx.fill();
    ctx.stroke();

    // Bed frame bottom rail & legs
    ctx.fillStyle = '#7a503a';
    ctx.fillRect(-bedW / 2 - 6, -10, bedW + 12, 12);
    ctx.strokeRect(-bedW / 2 - 6, -10, bedW + 12, 12);
    ctx.fillRect(-bedW / 2 + 6, 2, 12, 14);
    ctx.fillRect(bedW / 2 - 18, 2, 12, 14);

    // 6. CHARACTERS: JUMPING IN -> SNUGGLED IN BED!
    if (!isSnuggled) {
      // Parabolic happy leap from the left side right into the center of the bed!
      const ease = 1 - Math.pow(1 - jumpT, 2);
      const arcH = Math.sin(jumpT * Math.PI) * 125;
      const startX = -bedW * 0.68;
      const endX = 0;
      const gx = startX + (endX - startX) * ease;
      const gy = -34 - arcH;

      // Pomeranian leaping joyfully beside her!
      drawPomeranian(ctx, gx - 42, gy + 12 - Math.sin(jumpT * Math.PI) * 18, {
        mood: 'celebrate',
        time,
        jumpOffset: 0,
        theme: 'kawaii'
      });

      // Juah jumping with arms raised!
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate((1 - jumpT) * -0.18 + Math.sin(jumpT * Math.PI) * 0.14);
      drawGirl(ctx, 0, 0, {
        mood: 'celebrate',
        time,
        tilt: 0,
        jumpOffset: 0,
        theme: 'kawaii'
      });
      ctx.restore();

      // Cute piglet leaping right behind!
      drawPig(ctx, gx + 42, gy + 14 - Math.sin(jumpT * Math.PI) * 14, {
        mood: 'celebrate',
        time,
        jumpOffset: 0,
        hasHardHat: false,
        theme: 'kawaii'
      });
    } else {
      // Snuggled happily on the fluffy pillows!
      const breathe = Math.sin(time * 2.2) * 1.5;

      // Juah's cozy head resting peacefully on the pillow
      ctx.save();
      ctx.translate(0, -56 + breathe * 0.4);
      // Black hair spread softly on pillow + cute messy side bun
      ctx.fillStyle = '#1b1a21';
      ctx.strokeStyle = '#2f2228';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(-16, -8, 5.5, 4.6, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 2, 19, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Face
      ctx.fillStyle = '#fad8bc';
      ctx.beginPath();
      ctx.arc(0, 0, 14.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rosy cozy cheeks
      ctx.fillStyle = 'rgba(255, 138, 158, 0.45)';
      ctx.beginPath();
      ctx.ellipse(-7.5, 3, 3.4, 2.1, 0, 0, Math.PI * 2);
      ctx.ellipse(7.5, 3, 3.4, 2.1, 0, 0, Math.PI * 2);
      ctx.fill();

      // Peaceful closed happy eyes (^ ^)
      ctx.strokeStyle = '#24181e';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.arc(-5.2, 0.5, 3, Math.PI * 0.12, Math.PI * 0.88);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(5.2, 0.5, 3, Math.PI * 0.12, Math.PI * 0.88);
      ctx.stroke();

      // Content little smile
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 4.5, 3, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // Center-parted bangs
      ctx.fillStyle = '#1b1a21';
      ctx.beginPath();
      ctx.arc(0, -1.5, 15, Math.PI * 1.03, Math.PI * 1.97);
      ctx.quadraticCurveTo(10, -5, 1.5, -10);
      ctx.quadraticCurveTo(-1.5, -10, -10, -5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Fluffy brownish Pomeranian curled up cozily on her left!
      drawPomeranian(ctx, -58, -36 + breathe * 0.5, {
        mood: 'celebrate',
        time: time * 0.45,
        jumpOffset: 0,
        theme: 'kawaii'
      });

      // Cute pink piglet snuggled up on her right!
      drawPig(ctx, 58, -36 + breathe * 0.5, {
        mood: 'celebrate',
        time: time * 0.45,
        jumpOffset: 0,
        hasHardHat: false,
        theme: 'kawaii'
      });
    }

    // 7. FLUFFY QUILTED COMFORTER / BLANKET (pulls up snugly over them!)
    const blanketEase = 1 - Math.pow(1 - tuckT, 3);
    const blanketTopY = -18 - blanketEase * 24 + (isSnuggled ? Math.sin(time * 2.2) * 1.8 : 0);

    // Main pastel-pink & cream quilted duvet
    const duvetGrad = ctx.createLinearGradient(0, blanketTopY, 0, 2);
    duvetGrad.addColorStop(0, '#ffb8cf');
    duvetGrad.addColorStop(1, '#f08fae');
    ctx.fillStyle = duvetGrad;
    ctx.strokeStyle = '#5c3648';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-bedW / 2 - 8, -4);
    ctx.lineTo(-bedW / 2 - 6, blanketTopY + 8);
    ctx.quadraticCurveTo(0, blanketTopY - 8, bedW / 2 + 6, blanketTopY + 8);
    ctx.lineTo(bedW / 2 + 8, -4);
    ctx.quadraticCurveTo(0, 6, -bedW / 2 - 8, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Folded cream-white sherpa blanket cuff along top edge!
    ctx.fillStyle = '#fff6ee';
    ctx.beginPath();
    ctx.moveTo(-bedW / 2 - 5, blanketTopY + 13);
    ctx.lineTo(-bedW / 2 - 6, blanketTopY + 4);
    ctx.quadraticCurveTo(0, blanketTopY - 11, bedW / 2 + 6, blanketTopY + 4);
    ctx.lineTo(bedW / 2 + 5, blanketTopY + 13);
    ctx.quadraticCurveTo(0, blanketTopY - 1, -bedW / 2 - 5, blanketTopY + 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft teal quilted stripe accent across blanket
    ctx.strokeStyle = 'rgba(46, 196, 182, 0.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-bedW / 2 + 6, blanketTopY + 24);
    ctx.quadraticCurveTo(0, blanketTopY + 14, bedW / 2 - 6, blanketTopY + 24);
    ctx.stroke();

    // 8. Floating peaceful "z z z" and tiny cozy hearts once tucked in!
    if (tuckT > 0.65) {
      const floatT = elapsed - jumpDur - tuckDur * 0.65;
      ctx.font = '700 16px "Fredoka", "Nunito", sans-serif';
      ctx.textAlign = 'center';
      for (let i = 0; i < 3; i++) {
        const phase = (floatT * 0.45 + i * 0.33) % 1;
        const zx = 18 + i * 16 + Math.sin(phase * 5 + i) * 6;
        const zy = -72 - phase * 62;
        const alpha = Math.sin(phase * Math.PI) * 0.9;
        ctx.fillStyle = `rgba(255, 244, 214, ${alpha})`;
        ctx.fillText(i === 1 ? 'Z' : 'z', zx, zy);
      }

      // Tiny floating pink hearts
      for (let i = 0; i < 2; i++) {
        const phase = (floatT * 0.38 + i * 0.5 + 0.2) % 1;
        const hx = -30 - i * 24 + Math.cos(phase * 4) * 6;
        const hy = -68 - phase * 54;
        const alpha = Math.sin(phase * Math.PI) * 0.85;
        ctx.fillStyle = `rgba(255, 148, 180, ${alpha})`;
        ctx.font = '14px sans-serif';
        ctx.fillText('♥', hx, hy);
      }
    }

    ctx.restore();
    ctx.restore();
  }

  return {
    drawGirl,
    drawPig,
    drawPomeranian,
    drawCozyBedScene
  };
})();

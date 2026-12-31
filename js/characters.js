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

    // --- BLACK PANTS ---
    ctx.fillStyle = '#202229';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    // Left leg
    ctx.beginPath();
    ctx.roundRect(-legSpread - 4.5, -24, 9, 17, 4);
    ctx.fill();
    ctx.stroke();
    // Right leg
    ctx.beginPath();
    ctx.roundRect(legSpread - 4.5, -24, 9, 17, 4);
    ctx.fill();
    ctx.stroke();
    // Subtle dark-grey seam highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-legSpread - 1, -21);
    ctx.lineTo(-legSpread - 1, -10);
    ctx.moveTo(legSpread - 1, -21);
    ctx.lineTo(legSpread - 1, -10);
    ctx.stroke();

    // --- BACK HAIR (Medium-length black hair to shoulders!) ---
    const headY = -52 + breathe;
    ctx.fillStyle = '#1b1a21';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-17, headY - 4);
    ctx.quadraticCurveTo(-21, headY + 12, -18, headY + 23); // shoulder length!
    ctx.quadraticCurveTo(-10, headY + 26, 0, headY + 25);
    ctx.quadraticCurveTo(10, headY + 26, 18, headY + 23);
    ctx.quadraticCurveTo(21, headY + 12, 17, headY - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // --- WHITE PUFFER JACKET (Cozy quilted baffles!) ---
    const bodyY = -43 + breathe * 0.7;

    // Puffer arms (behind/beside torso)
    const armAngle =
      mood === 'wobble' ? -0.95 + Math.sin(t * 16) * 0.25 :
      mood === 'celebrate' ? -2.2 + Math.sin(t * 12) * 0.2 :
      mood === 'fall' ? -2.5 :
      0.35 + Math.sin(t * 3.2) * 0.06;

    const drawPufferArm = (side) => {
      ctx.save();
      ctx.translate(side * 13, bodyY + 6);
      ctx.rotate(side * armAngle);
      // Puffy white sleeve
      ctx.fillStyle = '#f8f9fc';
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-5, -2, 10, 17, 5);
      ctx.fill();
      ctx.stroke();
      // Sleeve baffle stitch
      ctx.strokeStyle = '#d3dae6';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-4, 6);
      ctx.lineTo(4, 6);
      ctx.stroke();
      // Cute hand
      ctx.fillStyle = '#f8d5b8';
      ctx.beginPath();
      ctx.arc(0, 16, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = outline;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    };

    drawPufferArm(-1);
    drawPufferArm(1);

    // Main puffer torso (rounded cozy silhouette)
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.roundRect(-14.5, bodyY, 29, 24, 10);
    ctx.fill();
    ctx.stroke();

    // Soft cool-blue winter shading on puffer bottom
    ctx.fillStyle = 'rgba(210, 224, 242, 0.45)';
    ctx.beginPath();
    ctx.roundRect(-13, bodyY + 14, 26, 8.5, 6);
    ctx.fill();

    // Quilted horizontal puffer jacket seams
    ctx.strokeStyle = '#cfd8e6';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-13, bodyY + 8);
    ctx.quadraticCurveTo(0, bodyY + 10, 13, bodyY + 8);
    ctx.moveTo(-13.5, bodyY + 16);
    ctx.quadraticCurveTo(0, bodyY + 18, 13.5, bodyY + 16);
    ctx.stroke();

    // Center zipper line
    ctx.strokeStyle = '#9aa8ba';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, bodyY + 2);
    ctx.lineTo(0, bodyY + 23);
    ctx.stroke();

    // Cozy puffed white collar
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, bodyY + 1, 9.5, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // --- HEAD & FACE (Cute Asian woman) ---
    // Warm fair-peach skin tone
    ctx.fillStyle = '#fce0c5';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, headY, 14.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rosy winter cheeks
    ctx.fillStyle = 'rgba(255, 138, 158, 0.42)';
    ctx.beginPath();
    ctx.ellipse(-7.5, headY + 3.5, 3.3, 2, 0, 0, Math.PI * 2);
    ctx.ellipse(7.5, headY + 3.5, 3.3, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eyes
    const blink = (Math.sin(t * 2.1) > 0.96) && mood === 'idle';
    ctx.strokeStyle = '#1f191d';
    ctx.fillStyle = '#1f191d';
    ctx.lineWidth = 1.8;

    if (mood === 'celebrate' || blink) {
      // Happy curved arc eyes ^ ^
      ctx.beginPath();
      ctx.arc(-5.2, headY + 0.5, 3, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(5.2, headY + 0.5, 3, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else if (mood === 'wobble' || mood === 'fall') {
      // Cute surprised eyes
      ctx.beginPath();
      ctx.arc(-5.2, headY, 2.5, 0, Math.PI * 2);
      ctx.arc(5.2, headY, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-4.5, headY - 0.8, 0.9, 0, Math.PI * 2);
      ctx.arc(5.9, headY - 0.8, 0.9, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Warm sparkling dark eyes
      ctx.beginPath();
      ctx.ellipse(-5.2, headY + 0.2, 2.1, 2.4, 0, 0, Math.PI * 2);
      ctx.ellipse(5.2, headY + 0.2, 2.1, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(-4.5, headY - 0.7, 0.85, 0, Math.PI * 2);
      ctx.arc(5.9, headY - 0.7, 0.85, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mouth
    ctx.strokeStyle = '#3a2228';
    ctx.lineWidth = 1.6;
    if (mood === 'celebrate') {
      ctx.fillStyle = '#e86f83';
      ctx.beginPath();
      ctx.arc(0, headY + 4.5, 3.2, 0, Math.PI);
      ctx.fill();
      ctx.stroke();
    } else if (mood === 'wobble' || mood === 'fall') {
      ctx.beginPath();
      ctx.ellipse(0, headY + 5.5, 2.2, 2.6, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, headY + 3.8, 3, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    // --- FRONT HAIR (Shoulder-length black hair with cute parted bangs & shine!) ---
    ctx.fillStyle = '#1b1a21';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 1.6;

    // Top crown & side-swept bangs
    ctx.beginPath();
    ctx.arc(0, headY - 1.5, 15.2, Math.PI * 1.02, Math.PI * 1.98);
    ctx.quadraticCurveTo(13, headY - 4, 8, headY - 5.5);
    ctx.quadraticCurveTo(3, headY - 9, -1, headY - 4.5);
    ctx.quadraticCurveTo(-8, headY - 7, -13, headY - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Soft shoulder-length framing strands on left & right cheeks
    ctx.beginPath();
    ctx.moveTo(-14.5, headY - 3);
    ctx.quadraticCurveTo(-17, headY + 9, -14.5, headY + 19);
    ctx.quadraticCurveTo(-11, headY + 14, -12, headY + 1);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(14.5, headY - 3);
    ctx.quadraticCurveTo(17, headY + 9, 14.5, headY + 19);
    ctx.quadraticCurveTo(11, headY + 14, 12, headY + 1);
    ctx.closePath();
    ctx.fill();

    // Subtle glossy hair highlight arc
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, headY - 2, 11, Math.PI * 1.18, Math.PI * 1.48);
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

  return {
    drawGirl,
    drawPig
  };
})();

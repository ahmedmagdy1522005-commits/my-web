/* Edit the text and all scene timing in CONFIG. No assets or libraries required. */

const CONFIG = {
  message: [
    'If I could give you one thing,',
    "I'd let you see yourself",
    'through my eyes.',
    'Only then would you realize',
    'how special you are to me.'
  ],

  intro: 'a little love letter, made just for you',
  credit: 'made with love',

  timings: {
    flapOpen: 1.8,
    letterRise: 2.35,
    textStart: 3.05,
    textEnd: 5.65,

    // Keep the letter visible longer
    dissolveStart: 18,
    dissolveEnd: 20,

    // Rose animation
    roseStart: 20.5,
    budStart: 22,
    bloomStart: 23,
    fullBloom: 27,

    finish: 32
  },

  colors: {
    paper: '#f0eadb',
    ink: '#42372f',
    red: '#a9163c',
    green: '#28563a'
  },

  particleCount: 115
};

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

const replay = document.getElementById('replay');
const status = document.getElementById('status');

const W = 716, H = 1274;

let start = 0, raf = 0, particles = [], dust = [];

const clamp = (v, a = 0, b = 1) =>
  Math.max(a, Math.min(b, v));

const ease = (a, b, t) => {
  let x = clamp((t - a) / (b - a));
  return x * x * (3 - 2 * x);
};

const lerp = (a, b, p) => a + (b - a) * p;

function resize() {
  const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = W * d;
  canvas.height = H * d;
  ctx.setTransform(d, 0, 0, d, 0, 0);
}

function rand(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function init() {
  particles = [];
  dust = [];

  for (let i = 0; i < CONFIG.particleCount; i++) {
    particles.push({
      x: rand(i + 1) * W,
      y: rand(i + 91) * H,
      r: .8 + rand(i + 191) * 2.2,
      v: 8 + rand(i + 291) * 22,
      a: .18 + rand(i + 391) * .65,
      phase: rand(i + 491) * 6.28,
      red: rand(i + 591) > .22
    });
  }

  for (let i = 0; i < 180; i++) {
    dust.push({
      x: rand(i + 701) * W,
      y: rand(i + 801) * H,
      r: .5 + rand(i + 901) * 1.2,
      a: .08 + rand(i + 1001) * .22
    });
  }
}

function background(t) {
  ctx.fillStyle = '#020203';
  ctx.fillRect(0, 0, W, H);

  for (const p of dust) {
    ctx.globalAlpha = p.a;
    ctx.fillStyle = '#d6c7b6';
    ctx.fillRect(p.x, p.y, p.r, p.r);
  }

  for (const p of particles) {
    let y = (p.y - t * p.v * .38) % (H * .88);

    if (y < 0) y += H * .88;

    let x = p.x + Math.sin(t * .5 + p.phase) * 9;

    ctx.globalAlpha =
      p.a * (.62 + .38 * Math.sin(t * 1.25 + p.phase));

    ctx.fillStyle = p.red ? '#b51c40' : '#bd955d';

    ctx.beginPath();
    ctx.arc(x, y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
}

function texture(x, y, w, h) {
  ctx.save();
  ctx.globalAlpha = .2;

  for (let i = 0; i < 320; i++) {
    ctx.fillStyle =
      rand(i + 15) > .5 ? '#fff' : '#776b5b';

    ctx.fillRect(
      x + rand(i + 115) * w,
      y + rand(i + 215) * h,
      .8,
      .8
    );
  }

  ctx.restore();
}

function heart(x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s / 30, s / 30);

  ctx.fillStyle = '#9d1234';
  ctx.shadowColor = '#ed4267';
  ctx.shadowBlur = 9;

  ctx.beginPath();
  ctx.moveTo(0, 22);
  ctx.bezierCurveTo(-8, 15, -28, 2, -22, -12);
  ctx.bezierCurveTo(-18, -27, -4, -27, 0, -15);
  ctx.bezierCurveTo(7, -29, 23, -25, 26, -11);
  ctx.bezierCurveTo(30, 3, 9, 17, 0, 22);
  ctx.fill();

  ctx.restore();
}

function envelope(t) {
  const cx = 358, cy = 430, ew = 330, eh = 214;

  const opened = ease(CONFIG.timings.flapOpen, 3.15, t);
  const rise = ease(CONFIG.timings.letterRise, 4.25, t);

  const fade =
    1 - ease(
      CONFIG.timings.dissolveStart,
      CONFIG.timings.dissolveEnd,
      t
    );

  const letterX = cx - ew * .43;
  const letterW = ew * .86;
  const letterH = 236;
  const letterY = cy - eh * .34 - rise * 180;

  // Rear envelope body
  ctx.fillStyle = '#8d887f';
  ctx.fillRect(cx - ew / 2, cy - eh / 2, ew, eh);

  // Back triangular flap folds
  ctx.fillStyle = '#b5aea2';
  ctx.beginPath();
  ctx.moveTo(cx - ew / 2, cy - eh / 2);
  ctx.lineTo(cx, cy + eh * .18);
  ctx.lineTo(cx + ew / 2, cy - eh / 2);
  ctx.closePath();
  ctx.fill();

  // Flap rotates behind the rising letter
  ctx.save();
  ctx.translate(cx, cy - eh / 2);
  ctx.rotate(opened * Math.PI);

  ctx.fillStyle = '#c9c1b4';
  ctx.beginPath();
  ctx.moveTo(-ew / 2, 0);
  ctx.lineTo(0, -eh * .72);
  ctx.lineTo(ew / 2, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#71695e';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Letter
  ctx.save();

  ctx.globalAlpha = fade;
  ctx.shadowColor = 'rgba(0,0,0,.5)';
  ctx.shadowBlur = 9;
  ctx.fillStyle = CONFIG.colors.paper;

  ctx.fillRect(letterX, letterY, letterW, letterH);

  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#c5bba8';
  ctx.lineWidth = 2;

  ctx.strokeRect(
    letterX + 2,
    letterY + 2,
    letterW - 4,
    letterH - 4
  );

  texture(
    letterX + 4,
    letterY + 4,
    letterW - 8,
    letterH - 8
  );

  const reveal = ease(
    CONFIG.timings.textStart,
    CONFIG.timings.textEnd,
    t
  );

  ctx.fillStyle = CONFIG.colors.ink;
  ctx.textAlign = 'center';
  ctx.font = '17px Georgia,serif';

  CONFIG.message.forEach((line, i) => {
    ctx.globalAlpha = fade * clamp(reveal * 1.35 - i * .12);

    ctx.fillText(
      line,
      cx,
      letterY + 62 + i * 31,
      letterW - 28
    );
  });

  ctx.restore();

  // Front side folds
  ctx.fillStyle = '#aaa398';
  ctx.beginPath();
  ctx.moveTo(cx - ew / 2, cy - eh / 2);
  ctx.lineTo(cx, cy + eh / 2);
  ctx.lineTo(cx - ew / 2, cy + eh / 2);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#9d968b';
  ctx.beginPath();
  ctx.moveTo(cx + ew / 2, cy - eh / 2);
  ctx.lineTo(cx, cy + eh / 2);
  ctx.lineTo(cx + ew / 2, cy + eh / 2);
  ctx.closePath();
  ctx.fill();

  // Front pocket
  ctx.fillStyle = '#b7b0a4';
  ctx.beginPath();
  ctx.moveTo(cx - ew / 2, cy + eh / 2);
  ctx.lineTo(cx, cy + eh * .02);
  ctx.lineTo(cx + ew / 2, cy + eh / 2);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#5b554d';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Side seams
  ctx.strokeStyle = 'rgba(55,50,44,.65)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - ew / 2, cy - eh / 2);
  ctx.lineTo(cx, cy + eh / 2);
  ctx.lineTo(cx + ew / 2, cy - eh / 2);
  ctx.stroke();

  texture(cx - ew / 2, cy - eh / 2, ew, eh);

  // Closed flap
  ctx.save();
  ctx.globalAlpha = 1 - opened;
  ctx.fillStyle = '#c8c0b4';

  ctx.beginPath();
  ctx.moveTo(cx - ew / 2, cy - eh / 2);
  ctx.lineTo(cx, cy + eh * .14);
  ctx.lineTo(cx + ew / 2, cy - eh / 2);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#514b44';
  ctx.stroke();
  ctx.restore();

  let seal = 1 - ease(1.55, 2.55, t);

  if (seal > .01) {
    heart(cx, cy + 3, 31 * seal);
  }
}

function leaf(x, y, angle, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(s, s);

  let g = ctx.createLinearGradient(-48, -12, 12, 14);

  g.addColorStop(0, '#102c1d');
  g.addColorStop(.5, '#4b8052');
  g.addColorStop(1, '#173b26');

  ctx.fillStyle = g;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-18, -34, -61, -30, -68, -5);
  ctx.bezierCurveTo(-54, 23, -17, 20, 0, 0);
  ctx.fill();

  ctx.strokeStyle = 'rgba(180,210,150,.4)';
  ctx.lineWidth = 1.4;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-34, -4, -62, -5);
  ctx.stroke();

  ctx.restore();
}

function petal(cx, cy, angle, rx, ry, color1, color2, tilt = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.transform(1, tilt, -.08, 1, 0, 0);

  let g = ctx.createLinearGradient(-rx, -ry, rx, ry);

  g.addColorStop(0, color1);
  g.addColorStop(.48, color2);
  g.addColorStop(1, '#43091d');

  ctx.fillStyle = g;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-rx * .92, -ry * .48, -rx * .82, -ry * 1.18, 0, -ry);
  ctx.bezierCurveTo(rx * .88, -ry * 1.12, rx * 1.04, -ry * .34, rx * .55, ry * .05);
  ctx.bezierCurveTo(rx * .28, ry * .34, -rx * .22, ry * .28, 0, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,130,155,.24)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.restore();
}

function rose(t) {
  const grow = ease(
    CONFIG.timings.roseStart,
    CONFIG.timings.roseStart + 2.5,
    t
  );

  const bloom = ease(
    CONFIG.timings.bloomStart,
    CONFIG.timings.fullBloom,
    t
  );

  if (grow <= 0) return;

  const cx = 358;
  const base = 890;
  const top = base - 350 * grow;

  ctx.save();
  ctx.globalAlpha = clamp(grow * 1.6);

  // Stem
  let sg = ctx.createLinearGradient(cx - 7, 0, cx + 8, 0);

  sg.addColorStop(0, '#0b2618');
  sg.addColorStop(.5, '#39734a');
  sg.addColorStop(1, '#102d1d');

  ctx.strokeStyle = sg;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(cx + 2, base);

  ctx.bezierCurveTo(
    cx - 10,
    base - 120 * grow,
    cx + 13,
    base - 235 * grow,
    cx - 2,
    top + 8
  );

  ctx.stroke();

  // Leaves
  leaf(cx, base - 125 * grow, -2.8, .78 * grow);
  leaf(cx, base - 190 * grow, .08, .75 * grow);
  leaf(cx, base - 250 * grow, 3.05, .58 * grow);
  leaf(cx + 1, base - 160 * grow, 2.9, .48 * grow);

  // Calyx
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.translate(cx, top + 9);
    ctx.rotate(i * Math.PI * 2 / 5);

    ctx.fillStyle = '#245637';

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-13, -27, -3, -48);
    ctx.quadraticCurveTo(12, -22, 0, 0);
    ctx.fill();

    ctx.restore();
  }

  const bud = ease(CONFIG.timings.budStart, CONFIG.timings.bloomStart, t);

  const r = lerp(11, 76, bloom);
  const petalCount = 9;

  // Outer petals
  for (let i = 0; i < petalCount; i++) {
    const a = (i / petalCount) * Math.PI * 2 - .18;
    const dist = lerp(2, 38, bloom);

    const px = cx + Math.cos(a) * dist;
    const py = top + Math.sin(a) * dist * .32;

    petal(
      px,
      py,
      a,
      lerp(12, 37, bloom),
      lerp(22, 47, bloom),
      '#4b071b',
      i % 2 ? '#c52b50' : '#e04469',
      Math.sin(a) * .16
    );
  }

  // Inner petals
  for (let i = 0; i < 7; i++) {
    const a = i * Math.PI * 2 / 7 + .25;
    const dist = lerp(1, 20, bloom);

    petal(
      cx + Math.cos(a) * dist,
      top - 8 + Math.sin(a) * dist * .24,
      a,
      lerp(10, 27, bloom),
      lerp(18, 38, bloom),
      '#680b27',
      i % 2 ? '#b51e45' : '#d93660',
      .08
    );
  }

  // Central folded spiral
  ctx.strokeStyle = 'rgba(255,126,157,.7)';
  ctx.lineWidth = 2.1;
  ctx.beginPath();

  for (let i = 0; i < 120; i++) {
    const q = i / 119;
    const a = q * Math.PI * 4.8;
    const r0 = 2 + q * (8 + 15 * bloom);

    const x = cx + Math.cos(a) * r0 * (.55 + bloom * .75);
    const y = top - 5 + Math.sin(a) * r0 * .42;

    if (!i) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.stroke();
  ctx.restore();
}

function codeDecoration() {
  ctx.save();

  ctx.fillStyle = 'rgba(220,210,200,.26)';
  ctx.font = '10px monospace';
  ctx.textAlign = 'left';

  ctx.fillText(CONFIG.credit, 48, 650);

  const lines = [
    '  letter = write_from_the_heart()',
    '  fold_the_paper_with_care()',
    '  seal_it_with_a_little_love()',
    '  let_every_word_find_its_way',
    '  and watch something beautiful bloom'
  ];

  lines.forEach((s, i) => {
    ctx.fillText(s, 48, 684 + i * 22);
  });

  ctx.restore();
}

function frame(now) {
  const t = (now - start) / 1000;

  background(t);

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(230,220,210,.48)';
  ctx.font = '15px Georgia,serif';

  ctx.fillText(CONFIG.intro, W / 2, 91);

  codeDecoration();

  // Keep envelope visible until the message fades out
  if (t < CONFIG.timings.dissolveEnd + 0.1) {
    envelope(t);
  }

  // Rose appears after the letter
  rose(t);

  if (t >= CONFIG.timings.finish) {
    replay.classList.add('visible');
    status.textContent = 'Animation complete. Replay is available.';
    return;
  }

  raf = requestAnimationFrame(frame);
}

function play() {
  cancelAnimationFrame(raf);

  start = performance.now();

  replay.classList.remove('visible');
  status.textContent = 'The letter is beginning.';

  init();

  raf = requestAnimationFrame(frame);
}

replay.addEventListener('click', play);

resize();
init();
play();

window.addEventListener('resize', resize);

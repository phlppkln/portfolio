/**
 * The sketch library for the p5 Lab.
 *
 * Every sketch is a plain string of JavaScript that is evaluated with one
 * argument, `p` — a p5 instance. That is p5's *instance mode*, which is what
 * you need whenever p5 lives inside something else (Vue, React, a page with
 * other scripts). The p5 web editor uses *global mode* instead, where the same
 * functions are written bare: `function setup()` rather than `p.setup = ...`,
 * `ellipse()` rather than `p.ellipse()`. Every example in the reference
 * translates by putting `p.` in front of it.
 *
 * The sketches are ordered as a learning path: canvas → loop → motion →
 * noise → input → transforms → one real machine built out of all six.
 */

export interface Sketch {
	id: string;
	title: string;
	blurb: string;
	code: string;
}

const hello = `// 1 — HELLO, CANVAS
// setup() runs once. draw() runs about 60 times a second.
// This sketch has no draw(), so it paints a single still frame.

p.setup = () => {
  p.createCanvas(720, 440);
  p.background(250);

  // The origin (0, 0) is the TOP-LEFT corner.
  // x grows to the right, y grows DOWNWARD. Every grid square is 40px.
  p.stroke(228);
  p.strokeWeight(1);
  for (let x = 0; x <= p.width; x += 40) p.line(x, 0, x, p.height);
  for (let y = 0; y <= p.height; y += 40) p.line(0, y, p.width, y);

  p.noStroke();
  p.fill(10, 107, 100);            // r, g, b
  p.circle(200, 200, 120);         // x, y, diameter

  p.fill(196, 68, 62);
  p.rectMode(p.CENTER);
  p.rect(440, 280, 180, 90, 12);   // x, y, w, h, corner radius

  p.noFill();
  p.stroke(26);
  p.strokeWeight(4);
  p.arc(600, 140, 130, 130, 0, p.PI);

  p.noStroke();
  p.fill(26);
  p.textSize(14);
  p.text("change a number, then press Run (Ctrl+Enter)", 20, 30);
};
`;

const loop = `// 2 — THE DRAW LOOP
// State lives in variables outside draw(). Each frame nudges it a little.
// That is the whole idea of animation in p5.

let x, y, vx, vy;
const R = 26;

p.setup = () => {
  p.createCanvas(720, 440);
  x = p.width / 2;
  y = p.height / 2;
  vx = 3.4;
  vy = 2.1;
  p.background(250);
};

p.draw = () => {
  // A translucent rectangle instead of background() leaves a trail.
  // Try p.background(250) here instead and watch the trail disappear.
  p.noStroke();
  p.fill(250, 250, 250, 26);
  p.rect(0, 0, p.width, p.height);

  x += vx;
  y += vy;
  if (x < R || x > p.width - R) vx *= -1;   // bounce
  if (y < R || y > p.height - R) vy *= -1;

  p.fill(10, 107, 100);
  p.circle(x, y, R * 2);

  p.fill(140);
  p.textSize(12);
  p.text("frame " + p.frameCount, 14, 24);
};
`;

const waves = `// 3 — SINE AND COSINE
// sin() turns a steadily rising number (time) into smooth back-and-forth
// motion. Give each dot a slightly later phase and the row becomes a wave.
// Almost everything that looks alive in generative art starts here.

const COUNT = 44;

p.setup = () => {
  p.createCanvas(720, 440);
  p.noStroke();
};

p.draw = () => {
  p.background(250);
  const t = p.frameCount * 0.03;

  for (let i = 0; i < COUNT; i++) {
    // map() rescales a number from one range to another — used constantly.
    const x = p.map(i, 0, COUNT - 1, 40, p.width - 40);
    const phase = i * 0.26;                        // each dot lags the last
    const y = p.height / 2 + p.sin(t + phase) * 130;
    const d = p.map(p.cos(t + phase), -1, 1, 6, 28);

    p.fill(10, 107, 100, 210);
    p.circle(x, y, d);
  }

  p.fill(140);
  p.textSize(12);
  p.text("phase step 0.26 — try 0.05, or 1.5", 14, 24);
};
`;

const noise = `// 4 — PERLIN NOISE
// random() is jagged; noise() is smooth. noise(x, y, z) always returns the
// same value for the same coordinates, so neighbouring points agree with
// each other. Here every particle reads an angle out of a noise field and
// walks that way, which draws the invisible field for you.

const PARTICLES = 900;
let parts = [];

p.setup = () => {
  p.createCanvas(720, 440);
  for (let i = 0; i < PARTICLES; i++) {
    parts.push({ x: p.random(p.width), y: p.random(p.height) });
  }
  p.background(250);
};

p.draw = () => {
  p.noStroke();
  p.fill(250, 250, 250, 10);       // slow fade, so trails build up
  p.rect(0, 0, p.width, p.height);

  const t = p.frameCount * 0.004;  // noise drifts through the 3rd dimension
  p.stroke(10, 107, 100, 70);
  p.strokeWeight(1.4);

  for (const q of parts) {
    const angle = p.noise(q.x / 220, q.y / 220, t) * p.TWO_PI * 2;
    q.x += p.cos(angle) * 1.4;
    q.y += p.sin(angle) * 1.4;
    p.point(q.x, q.y);

    if (q.x < 0 || q.x > p.width || q.y < 0 || q.y > p.height) {
      q.x = p.random(p.width);
      q.y = p.random(p.height);
    }
  }
};
`;

const input = `// 5 — MOUSE AND KEYBOARD
// p5 hands you input for free: mouseX / mouseY / mouseIsPressed / key,
// plus event hooks that fire once instead of every frame.

let strokes = [];
let current = null;

p.setup = () => {
  p.createCanvas(720, 440);
};

p.draw = () => {
  p.background(250);

  // a halo that breathes, following the cursor
  p.noStroke();
  p.fill(10, 107, 100, 40);
  p.circle(p.mouseX, p.mouseY, 56 + p.sin(p.frameCount * 0.1) * 12);

  p.noFill();
  p.stroke(26);
  p.strokeWeight(2);
  for (const s of strokes) {
    p.beginShape();
    for (const v of s) p.vertex(v.x, v.y);
    p.endShape();
  }

  p.noStroke();
  p.fill(140);
  p.textSize(12);
  p.text("drag to draw · press C to clear · last key: " + (p.key || "—"), 14, 24);
};

p.mousePressed = () => {
  current = [];
  strokes.push(current);
};

p.mouseDragged = () => {
  if (current) current.push({ x: p.mouseX, y: p.mouseY });
};

p.mouseReleased = () => {
  current = null;
};

p.keyPressed = () => {
  if (p.key === "c" || p.key === "C") strokes = [];
};
`;

const recursion = `// 6 — TRANSFORMS AND RECURSION
// translate() and rotate() move the PAPER, not the pen. push() and pop()
// save and restore it. Once you think that way, a tree is four lines:
// draw a branch, move to its tip, turn, and do the whole thing again.

p.setup = () => {
  p.createCanvas(720, 440);
};

p.draw = () => {
  p.background(250);
  const sway = p.sin(p.frameCount * 0.02) * 0.12;

  p.translate(p.width / 2, p.height - 16);   // origin at the base of the trunk
  branch(112, sway);
};

function branch(len, sway) {
  p.stroke(26, 26, 26, 210);
  p.strokeWeight(p.map(len, 6, 112, 0.6, 7));
  p.line(0, 0, 0, -len);
  p.translate(0, -len);                      // walk to the tip

  if (len < 9) {                             // leaf — stop recursing
    p.noStroke();
    p.fill(196, 68, 62, 190);
    p.circle(0, 0, 6);
    return;
  }

  const a = p.QUARTER_PI * 0.85 + sway;
  p.push();  p.rotate(a);   branch(len * 0.73, sway);  p.pop();
  p.push();  p.rotate(-a);  branch(len * 0.73, sway);  p.pop();
}
`;

const monkey = `// 7 — CONSUL, THE EDUCATED MONKEY
// William H. Robertson, patents 1916 (as a toy) and 1918 (as a calculating
// device). Put his feet on two numbers and his hands point at the product.
//
// Robertson's own explanation of the trick: "the product of any two numbers
// of the series lies on an imaginary line which is the perpendicular
// bisector of another such line connecting the two numbers."
//
// Both legs are the same length, so the hip pin is always the apex of an
// isosceles triangle standing on the two feet:
//
//     x = (a + b) / 2                    <- the perpendicular bisector
//     y = sqrt(LEG^2 - ((b - a) / 2)^2)  <- depends only on |a - b|
//
// So the column encodes the SUM and the row encodes the DIFFERENCE, and a
// sum plus a difference names exactly one pair. Every pair {a, b} lands on
// its own private spot — and someone simply PRINTED the answers there.
// The monkey performs no arithmetic whatsoever. He points.
//
// Drag a foot, or click a number on the scale.
// Click the canvas first, then: G = true geometry · S = tour all 78 pairs.

const N = 12;       // the scale runs 1..12
const LEG = 6.0;    // leg length in scale units — must exceed 11/2, or the
                    // legs cannot span 1 and 12 at the same time
const BODY = 2.6;   // hip pin -> fingertip, in scale units
const U = 54;       // pixels per scale unit

let a = 3, b = 8;         // where the feet are right now (eased, so he moves)
let ta = 3, tb = 8;       // where the feet are heading
let spread = 0.88;        // 0 = the chart at its true geometry, 1 = even rows
let spreadTarget = 0.88;
let held = 0;             // which foot the mouse grabbed
let touring = false, tourAt = 0;

const INK = [26, 26, 26], TEAL = [10, 107, 100], RED = [196, 68, 62];

p.setup = () => {
  p.createCanvas(760, 600);
  p.textAlign(p.CENTER, p.CENTER);
};

// ---- geometry -------------------------------------------------------------

function u(n) { return n - (N + 1) / 2; }            // number -> scale units
function X(uu) { return p.width / 2 + uu * U; }      // scale units -> pixels
function Y(v) { return p.height - 104 - v * U; }     // v = height above the feet

function hipHeight(d) { return p.sqrt(LEG * LEG - (d / 2) * (d / 2)); }

// Where the answer for a difference d is printed. At spread = 0 this is the
// honest position the linkage produces — and you can see the problem: the
// rows for small differences pile up almost on top of each other. Turning
// spread up fans them into even rows so the plate stays readable.
function rowY(d) {
  const honest = hipHeight(d) + BODY;
  const top = LEG + BODY;
  const bottom = hipHeight(N - 1) + BODY;
  const even = top - (d / (N - 1)) * (top - bottom);
  return p.lerp(honest, even, spread);
}

// ---- drawing --------------------------------------------------------------

p.draw = () => {
  p.background(250);

  a = p.lerp(a, ta, 0.18);                 // ease toward the targets
  b = p.lerp(b, tb, 0.18);
  spread = p.lerp(spread, spreadTarget, 0.1);
  if (touring && p.frameCount - tourAt > 26) { nextPair(); tourAt = p.frameCount; }

  drawChart();
  drawScale();
  drawBisector();
  drawMonkey();
  drawReadout();
};

// the 78 printed answers — one per unordered pair
function drawChart() {
  const lo = p.min(p.round(ta), p.round(tb));
  const hi = p.max(p.round(ta), p.round(tb));

  p.textSize(11);
  for (let i = 1; i <= N; i++) {
    for (let j = i; j <= N; j++) {
      const x = X((u(i) + u(j)) / 2);
      const y = Y(rowY(j - i));
      p.noStroke();
      if (i === lo && j === hi) {
        p.fill(RED[0], RED[1], RED[2]);
        p.circle(x, y, 20);
        p.fill(255);
      } else {
        p.fill(178);
      }
      p.text(i * j, x, y);
    }
  }
}

function drawScale() {
  const y = Y(0);
  p.stroke(216);
  p.strokeWeight(1);
  p.line(X(u(1)) - 24, y + 26, X(u(N)) + 24, y + 26);

  p.noStroke();
  p.textSize(13);
  for (let i = 1; i <= N; i++) {
    const on = i === p.round(ta) || i === p.round(tb);
    p.fill(on ? RED[0] : 150, on ? RED[1] : 150, on ? RED[2] : 150);
    p.text(i, X(u(i)), y + 44);
  }
}

// the line between the two numbers, and its perpendicular bisector
function drawBisector() {
  const fy = Y(0);
  const mx = X((u(a) + u(b)) / 2);
  p.stroke(206);
  p.strokeWeight(1);
  dashed(X(u(a)), fy, X(u(b)), fy);
  dashed(mx, fy + 12, mx, Y(LEG + BODY + 0.3));
}

function drawMonkey() {
  const fy = Y(0);
  const footA = { x: X(u(a)), y: fy };
  const footB = { x: X(u(b)), y: fy };
  const hv = hipHeight(p.abs(b - a));
  const hip = { x: X((u(a) + u(b)) / 2), y: Y(hv) };
  const hand = { x: hip.x, y: Y(rowY(p.abs(b - a))) + 15 };

  // The torso is what stretches. The hip pin is pinned down by the legs and
  // the fingertip has to reach the printed answer, so the chest and the head
  // just sit at fractions of whatever gap is left between the two.
  const reach = hip.y - hand.y;
  const chest = { x: hip.x, y: hip.y - reach * 0.3 };
  const head = { x: hip.x, y: hip.y - reach * 0.56 };

  p.strokeCap(p.ROUND);
  p.strokeJoin(p.ROUND);

  // tail — a quadratic bezier drawn by hand, so it is just vertex() calls
  p.noFill();
  p.stroke(INK[0], INK[1], INK[2]);
  p.strokeWeight(4);
  bend(hip.x + 6, hip.y + 6, hip.x + 104, hip.y + 34, hip.x + 52, hip.y - 62);

  // legs, knees bowing outward
  p.strokeWeight(8);
  bend(footA.x, footA.y, (footA.x + hip.x) / 2 + (footA.x < hip.x ? -22 : 22),
       (footA.y + hip.y) / 2 + 8, hip.x, hip.y);
  bend(footB.x, footB.y, (footB.x + hip.x) / 2 + (footB.x < hip.x ? -22 : 22),
       (footB.y + hip.y) / 2 + 8, hip.x, hip.y);

  // arms reaching to the answer
  p.strokeWeight(6);
  p.line(chest.x - 15, chest.y, hand.x - 6, hand.y);
  p.line(chest.x + 15, chest.y, hand.x + 6, hand.y);

  // torso and the little red suit
  p.noStroke();
  p.fill(RED[0], RED[1], RED[2]);
  p.rectMode(p.CENTER);
  p.rect(hip.x, (chest.y + hip.y) / 2, 42, p.abs(hip.y - chest.y) + 26, 13);

  // ears, then head on top of them
  p.fill(INK[0], INK[1], INK[2]);
  p.circle(head.x - 22, head.y + 2, 16);
  p.circle(head.x + 22, head.y + 2, 16);
  p.circle(head.x, head.y, 44);
  p.fill(238, 224, 206);
  p.ellipse(head.x, head.y + 6, 28, 22);
  p.fill(INK[0], INK[1], INK[2]);
  p.circle(head.x - 7, head.y - 4, 4.5);
  p.circle(head.x + 7, head.y - 4, 4.5);

  // feet, and the hip pin that does all the work
  p.fill(TEAL[0], TEAL[1], TEAL[2]);
  p.circle(footA.x, footA.y, 17);
  p.circle(footB.x, footB.y, 17);
  p.fill(255);
  p.stroke(INK[0], INK[1], INK[2]);
  p.strokeWeight(2);
  p.circle(hip.x, hip.y, 11);

  // fingertip
  p.noStroke();
  p.fill(RED[0], RED[1], RED[2]);
  p.circle(hand.x, hand.y - 5, 9);
}

function drawReadout() {
  const lo = p.min(p.round(ta), p.round(tb));
  const hi = p.max(p.round(ta), p.round(tb));

  p.textAlign(p.LEFT, p.BASELINE);
  p.noStroke();
  p.fill(INK[0], INK[1], INK[2]);
  p.textSize(23);
  p.text(lo + " × " + hi + " = " + lo * hi, 22, 40);

  p.fill(140);
  p.textSize(12);
  p.text("column = sum " + (lo + hi) + "   ·   row = difference " + (hi - lo), 22, 62);
  p.text("drag a foot · G: true geometry (" + (spreadTarget === 0 ? "on" : "off") +
         ") · S: tour", 22, 82);
  p.textAlign(p.CENTER, p.CENTER);
}

// ---- little helpers -------------------------------------------------------

function bend(x0, y0, cx, cy, x1, y1) {
  p.beginShape();
  for (let t = 0; t <= 1.0001; t += 0.05) {
    const m = 1 - t;
    p.vertex(m * m * x0 + 2 * m * t * cx + t * t * x1,
             m * m * y0 + 2 * m * t * cy + t * t * y1);
  }
  p.endShape();
}

function dashed(x0, y0, x1, y1) {
  const len = p.dist(x0, y0, x1, y1);
  const steps = p.floor(len / 9);
  for (let i = 0; i < steps; i += 2) {
    p.line(p.lerp(x0, x1, i / steps), p.lerp(y0, y1, i / steps),
           p.lerp(x0, x1, (i + 1) / steps), p.lerp(y0, y1, (i + 1) / steps));
  }
}

// ---- input ----------------------------------------------------------------

function grab() {
  const v = p.constrain(p.round((p.mouseX - p.width / 2) / U + (N + 1) / 2), 1, N);
  if (held === 1) ta = v; else tb = v;
}

function nextPair() {
  let A = p.round(ta), B = p.round(tb);
  B += 1;
  if (B > N) { A += 1; B = A; }
  if (A > N) { A = 1; B = 1; }
  ta = A; tb = B;
}

p.mousePressed = () => {
  touring = false;
  held = p.abs(p.mouseX - X(u(ta))) <= p.abs(p.mouseX - X(u(tb))) ? 1 : 2;
  grab();
};

p.mouseDragged = () => { if (held) grab(); };
p.mouseReleased = () => { held = 0; };

p.keyPressed = () => {
  if (p.key === "g" || p.key === "G") spreadTarget = spreadTarget === 0 ? 0.88 : 0;
  if (p.key === "s" || p.key === "S") { touring = !touring; tourAt = p.frameCount; }
};
`;

export const sketches: Sketch[] = [
	{
		id: "hello",
		title: "1 · Hello, canvas",
		blurb: "The coordinate system, the basic shapes, and the difference between setup() and draw(). One still frame, nothing moving yet.",
		code: hello,
	},
	{
		id: "loop",
		title: "2 · The draw loop",
		blurb: "State outside draw(), nudged a little each frame. Also the trail trick: fade the canvas instead of clearing it.",
		code: loop,
	},
	{
		id: "waves",
		title: "3 · Sine & cosine",
		blurb: "Turning time into smooth motion, and map() for rescaling numbers. Offset the phase per element and a row becomes a wave.",
		code: waves,
	},
	{
		id: "noise",
		title: "4 · Perlin noise",
		blurb: "Randomness that is smooth in space and time. Nine hundred particles read their heading from a noise field and draw it for you.",
		code: noise,
	},
	{
		id: "input",
		title: "5 · Mouse & keyboard",
		blurb: "Per-frame input (mouseX, mouseIsPressed) versus event hooks that fire once (mousePressed, keyPressed). Drag to draw.",
		code: input,
	},
	{
		id: "recursion",
		title: "6 · Transforms & recursion",
		blurb: "push/pop, translate, rotate. Moving the paper instead of the pen makes a swaying tree about four lines of real code.",
		code: recursion,
	},
	{
		id: "monkey",
		title: "7 · The Educated Monkey",
		blurb: "A 1916 tin multiplication toy, rebuilt from its linkage. Everything above, plus one genuinely lovely piece of geometry.",
		code: monkey,
	},
];

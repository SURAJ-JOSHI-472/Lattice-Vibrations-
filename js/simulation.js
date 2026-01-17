let latticePlot, dispersionPlot;

function setup() {
  createCanvas(900, 400); // unified canvas
  latticePlot = createGraphics(450, 400);
  dispersionPlot = createGraphics(450, 400);
  textFont("Times New Roman");
}

function draw() {
  background(255);

  drawLattice(latticePlot);
  drawDispersion(dispersionPlot);

  image(latticePlot, 0, 0);
  image(dispersionPlot, 450, 0);

  t += 0.05;
}

// --- Lattice vibrations ---
function drawLattice(pg) {
  pg.clear();
  pg.textSize(14);
  pg.fill(0);
  pg.text("Lattice vibrations", 20, 30);

  // Grid
  pg.stroke(220);
  for (let i = 50; i <= 350; i += 50) pg.line(30, i, 420, i);
  for (let i = 30; i <= 420; i += 65) pg.line(i, 50, i, 350);

  // Axes
  pg.stroke(0);
  pg.line(30, 350, 420, 350);
  pg.line(30, 50, 30, 350);
  pg.textSize(12);
  pg.textAlign(pg.CENTER);
  pg.text("Atom index i", pg.width / 2, 390);
  pg.push();
  pg.translate(15, pg.height / 2);
  pg.rotate(-Math.PI / 2);
  pg.text("Displacement", 0, 0);
  pg.pop();

  if (mode === "none" || k === null) {
    pg.text("Select lattice type and k", 100, 200);
    return;
  }

  if (mode === "monoatomic") {
    let w = omegaMono(k, M);
    for (let n = 0; n < N; n++) {
      let x = 30 + n * a;
      let y = 200 + 40 * Math.sin(k * n * a / 50 - w * t);
      pg.fill('black');
      pg.ellipse(x, y, 14, 14);
    }
    pg.fill(0);
    pg.text(`k = ${(k / Math.PI).toFixed(2)} \u03C0/a`, 300, 30);
  } else {
    if (branch === null) {
      pg.text("Click on acoustic or optical branch", 60, 200);
      return;
    }
    let [w_ac, w_op] = omegaDiatomic(k, M1, M2);
    let w = branch === "acoustic" ? w_ac : w_op;
    for (let n = 0; n < N; n++) {
      let x = 30 + n * a;
      let y = branch === "acoustic"
        ? 200 + 40 * Math.sin(k * n * a / 50 - w * t)
        : 200 + (n % 2 === 0 ? 40 : -40) * Math.sin(k * n * a / 50 - w * t);
      pg.fill(n % 2 === 0 ? 'black' : 'red');
      pg.ellipse(x, y, n % 2 === 0 ? 14 : 20, n % 2 === 0 ? 14 : 20);
    }
    pg.fill(0);
    pg.text(`k = ${(k / Math.PI).toFixed(2)} \u03C0/a`, 300, 30);
    pg.text(`Branch: ${branch}`, 300, 50);
  }
}

// --- Dispersion relation ---
function drawDispersion(pg) {
  pg.clear();
  pg.textSize(14);
  pg.fill(0);
  pg.text("Dispersion relation \u03C9(k)", 20, 30);

  if (mode === "none") {
    pg.text("Select lattice type", 150, 200);
    return;
  }

  // Grid
  pg.stroke(220);
  for (let i = 50; i <= 350; i += 50) pg.line(30, i, 420, i);
  for (let i = 30; i <= 420; i += 65) pg.line(i, 50, i, 350);

  // Axes
  pg.stroke(0);
  pg.line(30, 350, 420, 350);
  pg.line(30, 50, 30, 350);

  // Axis labels
  pg.textSize(12);
  pg.textAlign(pg.CENTER);
  pg.text("Wavevector k (units of \u03C0/a)", pg.width / 2, 390);
  pg.push();
  pg.translate(15, pg.height / 2);
  pg.rotate(-Math.PI / 2);
  pg.text("Frequency \u03C9(k)", 0, 0);
  pg.pop();

  // Tick labels on k-axis
  let tickPositions = [-Math.PI, -Math.PI/2, 0, Math.PI/2, Math.PI];
  let tickLabels = ["−\u03C0", "−\u03C0/2", "0", "\u03C0/2", "\u03C0"];
  for (let i = 0; i < tickPositions.length; i++) {
    let px = pg.map(tickPositions[i], -Math.PI, Math.PI, 30, 420);
    pg.line(px, 350, px, 355);
    pg.text(tickLabels[i], px, 370);
  }

  // Tick labels on ω-axis
  let omegaTicks = [0, 1, 2, 3];
  for (let i = 0; i < omegaTicks.length; i++) {
    let py = pg.map(omegaTicks[i], 0, 3, 350, 50);
    pg.line(25, py, 30, py);
    pg.text(omegaTicks[i].toFixed(1), 15, py + 4);
  }

  // Acoustic branch
  pg.stroke('black');
  pg.noFill();
  pg.beginShape();
  for (let kv = -Math.PI; kv <= Math.PI; kv += 0.05) {
    let px = pg.map(kv, -Math.PI, Math.PI, 30, 420);
    let py;
    if (mode === "monoatomic") {
      let w = omegaMono(kv, M);
      py = pg.map(w, 0, 3, 350, 50);
    } else {
      let [w_ac, _] = omegaDiatomic(kv, M1, M2);
      py = pg.map(w_ac, 0, 3, 350, 50);
    }
    pg.vertex(px, py);
  }
  pg.endShape();

  // Optical branch
  if (mode === "diatomic") {
    pg.stroke('red');
    pg.beginShape();
    for (let kv = -Math.PI; kv <= Math.PI; kv += 0.05) {
      let px = pg.map(kv, -Math.PI, Math.PI, 30, 420);
      let [_, w_op] = omegaDiatomic(kv, M1, M2);
      let py = pg.map(w_op, 0, 3, 350, 50);
      pg.vertex(px, py);
    }
    pg.endShape();
  }

  // Current k marker
  if (k !== null) {
    let px = pg.map(k, -Math.PI, Math.PI, 30, 420);
    let py;
    if (mode === "monoatomic") {
      py = pg.map(omegaMono(k, M), 0, 3, 350, 50);
    } else {
      let [w_ac, w_op] = omegaDiatomic(k, M1, M2);
      py = pg.map(branch === "acoustic" ? w_ac : w_op, 0, 3, 350, 50);
    }
    pg.fill('blue');
    pg.ellipse(px, py, 8, 8);
    pg.textSize(12);
    pg.fill(0);
    pg.text(`k = ${(k / Math.PI).toFixed(2)} \u03C0/a`, px, py - 15);
    if (branch) pg.text(`Branch: ${branch}`, px, py + 15);
  }
}

// --- Mouse interaction ---
function mousePressed() {
  // Map clicks to dispersion plot only
  if (mouseX > 450 && mouseX < 900) {
    let localX = mouseX - 450;
    let localY = mouseY;
    let k_new = map(localX, 30, 420, -Math.PI, Math.PI);

    if (mode === "monoatomic") {
      k = k_new;
      branch = "acoustic";
    } else {
      let [w_ac, w_op] = omegaDiatomic(k_new, M1, M2);
      let y_ac = map(w_ac, 0, 3, 350, 50);
      let y_op = map
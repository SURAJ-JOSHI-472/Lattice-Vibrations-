let dispersionSketch = function(p) {
  p.setup = function() {
    let canvas = p.createCanvas(450, 400);
    canvas.parent("dispersion-canvas");
    p.textFont("Times New Roman");
  };

  p.draw = function() {
    p.background(255);
    p.textSize(14);
    p.fill(0);
    p.text("Dispersion relation \u03C9(k)", 170, 30); // ω(k)

    if (mode === "none") {
      p.text("Select lattice type", 150, 200);
      return;
    }

    // --- Grid lines ---
    p.stroke(220);
    for (let i = 50; i <= 350; i += 50) p.line(30, i, 420, i); // horizontal
    for (let i = 30; i <= 420; i += 65) p.line(i, 50, i, 350); // vertical

    // --- Axes ---
    p.stroke(0);
    p.line(30, 350, 420, 350); // x-axis
    p.line(30, 50, 30, 350);   // y-axis

    // --- Axis labels ---
    p.textSize(12);
    p.textAlign(p.CENTER);
	p.text("Wavevector k (units of 1/a)", p.width / 2, 390);
	p.push();
    p.translate(15, p.height / 2);
    p.rotate(-Math.PI / 2);
    p.text("Frequency \u03C9(k)", 0, 0); // ω(k)
    p.pop();

    // --- Tick labels on k-axis ---
    let tickPositions = [-Math.PI, -Math.PI/2, 0, Math.PI/2, Math.PI];
    let tickLabels = ["-\u03C0", "-\u03C0/2", "0", "\u03C0/2", "\u03C0"];
    for (let i = 0; i < tickPositions.length; i++) {
      let px = p.map(tickPositions[i], -Math.PI, Math.PI, 30, 420);
      p.line(px, 350, px, 355);
      p.text(tickLabels[i], px - 10, 370);
    }

    // --- Tick labels on ω-axis ---
    let omegaTicks = [0, 1, 2, 3];
    for (let i = 0; i < omegaTicks.length; i++) {
      let py = p.map(omegaTicks[i], 0, 3, 350, 50);
      p.line(25, py, 30, py);
      p.text(omegaTicks[i].toFixed(1), 5, py + 4);
    }

    // --- Acoustic branch ---
    p.stroke('black');
    p.noFill();
    p.beginShape();
    for (let kv = -Math.PI; kv <= Math.PI; kv += 0.05) {
      let px = p.map(kv, -Math.PI, Math.PI, 30, 420);
      let py;
      if (mode === "monoatomic") {
        let w = omegaMono(kv, M);
        py = p.map(w, 0, 3, 350, 50);
      } else {
        let [w_ac, _] = omegaDiatomic(kv, M1, M2);
        py = p.map(w_ac, 0, 3, 350, 50);
      }
      p.vertex(px, py);
    }
    p.endShape();

    // --- Optical branch ---
    if (mode === "diatomic") {
      p.stroke('red');
      p.beginShape();
      for (let kv = -Math.PI; kv <= Math.PI; kv += 0.05) {
        let px = p.map(kv, -Math.PI, Math.PI, 30, 420);
        let [_, w_op] = omegaDiatomic(kv, M1, M2);
        let py = p.map(w_op, 0, 3, 350, 50);
        p.vertex(px, py);
      }
      p.endShape();
    }

    // --- Current k marker ---
    if (k !== null) {
      let px = p.map(k, -Math.PI, Math.PI, 30, 420);
      let py;
      if (mode === "monoatomic") {
        py = p.map(omegaMono(k, M), 0, 3, 350, 50);
      } else {
        let [w_ac, w_op] = omegaDiatomic(k, M1, M2);
        py = p.map(branch === "acoustic" ? w_ac : w_op, 0, 3, 350, 50);
      }
      p.fill('blue');
      p.ellipse(px, py, 8, 8);
      p.textSize(12);
      p.fill(0);
      p.text(`k = ${(k / Math.PI).toFixed(2)} \u03C0/a`, px - 20, py - 10);
      if (branch) p.text(`Branch: ${branch}`, px - 20, py + 15);
    }
  };

  // --- Mouse interaction: select k and branch ---
  p.mousePressed = function() {
    if (p.mouseX > 30 && p.mouseX < 420) {
      let k_new = p.map(p.mouseX, 30, 420, -Math.PI, Math.PI);

      if (mode === "monoatomic") {
        k = k_new;
        branch = "acoustic";
      } else {
        let [w_ac, w_op] = omegaDiatomic(k_new, M1, M2);
        let y_ac = p.map(w_ac, 0, 3, 350, 50);
        let y_op = p.map(w_op, 0, 3, 350, 50);

        if (Math.abs(p.mouseY - y_ac) < Math.abs(p.mouseY - y_op)) {
          branch = "acoustic";
          k = k_new;
        } else {
          branch = "optical";
          k = k_new;
        }
      }
    }
  };
};

new p5(dispersionSketch);
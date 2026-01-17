let latticeSketch = function(p) {
  p.setup = function() {
    let canvas = p.createCanvas(450, 400);
    canvas.parent("vibration-canvas");
    p.textFont("Times New Roman");
  };

  p.draw = function() {
    p.background(255);
    p.textSize(16);
    p.fill(0);
    p.text("Lattice vibrations", 170, 30);

    p.stroke(220);
    /* for (let i = 50; i <= 350; i += 50) p.line(30, i, 420, i);
    for (let i = 30; i <= 420; i += 65) p.line(i, 50, i, 350);

    p.stroke(0);
    p.line(30, 350, 420, 350);
    p.line(30, 50, 30, 350); */
    p.textSize(12);
    /* p.textAlign(p.CENTER);
	p.text("Atom index i", p.width / 2, 390); */
    p.push();
    p.translate(15, p.height / 2);
    p.rotate(-Math.PI / 2);
    // p.text("Displacement", 0, 0);
    p.pop();

    if (mode === "none" || k === null) {
      p.text("Select lattice type and k by selecting on dispersion curve", 110, 200);
      return;
    }

    if (mode === "monoatomic") {
      let w = omegaMono(k, M);
      for (let n = 0; n < N; n++) {
        let x = 30 + n * a;
        let y = 200 + 40 * Math.sin(k * n * a / 50 - w * t);
        p.fill('black');
        p.ellipse(x, y, 14, 14);
      }
      p.fill(0);
      p.text(`k = ${(k / Math.PI).toFixed(2)} \u03C0/a`, 300, 30);
    } else {
      if (branch === null) {
        p.text("Click on acoustic or optical branch", 60, 200);
        return;
      }
      let [w_ac, w_op] = omegaDiatomic(k, M1, M2);
      let w = branch === "acoustic" ? w_ac : w_op;
      for (let n = 0; n < N; n++) {
        let x = 30 + n * a;
        let y = branch === "acoustic"
          ? 200 + 40 * Math.sin(k * n * a / 50 - w * t)
          : 200 + (n % 2 === 0 ? 40 : -40) * Math.sin(k * n * a / 50 - w * t);
        p.fill(n % 2 === 0 ? 'black' : 'red');
        p.ellipse(x, y, n % 2 === 0 ? 14 : 20, n % 2 === 0 ? 14 : 20);
      }
      p.fill(0);
      p.text(`k = ${(k / Math.PI).toFixed(2)} \u03C0/a`, 300, 30);
      p.text(`Branch: ${branch}`, 300, 50);
    }

    t += 0.05;
  };
};

new p5(latticeSketch);
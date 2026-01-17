window.onload = function () {
  const gui = new dat.GUI({ width: 200 });
  gui.domElement.style.position = 'fixed';
  gui.domElement.style.top = '80px';
  gui.domElement.style.right = '20px';
  gui.domElement.style.zIndex = '1000';
  gui.open();

  const modeController = gui.add(window, 'mode', ['none', 'monoatomic', 'diatomic']).name('Lattice Type').onChange(() => {
    k = null;
    branch = null;
    updateVisibility();
  });

  const MController = gui.add(window, 'M').min(0.5).max(5.0).step(0.1).name('Mass M');
  const M1Controller = gui.add(window, 'M1').min(0.5).max(5.0).step(0.1).name('Mass M1');
  const M2Controller = gui.add(window, 'M2').min(0.5).max(5.0).step(0.1).name('Mass M2');

  function updateVisibility() {
    MController.domElement.style.display = (mode === "monoatomic") ? '' : 'none';
    M1Controller.domElement.style.display = (mode === "diatomic") ? '' : 'none';
    M2Controller.domElement.style.display = (mode === "diatomic") ? '' : 'none';
  }

  updateVisibility();

  gui.add({ reset: () => {
    mode = "none";
    k = null;
    branch = null;
    updateVisibility();
  }}, 'reset').name("Reset Simulation");
};
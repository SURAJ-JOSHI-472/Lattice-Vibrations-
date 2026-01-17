window.N = 20;
window.a = 30;
window.M = 1.0;
window.M1 = 1.0;
window.M2 = 2.0;
window.k = null;
window.branch = null;
window.mode = "none";
window.t = 0;

window.omegaMono = function(k, M, K = 1.0, a = 1.0) {
  return 2 * Math.sqrt(K / M) * Math.abs(Math.sin(k * a / 2));
};

window.omegaDiatomic = function(k, M1, M2, K = 1.0, a = 1.0) {
  let term = K * (M1 + M2) / (M1 * M2);
  let discr = term ** 2 - (4 * K ** 2 / (M1 * M2)) * (Math.sin(k * a / 2) ** 2);
  let omega2_plus = term + Math.sqrt(Math.max(discr, 0));
  let omega2_minus = term - Math.sqrt(Math.max(discr, 0));
  return [Math.sqrt(Math.max(omega2_minus, 0)), Math.sqrt(Math.max(omega2_plus, 0))];
};
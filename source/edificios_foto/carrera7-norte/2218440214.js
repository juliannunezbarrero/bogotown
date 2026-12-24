// Only the brick-and-iron street fence is visible in the photos. The low brick
// volume behind it is INFERRED: trees hide whatever actually stands on the lot.
export const medidas = { ancho: 7.5, fondo: 7.5, alto: 3.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa5664b, CAP = 0x96543c, DARK = 0x5e3b2e, IRON = 0x1b1c1f;
  const CONC = 0x9a958a, GLASS = 0x35434a;

  // ground slab joining the fence and the rear volume
  caja(0, 7.5, 0, 0.06, 0, 7.5, 'concreto', CONC);

  // ---------- street fence (observed) ----------
  caja(0, 7.5, 0, 0.62, 0.08, 0.36, 'ladrillo', BRICK);
  caja(0, 7.5, 0.62, 0.72, 0.06, 0.38, 'ladrillo', CAP);

  const pillars = [0.2, 3.54, 6.88], W = 0.42;
  for (const x of pillars) {
    caja(x, x + W, 0, 2.12, 0.02, 0.44, 'ladrillo', BRICK);
    caja(x - 0.01, x + W + 0.01, 2.12, 2.16, 0.01, 0.45, 'ladrillo', DARK);
    caja(x - 0.02, x + W + 0.02, 2.16, 2.5, 0, 0.46, 'ladrillo', CAP);
  }

  // horizontal rails
  for (const y of [0.92, 1.98, 2.86]) {
    caja(0, 7.5, y, y + 0.08, 0.2, 0.25, 'metal', IRON);
  }

  // vertical bars with alternately leaning pointed tips
  const n = 50, step = 7.4 / (n - 1);
  for (let i = 0; i < n; i++) {
    const c = 0.05 + i * step;
    let base = 0.72;
    for (const x of pillars) {
      if (c > x - 0.03 && c < x + W + 0.03) base = 2.5;
    }
    caja(c - 0.014, c + 0.014, base, 3.06, 0.21, 0.24, 'metal', IRON);
    const tip = Math.max(0.01, Math.min(7.49, c + (i % 2 ? -0.07 : 0.07)));
    cuad([c - 0.014, 3.05, 0.225], [c + 0.014, 3.05, 0.225],
         [tip + 0.005, 3.22, 0.225], [tip - 0.005, 3.22, 0.225], 'metal', IRON);
  }

  // ---------- low rear volume (inferred) ----------
  const X0 = 0.12, X1 = 7.38, Z0 = 1.3, Z1 = 7.38, H = 2.75;
  caja(X0, X1, 0, H, Z0, Z1, 'ladrillo', BRICK);
  caja(X0 - 0.02, X1 + 0.02, 0.06, 0.3, Z0 - 0.02, Z1 + 0.02, 'concreto', CONC);
  techo(X0, X1, Z0, Z1, H + 0.01, 'concreto', 0x85827b);

  // parapet and coping
  const T = 0.16, P = 2.98;
  caja(X0, X1, H, P, Z0, Z0 + T, 'ladrillo', BRICK);
  caja(X0, X1, H, P, Z1 - T, Z1, 'ladrillo', BRICK);
  caja(X0, X0 + T, H, P, Z0 + T, Z1 - T, 'ladrillo', BRICK);
  caja(X1 - T, X1, H, P, Z0 + T, Z1 - T, 'ladrillo', BRICK);
  caja(X0 - 0.03, X1 + 0.03, P, P + 0.06, Z0 - 0.03, Z0 + T, 'concreto', CONC);
  caja(X0 - 0.03, X1 + 0.03, P, P + 0.06, Z1 - T, Z1 + 0.03, 'concreto', CONC);
  caja(X0 - 0.03, X0 + T, P, P + 0.06, Z0 + T, Z1 - T, 'concreto', CONC);
  caja(X1 - T, X1 + 0.03, P, P + 0.06, Z0 + T, Z1 - T, 'concreto', CONC);

  // front: windows either side of a glazed door
  const opt = { vidrio: GLASS, marco: IRON, nx: 3, ny: 1 };
  ventana('frente', 0.75, 2.95, 0.95, 2.3, Z0, opt);
  ventana('frente', 4.55, 6.75, 0.95, 2.3, Z0, opt);
  ventana('frente', 3.25, 4.25, 0.3, 2.3, Z0, { vidrio: GLASS, marco: IRON, nx: 2, ny: 1 });
  for (const [a, b] of [[0.68, 3.02], [4.48, 6.82]]) {
    caja(a, b, 0.84, 0.92, Z0 - 0.1, Z0 + 0.02, 'concreto', CONC);
  }
  caja(3.05, 4.45, 2.42, 2.52, Z0 - 0.5, Z0 + 0.02, 'concreto', CONC);
  caja(3.15, 4.35, 0.05, 0.18, Z0 - 0.4, Z0, 'concreto', CONC);

  // sides and back
  for (const [a, b] of [[2.1, 3.6], [5.1, 6.6]]) {
    ventana('izq', a, b, 1.1, 2.3, X0, { vidrio: GLASS, marco: IRON, nx: 2 });
    ventana('der', a, b, 1.1, 2.3, X1, { vidrio: GLASS, marco: IRON, nx: 2 });
  }
  ventana('fondo', 1.0, 2.5, 1.1, 2.3, Z1, { vidrio: GLASS, marco: IRON, nx: 2 });
  ventana('fondo', 5.0, 6.5, 1.1, 2.3, Z1, { vidrio: GLASS, marco: IRON, nx: 2 });
  pano('fondo', 3.3, 4.2, 0.3, 2.3, Z1 + 0.025, 'metal', IRON);
}

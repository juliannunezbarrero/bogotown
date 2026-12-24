export const medidas = { ancho: 16.5, fondo: 23.3, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.5, D = 23.3;
  const GRIS = 0xc9ccd0, JUNTA = 0xa9adb2, LETRA = 0x484a4e, ROJO = 0xc4252d;
  const NEGRO = 0x1c1d20, BLANCO = 0xe9eaeb, MURO = 0xb9b2a6, VID = 0x34414a, MARCO = 0x2a2c30;
  const G = 1.2; // recessed glass line

  // ---- Main hall and roof parapets
  caja(0, W, 0, 5.5, G, D, 'concreto', MURO);
  caja(0, 0.2, 5.5, 6.3, G, D, 'concreto', MURO);
  caja(W - 0.2, W, 5.5, 6.3, G, D, 'concreto', MURO);
  caja(0.2, W - 0.2, 5.5, 6.3, D - 0.2, D, 'concreto', MURO);

  // Low metal roof hidden behind the parapets
  const zc = (G + D) / 2;
  inclinado(0.2, W - 0.2, 5.52, G, 6.15, zc, 'metal', 0x9ea3a6);
  inclinado(0.2, W - 0.2, 6.15, zc, 5.52, D - 0.2, 'metal', 0x969b9e);
  caja(0.2, W - 0.2, 6.08, 6.2, zc - 0.15, zc + 0.15, 'metal', 0x84898c);
  for (let i = 1; i < 14; i++) {
    const x = 0.2 + i * (W - 0.4) / 14;
    inclinado(x - 0.03, x + 0.03, 5.55, G, 6.18, zc, 'metal', 0x7f8487);
    inclinado(x - 0.03, x + 0.03, 6.18, zc, 5.55, D - 0.2, 'metal', 0x7f8487);
  }
  // Translucent roof strips
  [3.1, 7.7, 12.3].forEach(x => {
    inclinado(x, x + 0.9, 5.56, G, 6.19, zc, 'liso', 0xd3dcdc);
    inclinado(x, x + 0.9, 6.19, zc, 5.56, D - 0.2, 'liso', 0xd3dcdc);
  });

  // ---- Continuous grey fascia
  const F = -0.15;
  caja(0, W, 4.35, 6.5, F, G + 0.15, 'liso', GRIS);
  caja(0, W, 6.44, 6.52, F - 0.04, G + 0.18, 'metal', 0xb4b8bc);
  caja(0, W, 4.3, 4.38, F - 0.03, G, 'metal', 0x8d9196);
  [1.25, 2.5, 3.75, 9.2, 10.35, 11.5, 12.65, 13.8, 14.95, 16.1].forEach(x =>
    pano('frente', x - 0.012, x + 0.012, 4.4, 6.43, F - 0.008, 'liso', JUNTA));

  // ---- Black columns, white reveal, entrance floor
  caja(0, 0.3, 0, 4.35, 0, G, 'liso', NEGRO);
  caja(8.0, 8.65, 0, 4.35, 0, G, 'liso', NEGRO);
  caja(16.08, W, 0, 4.35, -0.05, G, 'liso', NEGRO);
  caja(15.88, 16.08, 0, 4.35, 0.02, G, 'liso', BLANCO);
  caja(0.3, 8.0, 0, 0.12, 0.05, G, 'concreto', 0x85878a);
  caja(8.65, 15.88, 0, 0.09, 0.1, G, 'metal', 0xaab0b5);
  caja(8.65, 15.88, 0.09, 0.18, 0.5, G, 'metal', 0xb9bfc4);

  // ---- Right showroom glazing
  pano('frente', 8.65, 15.88, 0.18, 4.35, G - 0.01, 'liso', NEGRO);
  const op = { vidrio: VID, marco: 0x70767b, grosor: 0.04, saliente: 0.05 };
  [[8.65, 9.35], [9.35, 10.9], [10.9, 12.15], [12.15, 14.05], [14.05, 15.88]].forEach(q => {
    ventana('frente', q[0], q[1], 0.18, 3.08, G - 0.02, op);
    ventana('frente', q[0], q[1], 3.08, 4.32, G - 0.02, op);
  });
  // Frame and red pulls of the glass doors
  caja(12.12, 15.88, 0.18, 0.27, G - 0.1, G, 'metal', 0xc3c8cb);
  caja(12.12, 12.19, 0.18, 3.1, G - 0.1, G, 'metal', 0xc3c8cb);
  caja(13.87, 13.93, 0.85, 2.15, G - 0.14, G, 'metal', ROJO);
  caja(14.17, 14.23, 0.85, 2.15, G - 0.14, G, 'metal', ROJO);

  // ---- Left showroom glazing
  pano('frente', 0.3, 8.0, 0.12, 4.35, G - 0.01, 'liso', NEGRO);
  rejilla(0.3, 8.0, 0.12, 3.08, 5, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, G - 0.02, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.06 }));
  rejilla(0.3, 8.0, 3.08, 4.32, 5, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, G - 0.02, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.06 }));

  // ---- Nissan lettering in relief
  // zf: front of letter, zb: face the letter is mounted on
  function letrero(lista, y0, y1, t, zf, zb, col) {
    const h = y1 - y0, ym = (y0 + y1) / 2;
    const bar = (a, b, c, d) => caja(a, b, c, d, zf, zb, 'liso', col);
    const diag = (xa, ya, xb, yb, w) => {
      cuad([xa, ya, zf], [xa + w, ya, zf], [xb + w, yb, zf], [xb, yb, zf], 'liso', col);
      cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, zb], [xa, ya, zb], 'liso', col);
      cuad([xa + w, ya, zf], [xb + w, yb, zf], [xb + w, yb, zb], [xa + w, ya, zb], 'liso', col);
    };
    lista.forEach(l => {
      const c = l[0], a = l[1], b = l[2];
      if (c === 'I') bar(a, b, y0, y1);
      if (c === 'N') {
        bar(a, a + t, y0, y1);
        bar(b - t, b, y0, y1);
        diag(a, y1, b - t * 1.35, y0, t * 1.35);
      }
      if (c === 'S') {
        bar(a, b, y1 - t, y1);
        bar(a, b, ym - t / 2, ym + t / 2);
        bar(a, b, y0, y0 + t);
        bar(a, a + t, ym + t / 2, y1 - t);
        bar(b - t, b, y0 + t, ym - t / 2);
      }
      if (c === 'A') {
        const m = (a + b) / 2, w = t * 1.25;
        diag(a, y0, m - w / 2, y1, w);
        diag(b - w, y0, m - w / 2, y1, w);
        const k = 0.25 * (m - a);
        bar(a + k + w * 0.4, b - k - w * 0.4, y0 + h * 0.2, y0 + h * 0.2 + t * 0.85);
      }
    });
  }
  const NISSAN = [['N', 9.07, 10.03], ['I', 10.43, 10.62], ['S', 10.96, 11.88],
    ['S', 12.17, 13.12], ['A', 13.3, 14.56], ['N', 14.89, 15.87]];
  letrero(NISSAN, 5.0, 5.86, 0.18, F - 0.12, F, LETRA);

  // Older dealer sign on the left
  aviso('frente', 0.65, 3.95, 4.85, 5.95, F - 0.02, 'DINISSAN', { fondo: GRIS, tinta: 0x55585c });

  // ---- Projecting red cube with the emblem
  const R = -0.85;
  caja(5.0, 8.0, 3.75, 6.95, R, 0.6, 'liso', ROJO);
  const cx = 6.5, cy = 5.36, ro = 1.1, ri = 0.96, zl = R - 0.015;
  const arco = (g0, g1) => {
    const n = 24;
    for (let i = 0; i < n; i++) {
      const u = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const v = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      cuad([cx + ro * Math.cos(u), cy + ro * Math.sin(u), zl],
        [cx + ro * Math.cos(v), cy + ro * Math.sin(v), zl],
        [cx + ri * Math.cos(v), cy + ri * Math.sin(v), zl],
        [cx + ri * Math.cos(u), cy + ri * Math.sin(u), zl], 'liso', 0xf4f4f4);
    }
  };
  arco(20, 160);
  arco(200, 340);
  const e = 2.6 / 6.8;
  letrero(NISSAN.map(l => [l[0], 5.2 + (l[1] - 9.07) * e, 5.2 + (l[2] - 9.07) * e]),
    5.2, 5.52, 0.065, R - 0.04, R, 0xf4f4f4);

  // ---- Party walls: shallow structural pilaster lines
  for (let i = 0; i < 6; i++) {
    const z = 1.6 + i * 4.2;
    pano('izq', z, z + 0.3, 0, 6.3, -0.005 + 0.005, 'concreto', 0xa8a196);
    pano('der', z, z + 0.3, 0, 6.3, W, 'concreto', 0xa8a196);
  }

  // ---- Rear facade (inferred): high windows and service door
  rejilla(0.8, 15.7, 3.3, 4.6, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, D - 0.06, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.06 }),
    { margenX: 0.4, margenY: 0 });
  pano('fondo', 6.6, 9.9, 0, 2.9, D, 'metal', 0x7d8286);
  pano('fondo', 12.2, 13.2, 0, 2.2, D, 'metal', 0x4a4d51);
}

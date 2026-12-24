export const medidas = { ancho: 10.8, fondo: 24.2, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb58a62, BR2 = 0xbd8d60, BR3 = 0xa97d58, CON = 0xa3a29e, NEG = 0x1d1d1f;
  const CLARO = 0xb4b6b0, OSC = 0x2b3033, AZUL = 0xa7adb5;
  const S = [2.0, 4.75, 7.4, 10.05];       // floor / sill levels
  const T = [4.12, 6.82, 9.4, 11.98];      // window heads

  // ---------- Main body and lower rear volume ----------
  caja(0, 10.7, 0, 12.7, 1.8, 20.5, 'ladrillo', BR);
  caja(0, 10.7, 0, 3.4, 20.5, 24.0, 'ladrillo', BR3);
  techo(0.2, 10.5, 2.0, 20.3, 12.72, 'concreto', 0x85837e);
  techo(0.2, 10.5, 20.6, 23.8, 3.42, 'concreto', 0x8d8a84);
  // parapets
  caja(7.15, 10.25, 12.7, 13.05, 1.8, 2.05, 'ladrillo', BR2);
  caja(0, 0.2, 12.7, 13.05, 1.8, 20.5, 'ladrillo', BR);
  caja(10.5, 10.7, 12.7, 13.05, 1.8, 20.5, 'ladrillo', BR);
  caja(0.2, 10.5, 12.7, 13.05, 20.3, 20.5, 'ladrillo', BR);
  // rooftop stair volume and skylight
  caja(3.6, 6.8, 12.7, 14.6, 9, 13, 'ladrillo', BR3);
  techo(3.6, 6.8, 9, 13, 14.6, 'concreto', 0x85837e);
  pano('frente', 4.7, 5.6, 12.75, 14.5, 8.98, 'metal', 0x4a4a4a);
  caja(7.8, 9.4, 12.7, 13.0, 11, 13, 'metal', 0x77797a);
  techo(7.9, 9.3, 11.1, 12.9, 13.02, 'vidrio', 0x7f8f98);

  // ---------- Base and garage ----------
  caja(0, 0.4, 0, 2.0, 0.05, 1.8, 'ladrillo', BR);
  caja(4.2, 10.8, 0, 2.0, 0.05, 1.8, 'ladrillo', BR);
  caja(0.4, 4.2, 1.65, 2.0, 0.05, 1.8, 'ladrillo', BR2);
  caja(0.4, 4.2, 0, 1.65, 0.5, 1.8, 'liso', 0x1b1513);
  for (let i = 0; i < 27; i++) {
    const x = 0.44 + i * 0.1392;
    caja(x, x + 0.075, 0, 1.63, 0.4, 0.5, 'liso', 0x6b4030);
  }
  for (const y of [0.0, 0.8, 1.55]) caja(0.4, 4.2, y, y + 0.09, 0.36, 0.5, 'liso', 0x74402f);
  caja(0.95, 1.2, 1.12, 1.42, 0.34, 0.5, 'liso', 0xdedede);
  // brick wall over the garage door
  caja(0.72, 3.8, 1.65, 2.9, 0, 1.5, 'ladrillo', BR2);
  caja(0.72, 3.8, 2.8, 2.92, -0.02, 1.5, 'ladrillo', BR3);
  caja(2.3, 2.42, 1.93, 2.03, -0.1, 0, 'metal', 0x222222);
  // blue-grey rendered plinth and pale coping
  caja(7.15, 10.25, 0.45, 1.98, 0.01, 0.1, 'liso', AZUL);
  caja(4.2, 10.8, 0.33, 0.43, -0.06, 0.1, 'concreto', 0xc9cac9);
  caja(4.2, 10.8, 0, 0.33, -0.03, 0.1, 'ladrillo', BR3);

  // ---------- Faceted towers ----------
  function torre(pts, y0, y1, zb, color) {
    const n = pts.length;
    for (let i = 0; i < n - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', color[i]);
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y1, zb], [a[0], y1, zb], 'ladrillo', BR3);
    }
    const a = pts[0], b = pts[n - 1];
    cuad([a[0], y0, a[1]], [a[0], y0, zb], [a[0], y1, zb], [a[0], y1, a[1]], 'ladrillo', BR);
    cuad([b[0], y0, b[1]], [b[0], y0, zb], [b[0], y1, zb], [b[0], y1, b[1]], 'ladrillo', BR);
    cuad([a[0], y0, zb], [b[0], y0, zb], [b[0], y1, zb], [a[0], y1, zb], 'ladrillo', BR);
  }
  torre([[0, 0.9], [0.9, 0.2], [2.2, 1.0]], 1.9, 13.2, 2.4, [BR, BR2]);
  torre([[2.2, 1.0], [3.1, 0.1], [3.8, 0.1]], 1.9, 14.05, 3.2, [BR, BR2]);
  // downpipe in the fold between towers
  caja(2.17, 2.24, 2.9, 11.6, 0.9, 1.05, 'metal', 0xb59a8c);

  // Windows on the oblique left face
  function obl(t0, t1, y0, y1, o, mat, col) {
    const P = (t, y) => [0.9 * t - 0.614 * o, y, 0.9 - 0.7 * t - 0.789 * o];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  }
  for (let k = 0; k < 4; k++) {
    const y0 = S[k] + 0.03, y1 = T[k];
    obl(0.09, 0.86, y0, y1, 0.02, 'vidrio', k === 0 ? 0x57564c : CLARO);
    for (const t of [0.09, 0.45, 0.81]) obl(t, t + 0.05, y0, y1, 0.035, 'metal', NEG);
    obl(0.09, 0.86, y0, y0 + 0.06, 0.035, 'metal', NEG);
    obl(0.09, 0.86, y1 - 0.07, y1, 0.035, 'metal', NEG);
    if (k > 0) {
      obl(0.09, 0.86, y0 + 0.86, y0 + 0.9, 0.05, 'metal', NEG);
      for (let i = 0; i < 8; i++) obl(0.1 + i * 0.106, 0.115 + i * 0.106, y0, y0 + 0.88, 0.05, 'metal', NEG);
    }
  }

  // ---------- Central window bay ----------
  caja(3.8, 7.15, 2.0, 13.35, 0.45, 2.6, 'ladrillo', BR);
  caja(3.8, 3.87, 2.0, 13.35, 0.1, 0.45, 'ladrillo', BR);
  caja(6.6, 7.15, 2.0, 13.35, 0.1, 0.45, 'ladrillo', BR2);
  caja(6.55, 7.17, 2.0, 4.8, 0.02, 0.45, 'ladrillo', BR2);
  for (let k = 0; k < 4; k++) {
    const top = k < 3 ? S[k + 1] : 13.35;
    caja(3.87, 6.6, T[k], top, 0.1, 0.45, 'ladrillo', BR);
    // soldier courses above the head and below the next sill
    caja(3.8, 6.6, T[k], T[k] + 0.23, 0.075, 0.2, 'ladrillo', 0xc4905f);
    if (k < 3) caja(3.8, 6.6, top - 0.17, top, 0.075, 0.2, 'ladrillo', 0xb87f55);
    ventana('frente', 3.87, 6.6, S[k], T[k], 0.45,
      { vidrio: k === 0 ? OSC : k === 2 ? 0x3a3f42 : CLARO, marco: NEG, grosor: 0.07, nx: 4, ny: 1 });
    caja(5.2, 5.29, S[k], T[k], 0.36, 0.45, 'metal', NEG);
    if (k > 0) baranda('frente', 3.89, 6.58, S[k], 0.17, { alto: 0.88, color: NEG, cada: 0.14 });
  }
  // pale blinds in the upper part of the third-storey window
  for (let i = 0; i < 4; i++) {
    const x = 3.97 + i * 0.66;
    pano('frente', x, x + 0.54, 8.75, 9.3, 0.43, 'liso', 0x8f918e);
  }
  caja(3.8, 7.15, 13.2, 13.37, 0.07, 0.4, 'ladrillo', BR3);
  // blue security plaque on the pier
  caja(6.72, 7.0, 6.2, 6.45, 0.07, 0.12, 'liso', 0xe4e8ec);
  caja(6.77, 6.95, 6.28, 6.43, 0.055, 0.1, 'liso', 0x2f6fc0);

  // ---------- Right pier ----------
  caja(10.25, 10.8, 0, 14.1, 0, 1.8, 'ladrillo', BR2);
  caja(10.25, 10.7, 12.7, 14.1, 1.8, 4.2, 'ladrillo', BR);
  caja(10.25, 10.8, 13.95, 14.12, -0.02, 1.8, 'ladrillo', BR3);

  // ---------- Recessed balcony bay ----------
  for (let k = 0; k < 4; k++) {
    ventana('frente', 7.27, 10.05, S[k] + 0.03, T[k] + 0.05, 1.8,
      { vidrio: k === 0 ? OSC : k === 3 ? 0xc0c2bc : 0x9fa19a, marco: NEG, grosor: 0.07, nx: 4, ny: 1 });
    caja(8.6, 8.71, S[k], T[k] + 0.05, 1.7, 1.8, 'metal', NEG);
    pano('izq', 1.05, 1.75, S[k] + 0.05, T[k], 10.235, 'liso', 0xaaa9a5);
    if (k > 0) {
      caja(7.15, 10.25, S[k] - 0.5, S[k], 0.2, 1.8, 'concreto', CON);
      caja(7.15, 10.25, S[k] - 0.06, S[k] + 0.01, 0.16, 0.4, 'concreto', 0x8d8c88);
      baranda('frente', 7.18, 10.22, S[k], 0.27, { alto: 0.9, color: NEG, cada: 0.14 });
    }
  }
  caja(7.15, 10.25, 12.05, 12.28, 1.77, 1.85, 'ladrillo', 0xc4905f);
  caja(7.15, 10.25, 12.88, 13.07, 1.77, 2.05, 'ladrillo', BR3);
  // potted plants on the second-storey balcony
  const px = [7.42, 7.95, 9.1, 9.6, 10.03], ph = [0.85, 0.9, 1.1, 0.7, 0.4];
  for (let i = 0; i < 5; i++) {
    const x = px[i], y = S[1];
    caja(x - 0.12, x + 0.12, y, y + 0.24, 0.42, 0.66, 'liso', i === 4 ? 0x8a4c35 : 0x2a2b2c);
    for (let j = 0; j < 5; j++) {
      const b = x - 0.08 + j * 0.035, d = (j - 2) * 0.05, h = ph[i] * (0.75 + 0.25 * ((j * 3 + i) % 4) / 3);
      cuad([b, y + 0.2, 0.54], [b + 0.05, y + 0.2, 0.54], [b + d + 0.03, y + h, 0.52], [b + d, y + h, 0.52],
        'liso', j % 2 ? 0x71834d : 0x4c6338);
    }
  }

  // ---------- Ground-floor hedges and glass screens ----------
  const verdes = [0x26301f, 0x3d4a2c, 0x536040, 0x334026, 0x68734f];
  function seto(x0, x1) {
    caja(x0, x1, 2.0, 3.2, 0.14, 0.32, 'liso', 0x20281a);
    const nx = Math.round((x1 - x0) / 0.13), ny = 10;
    const w = (x1 - x0) / nx, h = 1.2 / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const r = (i * 7 + j * 11 + i * j * 3) % 5;
      const x = x0 + i * w, y = 2.0 + j * h, s = (i + j) % 2 ? 0.025 : 0;
      cuad([x + w * 0.5, y + 0.005, 0.13], [x + w * 0.96, y + h * 0.5 + s, 0.10],
        [x + w * 0.5, y + h * 0.98, 0.13], [x + w * 0.06, y + h * 0.4, 0.115], 'liso', verdes[r]);
    }
    caja(x0, x1, 2.0, 2.05, 0.07, 0.16, 'metal', NEG);
  }
  seto(3.88, 6.54);
  seto(7.18, 10.24);
  baranda('frente', 3.89, 6.54, 2.0, 0.345, { alto: 1.75, color: 0x55595a, vidrio: 0x6f7a7c });
  baranda('frente', 7.18, 10.23, 2.0, 0.36, { alto: 1.75, color: 0x55595a, vidrio: 0x6f7a7c });

  // ---------- Rear facade (inferred) ----------
  for (let k = 0; k < 4; k++) {
    const y0 = k === 0 ? 3.55 : S[k] + 0.1, y1 = k === 0 ? 4.35 : T[k];
    for (const x of [0.9, 4.1, 7.3]) {
      ventana('fondo', x, x + 2.4, y0, y1, 20.5, { vidrio: 0x8d979a, marco: NEG, nx: 3, ny: 1 });
      if (k > 0) baranda('fondo', x, x + 2.4, S[k], 20.62, { alto: 0.9, color: NEG, cada: 0.2 });
    }
    if (k > 0) caja(0.6, 10.1, S[k] - 0.22, S[k], 20.5, 20.75, 'concreto', CON);
  }
  ventana('fondo', 1.2, 4.2, 0.3, 2.6, 24.0, { vidrio: 0x77868c, marco: NEG, nx: 3, ny: 1 });
  ventana('fondo', 6.2, 9.2, 0.3, 2.6, 24.0, { vidrio: 0x77868c, marco: NEG, nx: 3, ny: 1 });

  // ---------- Party walls: floor bands ----------
  for (let k = 1; k < 4; k++) {
    pano('der', 1.9, 20.4, S[k] - 0.25, S[k], 10.715, 'concreto', CON);
    cuad([0.0, S[k] - 0.25, 2.5], [0.0, S[k] - 0.25, 20.4], [0.0, S[k], 20.4], [0.0, S[k], 2.5], 'concreto', CON);
  }
}

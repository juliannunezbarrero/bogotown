export const medidas = { ancho: 22.3, fondo: 11.3, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xcf7f30, NAR2 = 0xa9621f, GRIS = 0x5d6165, GRIS2 = 0x46494d;
  const OSC = 0x35363a, MARCO = 0x8d8a80, TEJA = 0x74726d;
  const VID = [0x8f999c, 0x59646a, 0xa3a9a8, 0x3f494e, 0x7b868a];
  const F = 2.6, SILL = 0.95, DIN = 2.45;
  const ry = z => 13.5 - 0.09 * z;   // single-pitch roof, falling to the back
  const M = 22.22;                   // mirror axis: x -> M - x
  const zO = 1.55, zB = 9.4, zC = 11.2;

  // ---------- main volumes ----------
  caja(0.22, 5.6, 0, 10.7, zO, zB, 'liso', NAR);
  caja(16.62, 22.0, 0, 10.7, zO, zB, 'liso', NAR);
  caja(5.6, 16.7, 0, 12.4, 1.6, zB, 'liso', GRIS);
  caja(5.75, 16.65, 0, 12.4, zB - 0.1, zC, 'liso', GRIS);

  // ---------- fifth floor, set back from both ends ----------
  for (const [a, b] of [[2.85, 5.65], [16.6, 19.37]]) {
    caja(a, b, 10.6, 12.4, 1.65, zB, 'liso', GRIS);
    caja(a, b, 10.6, ry(zO) - 0.01, zO, 1.75, 'liso', NAR);
    cuad([a, 12.4, zB], [b, 12.4, zB], [b, ry(zB), zB], [a, ry(zB), zB], 'liso', GRIS);
    inclinado(a, b, ry(zO), zO, ry(zB), zB, 'concreto', TEJA);
    pano('frente', a, b, ry(zO) - 0.13, ry(zO) - 0.01, zO - 0.015, 'liso', OSC);
  }
  for (const x of [2.85, 19.37]) {
    cuad([x, 12.4, 1.65], [x, 12.4, zB], [x, ry(zB), zB], [x, ry(1.65), 1.65], 'liso', GRIS);
  }
  // central roof and its back walls
  inclinado(5.6, 16.7, ry(1.28), 1.28, ry(zB), zB, 'concreto', TEJA);
  inclinado(5.75, 16.65, ry(zB), zB, ry(zC), zC, 'concreto', TEJA);
  cuad([5.75, 12.4, zC], [16.65, 12.4, zC], [16.65, ry(zC), zC], [5.75, ry(zC), zC], 'liso', GRIS);
  for (const x of [5.75, 16.65]) {
    cuad([x, 12.4, zB], [x, 12.4, zC], [x, ry(zC), zC], [x, ry(zB), zB], 'liso', GRIS);
  }
  cuad([5.6, ry(1.28), 1.28], [11.2, ry(0.05), 0.05], [16.7, ry(1.28), 1.28], [11.2, ry(1.28), 1.28], 'concreto', TEJA);

  // ---------- faceted grey centre ----------
  const xa = [5.6, 16.7];
  const pt = (h, t, y, off) => [xa[h] + (11.2 - xa[h]) * t, y, 1.28 - 1.23 * t + off];
  const q = (h, t0, t1, y0, y1, off, mat, col) =>
    cuad(pt(h, t0, y0, off), pt(h, t1, y0, off), pt(h, t1, y1, off), pt(h, t0, y1, off), mat, col);
  const REC = 0.16;
  const cortes = [0, 0.15, 0.27, 0.42, 0.57, 0.7, 0.85, 1];
  for (let h = 0; h < 2; h++) {
    // return wall towards the orange wing
    const x = xa[h];
    cuad([x, 0, 1.28 + REC], [x, 0, 1.65], [x, ry(1.65), 1.65], [x, ry(1.28 + REC), 1.28 + REC], 'liso', GRIS);
    // projecting spandrels
    for (let k = 0; k <= 5; k++) {
      const y0 = k === 0 ? 0 : (k - 1) * F + DIN;
      if (k < 5) {
        const y1 = k * F + SILL;
        q(h, 0, 1, y0, y1, 0, 'liso', GRIS);
        cuad(pt(h, 0, y1, 0), pt(h, 1, y1, 0), pt(h, 1, y1, REC), pt(h, 0, y1, REC), 'liso', GRIS);
        cuad(pt(h, 0, y0, 0), pt(h, 0, y0, REC), pt(h, 0, y1, REC), pt(h, 0, y1, 0), 'liso', GRIS);
        if (k > 0) q(h, 0, 1, y0 + 0.36, y0 + 0.39, -0.012, 'liso', GRIS2);
      } else {
        const t0 = ry(1.28), t1 = ry(0.05);
        cuad(pt(h, 0, y0, 0), pt(h, 1, y0, 0), pt(h, 1, t1, 0), pt(h, 0, t0, 0), 'liso', GRIS);
        cuad(pt(h, 0, y0, 0), pt(h, 0, y0, REC), pt(h, 0, ry(1.28 + REC), REC), pt(h, 0, t0, 0), 'liso', GRIS);
        cuad(pt(h, 0, t0 - 0.12, -0.015), pt(h, 1, t1 - 0.12, -0.015), pt(h, 1, t1, -0.015), pt(h, 0, t0, -0.015), 'liso', OSC);
      }
      if (k > 0) {
        cuad(pt(h, 0, y0, 0), pt(h, 1, y0, 0), pt(h, 1, y0, REC), pt(h, 0, y0, REC), 'liso', GRIS2);
      }
    }
    // central pier
    q(h, 0.95, 1, 0, 13.3, -0.005, 'liso', GRIS);
    cuad(pt(h, 0.95, 0, 0), pt(h, 0.95, 0, REC), pt(h, 0.95, 13.2, REC), pt(h, 0.95, 13.2, 0), 'liso', GRIS);
    // ribbon windows
    for (let f = 0; f < 5; f++) {
      const y0 = f * F + SILL, y1 = f * F + DIN, T = 0.95;
      for (let i = 0; i < 7; i++) {
        q(h, cortes[i] * T, cortes[i + 1] * T, y0, y1, REC, 'vidrio', VID[(i * 2 + f * 3 + h + (i * f) % 3) % 5]);
      }
      for (let i = 0; i <= 7; i++) {
        const c = Math.min(Math.max(cortes[i] * T, 0.007), T - 0.007);
        q(h, c - 0.006, c + 0.006, y0, y1, REC - 0.05, 'metal', MARCO);
      }
      q(h, 0, T, y0, y0 + 0.07, REC - 0.055, 'metal', MARCO);
      q(h, 0, T, y1 - 0.07, y1, REC - 0.055, 'metal', MARCO);
      if (f === 0) {
        for (let i = 1; i < 24; i++) {
          const c = T * i / 24;
          q(h, c - 0.0025, c + 0.0025, y0, y1, 0.05, 'metal', 0xb5b3ab);
        }
        q(h, 0, T, 1.68, 1.71, 0.045, 'metal', 0xb5b3ab);
      }
    }
  }

  // ---------- orange wings: front and back ----------
  for (let s = 0; s < 2; s++) {
    const R = (a, b) => s === 0 ? [a, b] : [M - b, M - a];
    const vent = (cara, a, b, f, p, nx, k) => {
      const [u, v] = R(a, b);
      ventana(cara, u, v, f * F + SILL, f * F + DIN, p, {vidrio: VID[k % 5], marco: MARCO, nx: nx, ny: 1});
    };
    for (let f = 0; f < 4; f++) {
      if (f % 2 === 0) {
        // almost continuous ribbon on floors 1 and 3
        vent('frente', 0.55, 2.95, f, zO, 4, f + s);
        vent('frente', 2.95, 5.45, f, zO, 4, f + s + 2);
      } else {
        vent('frente', 0.55, 2.85, f, zO, 3, f + s + 1);
        vent('frente', 3.07, 5.45, f, zO, 3, f + s + 4);
      }
      vent('fondo', 0.8, 2.6, f, zB, 3, f + s);
      vent('fondo', 3.3, 5.1, f, zB, 3, f + s + 2);
      const [u, v] = R(0.22, 5.6);
      const yj = f * F + DIN + 0.36;
      if (f < 3) {
        pano('frente', u, v, yj, yj + 0.03, zO - 0.012, 'liso', NAR2);
        pano('fondo', u, v, yj, yj + 0.03, zB + 0.012, 'liso', NAR2);
      }
    }
    vent('frente', 3.12, 5.45, 4, zO, 3, 2 + s);
    vent('fondo', 3.3, 5.1, 4, zB, 3, 1 + s);

    // terrace: floor, parapets, dark coping and railing
    const [t0, t1] = R(0.22, 2.85);
    techo(t0, t1, zO, zB, 10.715, 'concreto', 0x8b8780);
    caja(t0, t1, 10.65, 11.3, zO, zO + 0.18, 'liso', NAR);
    caja(t0, t1, 10.65, 11.3, zB - 0.18, zB, 'liso', NAR);
    const [l0, l1] = R(0.22, 0.4);
    caja(l0, l1, 10.65, 11.3, zO, zB, 'liso', NAR);
    const [c0, c1] = R(0.17, 2.85);
    caja(c0, c1, 11.3, 11.37, zO - 0.05, zO + 0.2, 'liso', OSC);
    caja(c0, c1, 11.3, 11.37, zB - 0.2, zB + 0.04, 'liso', OSC);
    const [d0, d1] = R(0.17, 0.42);
    caja(d0, d1, 11.3, 11.37, zO, zB, 'liso', OSC);
    const lado = s === 0 ? 'izq' : 'der';
    const px = s === 0 ? 0.31 : M - 0.31;
    baranda('frente', t0 + 0.08, t1 - 0.08, 11.37, zO + 0.1, {alto: 0.42, color: 0x4b4d50, cada: 0.3});
    baranda(lado, zO + 0.1, zB - 0.1, 11.37, px, {alto: 0.42, color: 0x4b4d50, cada: 0.35});
    // door and window opening onto the terrace
    const pb = s === 0 ? 2.85 : 19.37;
    ventana(lado, 4.6, 6.2, 10.75, 12.65, pb, {vidrio: VID[1], marco: MARCO, nx: 2, ny: 1});
    ventana(lado, 7.0, 8.4, 11.35, 12.6, pb, {vidrio: VID[0], marco: MARCO, nx: 2, ny: 1});

    // side wall: vertical grey strip with its window, and relief lines
    const [g0, g1] = R(0.08, 0.45);
    caja(g0, g1, 0, 11.6, 5.9, 7.6, 'liso', GRIS);
    const [e0, e1] = R(0.06, 0.47);
    caja(e0, e1, 11.6, 11.66, 5.87, 7.63, 'liso', OSC);
    ventana(lado, 6.05, 7.45, 2 * F + SILL, 2 * F + DIN, s === 0 ? 0.08 : M - 0.08,
      {vidrio: VID[1], marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
    const pw = s === 0 ? 0.205 : M - 0.205;
    pano(lado, 3.9, 5.9, 10.62, 10.7, pw, 'liso', NAR2);
    pano(lado, 5.78, 5.9, 0, 10.62, pw, 'liso', NAR2);
  }

  // ---------- rear of the central body (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const y0 = f * F + SILL, y1 = f * F + DIN;
    ventana('fondo', 6.2, 7.9, y0, y1, zC, {vidrio: VID[f % 5], marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 8.3, 9.7, y0, y1, zC, {vidrio: VID[(f + 2) % 5], marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 12.7, 14.1, y0, y1, zC, {vidrio: VID[(f + 3) % 5], marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 14.5, 16.2, y0, y1, zC, {vidrio: VID[(f + 1) % 5], marco: MARCO, nx: 3, ny: 1});
    if (f > 0) {
      ventana('fondo', 10.6, 11.8, y0 - 0.9, y1 - 0.9, zC, {vidrio: VID[1], marco: MARCO, nx: 2, ny: 2});
      pano('fondo', 5.75, 16.65, f * F + 0.2, f * F + 0.23, zC + 0.008, 'liso', GRIS2);
    }
  }
  ventana('fondo', 10.3, 12.1, 0.05, 2.3, zC, {vidrio: VID[3], marco: OSC, nx: 2, ny: 1});

  // ---------- grey chimney beside the right terrace ----------
  caja(19.3, 19.95, 10.6, 14.12, 3.2, 3.95, 'liso', GRIS);
  caja(19.26, 19.99, 14.12, 14.2, 3.16, 3.99, 'liso', OSC);
}

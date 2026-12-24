export const medidas = { ancho: 25.3, fondo: 21.9, alto: 13 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd8cfb4, ZOC = 0xa79f8c, TEJA = 0x8a644b, TEJA2 = 0xb48d6c;
  const MAD = 0x3d2e27, VID = 0x5d6f78, BLANCO = 0xe6e3da;

  const mas = (p, q, k) => [p[0] + q[0] * k, p[1] + q[1] * k, p[2] + q[2] * k];
  const dif = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
  const tri = (a, b, c, col) => {
    const m = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2];
    cuad(a, b, m, c, 'liso', col);
  };

  // Tiled roof slope: eave a->b, top edge d->c, with raised clay-tile rows
  const faldon = (a, b, c, d) => {
    cuad(a, b, c, d, 'liso', TEJA);
    const ab = dif(b, a), L = Math.sqrt(dot(ab, ab));
    const u = [ab[0] / L, ab[1] / L, ab[2] / L];
    const s1 = dot(dif(d, a), u), s2 = dot(dif(c, a), u);
    const v = mas(dif(d, a), u, -s1);
    const ini = Math.min(0, s1), fin = Math.max(L, s2);
    const n = Math.max(2, Math.round((fin - ini) / 0.42)), w = 0.12;
    for (let i = 0; i < n; i++) {
      const s = ini + (i + 0.5) * (fin - ini) / n;
      let f = 1, g = 0;
      if (s1 > 0.01) f = Math.min(f, s / s1);
      if (s2 < L - 0.01) f = Math.min(f, (L - s) / (L - s2));
      if (s > L) g = (s - L) / (s2 - L);
      if (s < 0) g = s / s1;
      if (f - g < 0.06) continue;
      const p = mas(mas(a, u, s), v, g), q = mas(mas(a, u, s), v, f);
      const pc = [p[0], p[1] + 0.08, p[2]], qc = [q[0], q[1] + 0.08, q[2]];
      cuad(mas(p, u, -w), pc, qc, mas(q, u, -w), 'liso', TEJA2);
      cuad(pc, mas(p, u, w), mas(q, u, w), qc, 'liso', TEJA2);
    }
    // eave fascia
    caja(Math.min(a[0], b[0]) - 0.03, Math.max(a[0], b[0]) + 0.03, a[1] - 0.14, a[1] + 0.01,
      Math.min(a[2], b[2]) - 0.03, Math.max(a[2], b[2]) + 0.03, 'liso', MAD);
  };

  const cuatroAguas = (x0, x1, z0, z1, y, yp) => {
    const w = x1 - x0, d = z1 - z0;
    const A = [x0, y, z0], B = [x1, y, z0], C = [x1, y, z1], D = [x0, y, z1];
    const h = Math.min(w, d) / 2 * 0.94;
    let r0, r1;
    if (w >= d) {
      const zc = (z0 + z1) / 2;
      r0 = [x0 + h, yp, zc]; r1 = [x1 - h, yp, zc];
      faldon(A, B, r1, r0);
      faldon(C, D, r0, r1);
      faldonTri(B, C, r1);
      faldonTri(D, A, r0);
      caja(r0[0], r1[0], yp - 0.08, yp + 0.12, zc - 0.12, zc + 0.12, 'liso', TEJA2);
    } else {
      const xc = (x0 + x1) / 2;
      r0 = [xc, yp, z0 + h]; r1 = [xc, yp, z1 - h];
      faldon(B, C, r1, r0);
      faldon(D, A, r0, r1);
      faldonTri(A, B, r0);
      faldonTri(C, D, r1);
      caja(xc - 0.12, xc + 0.12, yp - 0.08, yp + 0.12, r0[2], r1[2], 'liso', TEJA2);
    }
  };
  // triangular hip: a very short top edge keeps the quad valid
  function faldonTri(a, b, r) {
    const ab = dif(b, a), k = 0.01;
    faldon(a, b, mas(r, ab, k), mas(r, ab, -k));
  }

  const canes = (x0, x1, y, z0, z1) => {
    const n = Math.round((x1 - x0) / 0.55);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.05, x + 0.05, y - 0.13, y + 0.03, z0, z1, 'liso', MAD);
    }
  };
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MAD, grosor: 0.09, saliente: 0.08, nx: nx || 1, ny: ny || 1 });

  // ---------- VOLUMES ----------
  caja(17.6, 24.9, 0, 7.2, 0, 13.8, 'liso', MURO);     // right gabled wing
  caja(8.5, 17.6, 0, 7.65, 4.5, 13.8, 'liso', MURO);   // central body
  caja(0.7, 8.5, 0, 7.6, 8.4, 19, 'liso', MURO);       // left body
  caja(0.7, 7.3, 0, 7.6, 19, 21.2, 'liso', MURO);
  caja(7.3, 13.9, 0, 7.65, 13.8, 19, 'liso', MURO);    // rear body
  caja(2.3, 9.5, 7.5, 10.6, 11.5, 19, 'liso', MURO);   // upper floor
  caja(9.5, 13.9, 7.5, 10.2, 13, 19, 'liso', MURO);    // lower upper floor
  caja(16.1, 19.7, 7.1, 10.75, 6, 9.6, 'liso', MURO);  // small tower

  // plinths
  caja(17.55, 24.95, 0, 0.4, -0.05, 0.1, 'concreto', ZOC);
  caja(8.45, 17.6, 0, 0.4, 4.45, 4.6, 'concreto', ZOC);
  caja(0.65, 8.5, 0, 0.4, 8.35, 8.5, 'concreto', ZOC);
  caja(24.85, 24.95, 0, 0.4, 0, 13.8, 'concreto', ZOC);

  // ---------- RIGHT WING: GABLE ----------
  const XR = 20.9, YR = 9.5, m = 1.9 / 3.7;
  const yT = x => x < XR ? YR - (XR - x) * m : YR - (x - XR) * m;
  for (const z of [0, 13.8]) {
    cuad([17.6, 7.2, z], [XR, 7.2, z], [XR, YR, z], [17.6, yT(17.6), z], 'liso', MURO);
    cuad([XR, 7.2, z], [24.9, 7.2, z], [24.9, yT(24.9), z], [XR, YR, z], 'liso', MURO);
  }
  pano('izq', 0, 13.8, 7.2, yT(17.6), 17.6, 'liso', MURO);
  pano('der', 0, 13.8, 7.2, yT(24.9), 24.9, 'liso', MURO);
  faldon([17.2, 7.6, 14.15], [17.2, 7.6, -0.5], [XR, YR, -0.5], [XR, YR, 14.15]);
  faldon([25.25, yT(25.25), -0.5], [25.25, yT(25.25), 14.15], [XR, YR, 14.15], [XR, YR, -0.5]);
  caja(XR - 0.13, XR + 0.13, YR - 0.08, YR + 0.13, -0.5, 14.15, 'liso', TEJA2);
  // verge boards and projecting timber ends
  for (const z of [-0.5, 14.15]) {
    cuad([17.2, 7.45, z], [XR, YR - 0.15, z], [XR, YR + 0.03, z], [17.2, 7.63, z], 'liso', MAD);
    cuad([XR, YR - 0.15, z], [25.25, yT(25.25) - 0.15, z], [25.25, yT(25.25) + 0.03, z], [XR, YR + 0.03, z], 'liso', MAD);
  }
  for (let i = 0; i < 14; i++) {
    const x = 17.65 + i * 0.555;
    const y = yT(x) - 0.04;
    caja(x - 0.05, x + 0.05, y - 0.15, y, -0.47, 0.02, 'liso', MAD);
  }

  // ---------- CENTRAL ROOF ----------
  const YM = 9.3, ZM = 9.1, xv = XR - (YR - YM) / m;
  faldon([8.1, 7.6, 4.1], [17.2, 7.6, 4.1], [xv, YM, ZM], [12.1, YM, ZM]);
  faldon([17.2, 7.6, 14.1], [8.1, 7.6, 14.1], [12.1, YM, ZM], [xv, YM, ZM]);
  faldonTri([8.1, 7.6, 14.1], [8.1, 7.6, 4.1], [12.1, YM, ZM]);
  caja(12.1, xv, YM - 0.08, YM + 0.12, ZM - 0.12, ZM + 0.12, 'liso', TEJA2);
  canes(8.6, 17.1, 7.6, 4.12, 4.55);

  // ---------- LEFT LOWER ROOF ----------
  faldon([0.3, 7.6, 8.0], [8.1, 7.6, 8.0], [9.5, 9.1, 11.5], [2.3, 9.1, 11.5]);
  faldon([0.3, 7.6, 21.55], [0.3, 7.6, 8.0], [2.3, 9.1, 11.5], [2.3, 9.1, 19]);
  faldon([7.65, 7.6, 21.55], [0.3, 7.6, 21.55], [2.3, 9.1, 19], [7.65, 9.1, 19]);
  tri([8.1, 7.6, 8.0], [9.5, 7.6, 11.5], [9.5, 9.1, 11.5], MURO);
  tri([7.3, 7.6, 21.2], [7.3, 7.6, 19], [7.3, 9.1, 19], MURO);
  canes(0.8, 8.0, 7.6, 8.02, 8.45);

  // ---------- UPPER ROOFS ----------
  cuatroAguas(1.9, 9.9, 11.1, 19.35, 10.6, 11.95);
  canes(2.4, 9.4, 10.6, 11.12, 11.55);
  cuatroAguas(9.5, 14.25, 12.6, 19.35, 10.2, 11.3);
  canes(10.1, 13.8, 10.2, 12.62, 13.05);
  cuatroAguas(15.7, 20.1, 5.6, 10, 10.7, 11.9);
  canes(16.2, 19.6, 10.7, 5.62, 6.05);

  // white chimney between the two bodies
  caja(8.7, 9.7, 7.4, 10.3, 9.7, 10.6, 'liso', BLANCO);
  caja(8.6, 9.8, 10.3, 10.45, 9.6, 10.7, 'liso', TEJA);

  // roof antenna
  caja(6.48, 6.52, 11.6, 12.95, 15.2, 15.24, 'metal', 0x777777);
  caja(6.0, 7.0, 12.75, 12.79, 15.2, 15.24, 'metal', 0x777777);
  caja(6.2, 6.8, 12.5, 12.54, 15.2, 15.24, 'metal', 0x777777);

  // ---------- MAIN FACADE, TOP LEVEL ----------
  vent('frente', 18.9, 22.0, 5.8, 7.7, 0, 4, 1);
  caja(18.8, 22.1, 5.7, 5.8, -0.1, 0.02, 'liso', MAD);
  caja(24.05, 24.15, 0, yT(24.1) - 0.1, -0.1, 0.01, 'metal', MAD);

  vent('frente', 9.1, 12.4, 5.55, 7.35, 4.5, 5, 1);
  vent('frente', 12.7, 16.1, 5.55, 7.35, 4.5, 5, 1);
  vent('frente', 16.4, 17.4, 5.9, 7.35, 4.5, 2, 2);
  pano('frente', 12.42, 12.68, 5.55, 7.35, 4.46, 'liso', MAD);
  caja(9.0, 16.2, 5.45, 5.55, 4.4, 4.52, 'liso', MAD);

  vent('frente', 3.2, 6.8, 5.6, 7.3, 8.4, 5, 1);
  vent('frente', 1.2, 2.1, 5.9, 7.3, 8.4, 2, 2);

  vent('frente', 6.6, 8.7, 9.35, 10.35, 11.5, 3, 2);
  vent('frente', 11.0, 12.4, 9.1, 9.95, 13, 2, 1);
  vent('frente', 16.4, 17.0, 9.2, 10.35, 6, 1, 2);
  vent('izq', 7.2, 8.0, 9.6, 10.35, 16.1, 2, 1);

  // ---------- MAIN FACADE, LOWER LEVELS (behind the hedge) ----------
  vent('frente', 18.9, 22.0, 3.1, 4.7, 0, 4, 1);
  vent('frente', 18.9, 22.0, 0.8, 2.2, 0, 4, 1);
  vent('frente', 9.1, 12.4, 3.0, 4.6, 4.5, 5, 1);
  vent('frente', 12.7, 16.1, 3.0, 4.6, 4.5, 5, 1);
  vent('frente', 9.1, 12.4, 0.7, 2.2, 4.5, 5, 1);
  caja(13.7, 15.1, 0, 2.3, 4.4, 4.52, 'liso', MAD);
  caja(13.85, 14.95, 0.05, 2.15, 4.36, 4.42, 'liso', 0x5b4031);
  inclinado(13.3, 15.5, 2.5, 3.75, 2.85, 4.5, 'liso', TEJA2);
  caja(13.3, 15.5, 2.4, 2.5, 3.75, 4.52, 'liso', MAD);
  vent('frente', 3.2, 6.8, 3.0, 4.6, 8.4, 5, 1);
  vent('frente', 3.2, 6.8, 0.7, 2.2, 8.4, 5, 1);

  // ---------- SIDES ----------
  for (let k = 0; k < 3; k++) {
    const y0 = [0.9, 3.2, 5.7][k], y1 = y0 + 1.35;
    vent('der', 1.2, 2.4, y0, y1, 24.9, 2, 1);
    vent('der', 5.2, 7.2, y0, y1, 24.9, 3, 1);
    vent('der', 10.0, 12.0, y0, y1, 24.9, 3, 1);
    vent('izq', 1.2, 3.0, y0, y1, 17.6, 3, 1);
    vent('izq', 5.4, 7.2, y0, y1, 8.5, 3, 1);
    vent('izq', 10.0, 11.6, y0, y1, 0.7, 2, 1);
    vent('izq', 15.5, 17.1, y0, y1, 0.7, 2, 1);
    vent('der', 15.6, 17.4, y0, y1, 13.9, 3, 1);
    // back
    vent('fondo', 2.4, 5.4, y0, y1, 21.2, 4, 1);
    vent('fondo', 9.0, 11.8, y0, y1, 19, 4, 1);
    vent('fondo', 15.0, 16.8, y0, y1, 13.8, 3, 1);
    vent('fondo', 19.6, 22.4, y0, y1, 13.8, 4, 1);
  }
  vent('izq', 14.2, 16.0, 9.35, 10.35, 2.3, 3, 1);
  vent('fondo', 4.4, 6.4, 9.35, 10.35, 19, 3, 1);
  vent('fondo', 10.8, 12.6, 8.8, 9.9, 19, 3, 1);
  vent('der', 15.2, 16.8, 8.8, 9.9, 13.9, 2, 1);
}

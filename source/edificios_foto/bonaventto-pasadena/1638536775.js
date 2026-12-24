export const medidas = { ancho: 15.5, fondo: 9.1, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf0f0ec, BLANCO2 = 0xe4e4df, TEJA = 0xb0674c, TEJA2 = 0xc47c5e, TEJA3 = 0x9c563f;
  const NEGRO = 0x1d1f21, ZOCALO = 0x74483b, CORTINA = 0xb9beb8, VID = 0x55626a;

  // ---------- Massing ----------
  caja(2.5, 7.6, 0, 3.9, 0.1, 9.0, 'concreto', BLANCO);
  caja(7.6, 9.6, 0, 3.9, 1.1, 9.0, 'concreto', BLANCO);
  caja(7.6, 9.6, 2.7, 3.9, 0.1, 1.1, 'concreto', BLANCO);
  caja(9.6, 14.3, 0, 3.9, 0.1, 6.25, 'concreto', BLANCO);
  // asymmetric gable: high on the left, long slope down to the corner
  for (const z of [0.1, 9.0]) {
    cuad([2.5, 3.9, z], [14.3, 3.9, z], [8.9, 6.7, z], [2.5, 5.5, z], 'concreto', BLANCO);
  }
  pano('izq', 0.1, 9.0, 3.9, 5.5, 2.5, 'concreto', BLANCO);

  // tall rear volume
  caja(8.9, 15.2, 0, 5.9, 6.2, 9.05, 'concreto', BLANCO);
  for (const z of [6.2, 9.05]) {
    cuad([8.9, 5.9, z], [15.2, 5.9, z], [15.2, 5.92, z], [8.9, 6.9, z], 'concreto', BLANCO);
  }
  pano('izq', 6.2, 9.05, 5.9, 6.9, 8.9, 'concreto', BLANCO);

  // low set-back volume on the left
  caja(0.2, 2.5, 0, 4.0, 4.9, 9.0, 'concreto', BLANCO2);
  for (const z of [4.9, 9.0]) {
    cuad([0.2, 4.0, z], [2.5, 4.0, z], [2.5, 4.6, z], [0.2, 4.02, z], 'concreto', BLANCO2);
  }

  // ---------- Clay tile roofs ----------
  // (xa, ya) upper edge, (xb, yb) eave
  function ladera(xa, ya, xb, yb, z0, z1) {
    const t = 0.05, f = 0.13;
    cuad([xa, ya + t, z0], [xb, yb + t, z0], [xb, yb + t, z1], [xa, ya + t, z1], 'liso', TEJA3);
    for (const z of [z0, z1]) {
      cuad([xa, ya - f + t, z], [xb, yb - f + t, z], [xb, yb + t, z], [xa, ya + t, z], 'liso', TEJA);
    }
    cuad([xb, yb - f + t, z0], [xb, yb - f + t, z1], [xb, yb + t, z1], [xb, yb + t, z0], 'liso', TEJA3);
    const n = Math.max(2, Math.round((z1 - z0) / 0.27));
    const d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const zc = z0 + (i + 0.5) * d, w = d * 0.42;
      const c = i % 3 === 0 ? TEJA2 : (i % 3 === 1 ? TEJA : 0xba7054);
      cuad([xa, ya + t, zc - w], [xb, yb + t, zc - w], [xb, yb + t + 0.09, zc], [xa, ya + t + 0.09, zc], 'liso', c);
      cuad([xa, ya + t + 0.09, zc], [xb, yb + t + 0.09, zc], [xb, yb + t, zc + w], [xa, ya + t, zc + w], 'liso', c);
      const s = xb > xa ? 1 : -1;
      const e0 = Math.min(xb, xb - s * 0.12), e1 = Math.max(xb, xb - s * 0.12);
      caja(e0, e1, yb - 0.03, yb + t + 0.07, zc - w * 0.75, zc + w * 0.75, 'liso', c);
    }
  }
  ladera(8.9, 6.7, 14.75, 3.667, -0.12, 6.2);
  ladera(8.9, 6.7, 2.35, 5.47, -0.12, 9.1);
  ladera(8.85, 6.91, 15.38, 5.87, 6.05, 9.1);
  ladera(2.5, 4.6, 0.08, 3.99, 4.8, 9.1);
  caja(8.78, 9.02, 6.66, 6.87, -0.12, 6.1, 'liso', TEJA2);

  // ---------- Plinth ----------
  caja(2.5, 7.6, 0, 0.35, 0.04, 0.12, 'liso', ZOCALO);
  caja(9.6, 14.36, 0, 0.35, 0.04, 0.12, 'liso', ZOCALO);
  caja(14.28, 14.36, 0, 0.35, 0.04, 6.2, 'liso', ZOCALO);
  caja(15.18, 15.25, 0, 0.35, 6.2, 9.05, 'liso', ZOCALO);

  // ---------- Black iron window grilles ----------
  function reja(cara, a0, a1, y0, y1, p, paso, sale) {
    const b = 0.013;
    const barra = (u0, u1, v0, v1, s0, s1) => {
      if (cara === 'frente') caja(u0, u1, v0, v1, p - s1, p - s0, 'metal', NEGRO);
      else caja(p + s0, p + s1, v0, v1, u0, u1, 'metal', NEGRO);
    };
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 0; i <= n; i++) {
      const u = a0 + (a1 - a0) * i / n;
      barra(u - b, u + b, y0, y1, sale - 0.025, sale);
    }
    for (const y of [y0 + 0.08, y0 + 0.42, y1 - 0.12]) {
      barra(a0, a1, y - 0.018, y + 0.018, sale - 0.03, sale + 0.005);
      barra(a0 - b, a0 + b, y - 0.018, y + 0.018, 0, sale);
      barra(a1 - b, a1 + b, y - 0.018, y + 0.018, 0, sale);
    }
  }

  // ---------- Main facade ----------
  // upper left window
  ventana('frente', 3.2, 5.0, 3.8, 5.2, 0.1, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  reja('frente', 3.15, 5.05, 3.72, 5.28, 0.1, 0.17, 0.13);

  // upper window with solid white balcony box over the entrance
  ventana('frente', 7.75, 9.5, 3.98, 5.25, 0.1, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  caja(7.4, 9.8, 2.85, 3.92, -0.32, 0.1, 'concreto', BLANCO);
  caja(7.36, 9.84, 3.88, 3.95, -0.36, 0.1, 'liso', BLANCO2);
  reja('frente', 7.6, 9.65, 3.93, 5.32, 0.1, 0.16, 0.26);

  // recessed entrance
  caja(7.6, 9.6, 0, 0.14, 0.45, 1.1, 'concreto', 0x9a958c);
  caja(7.75, 9.45, 0.14, 2.55, 1.02, 1.1, 'metal', 0x2b2826);
  ventana('frente', 7.85, 8.35, 0.9, 2.4, 1.02, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04});
  caja(8.5, 9.35, 0.18, 2.45, 0.98, 1.03, 'liso', 0x4a3529);
  caja(9.2, 9.26, 1.05, 1.25, 0.93, 0.99, 'metal', 0xa89a70);
  reja('frente', 7.72, 9.48, 0.14, 2.6, 1.02, 0.15, 0.2);

  // corner window (front part)
  ventana('frente', 12.85, 14.1, 1.4, 3.35, 0.1, {vidrio: CORTINA, marco: NEGRO, nx: 2, ny: 1});
  reja('frente', 12.8, 14.2, 1.25, 3.5, 0.1, 0.15, 0.17);

  // ---------- Right facade (side street) ----------
  // large picture window: pale curtains behind, dark divisions
  ventana('der', 0.4, 3.6, 1.4, 3.35, 14.3, {vidrio: CORTINA, marco: NEGRO, nx: 2, ny: 1});
  ventana('der', 3.6, 4.2, 1.4, 3.35, 14.3, {vidrio: VID, marco: NEGRO, nx: 1, ny: 3});
  ventana('der', 4.2, 5.0, 1.4, 3.35, 14.3, {vidrio: CORTINA, marco: NEGRO});
  ventana('der', 5.0, 5.6, 1.4, 3.35, 14.3, {vidrio: VID, marco: NEGRO, nx: 1, ny: 3});
  caja(14.3, 14.42, 1.26, 1.37, 0.3, 5.7, 'concreto', BLANCO2);
  reja('der', 0.3, 5.7, 1.3, 3.5, 14.3, 0.15, 0.2);
  // outward curved foot of the grille, simplified as a second lower rail
  caja(14.3, 14.56, 1.3, 1.34, 0.3, 5.7, 'metal', NEGRO);
  // ornamental diamonds
  for (const z of [1.2, 2.8, 4.6]) {
    for (const y of [2.25, 2.55]) {
      cuad([14.51, y - 0.15, z], [14.51, y, z + 0.1], [14.51, y + 0.15, z], [14.51, y, z - 0.1], 'metal', NEGRO);
    }
  }

  // white downpipe on the return of the tall volume
  caja(14.82, 14.94, 0, 5.8, 6.08, 6.2, 'liso', 0xf7f7f4);
  caja(14.78, 14.98, 5.6, 5.85, 6.06, 6.2, 'liso', 0xf7f7f4);
  caja(14.3, 14.84, 3.2, 3.31, 6.09, 6.2, 'liso', 0xf7f7f4);

  // two storeys of windows on the tall rear volume
  for (const y of [0.9, 3.5]) {
    ventana('der', 6.9, 8.4, y, y + 1.55, 15.2, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
    reja('der', 6.83, 8.47, y - 0.1, y + 1.65, 15.2, 0.16, 0.16);
  }

  // ---------- Left set-back volume ----------
  caja(0.5, 1.4, 0, 2.2, 4.84, 4.92, 'metal', NEGRO);
  ventana('frente', 1.6, 2.3, 1.1, 2.2, 4.9, {vidrio: VID, marco: NEGRO});
  ventana('frente', 0.75, 2.0, 2.75, 3.75, 4.9, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});

  // ---------- Back (inferred) ----------
  ventana('fondo', 3.6, 5.0, 3.6, 4.8, 9.0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 6.2, 7.6, 3.6, 4.8, 9.0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 3.6, 5.0, 1.0, 2.2, 9.0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 11.2, 12.6, 3.6, 4.8, 9.05, {vidrio: VID, marco: NEGRO, saliente: 0.04, nx: 2, ny: 1});
}

export const medidas = { ancho: 10.0, fondo: 31.5, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e1dc, BLANCO2 = 0xd3d2cc, ZOCALO = 0xa9a8a2, GRIS = 0x8f8d87;
  const OSCURO = 0x34383b, VIDRIO = 0x3d4a50, REJA = 0xeeeeea, TEJA = 0xa8623f, TEJA2 = 0x8a4c31;

  // ---------- Main two-storey house, set back behind the patio ----------
  const zF = 7.9, zB = 19.0, xL = 3.1, xR = 10.0, yE = 6.7, yC = 7.9, zC = 13.4;
  caja(xL, xR, 0, yE, zF, zB, 'liso', BLANCO);

  // Left block, slightly further back and lower
  caja(0, xL, 0, 6.1, 8.95, zB, 'liso', BLANCO2);
  caja(0, xL, 6.1, 6.25, 8.95, 9.15, 'concreto', GRIS);
  caja(0, 0.15, 6.1, 6.25, 9.15, zB, 'concreto', GRIS);
  techo(0.15, xL, 9.15, zB, 6.12, 'concreto', 0x85837d);

  // Rear wing
  caja(0, 3.4, 0, 3.3, zB, 31.4, 'liso', BLANCO2);
  caja(0, 3.4, 3.3, 3.45, 31.2, 31.4, 'concreto', GRIS);
  caja(3.25, 3.4, 3.3, 3.45, zB, 31.2, 'concreto', GRIS);
  caja(0, 0.15, 3.3, 3.45, zB, 31.2, 'concreto', GRIS);
  techo(0.15, 3.25, zB, 31.2, 3.32, 'concreto', 0x85837d);

  // ---------- Fibre-cement gabled roof with weathered sheets ----------
  const tonos = [0x8d8a83, 0x7d7a74, 0x99958c, 0x858078, 0x757069];
  const n = 10, w = (xR - xL) / n;
  for (let i = 0; i < n; i++) {
    const a = xL + i * w, b = a + w;
    inclinado(a, b, yE + 0.04, zF - 0.4, yC, zC, 'concreto', tonos[(i * 3) % 5]);
    inclinado(a, b, yC, zC, yE + 0.04, zB, 'concreto', tonos[(i * 2 + 1) % 5]);
  }
  caja(xL, xR, yC - 0.06, yC + 0.05, zC - 0.15, zC + 0.15, 'concreto', 0x6e6a64);
  caja(xL, xR, yE - 0.1, yE + 0.04, zF - 0.4, zF, 'liso', 0xb9b6ae);
  for (const x of [xL + 0.01, xR - 0.01]) {
    cuad([x, yE, zF], [x, yC, zC], [x, yE, zB], [x, yE, zC], 'liso', BLANCO2);
  }

  // Water tank on the left block
  caja(1.5, 2.7, 6.1, 6.3, 10.2, 11.4, 'concreto', GRIS);
  caja(1.6, 2.6, 6.3, 7.25, 10.45, 11.15, 'liso', 0x23262a);
  caja(1.75, 2.45, 6.3, 7.25, 10.3, 11.3, 'liso', 0x23262a);
  caja(1.85, 2.35, 7.25, 7.37, 10.55, 11.05, 'liso', 0x1b1d20);

  // ---------- Upper-floor windows, main facade ----------
  ventana('frente', 3.45, 7.25, 4.75, 6.35, zF, {vidrio: VIDRIO, marco: OSCURO, nx: 4, ny: 1, grosor: 0.08});
  ventana('frente', 7.95, 9.75, 4.75, 6.35, zF, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1, grosor: 0.08});
  caja(3.35, 7.35, 4.62, 4.74, zF - 0.12, zF, 'concreto', 0xbdbbb4);
  caja(7.85, 9.85, 4.62, 4.74, zF - 0.12, zF, 'concreto', 0xbdbbb4);
  ventana('frente', 1.1, 2.7, 4.5, 5.6, 8.95, {vidrio: 0x2c3438, marco: OSCURO, nx: 2});
  caja(1.0, 2.8, 4.38, 4.49, 8.85, 8.95, 'concreto', 0xbdbbb4);

  // Ground floor inside the patio
  ventana('frente', 4.9, 6.7, 0.9, 2.3, zF, {vidrio: VIDRIO, marco: REJA, nx: 3});
  caja(3.6, 4.5, 0, 2.2, zF - 0.05, zF, 'liso', 0x6b4a35);
  ventana('frente', 0.8, 2.3, 0.9, 2.2, 8.95, {vidrio: VIDRIO, marco: REJA, nx: 2});

  // ---------- Front right volume, reaching the sidewalk ----------
  caja(7.1, 10, 0, 3.6, 0, zF, 'liso', BLANCO);
  caja(7.1, 10, 3.6, 3.78, 0, 0.2, 'liso', BLANCO2);
  caja(7.1, 7.25, 3.6, 3.78, 0.2, zF, 'liso', BLANCO2);
  caja(9.85, 10, 3.6, 3.78, 0.2, zF, 'liso', BLANCO2);
  techo(7.25, 9.85, 0.2, zF, 3.62, 'concreto', 0x8b8881);
  caja(7.1, 10, 0, 0.35, -0.03, 0, 'concreto', ZOCALO);

  // ---------- Patio: floor, side wall and street wall ----------
  caja(0, 7.1, 0, 0.05, 0.25, 8.95, 'concreto', 0x8c8a85);
  caja(0, 0.15, 0, 3.0, 0.25, 8.95, 'liso', BLANCO2);
  caja(0, 2.5, 0, 3.15, 0, 0.25, 'liso', BLANCO);
  caja(0, 2.5, 3.15, 3.23, -0.03, 0.28, 'concreto', 0xb5b3ac);
  caja(0, 2.5, 0, 0.35, -0.03, 0, 'concreto', ZOCALO);
  caja(2.5, 2.7, 0, 2.6, 0, 0.25, 'liso', BLANCO);
  caja(6.9, 7.1, 0, 2.6, 0, 0.25, 'liso', BLANCO);
  caja(2.5, 7.1, 2.6, 4.25, 0, 0.25, 'liso', BLANCO);

  // ---------- White barred gate: two leaves and a central door ----------
  const hojas = [[2.7, 4.3], [4.3, 5.3], [5.3, 6.9]];
  hojas.forEach(([a, b], k) => {
    const z0 = 0.08, z1 = 0.15;
    caja(a, a + 0.08, 0, 2.6, z0, z1, 'metal', REJA);
    caja(b - 0.08, b, 0, 2.6, z0, z1, 'metal', REJA);
    caja(a + 0.08, b - 0.08, 2.48, 2.6, z0, z1, 'metal', REJA);
    caja(a + 0.08, b - 0.08, 0.05, 0.3, z0, z1, 'metal', REJA);
    caja(a + 0.08, b - 0.08, 1.25, 1.37, z0, z1, 'metal', REJA);
    const m = k === 1 ? 5 : 9, s = (b - a - 0.16) / (m + 1);
    for (let i = 1; i <= m; i++) {
      const c = a + 0.08 + i * s;
      caja(c - 0.03, c + 0.03, 0.3, 2.48, z0 + 0.015, z1 - 0.015, 'metal', REJA);
    }
  });
  caja(5.08, 5.2, 1.05, 1.22, 0.04, 0.08, 'metal', 0x55585a);

  // ---------- Clay-tile canopy over the gate ----------
  const t0 = 2.4, t1 = 7.1, nt = 24, tw = (t1 - t0) / nt;
  caja(t0, t1, 2.72, 2.82, -0.55, 0, 'liso', 0xc9c5bb);
  for (let i = 0; i < nt; i++) {
    const a = t0 + i * tw;
    inclinado(a, a + tw, 2.88, -0.6, 3.36, 0, 'liso', i % 2 ? TEJA2 : TEJA);
    caja(a, a + tw, i % 2 ? 2.8 : 2.76, 2.88, -0.6, -0.54, 'liso', i % 2 ? TEJA2 : TEJA);
  }
  for (const x of [t0, t1]) {
    cuad([x, 2.8, -0.58], [x, 2.88, -0.58], [x, 3.36, 0], [x, 2.8, 0], 'liso', TEJA2);
  }

  // Rental sign above the canopy
  caja(3.0, 6.4, 3.42, 4.18, -0.04, 0, 'liso', 0xf1f1ee);
  aviso('frente', 3.05, 6.35, 3.8, 4.15, -0.05, 'ARRIENDO', {fondo: 0xf1f1ee, tinta: 0x2450a0});
  aviso('frente', 3.05, 6.35, 3.45, 3.8, -0.05, '313 397 7191', {fondo: 0xf1f1ee, tinta: 0x2450a0});

  // ---------- Back and rear courtyard (inferred) ----------
  rejilla(3.7, 9.8, 3.9, 5.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.3, y1 - 0.2, zB, {vidrio: VIDRIO, marco: 0xc8c8c4, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
  ventana('fondo', 6.4, 9.2, 0.9, 2.3, zB, {vidrio: VIDRIO, marco: 0xc8c8c4, nx: 3});
  caja(4.4, 5.4, 0, 2.2, zB, zB + 0.05, 'metal', 0x9a9c9a);
  for (let i = 0; i < 3; i++) {
    const z = 20.6 + i * 3.6;
    ventana('der', z, z + 1.6, 1.0, 2.3, 3.4, {vidrio: VIDRIO, marco: 0xc8c8c4, nx: 2});
  }
  ventana('fondo', 0.9, 2.5, 1.0, 2.3, 31.4, {vidrio: VIDRIO, marco: 0xc8c8c4, nx: 2, saliente: 0.05});
}

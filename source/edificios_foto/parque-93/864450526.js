export const medidas = { ancho: 11, fondo: 21, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c775c, BR2 = 0x866249, BR3 = 0xa9866a, NEG = 0x1d1c1c, VID = 0x2b343a;
  const VERDE = 0x2f6b3f, CREMA = 0xf0efe6, BEIGE = 0xa8946c;
  const H = 6.8, L = 2, R = 10.98, B = 20.8;

  // ---------- main brick volume ----------
  caja(L + 0.2, R, 0, H, 0.25, B, 'ladrillo', BR);
  techo(L, R, 0, B, H + 0.01, 'concreto', 0x77726a);

  // ---------- front brick skin, with real recesses ----------
  const f = (a, b, y0, y1) => caja(a, b, y0, y1, 0, 0.25, 'ladrillo', BR);
  f(L, 2.75, 0, H);
  f(2.75, 3.6, 5.2, H);
  f(3.6, 4.15, 0, H);
  f(4.15, 5.05, 2.7, 3.35);
  f(4.15, 5.05, 5.2, H);
  f(5.05, 6.4, 0, H);
  f(6.4, 7.05, 2.5, H);
  f(7.05, 7.58, 0, H);
  f(7.58, 8.2, 2.5, H);
  f(8.2, 8.85, 0, H);
  f(8.85, 9.5, 2.5, H);
  f(9.5, 10.25, 0, H);
  f(10.25, 10.65, 0, 1.25);
  f(10.25, 10.65, 5.4, H);
  f(10.65, R, 0, H);

  const op = (nx, ny) => ({ vidrio: VID, marco: NEG, nx: nx, ny: ny, grosor: 0.06 });
  // tall bay on the left
  ventana('frente', 2.75, 3.6, 0.05, 2.75, 0.25, op(2, 3));
  caja(2.75, 3.6, 2.75, 2.95, 0.12, 0.25, 'metal', NEG);
  ventana('frente', 2.75, 3.6, 2.95, 5.2, 0.25, op(3, 6));
  // entrance and window above it
  ventana('frente', 4.15, 5.05, 0.05, 2.7, 0.25, op(2, 3));
  ventana('frente', 4.15, 5.05, 3.35, 5.2, 0.25, op(3, 5));
  // three glazed doors with brick surrounds
  const puertas = [[6.4, 7.05], [7.58, 8.2], [8.85, 9.5]];
  for (const [a, b] of puertas) {
    ventana('frente', a, b, 0.03, 2.5, 0.25, op(3, 6));
    caja(a - 0.14, b + 0.14, 2.5, 2.68, -0.05, 0, 'ladrillo', BR3);
    caja(a - 0.14, a, 0, 2.5, -0.03, 0, 'ladrillo', BR2);
    caja(b, b + 0.14, 0, 2.5, -0.03, 0, 'ladrillo', BR2);
  }
  // narrow tall slit on the right
  ventana('frente', 10.25, 10.65, 1.25, 5.4, 0.25, op(2, 11));
  caja(10.2, 10.7, 1.15, 1.25, -0.04, 0, 'ladrillo', BR2);

  // conduit with small lamps
  caja(5.1, 10.2, 3.35, 3.4, -0.05, 0, 'metal', 0x2a2725);
  for (let i = 0; i < 5; i++) {
    const x = 5.5 + i * 1.1;
    caja(x, x + 0.08, 3.29, 3.46, -0.1, 0, 'metal', NEG);
  }
  caja(5.55, 5.75, 2.75, 2.84, -0.03, 0, 'metal', NEG);
  caja(3.82, 3.96, 6.0, 6.22, -0.12, 0, 'metal', NEG);

  // green signs
  const arbol = (x, y, z, s, c) => {
    pano('frente', x - 0.03 * s, x + 0.03 * s, y, y + 0.3 * s, z, 'liso', c);
    pano('frente', x - 0.26 * s, x + 0.26 * s, y + 0.27 * s, y + 0.36 * s, z, 'liso', c);
    pano('frente', x - 0.33 * s, x + 0.33 * s, y + 0.4 * s, y + 0.48 * s, z, 'liso', c);
    pano('frente', x - 0.2 * s, x + 0.2 * s, y + 0.52 * s, y + 0.6 * s, z, 'liso', c);
  };
  caja(2.5, 5.2, 5.2, 5.92, -0.1, 0, 'liso', VERDE);
  aviso('frente', 2.55, 5.15, 5.46, 5.9, -0.115, 'SALA DE NEGOCIOS', { fondo: VERDE, tinta: CREMA });
  arbol(3.85, 5.23, -0.12, 0.38, 0x9fb545);
  caja(3.98, 5.12, 2.72, 3.22, -0.1, 0, 'liso', VERDE);
  aviso('frente', 4.02, 5.08, 2.92, 3.2, -0.115, 'INGRESO', { fondo: VERDE, tinta: CREMA });
  arbol(4.55, 2.74, -0.12, 0.28, 0x9fb545);

  // ---------- left side skin, with recessed windows ----------
  const vanos = [
    [1.4, 2.6, 0.1, 5.4, 3, 11], [4.2, 4.7, 1.1, 5.4, 2, 9],
    [5.6, 6.1, 1.1, 5.4, 2, 9], [7.0, 7.5, 1.1, 5.4, 2, 9],
    [10.4, 10.8, 2.4, 4.6, 2, 5], [11.7, 12.1, 2.4, 4.6, 2, 5],
    [15.0, 15.8, 2.4, 4.4, 2, 4], [18.0, 18.8, 2.4, 4.4, 2, 4]
  ];
  let zc = 0.25;
  for (const [a, b, y0, y1, nx, ny] of vanos) {
    caja(L, L + 0.2, 0, H, zc, a, 'ladrillo', BR);
    caja(L, L + 0.2, 0, y0, a, b, 'ladrillo', BR);
    caja(L, L + 0.2, y1, H, a, b, 'ladrillo', BR);
    ventana('izq', a, b, y0, y1, L + 0.2, op(nx, ny));
    zc = b;
  }
  caja(L, L + 0.2, 0, H, zc, B, 'ladrillo', BR);

  // ---------- parapet / brick cornice ----------
  caja(L, R, H - 0.16, H - 0.06, -0.04, 0, 'ladrillo', BR2);
  caja(L, R, H - 0.06, H + 0.16, -0.08, 0.25, 'ladrillo', BR2);
  caja(L, L + 0.25, H, H + 0.16, 0.25, B, 'ladrillo', BR2);
  caja(R - 0.2, R, H, H + 0.16, 0.25, B, 'ladrillo', BR2);
  caja(L + 0.25, R - 0.2, H, H + 0.16, B - 0.2, B, 'ladrillo', BR2);

  // ---------- right side: blue and white painted strip ----------
  const W = 2.5, HS = 5.6, N = 6;
  pano('der', 0.02, W, 0, HS, 10.988, 'liso', 0xe6eaee);
  const cl = v => Math.max(0, Math.min(HS, v));
  for (let k = 0; k < 10; k++) {
    const c = 0.2 + k * 0.84;
    for (let i = 0; i < N; i++) {
      const za = 0.02 + (W - 0.02) * i / N, zb = 0.02 + (W - 0.02) * (i + 1) / N;
      const a0 = cl(c - za), a1 = cl(c + 0.42 - za), b0 = cl(c - zb), b1 = cl(c + 0.42 - zb);
      if (a1 - a0 < 0.02 || b1 - b0 < 0.02) continue;
      cuad([10.996, a0, za], [10.996, b0, zb], [10.996, b1, zb], [10.996, a1, za], 'liso', 0x4b86cf);
    }
  }

  // ---------- roof terrace: rear enclosed room ----------
  const ZR = 12, YB = 8.8, YA = 9.12, XM = 4.7;
  caja(2.6, R - 0.05, H, YB, ZR, B - 0.05, 'liso', 0x34322f);
  rejilla(12.3, 20.4, H + 0.3, YB - 0.2, 6, 1, (a, b, y0, y1) => {
    ventana('izq', a, b, y0, y1, 2.6, op(2, 3));
  }, { margenX: 0.08, margenY: 0 });
  rejilla(3, 10.6, H + 0.3, YB - 0.2, 5, 1, (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, ZR, op(2, 2));
  }, { margenX: 0.08, margenY: 0 });

  // canopy posts and beams
  for (const z of [0.3, 4.2, 8.1, 11.8]) {
    for (const x of [2.06, XM, 7.8, 10.8]) {
      const top = x < XM ? YB : YA;
      caja(x, x + 0.14, H, top, z, z + 0.14, 'metal', NEG);
    }
    caja(L, XM + 0.1, YB - 0.18, YB, z, z + 0.12, 'metal', NEG);
    caja(XM, R, YA - 0.2, YA, z, z + 0.12, 'metal', NEG);
  }
  // diagonal braces on the front frame
  const riostra = (xa, ya, xb, yb, z) =>
    cuad([xa, ya, z], [xa + 0.13, ya, z], [xb + 0.13, yb, z], [xb, yb, z], 'metal', NEG);
  riostra(7.9, YA - 0.1, 8.7, H, 4.2);
  riostra(4.8, YA - 0.1, 5.6, H, 4.2);
  riostra(3.9, YB - 0.1, 3.1, H, 4.2);
  // roof sheets: lower left part and higher right part
  const cubierta = (x0, x1, y) => {
    caja(x0, x1, y, y + 0.14, 0, B, 'metal', 0x2a2826);
    techo(x0, x1, 0, B, y + 0.15, 'metal', 0x92958f);
    cuad([x0, y - 0.01, 0], [x1, y - 0.01, 0], [x1, y - 0.01, ZR], [x0, y - 0.01, ZR], 'liso', 0x8a857a);
    // purlins seen from below
    for (let z = 1.2; z < ZR; z += 1.0) caja(x0, x1, y - 0.07, y, z, z + 0.06, 'metal', NEG);
    const n = Math.round((x1 - x0) / 0.9);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      cuad([x, y - 0.08, 0], [x + 0.07, y - 0.08, 0], [x + 0.07, y - 0.08, ZR], [x, y - 0.08, ZR], 'metal', NEG);
    }
  };
  cubierta(L, XM, YB);
  cubierta(XM, R, YA);
  caja(XM, R, YB, YA, ZR, B, 'metal', 0x34322f);
  // front fascias with a pale sheet edge
  caja(L, XM, YB - 0.04, YB + 0.13, -0.12, 0, 'metal', NEG);
  caja(XM - 0.1, R, YA - 0.06, YA + 0.15, -0.15, 0, 'metal', NEG);
  caja(XM - 0.1, R, YA + 0.15, YA + 0.2, -0.17, 0.1, 'metal', 0xb9baa8);
  // longitudinal beam on the left edge
  caja(L, L + 0.1, YB - 0.18, YB, 0, ZR, 'metal', NEG);

  // balustrades
  baranda('frente', 2.08, XM, H + 0.16, 0.12, { alto: 0.95, color: 0x55595a, vidrio: 0x9fb0b2 });
  baranda('izq', 0.12, 11.9, H + 0.16, 2.1, { alto: 0.95, color: 0x55595a, vidrio: 0x9fb0b2 });
  baranda('frente', XM, 10.9, H + 0.16, 0.14, { alto: 0.4, color: NEG, cada: 0.6 });
  // dark mesh closing the terrace on the right
  cuad([10.95, H + 0.1, 0.45], [10.95, H + 0.1, ZR], [10.95, YA, ZR], [10.95, YA, 0.45], 'liso', 0x262626);

  // white rooftop signs
  caja(5.72, 6.92, H + 0.14, 7.92, -0.04, 0.05, 'liso', 0xeeeeea);
  aviso('frente', 5.78, 6.86, 7.06, 7.34, -0.055, 'DE CAMBIL', { fondo: 0xeeeeea, tinta: 0x26352b });
  arbol(6.32, 7.36, -0.055, 0.85, 0x26352b);
  caja(9.68, 10.94, H + 0.14, 7.95, -0.04, 0.05, 'liso', 0xeeeeea);
  aviso('frente', 9.74, 10.88, 7.28, 7.9, -0.055, 'LA', { fondo: 0xeeeeea, tinta: 0x1b1f22 });
  aviso('frente', 9.74, 10.88, 7.0, 7.26, -0.055, 'INMOBILIARIA', { fondo: 0xeeeeea, tinta: 0x1b1f22 });

  // ---------- beige banners perpendicular to the facade ----------
  for (const x of [2.06, 10.82]) {
    caja(x, x + 0.04, 3.9, 7.1, -1.0, -0.3, 'liso', BEIGE);
    caja(x - 0.01, x + 0.05, 3.85, 7.15, -0.3, -0.25, 'metal', NEG);
    caja(x - 0.01, x + 0.05, 4.2, 4.26, -0.3, 0, 'metal', NEG);
    caja(x - 0.01, x + 0.05, 5.5, 5.56, -0.3, 0, 'metal', NEG);
    caja(x - 0.01, x + 0.05, 7.1, 7.15, -1.0, -0.25, 'metal', NEG);
    aviso('izq', -0.95, -0.35, 5.4, 5.65, x - 0.015, 'DE CAMBIL', { fondo: BEIGE, tinta: CREMA });
    aviso('der', -0.95, -0.35, 5.4, 5.65, x + 0.055, 'DE CAMBIL', { fondo: BEIGE, tinta: CREMA });
  }

  // ---------- steel balcony on the left side, toward the back ----------
  const Z0 = 12.2, Z1 = 18.6, XB = 1.1;
  caja(XB, L, H - 0.12, H, Z0, Z1, 'metal', NEG);
  cuad([XB, H - 0.13, Z0], [L, H - 0.13, Z0], [L, H - 0.13, Z1], [XB, H - 0.13, Z1], 'metal', NEG);
  baranda('izq', Z0, Z1, H, XB + 0.04, { alto: 1.05, color: NEG, cada: 0.16 });
  baranda('frente', XB, L, H, Z0 + 0.04, { alto: 1.05, color: NEG, cada: 0.16 });
  baranda('fondo', XB, L, H, Z1 - 0.04, { alto: 1.05, color: NEG, cada: 0.16 });
  for (let i = 0; i < 4; i++) {
    const z = Z0 + 0.1 + i * 2.0;
    cuad([XB + 0.05, H - 0.12, z], [XB + 0.17, H - 0.12, z], [L, H - 0.95, z], [L, H - 1.08, z], 'metal', NEG);
    cuad([XB + 0.05, H - 0.12, z], [XB + 0.05, H - 0.12, z + 0.08], [L, H - 1.08, z + 0.08], [L, H - 1.08, z], 'metal', NEG);
  }

  // ---------- parking gate and its sign, attached to the left wall ----------
  caja(0.14, 0.34, 0, 3.45, 5.1, 5.35, 'liso', 0x7d2b30);
  caja(1.92, L, 0, 2.3, 5.14, 5.24, 'metal', NEG);
  baranda('frente', 0.34, L, 0, 5.2, { alto: 2.2, color: NEG, cada: 0.14 });
  caja(0.14, L, 2.6, 3.4, 5.08, 5.16, 'liso', VERDE);
  aviso('frente', 0.18, 1.96, 3.0, 3.36, 5.065, 'PARQUEADERO EXCLUSIVO', { fondo: VERDE, tinta: CREMA });
  aviso('frente', 0.18, 1.96, 2.64, 2.98, 5.065, 'PARA CLIENTES', { fondo: VERDE, tinta: CREMA });

  // ---------- back facade (inferred) ----------
  rejilla(2.6, 10.6, 0.6, 6.4, 4, 2, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, B, op(3, 4));
  }, { margenX: 0.5, margenY: 0.5 });
}

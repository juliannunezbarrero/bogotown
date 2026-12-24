export const medidas = { ancho: 7.5, fondo: 11.3, alto: 9.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa33a3c, LAD = 0xa8765a, LAD2 = 0xb0714c, GRIS = 0x9a9a96;
  const NEGRO = 0x23262b, LAMINA = 0x59616a, CLARO = 0xd3d8d2, BLANCO = 0xdedbd3, VID = 0x46545e;
  const W = 7.05, D = 11.3, T = 5.9, ZT = 5.0;
  const yr = z => 8.95 - 0.085 * (z + 0.9);

  // ---------- Main volumes ----------
  caja(0, W, 0, T, 0.35, D, 'ladrillo', LAD);
  caja(0, W, 0, T, 0, 0.35, 'ladrillo', ROJO);
  // enclosed rear part of the top floor, with sloped top
  const yb = 7.7;
  caja(0, W, T, yb, ZT, D, 'ladrillo', LAD2);
  cuad([0, yb, ZT], [W, yb, ZT], [W, yr(ZT), ZT], [0, yr(ZT), ZT], 'ladrillo', LAD2);
  cuad([0, yb, D], [W, yb, D], [W, yr(D), D], [0, yr(D), D], 'ladrillo', LAD2);
  for (const x of [0, W]) {
    cuad([x, yb, ZT], [x, yb, D], [x, yr(D), D], [x, yr(ZT), ZT], 'ladrillo', LAD2);
  }

  // ---------- Terrace slab, projecting over the facade ----------
  caja(0, W + 0.1, T - 0.14, T + 0.06, -0.6, 0.3, 'metal', NEGRO);
  techo(0, W, 0.3, ZT, T + 0.02, 'concreto', 0x8d8983);
  for (let i = 0; i < 13; i++) {
    const x = 0.1 + i * 0.56;
    caja(x, x + 0.08, T - 0.28, T - 0.14, -0.5, 0, 'metal', NEGRO);
  }
  baranda('frente', 0.05, W + 0.05, T + 0.06, -0.55, { alto: 1.05, color: NEGRO, cada: 0.16 });
  baranda('der', -0.55, 0.45, T + 0.06, W + 0.05, { alto: 1.05, color: NEGRO, cada: 0.16 });
  baranda('izq', -0.55, 0.3, T + 0.06, 0.05, { alto: 1.05, color: NEGRO, cada: 0.16 });
  baranda('izq', 0.3, ZT, T + 0.02, 0.05, { alto: 1.05, color: NEGRO, cada: 0.16 });

  // ---------- Terrace posts ----------
  for (const x of [0.03, 3.5, W - 0.13]) {
    caja(x, x + 0.1, T, yr(0.2) - 0.02, 0.1, 0.2, 'metal', NEGRO);
  }
  caja(0.03, 0.13, T, yr(2.7) - 0.02, 2.6, 2.7, 'metal', NEGRO);
  // terrace rear wall: door and windows
  ventana('frente', 0.7, 2.6, T + 0.05, 8.05, ZT, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('frente', 3.6, 6.2, 6.8, 8.05, ZT, { vidrio: VID, marco: NEGRO, nx: 3 });

  // ---------- Glazed right side of the terrace ----------
  caja(W - 0.12, W, T, 6.75, 0.45, ZT, 'ladrillo', LAD);
  caja(W - 0.09, W - 0.03, 6.75, 8.36, 0.45, ZT, 'vidrio', VID);
  cuad([W - 0.03, 8.32, 0.45], [W - 0.03, 8.32, ZT], [W - 0.03, yr(ZT), ZT], [W - 0.03, yr(0.45), 0.45], 'metal', NEGRO);
  for (let i = 0; i <= 5; i++) {
    const z = 0.45 + i * 0.89;
    caja(W - 0.12, W + 0.02, 6.75, yr(z + 0.07) - 0.01, z, z + 0.07, 'metal', NEGRO);
  }
  caja(W - 0.12, W + 0.03, 6.72, 6.8, 0.45, ZT, 'metal', NEGRO);
  caja(W - 0.12, W + 0.02, 7.62, 7.67, 0.45, ZT, 'metal', NEGRO);

  // ---------- Roof: corrugated sheet sloping to the back ----------
  const X1 = 7.48, Z0 = -0.9;
  const lamina = (x0, x1, z0, z1, dy, mat, col) =>
    cuad([x0, yr(z0) + dy, z0], [x1, yr(z0) + dy, z0], [x1, yr(z1) + dy, z1], [x0, yr(z1) + dy, z1], mat, col);
  lamina(0, X1, Z0, D, 0, 'metal', LAMINA);
  lamina(0, X1, Z0, D, 0.07, 'metal', 0x6b737b);
  // edges
  cuad([0, yr(Z0) - 0.1, Z0], [X1, yr(Z0) - 0.1, Z0], [X1, yr(Z0) + 0.09, Z0], [0, yr(Z0) + 0.09, Z0], 'metal', 0x4b535c);
  cuad([0, yr(D) - 0.08, D], [X1, yr(D) - 0.08, D], [X1, yr(D) + 0.07, D], [0, yr(D) + 0.07, D], 'metal', 0x4b535c);
  for (const x of [0, X1]) {
    cuad([x, yr(Z0) - 0.06, Z0], [x, yr(D) - 0.06, D], [x, yr(D) + 0.08, D], [x, yr(Z0) + 0.08, Z0], 'metal', 0x3c434b);
  }
  // corrugation ribs
  for (let i = 1; i < 25; i++) {
    const x = i * 0.3;
    cuad([x, yr(Z0) + 0.065, Z0], [x, yr(D) + 0.065, D], [x, yr(D) + 0.095, D], [x, yr(Z0) + 0.095, Z0], 'metal', 0x565e66);
  }
  // translucent sheets, seen from below and above
  for (const [a, b] of [[0.5, 1.3], [2.5, 3.3], [5.0, 5.8]]) {
    lamina(a, b, -0.75, 4.7, -0.015, 'liso', CLARO);
    lamina(a, b, -0.75, 4.7, 0.085, 'liso', CLARO);
  }
  // purlins under the terrace, projecting along the right eave
  for (let i = 0; i < 6; i++) {
    const z = -0.8 + i * 1.1, y = yr(z);
    caja(0.02, X1 - 0.02, y - 0.13, y - 0.01, z, z + 0.07, 'metal', NEGRO);
  }
  for (let i = 0; i < 6; i++) {
    const z = 5.7 + i * 1.05, y = yr(z);
    caja(W - 0.02, X1 - 0.02, y - 0.13, y - 0.01, z, z + 0.07, 'metal', NEGRO);
  }
  // main rafters
  for (const x of [0.08, 3.55, W - 0.08]) {
    cuad([x, yr(Z0) - 0.2, Z0], [x, yr(ZT) - 0.2, ZT], [x, yr(ZT), ZT], [x, yr(Z0), Z0], 'metal', NEGRO);
  }

  // ---------- Main facade, second storey ----------
  // balcony with sliding door and pale curtains
  ventana('frente', 0.9, 2.85, 3.12, 5.3, 0, { vidrio: 0x9fb4b8, marco: NEGRO, nx: 2 });
  caja(0.7, 3.05, 2.98, 3.12, -0.6, 0, 'concreto', 0x55504d);
  baranda('frente', 0.73, 3.02, 3.12, -0.56, { alto: 0.95, color: NEGRO, cada: 0.13 });
  baranda('izq', -0.56, 0, 3.12, 0.73, { alto: 0.95, color: NEGRO, cada: 0.13 });
  baranda('der', -0.56, 0, 3.12, 3.02, { alto: 0.95, color: NEGRO, cada: 0.13 });

  // cafe sign with round logo, beside a narrow window
  caja(3.6, 4.6, 4.12, 5.45, -0.07, 0, 'liso', BLANCO);
  aviso('frente', 3.83, 4.37, 4.68, 4.92, -0.085, 'MI CAFÉ', { fondo: 0xdedbd3, tinta: 0x343a40 });
  const cx = 4.1, cy = 4.8, N = 20;
  const anillo = (r0, r1, col) => {
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      const p = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), -0.08];
      cuad(p(r0, a), p(r1, a), p(r1, b), p(r0, b), 'liso', col);
    }
  };
  anillo(0.34, 0.43, 0x4b5359);
  anillo(0.29, 0.31, 0x4b5359);
  aviso('frente', 3.72, 4.48, 4.17, 4.29, -0.08, 'CAFÉ ORIGEN', { fondo: 0xdedbd3, tinta: 0x4b5359 });
  ventana('frente', 4.6, 4.92, 4.12, 5.45, 0, { vidrio: VID, marco: NEGRO });

  // small dark window
  ventana('frente', 5.75, 6.32, 4.3, 5.35, 0, { vidrio: 0x2f3a42, marco: NEGRO, nx: 2 });
  // white strip and pale band
  caja(6.6, 6.82, 2.95, T - 0.28, -0.04, 0, 'liso', BLANCO);
  caja(3.2, W, 2.78, 2.95, -0.04, 0, 'liso', 0xc3c5c4);

  // ---------- Main facade, ground floor ----------
  caja(0, W, 0, 0.3, -0.05, 0, 'concreto', 0x77726c);
  ventana('frente', 0.5, 2.6, 0.3, 2.55, 0, { vidrio: VID, marco: NEGRO, nx: 3, ny: 2 });
  ventana('frente', 2.95, 4.5, 1.4, 2.55, 0, { vidrio: VID, marco: NEGRO, nx: 2 });
  aviso('frente', 2.95, 4.5, 0.42, 1.26, -0.03, 'MI CAFÉ', { fondo: 0xd9d2bd, tinta: 0x59402f });
  // dark barred metal entrance
  caja(4.95, 6.45, 0, 2.6, -0.06, 0, 'metal', 0x2b2b2e);
  for (let i = 0; i <= 10; i++) {
    const x = 4.97 + i * 0.142;
    caja(x, x + 0.03, 0.05, 2.55, -0.1, -0.06, 'metal', 0x4a4644);
  }
  for (const y of [0.1, 1.2, 2.45]) {
    caja(4.95, 6.45, y, y + 0.06, -0.11, -0.06, 'metal', NEGRO);
  }

  // ---------- Right side: brick with exposed concrete frame ----------
  for (const z of [ZT, 8.1, D - 0.25]) {
    caja(W, W + 0.05, 0, yr(z + 0.25) - 0.02, z, z + 0.25, 'concreto', GRIS);
  }
  caja(W, W + 0.04, 2.85, 3.08, 0.35, D, 'concreto', GRIS);
  caja(W, W + 0.04, 5.72, 5.92, ZT, D, 'concreto', GRIS);
  // downpipe near the front corner
  caja(W, W + 0.09, 0, yr(0.42) - 0.02, 0.36, 0.45, 'metal', NEGRO);
  // white grid window
  ventana('der', 3.1, 4.4, 3.95, 4.95, W, { vidrio: VID, marco: 0xe2e2dc, nx: 4, ny: 3 });
  // upper rear windows
  ventana('der', 6.1, 7.4, 6.4, 7.5, W, { vidrio: VID, marco: 0x2b3036, nx: 2 });
  ventana('der', 9.0, 10.3, 6.4, 7.45, W, { vidrio: 0x7d9294, marco: 0xc9cbc5, nx: 2 });
  // side door on the raised garden level with orange canopy
  caja(W, W + 0.05, 3.08, 5.0, 6.1, 7.0, 'metal', 0x4c5968);
  cuad([W, 5.35, 5.8], [W, 5.35, 7.6], [7.48, 5.1, 7.6], [7.48, 5.1, 5.8], 'liso', 0xb4602f);
  ventana('der', 7.15, 7.8, 3.9, 4.9, W, { vidrio: VID, marco: NEGRO });
  ventana('der', 8.9, 10.2, 3.95, 5.05, W, { vidrio: VID, marco: 0x2b3036, nx: 2 });

  // ---------- Left side: mostly blank party wall ----------
  caja(0, 0.03, 2.85, 3.05, 0.35, D, 'concreto', GRIS);

  // ---------- Back (inferred) ----------
  rejilla(0.5, W - 0.5, 3.0, 5.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: VID, marco: 0x2b3036, nx: 2 });
  }, { margenX: 0.4, margenY: 0.75 });
  rejilla(0.5, W - 0.5, 5.9, 7.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: VID, marco: 0x2b3036, nx: 2 });
  }, { margenX: 0.4, margenY: 0.4 });
}

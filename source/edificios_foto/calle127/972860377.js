export const medidas = { ancho: 12.1, fondo: 21.4, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1, F = 21.4, H = 4.0, C = W / 2, RISE = 2.1;
  const BLANCO = 0xe9e9e6, ROJO = 0xb3202a, GRIS = 0x9b9a94, CHAPA = 0xd3d5d1, CHAPA2 = 0xb9bcb8;
  const R = (C * C + RISE * RISE) / (2 * RISE);
  const arco = x => H + Math.sqrt(Math.max(0, R * R - (x - C) * (x - C))) - (R - RISE);
  const disco = (cx, cy, r, z, mat, col) => {
    const n = 16, p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), mat, col);
  };

  // ---------- main volume and front wall with two recessed bays ----------
  caja(0, W, 0, H, 0.5, F, 'concreto', GRIS);
  caja(0, 4.9, 0, H, 0, 0.5, 'liso', BLANCO);
  caja(8.1, 8.5, 0, H, 0, 0.5, 'liso', BLANCO);
  caja(11.5, W, 0, H, 0, 0.5, 'liso', BLANCO);
  caja(4.9, 8.1, 2.5, H, 0, 0.5, 'liso', BLANCO);
  caja(8.5, 11.5, 2.5, H, 0, 0.5, 'liso', BLANCO);

  // ---------- red frame ----------
  caja(0, W, 3.52, 3.95, -0.08, 0, 'liso', ROJO);
  caja(0, 0.36, 0, 3.52, -0.06, 0, 'liso', ROJO);
  caja(11.76, W, 0, 3.52, -0.06, 0, 'liso', ROJO);
  caja(0, W, 3.95, 4.02, -0.12, 0.15, 'metal', 0x8d8f8e);

  // ---------- barrel vault, gables and arched trim ----------
  const N = 28;
  for (let i = 0; i < N; i++) {
    const a = W * i / N, b = W * (i + 1) / N, ya = arco(a), yb = arco(b);
    cuad([a, ya, 0.1], [b, yb, 0.1], [b, yb, F], [a, ya, F], 'metal', i % 2 ? 0xd9dad6 : 0xcccecb);
    cuad([a, H, 0.15], [b, H, 0.15], [b, yb, 0.15], [a, ya, 0.15], 'liso', CHAPA);
    cuad([a, H, F], [b, H, F], [b, yb, F], [a, ya, F], 'liso', CHAPA2);
    const ta = ya + 0.08, tb = yb + 0.08;
    const la = Math.max(H, ya - 0.14), lb = Math.max(H, yb - 0.14);
    cuad([a, la, -0.15], [b, lb, -0.15], [b, tb, -0.15], [a, ta, -0.15], 'concreto', 0x85837d);
    cuad([a, ta, -0.15], [b, tb, -0.15], [b, tb, 0.25], [a, ta, 0.25], 'concreto', 0x8f8d87);
    cuad([a, la, -0.15], [b, lb, -0.15], [b, lb, 0.15], [a, la, 0.15], 'concreto', 0x74726d);
    cuad([a, ya, 0.25], [b, yb, 0.25], [b, tb, 0.25], [a, ta, 0.25], 'concreto', 0x85837d);
  }
  // corrugated cladding of the front gable
  for (let x = 0.5; x < W - 0.4; x += 0.36) {
    const y1 = Math.min(arco(x), arco(x + 0.15)) - 0.08;
    if (y1 > H + 0.08) caja(x, x + 0.15, H, y1, 0.06, 0.15, 'liso', 0xe2e4e0);
  }
  // roof sheet joints
  for (let z = 3; z < F - 1; z += 3) {
    for (let i = 0; i < 14; i++) {
      const a = W * i / 14, b = W * (i + 1) / 14;
      cuad([a, arco(a) + 0.02, z], [b, arco(b) + 0.02, z], [b, arco(b) + 0.02, z + 0.08], [a, arco(a) + 0.02, z + 0.08], 'metal', 0xa4a7a5);
    }
  }

  // ---------- floodlights on the arch ----------
  [1.3, 3.7, 6.05, 8.4, 10.8].forEach(x => {
    const y = arco(x);
    caja(x - 0.04, x + 0.04, y - 0.05, y + 0.22, -0.2, -0.1, 'metal', 0x4a4c4d);
    caja(x - 0.2, x + 0.2, y + 0.16, y + 0.38, -0.45, -0.15, 'metal', 0x3a3c3e);
    pano('frente', x - 0.16, x + 0.16, y + 0.19, y + 0.35, -0.46, 'liso', 0xc9cdca);
  });

  // ---------- roller shutters above the bays ----------
  [[4.9, 8.1], [8.5, 11.5]].forEach(([a, b]) => {
    pano('frente', a, b, 2.62, 3.5, -0.01, 'metal', 0xb4b7b7);
    for (let k = 0; k < 8; k++) {
      const y = 2.66 + k * 0.105;
      caja(a, b, y, y + 0.065, -0.05, 0, 'metal', 0xd0d2d1);
    }
    caja(a, b, 2.48, 2.62, -0.06, 0, 'metal', 0xdedfdd);
    caja(a, b, 0, 0.06, 0.1, 0.5, 'concreto', 0x8b8984);
  });

  // ---------- recessed glazing ----------
  const vid = 0x39464b, mar = 0xe6e8e7;
  ventana('frente', 4.92, 5.55, 0.06, 2.48, 0.5, {vidrio: 0x23292c, marco: mar, grosor: 0.05});
  ventana('frente', 5.55, 8.08, 0.06, 2.48, 0.5, {vidrio: vid, marco: mar, grosor: 0.08, nx: 4, ny: 1});
  ventana('frente', 8.52, 11.48, 0.06, 2.48, 0.5, {vidrio: vid, marco: mar, grosor: 0.08, nx: 4, ny: 1});
  // decals on the glass
  disco(5.88, 1.62, 0.25, 0.43, 'liso', 0x4fa53a);
  aviso('frente', 5.66, 6.1, 1.54, 1.7, 0.42, 'ENTRADA', {fondo: 0x4fa53a, tinta: 0xffffff});
  pano('frente', 5.65, 6.12, 0.62, 1.2, 0.43, 'liso', 0xe8e8e6);
  pano('frente', 5.65, 6.12, 1.06, 1.2, 0.42, 'liso', ROJO);
  pano('frente', 7.52, 7.98, 1.35, 2.2, 0.43, 'liso', 0x9c2a30);
  pano('frente', 8.65, 9.2, 1.5, 2.3, 0.43, 'liso', 0xa3262e);
  pano('frente', 9.35, 9.95, 1.5, 2.3, 0.43, 'liso', 0xa3262e);
  disco(10.72, 1.85, 0.44, 0.43, 'liso', 0xb9bfbd);
  aviso('frente', 10.47, 10.97, 1.65, 2.05, 0.42, 'D1', {fondo: 0xb9bfbd, tinta: 0xa3262e});

  // ---------- D1 sign box ----------
  const sx = 5.95, sy = 4.02, sz = -0.3;
  caja(sx, sx + 1.5, sy, sy + 1.65, sz, 0.15, 'liso', 0xd9dad8);
  pano('frente', sx + 0.05, sx + 1.45, sy + 0.27, sy + 1.6, sz - 0.01, 'liso', 0xc8202c);
  aviso('frente', sx + 0.42, sx + 1.4, sy + 1.32, sy + 1.57, sz - 0.02, 'Tiendas', {fondo: 0xc8202c, tinta: 0xffffff});
  aviso('frente', sx + 0.15, sx + 1.35, sy + 0.03, sy + 0.25, sz - 0.02, 'de todos!', {fondo: 0xe9eae8, tinta: 0x222222});
  // white "D"
  const zl = sz - 0.02;
  cuad([sx + 0.2, sy + 0.34, zl], [sx + 0.42, sy + 0.34, zl], [sx + 0.42, sy + 1.28, zl], [sx + 0.2, sy + 1.28, zl], 'liso', 0xffffff);
  const dn = 10;
  for (let k = 0; k < dn; k++) {
    const t0 = -Math.PI / 2 + Math.PI * k / dn, t1 = -Math.PI / 2 + Math.PI * (k + 1) / dn;
    const q = (t, rx, ry) => [sx + 0.42 + rx * Math.cos(t), sy + 0.81 + ry * Math.sin(t), zl];
    cuad(q(t0, 0.7, 0.47), q(t1, 0.7, 0.47), q(t1, 0.46, 0.27), q(t0, 0.46, 0.27), 'liso', 0xffffff);
  }
  // yellow disc with the "1"
  disco(sx + 1.0, sy + 0.92, 0.25, sz - 0.03, 'liso', 0xf5c21b);
  caja(sx + 0.97, sx + 1.05, sy + 0.77, sy + 1.08, sz - 0.045, sz, 'liso', 0x2a2424);
  cuad([sx + 0.89, sy + 0.97, sz - 0.045], [sx + 0.97, sy + 1.02, sz - 0.045], [sx + 0.97, sy + 1.08, sz - 0.045], [sx + 0.89, sy + 1.03, sz - 0.045], 'liso', 0x2a2424);

  // ---------- blank white wall: barred window, plaques, meter, handrail ----------
  ventana('frente', 0.65, 1.4, 1.2, 2.05, 0, {vidrio: 0x566066, marco: 0xd5d7d5, grosor: 0.05});
  for (let k = 1; k < 7; k++) {
    const x = 0.65 + 0.75 * k / 7;
    caja(x - 0.012, x + 0.012, 1.2, 2.05, -0.09, 0, 'metal', 0xc4c7c6);
  }
  for (let k = 1; k < 5; k++) {
    const y = 1.2 + 0.85 * k / 5;
    caja(0.65, 1.4, y - 0.012, y + 0.012, -0.09, 0, 'metal', 0xc4c7c6);
  }
  disco(3.45, 2.6, 0.13, -0.02, 'liso', 0x7a1d26);
  disco(8.3, 2.35, 0.11, -0.02, 'liso', 0x7a1d26);
  pano('frente', 4.4, 4.65, 2.52, 2.62, -0.02, 'liso', 0x3b5568);
  pano('frente', 8.2, 8.4, 1.45, 1.75, -0.02, 'liso', 0xc6cac9);
  caja(0.5, 0.58, 0, 0.75, -0.08, 0, 'liso', 0xf1f1ef);
  caja(3.2, 3.25, 0, 0.95, -0.5, -0.45, 'metal', 0xe4e6e5);
  caja(4.6, 4.65, 0, 0.95, -0.5, -0.45, 'metal', 0xe4e6e5);
  caja(3.2, 4.65, 0.9, 0.95, -0.5, -0.45, 'metal', 0xe4e6e5);
  caja(3.2, 4.65, 0.48, 0.52, -0.5, -0.45, 'metal', 0xe4e6e5);
  caja(3.2, 3.25, 0.9, 0.95, -0.45, 0, 'metal', 0xe4e6e5);
  caja(4.6, 4.65, 0.9, 0.95, -0.45, 0, 'metal', 0xe4e6e5);

  // ---------- inferred plain back ----------
  pano('fondo', 5.0, 7.1, 0, 2.6, F, 'metal', 0x7c8080);
  ventana('fondo', 1.5, 3.0, 2.3, 3.1, F - 0.06, {vidrio: 0x4b575c, marco: 0xb9bcba, nx: 2});
  ventana('fondo', 9.1, 10.6, 2.3, 3.1, F - 0.06, {vidrio: 0x4b575c, marco: 0xb9bcba, nx: 2});
}

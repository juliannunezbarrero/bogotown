export const medidas = { ancho: 12.1, fondo: 15.3, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x2f4a38, VERDE2 = 0x284131, BLANCO = 0xcfcfc8, LADR = 0x8e3a38;
  const TEJA = 0x8a5440, TEJA2 = 0x6b3f31, NEGRO = 0x1b1c1e, VID = 0x20272b, GRIS = 0x8b8d88;
  const R = 0.9;   // depth of the recessed openings
  const F = 11.5;  // back of the two-storey volume
  const XM = 8.2;  // joint between left and right bodies

  // ---------- main volumes ----------
  caja(0, XM, 0, 6.9, R, F, 'concreto', VERDE);
  caja(XM, 12.1, 0, 6.3, R, F, 'concreto', VERDE);
  caja(0, 12.1, 0, 3.2, F, 15.3, 'concreto', 0x8f8d84);
  techo(0, 12.1, F, 15.3, 3.22, 'concreto', 0x77756e);
  caja(0, 12.1, 3.2, 3.5, 15.15, 15.3, 'concreto', 0x8f8d84);
  caja(0, 0.15, 3.2, 3.5, F, 15.15, 'concreto', 0x8f8d84);
  caja(11.95, 12.1, 3.2, 3.5, F, 15.15, 'concreto', 0x8f8d84);

  // ---------- front wall layer, left body ----------
  caja(0, 0.65, 0, 3.25, 0, R, 'concreto', VERDE);
  caja(2.4, 3.95, 0, 3.25, 0, R, 'concreto', VERDE);
  caja(3.95, 5.85, 2.75, 3.25, 0, R, 'concreto', VERDE);
  caja(5.85, XM, 0, 3.25, 0, R, 'concreto', VERDE);
  caja(0, XM, 3.25, 6.9, 0, R, 'concreto', VERDE);

  // ---------- front wall layer, right body ----------
  caja(XM, 8.75, 0, 3.3, 0, R, 'concreto', VERDE);
  caja(11.75, 12.1, 0, 3.3, 0, R, 'concreto', VERDE);
  caja(XM, 12.1, 3.3, 4.0, 0, R, 'concreto', VERDE);
  caja(XM, 8.85, 4.0, 5.8, 0, R, 'concreto', VERDE);
  caja(11.05, 12.1, 4.0, 5.8, 0, R, 'concreto', VERDE);
  caja(XM, 12.1, 5.8, 6.55, 0, R, 'concreto', VERDE);
  caja(XM, 12.1, 6.55, 6.62, -0.04, R, 'concreto', VERDE2);

  // ---------- clay tile roofs ----------
  function tejado(x0, x1, z0, z1, ye, yr, muro) {
    const zm = (z0 + z1) / 2;
    cuad([x0, ye, z0], [x1, ye, z0], [x1, yr, zm], [x0, yr, zm], 'liso', TEJA);
    cuad([x0, ye, z1], [x1, ye, z1], [x1, yr, zm], [x0, yr, zm], 'liso', TEJA);
    for (const x of [x0, x1]) {
      cuad([x, ye, z0], [x, ye, z1], [x, yr, zm], [x, (ye + yr) / 2, (z0 + zm) / 2], 'concreto', muro);
    }
    const n = Math.round((x1 - x0) / 0.36), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + d * (i + 0.6), b = x0 + d * (i + 0.95);
      cuad([a, ye + 0.03, z0], [b, ye + 0.03, z0], [b, yr + 0.03, zm], [a, yr + 0.03, zm], 'liso', TEJA2);
      cuad([a, ye + 0.03, z1], [b, ye + 0.03, z1], [b, yr + 0.03, zm], [a, yr + 0.03, zm], 'liso', TEJA2);
    }
    caja(x0, x1, yr - 0.05, yr + 0.08, zm - 0.12, zm + 0.12, 'liso', TEJA2);
  }
  tejado(0, XM, 0, F, 6.9, 8.15, VERDE);
  tejado(XM, 12.1, R, F, 6.3, 7.55, VERDE);
  caja(0, XM, 6.82, 6.94, -0.3, 0.1, 'liso', TEJA2);

  // ---------- left doorway ----------
  caja(0.08, 0.65, 0, 3.3, -0.1, 0.1, 'concreto', BLANCO);
  caja(2.4, 2.62, 0, 3.3, -0.1, 0.1, 'concreto', BLANCO);
  caja(0.65, 2.4, 3.12, 3.3, -0.1, 0.1, 'concreto', BLANCO);
  caja(0.65, 2.4, 0, 0.14, -0.05, R, 'concreto', 0xb9b6a8);
  ventana('frente', 0.65, 2.4, 0.14, 3.12, R, {vidrio: VID, marco: 0x4a5a78, nx: 2, ny: 2});
  caja(0.4, 2.6, 3.32, 4.05, -0.16, 0, 'metal', 0x3c6f90);
  aviso('frente', 0.43, 2.57, 3.35, 4.02, -0.175, 'Delicias del Mar', {fondo: 0x4788a8, tinta: 0xf0dc7a});

  // small upper window with wide white surround
  caja(0.98, 2.16, 4.68, 6.38, -0.06, 0, 'concreto', BLANCO);
  ventana('frente', 1.22, 1.94, 4.95, 6.12, -0.06, {vidrio: VID, marco: 0x3b3f3c, nx: 2, ny: 3});

  // discs built from a fan of quads
  function disco(cx, cy, r, z, color) {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  }
  // round "VERDE" sign
  caja(2.55, 2.95, 5.15, 5.55, -0.12, 0, 'metal', 0x2f7a62);
  disco(2.75, 5.35, 0.38, -0.13, 0xa9cbb8);
  disco(2.75, 5.35, 0.33, -0.14, 0x3b8f70);
  aviso('frente', 2.47, 3.03, 5.25, 5.47, -0.15, 'VERDE', {fondo: 0x3b8f70, tinta: 0xe8f0e4});

  // narrow white grille beside the brick portal
  pano('frente', 2.65, 2.93, 0.1, 2.75, -0.015, 'liso', NEGRO);
  for (let i = 0; i < 3; i++) caja(2.64 + i * 0.13, 2.67 + i * 0.13, 0.05, 2.8, -0.05, 0, 'metal', BLANCO);
  for (let j = 0; j < 9; j++) caja(2.64, 2.93, 0.08 + j * 0.33, 0.11 + j * 0.33, -0.05, 0, 'metal', BLANCO);
  caja(2.68, 2.92, 1.1, 1.45, -0.12, 0, 'metal', GRIS);

  // ---------- BRUTAL brick portal ----------
  caja(2.95, 3.95, 0, 3.3, -0.22, 0.05, 'ladrillo', LADR);
  caja(5.85, 6.55, 0, 3.3, -0.22, 0.05, 'ladrillo', LADR);
  caja(3.95, 5.85, 2.75, 3.3, -0.22, 0.05, 'ladrillo', LADR);
  caja(3.72, 3.95, 0, 2.95, -0.28, -0.2, 'ladrillo', 0x9c4541);
  caja(5.85, 6.08, 0, 2.95, -0.28, -0.2, 'ladrillo', 0x9c4541);
  caja(3.95, 5.85, 2.75, 2.95, -0.28, -0.2, 'ladrillo', 0x9c4541);
  caja(3.95, 5.85, 0, 0.18, -0.2, R, 'ladrillo', 0x7d3a35);
  ventana('frente', 3.95, 5.85, 0.18, 2.75, R, {vidrio: 0x181a1c, marco: 0x2a2a2a, nx: 3, ny: 1});
  caja(3.95, 5.85, 2.55, 2.75, 0, 0.25, 'metal', 0x34443c);
  aviso('frente', 4.4, 5.35, 3.03, 3.25, -0.235, '70-66', {fondo: LADR, tinta: 0xd8cfae});

  // sign box
  caja(2.98, 6.52, 3.3, 4.28, -0.36, 0, 'concreto', BLANCO);
  caja(3.32, 6.18, 3.4, 4.16, -0.42, -0.36, 'metal', NEGRO);
  aviso('frente', 3.4, 6.1, 3.72, 4.13, -0.435, 'BRUTAL', {fondo: NEGRO, tinta: 0xe6e6e2});
  pano('frente', 3.5, 6.0, 3.665, 3.7, -0.435, 'liso', 0xb33a34);
  aviso('frente', 3.6, 5.9, 3.44, 3.63, -0.435, 'PARRILLA & HAMBURGUESA', {fondo: 0xdededa, tinta: 0x1b1c1e});
  // hand emblem above the sign
  caja(4.5, 5.0, 4.26, 4.36, -0.34, -0.28, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) {
    const b = 4.6 + i * 0.12, t = 4.42 + i * 0.32, h = i === 1 ? 4.74 : 4.6;
    cuad([b, 4.32, -0.32], [b + 0.1, 4.32, -0.32], [t + 0.1, h, -0.32], [t, h, -0.32], 'liso', 0xd8cfc4);
    cuad([t, h - 0.07, -0.33], [t + 0.1, h - 0.07, -0.33], [t + 0.1, h, -0.33], [t, h, -0.33], 'liso', 0xb33a34);
  }

  // wide barred upper window
  caja(3.5, 7.2, 4.72, 4.9, -0.1, 0, 'concreto', BLANCO);
  caja(3.5, 7.2, 6.25, 6.42, -0.1, 0, 'concreto', BLANCO);
  caja(3.5, 3.7, 4.9, 6.25, -0.1, 0, 'concreto', BLANCO);
  caja(7.0, 7.2, 4.9, 6.25, -0.1, 0, 'concreto', BLANCO);
  ventana('frente', 3.7, 7.0, 4.9, 6.25, 0, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1});
  for (let i = 1; i < 22; i++) {
    const x = 3.7 + i * 0.15;
    caja(x - 0.012, x + 0.012, 4.9, 6.25, -0.085, -0.06, 'metal', NEGRO);
  }

  // vent
  pano('frente', 7.08, 7.42, 3.18, 3.48, -0.015, 'metal', 0x1f2a23);
  for (let i = 0; i < 3; i++) caja(7.08, 7.42, 3.22 + i * 0.1, 3.25 + i * 0.1, -0.04, 0, 'metal', 0x3f5547);

  // ---------- graffiti ----------
  disco(7.52, 1.15, 0.52, -0.012, 0xc9ccca);
  disco(7.52, 1.15, 0.46, -0.018, NEGRO);
  disco(7.3, 1.55, 0.3, -0.02, NEGRO);
  cuad([6.62, 1.52, -0.014], [7.15, 0.95, -0.014], [7.3, 1.2, -0.014], [6.75, 1.62, -0.014], 'liso', 0xc9ccca);
  for (let i = 0; i < 5; i++) {
    const x = 6.68 + i * 0.22;
    cuad([x, 1.9, -0.012], [x + 0.05, 1.9, -0.012], [x + 0.17, 2.5, -0.012], [x + 0.12, 2.5, -0.012], 'liso', i % 2 ? 0x5d8fa3 : NEGRO);
    cuad([x, 2.2, -0.014], [x + 0.2, 2.12, -0.014], [x + 0.2, 2.17, -0.014], [x, 2.25, -0.014], 'liso', i % 2 ? NEGRO : 0x5d8fa3);
  }

  // ---------- white arch ----------
  const cx = 10.25, ys = 1.4, N = 18;
  const inn = k => { const t = Math.PI * (1 - k / N); return [cx + 1.5 * Math.cos(t), ys + 1.2 * Math.sin(t)]; };
  const out = k => { const t = Math.PI * (1 - k / N); return [cx + 1.85 * Math.cos(t), ys + 1.75 * Math.sin(t)]; };
  for (let k = 0; k < N; k++) {
    const a = inn(k), b = inn(k + 1), c = out(k), d = out(k + 1);
    cuad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], 3.3, 0], [a[0], 3.3, 0], 'concreto', VERDE);
    cuad([a[0], a[1], -0.1], [b[0], b[1], -0.1], [d[0], d[1], -0.1], [c[0], c[1], -0.1], 'concreto', BLANCO);
    cuad([a[0], a[1], -0.1], [b[0], b[1], -0.1], [b[0], b[1], R], [a[0], a[1], R], 'concreto', 0xb8b8b0);
    cuad([c[0], c[1], -0.1], [d[0], d[1], -0.1], [d[0], d[1], 0], [c[0], c[1], 0], 'concreto', BLANCO);
  }
  caja(8.4, 8.75, 0, ys, -0.1, 0.02, 'concreto', BLANCO);
  caja(11.75, 12.1, 0, ys, -0.1, 0.02, 'concreto', BLANCO);
  // lettered lintel closing the head of the arch
  for (let k = 5; k < 13; k++) {
    const a = inn(k), b = inn(k + 1);
    cuad([a[0], 2.27, 0.02], [b[0], 2.27, 0.02], [b[0], b[1], 0.02], [a[0], a[1], 0.02], 'liso', 0xc4c5c0);
  }
  aviso('frente', 9.35, 11.15, 2.29, 2.47, 0.005, 'BAR RESTAURANTE', {fondo: 0xc4c5c0, tinta: 0x33383a});
  // recessed shopfront and the green stair
  caja(8.75, 11.75, 0, 0.1, 0, R, 'concreto', 0x77776f);
  ventana('frente', 8.78, 10.6, 0.1, 2.3, R, {vidrio: VID, marco: 0x2b2f2d, nx: 3, ny: 1});
  caja(10.6, 10.7, 0.1, 2.5, 0.15, R, 'concreto', 0x27382d);
  pano('frente', 10.7, 11.72, 0.1, 2.2, R - 0.02, 'liso', 0x1c3023);
  for (let i = 0; i < 4; i++)
    caja(10.7, 11.75, 0.1, 0.28 + i * 0.18, 0.2 + i * 0.17, R, 'concreto', i % 2 ? 0x2d5b3e : 0x356647);

  // red script sign
  caja(9.4, 10.75, 3.14, 3.62, -0.2, 0, 'metal', 0xa52c30);
  aviso('frente', 9.42, 10.73, 3.16, 3.6, -0.215, 'Qbbiq', {fondo: 0xb23338, tinta: 0xf0e6df});

  // ---------- recessed balcony ----------
  ventana('frente', 8.85, 11.05, 4.0, 5.8, R, {vidrio: VID, marco: 0x2a2523, nx: 4, ny: 2});
  pano('frente', 9.2, 10.15, 5.2, 5.7, R - 0.08, 'liso', 0x76583e);
  caja(8.8, 11.1, 3.9, 4.02, -0.3, 0.1, 'concreto', VERDE2);
  baranda('frente', 8.85, 11.05, 4.02, -0.2, {alto: 0.95, color: NEGRO, cada: 0.13});
  for (let i = 0; i <= 4; i++) {
    const x = 8.87 + i * 0.535;
    caja(x - 0.025, x + 0.025, 4.0, 5.85, -0.05, 0, 'metal', NEGRO);
  }
  caja(8.85, 11.05, 5.12, 5.18, -0.05, 0, 'metal', NEGRO);
  for (let i = 1; i < 16; i++) {
    const x = 8.85 + i * 0.1375;
    caja(x - 0.01, x + 0.01, 4.0, 5.15, -0.035, -0.01, 'metal', NEGRO);
  }
  // tiled ledge under the balcony
  cuad([8.75, 3.72, -0.4], [11.15, 3.72, -0.4], [11.15, 3.92, 0], [8.75, 3.92, 0], 'liso', TEJA);
  for (let i = 0; i < 10; i++) {
    const x = 8.8 + i * 0.235;
    cuad([x, 3.74, -0.4], [x + 0.1, 3.74, -0.4], [x + 0.1, 3.94, 0], [x, 3.94, 0], 'liso', TEJA2);
  }
  // little gabled canopy
  const px = 9.95, py = 6.42;
  for (const e of [8.5, 11.45]) {
    cuad([e, 5.97, -0.45], [px, py, -0.45], [px, py, 0], [e, 5.97, 0], 'liso', TEJA);
    cuad([e, 5.87, -0.45], [px, py - 0.1, -0.45], [px, py, -0.45], [e, 5.97, -0.45], 'liso', TEJA2);
    cuad([e, 5.87, -0.45], [px, py - 0.1, -0.45], [px, py - 0.1, 0], [e, 5.87, 0], 'liso', 0x3a322d);
    for (let i = 0; i < 6; i++) {
      const s = (i + 0.2) / 6, t = (i + 0.55) / 6;
      const xa = e + (px - e) * s, xb = e + (px - e) * t;
      const ya = 5.99 + 0.45 * s, yb = 5.99 + 0.45 * t;
      cuad([xa, ya, -0.46], [xb, yb, -0.46], [xb, yb, 0], [xa, ya, 0], 'liso', TEJA2);
    }
  }

  // stepped white moulding left of the balcony
  caja(8.18, 8.36, 4.95, 6.9, -0.08, 0.05, 'concreto', BLANCO);
  caja(8.18, 8.62, 4.8, 4.95, -0.08, 0.05, 'concreto', BLANCO);
  caja(8.47, 8.62, 4.4, 4.8, -0.08, 0.05, 'concreto', BLANCO);
  caja(8.47, 8.85, 4.25, 4.4, -0.08, 0.05, 'concreto', BLANCO);
  caja(8.7, 8.85, 3.95, 4.25, -0.08, 0.05, 'concreto', BLANCO);
  // matching steps on the right and edge pilaster
  caja(11.05, 11.2, 3.95, 4.3, -0.08, 0.05, 'concreto', BLANCO);
  caja(11.05, 11.5, 4.3, 4.44, -0.08, 0.05, 'concreto', BLANCO);
  caja(11.36, 11.5, 4.44, 4.7, -0.08, 0.05, 'concreto', BLANCO);
  caja(11.36, 11.9, 4.7, 4.84, -0.08, 0.05, 'concreto', BLANCO);
  caja(11.88, 12.1, 3.1, 6.3, -0.08, 0.05, 'concreto', 0xa9aca6);

  // ---------- rear ----------
  for (const x of [1.2, 4.6, 9.2]) {
    ventana('fondo', x, x + 1.6, 4.3, 5.6, F, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    caja(x - 0.08, x + 1.68, 4.18, 4.28, F, F + 0.1, 'concreto', BLANCO);
  }
  ventana('fondo', 1.5, 3.3, 1.0, 2.3, 15.3, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0});
  ventana('fondo', 8.6, 10.4, 1.0, 2.3, 15.3, {vidrio: VID, marco: BLANCO, nx: 2, saliente: 0});
}

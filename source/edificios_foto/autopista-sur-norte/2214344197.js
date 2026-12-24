export const medidas = { ancho: 7, fondo: 9, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OXIDO = 0x4a2c26, OXIDO2 = 0x5e3a31, OSCURO = 0x2b2726;
  const PLAFON = 0xb9bcb6, ACERO = 0x34332f;
  const VERDE = 0x35b39a, VERDE2 = 0x2a9c86, VERDE3 = 0x4cc4aa;
  const BLANCO = 0xc9cac5, PIEDRA = 0x8b7f6a, GRIS = 0x8d8d88;

  // station floor slab
  caja(0.02, 6.98, 0, 0.1, 0.02, 8.9, 'concreto', 0x85827b);

  // ---- low service building at the back ----
  const zb = 6.5, zf = 8.88, xa = 0.12, xb = 6.88;
  caja(xa, xb, 0, 5.3, zb, zf, 'liso', BLANCO);
  // stone / brick base
  pano('frente', xa, xb, 0.1, 2.75, zb - 0.02, 'ladrillo', PIEDRA);
  pano('izq', zb, zf, 0.1, 2.75, xa - 0.02, 'ladrillo', PIEDRA);
  pano('der', zb, zf, 0.1, 2.75, xb + 0.02, 'ladrillo', PIEDRA);
  caja(xa, xb, 2.72, 2.84, zb - 0.06, zb + 0.02, 'concreto', GRIS);
  // window band under the canopy
  ventana('frente', 0.45, 2.25, 2.95, 4.15, zb, {vidrio: 0x3a4a4c, marco: 0x4b4d4b, nx: 3, ny: 2});
  ventana('frente', 2.6, 4.4, 2.95, 4.15, zb, {vidrio: 0x5f8f78, marco: 0xd5d8d2, nx: 4, ny: 3});
  ventana('frente', 4.75, 6.55, 2.95, 4.15, zb, {vidrio: 0x3a4a4c, marco: 0x4b4d4b, nx: 3, ny: 2});
  // door and ground-floor glazing
  ventana('frente', 0.6, 2.6, 0.9, 2.45, zb - 0.02, {vidrio: 0x2c3638, marco: 0x55534e, nx: 3});
  ventana('frente', 3.1, 4.1, 0.1, 2.45, zb - 0.02, {vidrio: 0x2c3638, marco: 0x55534e, nx: 2});
  ventana('frente', 4.6, 6.4, 0.9, 2.45, zb - 0.02, {vidrio: 0x2c3638, marco: 0x55534e, nx: 3});
  // sides and back
  ventana('izq', 7.1, 8.3, 3.0, 4.1, xa, {vidrio: 0x3a4a4c, marco: 0x4b4d4b, nx: 2});
  ventana('der', 7.1, 8.3, 3.0, 4.1, xb, {vidrio: 0x3a4a4c, marco: 0x4b4d4b, nx: 2});
  ventana('fondo', 1.0, 2.4, 3.0, 4.0, zf, {vidrio: 0x3a4a4c, marco: 0x4b4d4b, nx: 2});
  ventana('fondo', 4.6, 6.0, 3.0, 4.0, zf, {vidrio: 0x3a4a4c, marco: 0x4b4d4b, nx: 2});
  // roof edge, deck and railing
  caja(0.06, 6.94, 5.2, 5.4, zb - 0.06, 8.94, 'liso', 0x4a4643);
  techo(0.2, 6.8, zb + 0.1, 8.8, 5.41, 'concreto', 0x77756f);
  const bar = {alto: 0.85, color: 0x85898a, cada: 1.3};
  baranda('frente', 0.15, 6.85, 5.4, 6.56, bar);
  baranda('fondo', 0.15, 6.85, 5.4, 8.84, bar);
  baranda('izq', 6.56, 8.84, 5.4, 0.15, bar);
  baranda('der', 6.56, 8.84, 5.4, 6.85, bar);
  caja(0.13, 6.87, 5.78, 5.82, 6.54, 6.58, 'metal', 0x85898a);

  // ---- large flat canopy ----
  const c0 = 0.05, c1 = 6.95, z0 = 0.08, z1 = 6.5;
  const yb = 4.35, yt = 5.05;
  // pale soffit, visible from below
  cuad([c0, yb, z0], [c1, yb, z0], [c1, yb, z1], [c0, yb, z1], 'liso', PLAFON);
  caja(c0, c1, yb, yb + 0.12, z0, z1, 'liso', PLAFON);
  // soffit panel joints
  for (let i = 1; i < 7; i++) {
    const x = c0 + (c1 - c0) * i / 7;
    cuad([x - 0.015, yb - 0.006, z0], [x + 0.015, yb - 0.006, z0],
         [x + 0.015, yb - 0.006, z1], [x - 0.015, yb - 0.006, z1], 'liso', 0x92958f);
  }
  // dark core behind the open truss
  caja(c0 + 0.22, c1 - 0.22, yb + 0.1, yt - 0.12, z0 + 0.22, z1, 'liso', OSCURO);
  techo(c0 + 0.22, c1 - 0.22, z0 + 0.22, z1, yt - 0.11, 'metal', 0x55504b);
  // truss chords
  for (const [a, b] of [[yb + 0.1, yb + 0.2], [yt - 0.09, yt]]) {
    caja(c0, c1, a, b, z0, z0 + 0.09, 'metal', OXIDO);
    caja(c0, c0 + 0.09, a, b, z0, z1, 'metal', OXIDO);
    caja(c1 - 0.09, c1, a, b, z0, z1, 'metal', OXIDO);
  }
  // truss web
  const d0 = yb + 0.18, d1 = yt - 0.07, w = 0.05;
  const nF = 22, pf = (c1 - c0 - w) / nF;
  for (let i = 0; i < nF; i++) {
    const a = c0 + i * pf, b = a + pf;
    const ya = i % 2 ? d1 : d0, yc = i % 2 ? d0 : d1, z = z0 + 0.04;
    cuad([a, ya, z], [a + w, ya, z], [b + w, yc, z], [b, yc, z], 'metal', OXIDO2);
    if (i % 2 === 0) caja(a, a + 0.035, d0, d1, z0 + 0.02, z0 + 0.06, 'metal', OXIDO);
  }
  const nL = 20, pl = (z1 - z0 - w) / nL;
  for (const x of [c0 + 0.04, c1 - 0.04]) {
    for (let i = 0; i < nL; i++) {
      const a = z0 + i * pl, b = a + pl;
      const ya = i % 2 ? d1 : d0, yc = i % 2 ? d0 : d1;
      cuad([x, ya, a], [x, ya, a + w], [x, yc, b + w], [x, yc, b], 'metal', OXIDO2);
      if (i % 2 === 0) caja(x - 0.02, x + 0.02, d0, d1, a, a + 0.035, 'metal', OXIDO);
    }
  }
  // cross beams on the canopy roof
  for (const z of [1.6, 3.2, 4.8]) {
    caja(c0 + 0.05, c1 - 0.05, yt - 0.13, yt - 0.03, z, z + 0.1, 'metal', OXIDO);
  }

  // ---- columns ----
  // solid dark steel columns
  for (const [x, z] of [[5.3, 1.7], [5.3, 4.9], [1.7, 4.9]]) {
    caja(x - 0.26, x + 0.26, 0.05, yb + 0.02, z - 0.17, z + 0.17, 'metal', ACERO);
    caja(x - 0.29, x - 0.22, 0.05, yb + 0.02, z - 0.21, z + 0.21, 'metal', 0x46443f);
    caja(x + 0.22, x + 0.29, 0.05, yb + 0.02, z - 0.21, z + 0.21, 'metal', 0x46443f);
  }
  // exposed lattice column
  const lx = 1.7, lz = 1.7, r = 0.24, t = 0.07;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x = lx + sx * (r - t / 2), z = lz + sz * (r - t / 2);
    caja(x - t / 2, x + t / 2, 0.05, yb + 0.02, z - t / 2, z + t / 2, 'metal', OXIDO);
  }
  const nc = 12, hc = (yb - 0.1) / nc;
  for (let i = 0; i < nc; i++) {
    const y = 0.1 + i * hc, s = i % 2 ? -1 : 1, e = r - 0.03, h = 0.05;
    for (const q of [-e, e]) {
      cuad([lx - s * e, y, lz + q], [lx - s * e, y + h, lz + q],
           [lx + s * e, y + hc, lz + q], [lx + s * e, y + hc - h, lz + q], 'metal', OXIDO2);
      cuad([lx + q, y, lz - s * e], [lx + q, y + h, lz - s * e],
           [lx + q, y + hc, lz + s * e], [lx + q, y + hc - h, lz + s * e], 'metal', OXIDO2);
    }
  }

  // ---- green site hoarding on a low kerb ----
  const hv = 2.1;
  caja(0.01, 6.99, 0, 0.2, 0.01, 0.17, 'concreto', 0x77716a);
  caja(0.01, 0.17, 0, 0.2, 0.01, zb, 'concreto', 0x77716a);
  caja(6.83, 6.99, 0, 0.2, 0.01, zb, 'concreto', 0x77716a);
  const tonos = [VERDE, VERDE3, VERDE, VERDE2, VERDE3, VERDE];
  const nf = 12, fw = 6.9 / nf;
  for (let i = 0; i < nf; i++) {
    const a = 0.05 + i * fw, dy = (i % 3) * 0.025;
    // gently folded cloth
    const za = i % 2 ? 0.05 : 0.1, zc = i % 2 ? 0.1 : 0.05;
    cuad([a, 0.12, za], [a + fw, 0.12, zc], [a + fw, hv - dy, zc], [a, hv - dy, za], 'liso', tonos[i % 6]);
  }
  const ns = 10, sw = (zb - 0.08) / ns;
  for (let i = 0; i < ns; i++) {
    const a = 0.08 + i * sw, dy = (i % 3) * 0.025;
    const p = i % 2 ? 0.05 : 0.1, q = i % 2 ? 0.1 : 0.05;
    cuad([p, 0.12, a], [q, 0.12, a + sw], [q, hv - dy, a + sw], [p, hv - dy, a], 'liso', tonos[i % 6]);
    cuad([7 - p, 0.12, a], [7 - q, 0.12, a + sw], [7 - q, hv - dy, a + sw], [7 - p, hv - dy, a], 'liso', tonos[(i + 2) % 6]);
  }
  // hoarding posts and top rail
  for (let i = 0; i <= 4; i++) {
    const x = 0.1 + i * 1.69;
    caja(x - 0.03, x + 0.03, 0, hv + 0.08, 0.09, 0.15, 'liso', VERDE2);
  }
  for (let i = 1; i <= 4; i++) {
    const z = i * 1.55;
    caja(0.09, 0.15, 0, hv + 0.08, z - 0.03, z + 0.03, 'liso', VERDE2);
    caja(6.85, 6.91, 0, hv + 0.08, z - 0.03, z + 0.03, 'liso', VERDE2);
  }
  caja(0.08, 6.92, 1.96, 2.01, 0.09, 0.13, 'liso', VERDE2);
  caja(0.09, 0.13, 1.96, 2.01, 0.09, zb, 'liso', VERDE2);
  caja(6.87, 6.91, 1.96, 2.01, 0.09, zb, 'liso', VERDE2);
}

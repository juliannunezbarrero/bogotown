export const medidas = { ancho: 6.6, fondo: 20.8, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.6;
  const BLANCO = 0xe4e5e6, LAD = 0xb0714f, NEGRO = 0x1c1d20, TEJA = 0xb8694a;
  const MARCO = 0xd5d7d8, VID = 0x46525c, MADERA = 0x7d5a35, GRIS = 0xb9bab8;

  // ---------- Main volumes ----------
  caja(0, W, 0, 4.75, 5.3, 17.5, 'concreto', BLANCO);
  caja(0, W, 4.75, 7.3, 4.3, 17.5, 'concreto', BLANCO);

  // ---------- Roof: thin eave slab and low-pitched sheets ----------
  caja(0, W, 7.3, 7.6, 3.95, 17.7, 'concreto', 0xd9dad8);
  caja(0, W, 7.54, 7.62, 3.9, 3.98, 'metal', 0x9b9d9c);
  inclinado(0, W, 7.6, 3.95, 8.2, 10.8, 'concreto', 0x8f8f8a);
  inclinado(0, W, 7.6, 17.7, 8.2, 10.8, 'concreto', 0x8f8f8a);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 7.6, 3.95], [x, 8.2, 10.8], [x, 7.6, 17.7], [x, 7.6, 10.8], 'concreto', BLANCO);
  }

  // ---------- Upper floor, front ----------
  caja(0, 1.1, 5.15, 7.3, 4.2, 4.3, 'ladrillo', LAD);
  caja(3.72, 4.42, 5.15, 7.3, 4.2, 4.3, 'ladrillo', LAD);
  caja(6.3, W, 5.15, 7.3, 4.2, 4.3, 'ladrillo', LAD);
  const v = { vidrio: VID, marco: MARCO, grosor: 0.05 };
  ventana('frente', 1.12, 1.55, 5.98, 7.26, 4.3, v);
  ventana('frente', 1.55, 3.3, 5.98, 7.26, 4.3, v);
  ventana('frente', 3.3, 3.7, 5.98, 7.26, 4.3, v);
  ventana('frente', 4.44, 4.84, 5.98, 7.26, 4.3, v);
  ventana('frente', 4.84, 6.28, 5.98, 7.26, 4.3, v);
  caja(1.1, 3.72, 5.9, 5.98, 4.2, 4.3, 'liso', 0xf0f0ee);
  caja(4.42, 6.3, 5.9, 5.98, 4.2, 4.3, 'liso', 0xf0f0ee);

  // ---------- Main floor, front ----------
  caja(0, 1.15, 2.25, 4.75, 5.0, 5.3, 'ladrillo', LAD);
  caja(1.15, 4.05, 2.25, 4.75, 5.0, 5.3, 'concreto', BLANCO);
  caja(4.05, 4.75, 2.25, 4.75, 5.0, 5.3, 'ladrillo', LAD);
  caja(6.35, W, 2.25, 4.75, 5.0, 5.3, 'ladrillo', LAD);
  const vb = { vidrio: 0x9fafb0, marco: 0x8d8579, grosor: 0.06 };
  ventana('frente', 1.17, 1.37, 2.95, 4.7, 5.0, vb);
  ventana('frente', 1.37, 3.68, 2.95, 4.7, 5.0, vb);
  ventana('frente', 3.68, 4.03, 2.95, 4.7, 5.0, vb);

  // Diamond lattice behind the large pane
  const xa = 1.45, xb = 3.6, ya = 3.03, yb = 4.62, zg = 4.945, t = 0.018;
  for (let k = -6; k < 9; k++) {
    const c = xa + k * 0.29;
    const s0 = Math.max(xa, c), s1 = Math.min(xb - t, c + (yb - ya));
    if (s1 - s0 < 0.08) continue;
    const h0 = ya + s0 - c, h1 = ya + s1 - c;
    cuad([s0, h0, zg], [s0 + t, h0, zg], [s1 + t, h1, zg], [s1, h1, zg], 'liso', 0xd3dcdb);
    const g0 = ya + yb - h0, g1 = ya + yb - h1;
    cuad([s0, g0, zg], [s0 + t, g0, zg], [s1 + t, g1, zg], [s1, g1, zg], 'liso', 0xd3dcdb);
  }
  caja(1.47, 1.67, 4.42, 4.6, 4.93, 5.0, 'liso', 0xd9c878);

  // Recessed double timber door
  caja(4.75, 6.35, 2.25, 4.65, 5.22, 5.3, 'liso', 0x5b3f26);
  caja(4.82, 5.52, 2.28, 4.58, 5.18, 5.22, 'liso', MADERA);
  caja(5.56, 6.28, 2.28, 4.58, 5.18, 5.22, 'liso', MADERA);
  caja(5.6, 5.64, 3.2, 3.45, 5.13, 5.18, 'metal', 0xc2a55a);
  caja(4.45, 4.6, 4.52, 4.66, 4.88, 5.0, 'liso', 0xe6e3d8);

  // ---------- Garage level ----------
  caja(0, W, 0, 2.25, 5.0, 5.3, 'concreto', BLANCO);
  caja(0.3, 5.35, 0.05, 2.1, 4.93, 5.0, 'metal', NEGRO);
  for (let i = 0; i < 18; i++) {
    const x = 0.38 + i * 0.275;
    caja(x, x + 0.18, 0.72, 1.98, 4.9, 4.93, 'liso', 0xb9bdb8);
  }
  for (const x of [1.93, 3.6]) caja(x, x + 0.09, 0.05, 2.1, 4.87, 4.93, 'metal', NEGRO);
  caja(0.3, 5.35, 0.55, 0.64, 4.87, 4.93, 'metal', NEGRO);

  // ---------- Stairs and landing on the right ----------
  const n = 12, z0 = 1.0, tr = 3.1 / n, ri = 2.25 / n;
  for (let i = 0; i < n; i++) {
    caja(5.45, W, 0, ri * (i + 1), z0 + i * tr, z0 + (i + 1) * tr, 'concreto', 0xa58d78);
    caja(5.5, 5.53, ri * (i + 1), ri * (i + 1) + 0.85, z0 + (i + 0.45) * tr, z0 + (i + 0.55) * tr, 'metal', NEGRO);
  }
  cuad([5.44, 0, z0], [5.44, 0, 4.1], [5.44, 2.4, 4.1], [5.44, 0.3, z0], 'concreto', BLANCO);
  cuad([5.515, 0.98, z0], [5.515, 1.04, z0], [5.515, 3.22, 4.1], [5.515, 3.12, 4.1], 'metal', NEGRO);
  caja(5.45, W, 0, 2.25, 4.1, 5.0, 'concreto', BLANCO);
  caja(4.7, 5.45, 2.1, 2.25, 4.1, 5.0, 'concreto', BLANCO);
  caja(4.75, 6.35, 2.2, 2.26, 5.0, 5.25, 'concreto', 0xa58d78);
  baranda('frente', 4.72, 5.5, 2.25, 4.14, { alto: 0.9, color: NEGRO, cada: 0.13 });
  baranda('izq', 4.14, 4.98, 2.25, 4.74, { alto: 0.9, color: NEGRO, cada: 0.13 });

  // ---------- Downpipe and roof lamp ----------
  caja(0.03, 0.13, 4.7, 7.35, 4.08, 4.2, 'metal', 0xc9cccd);
  caja(0.03, 0.33, 4.62, 4.74, 4.08, 4.2, 'metal', 0xc9cccd);
  caja(0.23, 0.33, 4.62, 4.74, 4.08, 5.0, 'metal', 0xc9cccd);
  caja(0.23, 0.33, 0.05, 4.74, 4.88, 5.0, 'metal', 0xc9cccd);
  caja(0.35, 0.39, 7.55, 7.95, 4.0, 4.04, 'metal', GRIS);
  caja(0.1, 0.39, 7.91, 7.95, 4.0, 4.04, 'metal', GRIS);
  caja(0.02, 0.2, 7.8, 7.93, 3.92, 4.1, 'metal', 0x8b8d8c);

  // ---------- Front yard ----------
  caja(0, W, 0, 0.05, 0, 5.0, 'ladrillo', 0x9b6552);
  caja(W - 0.1, W, 0, 2.4, 0.3, 5.0, 'concreto', BLANCO);
  caja(0, 0.08, 0, 0.45, 0.3, 5.0, 'concreto', BLANCO);
  caja(0.02, 0.07, 2.0, 2.06, 0.3, 5.0, 'metal', NEGRO);
  for (let i = 0; i < 31; i++) {
    const z = 0.4 + i * 0.15;
    caja(0.03, 0.055, 0.45, 2.0, z, z + 0.025, 'metal', NEGRO);
  }

  // ---------- Street enclosure: pillars, beam, clay-tile coping ----------
  caja(0, 0.27, 0, 2.42, 0, 0.3, 'concreto', BLANCO);
  caja(W - 0.2, W, 0, 2.42, 0, 0.3, 'concreto', BLANCO);
  caja(0, W, 2.38, 2.78, 0, 0.3, 'concreto', BLANCO);
  caja(0, W, 2.76, 2.84, -0.1, 0.4, 'concreto', 0x9a5a42);
  const nt = 30, tw = W / nt;
  for (let i = 0; i < nt; i++) {
    const a = i * tw, b = a + tw * 0.28, c = a + tw * 0.72, d = a + tw;
    const col = [TEJA, 0xa95c40, 0xc47a58][(i * 7 + (i >> 2)) % 3];
    const yf = 2.76, yr = 2.96, zf = -0.2, zr = 0.15, zb = 0.45, h = 0.085;
    for (const ze of [zf, zb]) {
      cuad([a, yf, ze], [b, yf + h, ze], [b, yr + h, zr], [a, yr, zr], 'liso', col);
      cuad([b, yf + h, ze], [c, yf + h, ze], [c, yr + h, zr], [b, yr + h, zr], 'liso', col);
      cuad([c, yf + h, ze], [d, yf, ze], [d, yr, zr], [c, yr + h, zr], 'liso', col);
    }
    cuad([a, yf, zf], [d, yf, zf], [c, yf + h, zf], [b, yf + h, zf], 'liso', 0x6f3d2c);
  }

  // ---------- Black steel gate ----------
  const g0 = 0.27, g1 = W - 0.2;
  caja(g0, g1, 2.26, 2.38, 0.08, 0.2, 'metal', NEGRO);
  caja(g0, g1, 2.08, 2.13, 0.1, 0.17, 'metal', NEGRO);
  caja(g0, g1, 0.82, 0.9, 0.09, 0.18, 'metal', NEGRO);
  caja(g0, g1, 0.05, 0.14, 0.09, 0.18, 'metal', NEGRO);
  for (const x of [g0, 2.78, 2.98, g1 - 0.09]) {
    caja(x, x + 0.09, 0.04, 2.38, 0.07, 0.2, 'metal', NEGRO);
  }
  const nb = 42;
  for (let i = 1; i < nb; i++) {
    const x = g0 + (g1 - g0) * i / nb;
    caja(x - 0.012, x + 0.012, 0.1, 2.3, 0.12, 0.145, 'metal', NEGRO);
    // small scroll ornaments
    if (i % 3 === 0) caja(x - 0.045, x + 0.045, 1.86, 1.94, 0.115, 0.15, 'metal', NEGRO);
  }

  // No-parking sign fixed to the gate
  const sx0 = 4.0, sx1 = 4.52, sy0 = 1.12, sy1 = 1.9, sz = 0.09;
  caja(sx0, sx1, sy0, sy1, sz, 0.13, 'liso', 0xf2f2f2);
  aviso('frente', sx0 + 0.02, sx1 - 0.02, sy0 + 0.02, sy0 + 0.23, sz - 0.006, 'PROHIBIDO PARQUEAR', { fondo: 0xf2f2f2, tinta: 0x1a1a1a });
  const cx = (sx0 + sx1) / 2, cy = 1.63, R = 0.22, r = 0.17;
  aviso('frente', cx - 0.1, cx + 0.1, cy - 0.12, cy + 0.12, sz - 0.006, 'P', { fondo: 0xf2f2f2, tinta: 0x1a1a1a });
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8, z = sz - 0.01;
    cuad([cx + R * Math.cos(a), cy + R * Math.sin(a), z], [cx + R * Math.cos(b), cy + R * Math.sin(b), z],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z], 'liso', 0xc92a2f);
  }
  cuad([cx - 0.145, cy + 0.11, sz - 0.012], [cx - 0.11, cy + 0.145, sz - 0.012],
       [cx + 0.145, cy - 0.11, sz - 0.012], [cx + 0.11, cy - 0.145, sz - 0.012], 'liso', 0xc92a2f);

  // ---------- Rear facade and patio (inferred) ----------
  ventana('fondo', 0.7, 2.9, 5.8, 7.1, 17.5, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 3.8, 5.9, 5.8, 7.1, 17.5, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 0.7, 3.2, 2.9, 4.4, 17.5, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 4.3, 5.7, 3.1, 4.4, 17.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 0.7, 2.7, 0.1, 2.15, 17.5, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(4.4, 5.3, 0.05, 2.1, 17.5, 17.56, 'metal', 0x6b6f70);
  caja(0, W, 0, 0.05, 17.5, 20.8, 'concreto', 0x9a9892);
  caja(0, 0.15, 0, 2.6, 17.5, 20.8, 'concreto', 0xd4d4d0);
  caja(W - 0.15, W, 0, 2.6, 17.5, 20.8, 'concreto', 0xd4d4d0);
  caja(0.15, W - 0.15, 0, 2.6, 20.65, 20.8, 'concreto', 0xd4d4d0);
}

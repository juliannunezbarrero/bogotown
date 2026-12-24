export const medidas = { ancho: 7.0, fondo: 24.3, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.0, D = 24.3;
  const OXIDO = 0x5a3a34, OXIDO2 = 0x38292a, COL = 0x35302f, BLANCO = 0xd6d6d2;
  const GRIS = 0x8c8b87, LADR = 0x9a5f49, NEGRO = 0x25272c, VERDE = 0x4fb79c;
  const VID = 0x46535c, MARCO = 0x2e3034;
  const ZB = 9.2;            // front plane of the rear volume
  const X0 = 0.12, X1 = 6.88, ZF = 24.18, H = 7.4;

  // floor of the covered forecourt
  caja(0, W, 0, 0.08, 0, ZB + 0.1, 'concreto', 0x8f8b84);

  // ---------- Canopy ----------
  caja(0.12, W - 0.12, 4.75, 5.2, 0.12, ZB + 0.05, 'concreto', 0xa29c90);
  caja(0.1, W - 0.1, 4.5, 5.15, 0.1, 0.2, 'liso', OXIDO2);
  caja(0.1, 0.2, 4.5, 5.15, 0.2, ZB, 'liso', OXIDO2);
  caja(W - 0.2, W - 0.1, 4.5, 5.15, 0.2, ZB, 'liso', OXIDO2);
  techo(0.12, W - 0.12, 0.12, ZB, 5.215, 'concreto', 0x77736c);

  // lattice chords
  for (const y of [4.42, 5.15]) {
    caja(0, W, y, y + 0.1, 0, 0.13, 'metal', OXIDO);
    caja(0, 0.13, y, y + 0.1, 0.13, ZB, 'metal', OXIDO);
    caja(W - 0.13, W, y, y + 0.1, 0.13, ZB, 'metal', OXIDO);
  }
  // lattice diagonals, front
  const ya = 4.5, yb = 5.17, t = 0.06;
  const nF = 20, sF = (W - t) / nF;
  for (let i = 0; i < nF; i++) {
    const a = i * sF, b = a + sF;
    const p = i % 2 ? yb : ya, q = i % 2 ? ya : yb;
    cuad([a, p, 0.04], [a + t, p, 0.04], [b + t, q, 0.04], [b, q, 0.04], 'metal', 0x7a4c42);
  }
  // lattice diagonals, sides
  const nS = 26, sS = (ZB - 0.2) / nS;
  for (const x of [0.04, W - 0.04]) {
    for (let i = 0; i < nS; i++) {
      const a = 0.1 + i * sS, b = a + sS;
      const p = i % 2 ? yb : ya, q = i % 2 ? ya : yb;
      cuad([x, p, a], [x, p, a + t], [x, q, b + t], [x, q, b], 'metal', 0x7a4c42);
    }
  }
  // ceiling beams and columns
  for (const z of [1.0, 6.4]) {
    caja(0.2, W - 0.2, 4.5, 4.78, z, z + 0.4, 'concreto', 0x6d675f);
    for (const x of [0.75, 5.75]) caja(x, x + 0.5, 0.05, 4.55, z - 0.05, z + 0.45, 'liso', COL);
  }
  // soffit lights
  for (const z of [2.8, 4.8]) caja(2.9, 4.1, 4.68, 4.77, z, z + 0.2, 'liso', 0xe4e3da);

  // ---------- Green site hoarding ----------
  caja(0.05, W - 0.05, 0.05, 2.15, 0.3, 0.36, 'liso', VERDE);
  for (let i = 0; i <= 4; i++) {
    const x = 0.05 + i * 1.7;
    caja(x, x + 0.08, 0.05, 2.25, 0.25, 0.41, 'liso', 0x3c9680);
  }
  for (let i = 0; i < 8; i++) {
    const x = 0.45 + i * 0.8;
    pano('frente', x, x + 0.16, 0.12, 2.1, 0.29, 'liso', i % 2 ? 0x6accb2 : 0x43a78d);
  }
  caja(0.05, W - 0.05, 2.1, 2.17, 0.27, 0.39, 'liso', 0x74cfb8);

  // ---------- Rear two-storey volume ----------
  caja(X0, X1, 0, H, ZB, ZF, 'liso', BLANCO);
  techo(X0 + 0.15, X1 - 0.15, ZB + 0.15, ZF - 0.15, H + 0.02, 'concreto', 0x77766f);
  // parapet
  caja(X0, X1, H - 0.02, H + 0.2, ZB, ZB + 0.15, 'concreto', GRIS);
  caja(X0, X1, H - 0.02, H + 0.2, ZF - 0.15, ZF, 'concreto', GRIS);
  caja(X0, X0 + 0.15, H - 0.02, H + 0.2, ZB + 0.15, ZF - 0.15, 'concreto', GRIS);
  caja(X1 - 0.15, X1, H - 0.02, H + 0.2, ZB + 0.15, ZF - 0.15, 'concreto', GRIS);

  // ground floor: brick base, glazing, shutter, entrance
  caja(X0, 2.6, 0.05, 2.3, ZB - 0.08, ZB + 0.02, 'ladrillo', 0x8d7461);
  ventana('frente', 0.35, 2.45, 2.4, 3.15, ZB, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  ventana('frente', 2.85, 4.75, 0.6, 3.1, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 5.0, 6.6, 0.1, 3.1, ZB, {vidrio: 0x3b464d, marco: MARCO, nx: 2, ny: 2});

  // dark fascia with lettering under the canopy
  caja(X0, X1, 3.3, 4.4, ZB - 0.14, ZB + 0.02, 'liso', NEGRO);
  aviso('frente', 2.5, 6.5, 3.45, 4.25, ZB - 0.16, 'LOGISMO', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 0.35, 2.2, 3.45, 4.25, ZB - 0.16, '', {fondo: 0xc9dccb, tinta: 0x3f8c62});

  // upper storey above the canopy
  caja(X0, X1, 5.2, 5.4, ZB - 0.06, ZB + 0.02, 'concreto', GRIS);
  ventana('frente', 0.6, 3.1, 5.75, 6.85, ZB, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 3.8, 6.3, 5.75, 6.85, ZB, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(0.45, 6.45, 6.95, 7.05, ZB - 0.15, ZB + 0.02, 'concreto', 0xbdbcb6);

  // ---------- Sides ----------
  // left: mostly blank party wall
  pano('izq', ZB + 0.1, ZF - 0.1, 0, 3.2, X0 - 0.02, 'ladrillo', 0x8d7461);
  caja(X0 - 0.06, X0 + 0.02, 3.2, 3.4, ZB, ZF, 'concreto', GRIS);
  // right: brick base, slab band and upper windows
  pano('der', ZB + 0.1, ZF - 0.1, 0, 3.2, X1 + 0.02, 'ladrillo', LADR);
  caja(X1 - 0.02, X1 + 0.06, 3.2, 3.4, ZB, ZF, 'concreto', GRIS);
  for (let i = 0; i < 4; i++) {
    const z = ZB + 1.2 + i * 3.5;
    ventana('der', z, z + 2.0, 5.2, 6.6, X1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('izq', z, z + 2.0, 5.5, 6.6, X0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }

  // ---------- Back ----------
  caja(X0, X1, 3.2, 3.4, ZF - 0.02, ZF + 0.05, 'concreto', GRIS);
  rejilla(0.4, 6.6, 4.5, 6.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.2});
  caja(0.8, 1.8, 0, 2.2, ZF - 0.02, ZF + 0.05, 'metal', 0x4a4d50);
  ventana('fondo', 2.8, 6.0, 1.2, 2.5, ZF, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});

  // ---------- Roof ----------
  const yr = H + 0.2;
  baranda('frente', X0 + 0.1, X1 - 0.1, yr, ZB + 0.08, {alto: 0.85, color: 0x55585b, cada: 0.9});
  baranda('izq', ZB + 0.1, ZF - 0.1, yr, X0 + 0.08, {alto: 0.85, color: 0x55585b, cada: 1.2});
  baranda('der', ZB + 0.1, ZF - 0.1, yr, X1 - 0.08, {alto: 0.85, color: 0x55585b, cada: 1.2});
  caja(1.2, 3.4, H, 8.35, 18.5, 21.5, 'concreto', 0x9a9891);
  caja(4.6, 5.7, H, 8.0, 13.5, 14.6, 'metal', 0x9fa3a5);
}

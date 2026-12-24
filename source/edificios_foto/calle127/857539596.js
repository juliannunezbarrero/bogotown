export const medidas = { ancho: 3.7, fondo: 7.6, alto: 5.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, AMARILLO = 0xf3b526, ROJO = 0xd0352b;
  const GRIS = 0x85888a, OSCURO = 0x35383b, VIDRIO = 0x27343a;

  // ---------- Canopy ----------
  const cx0 = 0.06, cx1 = 3.64, cz0 = 0.08, cz1 = 5.5;
  caja(cx0 + 0.05, cx1 - 0.05, 4.48, 4.56, cz0 + 0.05, cz1 - 0.05, 'liso', 0xc9c6bd);
  caja(cx0, cx1, 4.55, 4.7, cz0, cz1, 'liso', ROJO);
  caja(cx0, cx1, 4.7, 5.14, cz0, cz1, 'liso', AMARILLO);
  caja(cx0, cx1, 5.14, 5.26, cz0, cz1, 'liso', BLANCO);
  // perimeter parapet
  caja(cx0, cx1, 5.26, 5.5, cz0, cz0 + 0.12, 'liso', BLANCO);
  caja(cx0, cx1, 5.26, 5.5, cz1 - 0.12, cz1, 'liso', BLANCO);
  caja(cx0, cx0 + 0.12, 5.26, 5.5, cz0 + 0.12, cz1 - 0.12, 'liso', BLANCO);
  caja(cx1 - 0.12, cx1, 5.26, 5.5, cz0 + 0.12, cz1 - 0.12, 'liso', BLANCO);
  techo(cx0 + 0.12, cx1 - 0.12, cz0 + 0.12, cz1 - 0.12, 5.27, 'metal', 0xb4b5b2);
  // fascia panel joints
  for (let i = 1; i < 3; i++) {
    const x = cx0 + (cx1 - cx0) * i / 3;
    pano('frente', x - 0.008, x + 0.008, 5.14, 5.5, cz0 - 0.006, 'liso', 0xaaa9a4);
    pano('fondo', x - 0.008, x + 0.008, 5.14, 5.5, cz1 + 0.006, 'liso', 0xaaa9a4);
  }
  for (let i = 1; i < 5; i++) {
    const z = cz0 + (cz1 - cz0) * i / 5;
    pano('izq', z - 0.008, z + 0.008, 5.14, 5.5, cx0 - 0.006, 'liso', 0xaaa9a4);
    pano('der', z - 0.008, z + 0.008, 5.14, 5.5, cx1 + 0.006, 'liso', 0xaaa9a4);
  }
  // corner floodlight
  caja(0.1, 0.22, 5.5, 5.65, 0.1, 0.2, 'metal', OSCURO);
  // soffit lights
  for (const x of [0.75, 2.6]) for (const z of [1.0, 3.4])
    caja(x, x + 0.35, 4.45, 4.49, z, z + 0.35, 'liso', 0xf8f7ee);

  // pennants hanging from the canopy edge
  const colores = [0xeed765, 0xc9413c, 0xf0eadb];
  const nf = 14, pf = (cx1 - cx0) / nf;
  for (let i = 0; i < nf; i++) {
    const a = cx0 + i * pf, c = a + pf / 2;
    for (const z of [cz0 - 0.01, cz1 + 0.01])
      cuad([a + 0.03, 4.58, z], [a + pf - 0.03, 4.58, z], [c + 0.01, 4.37, z], [c - 0.01, 4.37, z], 'liso', colores[i % 3]);
  }
  const nl = 21, pl = (cz1 - cz0) / nl;
  for (let i = 0; i < nl; i++) {
    const a = cz0 + i * pl, c = a + pl / 2;
    for (const x of [cx0 - 0.01, cx1 + 0.01])
      cuad([x, 4.58, a + 0.03], [x, 4.58, a + pl - 0.03], [x, 4.37, c + 0.01], [x, 4.37, c - 0.01], 'liso', colores[i % 3]);
  }

  // ---------- Pump island and column ----------
  caja(0.1, 3.6, 0, 0.15, 1.55, 2.85, 'concreto', 0x9c9b96);
  caja(0.1, 3.6, 0.03, 0.13, 1.53, 1.55, 'liso', 0xd9b43a);
  caja(1.68, 2.02, 0.15, 4.5, 2.03, 2.37, 'liso', BLANCO);
  caja(1.64, 2.06, 0.15, 0.55, 1.99, 2.41, 'liso', AMARILLO);
  // column poster
  caja(1.6, 2.1, 1.3, 2.05, 1.98, 2.03, 'liso', 0xe4e2dc);
  pano('frente', 1.64, 2.06, 1.62, 2.01, 1.974, 'liso', 0xd9652d);
  pano('frente', 1.64, 2.06, 1.34, 1.6, 1.974, 'liso', 0x3a6796);

  for (const x of [0.42, 2.48]) {
    const w = 0.8, z0 = 1.92, z1 = 2.48;
    caja(x, x + w, 0.15, 0.85, z0, z1, 'liso', 0xe6e4dd);
    caja(x + 0.06, x + w - 0.06, 0.85, 1.75, z0 + 0.04, z1 - 0.04, 'metal', 0xa9adae);
    caja(x, x + 0.08, 0.85, 2.0, z0, z1, 'metal', 0xc8cac9);
    caja(x + w - 0.08, x + w, 0.85, 2.0, z0, z1, 'metal', 0xc8cac9);
    caja(x, x + w, 1.75, 2.12, z0, z1, 'liso', 0xe8e7e2);
    for (const [cara, p, s] of [['frente', z0, -1], ['fondo', z1, 1]]) {
      const q = p + s * 0.008;
      pano(cara, x + 0.05, x + 0.25, 0.2, 0.8, q, 'liso', AMARILLO);
      pano(cara, x + 0.29, x + 0.51, 0.2, 0.8, q, 'liso', ROJO);
      pano(cara, x + 0.55, x + 0.75, 0.2, 0.8, q, 'liso', AMARILLO);
      aviso(cara, x + 0.08, x + w - 0.08, 1.82, 2.06, q, 'Shell', {fondo: ROJO, tinta: 0xffffff});
      ventana(cara, x + 0.2, x + 0.6, 1.36, 1.68, p - s * 0.04, {vidrio: VIDRIO, marco: 0x4a4e50, grosor: 0.03, saliente: 0.03});
      // nozzles
      for (let k = 0; k < 3; k++) {
        const nx = x + 0.17 + k * 0.18;
        const za = s < 0 ? p - 0.03 : p - 0.05;
        caja(nx, nx + 0.08, 0.95, 1.24, za, za + 0.08, 'liso', k === 1 ? ROJO : 0x25282a);
      }
    }
    // side hoses
    caja(x - 0.05, x, 0.5, 1.8, 2.16, 2.21, 'liso', 0x202224);
    caja(x + w, x + w + 0.05, 0.5, 1.8, 2.16, 2.21, 'liso', 0x202224);
  }
  // island bollards
  for (const x of [0.14, 3.44])
    caja(x, x + 0.12, 0.15, 1.05, 1.65, 1.77, 'metal', 0x54595c);

  // ---------- Service building behind ----------
  const sx0 = 0.06, sx1 = 3.62, sz0 = 4.75, sz1 = 7.54;
  caja(sx0, sx1, 0, 3.55, sz0 + 0.45, sz1, 'liso', 0xd9d7d0);
  // front piers and recessed bay
  caja(sx0, sx0 + 0.3, 0, 2.75, sz0, sz0 + 0.45, 'liso', BLANCO);
  caja(sx1 - 0.48, sx1, 0, 2.75, sz0, sz0 + 0.45, 'liso', BLANCO);
  caja(1.62, 1.8, 0, 2.75, sz0 + 0.1, sz0 + 0.45, 'liso', BLANCO);
  caja(sx0, sx1, 2.75, 3.55, sz0, sz0 + 0.45, 'liso', BLANCO);
  // red banner on the right pier
  pano('frente', sx1 - 0.42, sx1 - 0.06, 0.35, 2.5, sz0 - 0.008, 'liso', 0xcb4a30);
  for (let i = 0; i < 5; i++)
    pano('frente', sx1 - 0.36, sx1 - 0.12, 0.55 + i * 0.38, 0.72 + i * 0.38, sz0 - 0.014, 'liso', 0xe8c3a8);
  // sign fascia
  caja(sx0, sx1, 2.88, 3.5, sz0 - 0.07, sz0, 'liso', 0xd6d4cd);
  aviso('frente', sx0 + 0.03, 1.58, 2.91, 3.47, sz0 - 0.08, 'Shell HELIX', {fondo: 0xf4bd35, tinta: 0xc9302a});
  aviso('frente', 1.6, 1.82, 2.91, 3.47, sz0 - 0.08, 'Mobil', {fondo: 0x202326, tinta: 0xffffff});
  aviso('frente', 1.84, sx1 - 0.03, 2.91, 3.47, sz0 - 0.08, 'Lubriquemos', {fondo: 0xf1f1ee, tinta: 0x24282c});
  // white lattice under the sign
  const tz = sz0 + 0.03, tx0 = sx0 + 0.3, tx1 = sx1 - 0.48;
  caja(tx0, tx1, 2.48, 2.53, tz, tz + 0.05, 'metal', 0xdcdcd8);
  const nt = 10, pt = (tx1 - tx0) / nt;
  for (let i = 0; i < nt; i++) {
    const a = tx0 + i * pt, b = a + pt;
    const ya = i % 2 ? 2.75 : 2.51, yb = i % 2 ? 2.51 : 2.75;
    cuad([a, ya - 0.015, tz + 0.02], [b, yb - 0.015, tz + 0.02], [b, yb + 0.015, tz + 0.02], [a, ya + 0.015, tz + 0.02], 'metal', 0xdcdcd8);
  }
  // glazed openings in the recess
  const gp = sz0 + 0.45;
  ventana('frente', 0.4, 1.58, 0.08, 2.45, gp, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 3});
  ventana('frente', 1.84, 3.1, 0.08, 2.45, gp, {vidrio: 0x1f2a2f, marco: OSCURO, nx: 3, ny: 2});
  // green band inside the bay
  caja(0.4, 1.58, 2.3, 2.46, gp - 0.1, gp, 'liso', 0x2f7d55);
  caja(1.84, 3.1, 2.3, 2.46, gp - 0.1, gp, 'liso', 0x2f7d55);

  // right side: dark shop with red V-Power signs
  pano('der', sz0 + 0.5, sz1 - 0.04, 0.02, 3.5, sx1 + 0.006, 'liso', 0x55565a);
  caja(sx1, sx1 + 0.04, 2.65, 3.2, sz0 + 0.1, sz1 - 0.1, 'liso', ROJO);
  aviso('der', sz0 + 0.14, 6.1, 2.69, 3.16, sx1 + 0.048, 'Shell V-Power', {fondo: ROJO, tinta: 0xffffff});
  aviso('der', 6.14, sz1 - 0.14, 2.69, 3.16, sx1 + 0.048, 'Shell V-Power', {fondo: ROJO, tinta: 0xffffff});
  ventana('der', 5.4, 6.4, 0.9, 2.35, sx1 + 0.006, {vidrio: VIDRIO, marco: 0xc6c8c7, saliente: 0.04, nx: 2});
  ventana('der', 6.55, 7.3, 0.06, 2.35, sx1 + 0.006, {vidrio: VIDRIO, marco: 0xc6c8c7, saliente: 0.04});

  // left side: white wall with a promotional panel
  pano('izq', sz0 + 0.1, sz1 - 0.1, 0, 0.35, sx0 - 0.006, 'liso', GRIS);
  aviso('izq', 5.0, 6.1, 1.0, 2.4, sx0 - 0.01, 'Combo', {fondo: 0x2b2523, tinta: 0xf2eee4});
  aviso('izq', sz0 + 0.1, sz1 - 0.1, 2.9, 3.45, sx0 - 0.01, 'Shell HELIX', {fondo: 0xf4bd35, tinta: 0xc9302a});

  // back: service door and high windows
  caja(0.45, 1.35, 0, 2.15, sz1, sz1 + 0.03, 'metal', GRIS);
  ventana('fondo', 1.8, 3.2, 1.7, 2.4, sz1, {vidrio: VIDRIO, marco: 0xb9bbb9, saliente: 0.04, nx: 3});

  // service building roof
  techo(sx0, sx1, sz0, sz1, 3.56, 'metal', 0x9a9c9a);
  caja(sx0, sx1, 3.55, 3.7, sz1 - 0.1, sz1, 'liso', BLANCO);
  caja(sx0, sx0 + 0.1, 3.55, 3.7, sz0, sz1 - 0.1, 'liso', BLANCO);
  caja(sx1 - 0.1, sx1, 3.55, 3.7, sz0, sz1 - 0.1, 'liso', BLANCO);
  for (let i = 1; i < 8; i++) {
    const x = sx0 + 0.1 + i * 0.42;
    caja(x, x + 0.04, 3.55, 3.6, sz0 + 0.05, sz1 - 0.1, 'metal', 0x8b8e8d);
  }
  // rear canopy supports, standing on the service building
  caja(0.35, 0.55, 3.55, 4.5, 5.05, 5.25, 'liso', BLANCO);
  caja(3.1, 3.3, 3.55, 4.5, 5.05, 5.25, 'liso', BLANCO);
}

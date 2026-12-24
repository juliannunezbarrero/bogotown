export const medidas = { ancho: 3.1, fondo: 23.8, alto: 4.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9674a, CON = 0xa7a398, GAL = 0x9a9f9f, BLA = 0xdcdbd4;
  const AMA = 0xf2d21f, NEG = 0x1d1e20, VID = 0x35424a;

  // Paved lot, joins everything together
  caja(0, 3.1, 0, 0.06, 0, 23.8, 'concreto', 0x8d8980);

  // White perimeter walls of the car park
  caja(0, 0.12, 0, 2.7, 0.4, 23.8, 'liso', BLA);
  caja(0.12, 3.1, 0, 2.7, 23.65, 23.8, 'liso', BLA);
  caja(0, 0.16, 2.7, 2.78, 0.4, 23.8, 'concreto', CON);

  // ---------- Brick booth ----------
  const bx = 1.42, bz0 = 0.2, bz1 = 3.3;
  caja(bx, 3.1, 0, 2.2, bz0, bz1, 'ladrillo', LAD);
  caja(bx - 0.03, 3.1, 0, 0.16, bz0 - 0.03, bz1 + 0.03, 'concreto', 0x8f8b82);
  // Heavy concrete roof slab
  caja(bx - 0.14, 3.1, 2.2, 2.52, -0.22, bz1 + 0.2, 'concreto', CON);
  caja(bx - 0.14, 3.1, 2.52, 2.56, -0.22, bz1 + 0.2, 'concreto', 0x86837a);
  // Attendant's window, sill and lintel
  ventana('frente', 1.72, 2.98, 1.08, 2.04, bz0, {vidrio: VID, marco: 0x5a5e60, nx: 2, ny: 1, grosor: 0.05});
  caja(1.62, 3.08, 0.96, 1.06, bz0 - 0.1, bz0, 'concreto', 0xb8b4a9);
  caja(1.62, 3.08, 2.07, 2.2, bz0 - 0.05, bz0, 'concreto', CON);
  // Side window and door toward the yard
  ventana('izq', 0.7, 1.7, 1.08, 2.0, bx, {vidrio: VID, marco: 0x5a5e60, nx: 2});
  caja(bx - 0.04, bx, 0.06, 2.08, 2.1, 2.95, 'metal', 0x6b7073);
  // Rear window
  ventana('fondo', 1.8, 2.75, 1.1, 2.0, bz1, {vidrio: VID, marco: 0x5a5e60, nx: 2});

  // ---------- Fence with diamond mesh ----------
  const mesh = (a0, a1, y0, y1, z, s) => {
    const w = 0.009, h = y1 - y0;
    for (let c = a0 - h + s; c < a1 - 0.01; c += s) {
      const xa = Math.max(a0, c), xb = Math.min(a1, c + h);
      if (xb - xa < 0.03) continue;
      const ya = y0 + xa - c, yb = y0 + xb - c;
      cuad([xa, ya - w, z], [xb, yb - w, z], [xb, yb + w, z], [xa, ya + w, z], 'metal', GAL);
      const ma = y0 + y1 - ya, mb = y0 + y1 - yb;
      cuad([xa, ma - w, z], [xb, mb - w, z], [xb, mb + w, z], [xa, ma + w, z], 'metal', GAL);
    }
  };
  const post = (x, h) => caja(x, x + 0.06, 0, h, 0.02, 0.08, 'metal', GAL);
  post(0.2, 2.3);
  post(1.3, 2.3);
  post(1.52, 2.2);
  post(3.04, 2.2);
  // Gate panel
  caja(0.2, 1.36, 2.24, 2.3, 0.02, 0.08, 'metal', GAL);
  caja(0.2, 1.36, 0.1, 0.16, 0.02, 0.08, 'metal', GAL);
  caja(0.2, 1.36, 1.17, 1.21, 0.03, 0.07, 'metal', GAL);
  mesh(0.26, 1.3, 0.16, 2.24, 0.05, 0.14);
  // Panel in front of the booth
  caja(1.3, 3.1, 1.02, 1.07, 0.02, 0.08, 'metal', GAL);
  caja(1.52, 3.1, 0.1, 0.15, 0.02, 0.08, 'metal', GAL);
  caja(1.52, 3.1, 2.14, 2.2, 0.02, 0.08, 'metal', GAL);
  mesh(1.58, 3.04, 1.07, 2.14, 0.05, 0.14);

  // ---------- Sign pole and parking sign ----------
  caja(0.03, 0.17, 0, 4.35, -0.06, 0.08, 'metal', NEG);
  for (let i = 0; i < 4; i++) {
    caja(0.02, 0.18, 0.15 + i * 0.4, 0.35 + i * 0.4, -0.07, 0.09, 'liso', AMA);
  }
  const sx0 = 0.17, sx1 = 1.62, sy0 = 2.62, sy1 = 4.12;
  caja(sx0, sx1, sy0, sy1, -0.04, 0.04, 'liso', AMA);
  aviso('frente', sx0 + 0.03, sx1 - 0.03, 3.38, 3.88, -0.06, 'PARQUEADERO', {fondo: AMA, tinta: NEG});
  aviso('frente', sx0 + 0.03, sx1 - 0.03, 2.86, 3.36, -0.06, 'PUBLICO', {fondo: AMA, tinta: NEG});
  aviso('fondo', sx0 + 0.03, sx1 - 0.03, 2.9, 3.84, 0.06, 'PARQUEADERO', {fondo: AMA, tinta: NEG});
  // Black and yellow hazard stripes
  for (const y of [sy0 + 0.02, sy1 - 0.2]) {
    for (let i = 0; i < 8; i++) {
      const x = sx0 + 0.02 + i * 0.17;
      cuad([x, y, -0.055], [x + 0.08, y, -0.055], [x + 0.18, y + 0.18, -0.055], [x + 0.1, y + 0.18, -0.055], 'liso', NEG);
    }
  }
  // Brace from the sign down to the booth slab
  caja(1.5, 1.56, 2.5, 2.7, -0.03, 0.03, 'metal', NEG);

  // ---------- Light parking shelter at the back ----------
  const t0 = 12, t1 = 23.8;
  for (let i = 0; i < 4; i++) {
    const z = t0 + 0.2 + i * 3.7;
    caja(2.96, 3.06, 0, 2.8, z, z + 0.1, 'metal', 0x7d8283);
    caja(0.12, 3.06, 2.68, 2.8, z, z + 0.1, 'metal', 0x7d8283);
  }
  caja(0, 3.1, 2.78, 2.86, t0, t1, 'metal', 0xc9ccca);
  for (let i = 0; i < 20; i++) {
    const z = t0 + 0.3 + i * 0.58;
    caja(0, 3.1, 2.86, 2.89, z, z + 0.06, 'metal', 0xb4b8b6);
  }
  caja(0, 3.1, 2.7, 2.9, t0 - 0.05, t0, 'metal', 0xe0e1dd);
}

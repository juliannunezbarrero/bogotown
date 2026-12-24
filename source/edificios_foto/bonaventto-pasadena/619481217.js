export const medidas = { ancho: 9, fondo: 24.3, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c08f, CREMA2 = 0xcbb383, VERDE = 0x2f5a45, VERDEC = 0x5f9079;
  const BLANCO = 0xe6e6e2, TEJA = 0x8d7f76, GRIS = 0x8f8b84, VID = 0x8d989e, OSC = 0x3b454b;

  // ---------- Main two-storey volume, set back behind the front patio ----------
  const F = 4.5, B = 15.1;
  caja(0, 9, 0, 6.75, F, B, 'concreto', CREMA);
  caja(0, 9, 6.75, 6.97, F - 0.3, B, 'liso', VERDE);

  // low pitched roof with gables
  const zr = 9.8, yr = 7.8, ye = 6.97;
  cuad([0, ye, F - 0.3], [9, ye, F - 0.3], [9, yr, zr], [0, yr, zr], 'concreto', TEJA);
  cuad([0, yr, zr], [9, yr, zr], [9, ye, B], [0, ye, B], 'concreto', TEJA);
  for (const x of [0, 9]) {
    cuad([x, ye, F - 0.3], [x, ye, B], [x, yr, zr + 0.02], [x, yr, zr - 0.02], 'concreto', CREMA2);
  }
  caja(0, 9, yr - 0.05, yr + 0.06, zr - 0.12, zr + 0.12, 'concreto', 0x7a6c64);
  // chimneys
  caja(1.3, 1.9, 7.2, 8.3, 8.6, 9.2, 'concreto', CREMA2);
  caja(1.2, 2.0, 8.3, 8.4, 8.5, 9.3, 'concreto', GRIS);
  caja(5.2, 5.6, 7.2, 8.15, 9.0, 9.4, 'concreto', GRIS);

  // upper windows of the main facade
  ventana('frente', 3.2, 4.85, 4.5, 6.3, F, {vidrio: VID, marco: BLANCO, nx: 4, ny: 5, grosor: 0.07});
  caja(3.1, 4.95, 4.28, 4.5, F - 0.2, F, 'liso', VERDE);
  ventana('frente', 5.2, 6.65, 4.5, 6.3, F, {vidrio: 0xa9b0b3, marco: BLANCO, grosor: 0.06});
  ventana('frente', 6.65, 7.15, 4.5, 5.9, F, {vidrio: 0xa9b0b3, marco: BLANCO, grosor: 0.06});
  ventana('frente', 6.65, 7.15, 5.9, 6.3, F, {vidrio: VID, marco: BLANCO, grosor: 0.06});
  ventana('frente', 7.15, 8.45, 4.5, 6.3, F, {vidrio: 0xa9b0b3, marco: BLANCO, grosor: 0.06});
  caja(5.1, 8.55, 4.28, 4.5, F - 0.2, F, 'liso', VERDE);

  // ground floor behind the gate
  ventana('frente', 2.3, 4.5, 0.95, 2.6, F, {vidrio: OSC, marco: BLANCO, nx: 6, ny: 1});
  caja(2.2, 4.6, 0.73, 0.95, F - 0.18, F, 'liso', VERDE);
  caja(0.7, 1.65, 0, 2.2, F - 0.06, F, 'liso', 0x5a3d2a);
  // small entrance volume at the right of the patio
  caja(5.3, 8.8, 0, 2.9, 3.0, F, 'concreto', CREMA);
  caja(5.2, 8.8, 2.9, 3.02, 2.9, F, 'liso', VERDE);
  ventana('frente', 5.55, 6.15, 1.45, 2.15, 3.0, {vidrio: OSC, marco: BLANCO, grosor: 0.1, saliente: 0.12});

  // patio floor and side walls
  caja(0, 9, 0, 0.06, 0.5, F, 'ladrillo', 0x8b6257);
  caja(0, 0.2, 0, 3.0, 0.8, F, 'concreto', CREMA2);
  caja(8.8, 9, 0, 3.0, 0.8, F, 'concreto', CREMA2);

  // ---------- Street wall ----------
  const Z0 = 0.5, Z1 = 0.8;
  const g0 = 1.7, g1 = 5.7, gt = 2.85;
  const a0 = 6.4, a1 = 8.3, sill = 0.8, spr = 1.75, cx = 7.35, r = 0.95, top = 3.0;
  caja(0, g0, 0, top, Z0, Z1, 'concreto', CREMA);
  caja(g0, g1, gt, top, Z0, Z1, 'concreto', CREMA);
  caja(g1, a0, 0, top, Z0, Z1, 'concreto', CREMA);
  caja(a1, 9, 0, top, Z0, Z1, 'concreto', CREMA);
  caja(a0, a1, 0, sill, Z0, Z1, 'concreto', CREMA);
  // arch spandrels and soffit
  const N = 16;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const xa = cx + r * Math.cos(t0), ya = spr + r * Math.sin(t0);
    const xb = cx + r * Math.cos(t1), yb = spr + r * Math.sin(t1);
    for (const z of [Z0, Z1]) {
      cuad([xa, ya, z], [xb, yb, z], [xb, top, z], [xa, top, z], 'concreto', CREMA);
    }
    cuad([xa, ya, Z0], [xb, yb, Z0], [xb, yb, Z1], [xa, ya, Z1], 'concreto', CREMA2);
  }

  // flat bar between two points, in a plane parallel to the facade
  const barra = (xa, ya, xb, yb, z, w) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    if (L < 0.001) return;
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'metal', BLANCO);
  };

  // garage gate: white frame with sunburst bars
  const zg = 0.6, gb = 0.08;
  caja(g0, g0 + 0.12, 0, gt, 0.54, 0.66, 'metal', BLANCO);
  caja(g1 - 0.12, g1, 0, gt, 0.54, 0.66, 'metal', BLANCO);
  caja(g0, g1, gt - 0.12, gt, 0.54, 0.66, 'metal', BLANCO);
  caja(g0, g1, 0, 0.14, 0.54, 0.66, 'metal', BLANCO);
  const gx = 3.7, hw = 1.92, hh = gt - 0.08 - gb;
  const R = 38;
  for (let i = 1; i < R; i++) {
    const t = Math.PI * i / R, c = Math.cos(t), s = Math.sin(t);
    const k = Math.min(hw / Math.max(Math.abs(c), 0.0001), hh / s);
    barra(gx + 0.1 * c, gb + 0.1 * s, gx + k * c, gb + k * s, zg, 0.032);
  }
  for (let i = 0; i < 24; i++) {
    const t0 = Math.PI * i / 24, t1 = Math.PI * (i + 1) / 24;
    barra(gx + 1.35 * Math.cos(t0), gb + 1.35 * Math.sin(t0),
          gx + 1.35 * Math.cos(t1), gb + 1.35 * Math.sin(t1), zg - 0.015, 0.045);
  }

  // arched opening: sunburst grille
  const base = spr - sill;
  for (let i = 1; i < 24; i++) {
    const t = Math.PI * i / 24, c = Math.cos(t), s = Math.sin(t);
    let k = base * s + Math.sqrt(Math.max(0, r * r - base * base * c * c));
    if (sill + k * s < spr) k = r / Math.max(Math.abs(c), 0.0001);
    barra(cx, sill, cx + k * c, sill + k * s, 0.65, 0.028);
  }
  for (let i = 0; i < 14; i++) {
    const t0 = Math.PI * i / 14, t1 = Math.PI * (i + 1) / 14;
    barra(cx + 0.5 * Math.cos(t0), sill + 0.5 * Math.sin(t0),
          cx + 0.5 * Math.cos(t1), sill + 0.5 * Math.sin(t1), 0.635, 0.035);
  }

  // plaque and meter box beside the gate
  caja(0.75, 1.1, 1.35, 1.6, Z0 - 0.02, Z0, 'liso', 0x24365f);
  caja(1.25, 1.42, 1.3, 1.56, Z0 - 0.03, Z0, 'liso', 0xc2ab7c);

  // green sloped coping over the street wall
  const c0 = 0.25, c1 = 1.3, c2 = 1.6, cb = 2.95, cm = 3.15, ct = 3.55;
  caja(0, 9, cb, cm, c0, c2, 'liso', VERDE);
  cuad([0, cm, c0], [9, cm, c0], [9, ct, c1], [0, ct, c1], 'concreto', VERDEC);
  techo(0, 9, c1, c2, ct, 'concreto', VERDEC);
  pano('fondo', 0, 9, cm, ct, c2, 'concreto', VERDEC);
  for (const x of [0, 9]) {
    cuad([x, cm, c0], [x, cm, c2], [x, ct, c2], [x, ct, c1], 'concreto', VERDEC);
  }

  // ---------- Rear volumes, following the lot ----------
  caja(5.15, 9, 0, 5.8, B, 18.05, 'concreto', CREMA2);
  caja(5.15, 9, 5.8, 5.95, B, 18.05, 'concreto', GRIS);
  caja(2.45, 9, 0, 3.0, 18.05, 24.15, 'concreto', CREMA2);
  caja(2.45, 9, 3.0, 3.15, 18.05, 24.15, 'concreto', GRIS);

  // rear and patio windows
  ventana('fondo', 0.8, 2.3, 4.3, 5.8, B, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 3.0, 4.5, 4.3, 5.8, B, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 0.8, 2.3, 0.9, 2.4, B, {vidrio: OSC, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 3.0, 4.2, 0.1, 2.3, B, {vidrio: OSC, marco: BLANCO, nx: 2, ny: 1});
  ventana('izq', 15.8, 17.3, 0.9, 2.3, 5.15, {vidrio: OSC, marco: BLANCO, nx: 2, ny: 1});
  ventana('izq', 15.8, 17.3, 3.8, 5.1, 5.15, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 6.2, 8.0, 3.9, 5.2, 18.05, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('fondo', 3.2, 4.8, 1.0, 2.3, 24.15, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 6.4, 8.0, 1.0, 2.3, 24.15, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
}

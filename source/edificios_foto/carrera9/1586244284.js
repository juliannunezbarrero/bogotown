export const medidas = { ancho: 13.5, fondo: 20.1, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa98a70, BRICK2 = 0x8f7159, STONE = 0xd3c6ae, STONE2 = 0xc6b89f, JOINT = 0x9d917c;
  const GLASS = 0x9db0ba, DARK = 0x3c464b, FRAME = 0xc3c8c9, RAIL = 0x77776f, GATE = 0x747669, GATED = 0x33352f;
  const H = 2.8, B0 = 3.1, BH = 1.05, TOP = B0 + 5 * H, PAR = TOP + 1.0;
  const ZB = 19.9;

  // ---------- main volumes ----------
  caja(0.05, 13.45, 0, B0, 0.5, ZB, 'ladrillo', BRICK);
  caja(0.05, 13.45, B0, TOP + 0.1, 1.6, ZB, 'ladrillo', BRICK);
  caja(0.05, 4.9, B0, TOP + 0.1, 0, 1.6, 'ladrillo', BRICK);
  caja(9.5, 13.45, B0, TOP + 0.1, 0, 1.6, 'ladrillo', BRICK);

  // ---------- horizontal steel rails ----------
  function riel(x0, x1, y, z, n) {
    const h = 0.16 * n;
    for (let k = 1; k <= n; k++) caja(x0, x1, y + 0.16 * k - 0.04, y + 0.16 * k, z, z + 0.04, 'metal', RAIL);
    const m = Math.max(1, Math.round((x1 - x0) / 1.3));
    for (let k = 0; k <= m; k++) {
      const x = x0 + (x1 - x0 - 0.04) * k / m;
      caja(x, x + 0.04, y - 0.02, y + h, z + 0.01, z + 0.05, 'metal', RAIL);
    }
  }
  function rielLado(x, z0, z1, y, n) {
    for (let k = 1; k <= n; k++) caja(x, x + 0.04, y + 0.16 * k - 0.04, y + 0.16 * k, z0, z1, 'metal', RAIL);
    caja(x, x + 0.04, y - 0.02, y + 0.16 * n, z1 - 0.05, z1, 'metal', RAIL);
  }
  function juntas(x0, x1, b, z) {
    pano('frente', x0, x1, b + 0.62, b + 0.65, z - 0.012, 'liso', JOINT);
  }
  // hollow balcony with stone parapet
  function balcon(x0, x1, b, zf, n) {
    caja(x0, x1, b, b + 0.25, zf, 1.6, 'concreto', STONE2);
    caja(x0, x1, b + 0.25, b + BH, zf, zf + 0.14, 'concreto', STONE);
    juntas(x0, x1, b, zf);
    riel(x0 + 0.02, x1 - 0.02, b + BH, zf + 0.04, n);
  }
  function retorno(x0, x1, b, zf, z1) {
    caja(x0, x1, b + 0.25, b + BH, zf + 0.14, z1, 'concreto', STONE);
    rielLado((x0 + x1) / 2 - 0.02, zf + 0.06, z1, b + BH, 3);
  }

  // ---------- glazed bays ----------
  const bays = [[0.25, 4.9], [9.5, 13.3]];
  for (let s = 0; s < 2; s++) {
    const xa = bays[s][0], xb = bays[s][1];
    caja(xa, xb, B0, TOP, -0.8, 0, 'concreto', STONE2);
    for (let i = 0; i < 5; i++) {
      const b = B0 + i * H;
      const l = xa - 0.1, r = xb + 0.1;
      caja(l, r, b, b + BH, -1.0, 0, 'concreto', STONE);
      juntas(l, r, b, -1.0);
      pano('izq', -1.0, 0, b + 0.62, b + 0.65, l - 0.012, 'liso', JOINT);
      pano('der', -1.0, 0, b + 0.62, b + 0.65, r + 0.012, 'liso', JOINT);
      const y0 = b + BH, y1 = b + H;
      ventana('frente', xa, xb, y0, y1, -0.8, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1, grosor: 0.06});
      ventana('izq', -0.78, -0.02, y0, y1, xa, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.04});
      ventana('der', -0.78, -0.02, y0, y1, xb, {vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.04});
      // partially drawn blinds behind some panes
      if ((i + s) % 3 === 1) {
        const w = (xb - xa) / 3;
        pano('frente', xa + 0.07, xa + w - 0.05, y1 - 0.8, y1 - 0.06, -0.825, 'vidrio', 0xc3cec4);
      }
      riel(l + 0.02, r - 0.02, y0, -0.97, 2);
      rielLado(l + 0.02, -0.95, -0.02, y0, 2);
      rielLado(r - 0.06, -0.95, -0.02, y0, 2);
    }
    // crowning parapet
    caja(xa - 0.1, xb + 0.1, TOP, PAR, -1.0, 0.1, 'concreto', STONE);
    juntas(xa - 0.1, xb + 0.1, TOP - 0.1, -1.0);
    riel(xa - 0.06, xb + 0.06, PAR, -0.9, 2);
    rielLado(xa - 0.06, -0.88, 0.05, PAR, 2);
    rielLado(xb + 0.02, -0.88, 0.05, PAR, 2);
  }

  // ---------- brick shafts and stone fin in the centre ----------
  caja(4.9, 5.7, B0, 19.6, 0, 3.0, 'ladrillo', BRICK);
  caja(4.85, 5.75, 19.6, 19.8, -0.05, 3.05, 'concreto', STONE2);
  caja(8.9, 9.5, B0, 19.2, -0.05, 2.6, 'ladrillo', BRICK);
  caja(8.86, 9.54, 19.2, 19.35, -0.1, 2.65, 'concreto', STONE2);
  caja(7.1, 7.4, B0, 18.5, -0.6, 1.7, 'concreto', STONE);
  for (let k = 1; k < 17; k++) {
    const y = B0 + 0.9 * k;
    pano('der', -0.6, 1.6, y, y + 0.03, 7.412, 'liso', JOINT);
    pano('izq', -0.6, 1.6, y, y + 0.03, 7.088, 'liso', JOINT);
    pano('frente', 7.1, 7.4, y, y + 0.03, -0.612, 'liso', JOINT);
  }

  // back walls of the recesses: stone lining and glazed doors
  for (let i = 0; i < 5; i++) {
    const b = B0 + i * H;
    pano('frente', 7.4, 8.9, b + 0.25, b + H, 1.58, 'concreto', STONE2);
    ventana('frente', 7.55, 8.75, b + 0.25, b + 2.4, 1.57, {vidrio: DARK, marco: FRAME, nx: 2, ny: 1});
    ventana('frente', 5.95, 6.85, b + 0.25, b + 2.4, 1.59, {vidrio: DARK, marco: FRAME});
  }

  // ---------- staggered balconies ----------
  // floor 2: free-standing box over the entrance
  balcon(5.02, 8.95, B0, -0.85, 3);
  retorno(5.02, 5.16, B0, -0.85, 0);
  retorno(8.81, 8.95, B0, -0.85, 0);
  // floors 3 and 5: the left band runs on to the fin, right half set back
  for (let i = 1; i < 4; i += 2) {
    const b = B0 + i * H;
    balcon(4.98, 7.42, b, -1.0, 3);
    retorno(7.28, 7.42, b, -1.0, 0.1);
    balcon(7.42, 8.9, b, 0.1, 3);
  }
  // floor 4: the right band runs on to the left, past the fin
  {
    const b = B0 + 2 * H;
    balcon(6.5, 9.42, b, -1.0, 3);
    retorno(6.5, 6.64, b, -1.0, 0.1);
    balcon(5.7, 6.5, b, 0.1, 3);
  }
  // floor 6: both halves set back
  {
    const b = B0 + 4 * H;
    balcon(5.7, 7.1, b, 0.1, 3);
    balcon(7.4, 8.9, b, 0.1, 3);
  }
  // cover of the central recess
  caja(5.7, 8.9, TOP, TOP + 0.2, 0.1, 1.7, 'concreto', STONE2);
  caja(5.7, 8.9, TOP + 0.2, PAR, 0.1, 0.26, 'concreto', STONE);
  juntas(5.7, 7.1, TOP - 0.1, 0.1);
  juntas(7.4, 8.9, TOP - 0.1, 0.1);
  riel(5.72, 7.08, PAR, 0.15, 2);
  riel(7.42, 8.88, PAR, 0.15, 2);

  // ---------- ground floor ----------
  const piers = [[0.05, 0.5], [4.2, 5.0], [8.4, 9.65], [13.1, 13.45]];
  for (const q of piers) caja(q[0], q[1], 0, B0, 0, 0.5, 'ladrillo', BRICK);
  const vanos = [[0.5, 4.2], [5.0, 8.4], [9.65, 13.1]];
  for (const q of vanos) {
    caja(q[0], q[1], 2.65, B0, 0, 0.5, 'ladrillo', BRICK);
    // soldier course above each opening
    pano('frente', q[0], q[1], 2.65, 2.87, -0.012, 'ladrillo', BRICK2);
    const n = Math.round((q[1] - q[0]) / 0.16);
    for (let k = 1; k < n; k++) {
      const x = q[0] + (q[1] - q[0]) * k / n;
      pano('frente', x - 0.008, x + 0.008, 2.65, 2.87, -0.02, 'liso', 0xb8a48e);
    }
  }
  // louvred garage doors
  function porton(x0, x1) {
    pano('frente', x0, x1, 0, 2.65, 0.46, 'metal', GATED);
    caja(x0, x0 + 0.1, 0, 2.65, 0.18, 0.5, 'metal', GATE);
    caja(x1 - 0.1, x1, 0, 2.65, 0.18, 0.5, 'metal', GATE);
    caja(x0 + 0.1, x1 - 0.1, 2.5, 2.65, 0.18, 0.5, 'metal', GATE);
    const n = 14, st = 2.45 / n;
    for (let k = 0; k < n; k++) {
      const y = 0.05 + k * st;
      caja(x0 + 0.1, x1 - 0.1, y, y + st * 0.74, 0.24, 0.48, 'metal', GATE);
    }
    const c = (x0 + x1) / 2;
    aviso('frente', c - 0.32, c + 0.32, 1.3, 1.58, 0.225, 'GARAJE', {fondo: 0xe2b92c, tinta: 0x2a2410});
  }
  porton(0.5, 4.2);
  porton(9.65, 13.1);

  // glazed lobby entrance
  caja(5.0, 8.4, 0, 0.1, 0.05, 0.5, 'concreto', 0x6d6d69);
  ventana('frente', 5.0, 6.5, 0.1, 2.65, 0.48, {vidrio: 0x59666a, marco: 0xa9adab, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 6.5, 7.5, 0.1, 2.65, 0.48, {vidrio: DARK, marco: 0xa9adab, grosor: 0.06});
  ventana('frente', 7.5, 8.4, 0.1, 2.65, 0.48, {vidrio: 0x59666a, marco: 0xa9adab, grosor: 0.05});
  caja(6.62, 6.66, 0.85, 1.6, 0.36, 0.48, 'metal', 0xd0d2d0);

  // KRONOS plaque
  caja(8.68, 9.38, 1.35, 2.1, -0.05, 0.02, 'metal', 0x77736c);
  aviso('frente', 8.72, 9.34, 1.4, 1.62, -0.065, 'KRONOS', {fondo: 0x77736c, tinta: 0x1f1d1a});
  for (let k = 0; k < 4; k++) {
    const y = 1.68 + k * 0.085, z = -0.062;
    cuad([8.78 + k * 0.03, y, z], [9.08, y + 0.03, z], [9.08, y + 0.085, z], [8.78 + k * 0.03, y + 0.05, z], 'liso', 0xd98a35);
    cuad([9.08, y + 0.03, z], [9.29 - k * 0.03, y - 0.01, z], [9.29 - k * 0.03, y + 0.03, z], [9.08, y + 0.085, z], 'liso', 0xb56a22);
  }

  // ---------- side facades ----------
  for (let i = 0; i <= 5; i++) {
    const y = B0 + i * H;
    pano('izq', 0, ZB, y - 0.12, y + 0.1, 0.035, 'concreto', STONE2);
    pano('der', 0, ZB, y - 0.12, y + 0.1, 13.465, 'concreto', STONE2);
  }
  for (let i = 0; i < 5; i++) {
    const b = B0 + i * H;
    for (const z of [6.2, 10.2, 14.2]) {
      ventana('der', z, z + 1.1, b + 1.2, b + 2.35, 13.45, {vidrio: 0x7f9099, marco: FRAME, saliente: 0.03, nx: 2, ny: 1});
    }
  }

  // ---------- rear facade ----------
  for (let i = 0; i < 5; i++) {
    const b = B0 + i * H;
    pano('fondo', 0.05, 13.45, b - 0.12, b + 0.1, ZB + 0.015, 'concreto', STONE2);
    ventana('fondo', 0.9, 4.5, b + 0.95, b + 2.45, ZB, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    ventana('fondo', 6.0, 7.5, b + 1.2, b + 2.35, ZB, {vidrio: 0x7f9099, marco: FRAME, nx: 2, ny: 1});
    ventana('fondo', 9.0, 12.6, b + 0.95, b + 2.45, ZB, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  }
  ventana('fondo', 1.0, 4.4, 0.9, 2.5, ZB, {vidrio: 0x7f9099, marco: FRAME, nx: 3, ny: 1});
  ventana('fondo', 9.1, 12.5, 0.9, 2.5, ZB, {vidrio: 0x7f9099, marco: FRAME, nx: 3, ny: 1});
  caja(6.2, 7.3, 0, 2.2, ZB - 0.05, ZB + 0.05, 'metal', GATE);

  // ---------- roof ----------
  techo(0.05, 13.45, 1.6, ZB, TOP + 0.12, 'concreto', 0x8f8c84);
  caja(0.05, 0.23, TOP + 0.1, PAR, 0.1, ZB, 'ladrillo', BRICK);
  caja(13.27, 13.45, TOP + 0.1, PAR, 0.1, ZB, 'ladrillo', BRICK);
  caja(0.23, 13.27, TOP + 0.1, PAR, ZB - 0.18, ZB, 'ladrillo', BRICK);
  caja(0.02, 0.26, PAR, PAR + 0.07, 0.1, ZB, 'concreto', STONE2);
  caja(13.24, 13.48, PAR, PAR + 0.07, 0.1, ZB, 'concreto', STONE2);
  caja(0.26, 13.24, PAR, PAR + 0.07, ZB - 0.2, ZB + 0.02, 'concreto', STONE2);
  // stair and lift housing
  caja(5.2, 8.8, TOP + 0.1, 19.5, 7.5, 12.0, 'ladrillo', BRICK);
  caja(5.1, 8.9, 19.5, 19.65, 7.4, 12.1, 'concreto', STONE2);
  caja(6.4, 7.3, TOP + 0.1, 19.15, 7.45, 7.55, 'metal', GATE);
  // skylight and vents
  caja(2.0, 3.8, TOP + 0.1, TOP + 0.45, 8.0, 10.0, 'concreto', STONE2);
  techo(2.1, 3.7, 8.1, 9.9, TOP + 0.47, 'vidrio', GLASS);
  caja(10.6, 11.3, TOP + 0.1, 18.4, 13.0, 13.7, 'ladrillo', BRICK);
  caja(10.55, 11.35, 18.4, 18.5, 12.95, 13.75, 'concreto', STONE2);
}

export const medidas = { ancho: 16.7, fondo: 25.9, alto: 34.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0x8f8e8b, JUNTA = 0x7b7a78, DARK = 0x46474c, NEGRO = 0x222326;
  const GLASS = 0x6d7a80, GLASS2 = 0x39424a, MARCO = 0x2c2d30, ALU = 0x9a9b9a;
  const BRICK = 0x9a5638, ROOF = 0x6b6a68;
  const Y0 = 3.2, P = 2.85, B = 1.35;
  const H = 32.9, HR = 32.1, HW = 13.1, HB = 27.2, HL = 12.1;
  const yb = k => Y0 + P * k;

  // Trapezoidal prism: bay with chamfered corners
  function prisma(xa, xb, c, zf, zb, y0, y1, mat, col, tapas) {
    const pts = [[xa, zb], [xa + c, zf], [xb - c, zf], [xb, zb]];
    for (let i = 0; i < 3; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    if (tapas) {
      for (const y of [y0, y1]) {
        cuad([pts[0][0], y, pts[0][1]], [pts[1][0], y, pts[1][1]],
             [pts[2][0], y, pts[2][1]], [pts[3][0], y, pts[3][1]], mat, col);
      }
    }
  }

  // ---------- MASSING ----------
  // main tower
  caja(3.7, 13.0, Y0, HR, 1.2, 5.2, 'concreto', CONC);
  caja(4.1, 12.6, Y0, HR, 5.2, 6.4, 'liso', DARK);
  caja(3.2, 13.5, 0, HR, 6.4, 12.4, 'concreto', CONC);
  // ground floor, set back under the bay
  caja(0.3, 13.3, 0, Y0, 2.0, 6.4, 'liso', 0x3a3a3d);
  // front wings
  caja(0, 3.4, Y0, HW - 0.5, 1.2, 9.0, 'concreto', CONC);
  caja(13.3, 16.7, Y0, HW - 0.5, 1.2, 11.0, 'concreto', CONC);
  caja(0, 0.3, 0, Y0, 1.2, 9.0, 'concreto', CONC);
  caja(0.3, 3.2, 0, Y0, 6.4, 9.0, 'concreto', CONC);
  // vertical joints between wings and centre
  caja(3.4, 3.7, 0, HW, 1.6, 6.4, 'liso', NEGRO);
  caja(13.0, 13.3, 0, HW, 1.0, 6.4, 'concreto', 0x77787a);
  // rear tower
  caja(2.4, 13.5, 0, HB, 12.4, 23.5, 'concreto', CONC);
  caja(13.5, 15.2, 0, HB, 13.4, 17.5, 'concreto', CONC);
  caja(13.5, 14.8, 0, HB, 17.5, 18.6, 'liso', DARK);
  caja(13.5, 15.2, 0, HB - 0.5, 18.6, 22.0, 'concreto', CONC);
  // low rear volumes
  caja(13.5, 16.7, 0, HL, 13.4, 21.0, 'concreto', CONC);
  caja(2.4, 13.5, 0, Y0, 23.5, 25.9, 'concreto', CONC);
  // garage body and brick side wall
  caja(13.3, 16.4, 0, Y0, 4.6, 13.4, 'liso', 0x4b4642);
  caja(16.4, 16.7, 0, Y0 + 0.1, 1.2, 13.4, 'ladrillo', BRICK);
  pano('der', 13.4, 21.0, 0, Y0 + 0.1, 16.69 + 0.01, 'ladrillo', BRICK);
  // soffits
  techo(0.3, 3.4, 1.0, 2.0, Y0 - 0.02, 'liso', DARK);
  cuad([0.3, Y0 - 0.03, 1.0], [3.4, Y0 - 0.03, 1.0], [3.4, Y0 - 0.03, 2.0], [0.3, Y0 - 0.03, 2.0], 'liso', DARK);
  cuad([3.7, Y0 - 0.03, 1.2], [13.0, Y0 - 0.03, 1.2], [13.0, Y0 - 0.03, 2.0], [3.7, Y0 - 0.03, 2.0], 'liso', DARK);
  cuad([13.3, Y0 - 0.03, 1.0], [16.4, Y0 - 0.03, 1.0], [16.4, Y0 - 0.03, 4.6], [13.3, Y0 - 0.03, 4.6], 'liso', DARK);

  // ---------- CENTRAL BAY: 10 window rows ----------
  const xa = 3.7, xb = 13.0, c = 0.65;
  for (let k = 0; k <= 10; k++) {
    prisma(xa, xb, c, 0, 1.2, yb(k), k === 10 ? H : yb(k) + B, 'liso', DARK, true);
  }
  // three wide panes separated by pairs of narrow sliding frames
  const x0 = xa + c + 0.08, x1 = xb - c - 0.08, nar = 0.32;
  const big = (x1 - x0 - 4 * nar) / 3;
  const anchos = [big, nar, nar, big, nar, nar, big];
  for (let k = 0; k < 10; k++) {
    const y0 = yb(k) + B, y1 = yb(k + 1);
    const g = k < 2 ? GLASS2 : GLASS;
    prisma(xa + 0.12, xb - 0.12, c, 0.2, 1.2, y0, y1, 'vidrio', g, false);
    let x = x0;
    for (let i = 0; i < anchos.length; i++) {
      ventana('frente', x, x + anchos[i], y0, y1, 0.17,
        {vidrio: g, marco: anchos[i] < 1 ? ALU : MARCO, grosor: 0.05, saliente: 0.05});
      x += anchos[i];
    }
    // corner posts of the chamfers
    caja(xa + 0.08, xa + 0.2, y0, y1, 1.08, 1.22, 'metal', MARCO);
    caja(xb - 0.2, xb - 0.08, y0, y1, 1.08, 1.22, 'metal', MARCO);
    caja(xa + 0.4, xa + 0.47, y0, y1, 0.6, 0.7, 'metal', ALU);
    caja(xb - 0.47, xb - 0.4, y0, y1, 0.6, 0.7, 'metal', ALU);
  }

  // ---------- SIDE WINGS: 3 window rows ----------
  for (let k = 0; k <= 3; k++) {
    const t = k === 3 ? HW : yb(k) + B;
    caja(0.2, 3.4, yb(k), t, 0.95, 1.25, 'liso', DARK);
    caja(13.3, 16.5, yb(k), t, 0.95, 1.25, 'liso', DARK);
  }
  for (let k = 0; k < 3; k++) {
    const y0 = yb(k) + B, y1 = yb(k + 1);
    const g = k < 2 ? GLASS2 : GLASS;
    const o = {vidrio: g, marco: MARCO, grosor: 0.05};
    const n = {vidrio: g, marco: ALU, grosor: 0.05};
    ventana('frente', 0.3, 0.68, y0, y1, 1.19, n);
    ventana('frente', 0.68, 1.06, y0, y1, 1.19, n);
    ventana('frente', 1.06, 3.35, y0, y1, 1.19, o);
    ventana('frente', 13.35, 15.64, y0, y1, 1.19, o);
    ventana('frente', 15.64, 16.02, y0, y1, 1.19, n);
    ventana('frente', 16.02, 16.4, y0, y1, 1.19, n);
  }
  // wing roofs and parapets
  const yw = HW - 0.5;
  techo(0.2, 3.4, 1.25, 9.0, yw + 0.02, 'concreto', ROOF);
  techo(13.3, 16.5, 1.25, 11.0, yw + 0.02, 'concreto', ROOF);
  caja(0, 0.2, yw, HW, 1.2, 9.0, 'concreto', CONC);
  caja(16.5, 16.7, yw, HW, 1.2, 11.0, 'concreto', CONC);
  caja(0.2, 3.2, yw, HW, 8.8, 9.0, 'concreto', CONC);
  caja(13.5, 16.5, yw, HW, 10.8, 11.0, 'concreto', CONC);

  // ---------- TOWER SIDES ----------
  // recessed dark slot with small windows on both sides
  for (let k = 3; k < 9; k++) {
    const y0 = yb(k) + B + 0.25, y1 = y0 + 0.95;
    if (y0 < HW) continue;
    ventana('der', 5.3, 6.3, y0, y1, 12.6, {vidrio: GLASS2, marco: ALU, nx: 2});
    ventana('izq', 5.3, 6.3, y0, y1, 4.1, {vidrio: GLASS2, marco: ALU, nx: 2});
  }
  // casting joints in the concrete
  for (let k = 4; k <= 9; k++) {
    const y = yb(k) + 0.6;
    pano('der', 1.25, 5.2, y, y + 0.04, 13.012, 'liso', JUNTA);
    pano('izq', 1.25, 5.2, y, y + 0.04, 3.688, 'liso', JUNTA);
    pano('der', 6.4, 12.4, y, y + 0.04, 13.512, 'liso', JUNTA);
    pano('izq', 6.4, 12.4, y, y + 0.04, 3.188, 'liso', JUNTA);
  }
  for (let k = 1; k <= 3; k++) {
    const y = yb(k) + 0.6;
    pano('der', 1.25, 11.0, y, y + 0.04, 16.712 - 0.012, 'liso', JUNTA);
  }
  ventana('izq', 10.6, 11.6, 14.4, 15.5, 3.2, {vidrio: GLASS2, marco: MARCO, nx: 2});

  // ---------- REAR TOWER ----------
  for (let k = 0; k < 8; k++) {
    const y0 = yb(k) + B, y1 = yb(k + 1);
    // front-facing windows in the recess, right side
    const xr = k < 3 ? 16.5 : 15.05;
    caja(13.5, xr, yb(k), y0, 13.2, 13.42, 'liso', DARK);
    ventana('frente', 13.6, xr, y0, y1, 13.4, {vidrio: GLASS2, marco: MARCO, nx: k < 3 ? 3 : 2});
    // side slot
    if (y0 > HL) {
      ventana('der', 17.6, 18.5, y0 + 0.2, y1 - 0.2, 14.8, {vidrio: GLASS2, marco: ALU});
    }
    // left side
    pano('izq', 14.0, 16.0, yb(k), y0, 2.39, 'liso', DARK);
    ventana('izq', 14.0, 16.0, y0, y1, 2.4, {vidrio: GLASS2, marco: MARCO, nx: 2});
    ventana('izq', 19.0, 20.2, y0 + 0.2, y1, 2.4, {vidrio: GLASS2, marco: MARCO, nx: 2});
    // back facade
    caja(2.6, 13.3, yb(k), y0, 23.45, 23.65, 'liso', DARK);
    rejilla(2.8, 13.1, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 23.5, {vidrio: GLASS, marco: MARCO, nx: 3});
    }, {margenX: 0.1, margenY: 0});
  }
  caja(13.5, 15.2, yb(8), HB, 13.2, 13.42, 'liso', DARK);
  caja(13.5, 16.7, yb(3) - 0.05, HL, 13.2, 13.42, 'liso', DARK);
  // back windows of the high tower above the rear block
  for (let k = 9; k < 10; k++) {
    ventana('fondo', 4.2, 7.6, yb(k) + B, yb(k + 1) - 0.1, 12.4, {vidrio: GLASS, marco: MARCO, nx: 3});
    ventana('fondo', 9.0, 12.4, yb(k) + B, yb(k + 1) - 0.1, 12.4, {vidrio: GLASS, marco: MARCO, nx: 3});
  }
  // rear roofs
  techo(2.6, 13.3, 12.4, 23.3, HB + 0.02, 'concreto', ROOF);
  caja(2.4, 2.6, HB, HB + 0.5, 12.4, 23.5, 'concreto', CONC);
  caja(13.3, 13.5, HB, HB + 0.5, 12.4, 23.5, 'concreto', CONC);
  caja(2.6, 13.3, HB, HB + 0.5, 23.3, 23.5, 'liso', DARK);
  techo(13.5, 16.6, 13.5, 20.9, HL + 0.02, 'concreto', ROOF);
  techo(2.5, 13.4, 23.7, 25.8, Y0 + 0.02, 'concreto', ROOF);
  caja(14.5, 14.9, HB, HB + 0.6, 13.8, 14.2, 'liso', NEGRO);

  // ---------- MAIN ROOF ----------
  caja(3.7, 13.0, HR - 0.1, H, 1.2, 1.4, 'liso', DARK);
  caja(3.7, 3.9, HR, H, 1.4, 5.2, 'concreto', CONC);
  caja(12.8, 13.0, HR, H, 1.4, 5.2, 'concreto', CONC);
  caja(3.2, 3.4, HR, H, 6.4, 12.4, 'concreto', CONC);
  caja(13.3, 13.5, HR, H, 6.4, 12.4, 'concreto', CONC);
  caja(3.4, 13.3, HR, H, 12.2, 12.4, 'concreto', CONC);
  techo(3.9, 12.8, 1.4, 5.2, HR + 0.02, 'concreto', ROOF);
  techo(3.4, 13.3, 6.4, 12.2, HR + 0.02, 'concreto', ROOF);
  // glazed crown filling the top of the side slots
  caja(3.8, 12.9, 30.2, 33.6, 5.2, 6.4, 'vidrio', 0x8fa9a8);
  caja(3.75, 12.95, 33.6, 33.72, 5.15, 6.45, 'metal', DARK);
  for (const y of [30.15, 31.3, 32.5]) {
    caja(3.75, 12.95, y, y + 0.08, 5.18, 6.42, 'metal', DARK);
  }
  for (const z of [5.2, 5.77, 6.34]) {
    caja(12.86, 12.95, 30.2, 33.6, z, z + 0.06, 'metal', DARK);
    caja(3.75, 3.84, 30.2, 33.6, z, z + 0.06, 'metal', DARK);
  }
  for (let i = 1; i < 6; i++) {
    const x = 3.8 + i * 9.1 / 6;
    caja(x - 0.04, x + 0.04, HR, 33.6, 5.16, 5.22, 'metal', DARK);
  }
  // lift machine room and roof tank
  caja(6.2, 10.8, HR, 34.2, 8.2, 11.6, 'concreto', 0x858482);
  pano('frente', 7.0, 7.9, HR, HR + 1.9, 8.18, 'metal', DARK);
  caja(12.5, 13.1, HR, H + 0.7, 11.3, 11.9, 'liso', NEGRO);

  // ---------- GROUND FLOOR ----------
  // left entrance: dark glazing, planter and plaque
  ventana('frente', 0.4, 2.1, 0.5, 2.8, 2.0, {vidrio: 0x25292d, marco: MARCO, nx: 2});
  ventana('frente', 2.2, 3.35, 0.05, 2.8, 2.0, {vidrio: 0x25292d, marco: ALU});
  caja(0.35, 2.1, 0, 0.45, 1.35, 1.95, 'concreto', 0x6f6d69);
  caja(0.42, 2.03, 0.45, 0.75, 1.42, 1.9, 'liso', 0x3d5230);
  pano('frente', 0.8, 2.0, 1.5, 2.2, 1.92, 'liso', 0x8a8b8c);
  // central shopfronts
  ventana('frente', 3.8, 6.1, 0.1, 3.0, 2.0, {vidrio: 0x3c464a, marco: MARCO, nx: 2});
  ventana('frente', 6.2, 7.2, 0.05, 3.0, 2.0, {vidrio: 0x333b40, marco: ALU});
  ventana('frente', 7.3, 9.2, 0.1, 3.0, 2.0, {vidrio: 0x3c464a, marco: MARCO, nx: 2});
  caja(9.25, 9.5, 0, Y0, 1.6, 2.0, 'liso', DARK);
  // pharmacy: sign over a pale shopfront
  aviso('frente', 9.6, 12.3, 2.45, 3.1, 1.93, 'MEDD PHARMACY', {fondo: 0xe4e8ec, tinta: 0x1f3f8f});
  caja(9.6, 12.3, 2.45, 3.1, 1.94, 2.0, 'liso', 0xe4e8ec);
  ventana('frente', 9.6, 12.3, 0.7, 2.4, 2.0, {vidrio: 0xaebbc2, marco: 0xd8dadb, nx: 3});
  pano('frente', 9.6, 12.3, 0, 0.7, 1.98, 'liso', 0xc9cbcc);
  caja(12.4, 13.0, 0, Y0, 1.3, 2.0, 'liso', DARK);
  // garage: recessed brown slatted shutter
  pano('frente', 14.5, 16.4, 0, 3.0, 4.57, 'metal', 0x4e3b30);
  for (let i = 0; i < 12; i++) {
    caja(14.5, 16.4, 0.1 + i * 0.24, 0.17 + i * 0.24, 4.5, 4.6, 'metal', 0x6a5242);
  }
  caja(13.3, 14.45, 0, 3.1, 4.2, 4.6, 'liso', 0x3c3d40);
  aviso('frente', 13.35, 14.42, 1.0, 2.7, 4.18, 'MEDD PHARMACY', {fondo: 0x1f5fa8, tinta: 0xffffff});
  aviso('der', 1.9, 4.0, 1.2, 2.6, 13.32, 'MEDD PHARMACY', {fondo: 0x1f5fa8, tinta: 0xffffff});
  // yellow and black guards at the garage jambs
  for (let i = 0; i < 5; i++) {
    const col = i % 2 ? 0x1e1e1e : 0xd9ab25;
    caja(13.02, 13.3, i * 0.2, (i + 1) * 0.2, 0.93, 1.02, 'liso', col);
    caja(16.4, 16.68, i * 0.2, (i + 1) * 0.2, 1.12, 1.22, 'liso', col);
  }
  // coping of the brick wall
  caja(16.38, 16.7, Y0 + 0.02, Y0 + 0.14, 11.0, 13.4, 'concreto', 0x7d6f66);
  // rear ground-level openings
  ventana('fondo', 3.4, 6.4, 0.9, 2.6, 25.9 - 0.08, {vidrio: GLASS2, marco: MARCO, nx: 3});
  ventana('fondo', 9.4, 12.4, 0.9, 2.6, 25.9 - 0.08, {vidrio: GLASS2, marco: MARCO, nx: 3});
}

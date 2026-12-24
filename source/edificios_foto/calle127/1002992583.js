export const medidas = { ancho: 13.0, fondo: 27.5, alto: 14.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdad7cf, JUNTA = 0xb9b6ae, LAD = 0xa9663f, LAD2 = 0x9a5a38;
  const VID = 0x4f6b75, TEAL = 0x7fb0b5, MARCO = 0xdfe3e3, PERS = 0xb3b7ba, PERS2 = 0x9da2a6;
  const SOF = 5.5, Y0 = 6.8, Y1 = 8.55, Y2 = 9.5, Y3 = 11.2, TOP = 12.6, ROOF = 12.1;
  const ZW = 1.3;

  // ---------- helpers for oblique / curved walls ----------
  const muro = (xa, za, xb, zb, y0, y1, mat, col) =>
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  const barra = (xa, za, xb, zb, y0, y1, sal, ent, mat, col) => {
    muro(xa, za - sal, xb, zb - sal, y0, y1, mat, col);
    cuad([xa, y1, za - sal], [xb, y1, zb - sal], [xb, y1, zb + ent], [xa, y1, za + ent], mat, col);
    cuad([xa, y0, za - sal], [xb, y0, zb - sal], [xb, y0, zb + ent], [xa, y0, za + ent], mat, col);
  };
  // plan curve of the white facade
  const zf = x => x < 9.8 ? 1.2 * Math.pow((9.8 - x) / 7.3, 2) : 0;

  // ---------- main body ----------
  caja(0, 13, 0, ROOF, ZW, 27.3, 'ladrillo', LAD);
  techo(0.2, 12.8, 1.5, 27.1, ROOF + 0.02, 'concreto', 0x8f8d88);
  // parapets
  caja(0, 0.2, ROOF, TOP, ZW, 27.3, 'ladrillo', LAD2);
  caja(12.8, 13, ROOF, TOP, ZW, 27.3, 'liso', BLANCO);
  caja(0.2, 12.8, ROOF, TOP, 27.1, 27.3, 'ladrillo', LAD2);

  // ---------- curved white facade with ribbon glazing ----------
  const ed = [3.2, 3.55, 5.03, 6.51, 6.91, 7.79, 8.19, 9.67, 11.15, 11.5];
  const pts = [2.7, 3.2, 3.55, 4.3, 5.03, 5.8, 6.51, 6.91, 7.79, 8.19, 9.67, 11.15, 11.5, 13];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], za = zf(a), zb = zf(b);
    muro(a, za, b, zb, SOF, Y0, 'liso', BLANCO);
    muro(a, za, b, zb, Y3, TOP, 'liso', BLANCO);
    // soffit and parapet top
    cuad([a, SOF, za], [b, SOF, zb], [b, SOF, ZW], [a, SOF, ZW], 'liso', 0xcfccc5);
    cuad([a, TOP, za], [b, TOP, zb], [b, TOP, 1.5], [a, TOP, 1.5], 'liso', BLANCO);
    barra(a, za, b, zb, TOP, TOP + 0.1, 0.06, 0.3, 'metal', 0x8b8d8e);
    // panel joints
    muro(a, za - 0.008, b, zb - 0.008, 6.14, 6.16, 'liso', JUNTA);
    muro(a, za - 0.008, b, zb - 0.008, 11.89, 11.91, 'liso', JUNTA);
    if (a >= 3.2 && b <= 11.5) {
      muro(a, za + 0.1, b, zb + 0.1, Y0, Y1, 'vidrio', VID);
      muro(a, za + 0.1, b, zb + 0.1, Y1, Y2, 'vidrio', TEAL);
      muro(a, za + 0.1, b, zb + 0.1, Y2, Y3, 'vidrio', VID);
      for (const y of [Y0, Y1, Y2, Y3])
        barra(a, za, b, zb, y - 0.04, y + 0.04, 0.05, 0.12, 'metal', MARCO);
    } else {
      muro(a, za, b, zb, Y0, Y3, 'liso', BLANCO);
    }
  }
  // back of the parapet
  pano('fondo', 2.7, 12.8, ROOF, TOP, 1.5, 'liso', 0xc4c1b9);
  // vertical mullions: narrow, wide, wide, narrow, medium, narrow, wide, wide, narrow
  for (const x of ed) {
    const z = zf(x);
    caja(x - 0.04, x + 0.04, Y0, Y3, z - 0.06, z + 0.16, 'metal', MARCO);
  }
  // vertical panel joints
  for (let x = 3.9; x < 12.9; x += 1.2) {
    const z = zf(x) - 0.012, z2 = zf(x + 0.02) - 0.012;
    muro(x, z, x + 0.02, z2, SOF, Y0 - 0.05, 'liso', JUNTA);
    muro(x, z, x + 0.02, z2, Y3 + 0.05, TOP, 'liso', JUNTA);
  }
  for (let y = 7.4; y < 11.1; y += 0.62)
    pano('frente', 11.56, 13, y, y + 0.02, -0.01, 'liso', JUNTA);
  pano('frente', 12.3, 12.32, Y0, Y3, -0.01, 'liso', JUNTA);
  // side returns
  pano('der', 0, 2.6, SOF, TOP, 13, 'liso', BLANCO);
  pano('izq', zf(2.7), ZW, SOF, TOP, 2.7, 'liso', BLANCO);

  // soffit lights
  for (const x of [5.0, 8.0, 11.0])
    caja(x - 0.1, x + 0.1, SOF - 0.05, SOF, 0.75, 0.95, 'metal', 0xe8e8e4);

  // ---------- right end: hanging white fin over brick pier ----------
  caja(12.72, 13, 2.5, SOF, 0.02, ZW, 'liso', 0xe3e1db);
  caja(12.72, 13, 0, 2.5, 0.55, ZW, 'ladrillo', LAD);

  // ---------- ground floor: two tall roller shutters ----------
  const persiana = (a, b) => {
    pano('frente', a, b, 0, 5.2, ZW - 0.015, 'metal', PERS2);
    for (let i = 0; i < 26; i++) {
      const y = 0.1 + i * 0.195;
      caja(a + 0.06, b - 0.06, y, y + 0.15, ZW - 0.05, ZW, 'metal', PERS);
    }
    caja(a, b, 0, 0.1, ZW - 0.08, ZW, 'metal', 0x7d8184);
    caja(a, a + 0.08, 0, 5.2, ZW - 0.1, ZW, 'metal', 0x8d9194);
    caja(b - 0.08, b, 0, 5.2, ZW - 0.1, ZW, 'metal', 0x8d9194);
    caja(a, b, 5.18, SOF, ZW - 0.14, ZW, 'metal', 0x8a8580);
  };
  persiana(2.9, 7.2);
  persiana(7.8, 12.3);
  caja(7.2, 7.8, 0, SOF, 1.08, ZW, 'ladrillo', LAD);
  caja(12.3, 12.72, 0, SOF, 1.08, ZW, 'ladrillo', LAD);
  aviso('frente', 7.27, 7.73, 3.1, 3.35, 1.07, '46-25', {fondo: 0xe9e6dc, tinta: 0x222222});
  aviso('frente', 7.26, 7.74, 1.75, 2.25, 1.07, 'NO PARQUEAR', {fondo: 0xf0ead0, tinta: 0xb3202a});

  // brick pier between glazed bay and white facade
  caja(2.35, 2.7, 0, Y3, 1.05, ZW, 'ladrillo', LAD);
  caja(2.35, 2.7, Y3, TOP, 1.05, 1.5, 'liso', BLANCO);
  caja(2.7, 2.9, 0, SOF, 1.08, ZW, 'ladrillo', LAD);

  // ---------- left glazed bay ----------
  const F = [[0, 0.1, 1.5, 0.1], [1.5, 0.1, 2.4, 1.2]];
  const BY = [6.5, 8.3, 9.3, Y3];
  for (let k = 0; k < 2; k++) {
    const [xa, za, xb, zb] = F[k];
    muro(xa, za, xb, zb, 2.6, SOF, 'ladrillo', LAD);
    muro(xa, za, xb, zb, SOF, BY[0], 'liso', BLANCO);
    muro(xa, za, xb, zb, Y3, TOP, 'liso', BLANCO);
    muro(xa, za - 0.01, xb, zb - 0.01, 5.99, 6.01, 'liso', JUNTA);
    for (let r = 0; r < 3; r++)
      muro(xa, za, xb, zb, BY[r], BY[r + 1], 'vidrio', r === 1 ? TEAL : 0x5d7d86);
    for (const y of BY)
      barra(xa, za, xb, zb, y - 0.04, y + 0.04, 0.06, 0.02, 'metal', MARCO);
    barra(xa, za, xb, zb, TOP, TOP + 0.1, 0.06, 0.2, 'metal', 0x8b8d8e);
    cuad([xa, 2.6, za], [xb, 2.6, zb], [xb, 2.6, ZW], [xa, 2.6, ZW], 'liso', 0xd5d2ca);
    cuad([xa, TOP, za], [xb, TOP, zb], [xb, TOP, 1.5], [xa, TOP, 1.5], 'liso', BLANCO);
  }
  pano('izq', 0.1, ZW, 2.6, SOF, 0, 'ladrillo', LAD);
  pano('izq', 0.1, ZW, SOF, TOP, 0, 'liso', BLANCO);
  for (const [x, z] of [[0.04, 0.1], [1.5, 0.1], [2.33, 1.1]])
    caja(x - 0.04, x + 0.04, BY[0], Y3, z - 0.06, z + 0.1, 'metal', MARCO);
  // first-floor windows in the brick part of the bay
  ventana('frente', 0.12, 1.36, 3.65, 5.25, 0.1, {vidrio: VID, marco: MARCO});
  aviso('frente', 0.2, 1.28, 4.6, 5.1, 0.07, 'SE ARRIENDA', {fondo: 0xd9e8ef, tinta: 0x2a4f93});
  aviso('frente', 0.2, 1.28, 4.1, 4.58, 0.07, '315 4077552', {fondo: 0xd9e8ef, tinta: 0x2a4f93});
  {
    const zb = x => 0.1 + (x - 1.5) * 1.1 / 0.9;
    const a = 1.62, b = 2.26;
    muro(a, zb(a) - 0.03, b, zb(b) - 0.03, 3.65, 5.25, 'vidrio', VID);
    barra(a, zb(a), b, zb(b), 3.59, 3.67, 0.07, 0.02, 'metal', MARCO);
    barra(a, zb(a), b, zb(b), 5.21, 5.29, 0.07, 0.02, 'metal', MARCO);
    muro(a, zb(a) - 0.06, a + 0.05, zb(a + 0.05) - 0.06, 3.65, 5.25, 'metal', MARCO);
    muro(b - 0.05, zb(b - 0.05) - 0.06, b, zb(b) - 0.06, 3.65, 5.25, 'metal', MARCO);
  }
  // recessed white doors with small glass panes
  const puerta = (a, b) => {
    caja(a, b, 0, 2.5, ZW - 0.07, ZW, 'metal', 0xd9dcdc);
    ventana('frente', a + 0.12, b - 0.12, 0.85, 2.3, ZW - 0.07,
      {vidrio: 0x6f9aa8, marco: 0xe4e6e6, grosor: 0.05, saliente: 0.03, nx: 3, ny: 5});
    caja(a + 0.14, b - 0.14, 0.18, 0.7, ZW - 0.09, ZW - 0.06, 'metal', 0xc8cccc);
  };
  puerta(0.08, 0.98);
  puerta(1.42, 2.32);
  aviso('frente', 1.08, 1.32, 1.65, 1.95, ZW - 0.02, 'P', {fondo: 0xc98a4a, tinta: 0x2b2420});

  // ---------- rental banner hung across the curved front ----------
  caja(5.2, 10.4, 10.6, 12.4, -0.09, -0.04, 'liso', 0xe6e4e2);
  caja(5.2, 5.25, 12.3, 12.36, -0.05, zf(5.2) + 0.05, 'metal', 0x9a9a9a);
  caja(5.2, 5.25, 10.64, 10.7, -0.05, zf(5.2) + 0.12, 'metal', 0x9a9a9a);
  aviso('frente', 5.2, 10.4, 11.85, 12.4, -0.1, 'SE ARRIENDA', {fondo: 0xc23b3f, tinta: 0xf4f1ee});
  aviso('frente', 5.2, 10.4, 11.08, 11.85, -0.1, '315 4077552', {fondo: 0xe6e4e2, tinta: 0x2b4387});
  aviso('frente', 5.2, 10.4, 10.6, 11.08, -0.1, 'WWW.REMAX.CO/YBUELVAS 601-3099557', {fondo: 0x2b4387, tinta: 0xf4f4f4});

  // ---------- roof: brick stair tower, water tanks, low metal roof ----------
  caja(0, 3.2, ROOF, 14.1, 1.6, 6.2, 'ladrillo', LAD);
  caja(0, 3.26, 14.1, 14.22, 1.54, 6.26, 'concreto', 0x86604c);
  ventana('fondo', 1.0, 2.0, 12.3, 13.9, 6.2, {vidrio: 0x55636a, marco: 0x6b6b6b});

  caja(3.2, 5.8, ROOF, 12.85, 3.2, 4.8, 'concreto', 0xa5a29b);
  const tanque = (cx, cz) => {
    const n = 10, r = 0.56, azul = 0x1f55b0;
    for (let i = 0; i < n; i++) {
      const t0 = i * 2 * Math.PI / n, t1 = (i + 1) * 2 * Math.PI / n;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      cuad([cx + r * c0, 12.85, cz + r * s0], [cx + r * c1, 12.85, cz + r * s1],
           [cx + r * c1, 13.9, cz + r * s1], [cx + r * c0, 13.9, cz + r * s0], 'liso', azul);
      cuad([cx + r * c0, 13.9, cz + r * s0], [cx + r * c1, 13.9, cz + r * s1],
           [cx + 0.2 * c1, 14.12, cz + 0.2 * s1], [cx + 0.2 * c0, 14.12, cz + 0.2 * s0], 'liso', 0x2a63c0);
    }
    caja(cx - 0.2, cx + 0.2, 14.05, 14.18, cz - 0.2, cz + 0.2, 'liso', 0x1b4a9a);
  };
  tanque(3.9, 4.0);
  tanque(5.12, 4.0);

  const rz0 = 7.5, rz1 = 26.5, rm = 17;
  inclinado(0.4, 12.6, ROOF + 0.05, rz0, 13.1, rm, 'metal', 0x8c9092);
  inclinado(0.4, 12.6, ROOF + 0.05, rz1, 13.1, rm, 'metal', 0x8c9092);
  for (const x of [0.4, 12.6])
    cuad([x, ROOF, rz0], [x, ROOF, rz1], [x, 13.1, rm + 0.05], [x, 13.1, rm - 0.05], 'metal', 0x7c8082);
  caja(0.4, 12.6, 13.05, 13.15, rm - 0.15, rm + 0.15, 'metal', 0x74787a);

  // ---------- back facade (inferred) ----------
  for (const y of [5.4, 8.7])
    caja(0, 13, y, y + 0.2, 27.28, 27.36, 'concreto', 0xb5b0a6);
  for (const y of [6.4, 9.6])
    rejilla(0.8, 12.2, y, y + 1.6, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 27.3, {vidrio: 0x566a72, marco: 0xc9cccc, nx: 3});
    }, {margenX: 0.35, margenY: 0});
  rejilla(3.6, 12.2, 3.2, 4.6, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 27.3, {vidrio: 0x566a72, marco: 0xc9cccc, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  caja(1.2, 2.3, 0, 2.3, 27.28, 27.36, 'metal', 0x8b9092);
}

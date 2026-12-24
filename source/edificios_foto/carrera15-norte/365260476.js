export const medidas = { ancho: 35.6, fondo: 15.0, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 35.6, XR = 35.2, ZB = 14.8;
  const N0 = 2.0, B = (W - N0) / 13;
  const X = n => N0 + n * B;
  const yB0 = 2.75, yB1 = 3.7, yG1 = 6.05, yT = 7.3, yR = 6.6;
  const NEGRO = 0x1d1d20, FASCIA = 0x3b3b3e, JUNTA = 0x29292b;
  const BLANCO = 0xdcdcd8, AZUL = 0x2341a6, NAVY = 0x151a4c, NAVYV = 0x0b0e30;
  const VID = 0x3c464d, MARCO = 0xc9cccd, MURO = 0xb9b7ae;
  const GZ = 0.25, DZ = 1.2, XD = 32.2;

  // ---------- Volumes ----------
  caja(0, N0, 0, yR, 0.5, ZB, 'liso', NEGRO);
  caja(N0, XD, 0, yB0, GZ, ZB, 'liso', MURO);
  caja(XD, XR, 0, yB0, DZ, ZB, 'liso', MURO);
  caja(N0, XR, yB0, yR, 0, ZB, 'liso', MURO);
  techo(0.2, XR, 0.3, ZB, yR + 0.02, 'concreto', 0x85837d);

  // Dark crowning fascia, projecting over the glazing
  caja(0, W, yG1, yT, -0.6, 0.3, 'metal', FASCIA);
  caja(XR - 0.1, W, yG1, yT, 0.3, ZB, 'metal', FASCIA);
  caja(0, 0.2, yR - 0.1, yT, 0.3, ZB, 'liso', 0x8a8880);
  caja(0.2, XR - 0.1, yR - 0.1, yT, ZB - 0.2, ZB, 'liso', 0x8a8880);
  for (let n = 0; n < 13; n++) {
    pano('frente', X(n) + 1.1, X(n) + 1.13, yG1, yT, -0.61, 'liso', JUNTA);
  }
  pano('frente', 0, W, yT - 0.07, yT, -0.612, 'metal', 0x55565a);
  // Ghost lettering of the former signs
  const viejos = [['STAR TRAC', 0.4, 2.75], ['StairMaster', 3.15, 5.4], ['NAUTILUS', 5.75, 7.95], ['SCHWINN', 8.4, 10.8]];
  for (const v of viejos) aviso('frente', v[1], v[2], 6.45, 6.95, -0.62, v[0], {fondo: FASCIA, tinta: 0x2a2a2c});

  // ---------- Band between storeys ----------
  caja(0, N0, yB0, yB1, -0.35, 0.55, 'liso', NEGRO);
  caja(N0, X(2), yB0, yB1, -0.35, 0.05, 'liso', BLANCO);
  caja(X(2), X(8), yB0, yB1, -0.35, 0.05, 'liso', AZUL);
  caja(X(8), W, yB0, yB1, -0.35, 0.05, 'liso', NAVY);
  caja(XR - 0.05, W, yB0, yB1, 0.05, ZB, 'liso', NAVY);

  // ---------- Upper floor, main facade ----------
  ventana('frente', 0.12, N0 - 0.05, yB1, 5.75, 0.5, {vidrio: 0x59636a, marco: 0x4a4b4d, grosor: 0.05, nx: 2});
  caja(0, N0, 5.72, yG1, 0.1, 0.55, 'liso', NEGRO);
  caja(0, 0.12, yB1, yG1, -0.1, 0.55, 'liso', NEGRO);
  caja(N0 - 0.05, N0 + 0.25, yB1, yG1, -0.05, 0.5, 'liso', BLANCO);
  for (let n = 0; n < 13; n++) {
    const a = n === 0 ? N0 + 0.25 : X(n);
    const b = n === 12 ? XR : X(n + 1);
    const top = n === 12 ? 5.72 : yG1;
    ventana('frente', a, b, yB1, top, 0, {vidrio: n % 3 === 1 ? 0x343e44 : VID, marco: MARCO, grosor: 0.05});
  }
  // Louvres over the last bay
  pano('frente', X(12), XR, 5.72, yG1, -0.02, 'metal', 0x202124);
  for (let i = 0; i < 4; i++) {
    caja(X(12), XR, 5.74 + i * 0.08, 5.77 + i * 0.08, -0.07, 0, 'metal', 0x4a4b4e);
  }
  caja(X(12) + 1.25, X(12) + 1.3, 5.72, yG1, -0.08, 0, 'metal', MARCO);

  // ---------- Ground floor, left: black roller shutter ----------
  pano('frente', 0.3, N0 - 0.1, 0.05, 2.65, 0.47, 'metal', 0x252528);
  for (let i = 0; i < 17; i++) {
    caja(0.3, N0 - 0.1, 0.1 + i * 0.15, 0.15 + i * 0.15, 0.43, 0.5, 'metal', 0x37373b);
  }
  caja(0, 0.28, 0, yB0, 0, 0.55, 'liso', NEGRO);

  // White pier and folding grille
  caja(N0 - 0.05, 2.4, 0, yB0, -0.02, 0.5, 'liso', BLANCO);
  const g0 = 2.4, g1 = 7.2;
  pano('frente', g0, g1, 0.1, yB0, GZ - 0.02, 'vidrio', 0x3a3d3d);
  caja(g0, g1, 0, 0.1, 0.05, GZ, 'metal', 0x4b4641);
  caja(g0, g1, 2.62, yB0, 0.05, GZ, 'metal', 0x3a3532);
  const gn = 32, gd = (g1 - g0) / gn;
  for (let i = 0; i <= gn; i++) {
    const x = Math.min(g0 + i * gd, g1 - 0.03);
    pano('frente', x, x + 0.03, 0.1, 2.62, 0.12, 'metal', 0x4d443d);
  }
  for (let i = 0; i < gn; i++) {
    const x = g0 + i * gd;
    for (const y of [0.3, 1.15, 2.0]) {
      cuad([x, y, 0.13], [x + gd, y + 0.32, 0.13], [x + gd, y + 0.35, 0.13], [x, y + 0.03, 0.13], 'metal', 0x4d443d);
      cuad([x, y + 0.32, 0.13], [x + gd, y, 0.13], [x + gd, y + 0.03, 0.13], [x, y + 0.35, 0.13], 'metal', 0x4d443d);
    }
  }
  caja(g1, 8.25, 0, yB0, 0.05, GZ, 'liso', BLANCO);

  // ---------- Posters ----------
  const m0 = 8.25, mw = 1.22, pz = GZ - 0.03;
  const oval = (cx, cy, rx, ry, z, c) => {
    const k = 0.7;
    cuad([cx - rx, cy, z], [cx - rx * k, cy + ry * k, z], [cx + rx * k, cy + ry * k, z], [cx + rx, cy, z], 'liso', c);
    cuad([cx - rx, cy, z], [cx - rx * k, cy - ry * k, z], [cx + rx * k, cy - ry * k, z], [cx + rx, cy, z], 'liso', c);
    cuad([cx - rx * k, cy + ry * k, z], [cx - rx * 0.3, cy + ry, z], [cx + rx * 0.3, cy + ry, z], [cx + rx * k, cy + ry * k, z], 'liso', c);
    cuad([cx - rx * k, cy - ry * k, z], [cx - rx * 0.3, cy - ry, z], [cx + rx * 0.3, cy - ry, z], [cx + rx * k, cy - ry * k, z], 'liso', c);
  };
  const murales = [
    ['SALUD', 0x7fa03a, 0x2c1d18, 0xc98f70, 0xe8e6e0],
    ['BELLEZA', 0x4a2f86, 0x3a221a, 0xd9a488, 0xd9a488],
    ['BEBÉ', 0x1f9384, 0x4a2f22, 0xe0ac8e, 0xe0ac8e],
    ['CUIDADO', 0x4b2c80, 0x33201a, 0xd6a084, 0xd6a084]
  ];
  for (let i = 0; i < 4; i++) {
    const a = m0 + i * mw, m = murales[i], cx = a + mw / 2;
    pano('frente', a, a + mw, 0.2, 2.65, pz, 'liso', m[1]);
    aviso('frente', a + 0.2, a + mw - 0.2, 2.1, 2.32, pz - 0.01, m[0], {fondo: m[1], tinta: 0xffffff});
    oval(cx, 1.32, 0.34, 0.44, pz - 0.012, m[2]);
    cuad([cx - 0.5, 0.2, pz - 0.02], [cx + 0.5, 0.2, pz - 0.02], [cx + 0.2, 0.85, pz - 0.02], [cx - 0.2, 0.85, pz - 0.02], 'liso', m[4]);
    oval(cx, 1.2, 0.25, 0.36, pz - 0.028, m[3]);
    pano('frente', cx - 0.15, cx - 0.05, 1.25, 1.29, pz - 0.035, 'liso', 0x2a1a16);
    pano('frente', cx + 0.05, cx + 0.15, 1.25, 1.29, pz - 0.035, 'liso', 0x2a1a16);
    pano('frente', cx - 0.08, cx + 0.08, 0.99, 1.04, pz - 0.035, 'liso', 0xb04a4a);
  }

  // ---------- Navy vinyl glazing with blue emblem ----------
  const n0 = m0 + 4 * mw, n1 = X(8) + 0.2;
  const nn = 6, nw = (n1 - n0) / nn;
  for (let i = 0; i < nn; i++) {
    pano('frente', n0 + i * nw, n0 + (i + 1) * nw, 0.2, 2.65, pz, 'vidrio', NAVYV);
    if (i > 0) pano('frente', n0 + i * nw - 0.012, n0 + i * nw + 0.012, 0.2, 2.65, pz - 0.01, 'liso', 0x05071a);
  }
  const CEL = 0x2f7fd0, ez = pz - 0.02;
  const ring = 12;
  for (let i = 0; i < ring; i++) {
    const t0 = -Math.PI / 2 + Math.PI * i / ring, t1 = -Math.PI / 2 + Math.PI * (i + 1) / ring;
    const P = (r, t) => [n0 + r * Math.cos(t), 1.35 + r * Math.sin(t), ez];
    cuad(P(0.92, t0), P(1.13, t0), P(1.13, t1), P(0.92, t1), 'liso', CEL);
  }
  cuad([n0, 1.3, ez], [n0 + 0.95, 1.75, ez], [n0 + 0.9, 1.87, ez], [n0, 1.42, ez], 'liso', CEL);
  cuad([n0, 1.3, ez], [n0 + 0.85, 0.7, ez], [n0 + 0.92, 0.8, ez], [n0, 1.42, ez], 'liso', CEL);
  // two petals
  cuad([14.35, 1.6, ez], [14.45, 2.2, ez], [14.85, 2.58, ez], [15.3, 2.55, ez], 'liso', CEL);
  cuad([14.35, 1.6, ez], [15.3, 2.55, ez], [15.3, 2.25, ez], [14.95, 1.85, ez], 'liso', CEL);
  cuad([14.27, 1.6, ez], [13.75, 1.95, ez], [13.6, 2.35, ez], [13.75, 2.6, ez], 'liso', CEL);
  cuad([14.27, 1.6, ez], [13.75, 2.6, ez], [14.1, 2.6, ez], [14.3, 2.25, ez], 'liso', CEL);

  // ---------- Shop glazing ----------
  const s0 = n1, s1 = X(10) - 0.15;
  const sw = (s1 - s0) / 3;
  for (let i = 0; i < 3; i++) {
    ventana('frente', s0 + i * sw, s0 + (i + 1) * sw, 0.2, 2.68, GZ, {vidrio: 0x59636a, marco: 0xaeb2b4, grosor: 0.04});
  }
  aviso('frente', s0 + 1.45, s0 + 3.5, 1.02, 1.28, GZ - 0.09, 'COMPRA EN LINEA', {fondo: 0x59636a, tinta: 0x26339a});
  // product stack in the display, applied as a graphic on the glass
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 3; c++) {
      const a = s0 + 0.4 + c * 0.29, y = 0.25 + r * 0.25;
      pano('frente', a, a + 0.27, y, y + 0.22, GZ - 0.075, 'liso', (r + c) % 2 ? 0xb93a3c : 0xd8d3d0);
    }
  }
  caja(X(10) - 0.15, X(10) + 0.25, 0, yB0, 0.05, GZ + 0.05, 'liso', 0xc9cac6);
  const p0 = X(10) + 0.25;
  const pw = (XD - p0) / 3;
  for (let i = 0; i < 3; i++) {
    ventana('frente', p0 + i * pw, p0 + (i + 1) * pw, 0.2, 2.68, GZ, {vidrio: 0x434e55, marco: 0xaeb2b4, grosor: 0.04});
  }
  // light-box poster
  pano('frente', 29.3, 30.45, 0.45, 2.45, GZ - 0.075, 'liso', 0xd5dcdc);
  pano('frente', 29.38, 30.37, 0.53, 2.37, GZ - 0.085, 'liso', 0x9cc9cf);
  aviso('frente', 29.5, 30.25, 1.25, 1.6, GZ - 0.095, 'TQ', {fondo: 0x9cc9cf, tinta: 0x1d4c8c});
  // white sill along the shop
  caja(8.25, XD, 0, 0.2, 0.08, GZ + 0.05, 'concreto', 0xc4c4bf);

  // ---------- Recessed corner entrance ----------
  caja(XD - 0.06, XD + 0.04, 0, yB0, 0.1, DZ, 'metal', 0xc0c3c4);
  ventana('frente', XD + 0.05, XD + 0.7, 0.1, 2.6, DZ, {vidrio: 0x434e55, marco: 0xaeb2b4, grosor: 0.05});
  ventana('frente', XD + 0.7, XD + 2.2, 0.03, 2.35, DZ, {vidrio: 0x2f383e, marco: 0x8d9194, grosor: 0.06, nx: 2});
  pano('frente', XD + 0.7, XD + 2.2, 2.35, 2.68, DZ - 0.03, 'metal', 0x77797b);
  ventana('frente', XD + 2.2, XR - 0.05, 0.1, 2.6, DZ, {vidrio: 0x434e55, marco: 0xaeb2b4, grosor: 0.05});
  aviso('frente', XD + 0.1, XD + 0.65, 0.2, 0.95, DZ - 0.09, 'CeraVe', {fondo: 0x239a9b, tinta: 0xffffff});
  // dark corner column
  caja(34.05, 34.65, 0, yB0, -0.02, 0.6, 'liso', 0x4c4a4b);

  // ---------- Main sign ----------
  const f0 = X(8) - 0.08, f1 = X(10) + 0.12;
  caja(f0, f1, yB0 + 0.02, yB1 + 0.04, -0.47, -0.3, 'liso', 0x18215f);
  pano('frente', f0 + 0.03, f0 + 0.87, yB0 + 0.06, yB1, -0.48, 'liso', 0xe9ecf0);
  pano('frente', f0 + 0.07, f0 + 0.83, yB0 + 0.1, yB1 - 0.04, -0.485, 'liso', 0x1c2d7c);
  const lx = f0 + 0.45, ly = 3.17, lz = -0.493, BL = 0xf4f5f7;
  const petalo = (ang, L, w) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    const Q = (u, v) => [lx + u * c - v * s, ly + u * s + v * c, lz];
    cuad(Q(0.03, 0), Q(L * 0.6, w), Q(L, w * 0.5), Q(L, 0), 'liso', BL);
    cuad(Q(0.03, 0), Q(L * 0.6, -w), Q(L, -w * 0.5), Q(L, 0), 'liso', BL);
  };
  petalo(1.02, 0.42, 0.13);
  petalo(2.12, 0.42, 0.13);
  petalo(3.4, 0.33, 0.1);
  petalo(4.3, 0.33, 0.09);
  cuad([lx, ly, lz], [lx + 0.05, ly, lz], [lx + 0.2, ly - 0.33, lz], [lx + 0.15, ly - 0.33, lz], 'liso', BL);
  aviso('frente', f0 + 0.92, f1 - 0.05, yB0 + 0.1, yB1 - 0.06, -0.485, 'FARMATODO', {fondo: 0x18215f, tinta: 0xf1f2f5});

  // 24-hour sign at the corner
  pano('frente', W - 1.85, W, yB0, yB1, -0.36, 'liso', 0x1b1e66);
  aviso('frente', W - 1.7, W - 0.2, 3.2, 3.62, -0.37, '24 horas', {fondo: 0x1b1e66, tinta: 0xe0364f});
  aviso('frente', W - 1.3, W - 0.2, 2.87, 3.13, -0.37, 'Súper tienda', {fondo: 0x1b1e66, tinta: 0xffffff});

  // ---------- Right side (corner facade) ----------
  const dz = 2.45;
  for (let i = 0; i < 6; i++) {
    const a = 0.05 + i * dz, b = Math.min(a + dz, ZB - 0.1);
    if (i < 4) {
      ventana('der', a, b, yB1, yG1, XR, {vidrio: VID, marco: MARCO, grosor: 0.05});
    } else {
      ventana('der', a + 0.4, b - 0.4, 4.5, 5.7, XR, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2});
    }
  }
  for (let i = 0; i < 3; i++) {
    const a = DZ + 0.1 + i * 2.3;
    ventana('der', a, a + 2.3, 0.2, 2.68, XR, {vidrio: 0x434e55, marco: 0xaeb2b4, grosor: 0.05});
  }
  pano('der', 8.3, ZB, 0, yB0, XR + 0.02, 'liso', 0xc9c8c2);
  pano('der', 11.6, 12.7, 0, 2.2, XR + 0.04, 'metal', 0x4a4b4e);
  aviso('der', 0.4, 3.6, yB0 + 0.15, yB1 - 0.15, W - 0.005, 'FARMATODO', {fondo: NAVY, tinta: 0xf1f2f5});

  // ---------- Back (inferred) ----------
  rejilla(1, XR - 1, 4.2, 5.7, 9, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x8d9194, grosor: 0.05, nx: 2});
  }, {margenX: 0.5, margenY: 0});
  pano('fondo', 0, XR, yB0, yB0 + 0.15, ZB + 0.02, 'concreto', 0x99978f);
  pano('fondo', 28, 30.4, 0, 2.4, ZB + 0.03, 'metal', 0x55575a);
  pano('fondo', 5, 6, 0, 2.1, ZB + 0.03, 'metal', 0x55575a);

  // ---------- Roof equipment, hidden behind the parapet ----------
  caja(9, 10.4, yR, 7.15, 9, 10, 'metal', 0xa9abab);
  caja(20, 21.4, yR, 7.15, 9, 10, 'metal', 0xa9abab);
  caja(27, 28.2, yR, 7.1, 11, 12, 'metal', 0x9b9d9e);
}

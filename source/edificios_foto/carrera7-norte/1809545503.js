export const medidas = { ancho: 87.0, fondo: 19.1, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x736b62, JUNTA = 0x4f4943, OSC = 0x24211f, AMA = 0xf2b01e, BANDERA = 0xe0a93a;
  const VID = 0x35424a, GRIS = 0xb9b8b4, TEJA = 0xa9a59b, VERDE = 0x55733a;
  const F = 2.4;          // main facade plane
  const ZB = 17.4;        // back plane
  const XA = 38.6, XD = 86.75, H = 5.6, HR = 5.1;

  // ===================== AMARILO SHOWROOM =====================
  caja(XA, XD, 0, HR, F + 0.3, ZB, 'liso', MURO);
  techo(XA, XD, F + 0.3, ZB, HR + 0.01, 'concreto', 0x8b8883);
  // parapets
  caja(XA, XA + 0.25, HR, H, F + 0.3, ZB, 'liso', MURO);
  caja(XD - 0.25, XD, HR, H, F + 0.3, ZB, 'liso', MURO);
  caja(XA + 0.25, XD - 0.25, HR, H, ZB - 0.25, ZB, 'liso', MURO);

  // outer cladding layer, leaving truly recessed openings
  const huecos = [
    [39.6, 43.8, 2], [45.6, 50.5, 2], [52.5, 57.7, 2],
    [62.8, 68.4, 3], [71.1, 74.3, 0], [77.7, 84.4, 3]
  ];
  const Y0 = 0.35, Y1 = 2.8;
  caja(XA, XD, Y1, H, F, F + 0.3, 'liso', MURO);
  let x = XA;
  for (const [a, b, n] of huecos) {
    caja(x, a, 0, Y1, F, F + 0.3, 'liso', MURO);
    pano('frente', x, a, 1.42, 1.45, F - 0.01, 'liso', JUNTA);
    if (n > 0) {
      caja(a, b, 0, Y0, F, F + 0.3, 'liso', MURO);
      ventana('frente', a, b, Y0, Y1, F + 0.28, {vidrio: VID, marco: OSC, nx: n, ny: 1});
    }
    x = b;
  }
  caja(x, XD, 0, Y1, F, F + 0.3, 'liso', MURO);
  pano('frente', x, XD, 1.42, 1.45, F - 0.01, 'liso', JUNTA);

  // panel joints
  pano('frente', XA, XD, 2.86, 2.89, F - 0.01, 'liso', JUNTA);
  pano('frente', XA, XD, 4.22, 4.25, F - 0.01, 'liso', JUNTA);
  for (const j of [41.7, 44.9, 48.1, 51.5, 55.1, 58.5, 62.0, 65.6, 69.2, 72.7, 77.0, 80.6, 84.1]) {
    pano('frente', j, j + 0.03, 2.89, H, F - 0.01, 'liso', JUNTA);
  }
  for (const j of [44.9, 51.5, 58.5, 61.9, 69.2, 77.0]) {
    pano('frente', j, j + 0.03, 0, 2.86, F - 0.01, 'liso', JUNTA);
  }
  // metal coping
  caja(XA, XD, H, H + 0.05, F, F + 0.3, 'metal', 0x4b4641);

  // yellow entrance portal
  caja(70.6, 71.1, 0, 3.15, 1.5, F + 0.02, 'liso', AMA);
  caja(74.3, 74.8, 0, 3.15, 1.5, F + 0.02, 'liso', AMA);
  caja(71.1, 74.3, 2.75, 3.15, 1.5, F + 0.02, 'liso', AMA);
  ventana('frente', 71.1, 72.7, 0.03, 2.75, F + 0.28, {vidrio: VID, marco: OSC});
  ventana('frente', 72.7, 74.3, 0.03, 2.75, F + 0.28, {vidrio: VID, marco: OSC});
  caja(72.48, 72.54, 0.8, 2.0, F + 0.18, F + 0.3, 'metal', 0xc8c8c8);
  caja(72.86, 72.92, 0.8, 2.0, F + 0.18, F + 0.3, 'metal', 0xc8c8c8);

  // front logo: square yellow frame and lettering
  const lx0 = 84.85, lx1 = 86.15, ly0 = 3.65, ly1 = 4.85, g = 0.17;
  caja(lx0, lx1, ly0, ly0 + g, F - 0.15, F, 'liso', AMA);
  caja(lx0, lx1, ly1 - g, ly1, F - 0.15, F, 'liso', AMA);
  caja(lx0, lx0 + g, ly0 + g, ly1 - g, F - 0.15, F, 'liso', AMA);
  caja(lx1 - g, lx1, ly0 + g, ly1 - g, F - 0.15, F, 'liso', AMA);
  aviso('frente', 84.35, 86.65, 3.05, 3.5, F - 0.03, 'AMARILO', {fondo: MURO, tinta: 0x17130f});

  // right side: logo, joints, service door, windows
  const xs = XD + 0.1;
  caja(XD, xs, ly0, ly0 + g, 3.3, 4.5, 'liso', AMA);
  caja(XD, xs, ly1 - g, ly1, 3.3, 4.5, 'liso', AMA);
  caja(XD, xs, ly0 + g, ly1 - g, 3.3, 3.3 + g, 'liso', AMA);
  caja(XD, xs, ly0 + g, ly1 - g, 4.5 - g, 4.5, 'liso', AMA);
  aviso('der', 2.9, 5.0, 3.05, 3.5, XD + 0.03, 'AMARILO', {fondo: MURO, tinta: 0x17130f});
  for (const y of [1.42, 2.86, 4.22]) pano('der', F, ZB, y, y + 0.03, XD + 0.01, 'liso', JUNTA);
  for (const z of [5.6, 9.2, 12.8]) pano('der', z, z + 0.03, 0, H, XD + 0.01, 'liso', JUNTA);
  pano('der', 6.4, 8.2, 0, 2.5, XD + 0.02, 'metal', OSC);
  ventana('der', 9.8, 12.2, 0.9, 2.7, XD, {vidrio: VID, marco: OSC, nx: 2});
  ventana('der', 13.6, 16.0, 0.9, 2.7, XD, {vidrio: VID, marco: OSC, nx: 2});

  // ===================== OLD GABLED SHEDS BEHIND THE PARAPET =====================
  function nave(a, b, zf, ye, yp) {
    const m = (a + b) / 2, zb = ZB - 0.3, o = 0.25;
    const s = (yp - ye) / (m - a);
    caja(a, b, HR, ye, zf, zb, 'liso', 0x8f8d86);
    for (const z of [zf, zb]) {
      cuad([a, ye, z], [b, ye, z], [m, yp, z], [m, yp, z], 'liso', 0x8f8d86);
    }
    const yo = ye - s * o + 0.06, yt = yp + 0.06;
    cuad([a - o, yo, zf - 0.4], [m, yt, zf - 0.4], [m, yt, zb], [a - o, yo, zb], 'metal', TEJA);
    cuad([b + o, yo, zf - 0.4], [m, yt, zf - 0.4], [m, yt, zb], [b + o, yo, zb], 'metal', TEJA);
    // pale barge boards
    const zz = zf - 0.41;
    cuad([a - o, yo - 0.22, zz], [m, yt - 0.22, zz], [m, yt, zz], [a - o, yo, zz], 'liso', 0xc9c6bc);
    cuad([b + o, yo - 0.22, zz], [m, yt - 0.22, zz], [m, yt, zz], [b + o, yo, zz], 'liso', 0xc9c6bc);
    caja(m - 0.12, m + 0.12, yp, yp + 0.14, zf - 0.4, zb, 'metal', 0x96928a);
    // sheet ribs
    for (let z = zf + 0.6; z < zb - 0.2; z += 1.2) {
      cuad([a - o, yo + 0.02, z], [m, yt + 0.02, z], [m, yt + 0.02, z + 0.07], [a - o, yo + 0.02, z + 0.07], 'metal', 0x8d897f);
      cuad([b + o, yo + 0.02, z], [m, yt + 0.02, z], [m, yt + 0.02, z + 0.07], [b + o, yo + 0.02, z + 0.07], 'metal', 0x8d897f);
    }
  }
  nave(40.3, 54.6, 6.4, 5.4, 7.8);
  ventana('frente', 46.95, 47.95, 6.0, 7.0, 6.4, {vidrio: 0x3a4042, marco: 0x5e5c57, nx: 2, ny: 2});
  nave(55.1, 62.3, 6.4, 5.4, 7.0);
  ventana('frente', 58.35, 59.05, 5.7, 6.35, 6.4, {vidrio: 0x3a4042, marco: 0x5e5c57, nx: 2});

  // flat roof equipment
  for (const rx of [67, 72, 77]) {
    caja(rx, rx + 1.4, HR, HR + 0.7, 11, 12.2, 'metal', 0xb4b5b3);
    techo(rx + 0.2, rx + 1.2, 11.15, 12.05, HR + 0.71, 'metal', 0x55585a);
  }

  // ===================== FLAGS ON POLES =====================
  function bandera(px, y0, y1, texto) {
    caja(px, px + 0.1, 0, y1 + 0.1, F - 0.1, F, 'metal', 0x1d1c1b);
    const a = px - 1.15, b = px, zf = F - 0.07;
    caja(a, b, y0, y1, zf, zf + 0.04, 'liso', BANDERA);
    // small square logo at the bottom
    const c = (a + b) / 2, q = 0.27, yb = y0 + 0.2, t = 0.06, p = zf - 0.01;
    pano('frente', c - q, c + q, yb, yb + t, p, 'liso', OSC);
    pano('frente', c - q, c + q, yb + 2 * q - t, yb + 2 * q, p, 'liso', OSC);
    pano('frente', c - q, c - q + t, yb, yb + 2 * q, p, 'liso', OSC);
    pano('frente', c + q - t, c + q, yb, yb + 2 * q, p, 'liso', OSC);
    const n = texto.length, base = yb + 2 * q + 0.12, paso = (y1 - 0.12 - base) / n;
    for (let i = 0; i < n; i++) {
      const top = y1 - 0.12 - i * paso;
      aviso('frente', c - 0.35, c + 0.35, top - paso, top, p, texto[i], {fondo: BANDERA, tinta: OSC});
    }
  }
  bandera(44.7, 5.1, 8.7, 'AMARILO');
  bandera(60.0, 5.6, 9.3, 'APTOS');
  bandera(75.6, 5.7, 9.5, 'AMARILO');

  // ===================== PLANTERS AT THE FOOT OF THE FACADE =====================
  for (const [a, b] of [[39.0, 44.3], [46.6, 52.2], [53.0, 70.4], [75.0, 86.6]]) {
    caja(a, b, 0, 0.24, 1.5, F, 'liso', 0x2b2a28);
    const n = Math.round((b - a) / 0.9), w = (b - a - 0.2) / n;
    for (let i = 0; i < n; i++) {
      const h = 0.4 + 0.07 * ((i * 5) % 4);
      caja(a + 0.1 + i * w, a + 0.1 + (i + 1) * w, 0.24, h, 1.62 + 0.06 * (i % 3), F - 0.12, 'liso', i % 3 === 1 ? 0x67823f : VERDE);
    }
  }

  // ===================== SUBARU SHOWROOM (LEFT) =====================
  const SX = 1.5, G = 2.7, HS = 3.6;
  caja(SX, XA, 0, 4.5, G, ZB, 'liso', GRIS);
  // fascia and thin projecting roof
  caja(SX - 0.1, XA, HS, 4.5, 1.95, G, 'liso', 0x827b76);
  caja(SX - 0.3, XA, 4.5, 4.8, 1.5, ZB, 'metal', 0xc6c6c4);
  techo(SX - 0.3, XA, 1.5, ZB, 4.81, 'metal', 0xaeb0b0);
  pano('frente', SX - 0.1, XA, HS, HS + 0.12, 1.94, 'metal', 0xd6d5d2);
  // plinth and continuous glazing
  caja(SX, XA, 0, 0.15, G - 0.15, G, 'concreto', 0x77736d);
  const bays = 14, x1 = 36.9, bw = (x1 - SX) / bays;
  for (let i = 0; i < bays; i++) {
    const a = SX + i * bw;
    ventana('frente', a, a + bw, 0.15, HS, G, {vidrio: 0x4a5a60, marco: 0x8b8d8c, nx: 2, ny: 1});
    if (i % 2 === 0) caja(a, a + 0.16, 0, HS, G - 0.35, G, 'metal', 0xd2d2cf);
  }
  // white pier next to Amarilo
  caja(x1, XA, 0, HS, 2.2, G, 'liso', 0xd3cdc5);
  // signs
  caja(18.8, 25.2, 3.3, 4.65, 1.42, 1.95, 'liso', 0x1d3f7c);
  aviso('frente', 18.9, 25.1, 3.38, 4.57, 1.4, 'SUBARU', {fondo: 0x1d3f7c, tinta: 0xffffff});
  aviso('frente', 34.2, 37.8, 3.8, 4.35, 1.93, 'Praco Didacol', {fondo: 0x827b76, tinta: 0xf0f0f0});
  // left side: glazed return, then blank wall
  for (let i = 0; i < 3; i++) {
    ventana('izq', 2.8 + i * 2.5, 5.3 + i * 2.5, 0.15, HS, SX, {vidrio: 0x4a5a60, marco: 0x8b8d8c, nx: 2});
  }
  pano('izq', 12.5, 15.5, 0, 3.0, SX - 0.02, 'metal', 0x8d9092);
  for (const rx of [9, 20, 31]) caja(rx, rx + 1.5, 4.8, 5.5, 11, 12.3, 'metal', 0xb4b5b3);

  // ===================== BACK =====================
  for (let i = 0; i < 7; i++) {
    const a = 4 + i * 4.8;
    ventana('fondo', a, a + 2.2, 2.4, 3.4, ZB, {vidrio: VID, marco: 0x77797a, nx: 2});
  }
  for (let i = 0; i < 9; i++) {
    const a = 41 + i * 5;
    if (i === 4) pano('fondo', a, a + 2.6, 0, 2.8, ZB + 0.02, 'metal', 0x4a4744);
    else ventana('fondo', a, a + 2.2, 2.6, 3.6, ZB, {vidrio: VID, marco: OSC, nx: 2});
  }
  pano('fondo', XA, XD, 4.22, 4.25, ZB + 0.01, 'liso', JUNTA);
}

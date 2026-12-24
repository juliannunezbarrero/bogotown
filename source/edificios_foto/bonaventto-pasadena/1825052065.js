export const medidas = { ancho: 11.6, fondo: 24.3, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaea, W2 = 0xdcdedf, TEJA = 0x9c6650, TEJA2 = 0x855442, VERDE = 0x5f7a62;
  const MARCO = 0x8f8562, REJA = 0x7d6a48, PUERTA = 0xa3987a, VID = 0x4a5358, OSC = 0x25272a;
  const X = 11.3, XE = 11.6;            // side-street wall plane and eave edge
  const ZF = 3.2, ZR = 8.8, ZB = 15;    // house front, ridge, house rear
  const yr = z => z < ZR ? 6.8 - (ZR - z) * 0.27 : 6.8 - (z - ZR) * 0.45;

  // ---------- MAIN HOUSE ----------
  caja(0, 10.9, 0, 3.4, ZF, ZB, 'concreto', W);
  caja(10.9, X, 0, 3.4, ZF, 10.1, 'concreto', W);
  caja(10.9, X, 0, 3.4, 11.3, ZB, 'concreto', W);
  caja(10.9, X, 2.6, 3.4, 10.1, 11.3, 'concreto', W);
  // arched head of the entrance
  for (let i = 0; i < 10; i++) {
    const a = 10.1 + i * 0.12, t = (a + 0.06 - 10.7) / 0.6;
    const y = 2.2 + 0.38 * Math.sqrt(Math.max(0, 1 - t * t));
    caja(10.9, X, y, 2.6, a, a + 0.12, 'concreto', W);
  }
  // upper walls and gables
  pano('frente', 0, X, 3.4, yr(ZF), ZF, 'concreto', W);
  pano('fondo', 0, X, 3.4, yr(ZB), ZB, 'concreto', W);
  for (const x of [0, X]) {
    cuad([x, 3.4, ZF], [x, 3.4, ZR], [x, yr(ZR), ZR], [x, yr(ZF), ZF], 'concreto', W);
    cuad([x, 3.4, ZR], [x, 3.4, ZB], [x, yr(ZB), ZB], [x, yr(ZR), ZR], 'concreto', W);
  }
  // tiled roof, fascia and soffit
  for (const s of [[2.85, ZR], [ZR, 15.3]]) {
    const a = s[0], b = s[1], ya = yr(a), yb = yr(b);
    cuad([0, ya, a], [XE, ya, a], [XE, yb, b], [0, yb, b], 'liso', TEJA);
    cuad([XE, ya - 0.1, a], [XE, yb - 0.1, b], [XE, yb, b], [XE, ya, a], 'liso', VERDE);
    cuad([XE - 0.02, ya - 0.38, a], [XE - 0.02, yb - 0.38, b], [XE - 0.02, yb - 0.1, b], [XE - 0.02, ya - 0.1, a], 'liso', W);
    cuad([X, ya - 0.38, a], [XE - 0.02, ya - 0.38, a], [XE - 0.02, yb - 0.38, b], [X, yb - 0.38, b], 'liso', W2);
    for (let i = 0; i < 40; i++) {
      const x0 = 0.02 + i * 0.29, xm = x0 + 0.08, x1 = x0 + 0.16;
      const c = i === 39 ? VERDE : (i % 3 === 1 ? TEJA2 : TEJA);
      cuad([x0, ya, a], [xm, ya + 0.07, a], [xm, yb + 0.07, b], [x0, yb, b], 'liso', c);
      cuad([xm, ya + 0.07, a], [x1, ya, a], [x1, yb, b], [xm, yb + 0.07, b], 'liso', c);
    }
  }
  caja(0, XE, 6.74, 6.89, ZR - 0.1, ZR + 0.1, 'liso', TEJA2);
  // front eave: white cornice with tile ends
  caja(0, XE, yr(2.85) - 0.28, yr(2.85) - 0.06, 2.87, ZF, 'liso', W);
  for (let i = 0; i < 40; i++) {
    const x = 0.02 + i * 0.29;
    caja(x, x + 0.16, yr(2.85) - 0.07, yr(2.85) + 0.05, 2.8, 2.92, 'liso', i % 3 ? 0x6b6a4c : TEJA2);
    caja(x, x + 0.15, yr(2.85) - 0.38, yr(2.85) - 0.27, 3.02, ZF, 'liso', W);
  }
  caja(0, XE, yr(15.3) - 0.2, yr(15.3) - 0.02, ZB, 15.3, 'liso', W);

  // chimney
  caja(9.9, 10.6, 5.6, 6.8, 10.2, 10.85, 'concreto', W);
  caja(10.6, 10.62, 6.45, 6.75, 10.32, 10.73, 'liso', 0x6b3a32);
  caja(9.8, 10.7, 6.8, 6.92, 10.1, 10.95, 'liso', 0xc9c9c4);
  caja(9.8, 10.7, 6.92, 7.0, 10.1, 10.95, 'liso', 0x6e5a4e);

  // ---------- MAIN FACADE, UPPER FLOOR ----------
  ventana('frente', 0.6, 3.3, 3.55, 4.6, ZF, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(0.5, 3.4, 3.47, 3.55, ZF - 0.1, ZF, 'liso', MARCO);
  aviso('frente', 1.55, 2.3, 3.85, 4.35, ZF - 0.07, '625 4503', {fondo: 0xf2f2f0, tinta: 0x222222});
  ventana('frente', 5.1, 6.0, 4.15, 4.6, ZF, {vidrio: VID, marco: MARCO});
  ventana('frente', 8.7, X, 3.55, 4.6, ZF, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(8.6, X + 0.08, 3.47, 3.55, ZF - 0.1, ZF, 'liso', W2);
  aviso('frente', 8.85, 9.6, 3.85, 4.35, ZF - 0.07, '625 4503', {fondo: 0xf2f2f0, tinta: 0x222222});
  aviso('frente', 10.65, 11.2, 3.75, 4.3, ZF - 0.07, 'ARRIENDO', {fondo: 0xf2d51f, tinta: 0xb03020});

  // ---------- MAIN FACADE, GROUND FLOOR UNDER PORCH ----------
  ventana('frente', 0.6, 3.1, 0.9, 2.3, ZF, {vidrio: 0x353c40, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 5.6, 7.6, 0.9, 2.3, ZF, {vidrio: 0x353c40, marco: MARCO, nx: 3, ny: 1});
  caja(4.0, 5.0, 0, 2.2, ZF - 0.06, ZF, 'liso', 0x6b5136);
  ventana('frente', 8.4, 10.6, 0.9, 2.3, ZF, {vidrio: 0x353c40, marco: MARCO, nx: 3, ny: 1});
  // porch floor and canopy
  caja(0, X, 0, 0.08, 0.1, ZF, 'concreto', 0x9b9791);
  cuad([0, 2.58, 0.2], [X + 0.1, 2.58, 0.2], [X + 0.1, 2.8, ZF], [0, 2.8, ZF], 'liso', 0xb9bba8);
  caja(0, X + 0.1, 2.5, 2.6, 0.16, 0.26, 'metal', 0x85898c);
  caja(X + 0.02, X + 0.1, 2.5, 2.6, 0.26, ZF, 'metal', 0x85898c);
  for (const x of [0.12, 3.15, 6.15, 11.12]) caja(x, x + 0.1, 0, 2.55, 0.16, 0.26, 'metal', 0xd4d2c8);

  // ---------- FRONT FENCE ----------
  caja(0, 6.4, 0, 0.8, 0.05, 0.3, 'concreto', W);
  for (const p of [[0, 0.4], [3.0, 3.4], [6.0, 6.4], [10.95, X]]) {
    caja(p[0], p[1], 0, 2.28, 0.05, 0.35, 'concreto', W);
    caja(p[0], p[1] + 0.03, 2.28, 2.36, 0.02, 0.38, 'liso', W2);
  }
  const flor = (cx, cy) => {
    for (const d of [[0, 0.11], [0, -0.11], [0.11, 0], [-0.11, 0]]) {
      for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
        const q = (r, t) => [cx + d[0] + r * Math.cos(t), cy + d[1] + r * Math.sin(t), 0.1];
        cuad(q(0.08, a), q(0.08, b), q(0.115, b), q(0.115, a), 'metal', REJA);
      }
    }
  };
  for (const b of [[0.4, 3.0], [3.4, 6.0]]) {
    const a0 = b[0], a1 = b[1], n = 17, st = (a1 - a0) / n;
    caja(a0, a1, 0.8, 1.68, 0.18, 0.22, 'liso', 0xdfe2e4);
    caja(a0, a1, 1.66, 1.71, 0.1, 0.2, 'metal', REJA);
    // rounded lower corners of the openings
    for (let k = 0; k < 5; k++) {
      const h = 0.42 * (1 - Math.sqrt(1 - Math.pow(1 - (k + 0.5) / 5, 2)));
      caja(a0 + k * 0.084, a0 + (k + 1) * 0.084, 0.8, 0.8 + h, 0.05, 0.3, 'concreto', W);
      caja(a1 - (k + 1) * 0.084, a1 - k * 0.084, 0.8, 0.8 + h, 0.05, 0.3, 'concreto', W);
    }
    const top = x => 1.95 + 0.38 * Math.sin(Math.PI * (x - a0) / (a1 - a0));
    for (let i = 0; i < n; i++) {
      const x = a0 + (i + 0.5) * st;
      caja(x - 0.012, x + 0.012, 0.8, top(x), 0.1, 0.13, 'metal', REJA);
      const xa = a0 + i * st, xb = xa + st;
      cuad([xa, top(xa) - 0.03, 0.1], [xb, top(xb) - 0.03, 0.1], [xb, top(xb) + 0.02, 0.1], [xa, top(xa) + 0.02, 0.1], 'metal', REJA);
    }
    flor((a0 + a1) / 2, 1.98);
  }
  // front gate
  caja(6.4, 10.95, 0.05, 0.7, 0.14, 0.2, 'metal', PUERTA);
  caja(6.4, 10.95, 0.7, 1.68, 0.16, 0.19, 'liso', 0xd5dadd);
  for (const y of [0.68, 1.66, 2.2]) caja(6.4, 10.95, y, y + 0.05, 0.1, 0.19, 'metal', REJA);
  for (let i = 0; i <= 30; i++) {
    const x = 6.41 + i * 0.15;
    caja(x, x + 0.025, 0.7, 2.25, 0.1, 0.14, 'metal', REJA);
  }
  rejilla(6.45, 10.9, 0.1, 0.66, 10, 2, (a0, a1, y0, y1) => {
    caja(a0 + 0.04, a1 - 0.04, y0 + 0.03, y1 - 0.03, 0.11, 0.14, 'metal', 0xb2a78a);
  });
  // side gate of the porch, on the side street
  caja(X - 0.12, X - 0.06, 0.05, 0.7, 0.35, ZF, 'metal', PUERTA);
  caja(X - 0.11, X - 0.08, 0.7, 1.68, 0.35, ZF, 'liso', 0xd5dadd);
  for (const y of [0.68, 1.66, 2.2]) caja(X - 0.1, X - 0.02, y, y + 0.05, 0.35, ZF, 'metal', REJA);
  for (let i = 0; i < 19; i++) {
    const z = 0.38 + i * 0.15;
    caja(X - 0.06, X - 0.02, 0.7, 2.25, z, z + 0.025, 'metal', REJA);
  }
  rejilla(0.4, 3.15, 0.1, 0.66, 6, 2, (a0, a1, y0, y1) => {
    caja(X - 0.06, X - 0.02, y0 + 0.03, y1 - 0.03, a0 + 0.04, a1 - 0.04, 'metal', 0xb2a78a);
  });
  // party wall on the left of the porch
  caja(0, 0.12, 0, 2.5, 0.3, ZF, 'concreto', W);

  // ---------- SIDE STREET GABLE FACADE ----------
  const rejas = (a0, a1, y0, y1, paso) => {
    const n = Math.round((a1 - a0) / paso);
    for (let i = 0; i <= n; i++) {
      const z = a0 + (a1 - a0 - 0.025) * i / n;
      caja(X, X + 0.1, y0, y1, z, z + 0.025, 'metal', MARCO);
    }
    for (const y of [y0 + 0.1, y1 - 0.14]) caja(X + 0.02, X + 0.11, y, y + 0.03, a0, a1, 'metal', MARCO);
  };
  ventana('der', ZF, 4.0, 3.55, 4.6, X, {vidrio: VID, marco: MARCO});
  aviso('der', 3.28, 3.92, 3.75, 4.35, X + 0.07, 'ARRIENDO', {fondo: 0xf2d51f, tinta: 0xb03020});
  ventana('der', 6.4, 7.6, 3.6, 4.65, X, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  aviso('der', 6.5, 7.0, 3.95, 4.35, X + 0.07, '625 4503', {fondo: 0xf2f2f0, tinta: 0x222222});
  ventana('der', 9.75, 10.8, 3.6, 4.7, X, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(X, X + 0.1, 3.53, 3.6, 9.7, 10.85, 'liso', MARCO);
  aviso('der', 10.2, 10.74, 3.75, 4.2, X + 0.07, '625 4503', {fondo: 0xf2f2f0, tinta: 0x222222});
  ventana('der', 6.4, 7.6, 1.4, 2.05, X, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  rejas(6.4, 7.6, 1.4, 2.05, 0.13);
  ventana('der', 12.4, 14.4, 1.1, 2.7, X, {vidrio: 0x2d3136, marco: MARCO, nx: 4, ny: 1});
  rejas(12.4, 14.4, 1.1, 2.7, 0.14);
  // recessed arched entrance
  caja(10.9, X + 0.12, 0, 0.16, 10.1, 11.3, 'concreto', 0xa9a294);
  caja(10.9, X, 0.16, 0.32, 10.1, 11.3, 'concreto', 0x8d877c);
  pano('der', 10.1, 11.3, 0.32, 2.58, 10.93, 'vidrio', 0x30363a);
  caja(10.93, 11.02, 0.32, 1.12, 10.1, 11.3, 'metal', PUERTA);
  rejilla(10.14, 11.26, 0.36, 1.08, 4, 2, (a0, a1, y0, y1) => {
    caja(11.02, 11.05, y0 + 0.03, y1 - 0.03, a0 + 0.03, a1 - 0.03, 'metal', 0xb8ad8e);
  });
  for (let i = 0; i < 9; i++) {
    const z = 10.12 + i * 0.14;
    caja(10.97, 11.0, 1.12, 2.55, z, z + 0.025, 'metal', PUERTA);
  }
  caja(10.95, 11.03, 1.12, 2.55, 10.67, 10.73, 'metal', PUERTA);
  caja(10.95, 11.03, 2.0, 2.05, 10.1, 11.3, 'metal', PUERTA);
  // wall lantern
  caja(X, X + 0.14, 3.18, 3.22, 12.68, 12.72, 'metal', 0x3b3228);
  caja(X + 0.06, X + 0.2, 3.2, 3.42, 12.63, 12.77, 'liso', 0x5a4c3a);
  caja(X + 0.03, X + 0.23, 3.42, 3.47, 12.6, 12.8, 'metal', 0x3b3228);
  // plinth
  caja(X, X + 0.04, 0, 0.16, ZF, 10.05, 'liso', 0xf2f2f0);
  caja(X, X + 0.04, 0, 0.16, 11.35, 14.5, 'liso', 0xf2f2f0);

  // ---------- LOW GARAGE / COPY SHOP ----------
  caja(0, 10.5, 0, 3.7, ZB, 17.8, 'concreto', W);
  caja(10.5, X, 0, 3.7, ZB, 15.5, 'concreto', W);
  caja(10.5, X, 0, 3.7, 17.2, 17.8, 'concreto', W);
  caja(10.5, X, 2.5, 3.7, 15.5, 17.2, 'concreto', W);
  pano('der', 15.5, 17.2, 0, 2.5, 10.53, 'liso', OSC);
  caja(10.5, 10.95, 0, 1.15, 16.1, 17.2, 'liso', 0xe6e8ea);
  aviso('der', 16.2, 17.1, 0.3, 0.9, 10.97, 'SELLOS', {fondo: 0xf0f1f2, tinta: 0x55606a});
  caja(10.5, 10.9, 0, 1.3, 15.55, 16.0, 'liso', 0x3a5f8a);
  // open gate leaves folded on the wall
  for (const z of [14.55, 17.25]) {
    caja(X, X + 0.06, 0.05, 2.45, z, z + 0.9, 'metal', PUERTA);
    rejilla(z + 0.05, z + 0.85, 0.12, 1.1, 2, 3, (a0, a1, y0, y1) => {
      caja(X + 0.06, X + 0.09, y0 + 0.03, y1 - 0.03, a0 + 0.03, a1 - 0.03, 'metal', 0xb8ad8e);
    });
    aviso('der', z + 0.07, z + 0.83, 1.3, 2.35, X + 0.08, z < 15 ? 'PAPELERÍA' : 'SELLOS', {fondo: 0xf1f0ee, tinta: 0xa8322c});
  }

  // ---------- CORNER SHOP (CIGARRERÍA) ----------
  caja(0, 10.7, 0, 3.5, 17.8, 24.3, 'concreto', W);
  caja(10.7, X, 0, 3.5, 17.8, 18.3, 'concreto', W);
  caja(10.7, X, 0, 3.5, 22.9, 24.3, 'concreto', W);
  caja(10.7, X, 2.7, 3.5, 18.3, 22.9, 'concreto', W);
  caja(10.7, X + 0.05, 2.25, 2.7, 18.3, 22.9, 'metal', 0xa08c70);
  for (let i = 0; i < 4; i++) caja(10.9, X - 0.04 + i * 0.01, 2.13 + i * 0.03, 2.15 + i * 0.03, 18.3, 22.9, 'metal', 0x7c6c58);
  caja(10.7, X, 0, 0.1, 18.3, 22.9, 'concreto', 0xb5b0a6);
  // menu panel
  caja(10.7, 11.05, 0.1, 2.25, 18.35, 20.1, 'liso', 0xd9cf9c);
  const menu = [['CAFÉ CON LECHE', 'TINTO', 'AROMÁTICA', 'CARAJILLO', 'LICORES', 'HELADOS'],
    ['PASTELES', 'AREPAS DE HUEVO', 'EMPANADAS HORNEADAS', 'CERVEZAS', 'EMPANADAS FRITAS', 'PASTEL DE YUCA']];
  for (let c = 0; c < 2; c++) for (let r = 0; r < 6; r++) {
    const z = 18.45 + c * 0.83, y = 1.86 - r * 0.25;
    aviso('der', z, z + 0.72, y, y + 0.17, 11.07, menu[c][r], {fondo: 0x7a2430, tinta: 0xf4ead0});
  }
  caja(11.05, 11.07, 0.18, 0.5, 18.6, 19.0, 'liso', 0xe2b63a);
  caja(11.05, 11.07, 0.18, 0.5, 19.3, 19.7, 'liso', 0xe8dcc0);
  // dark opening and glazed doors
  pano('der', 20.1, 21.25, 0.1, 2.25, 10.73, 'liso', 0x1f1d1f);
  ventana('der', 21.25, 22.4, 0.1, 2.2, 10.98, {vidrio: 0x59666a, marco: 0xc8cacb, nx: 1, ny: 1});
  caja(10.7, 10.98, 0.1, 2.25, 21.25, 22.9, 'metal', 0x54565a);
  ventana('der', 22.4, 22.9, 0.1, 2.2, 10.98, {vidrio: 0x3f484c, marco: 0xc8cacb});
  aviso('der', 21.45, 22.2, 0.35, 0.95, 11.05, 'HELADOS', {fondo: 0xb02a30, tinta: 0xffffff});
  // sign with logo
  caja(X, X + 0.1, 2.72, 3.36, 18.35, 22.85, 'liso', 0x1d1c20);
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 8, b = (k + 1) * Math.PI / 8, x = X + 0.115;
    cuad([x, 2.98, 20.6 + 0.42 * Math.cos(a)], [x, 2.98 + 0.34 * Math.sin(a), 20.6 + 0.42 * Math.cos(a)],
      [x, 2.98 + 0.34 * Math.sin(b), 20.6 + 0.42 * Math.cos(b)], [x, 2.98, 20.6 + 0.42 * Math.cos(b)], 'liso', 0xe9e4cf);
  }
  caja(X + 0.1, X + 0.13, 3.04, 3.14, 20.42, 20.78, 'liso', 0x2a2724);
  aviso('der', 20.0, 21.2, 2.78, 2.98, X + 0.14, 'CIGARRERÍA', {fondo: 0xd9b85a, tinta: 0x2a2320});
  // security camera
  caja(X, X + 0.2, 3.25, 3.33, 23.6, 23.7, 'liso', 0xe8e8e8);

  // tiled lips over garage and shop
  const alero = (z0, z1, y) => {
    caja(X - 0.1, X + 0.1, y - 0.16, y, z0, z1, 'liso', VERDE);
    cuad([X - 0.7, y + 0.24, z0], [XE - 0.02, y, z0], [XE - 0.02, y, z1], [X - 0.7, y + 0.24, z1], 'liso', TEJA2);
    cuad([X - 0.7, y - 0.03, z0], [X - 0.7, y - 0.03, z1], [X - 0.7, y + 0.24, z1], [X - 0.7, y + 0.24, z0], 'liso', W);
    const n = Math.floor((z1 - z0) / 0.25);
    for (let i = 0; i < n; i++) {
      const z = z0 + 0.03 + i * (z1 - z0) / n, m = z + 0.08, e = z + 0.16, c = i % 3 ? 0x5d5a48 : 0x74503f;
      cuad([X - 0.7, y + 0.24, z], [XE - 0.02, y, z], [XE - 0.02, y + 0.08, m], [X - 0.7, y + 0.32, m], 'liso', c);
      cuad([X - 0.7, y + 0.32, m], [XE - 0.02, y + 0.08, m], [XE - 0.02, y, e], [X - 0.7, y + 0.24, e], 'liso', c);
      caja(XE - 0.06, XE, y - 0.03, y + 0.05, z + 0.02, e - 0.02, 'liso', c);
    }
  };
  alero(15.32, 17.8, 3.7);
  alero(17.8, 24.3, 3.5);

  // ---------- REAR ROOFS ----------
  techo(0, 10.6, 15.3, 17.8, 3.72, 'concreto', 0x9a958c);
  techo(0, 10.6, 17.8, 24.3, 3.52, 'concreto', 0x9a958c);
  // small rear gable with tiled roof
  const g0 = 19.4, gm = 21.8, g1 = 24.2;
  for (const x of [0.1, 8.6]) {
    cuad([x, 3.5, g0], [x, 3.5, gm], [x, 4.5, gm], [x, 3.75, g0], 'concreto', W);
    cuad([x, 3.5, gm], [x, 3.5, g1], [x, 3.75, g1], [x, 4.5, gm], 'concreto', W);
  }
  pano('frente', 0.1, 8.6, 3.5, 3.75, g0, 'concreto', W);
  pano('fondo', 0.1, 8.6, 3.5, 3.75, g1, 'concreto', W);
  cuad([0.05, 3.76, g0], [8.85, 3.76, g0], [8.85, 4.52, gm], [0.05, 4.52, gm], 'liso', TEJA);
  cuad([0.05, 4.52, gm], [8.85, 4.52, gm], [8.85, 3.76, g1], [0.05, 3.76, g1], 'liso', TEJA);
  for (let i = 0; i < 29; i++) {
    const x = 0.08 + i * 0.3;
    cuad([x, 3.8, g0], [x + 0.13, 3.8, g0], [x + 0.13, 4.56, gm], [x, 4.56, gm], 'liso', TEJA2);
    cuad([x, 4.56, gm], [x + 0.13, 4.56, gm], [x + 0.13, 3.8, g1], [x, 3.8, g1], 'liso', TEJA2);
  }

  // water tank on its white pedestal
  caja(6.5, 7.9, 3.7, 5.2, 15.4, 16.8, 'concreto', W);
  const N = 14, cx = 7.2, cz = 16.1, R = 0.62;
  for (let k = 0; k < N; k++) {
    const a = k * 2 * Math.PI / N, b = (k + 1) * 2 * Math.PI / N;
    const p = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(p(R, a, 5.2), p(R, b, 5.2), p(R, b, 6.5), p(R, a, 6.5), 'concreto', 0xaaa79f);
    cuad(p(R + 0.05, a, 6.42), p(R + 0.05, b, 6.42), p(R + 0.05, b, 6.55), p(R + 0.05, a, 6.55), 'concreto', 0x96938b);
    cuad(p(R + 0.05, a, 6.55), p(R + 0.05, b, 6.55), p(0.05, b, 6.6), p(0.05, a, 6.6), 'concreto', 0x9d9a92);
  }
}

export const medidas = { ancho: 27.6, fondo: 23, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e5e8, W2 = 0xd3d6d9, JOINT = 0x4a4f55, DARK = 0x2b2d34;
  const GREY = 0x6d7680, GREY2 = 0x59626c, ROOF = 0x8d9092, FR = 0xc6cbcd;
  const GL = 0x2f393c, GREEN = 0xa3c2b9;
  const L = 0.05, X1 = 17.1, R = 27.5, XG = 26.3;
  const ZG = 0.7, ZS = 16, ZB = 22.9, H = 8.5, HR = 8.1;

  // ---------- Main volumes ----------
  caja(L, X1, 0, HR, ZG, ZS, 'liso', W);
  caja(X1, XG, 0, HR, 0.5, ZS, 'liso', W);
  caja(X1, R, 0, H, 0, 0.5, 'liso', W);              // panelled street wall
  caja(XG, R, 6.9, H, 0.5, 14.4, 'liso', W);         // side beam
  caja(XG, R, 0, H, 14.4, ZS, 'liso', W);            // rear pier
  caja(L, X1, 7.65, H, 0, ZG, 'liso', W);            // fascia over the glazing
  caja(L, 0.25, 0, 7.65, 0.1, ZG, 'liso', W2);       // left end wall
  caja(L, 0.3, HR, H, ZG, 1.8, 'liso', W);           // parapet return
  techo(L, XG, 0.7, ZS, HR + 0.02, 'concreto', ROOF);

  // Set-back upper volume
  caja(L, 18.4, HR, 9.9, 1.8, ZS, 'liso', W);
  techo(L + 0.2, 18.2, 2, ZS - 0.1, 9.92, 'concreto', ROOF);
  pano('frente', L, 18.4, 8.88, 8.92, 1.785, 'liso', JOINT);
  pano('der', 1.8, ZS, 8.88, 8.92, 18.415, 'liso', JOINT);
  for (let i = 1; i < 6; i++) {
    const x = i * 3.05;
    pano('frente', x, x + 0.025, 8.92, 9.9, 1.785, 'liso', 0xaeb2b6);
  }
  caja(18.4, 18.46, HR, 9.8, 2.3, 2.36, 'metal', 0x777c80);
  caja(18.4, 18.46, HR, 9.6, 3.1, 3.16, 'metal', 0x777c80);

  // Rear grey volumes
  caja(L, 25.9, 0, 10.2, ZS, ZB, 'liso', GREY);
  caja(25.9, R, 0, 4.7, ZS, ZB, 'liso', GREY2);
  techo(L + 0.1, 25.8, ZS + 0.1, ZB - 0.1, 10.22, 'concreto', ROOF);
  techo(25.9, R - 0.05, ZS + 0.05, ZB - 0.05, 4.72, 'concreto', ROOF);
  for (let i = 1; i < 4; i++) {
    pano('der', ZS, ZB, i * 1.17, i * 1.17 + 0.03, R + 0.015, 'liso', 0x434b54);
  }
  // Louvres on the grey volume
  pano('der', 16.6, 19.8, 5.1, 9.5, 25.915, 'metal', 0x424950);
  for (let i = 0; i < 16; i++) {
    const y = 5.15 + i * 0.27;
    caja(25.9, 26.0, y, y + 0.12, 16.6, 19.8, 'metal', 0x858d94);
  }
  // Roof equipment
  caja(20.5, 22.7, 10.2, 11.2, 18, 20, 'metal', 0x9ba1a5);
  caja(15, 16.6, 10.2, 11, 18.4, 20.2, 'metal', 0x9ba1a5);
  caja(5, 8, 10.2, 10.9, 18, 20.5, 'metal', 0x8b9195);

  // ---------- Glazed main facade: 3 bays ----------
  const bay = (X1 - 0.25) / 3;
  caja(0.25, X1, 0, 0.5, 0.1, ZG, 'liso', DARK);
  caja(0.25, X1, 0.5, 0.6, 0.05, ZG, 'metal', W2);
  pano('frente', 0.25, X1, 7.55, 7.65, ZG - 0.02, 'liso', 0x55595c);
  for (let b = 0; b < 3; b++) {
    const a = 0.25 + b * bay, c = a + bay;
    const w0 = a + (b ? 0.13 : 0.02), w1 = c - (b < 2 ? 0.13 : 0.02);
    ventana('frente', w0, w1, 4.8, 7.56, ZG, {vidrio: GL, marco: FR, grosor: 0.08, nx: 2, ny: 3});
    ventana('frente', w0, w1, 0.6, 3.68, ZG, {vidrio: GL, marco: FR, grosor: 0.07, nx: 2, ny: 1});
    if (b < 2) caja(c - 0.13, c + 0.13, 0.6, 7.65, 0.4, ZG, 'metal', 0xb9c2c3);
  }
  // Pale green glass spandrel on the right bay
  const b2 = 0.25 + 2 * bay;
  ventana('frente', b2 + 0.13, X1 - 0.02, 3.8, 4.72, ZG, {vidrio: GREEN, marco: 0xb5cbc4, grosor: 0.04, nx: 3, ny: 1});
  caja(b2 + 0.13, X1, 4.7, 4.82, 0.5, ZG, 'metal', W2);
  caja(b2 + 0.13, X1, 3.66, 3.8, 0.45, ZG, 'metal', W2);

  // Sign band
  const signs = [
    [0.25, 1.65, 'BMW', 0x1c69b4],
    [1.7, 3.0, 'M', 0x3a4048],
    [3.05, 4.3, 'i', 0x2b78c5],
    [4.35, 5.8, 'BMW Premium Selection', 0x2a2c2e],
    [5.85, b2 + 0.13, 'Autogermana', 0x2a2c2e]
  ];
  for (const s of signs) {
    caja(s[0], s[1], 3.72, 4.85, -0.15, ZG, 'liso', W);
    aviso('frente', s[0] + 0.04, s[1] - 0.04, 3.78, 4.8, -0.165, s[2], {fondo: 0xe6e8ea, tinta: s[3]});
  }
  caja(0.25, b2 + 0.25, 3.58, 3.73, -0.25, -0.08, 'metal', 0xc3c8cb);
  for (let i = 0; i < 4; i++) {
    const x = 0.4 + i * 3.6;
    caja(x, x + 0.08, 3.6, 3.72, -0.1, ZG, 'metal', 0xaab0b3);
  }

  // Showroom posters on the glass
  pano('frente', 8.0, 8.75, 0.7, 2.75, 0.62, 'liso', 0xa9bcc8);
  pano('frente', 8.8, 9.6, 0.7, 2.75, 0.62, 'liso', 0x1f6fd0);
  pano('frente', 9.65, 10.4, 0.7, 2.75, 0.62, 'liso', 0x8fb0c9);

  // ---------- White panelled wall ----------
  const rows = [];
  for (let i = 0; i < 7; i++) rows.push(8.08 - i * 1.13);
  for (const y of rows) {
    pano('frente', X1, R, y - 0.022, y + 0.022, -0.012, 'liso', JOINT);
    pano('der', 14.4, ZS, y - 0.022, y + 0.022, R + 0.012, 'liso', JOINT);
    pano('izq', ZG, ZS, y - 0.015, y + 0.015, L - 0.012, 'liso', 0x9a9fa4);
  }
  pano('frente', X1 + 0.95, X1 + 0.97, 0, 8.06, -0.01, 'liso', 0xa4a9ae);
  pano('frente', R - 0.97, R - 0.95, 0, 8.06, -0.01, 'liso', 0xa4a9ae);
  pano('frente', 22.3, 22.32, 8.1, H, -0.01, 'liso', 0x8d9298);
  caja(22.4, 22.65, 7.98, 8.08, -0.25, 0, 'metal', 0x6b7074);
  caja(X1 + 0.05, X1 + 0.15, 4.3, 4.4, -0.15, 0, 'metal', 0xd5d8da);
  pano('der', 0, ZS, 8.36, 8.39, R + 0.012, 'liso', 0xa4a9ae);

  // ---------- Right side: recessed two-storey glazing ----------
  caja(XG, R, 0, 0.25, 0.5, 14.4, 'liso', DARK);
  pano('der', 0.5, 14.4, 6.2, 6.9, XG + 0.015, 'liso', 0x33373b);
  caja(XG, XG + 0.15, 6.12, 6.26, 0.5, 14.4, 'metal', W);
  caja(XG, XG + 0.15, 3.32, 3.5, 0.5, 14.4, 'metal', W);
  const n = 6, sw = 13.9 / n;
  for (let i = 0; i < n; i++) {
    const a = 0.5 + i * sw, c = a + sw;
    ventana('der', a + 0.02, c - 0.02, 3.5, 6.12, XG, {vidrio: 0x7e898e, marco: W, grosor: 0.07});
    const door = i === 3;
    ventana('der', a + 0.02, c - 0.02, 0.25, 3.32, XG, {vidrio: door ? 0x1d2427 : GL, marco: W, grosor: 0.07, nx: door ? 2 : 1, ny: 1});
    if (door) {
      caja(XG, XG + 0.12, 2.55, 2.65, a + 0.05, c - 0.05, 'metal', W2);
      caja(XG, XG + 0.16, 1.1, 1.7, a + sw / 2 - 0.15, a + sw / 2 - 0.11, 'metal', 0xd0d4d6);
      caja(XG, XG + 0.16, 1.1, 1.7, a + sw / 2 + 0.11, a + sw / 2 + 0.15, 'metal', 0xd0d4d6);
    }
  }
  // White information panels beside the entrance
  pano('der', 5.35, 6.35, 0.4, 2.7, XG + 0.08, 'liso', 0xdadddf);
  pano('der', 10.0, 11.0, 0.4, 2.7, XG + 0.08, 'liso', 0xdadddf);

  // Printed graphics on the upper panes (z, y drawn on plane x)
  const quad = (x, p, col) => cuad([x, p[0][1], p[0][0]], [x, p[1][1], p[1][0]], [x, p[2][1], p[2][0]], [x, p[3][1], p[3][0]], 'liso', col);
  const disc = (x, z, y, r, col) => {
    const P = k => [z + r * Math.cos(k * Math.PI / 6), y + r * Math.sin(k * Math.PI / 6)];
    for (let k = 0; k < 12; k += 2) quad(x, [[z, y], P(k), P(k + 1), P(k + 2)], col);
  };
  const sector = (x, z, y, r, q, col) => {
    const P = k => [z + r * Math.cos(q * Math.PI / 2 + k * Math.PI / 4), y + r * Math.sin(q * Math.PI / 2 + k * Math.PI / 4)];
    quad(x, [[z, y], P(0), P(1), P(2)], col);
  };
  const gx = XG + 0.075;
  const coche = (z, y, len, h, body, win) => {
    const q = (u, v) => [z + u * len, y + v * h];
    quad(gx, [q(0, 0.18), q(1, 0.18), q(0.99, 0.55), q(0.02, 0.5)], body);
    quad(gx, [q(0.02, 0.5), q(0.99, 0.55), q(0.96, 0.66), q(0.2, 0.62)], body);
    quad(gx, [q(0.2, 0.6), q(0.96, 0.64), q(0.8, 1), q(0.4, 1)], body);
    quad(gx + 0.008, [q(0.28, 0.65), q(0.88, 0.68), q(0.77, 0.94), q(0.42, 0.94)], win);
    for (const u of [0.2, 0.8]) {
      disc(gx + 0.016, z + u * len, y + 0.22 * h, 0.22 * h, 0x17191b);
      disc(gx + 0.024, z + u * len, y + 0.22 * h, 0.14 * h, 0x8a9094);
    }
  };
  coche(1.0, 3.72, 5.0, 1.75, 0x33393f, 0x14181b);
  coche(9.95, 3.75, 4.1, 1.45, 0xd9dde0, 0x343b40);
  const lz = 7.05, ly = 5.25;
  disc(gx, lz, ly, 0.52, 0xe8eaec);
  disc(gx + 0.008, lz, ly, 0.48, 0x20262c);
  disc(gx + 0.016, lz, ly, 0.32, 0xeef0f2);
  sector(gx + 0.024, lz, ly, 0.29, 1, 0x1c78c8);
  sector(gx + 0.024, lz, ly, 0.29, 3, 0x1c78c8);
  // Small slanted "i" brand mark
  quad(gx, [[8.25, 4.75], [8.5, 4.75], [8.7, 5.3], [8.45, 5.3]], 0x2b63ad);
  quad(gx, [[8.49, 5.4], [8.74, 5.4], [8.79, 5.55], [8.54, 5.55]], 0x2b63ad);

  // ---------- Back and left side of the grey volume ----------
  for (let i = 0; i < 5; i++) {
    const a = 2 + i * 4.7;
    ventana('fondo', a, a + 2.8, 6.2, 7.6, ZB, {vidrio: GL, marco: 0x9aa1a6, nx: 3, ny: 1});
  }
  pano('fondo', 3, 7, 0, 3.4, ZB + 0.02, 'metal', 0x8b9298);
  pano('fondo', 12, 13.1, 0, 2.2, ZB + 0.02, 'metal', 0x434b54);
  for (let i = 1; i < 8; i++) {
    const y = i * 1.25;
    pano('izq', ZS, ZB, y, y + 0.03, L - 0.012, 'liso', 0x4b545d);
  }
}

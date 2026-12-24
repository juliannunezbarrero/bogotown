export const medidas = { ancho: 9.1, fondo: 24.1, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa45a42, BR2 = 0x8c4a37, ST = 0xd2b78f, ST2 = 0xb99c74, GR = 0x8b9188;
  const BZ = 0x94733c, BZD = 0x3a2c1a, FR = 0x4a4038, GL = 0x9fb4b4, RF = 0x8d8981, TILE = 0x8f7c66;
  const HL = 10.6, HR = 10.3, HB = 7.6;

  // ---------- Oblique front: z of the facade line at each x, d = outward offset ----------
  const zf = x => x <= 5.8 ? 0.6 - 0.6 * x / 5.8 : (x - 5.8) / 3.3;
  // side is chosen by the segment, both lines meet at x = 5.8
  const P = (x, y, d) => [x, y, zf(x) - d];
  const q = (a, b, y0, y1, d, m, c) =>
    cuad(P(a, y0, d), P(b, y0, d), P(b, y1, d), P(a, y1, d), m, c);
  const ob = (a, b, y0, y1, d0, d1, m, c) => {
    q(a, b, y0, y1, d1, m, c);
    cuad(P(a, y1, d0), P(b, y1, d0), P(b, y1, d1), P(a, y1, d1), m, c);
    cuad(P(a, y0, d0), P(b, y0, d0), P(b, y0, d1), P(a, y0, d1), m, c);
    cuad(P(a, y0, d0), P(a, y0, d1), P(a, y1, d1), P(a, y1, d0), m, c);
    cuad(P(b, y0, d0), P(b, y0, d1), P(b, y1, d1), P(b, y1, d0), m, c);
  };
  const vent = (a, b, y0, y1, divs, d, col) => {
    const g = 0.06;
    q(a, b, y0, y1, d + 0.025, 'vidrio', GL);
    ob(a, b, y0, y0 + g, d, d + 0.08, 'metal', col);
    ob(a, b, y1 - g, y1, d, d + 0.08, 'metal', col);
    ob(a, a + g, y0, y1, d, d + 0.08, 'metal', col);
    ob(b - g, b, y0, y1, d, d + 0.08, 'metal', col);
    for (const f of divs) {
      const x = a + (b - a) * f;
      ob(x - g / 2, x + g / 2, y0, y1, d, d + 0.07, 'metal', col);
    }
  };

  // ---------- Solid massing ----------
  caja(0.05, 6.0, 0, HL, 0.9, 8.4, 'ladrillo', BR);
  caja(6.0, 9.05, 0, HR, 1.05, 5.3, 'liso', ST);
  caja(0.1, 9.1, 0, HL, 8.4, 14.6, 'liso', GR);
  caja(3.9, 9.1, 0, HL, 14.6, 20.6, 'liso', GR);
  caja(0.2, 3.9, 0, HB, 16.7, 20.6, 'liso', GR);
  caja(4.8, 9.1, 0, HB, 20.6, 24.1, 'liso', GR);
  // oblique rear corner beside the left notch
  cuad([3.9, 0, 14.6], [0.2, 0, 16.7], [0.2, HB, 16.7], [3.9, HB, 14.6], 'liso', GR);
  cuad([3.9, HB, 14.6], [3.9, HB, 16.7], [0.2, HB, 16.7], [2.05, HB, 15.65], 'concreto', RF);

  // ---------- Front brick wall, with garage opening ----------
  q(0, 5.8, 2.4, HL, 0, 'ladrillo', BR);
  q(0, 0.15, 0, 2.4, 0, 'ladrillo', BR);
  q(4.6, 5.8, 0, 2.4, 0, 'ladrillo', BR);
  cuad([0, 0, 0.6], [0, 0, 0.92], [0, HL, 0.92], [0, HL, 0.6], 'ladrillo', BR);
  cuad(P(0.15, 2.4, 0), P(4.6, 2.4, 0), P(4.6, 2.4, -0.25), P(0.15, 2.4, -0.25), 'liso', BR2);
  cuad(P(0.15, 0, 0), P(0.15, 0, -0.25), P(0.15, 2.4, -0.25), P(0.15, 2.4, 0), 'ladrillo', BR2);
  cuad(P(4.6, 0, 0), P(4.6, 0, -0.25), P(4.6, 2.4, -0.25), P(4.6, 2.4, 0), 'ladrillo', BR2);
  cuad([0, HL, 0.6], [5.8, HL, 0], [5.8, HL, 0.95], [0, HL, 0.95], 'concreto', RF);

  // ---------- Front stone wall, with recessed entrance ----------
  const DA = 5.95, DB = 7.65, D0 = 1.9, D1 = 4.05;
  q(5.8, 9.1, D1, HR, 0, 'liso', ST);
  q(5.8, DA, 0, D1, 0, 'liso', ST);
  q(DB, 9.1, 0, D1, 0, 'liso', ST);
  q(DA, DB, 0, D0, 0, 'liso', ST);
  cuad(P(DA, D1, 0), P(DB, D1, 0), P(DB, D1, -0.2), P(DA, D1, -0.2), 'liso', ST2);
  cuad(P(DA, D0, 0), P(DA, D0, -0.2), P(DA, D1, -0.2), P(DA, D1, 0), 'liso', ST2);
  cuad(P(DB, D0, 0), P(DB, D0, -0.2), P(DB, D1, -0.2), P(DB, D1, 0), 'liso', ST2);
  cuad([9.1, 0, 1.0], [9.1, 0, 1.08], [9.1, HR, 1.08], [9.1, HR, 1.0], 'liso', ST);
  cuad([5.8, HR, 0], [9.1, HR, 1.0], [9.1, HR, 1.1], [5.8, HR, 1.1], 'concreto', RF);
  cuad([5.8, HR, 0], [5.8, HR, 0.95], [5.8, HL, 0.95], [5.8, HL, 0], 'ladrillo', BR);
  // stone slab joints
  for (const y of [4.75, 6.95, 9.45]) q(5.8, 9.1, y, y + 0.025, 0.008, 'liso', ST2);
  for (const x of [6.9, 8.0]) {
    q(x, x + 0.02, 6.95, 7.35, 0.008, 'liso', ST2);
    q(x, x + 0.02, 9.45, HR, 0.008, 'liso', ST2);
  }

  // ---------- Garage door: two leaves of diagonal bronze slats ----------
  q(0.15, 4.6, 0, 2.4, -0.22, 'liso', BZD);
  const leaf = (a, b, dir) => {
    const W = b - a, H = 2.3, t = 0.085, y00 = 0.05;
    for (let c = 0.12; c < W + H - 0.05; c += 0.19) {
      const u0 = Math.max(0, c - H), u1 = Math.min(W, c);
      if (u1 - u0 < 0.05) continue;
      const x0 = dir > 0 ? a + u0 : b - u0;
      const x1 = dir > 0 ? a + u1 : b - u1;
      const ya = y00 + c - u0, yb = y00 + c - u1;
      cuad(P(x0, Math.max(0, ya - t / 2), -0.16), P(x1, Math.max(0, yb - t / 2), -0.16),
           P(x1, yb + t / 2, -0.16), P(x0, ya + t / 2, -0.16), 'metal', BZ);
    }
    ob(a, a + 0.08, 0, 2.4, -0.22, -0.12, 'metal', BZ);
    ob(b - 0.08, b, 0, 2.4, -0.22, -0.12, 'metal', BZ);
    ob(a, b, 0, 0.09, -0.22, -0.12, 'metal', BZ);
    ob(a, b, 2.3, 2.4, -0.22, -0.12, 'metal', BZ);
    ob(a, b, 1.14, 1.22, -0.22, -0.13, 'metal', BZ);
  };
  leaf(0.15, 2.37, 1);
  leaf(2.38, 4.6, -1);

  // ---------- Brick band: sign, ledges, grille, intercom ----------
  ob(0, 5.8, 2.4, 2.48, 0, 0.05, 'ladrillo', BR2);
  ob(0, 5.8, 3.36, 3.44, 0, 0.06, 'ladrillo', BR2);
  const letrero = (a, b, txt) => {
    const z = zf(b) - 0.03;
    caja(a, b, 2.72, 3.06, z, zf(a) + 0.02, 'ladrillo', BR);
    aviso('frente', a, b, 2.72, 3.06, z - 0.012, txt, { fondo: BR, tinta: 0x6b4a22 });
  };
  letrero(1.35, 2.35, 'EDIF');
  letrero(2.45, 3.7, 'GARDA');
  ob(4.7, 5.75, 1.75, 2.3, 0, 0.04, 'metal', BZD);
  for (let i = 0; i < 9; i++) q(4.74 + i * 0.112, 4.79 + i * 0.112, 1.78, 2.27, 0.05, 'metal', BZ);
  ob(5.25, 5.62, 2.6, 2.95, 0, 0.09, 'metal', BZ);
  q(5.31, 5.56, 2.68, 2.88, 0.1, 'liso', 0x35383a);

  // ---------- Brick section windows (half a level above the stone side) ----------
  vent(0.8, 5.25, 3.5, 4.85, [0.25, 0.5, 0.75], 0, FR);
  for (let x = 0.9; x < 5.2; x += 0.15) ob(x, x + 0.022, 3.5, 4.85, 0.1, 0.12, 'metal', 0xb9bcb8);
  for (const y of [3.52, 4.15, 4.8]) ob(0.8, 5.25, y, y + 0.035, 0.0, 0.12, 'metal', 0xb9bcb8);
  for (const [y0, y1] of [[5.9, 7.35], [8.15, 9.6]]) {
    vent(0.45, 2.65, y0, y1, [0.4, 0.6], 0, FR);
    vent(3.35, 5.65, y0, y1, [0.4, 0.6], 0, FR);
    ob(0.35, 5.75, y0 - 0.09, y0, 0, 0.07, 'ladrillo', BR2);
    ob(0.35, 5.75, y1, y1 + 0.09, 0, 0.04, 'ladrillo', BR2);
  }

  // ---------- Stone section windows ----------
  for (const [y0, y1] of [[5.0, 6.6], [7.4, 9.1]]) {
    vent(5.95, 8.65, y0, y1, [0.46, 0.6], 0, FR);
    // small opening sash in the central strip
    const a = 5.95 + 2.7 * 0.46, b = 5.95 + 2.7 * 0.6;
    ob(a, b, y0 + 0.48, y0 + 0.54, 0, 0.08, 'metal', FR);
    ob(5.88, 8.72, y0 - 0.06, y0, 0, 0.09, 'liso', ST2);
  }

  // ---------- Entrance ----------
  vent(DA, 6.6, D0, D1, [], -0.2, BZ);
  vent(6.6, 7.3, D0, D1, [], -0.2, BZ);
  vent(7.3, DB, D0, D1, [], -0.2, BZ);
  ob(6.6, 6.72, D0, D1, -0.2, -0.1, 'metal', BZ);
  ob(7.18, 7.3, D0, D1, -0.2, -0.1, 'metal', BZ);
  ob(6.6, 7.3, D0, D0 + 0.22, -0.2, -0.1, 'metal', BZ);
  ob(6.76, 6.8, 2.7, 3.3, -0.2, -0.06, 'metal', 0xc2a262);
  {
    const a = 6.5, b = 7.15, z = zf(a) - 0.03;
    caja(a, b, 4.2, 4.68, z, zf(b) + 0.02, 'liso', ST);
    aviso('frente', a, b, 4.44, 4.68, z - 0.012, '48A', { fondo: ST, tinta: 0x5a4326 });
    aviso('frente', a, b, 4.2, 4.44, z - 0.012, '141', { fondo: ST, tinta: 0x5a4326 });
  }

  // ---------- Landing, stairs and tiled planter ----------
  caja(5.8, 7.7, 0, D0, -0.8, 0.7, 'concreto', 0xa39a8b);
  for (let i = 0; i < 7; i++) {
    caja(7.7 + i * 0.2, 7.9 + i * 0.2, 0, D0 - (i + 1) * 0.2375, -0.8, 1.0, 'concreto', i % 2 ? 0x9b9182 : 0xa79d8d);
  }
  caja(4.65, 5.8, 0, 1.5, -1.3, 0.3, 'liso', 0x5b4a38);
  caja(5.8, 8.2, 0, 0.9, -1.3, -0.8, 'liso', 0x5b4a38);
  caja(4.65, 5.5, 0, 1.8, -1.42, -1.3, 'liso', TILE);
  caja(5.5, 8.3, 0, 1.0, -1.42, -1.3, 'liso', TILE);
  cuad([5.5, 1.0, -1.42], [6.3, 1.0, -1.42], [5.9, 1.4, -1.42], [5.5, 1.8, -1.42], 'liso', TILE);
  cuad([5.5, 1.0, -1.3], [6.3, 1.0, -1.3], [5.9, 1.4, -1.3], [5.5, 1.8, -1.3], 'liso', TILE);
  cuad([5.5, 1.8, -1.42], [6.3, 1.0, -1.42], [6.3, 1.0, -1.3], [5.5, 1.8, -1.3], 'liso', 0xa8957d);
  caja(4.6, 4.7, 0, 1.8, -1.42, 0.1, 'liso', TILE);
  caja(8.2, 8.3, 0, 1.0, -1.3, -0.8, 'liso', TILE);
  for (let y = 0.25; y < 1.0; y += 0.25) pano('frente', 4.6, 8.3, y, y + 0.02, -1.43, 'liso', 0x6f5f4e);
  for (let y = 1.25; y < 1.7; y += 0.25) pano('frente', 4.6, 5.5, y, y + 0.02, -1.43, 'liso', 0x6f5f4e);
  for (let i = 0; i < 8; i++) {
    const x = 5.85 + i * 0.28, h = 0.22 + 0.09 * ((i * 3) % 4);
    caja(x, x + 0.24, 0.88, 0.95 + h, -1.24, -0.86, 'liso', i % 2 ? 0x55753a : 0x6b8a45);
    if (i % 2) caja(x + 0.07, x + 0.15, 0.93 + h, 1.02 + h, -1.12, -1.04, 'liso', 0x7a68b0);
  }
  for (let i = 0; i < 4; i++) {
    caja(4.75 + i * 0.25, 4.96 + i * 0.25, 1.48, 1.75 + 0.07 * (i % 3), -1.2, -0.3, 'liso', i % 2 ? 0x5d7c3f : 0x4d6b35);
  }

  // ---------- Left side: brick base and front return, grey-green render above ----------
  pano('izq', 2.0, 8.4, 3.0, HL, 0.035, 'liso', GR);
  pano('izq', 8.4, 14.6, 0, 3.0, 0.08, 'ladrillo', BR2);
  for (const y of [5.6, 8.1]) {
    pano('izq', 2.0, 8.4, y, y + 0.14, 0.025, 'concreto', 0x757b73);
    pano('izq', 8.4, 14.6, y, y + 0.14, 0.085, 'concreto', 0x757b73);
  }

  // ---------- Light well on the right ----------
  for (const y of [2.3, 5.1, 7.9]) {
    ventana('der', 5.8, 7.9, y, y + 1.4, 6.0, { vidrio: GL, marco: FR, nx: 2 });
    ventana('fondo', 6.7, 8.4, y, y + 1.3, 5.3, { vidrio: GL, marco: FR, nx: 2 });
    ventana('frente', 6.7, 8.4, y, y + 1.3, 8.4, { vidrio: GL, marco: FR, nx: 2 });
  }

  // ---------- Rear facades ----------
  for (const y of [1.0, 3.6, 5.9]) {
    rejilla(5.1, 8.8, y, y + 1.35, 2, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 24.04, { vidrio: GL, marco: FR, nx: 2, saliente: 0.05 }), { margenX: 0.2, margenY: 0 });
    ventana('fondo', 0.9, 3.2, y, y + 1.35, 20.6, { vidrio: GL, marco: FR, nx: 2 });
    ventana('fondo', 1.0, 3.0, y, y + 1.35, 14.6, { vidrio: GL, marco: FR, nx: 2 });
  }
  ventana('fondo', 5.2, 8.6, 8.3, 9.8, 20.6, { vidrio: GL, marco: FR, nx: 4 });
  ventana('fondo', 1.0, 3.0, 8.4, 9.7, 14.6, { vidrio: GL, marco: FR, nx: 2 });

  // ---------- Roof: surfaces, parapets, railings, stair bulkhead ----------
  techo(0.05, 6.0, 0.9, 8.4, HL + 0.01, 'concreto', RF);
  techo(6.0, 9.05, 1.05, 5.3, HR + 0.01, 'concreto', RF);
  techo(0.1, 9.1, 8.4, 14.6, HL + 0.01, 'concreto', RF);
  techo(3.9, 9.1, 14.6, 20.6, HL + 0.01, 'concreto', RF);
  techo(0.2, 3.9, 16.7, 20.6, HB + 0.01, 'concreto', RF);
  techo(4.8, 9.1, 20.6, 24.1, HB + 0.01, 'concreto', RF);
  ob(0, 5.8, HL, HL + 0.22, -0.18, 0.05, 'ladrillo', BR2);
  ob(5.8, 9.1, HR - 0.06, HR + 0.1, -0.1, 0.12, 'liso', 0x8f7a5e);
  caja(0.05, 0.2, HL, HL + 0.22, 0.8, 8.4, 'concreto', GR);
  caja(0.1, 0.25, HL, HL + 0.22, 8.4, 14.6, 'concreto', GR);
  caja(8.95, 9.1, HL, HL + 0.22, 8.4, 20.6, 'concreto', GR);
  caja(3.9, 9.1, HL, HL + 0.22, 20.45, 20.6, 'concreto', GR);
  caja(0.1, 3.9, HL, HL + 0.22, 14.45, 14.6, 'concreto', GR);
  baranda('frente', 0.2, 5.8, HL, 0.88, { alto: 0.6, color: 0x6d7072, cada: 0.18 });
  baranda('frente', 6.05, 9.0, HR, 1.1, { alto: 0.45, color: 0x6d7072, cada: 0.18 });
  baranda('izq', 0.9, 8.3, HL + 0.22, 0.13, { alto: 0.4, color: 0x6d7072, cada: 0.25 });
  caja(3.0, 6.0, HL, 12.5, 9.2, 13.0, 'ladrillo', BR);
  caja(2.9, 6.1, 12.5, 12.65, 9.1, 13.1, 'concreto', RF);
  ventana('frente', 3.4, 4.6, 11.3, 12.1, 9.2, { vidrio: GL, marco: FR, nx: 2 });
  pano('frente', 4.95, 5.75, HL, 12.3, 9.18, 'metal', 0x5b5f60);
}

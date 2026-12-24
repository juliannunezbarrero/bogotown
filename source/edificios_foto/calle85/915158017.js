export const medidas = { ancho: 15, fondo: 31.5, alto: 13 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa67c69, BR2 = 0x8c6656, TEJA = 0xa8705a, TEJA2 = 0x885442;
  const PIEDRA = 0xb3a994, COP = 0x97988a, BLANCO = 0xe8e8e4, VID = 0x3c464c, PIZ = 0x555a62, PIZ2 = 0x464b53;
  const L = 1.5, R = 9.8, C = 5.65, EV = 7.6, AP = 12.0;   // front gabled volume
  const R2 = 11.2, C2 = 6.35, S = (AP - EV) / (C - L), AP2 = EV + (C2 - L) * S; // rear volume
  const ZM = 6, ZB = 16.5;

  // ---------- main volumes ----------
  caja(L, R, 0, EV, 0, ZM, 'ladrillo', BR);
  caja(L, R2, 0, EV, ZM, ZB, 'ladrillo', BR);
  const gable = (a, b, c, top, z) =>
    cuad([c, EV, z], [b, EV, z], [c, top, z], [a, EV, z], 'ladrillo', BR);
  gable(L, R, C, AP, 0);
  gable(L, R2, C2, AP2, ZM);
  gable(L, R2, C2, AP2, ZB);

  // ---------- pitched tile roofs ----------
  const falda = (xe, xr, yr, z0, z1) => {
    const d = xe < xr ? -0.2 : 0.2;
    const x0 = xe + d, y0 = EV - 0.2 * S + 0.05, y1 = yr + 0.05;
    cuad([x0, y0, z0], [x0, y0, z1], [xr, y1, z1], [xr, y1, z0], 'liso', TEJA);
    const n = 17;
    for (let i = 1; i < n; i++) {
      const t = i / n, u = t + 0.012;
      const xa = x0 + (xr - x0) * t, xb = x0 + (xr - x0) * u;
      const ya = y0 + (y1 - y0) * t + 0.025, yb = y0 + (y1 - y0) * u + 0.025;
      cuad([xa, ya, z0], [xa, ya, z1], [xb, yb, z1], [xb, yb, z0], 'liso', TEJA2);
    }
    // eaves board
    caja(Math.min(x0, xe), Math.max(x0, xe), y0 - 0.14, y0, z0, z1, 'liso', 0x8f8574);
  };
  falda(L, C, AP, 0, ZM);
  falda(R, C, AP, 0, ZM);
  falda(L, C2, AP2, ZM, ZB);
  falda(R2, C2, AP2, ZM, ZB);
  caja(C - 0.1, C + 0.1, AP - 0.05, AP + 0.13, 0, ZM, 'liso', TEJA2);
  caja(C2 - 0.1, C2 + 0.1, AP2 - 0.05, AP2 + 0.12, ZM, ZB, 'liso', TEJA2);

  // ---------- stone copings on the gables ----------
  const albardilla = (xe, xr, yr, z0, z1) => {
    const d = xe < xr ? -0.2 : 0.2;
    const x0 = xe + d, y0 = EV - 0.2 * S, lo = -0.12, hi = 0.2;
    cuad([x0, y0 + lo, z0], [xr, yr + lo, z0], [xr, yr + hi, z0], [x0, y0 + hi, z0], 'concreto', COP);
    cuad([x0, y0 + lo, z1], [xr, yr + lo, z1], [xr, yr + hi, z1], [x0, y0 + hi, z1], 'concreto', COP);
    cuad([x0, y0 + hi, z0], [xr, yr + hi, z0], [xr, yr + hi, z1], [x0, y0 + hi, z1], 'concreto', COP);
    cuad([x0, y0 + lo, z0], [xr, yr + lo, z0], [xr, yr + lo, z1], [x0, y0 + lo, z1], 'concreto', COP);
    cuad([x0, y0 + lo, z0], [x0, y0 + hi, z0], [x0, y0 + hi, z1], [x0, y0 + lo, z1], 'concreto', COP);
  };
  albardilla(L, C, AP, -0.12, 0.22);
  albardilla(R, C, AP, -0.12, 0.22);
  albardilla(L, C2, AP2, ZM - 0.1, ZM + 0.2);
  albardilla(R2, C2, AP2, ZM - 0.1, ZM + 0.2);
  albardilla(L, C2, AP2, ZB - 0.2, ZB + 0.12);
  albardilla(R2, C2, AP2, ZB - 0.2, ZB + 0.12);

  // ---------- triple lattice windows on the main facade ----------
  const triple = (a0, a1, y0, y1, nx, ny) => {
    caja(a0, a1, y0, y1, -0.05, 0.05, 'concreto', PIEDRA);
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.16, y0, -0.16, 0.05, 'concreto', 0x85796a);
    const m = 0.11, w = (a1 - a0 - 4 * m) / 3;
    for (let i = 0; i < 3; i++) {
      const x = a0 + m + i * (w + m);
      ventana('frente', x, x + w, y0 + 0.06, y1 - 0.12, -0.06,
        { vidrio: VID, marco: BLANCO, grosor: 0.045, saliente: 0.04, nx: nx, ny: ny });
    }
  };
  triple(4.65, 6.65, 8.25, 9.65, 4, 6);
  triple(4.2, 7.1, 5.4, 6.85, 5, 6);

  // ---------- ground floor bay window ----------
  const F0 = 4.25, F1 = 7.05, B0 = 3.5, B1 = 7.8, ZF = -1.1, HB = 4.05;
  caja(F0, F1, 0, HB, ZF, 0, 'liso', BLANCO);
  ventana('frente', F0 + 0.15, F1 - 0.15, 1.15, 3.6, ZF,
    { vidrio: VID, marco: BLANCO, grosor: 0.08, saliente: 0.05, nx: 9, ny: 7 });
  caja(F0, F1, 0.95, 1.07, ZF - 0.08, ZF, 'liso', 0xd6d6d0);
  const ochava = (xa, xb) => {
    const dx = xb - xa, len = Math.sqrt(dx * dx + ZF * ZF);
    const sg = dx > 0 ? -1 : 1;
    const nx = sg * Math.abs(ZF) / len, nz = -Math.abs(dx) / len;
    const P = (t, y, o) => [xa + dx * t + nx * o, y, ZF * t + nz * o];
    const q = (t0, t1, y0, y1, o, mat, col) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), mat, col);
    q(0, 1, 0, HB, 0, 'liso', BLANCO);
    q(0.16, 0.86, 1.15, 3.6, 0.015, 'vidrio', VID);
    for (let i = 0; i <= 4; i++) {
      const t = 0.16 + 0.7 * i / 4;
      q(t - 0.018, t + 0.018, 1.13, 3.62, 0.035, 'liso', BLANCO);
    }
    for (let j = 0; j <= 7; j++) {
      const y = 1.15 + 2.45 * j / 7;
      q(0.15, 0.87, y - 0.02, y + 0.02, 0.04, 'liso', BLANCO);
    }
    q(0, 1, 0.95, 1.07, 0.03, 'liso', 0xd6d6d0);
  };
  ochava(B0, F0);
  ochava(B1, F1);

  // flared slate roof of the bay, three rings from eaves to wall
  const an = [
    { a: 3.12, b: 4.08, z: -1.38, y: 4.02 },
    { a: 3.12, b: 4.08, z: -1.38, y: 4.14 },
    { a: 3.62, b: 4.38, z: -0.92, y: 4.42 },
    { a: 4.2, b: 4.72, z: -0.3, y: 5.0 },
    { a: 4.4, b: 4.85, z: 0, y: 5.12 }
  ];
  const M = 11.3;
  for (let i = 0; i < an.length - 1; i++) {
    const p = an[i], q = an[i + 1];
    const c1 = i === 0 ? 0xb9bab6 : PIZ, c2 = i === 0 ? 0xb0b1ad : PIZ2;
    cuad([p.b, p.y, p.z], [M - p.b, p.y, p.z], [M - q.b, q.y, q.z], [q.b, q.y, q.z], 'liso', c1);
    cuad([p.a, p.y, 0], [p.b, p.y, p.z], [q.b, q.y, q.z], [q.a, q.y, 0], 'liso', c2);
    cuad([M - p.a, p.y, 0], [M - p.b, p.y, p.z], [M - q.b, q.y, q.z], [M - q.a, q.y, 0], 'liso', c2);
  }
  cuad([3.12, 4.02, 0], [4.08, 4.02, -1.38], [M - 4.08, 4.02, -1.38], [M - 3.12, 4.02, 0], 'liso', 0xd0d0ca);

  // plaque and wall lanterns
  caja(8.05, 9.65, 4.15, 4.48, -0.07, 0, 'liso', 0x8d7a55);
  caja(8.12, 9.58, 4.21, 4.42, -0.08, -0.06, 'liso', 0xb5a47c);
  for (const x of [2.75, 8.45]) {
    caja(x - 0.04, x + 0.04, 3.5, 3.58, -0.2, 0, 'metal', 0x2a2a2a);
    caja(x - 0.1, x + 0.1, 3.15, 3.5, -0.28, -0.08, 'metal', 0x3a3a36);
  }
  caja(L, B0, 0, 0.35, -0.04, 0, 'ladrillo', BR2);
  caja(B1, R, 0, 0.35, -0.04, 0, 'ladrillo', BR2);

  // ---------- big brick chimney on the left side ----------
  caja(1.15, 2.3, 0, 8.7, 3.1, 5.0, 'ladrillo', BR);
  caja(1.13, 2.34, 8.7, 8.82, 3.05, 5.05, 'concreto', COP);
  caja(1.17, 2.25, 8.82, 9.05, 3.3, 4.8, 'ladrillo', BR2);
  caja(1.2, 2.15, 9.05, 11.95, 3.55, 4.55, 'ladrillo', BR);
  caja(1.16, 2.19, 11.95, 12.1, 3.5, 4.6, 'ladrillo', BR2);
  caja(1.12, 2.24, 12.1, 12.42, 3.45, 4.65, 'ladrillo', 0x6b5045);
  caja(1.2, 2.15, 12.42, 12.58, 3.55, 4.55, 'concreto', 0x5c544d);

  // small chimney at the rear
  caja(2.4, 3.1, 8.0, 10.3, 14.9, 15.6, 'ladrillo', BR);
  caja(2.35, 3.15, 10.3, 10.42, 14.85, 15.65, 'concreto', COP);
  caja(2.45, 3.05, 10.42, 11.0, 14.95, 15.55, 'metal', 0xb9b6ac);

  // ---------- shed dormers on the left slope ----------
  for (const z0 of [6.6, 10.1]) {
    const z1 = z0 + 2.5;
    caja(1.55, 2.75, 7.4, 8.75, z0, z1, 'liso', 0xcfc6b2);
    for (let i = 0; i < 3; i++) {
      const w = (z1 - z0 - 0.3) / 3, a = z0 + 0.15 + i * w;
      ventana('izq', a + 0.03, a + w - 0.03, 7.68, 8.6, 1.55,
        { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.05, nx: 3, ny: 4 });
    }
    for (const z of [z0, z1])
      cuad([1.55, 8.74, z], [2.75, 8.74, z], [3.25, 9.45, z], [1.55, 8.82, z], 'liso', 0xcfc6b2);
    const a = z0 - 0.15, b = z1 + 0.15;
    cuad([1.3, 8.76, a], [1.3, 8.76, b], [3.4, 9.7, b], [3.4, 9.7, a], 'liso', TEJA);
    for (let i = 1; i < 6; i++) {
      const x = 1.3 + 2.1 * i / 6, y = 8.76 + 0.94 * i / 6 + 0.02;
      cuad([x, y, a], [x, y, b], [x + 0.04, y + 0.018, b], [x + 0.04, y + 0.018, a], 'liso', TEJA2);
    }
    caja(1.3, 1.56, 8.66, 8.76, a, b, 'liso', PIEDRA);
  }

  // ---------- side and rear windows ----------
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) => {
    ventana(cara, a0, a1, y0, y1, p,
      { vidrio: VID, marco: 0xd8d2c4, grosor: 0.08, saliente: 0.06, nx: nx, ny: ny });
    const o = 0.12, s0 = y0 - 0.12;
    if (cara === 'izq') caja(p - o, p, s0, y0, a0 - 0.08, a1 + 0.08, 'concreto', 0x85796a);
    else if (cara === 'der') caja(p, p + o, s0, y0, a0 - 0.08, a1 + 0.08, 'concreto', 0x85796a);
    else if (cara === 'fondo') caja(a0 - 0.08, a1 + 0.08, s0, y0, p, p + o, 'concreto', 0x85796a);
    else caja(a0 - 0.08, a1 + 0.08, s0, y0, p - o, p, 'concreto', 0x85796a);
  };
  // left
  vent('izq', 0.9, 2.3, 1.2, 2.9, L, 4, 5);
  vent('izq', 6.7, 9.0, 1.2, 2.9, L, 6, 5);
  vent('izq', 12.6, 14.8, 1.2, 2.9, L, 6, 5);
  vent('izq', 6.7, 9.0, 4.7, 6.1, L, 6, 4);
  vent('izq', 10.2, 12.5, 4.7, 6.1, L, 6, 4);
  // side entrance
  caja(L - 0.06, L, 0, 2.6, 10.1, 11.5, 'concreto', PIEDRA);
  pano('izq', 10.25, 11.35, 0.05, 2.45, L - 0.07, 'liso', 0x5a3d2b);
  caja(1.0, L, 2.7, 2.85, 9.9, 11.7, 'concreto', COP);
  // right
  vent('der', 1.8, 3.8, 1.2, 2.9, R, 5, 5);
  vent('der', 1.8, 3.8, 5.3, 6.7, R, 5, 4);
  vent('der', 8.8, 10.8, 5.1, 6.6, R2, 5, 4);
  vent('der', 12.6, 14.6, 5.1, 6.6, R2, 5, 4);
  // small front window of the rear volume, right of the gable
  vent('frente', 10.15, 10.95, 5.4, 6.8, ZM, 3, 5);
  caja(10.05, 11.0, 0, 2.3, ZM - 0.05, ZM, 'liso', 0x5a3d2b);
  // back
  vent('fondo', 2.6, 4.8, 5.1, 6.6, ZB, 6, 4);
  vent('fondo', 7.9, 10.1, 5.1, 6.6, ZB, 6, 4);
  vent('fondo', 5.35, 7.35, 8.4, 9.8, ZB, 6, 4);

  // ---------- low rear wing ----------
  caja(L, R2, 0, 3.5, ZB, 21.2, 'ladrillo', BR);
  caja(L - 0.08, R2, 3.5, 3.65, ZB, 21.28, 'concreto', COP);
  vent('fondo', 2.4, 5.0, 1.0, 2.7, 21.2, 6, 4);
  vent('fondo', 7.2, 9.8, 1.0, 2.7, 21.2, 6, 4);
  vent('izq', 17.8, 19.8, 1.2, 2.7, L, 5, 4);

  // ---------- low garage wing at the right ----------
  caja(R2, 15, 0, 3.5, 11, 21.3, 'ladrillo', BR);
  caja(14.7, 15, 0, 3.5, 8, 11, 'ladrillo', BR);
  caja(R2, 11.5, 0, 3.5, 8, 11, 'ladrillo', BR);
  caja(11.5, 14.7, 2.45, 3.5, 8, 8.3, 'ladrillo', BR);
  caja(11.5, 14.7, 3.2, 3.5, 8.3, 11, 'concreto', 0x77716a);
  caja(R2, 15, 3.5, 3.65, 7.93, 21.35, 'concreto', COP);
  pano('frente', 11.6, 14.6, 0, 2.5, 10.97, 'liso', 0x40322a);
  for (let i = 1; i < 6; i++)
    caja(11.6, 14.6, i * 0.42, i * 0.42 + 0.03, 10.93, 11, 'liso', 0x2c231e);
  // rear service strip
  caja(11.65, 15, 0, 3.0, 21.3, 31.4, 'ladrillo', BR);
  caja(11.6, 15, 3.0, 3.12, 21.3, 31.45, 'concreto', COP);
  vent('izq', 23.2, 25.0, 1.1, 2.4, 11.65, 4, 3);
  vent('izq', 27.2, 29.0, 1.1, 2.4, 11.65, 4, 3);
}

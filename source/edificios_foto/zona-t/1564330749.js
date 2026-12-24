export const medidas = { ancho: 13.2, fondo: 15.2, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MARMOL = 0x17181b, VETA = 0x55565a, NEGRO = 0x1b1b1d, PLATA = 0xb9bcbc;
  const ORO = 0xd9ae5c, OXIDO = 0x5b3a2b, TEJA = 0x3b2b27, TEJA2 = 0x2c201d;
  const VID = 0x3d4446, VID2 = 0x6c7a7a, CREMA = 0xb8b29c, MURO = 0x2b2c2f;
  const XB = 11.9;   // right face of the main body
  const ZB = 1.9;    // front face of the main body
  const ZE = 11.8;   // end of the side glass gallery, start of the entrance

  // ---------- main volumes ----------
  caja(0, XB, 0, 4.6, ZB, ZE, 'liso', MURO);
  caja(0, 8.0, 0, 4.6, ZE, 15.1, 'concreto', 0x55555a);
  caja(0.15, 9.2, 4.6, 6.0, 2.5, ZE, 'liso', 0x3a3634);
  caja(0.15, 8.0, 4.6, 6.0, ZE, 15.1, 'concreto', 0x5b5a5c);
  caja(0, 0.15, 4.6, 6.0, ZB, 15.1, 'concreto', 0x4b4b4e);
  techo(0.15, 4.7, 2.5, 15.1, 6.02, 'concreto', 0x77756f);
  techo(9.2, XB, ZB, ZE, 4.62, 'concreto', 0x5a5048);

  // ---------- glass gallery: front ----------
  const px = [0.06, 2.3, 4.7, 7.0, 9.3, 11.5, 13.12];
  const HB = 0.55, HG = 3.4;
  caja(0, 9.3, 0, HB, 0, 0.3, 'liso', MARMOL);
  caja(11.5, 13.2, 0, HB, 0, 0.3, 'liso', MARMOL);
  caja(9.3, 11.5, 0, 0.3, 0.04, 0.3, 'metal', NEGRO);
  caja(9.3, 11.5, 0, 0.16, -0.18, 0.04, 'liso', MARMOL);
  for (let i = 0; i < 6; i++) {
    const a = px[i], b = px[i + 1], door = i === 4;
    ventana('frente', a, b, door ? 0.3 : HB, HG - 0.08, 0.1,
      {vidrio: VID, marco: NEGRO, grosor: door ? 0.09 : 0.05, saliente: 0.04});
  }
  caja(9.4, 11.4, 0.3, 0.52, 0.03, 0.1, 'metal', NEGRO);
  caja(11.28, 11.33, 1.2, 1.55, 0.0, 0.07, 'metal', PLATA);
  for (let i = 0; i < 7; i++) {
    const c = px[i], a = Math.max(0, c - 0.06), b = Math.min(13.2, c + 0.06);
    caja(a, b, 0.3, HG, 0.01, 0.16, 'metal', NEGRO);
    if (i > 0 && i < 6) caja(a - 0.03, a, HB, HG, 0.0, 0.1, 'metal', PLATA);
    caja(a, b, HG - 0.08, HG + 0.03, 0.1, ZB, 'metal', NEGRO);
  }
  // yellow sticker
  pano('frente', 6.55, 6.85, 0.75, 1.05, 0.045, 'liso', 0xe2c33a);

  // ---------- glass gallery: right side ----------
  caja(12.9, 13.2, 0, HB, 0.3, ZE, 'liso', MARMOL);
  const NZ = 6, paso = (ZE - 0.12) / NZ;
  for (let j = 0; j < NZ; j++) {
    const a = 0.06 + j * paso, b = a + paso;
    ventana('der', a, b, HB, HG - 0.08, 13.1, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04});
    caja(13.04, 13.19, HB, HG, b - 0.06, b + 0.06, 'metal', NEGRO);
    if (j < NZ - 1) {
      caja(13.1, 13.2, HB, HG, b + 0.06, b + 0.09, 'metal', PLATA);
    }
    caja(XB, 13.1, HG - 0.08, HG + 0.03, b - 0.05, b + 0.05, 'metal', NEGRO);
  }
  pano('der', 9.5, 9.8, 0.75, 1.05, 13.16, 'liso', 0xe2c33a);
  // glass roof with bright edge
  techo(0, 13.15, 0.05, ZB, HG, 'vidrio', 0x93a3a3);
  techo(XB, 13.15, ZB, ZE, HG, 'vidrio', 0x93a3a3);
  caja(0, 13.2, HG - 0.05, HG + 0.04, 0, 0.1, 'metal', PLATA);
  caja(13.1, 13.2, HG - 0.05, HG + 0.04, 0.1, ZE, 'metal', PLATA);
  // left end and rear end of the gallery
  caja(0, 0.2, 0, HB, 0.3, ZB, 'liso', MARMOL);
  pano('izq', 0.1, ZB, HB, HG, 0.04, 'vidrio', VID);
  caja(XB, 13.15, 0, HG, ZE - 0.12, ZE, 'liso', NEGRO);

  // marble veins on the plinth
  for (let k = 0; k < 12; k++) {
    const x = 0.35 + k * 1.08;
    if (x > 8.7 && x < 11.5) continue;
    const s = k % 2 ? 0.32 : -0.28, m = x + 0.35;
    cuad([m, 0.03, -0.006], [m + 0.035, 0.03, -0.006], [m + s + 0.015, 0.52, -0.006], [m + s, 0.52, -0.006], 'liso', VETA);
  }
  for (let k = 0; k < 11; k++) {
    const z = 0.6 + k * 1.02, s = k % 2 ? 0.3 : -0.26;
    cuad([13.198, 0.03, z], [13.198, 0.03, z + 0.035], [13.198, 0.52, z + s + 0.015], [13.198, 0.52, z + s], 'liso', VETA);
  }

  // ---------- black marble sign band ----------
  caja(0, 12.0, 3.4, 4.62, 1.78, ZB, 'liso', MARMOL);
  caja(XB, 12.0, 3.4, 4.62, ZB, ZE, 'liso', MARMOL);
  for (let k = 1; k < 5; k++) pano('frente', k * 2.4 - 0.01, k * 2.4 + 0.01, 3.45, 4.6, 1.772, 'liso', 0x3a3b3f);
  const vetas = [[0.4, 0.5], [1.0, -0.4], [10.5, 0.6], [11.0, 0.5], [11.7, -0.5]];
  for (const [x, s] of vetas)
    cuad([x, 3.5, 1.77], [x + 0.04, 3.5, 1.77], [x + s + 0.02, 4.5, 1.77], [x + s, 4.5, 1.77], 'liso', VETA);
  aviso('frente', 1.7, 6.2, 3.56, 4.5, 1.76, 'SALSA', {fondo: MARMOL, tinta: ORO});
  aviso('frente', 6.6, 7.5, 3.56, 4.5, 1.76, '&', {fondo: MARMOL, tinta: ORO});
  aviso('frente', 7.8, 10.3, 3.56, 4.5, 1.76, 'SON', {fondo: MARMOL, tinta: ORO});
  aviso('der', 2.9, 3.8, 3.56, 4.5, 12.02, 'I', {fondo: MARMOL, tinta: ORO});
  aviso('der', 5.7, 10.6, 3.56, 4.5, 12.02, 'SALSA', {fondo: MARMOL, tinta: ORO});
  // red heart, fan of quads on a small backing
  caja(12.0, 12.05, 3.75, 4.25, 4.45, 4.95, 'liso', 0xa81f25);
  const hp = [];
  for (let k = 0; k <= 20; k++) {
    const t = k / 20 * Math.PI * 2, s = Math.sin(t);
    hp.push([12.07, 4.07 + 0.029 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)), 4.7 + 0.034 * 16 * s * s * s]);
  }
  for (let k = 0; k < 20; k += 2) cuad([12.07, 4.05, 4.7], hp[k], hp[k + 1], hp[k + 2], 'liso', 0xc9272d);

  // ---------- upper terrace: front glazing ----------
  const tp = [0.1, 5.4, 8.0, 11.75];
  for (let i = 0; i < 3; i++)
    ventana('frente', tp[i], tp[i + 1], 4.62, 5.95, 1.88,
      {vidrio: i === 0 ? 0x8b8f80 : VID2, marco: OXIDO, grosor: 0.05, saliente: 0.04});
  for (const x of tp) caja(x - 0.07, x + 0.07, 4.6, 6.05, 1.8, 1.96, 'metal', OXIDO);
  caja(0, XB, 5.93, 6.05, 1.82, 1.96, 'metal', OXIDO);
  // awning
  inclinado(0, 12.0, 5.96, 0.95, 6.16, 2.6, 'metal', 0x8b8371);
  caja(0, 12.0, 5.9, 5.98, 0.9, 0.98, 'metal', 0x8f8d88);
  caja(0.05, 9.2, 5.98, 6.16, 2.5, 2.62, 'metal', OXIDO);
  for (let k = 0; k <= 10; k++) {
    const x = 0.03 + k * 1.19;
    cuad([x, 5.85, 0.95], [x, 5.97, 0.95], [x, 6.17, 2.6], [x, 6.03, 2.6], 'metal', OXIDO);
  }

  // ---------- upper terrace: right side, open under the vault ----------
  baranda('der', ZB, ZE, 4.6, 11.85, {alto: 1.05, color: OXIDO, vidrio: VID2});
  for (let j = 0; j <= 4; j++) {
    const z = 1.96 + j * 2.43;
    caja(11.76, 11.9, 4.6, 6.1, z - 0.07, z + 0.07, 'metal', OXIDO);
  }
  caja(11.74, 11.92, 6.0, 6.16, 1.85, 15.1, 'metal', OXIDO);
  for (let j = 0; j < 4; j++)
    ventana('der', 2.8 + j * 2.2, 4.8 + j * 2.2, 4.7, 5.9, 9.2, {vidrio: VID, marco: OXIDO, nx: 2});

  // ---------- big curved roof ----------
  const R = 5.25, CX = 8.97, CY = 2.95, TM = Math.asin(0.8), Z0 = 1.7, Z1 = 15.0, N = 20;
  const P = (t, d, z) => [CX + (R - d) * Math.sin(t), CY + (R - d) * Math.cos(t), z];
  const yArc = x => CY + Math.sqrt(R * R - (x - CX) * (x - CX));
  const ang = i => -TM + 2 * TM * i / N;
  for (let i = 0; i < N; i++) {
    const a = ang(i), b = ang(i + 1);
    cuad(P(a, 0, Z0), P(b, 0, Z0), P(b, 0, Z1), P(a, 0, Z1), 'metal', TEJA);
    cuad(P(a, 0.07, Z0), P(b, 0.07, Z0), P(b, 0.07, Z1), P(a, 0.07, Z1), 'metal', TEJA2);
    for (let r = 0; r <= 6; r++) {
      const z = Z0 + (Z1 - Z0) * r / 6, d = r === 0 || r === 6 ? 0.16 : 0.24;
      cuad(P(a, 0, z), P(b, 0, z), P(b, d, z), P(a, d, z), 'metal', r === 0 ? 0x4a3731 : OXIDO);
    }
  }
  for (let i = 0; i <= N; i += 2) {
    const t = ang(i);
    cuad(P(t, 0, Z0), P(t, 0.2, Z0), P(t, 0.2, Z1), P(t, 0, Z1), 'metal', 0x4d3830);
  }
  caja(4.72, 5.0, 5.95, 6.2, Z0 + 0.8, Z1, 'metal', OXIDO);

  // columns with branching struts
  for (const z of [2.6, 7.0, 11.4]) {
    caja(11.12, 11.34, 4.6, 6.75, z - 0.11, z + 0.11, 'concreto', 0x7a5a48);
    caja(11.04, 11.42, 6.6, 6.8, z - 0.19, z + 0.19, 'metal', OXIDO);
    for (const dx of [-1.1, -0.4, 0.35, 0.95]) {
      const x = 11.23 + dx, y = yArc(x) - 0.03;
      cuad([11.19, 6.75, z], [11.27, 6.75, z], [x + 0.04, y, z], [x - 0.04, y, z], 'metal', OXIDO);
      cuad([11.23, 6.75, z - 0.04], [11.23, 6.75, z + 0.04], [x, y, z + 0.04], [x, y, z - 0.04], 'metal', OXIDO);
    }
  }

  // end walls below the vault
  const timpano = (z, xa, xb, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = xa + (xb - xa) * i / n, b = xa + (xb - xa) * (i + 1) / n;
      cuad([a, 5.98, z], [b, 5.98, z], [b, yArc(b) - 0.03, z], [a, yArc(a) - 0.03, z], mat, col);
    }
  };
  timpano(2.6, 4.85, 9.2, 10, 'vidrio', 0x4d5759);
  for (const x of [5.7, 6.85, 8.0, 9.14])
    caja(x - 0.05, x + 0.05, 5.98, yArc(x) - 0.06, 2.52, 2.62, 'metal', OXIDO);
  timpano(14.9, 4.85, 8.0, 8, 'liso', 0x4a4442);
  timpano(ZE, 8.0, 9.2, 3, 'liso', TEJA);
  cuad([9.2, 5.98, 2.6], [9.2, 5.98, ZE], [9.2, yArc(9.2) - 0.03, ZE], [9.2, yArc(9.2) - 0.03, 2.6], 'liso', TEJA);
  cuad([8.0, 5.98, ZE], [8.0, 5.98, 14.9], [8.0, yArc(8.0) - 0.03, 14.9], [8.0, yArc(8.0) - 0.03, ZE], 'liso', TEJA);

  // ---------- small translucent vault on the left ----------
  const M = 12, bx = i => 0.9 + 3.8 * i / M, by = i => 6.0 + 1.1 * Math.sin(Math.PI * i / M);
  for (let i = 0; i < M; i++) {
    const a = bx(i), b = bx(i + 1), ya = by(i), yb = by(i + 1);
    cuad([a, ya, 2.9], [b, yb, 2.9], [b, yb, 9.5], [a, ya, 9.5], 'liso', CREMA);
    for (const z of [2.92, 9.48])
      cuad([a, 5.98, z], [b, 5.98, z], [b, yb, z], [a, ya, z], 'liso', 0xa39e8b);
    cuad([a, ya, 2.88], [b, yb, 2.88], [b, Math.max(5.98, yb - 0.09), 2.88], [a, Math.max(5.98, ya - 0.09), 2.88], 'metal', 0x6d675a);
  }
  for (let i = 2; i < M; i += 2)
    caja(bx(i) - 0.02, bx(i) + 0.02, 5.98, by(i), 2.86, 2.93, 'metal', 0x7d7768);

  // ---------- side entrance with stairs ----------
  caja(8.0, 12.3, 0, 0.6, ZE, 15.1, 'liso', 0x26272a);
  caja(12.3, 12.7, 0, 0.4, ZE, 14.7, 'liso', MARMOL);
  caja(12.7, 13.15, 0, 0.2, ZE, 14.7, 'liso', MARMOL);
  for (let s = 0; s < 16; s++) {
    const x1 = 11.6 - s * 0.225, y = 0.6 + (s + 1) * 0.25;
    caja(x1 - 0.225, x1, y - 0.25, y, ZE, 13.2, 'metal', s % 2 ? 0x2a2a2c : 0x37373a);
    if (s % 3 === 0) caja(x1 - 0.13, x1 - 0.09, y - 0.02, y + 0.95, 13.12, 13.16, 'metal', NEGRO);
  }
  cuad([11.5, 1.75, 13.14], [11.5, 1.83, 13.14], [8.0, 5.68, 13.14], [8.0, 5.6, 13.14], 'metal', NEGRO);
  // turquoise panels and green wall
  caja(10.5, 10.65, 0.6, 5.4, 13.2, 13.95, 'liso', 0x3f9fae);
  caja(10.65, 10.68, 0.6, 5.4, 13.55, 13.59, 'liso', 0x2c7885);
  caja(10.5, 10.7, 0.6, 5.7, 13.95, 14.95, 'liso', 0x2f4128);
  rejilla(13.98, 14.92, 2.0, 5.65, 4, 12, (a, b, y0, y1, i, j) => {
    const c = (i * 3 + j * 5) % 4;
    caja(10.7, 10.74 + c * 0.03, y0, y1, a, b, 'liso', [0x3c5530, 0x2b3d25, 0x4d6638, 0x5f6b3c][c]);
  });
  aviso('der', 13.98, 14.7, 1.5, 1.95, 10.72, 'Calle 83 14-13', {fondo: 0x202123, tinta: 0xe8e8e8});
  // timber and steel portal
  caja(12.9, 13.12, 0, 6.2, 14.85, 15.08, 'liso', 0x8a5a38);
  caja(11.74, 11.92, 0.6, 6.1, 14.9, 15.08, 'liso', 0x8a5a38);
  caja(11.9, 13.12, 5.85, 6.02, 14.88, 15.05, 'liso', OXIDO);
  caja(8.0, 11.8, 5.85, 6.0, 14.9, 15.05, 'liso', OXIDO);
  caja(11.76, 11.9, 2.9, 3.08, ZE, 15.0, 'metal', NEGRO);
  caja(11.76, 11.9, 5.55, 5.68, ZE, 15.0, 'metal', OXIDO);
  caja(9.0, 12.9, 0.6, 2.4, 15.0, 15.1, 'liso', 0x7a5236);
  // low timber fence toward the neighbour
  for (let k = 0; k < 6; k++) caja(12.32 + k * 0.1, 12.4 + k * 0.1, 0, 1.5, 14.98, 15.05, 'liso', 0x9a6b42);

  // round hanging sign at the end of the glass gallery
  caja(13.05, 13.17, 2.95, 3.95, 11.5, 11.8, 'metal', NEGRO);
  const disco = (r, x, col) => {
    for (let k = 0; k < 20; k += 2) {
      const q = m => [x, 3.5 + r * Math.sin(m * Math.PI / 10), 11.65 + r * Math.cos(m * Math.PI / 10)];
      cuad([x, 3.5, 11.65], q(k), q(k + 1), q(k + 2), 'liso', col);
    }
  };
  disco(0.5, 13.175, 0xd8d8d4);
  disco(0.45, 13.185, 0x111113);
  aviso('der', 11.28, 12.02, 3.4, 3.62, 13.195, 'SALSA&SON', {fondo: 0x111113, tinta: 0xf0f0ea});

  // ---------- back facade ----------
  rejilla(0.6, 7.6, 1.2, 5.7, 3, 2, (a, b, y0, y1, i, j) => {
    ventana('fondo', a, b, y0 + (j ? 0.4 : 0), y1, 15.1, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.45, margenY: 0.35});
  caja(0, 8.0, 5.95, 6.1, 15.0, 15.16, 'concreto', 0x6a6967);
}

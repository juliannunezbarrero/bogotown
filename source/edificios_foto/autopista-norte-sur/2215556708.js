export const medidas = { ancho: 8.1, fondo: 11.2, alto: 5.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x8ac63c, VERDE2 = 0x79b233, TEAL = 0x1f6f6b, TEAL2 = 0x185a58;
  const BLANCO = 0xe2e3de, GRIS = 0x9a9b96, OSCURO = 0x23282a, VID = 0x5d7072, VOSC = 0x2f3a3c;
  const HW = 5.45, F = 0.2, R = 8.0, B = 10.85, D = 3.4;

  // ---------- massing ----------
  caja(0.05, D, 0, HW, F, B, 'liso', VERDE);
  caja(D, 6.7, 0, HW, F, B, 'liso', TEAL);
  caja(6.7, R, 0, HW, 1.1, B, 'liso', TEAL);

  // ---------- chamfered corner helpers ----------
  const L = Math.sqrt(1.3 * 1.3 + 0.9 * 0.9);
  const dx = 1.3 / L, dz = 0.9 / L, nxx = dz, nzz = -dx;
  const P = (u, y, d) => [6.7 + dx * u + nxx * d, y, F + dz * u + nzz * d];
  const ch = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const chCaja = (u0, u1, y0, y1, d, m, c) => {
    ch(u0, u1, y0, y1, d, m, c);
    cuad(P(u0, y0, 0), P(u0, y0, d), P(u0, y1, d), P(u0, y1, 0), m, c);
    cuad(P(u1, y0, 0), P(u1, y0, d), P(u1, y1, d), P(u1, y1, 0), m, c);
    cuad(P(u0, y1, 0), P(u1, y1, 0), P(u1, y1, d), P(u0, y1, d), m, c);
    cuad(P(u0, y0, 0), P(u1, y0, 0), P(u1, y0, d), P(u0, y0, d), m, c);
  };
  ch(0, L, 0, HW, 0, 'liso', TEAL);

  // ---------- roof: corrugated sheet with thin eave ----------
  caja(0, 6.8, HW, 5.55, 0.05, 10.88, 'metal', GRIS);
  caja(6.8, 8.1, HW, 5.55, 0.95, 10.88, 'metal', GRIS);
  cuad([6.8, HW, 0.05], [8.1, HW, 0.95], [8.1, 5.55, 0.95], [6.8, 5.55, 0.05], 'metal', GRIS);
  for (const y of [HW, 5.55]) {
    cuad([6.8, y, 0.05], [7.45, y, 0.5], [8.1, y, 0.95], [6.8, y, 0.95], 'metal', GRIS);
  }
  for (let i = 0; i < 27; i++) {
    const x = 0.05 + i * 0.3;
    const z0 = x + 0.12 > 6.8 ? 0.05 + (x + 0.12 - 6.8) * 0.9 / 1.3 + 0.01 : 0.05;
    caja(x, x + 0.12, 5.55, 5.61, z0, 10.88, 'metal', 0xaaaba5);
  }

  // ---------- green half ----------
  caja(0.05, D, 5.3, HW, 0.15, F, 'liso', VERDE2);
  ventana('frente', 0.75, 2.85, 2.8, 4.65, F, {vidrio: VOSC, marco: 0x3a3f3c, grosor: 0.06, nx: 7, ny: 2});
  // boxes stacked behind the upper window
  pano('frente', 0.95, 1.5, 2.88, 3.45, F - 0.045, 'liso', 0x8f7350);
  pano('frente', 1.6, 2.05, 2.88, 3.35, F - 0.045, 'liso', 0xa58660);
  pano('frente', 2.15, 2.6, 2.88, 3.6, F - 0.045, 'liso', 0x866a48);
  // entrance
  ventana('frente', 1.1, 2.85, 0, 2.15, F, {vidrio: VOSC, marco: 0x55595a, grosor: 0.07, nx: 3, ny: 1});
  caja(0.95, 3.0, 2.15, 2.42, 0.08, F, 'liso', BLANCO);
  caja(0.95, 1.1, 0, 2.15, 0.12, F, 'liso', BLANCO);
  caja(2.85, 2.97, 0, 2.15, 0.12, F, 'liso', BLANCO);
  pano('frente', 1.2, 1.62, 0.1, 0.75, F - 0.045, 'liso', 0xb9bdb8);
  // vertical tag on the right pier
  const tag = ['L', 'I', 'Z', 'A'];
  for (let i = 0; i < 4; i++) {
    aviso('frente', 3.04, 3.34, 1.95 - i * 0.36, 2.29 - i * 0.36, F - 0.012, tag[i], {fondo: VERDE, tinta: 0x26351f});
  }

  // ---------- teal half, main front ----------
  caja(D, 3.62, 0, HW, 0.1, F, 'liso', TEAL2);
  caja(6.42, 6.7, 0, HW, 0.12, F, 'liso', TEAL2);
  caja(3.62, 6.42, 2.42, 2.72, 0.13, F, 'liso', TEAL);
  // painted sign
  caja(3.45, 6.6, 4.7, 5.4, 0.06, F, 'liso', 0x80694c);
  aviso('frente', 3.47, 6.58, 4.96, 5.39, 0.045, 'VIDRIOS PLANOS QUIÑONES S.A.S', {fondo: 0x8f7a5b, tinta: 0x2a2622});
  aviso('frente', 3.47, 6.58, 4.71, 4.96, 0.045, 'ESPEJOS · VIDRIOS · MARCOS', {fondo: 0x6d5539, tinta: 0xd9c48f});
  // upper window with round mirrors
  ventana('frente', 3.8, 6.25, 2.8, 4.62, F, {vidrio: VOSC, marco: 0x2b4745, grosor: 0.07, nx: 3, ny: 1});
  const disco = (cx, cy, r, z, m, c) => {
    const q = (k) => {
      const a = Math.PI / 8 + k * Math.PI / 4;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    };
    cuad(q(0), q(1), q(2), q(3), m, c);
    cuad(q(0), q(3), q(4), q(7), m, c);
    cuad(q(4), q(5), q(6), q(7), m, c);
  };
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const cx = 4.27 + i * 0.755, cy = 3.47 + j * 0.7;
    disco(cx, cy, 0.33, 0.135, 'liso', 0xe6e2d4);
    disco(cx, cy, 0.27, 0.125, 'vidrio', 0xaebfc4);
  }
  for (let i = 0; i < 5; i++) {
    pano('frente', 3.95 + i * 0.45, 4.3 + i * 0.45, 2.88, 3.08, 0.145, 'liso', i % 2 ? 0xb9b3a0 : 0x8a8d84);
  }
  // shop window
  caja(3.62, 6.35, 2.12, 2.42, 0.07, F, 'liso', 0xc9ccc6);
  caja(3.62, 3.82, 0.1, 2.12, 0.1, F, 'liso', BLANCO);
  ventana('frente', 3.82, 6.3, 0.3, 2.12, F, {vidrio: 0x8a9a8e, marco: 0xc4c8c3, grosor: 0.07, nx: 3, ny: 1});
  caja(3.62, 6.42, 0, 0.3, 0.12, F, 'liso', TEAL2);
  // white arrow at the right end of the shop window
  cuad([5.95, 1.55, 0.125], [6.05, 1.55, 0.125], [6.27, 1.2, 0.125], [6.15, 1.2, 0.125], 'liso', 0xf0f0ea);
  cuad([5.95, 0.85, 0.125], [6.05, 0.85, 0.125], [6.27, 1.2, 0.125], [6.15, 1.2, 0.125], 'liso', 0xf0f0ea);

  // ---------- chamfered corner ----------
  chCaja(0, 0.2, 0, 4.65, 0.06, 'liso', TEAL2);
  chCaja(L - 0.2, L, 0, 4.65, 0.06, 'liso', TEAL2);
  chCaja(0.2, L - 0.2, 2.45, 2.75, 0.05, 'liso', TEAL);
  // white sign with lettering strips
  chCaja(0.04, L - 0.04, 4.7, 5.38, 0.1, 'liso', 0xe4e8e8);
  const lineas = [[0.42, 1.42, 5.2], [0.5, 1.34, 5.04], [0.55, 1.29, 4.88]];
  for (const l of lineas) {
    let u = l[0], k = 0;
    while (u < l[1] - 0.05) {
      const w = 0.045 + (k % 3) * 0.012;
      ch(u, u + w, l[2], l[2] + 0.085, 0.112, 'liso', 0x3c4a5c);
      u += w + (k % 5 === 4 ? 0.06 : 0.02);
      k++;
    }
  }
  ch(0.12, 0.34, 4.92, 5.2, 0.112, 'liso', 0x7c93a8);
  // upper window with bars
  chCaja(0.24, L - 0.24, 2.8, 4.62, 0.05, 'metal', 0x24403f);
  ch(0.31, L - 0.31, 2.87, 4.55, 0.06, 'vidrio', VID);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    const u = 0.46 + i * 0.23, y = 2.98 + j * 0.24;
    ch(u, u + 0.18, y, y + 0.17, 0.068, 'liso', 0xc3cbc5);
  }
  for (let i = 1; i < 6; i++) {
    const u = 0.31 + i * (L - 0.62) / 6;
    ch(u - 0.012, u + 0.012, 2.87, 4.55, 0.078, 'metal', OSCURO);
  }
  for (let j = 1; j < 4; j++) ch(0.31, L - 0.31, 2.86 + j * 0.42, 2.885 + j * 0.42, 0.08, 'metal', OSCURO);
  // corner entrance
  chCaja(0.22, L - 0.22, 2.17, 2.42, 0.1, 'liso', 0xc9ccc6);
  chCaja(0.22, 0.31, 0, 2.17, 0.08, 'metal', 0xb7bbb7);
  chCaja(L - 0.31, L - 0.22, 0, 2.17, 0.08, 'metal', 0xb7bbb7);
  ch(0.31, L - 0.31, 0, 2.17, 0.015, 'vidrio', 0x252d2f);
  ch(0.77, 0.81, 0, 2.17, 0.03, 'metal', 0x6d7473);
  // small pale tag on the left pier
  ch(0.04, 0.16, 1.5, 1.56, 0.07, 'liso', 0xa8d5d8);
  ch(0.08, 0.11, 1.3, 1.85, 0.07, 'liso', 0xa8d5d8);
  ch(0.03, 0.17, 1.72, 1.77, 0.07, 'liso', 0xa8d5d8);

  // ---------- right side (side street) ----------
  const pil = [1.1, 4.2, 7.3, 10.55];
  for (const z of pil) caja(R, 8.07, 0, HW, z, z + 0.3, 'liso', TEAL2);
  for (let i = 0; i < 3; i++) {
    caja(R, 8.05, 2.42, 2.72, pil[i] + 0.3, pil[i + 1], 'liso', TEAL);
  }
  // bay 1: blue sign, big window, shop window
  caja(R, 8.07, 4.7, 5.38, 1.4, 4.2, 'liso', 0x3f7fae);
  aviso('der', 1.42, 4.18, 4.95, 5.37, 8.08, 'VIDRIOS PLANOS QUIÑONES S.A.S', {fondo: 0xb9d2de, tinta: 0x1f3e63});
  aviso('der', 1.42, 4.18, 4.71, 4.95, 8.08, 'VIDRIOS Y ESPEJOS', {fondo: 0x2f78b3, tinta: 0xffffff});
  ventana('der', 1.6, 4.0, 2.8, 4.6, R, {vidrio: VID, marco: 0x2b4745, nx: 3, ny: 1});
  caja(R, 8.07, 2.15, 2.4, 1.5, 4.1, 'liso', 0xc9ccc6);
  ventana('der', 1.6, 4.0, 0.35, 2.15, R, {vidrio: 0x7d8f8c, marco: 0xc4c8c3, nx: 3, ny: 1});
  // bay 2
  ventana('der', 4.85, 6.95, 2.9, 4.6, R, {vidrio: 0x8b9a86, marco: 0xb9beb8, nx: 2, ny: 1});
  caja(R, 8.07, 2.15, 2.4, 4.7, 7.1, 'liso', 0xc9ccc6);
  ventana('der', 4.8, 7.0, 0, 2.15, R, {vidrio: VOSC, marco: 0x8d9391, nx: 3, ny: 1});
  // bay 3
  ventana('der', 7.9, 10.25, 3.15, 4.5, R, {vidrio: 0x9fb0b2, marco: 0xd5d8d3, nx: 2, ny: 1});
  caja(R, 8.07, 2.15, 2.4, 7.75, 10.4, 'liso', 0xc9ccc6);
  ventana('der', 7.85, 10.3, 0, 2.15, R, {vidrio: VOSC, marco: 0x8d9391, nx: 3, ny: 1});

  // ---------- left side: exposed green return, then party wall ----------
  pano('izq', 3.6, B, 0, HW, 0.035, 'concreto', 0xa3a099);
  const g = 0.03;
  const trazo = (z0, y0, z1, y1, w, c) =>
    cuad([g, y0, z0], [g, y1, z1], [g, y1 + w, z1], [g, y0 + w, z0], 'liso', c);
  // graffiti on the return wall
  pano('izq', 0.5, 1.5, 0.95, 1.95, 0.04, 'liso', 0xe6e0ea);
  pano('izq', 0.65, 0.95, 1.35, 1.7, g, 'liso', 0x7a4a9c);
  pano('izq', 1.08, 1.35, 1.35, 1.7, g, 'liso', 0x7a4a9c);
  trazo(0.5, 1.9, 1.5, 1.95, 0.06, 0x2a2430);
  trazo(0.5, 0.95, 1.5, 0.92, 0.06, 0x2a2430);
  trazo(0.65, 1.15, 1.3, 1.1, 0.06, 0x2a2430);
  trazo(1.8, 1.3, 2.3, 1.7, 0.05, 0x2f4320);
  trazo(2.3, 1.7, 2.8, 1.25, 0.05, 0x2f4320);
  trazo(1.7, 2.1, 2.9, 2.25, 0.05, 0x2f4320);
  trazo(1.8, 0.7, 2.7, 0.95, 0.14, 0xdfe5d8);

  // ---------- back: blank party wall ----------
  pano('fondo', 0.05, R, 0, HW, 10.865, 'concreto', 0x9d9a92);
}

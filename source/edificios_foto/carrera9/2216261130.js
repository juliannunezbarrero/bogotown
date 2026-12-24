export const medidas = { ancho: 66.6, fondo: 52.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9ebf0, G = 0x3f6b4e, GD = 0x355c44, R = 0x9a9c9a, D = 0x1f2024;
  const V = 0x3a434b, M = 0x2b2d30, S = 0x77736c;

  // White volume with green perimeter fascia/parapet and grey flat roof
  function bloque(x0, x1, z0, z1, h, f) {
    const e = 0.06, t = 0.2;
    caja(x0, x1, 0, h - 0.3, z0, z1, 'liso', W);
    techo(x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1, h - 0.27, 'concreto', R);
    caja(x0 - e, x1 + e, h - f, h, z0 - e, z0 + t, 'liso', G);
    caja(x0 - e, x1 + e, h - f, h, z1 - t, z1 + e, 'liso', G);
    caja(x0 - e, x0 + t, h - f, h, z0 + t, z1 - t, 'liso', G);
    caja(x1 - t, x1 + e, h - f, h, z0 + t, z1 - t, 'liso', G);
  }
  // Window with vertical security bars
  function enrejada(cara, a0, a1, y0, y1, p, nx) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: V, marco: M, grosor: 0.05, nx: nx, ny: 1});
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const n = Math.max(2, Math.round((a1 - a0) / 0.22));
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.015, a + 0.015, y0, y1, p + s * 0.075, 'metal', M);
    }
  }

  // ---------- 1. GARAGE BLOCK (left end, oblique side wall) ----------
  const gz = 0.25, gx0 = 0.2, gx1 = 7.3, gzb = 11.3;
  pano('frente', gx0, gx1, 0, 3.5, gz, 'liso', W);
  pano('der', gz, gzb, 0, 3.5, gx1, 'liso', W);
  cuad([gx0, 0, gz], [gx1, 0, gzb], [gx1, 2.6, gzb], [gx0, 2.6, gz], 'liso', W);
  cuad([gx0, 2.6, gz], [gx1, 2.6, gzb], [gx1, 3.6, gzb], [gx0, 3.6, gz], 'liso', G);
  cuad([gx0, 3.5, gz], [gx1, 3.5, gz], [gx1, 3.5, gzb], [3.75, 3.5, 5.775], 'concreto', R);
  caja(gx0, gx1 + 0.05, 2.6, 3.6, 0.17, 0.4, 'liso', G);
  caja(gx1 - 0.15, gx1 + 0.05, 2.6, 3.6, 0.4, gzb, 'liso', G);
  // garage door
  pano('frente', 1.0, 4.3, 0, 2.58, gz - 0.02, 'metal', D);
  for (let i = 0; i <= 16; i++) {
    const x = 1.0 + 3.26 * i / 16;
    caja(x, x + 0.04, 0, 2.58, gz - 0.06, gz, 'metal', 0x2c2a2b);
  }
  // double louvred door
  pano('frente', 4.6, 5.9, 0.12, 2.55, gz - 0.02, 'metal', D);
  for (let j = 0; j < 14; j++) {
    const y = 0.25 + j * 0.16;
    caja(4.68, 5.21, y, y + 0.05, gz - 0.05, gz, 'metal', 0x34343a);
    caja(5.29, 5.82, y, y + 0.05, gz - 0.05, gz, 'metal', 0x34343a);
  }
  caja(4.6, 5.9, 0, 0.12, gz - 0.08, gz, 'concreto', S);

  // ---------- 2. RECESSED LOW WING ----------
  caja(7.3, 8.3, 0, 3.05, 5.06, 11.2, 'liso', W);
  caja(7.3, 8.3, 2.4, 3.3, 4.94, 5.14, 'liso', G);
  bloque(8.3, 20.8, 5, 14.5, 3.3, 0.9);
  enrejada('frente', 8.7, 10.1, 1.2, 2.35, 5, 2);
  enrejada('frente', 10.5, 13.0, 1.8, 2.35, 5, 3);
  enrejada('frente', 13.3, 14.3, 1.2, 2.35, 5, 2);
  enrejada('frente', 15.0, 17.4, 1.8, 2.35, 5, 3);
  enrejada('frente', 17.8, 20.2, 1.8, 2.35, 5, 3);

  // ---------- 3. TWO-STOREY BLOCK WITH THE SIGN ----------
  const fz = 0.8, cx = 38.7;
  bloque(20.8, cx, fz, 6.7, 6.5, 1.05);
  bloque(20.8, 37.4, 6.7, 14.5, 6.2, 0.8);
  const vanos = [[1.75, 3.7, 2], [4.05, 8.25, 4], [8.6, 12.8, 4], [13.15, 17.35, 4]];
  for (const [a, b, n] of vanos) {
    ventana('frente', cx - b, cx - a, 3.9, 5.43, fz, {vidrio: V, marco: M, nx: n, ny: 1});
    ventana('frente', cx - b, cx - a, 0.95, 2.75, fz, {vidrio: V, marco: M, nx: n, ny: 1});
  }
  // slim sill and stone plinth
  caja(cx - 17.45, cx - 1.65, 3.8, 3.9, fz - 0.08, fz, 'liso', W);
  caja(cx - 17.45, cx - 1.65, 0, 0.6, fz - 0.06, fz, 'concreto', S);
  // left side above the low wing
  ventana('izq', 2.0, 4.6, 3.9, 5.4, 20.8, {vidrio: V, marco: M, nx: 3});
  ventana('izq', 8.0, 12.5, 3.9, 5.3, 20.8, {vidrio: V, marco: M, nx: 4});
  ventana('izq', 1.6, 4.4, 1.0, 2.7, 20.8, {vidrio: V, marco: M, nx: 3});

  // University crest and lettering on the right-hand wall
  function disco(zc, yc, r, x, col) {
    const p = [];
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI * 2 * i / 12;
      p.push([x, yc + r * Math.sin(a), zc + r * 0.85 * Math.cos(a)]);
    }
    for (let i = 0; i < 12; i += 2) cuad([x, yc, zc], p[i], p[i + 1], p[i + 2], 'liso', col);
  }
  disco(2.25, 3.95, 0.68, cx + 0.02, 0x3a3630);
  disco(2.25, 3.95, 0.6, cx + 0.035, 0xe6e2d2);
  disco(2.25, 3.95, 0.43, cx + 0.05, 0xa98a3c);
  disco(2.25, 3.95, 0.2, cx + 0.065, 0x54402a);
  aviso('der', 3.05, 5.95, 4.2, 4.65, cx + 0.03, 'UNIVERSIDAD', {fondo: W, tinta: 0x17181c});
  aviso('der', 3.05, 5.95, 3.7, 4.15, cx + 0.03, 'COOPERATIVA', {fondo: W, tinta: 0x17181c});
  aviso('der', 3.05, 5.95, 3.2, 3.65, cx + 0.03, 'DE COLOMBIA', {fondo: W, tinta: 0x17181c});
  caja(cx, cx + 0.04, 0.95, 1.4, 1.2, 1.7, 'metal', D);

  // ---------- 4. RECESSED GLASS LINK ----------
  ventana('der', 6.85, 8.9, 3.3, 5.35, 37.4, {vidrio: 0x5d6b72, marco: 0x55595c, nx: 3});
  caja(37.4, 37.75, 2.65, 3.2, 6.7, 9, 'liso', G);
  ventana('der', 6.85, 8.9, 0.1, 2.6, 37.4, {vidrio: V, marco: M, nx: 3});

  // ---------- 5. SECOND TWO-STOREY BLOCK ----------
  bloque(37.4, 39.9, 9, 14.5, 6.2, 0.8);

  // ---------- 6. ENTRANCE ----------
  caja(39.9, 44.4, 0, 2.95, 11.2, 14.6, 'liso', W);
  techo(39.9, 44.4, 11.2, 14.6, 2.97, 'concreto', R);
  caja(39.9, 44.4, 2.6, 3.05, 9.2, 11.4, 'liso', G);
  caja(40.05, 40.2, 0, 2.6, 9.35, 9.5, 'metal', 0xd8dade);
  caja(42.1, 42.25, 0, 2.6, 9.35, 9.5, 'metal', 0xd8dade);
  ventana('frente', 40.1, 41.4, 0.05, 2.55, 11.2, {vidrio: 0x56636a, marco: 0xc9ccd0, nx: 2});
  ventana('frente', 41.5, 43.1, 0.05, 2.55, 11.2, {vidrio: V, marco: 0xc9ccd0, nx: 2, ny: 1});
  ventana('frente', 43.2, 44.3, 0.05, 2.55, 11.2, {vidrio: 0x56636a, marco: 0xc9ccd0, nx: 2});
  caja(39.9, 44.4, 0, 0.05, 9.2, 11.2, 'concreto', S);

  // ---------- 7. LONG SINGLE-STOREY WING ----------
  const wz = 9.0;
  bloque(44.4, 66.1, wz, 15.6, 3.6, 1.05);
  enrejada('frente', 46.85, 49.6, 1.1, 2.45, wz, 3);
  enrejada('frente', 49.7, 51.75, 1.95, 2.45, wz, 3);
  enrejada('frente', 52.15, 53.25, 1.95, 2.45, wz, 2);
  enrejada('frente', 53.55, 57.1, 1.95, 2.45, wz, 4);
  enrejada('frente', 57.45, 58.65, 1.95, 2.45, wz, 2);
  enrejada('frente', 58.95, 61.1, 1.95, 2.45, wz, 3);
  enrejada('frente', 61.2, 64.2, 1.1, 2.45, wz, 4);
  ventana('der', 10.5, 13.8, 1.9, 2.45, 66.1, {vidrio: V, marco: M, nx: 4});
  rejilla(49.4, 57.8, 1.1, 2.45, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.6, {vidrio: V, marco: M, nx: 3});
  }, {margenX: 0.3, margenY: 0});

  // ---------- 8. RIGHT REAR ARM ----------
  bloque(58.35, 64.8, 15.6, 38.35, 3.5, 0.95);
  rejilla(17, 37.6, 1.1, 2.45, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 64.8, {vidrio: V, marco: M, nx: 3});
    ventana('izq', a0, a1, y0, y1, 58.35, {vidrio: V, marco: M, nx: 3});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 60, 63.2, 1.1, 2.45, 38.35, {vidrio: V, marco: M, nx: 3});

  // ---------- 9. LOW CENTRAL BODY ----------
  bloque(8.3, 48.8, 14.5, 37.5, 3.4, 0.9);
  rejilla(15.5, 36.8, 1.1, 2.4, 6, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 8.3, {vidrio: V, marco: M, nx: 3});
  }, {margenX: 0.5, margenY: 0});

  // ---------- 10. TALLER WHITE REAR VOLUME ----------
  bloque(36.2, 48.75, 17, 37.4, 5.7, 0.85);
  rejilla(18, 36.8, 1.1, 2.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 48.8, {vidrio: V, marco: M, nx: 3});
  }, {margenX: 0.5, margenY: 0});
  rejilla(18, 36.8, 3.7, 4.65, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 48.75, {vidrio: V, marco: M, nx: 3});
  }, {margenX: 0.5, margenY: 0});

  // ---------- 11. GABLED HALL ----------
  const hx0 = 13, hx1 = 35.9, hm = 24.45, hz0 = 22, hz1 = 49.7, he = 5.1, hr = 7.3;
  caja(hx0, hx1, 0, he, hz0, hz1, 'liso', W);
  caja(hx0 - 0.05, hx1 + 0.05, 4.0, he, hz0 - 0.06, hz0 + 0.1, 'liso', G);
  caja(hx0 - 0.05, hx1 + 0.05, 4.0, he, hz1 - 0.1, hz1 + 0.06, 'liso', G);
  caja(hx0 - 0.06, hx0 + 0.1, 4.2, he, hz0, hz1, 'liso', G);
  caja(hx1 - 0.1, hx1 + 0.06, 4.2, he, hz0, hz1, 'liso', G);
  for (const z of [hz0 - 0.06, hz1 + 0.06])
    cuad([hx0 - 0.05, he, z], [hm, he, z], [hx1 + 0.05, he, z], [hm, hr, z], 'liso', G);
  cuad([hx0 - 0.06, he, hz0 - 0.1], [hm, hr, hz0 - 0.1], [hm, hr, hz1 + 0.1], [hx0 - 0.06, he, hz1 + 0.1], 'metal', 0x8b918f);
  cuad([hx1 + 0.06, he, hz0 - 0.1], [hm, hr, hz0 - 0.1], [hm, hr, hz1 + 0.1], [hx1 + 0.06, he, hz1 + 0.1], 'metal', 0x8b918f);
  caja(hm - 0.15, hm + 0.15, hr - 0.12, hr + 0.05, hz0 - 0.1, hz1 + 0.1, 'metal', GD);
  rejilla(14, 35, 1.2, 2.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, hz1, {vidrio: V, marco: M, nx: 3});
  }, {margenX: 0.5, margenY: 0});

  // ---------- 12. REAR LOW VOLUMES ----------
  caja(8.3, 13, 0, 3.0, 37.5, 38.3, 'liso', W);
  bloque(0.5, 13, 38.3, 51.3, 3.3, 0.9);
  bloque(35.9, 42.6, 37.5, 49.7, 3.3, 0.9);
  rejilla(39, 50.6, 1.1, 2.35, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.5, {vidrio: V, marco: M, nx: 3});
  }, {margenX: 0.5, margenY: 0});
  rejilla(1.2, 12.4, 1.1, 2.35, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 51.3, {vidrio: V, marco: M, nx: 3});
  }, {margenX: 0.5, margenY: 0});
  ventana('fondo', 37.4, 41.0, 1.1, 2.35, 49.7, {vidrio: V, marco: M, nx: 4});
  ventana('der', 40, 43.5, 1.1, 2.35, 42.6, {vidrio: V, marco: M, nx: 4});
  ventana('der', 44.8, 48.3, 1.1, 2.35, 42.6, {vidrio: V, marco: M, nx: 4});
}

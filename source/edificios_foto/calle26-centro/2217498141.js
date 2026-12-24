export const medidas = { ancho: 42.6, fondo: 35.1, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, ZOCALO = 0xc9c6be, MARRON = 0x80503c, TEJA = 0x4b4743, TEJA2 = 0x5d5852;
  const ALERO = 0xd5d3cc, NEGRO = 0x24262a, VID = 0x2f3a42, CLARO = 0xb9beba;
  const AZUL = 0x2b7f9f, ROJO = 0xd9583f;
  const E = 4.0, R = 6.9;

  // Hipped corrugated roof; the ridge follows the long axis (a), b is the short axis
  function tejado(alongX, a0, a1, b0, b1, y0, y1, r0, r1, col, col2, paso) {
    const P = (a, y, b) => alongX ? [a, y, b] : [b, y, a];
    const bm = (b0 + b1) / 2, h = (b1 - b0) / 2;
    if (alongX) caja(a0, a1, y0 - 0.16, y0, b0, b1, 'liso', ALERO);
    else caja(b0, b1, y0 - 0.16, y0, a0, a1, 'liso', ALERO);
    const ra = a0 + r0, rb = a1 - r1;
    cuad(P(a0, y0, b0), P(a1, y0, b0), P(rb, y1, bm), P(ra, y1, bm), 'concreto', col);
    cuad(P(a0, y0, b1), P(a1, y0, b1), P(rb, y1, bm), P(ra, y1, bm), 'concreto', col);
    cuad(P(ra, y1, bm), P(a0, y0, b0), P(a0, y0, bm), P(a0, y0, b1), 'concreto', col);
    cuad(P(rb, y1, bm), P(a1, y0, b0), P(a1, y0, bm), P(a1, y0, b1), 'concreto', col);
    const parche = (lado, a, w, t0, t1, c, up) => {
      const b = t => lado === 0 ? b0 + h * t : b1 - h * t;
      const y = t => y0 + (y1 - y0) * t + up;
      cuad(P(a, y(t0), b(t0)), P(a + w, y(t0), b(t0)), P(a + w, y(t1), b(t1)), P(a, y(t1), b(t1)), 'concreto', c);
    };
    const n = Math.floor((a1 - a0) / paso);
    for (let i = 1; i < n; i++) {
      const a = a0 + i * paso;
      const t = Math.min(1, (a - a0) / r0, (a1 - a - 0.16) / r1);
      if (t > 0.06) { parche(0, a, 0.16, 0, t, col2, 0.025); parche(1, a, 0.16, 0, t, col2, 0.025); }
    }
    const m = Math.floor((b1 - b0) / paso);
    for (let i = 1; i < m; i++) {
      const b = b0 + i * paso;
      const t = 1 - Math.max(Math.abs(b - bm), Math.abs(b + 0.16 - bm)) / h;
      if (t < 0.06) continue;
      const y = y0 + (y1 - y0) * t + 0.025;
      cuad(P(a0, y0 + 0.025, b), P(a0, y0 + 0.025, b + 0.16), P(a0 + r0 * t, y, b + 0.16), P(a0 + r0 * t, y, b), 'concreto', col2);
      cuad(P(a1, y0 + 0.025, b), P(a1, y0 + 0.025, b + 0.16), P(a1 - r1 * t, y, b + 0.16), P(a1 - r1 * t, y, b), 'concreto', col2);
    }
    if (rb - ra > 0.1) {
      if (alongX) caja(ra, rb, y1 - 0.1, y1 + 0.06, bm - 0.13, bm + 0.13, 'concreto', col2);
      else caja(bm - 0.13, bm + 0.13, y1 - 0.1, y1 + 0.06, ra, rb, 'concreto', col2);
    }
    return parche;
  }

  // Sash window: brown surround, white sashes, white security bars on the lower half
  function vent(cara, a0, a1, y0, y1, p, rejas) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q = p + s * 0.07, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') {
      caja(a0, a1, y0, y1, lo, hi, 'ladrillo', MARRON);
      caja(a0 - 0.06, a1 + 0.06, y0 - 0.1, y0, Math.min(p, p + s * 0.15), Math.max(p, p + s * 0.15), 'ladrillo', MARRON);
    } else {
      caja(lo, hi, y0, y1, a0, a1, 'ladrillo', MARRON);
      caja(Math.min(p, p + s * 0.15), Math.max(p, p + s * 0.15), y0 - 0.1, y0, a0 - 0.06, a1 + 0.06, 'ladrillo', MARRON);
    }
    const b0 = a0 + 0.15, b1 = a1 - 0.15, c0 = y0 + 0.1, c1 = y1 - 0.15;
    ventana(cara, b0, b1, c0, c1, q, { vidrio: VID, marco: 0xe6e4de, grosor: 0.06, saliente: 0.04, nx: 3, ny: 4 });
    if (rejas) {
      const top = c0 + (c1 - c0) * 0.55;
      for (let i = 0; i < 7; i++) {
        const a = b0 + (b1 - b0) * (i + 0.5) / 7;
        pano(cara, a - 0.025, a + 0.025, c0, top, q + s * 0.05, 'liso', 0xf0efea);
      }
      pano(cara, b0, b1, top - 0.05, top, q + s * 0.055, 'liso', 0xf0efea);
    }
  }

  // ---------- Main volumes ----------
  const W = 41.9;
  caja(24.7, W, 0, E - 0.1, 0, 10.1, 'liso', BLANCO);      // front wing
  caja(30.1, W, 0, E - 0.1, 10.1, 34.7, 'liso', BLANCO);   // side-street wing
  caja(0.35, 30.1, 0, E - 0.1, 22.3, 34.7, 'liso', BLANCO);  // rear wing, behind the forecourt

  // plinths
  caja(24.68, W + 0.04, 0, 0.3, -0.04, 0.05, 'concreto', ZOCALO);
  caja(W - 0.05, W + 0.04, 0, 0.3, 0, 34.7, 'concreto', ZOCALO);
  caja(7.4, 15.5, 0, 0.25, 22.26, 22.35, 'concreto', ZOCALO);
  caja(19.1, 30.05, 0, 0.25, 22.26, 22.35, 'concreto', ZOCALO);

  // ---------- Roofs ----------
  tejado(true, 24.4, 42.3, -0.4, 10.4, E, R, 5.4, 6.25, TEJA, TEJA2, 0.45);
  const lat = tejado(false, -0.3, 35.0, 29.85, 42.3, E, R - 0.02, 6.2, 6.2, TEJA, TEJA2, 0.45);
  const tras = tejado(true, 0.1, 42.25, 21.95, 34.95, E, R - 0.04, 6.4, 6.2, TEJA, TEJA2, 0.45);

  // translucent sheets
  for (let i = 0; i < 9; i++) tras(0, 9.2 + i * 2.0, 0.85, 0.6, 0.78, CLARO, 0.045);
  for (let i = 0; i < 7; i++) {
    lat(1, 8.5 + i * 2.7, 0.85, 0.62, 0.82, CLARO, 0.045);
    if (i % 2 === 0) lat(1, 9.8 + i * 2.7, 0.85, 0.3, 0.48, 0x9fa29d, 0.045);
  }

  // ---------- Front wing: main street windows ----------
  for (const a of [30.6, 32.4, 35.1, 36.9]) vent('frente', a, a + 1.3, 1.25, 3.5, 0, true);
  caja(30.1, 30.2, 0, E - 0.1, -0.12, 0, 'metal', 0x77797a);
  caja(24.75, 24.85, 0, E - 0.1, -0.1, 0, 'metal', 0xd0cfca);

  // ---------- Side street ----------
  for (const z of [1.6, 3.7, 7.6, 9.7]) vent('der', z, z + 1.3, 1.15, 3.5, W, true);
  for (let i = 0; i < 6; i++) { const z = 13.0 + i * 1.95; vent('der', z, z + 1.35, 1.15, 3.5, W, true); }
  for (let i = 0; i < 3; i++) { const z = 27.6 + i * 1.8; vent('der', z, z + 1.35, 1.15, 3.5, W, true); }
  for (const z of [12.0, 25.9, 34.2]) caja(W, W + 0.1, 0, E - 0.1, z, z + 0.1, 'metal', 0xd0cfca);

  // ---------- Rear wing facing the forecourt ----------
  const zf = 22.3;
  for (const a of [9.5, 11.5, 13.6, 19.8, 22.0, 25.6, 27.7]) vent('frente', a, a + 1.3, 0.95, 3.45, zf, true);
  // showroom entrance
  caja(15.55, 15.75, 0, 3.5, zf - 0.12, zf, 'ladrillo', MARRON);
  caja(18.85, 19.05, 0, 3.5, zf - 0.12, zf, 'ladrillo', MARRON);
  caja(15.55, 19.05, 3.4, 3.55, zf - 0.12, zf, 'ladrillo', MARRON);
  ventana('frente', 15.75, 18.85, 0.05, 2.45, zf, { vidrio: 0x26302f, marco: 0x3a2c26, grosor: 0.08, nx: 4, ny: 2 });
  caja(15.7, 18.9, 2.45, 3.4, zf - 0.2, zf, 'liso', 0x1d1b19);
  aviso('frente', 15.8, 18.8, 2.92, 3.34, zf - 0.22, 'SALA DE NEGOCIOS', { fondo: 0x1d1b19, tinta: 0xe5cf3a });
  aviso('frente', 16.2, 18.4, 2.52, 2.9, zf - 0.22, 'APTO MODELO', { fondo: 0x1d1b19, tinta: 0xe5cf3a });
  caja(15.4, 19.2, 0, 0.05, zf - 0.35, zf, 'ladrillo', 0x9a6652);

  // ---------- Courtyard sides, party side and back ----------
  for (const z of [2.2, 6.4]) vent('izq', z, z + 1.3, 1.25, 3.45, 24.7, false);
  for (const z of [12.5, 15.4, 18.3]) vent('izq', z, z + 1.3, 1.25, 3.45, 30.1, false);
  for (const a of [26.4]) vent('fondo', a, a + 1.3, 1.25, 3.45, 10.1, false);
  for (let i = 0; i < 9; i++) vent('fondo', 3 + i * 4.3, 4.3 + i * 4.3, 1.4, 3.4, 34.7, false);

  // ---------- Small pavilion and annexes at the left ----------
  caja(2.6, 8.6, 0, 2.6, 7.8, 14.8, 'liso', BLANCO);
  tejado(false, 7.45, 15.15, 2.3, 8.85, 2.65, 4.0, 3.1, 3.1, 0xa9adaf, 0xc6c9ca, 0.4);
  ventana('frente', 6.6, 7.9, 1.1, 2.1, 7.8, { vidrio: 0x7f8b90, marco: 0xf2f1ec, nx: 2, ny: 1 });
  ventana('der', 9.2, 10.6, 1.1, 2.1, 8.6, { vidrio: 0x7f8b90, marco: 0xf2f1ec, nx: 2, ny: 1 });
  caja(8.6, 8.66, 0, 2.15, 12, 12.95, 'metal', 0xd4d4d0);
  caja(0.1, 2.6, 0, 2.6, 9, 17.5, 'liso', 0xe2e2de);
  caja(0.02, 2.6, 2.6, 2.75, 8.9, 17.5, 'concreto', 0xc6c6c1);
  ventana('frente', 0.7, 1.8, 1.3, 2.1, 9, { vidrio: 0x66737a, marco: 0xf2f1ec, nx: 2, ny: 1 });
  caja(0.1, 7.25, 0, 2.6, 17.5, 22.3, 'liso', 0xe2e2de);
  caja(0.05, 7.28, 2.6, 2.75, 17.5, 22.3, 'concreto', 0xbdbdb8);
  caja(2.6, 7.25, 0, 2.5, 14.8, 17.5, 'liso', 0xe2e2de);

  // ---------- Corner billboard, main street face ----------
  const bx0 = 31.7, bx1 = 42.5, by0 = 2.9, by1 = 6.1, xf = 38.9;
  caja(bx0, bx1, by0, by1, -1.24, -1.14, 'metal', 0x6d7174);
  for (const x of [31.8, 34.3, 36.75, 39.4, 42.3]) {
    caja(x, x + 0.07, 0, by1 - 0.1, -1.14, -1.07, 'metal', NEGRO);
    caja(x, x + 0.07, 0, by0 + 0.2, -0.72, -0.65, 'metal', NEGRO);
    for (let k = 0; k < 5; k++) {
      const y = 0.15 + k * 0.55, u = k % 2 ? -0.68 : -1.1, v = k % 2 ? -1.1 : -0.68;
      cuad([x + 0.03, y, u], [x + 0.03, y + 0.06, u], [x + 0.03, y + 0.61, v], [x + 0.03, y + 0.55, v], 'metal', NEGRO);
    }
    const fin = x > 41.8 ? 0.1 : 0;
    if (fin) caja(41.8, x + 0.07, 2.7, 2.77, -0.72, 0.05, 'metal', NEGRO);
    else caja(x, x + 0.07, 2.7, 2.77, -1.1, 0.02, 'metal', NEGRO);
    caja(x, x + 0.07, 2.95, 3.02, -1.1, -0.65, 'metal', NEGRO);
  }
  const p0 = -1.255, p1 = -1.275;
  pano('frente', bx0, xf, 3.98, by1, p0, 'liso', AZUL);
  pano('frente', bx0, xf, 3.62, 3.98, p0, 'liso', ROJO);
  pano('frente', bx0, xf, by0, 3.62, p0, 'liso', 0xeceeed);
  aviso('frente', 32.0, 35.2, 5.7, 5.98, p1, 'APARTAESTUDIOS', { fondo: 0x5b9db5, tinta: 0xd9ecf2 });
  aviso('frente', 32.0, 33.2, 5.44, 5.66, p1, 'DESDE', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 32.0, 34.7, 5.0, 5.43, p1, '26.5 m2', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 32.0, 33.2, 4.7, 4.92, p1, 'HASTA', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 32.0, 34.7, 4.24, 4.68, p1, '37.2 m2', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 36.0, 38.6, 4.65, 6.0, p1, '26', { fondo: AZUL, tinta: 0xd8d65a });
  aviso('frente', 36.0, 38.6, 4.1, 4.6, p1, 'CENTRAL', { fondo: AZUL, tinta: 0xe6e37a });
  aviso('frente', 33.4, 37.6, 3.66, 3.94, p1, 'SALA DE VENTAS', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 33.4, 35.1, 3.05, 3.4, p1, 'URBICOR', { fondo: 0xeceeed, tinta: 0x2c5e9e });
  cuad([33.12, 3.05, p1], [33.34, 3.25, p1], [33.12, 3.45, p1], [32.9, 3.25, p1], 'liso', 0x2c62ad);
  pano('frente', 35.9, 36.3, 3.06, 3.46, p1, 'liso', 0x41ad50);
  aviso('frente', 36.45, 38.4, 3.28, 3.54, p1, '311-318 8946', { fondo: 0xeceeed, tinta: 0xb0483c });
  aviso('frente', 36.45, 38.4, 2.98, 3.24, p1, '314-267 3956', { fondo: 0xeceeed, tinta: 0xb0483c });
  // rendering of the tower
  pano('frente', xf, bx1, 4.5, by1, p0, 'liso', 0x9fb4bd);
  pano('frente', xf, bx1, 3.75, 4.5, p0, 'liso', 0x5b6d55);
  pano('frente', xf, bx1, by0, 3.75, p0, 'liso', 0x7c8f58);
  pano('frente', 39.3, 40.2, 3.35, 5.8, p1, 'liso', 0x9fae62);
  pano('frente', 40.2, 40.75, 3.35, 5.95, p1, 'liso', 0x74854a);
  for (let i = 0; i < 10; i++) pano('frente', 39.35, 40.7, 3.5 + i * 0.225, 3.57 + i * 0.225, p1 - 0.01, 'liso', 0x55643f);
  pano('frente', 41.0, 41.5, 3.6, 4.4, p1, 'liso', 0xa59b88);
  pano('frente', 41.7, 42.2, 3.6, 4.25, p1, 'liso', 0x8d8373);

  // ---------- Billboard, side street face ----------
  const s0 = -1.24, s1 = 5.9, q0 = 42.535, q1 = 42.555;
  caja(42.42, 42.52, by0, by1, s0, s1, 'metal', 0x6d7174);
  for (const z of [1.1, 3.4, 5.8]) {
    caja(42.35, 42.42, 0, by1 - 0.1, z, z + 0.07, 'metal', NEGRO);
    caja(W - 0.02, 42.42, 2.7, 2.77, z, z + 0.07, 'metal', NEGRO);
  }
  pano('der', s0, s1, 3.5, by1, q0, 'liso', 0x2387ab);
  pano('der', s0, s1, 4.7, 5.15, q0 + 0.008, 'liso', 0x5fb4d3);
  pano('der', s0, 2.1, by0, 3.5, q0, 'liso', 0xeceeed);
  pano('der', 2.1, s1, by0, 3.5, q0, 'liso', ROJO);
  aviso('der', -0.9, 5.5, 5.22, 5.98, q1, '26 CENTRAL', { fondo: 0x2387ab, tinta: 0xe9e67c });
  aviso('der', 0.0, 4.7, 4.75, 5.1, q1, 'APARTAESTUDIOS', { fondo: 0x5fb4d3, tinta: 0xffffff });
  aviso('der', -0.8, 5.4, 3.8, 4.45, q1, '26.5 m2 hasta 37.2 m2', { fondo: 0x2387ab, tinta: 0xffffff });
  aviso('der', 2.3, 5.7, 3.0, 3.4, q1, 'SALA DE VENTAS', { fondo: ROJO, tinta: 0xffffff });
  pano('der', -1.05, -0.6, 2.98, 3.42, q1, 'liso', 0x41ad50);
  aviso('der', -0.45, 1.9, 3.22, 3.46, q1, '311-318 8946', { fondo: 0xeceeed, tinta: 0xb0483c });
  aviso('der', -0.45, 1.9, 2.94, 3.18, q1, '314-267 3956', { fondo: 0xeceeed, tinta: 0xb0483c });

  // billboard floodlights
  for (const x of [34.3, 37.8, 41.2]) {
    caja(x, x + 0.05, by1 - 0.1, by1 + 0.25, -1.2, -1.15, 'metal', NEGRO);
    caja(x, x + 0.05, by1 + 0.2, by1 + 0.25, -1.45, -1.15, 'metal', NEGRO);
    caja(x - 0.13, x + 0.18, by1 + 0.14, by1 + 0.24, -1.48, -1.34, 'metal', 0x3a3d40);
  }
}

export const medidas = { ancho: 21.8, fondo: 8.6, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd6, BLANCO2 = 0xc6c6c0, MARCO = 0xf0f0ec, LADRILLO = 0xa65f40;
  const TEJA = 0x9c978b, TEJA2 = 0x857f74, VID = 0x55636b, GRIS = 0x7d7b76;
  const AZUL = 0x6f94a8, NEGRO = 0x1d1f21;

  // ---------- volumes (L-shaped plan) ----------
  const ax0 = 0.1, ax1 = 10.7, az0 = 0.15, az1 = 8.5, aH = 5.7;
  const bx1 = 21.6, bz0 = 5.25, bH = 5.45;
  caja(ax0, ax1, 0, aH, az0, az1, 'liso', BLANCO);
  caja(ax1, bx1, 0, bH, bz0, az1, 'liso', BLANCO);

  // ---------- corrugated roofs ----------
  function ondulado(x0, x1, y0, z0, y1, z1, claros) {
    const n = Math.round((x1 - x0) / 0.2);
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, b = a + d;
      const ha = i % 2 ? 0.06 : 0, hb = i % 2 ? 0 : 0.06;
      let c = i % 2 ? TEJA : TEJA2;
      for (const r of claros) if (i >= r[0] && i < r[1]) c = r[2];
      cuad([a, y0 + ha, z0], [b, y0 + hb, z0], [b, y1 + hb, z1], [a, y1 + ha, z1], 'liso', c);
    }
  }
  const cz = 4.3, cum = 6.5;
  ondulado(0.05, 10.75, 5.72, 0.03, cum, cz, [[14, 18, 0xc9ced0], [36, 38, AZUL]]);
  ondulado(0.05, 10.75, cum, cz, 5.72, 8.57, [[24, 28, 0xc9ced0]]);
  caja(0.05, 10.75, cum - 0.06, cum + 0.1, cz - 0.14, cz + 0.14, 'liso', TEJA2);
  for (const x of [ax0, ax1]) {
    cuad([x, aH, az0], [x, cum, cz], [x, aH, az1], [x, aH, cz], 'liso', BLANCO2);
  }
  ondulado(10.75, 21.65, 5.5, 5.15, 6.1, 8.55, [[20, 23, 0xc9ced0], [40, 42, AZUL]]);
  cuad([bx1, bH, bz0], [bx1, 5.5, bz0], [bx1, 6.1, az1], [bx1, bH, az1], 'liso', BLANCO2);
  pano('fondo', ax1, bx1, bH, 6.1, az1, 'liso', BLANCO2);
  // blue flashing where the two roofs meet
  caja(10.66, 10.86, 5.4, 5.86, 5.2, 8.5, 'metal', AZUL);

  // ---------- eaves, gutters, floor bands ----------
  caja(ax0, ax1, 5.5, 5.72, 0.04, az0, 'liso', MARCO);
  caja(ax1, bx1, 5.3, 5.5, 5.16, bz0, 'liso', MARCO);
  caja(ax0, ax1, 2.8, 2.98, 0.06, az0, 'liso', BLANCO2);
  caja(ax1, bx1, 2.75, 2.95, 5.17, bz0, 'liso', BLANCO2);
  caja(ax0, ax1, 0, 0.35, 0.1, az0, 'concreto', GRIS);
  caja(ax1, bx1, 0, 0.35, 5.2, bz0, 'concreto', GRIS);

  // ---------- main facade, left block: upper floor ----------
  for (const w of [[1.0, 4.5], [6.2, 9.7]]) {
    ventana('frente', w[0], w[1], 3.75, 5.05, az0, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 4, ny: 1});
    caja(w[0] - 0.1, w[1] + 0.1, 3.62, 3.74, 0.05, az0, 'concreto', BLANCO2);
  }

  // ---------- main facade, left block: ground floor ----------
  pano('frente', 0.7, 1.7, 0.02, 2.35, 0.09, 'metal', 0xe4e4de);
  caja(0.62, 0.7, 0, 2.43, 0.06, az0, 'metal', BLANCO2);
  caja(1.7, 1.78, 0, 2.43, 0.06, az0, 'metal', BLANCO2);
  caja(0.62, 1.78, 2.35, 2.43, 0.06, az0, 'metal', BLANCO2);
  ventana('frente', 2.5, 5.7, 0.9, 2.4, az0, {vidrio: VID, marco: MARCO, saliente: 0.04, nx: 3});
  pano('frente', 6.4, 10.0, 0.02, 2.45, 0.09, 'metal', 0xb4b6b3);
  // white security grille
  for (let i = 0; i <= 44; i++) {
    const x = 2.2 + i * 0.18;
    caja(x - 0.015, x + 0.015, 0.1, 2.6, 0.03, 0.06, 'metal', MARCO);
  }
  for (const y of [0.1, 1.3, 2.56]) caja(2.18, 10.14, y, y + 0.06, 0.03, 0.1, 'metal', MARCO);
  for (const x of [2.18, 6.1, 10.1]) caja(x, x + 0.07, 0, 2.62, 0.03, az0, 'metal', MARCO);

  // ---------- set-back right block: brick upper floor ----------
  caja(ax1, bx1 - 0.25, 2.95, 5.3, 5.2, bz0, 'ladrillo', LADRILLO);
  const vent = [[11.3, 14.3, 3], [15.5, 17.1, 2], [18.2, 20.9, 3]];
  for (const v of vent) {
    ventana('frente', v[0], v[1], 3.7, 5.1, 5.2, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.05, nx: v[2], ny: 1});
    caja(v[0] - 0.08, v[1] + 0.08, 3.58, 3.69, 5.12, 5.2, 'liso', MARCO);
  }
  // ground floor of the right block
  ventana('frente', 11.4, 14.2, 0.95, 2.35, bz0, {vidrio: VID, marco: MARCO, nx: 3});
  pano('frente', 15.6, 16.6, 0.02, 2.3, 5.19, 'metal', 0x6a5a4c);
  caja(15.52, 15.6, 0, 2.38, 5.17, bz0, 'liso', MARCO);
  caja(16.6, 16.68, 0, 2.38, 5.17, bz0, 'liso', MARCO);
  caja(15.52, 16.68, 2.3, 2.38, 5.17, bz0, 'liso', MARCO);
  ventana('frente', 18.2, 20.9, 0.95, 2.35, bz0, {vidrio: VID, marco: MARCO, nx: 3});
  // downpipes
  caja(10.55, 10.65, 0, 5.5, 0.05, az0, 'metal', 0xb9bab6);
  caja(21.42, 21.52, 0, 5.3, 5.15, bz0, 'metal', 0xb9bab6);

  // ---------- side walls ----------
  ventana('der', 1.5, 3.1, 3.75, 5.0, ax1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 1.5, 3.1, 1.0, 2.3, ax1, {vidrio: VID, marco: MARCO, nx: 2});
  pano('izq', az0, az1, 0, 0.6, 0.08, 'concreto', GRIS);
  pano('izq', az0, az1, 2.8, 2.95, 0.08, 'liso', BLANCO2);
  pano('der', bz0, az1, 0, 0.6, 21.62, 'concreto', GRIS);
  pano('der', bz0, az1, 2.75, 2.9, 21.62, 'liso', BLANCO2);

  // ---------- back: party wall with small service windows ----------
  pano('fondo', ax0, bx1, 0, 2.8, 8.52, 'ladrillo', 0x9a654b);
  for (const x of [2.0, 7.2, 13.0, 18.2]) {
    ventana('fondo', x, x + 1.2, 3.9, 4.8, az1, {vidrio: VID, marco: BLANCO2, nx: 2});
  }

  // ---------- rooftop: brick box, tanks, dish ----------
  caja(7.6, 9.2, 5.7, 7.05, 5.6, 6.8, 'ladrillo', 0x8f6046);
  caja(7.5, 9.3, 7.05, 7.15, 5.5, 6.9, 'concreto', 0xa8a498);

  function tanque(cx, cz2, base, r, h) {
    const n = 10, top = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = Math.cos(a), za = Math.sin(a), xb = Math.cos(b), zb = Math.sin(b);
      const y1 = base + h * 0.85, y2 = base + h;
      const c = i % 2 ? NEGRO : 0x292b2d;
      cuad([cx + xa * r * 0.88, base, cz2 + za * r * 0.88], [cx + xb * r * 0.88, base, cz2 + zb * r * 0.88],
           [cx + xb * r, y1, cz2 + zb * r], [cx + xa * r, y1, cz2 + za * r], 'liso', c);
      cuad([cx + xa * r, y1, cz2 + za * r], [cx + xb * r, y1, cz2 + zb * r],
           [cx + xb * r * 0.4, y2, cz2 + zb * r * 0.4], [cx + xa * r * 0.4, y2, cz2 + za * r * 0.4], 'liso', 0x303234);
    }
    caja(cx - r * 0.4, cx + r * 0.4, y2t(base, h) - 0.06, y2t(base, h), cz2 - r * 0.4, cz2 + r * 0.4, 'liso', NEGRO);
  }
  function y2t(base, h) { return base + h; }
  caja(4.6, 6.0, 5.7, 6.65, 5.4, 6.8, 'concreto', 0x9d988c);
  tanque(5.3, 6.1, 6.65, 0.58, 1.15);
  caja(13.2, 14.5, 5.4, 6.25, 6.6, 7.9, 'concreto', 0x9d988c);
  tanque(13.85, 7.25, 6.25, 0.55, 1.1);

  // satellite dish on a mast fixed to the brick box
  caja(8.36, 8.42, 7.1, 7.5, 5.72, 5.78, 'metal', 0x8b8d8e);
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2, m = (a + b) / 2;
    const p = (t, r, z) => [8.39 + Math.cos(t) * r, 7.45 + Math.sin(t) * r, z];
    cuad([8.39, 7.45, 5.72], p(a, 0.38, 5.6), p(m, 0.385, 5.6), p(b, 0.38, 5.6), 'metal', 0xc9cbca);
  }
}

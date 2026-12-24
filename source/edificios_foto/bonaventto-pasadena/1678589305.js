export const medidas = { ancho: 9.0, fondo: 20.4, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc6b485, BEIGE2 = 0xb9a677, TEJA = 0x8c5748, TEJA2 = 0x6e4438;
  const ZOCALO = 0x9a5a48, BLANCO = 0xe9e9e6, VID = 0x8d979c, VOSC = 0x3c4447, GRIS = 0x8b8880;
  const G = 0.8;      // ground floor wall plane, set back under the upper storey
  const S = 2.5;      // soffit height
  const T = 4.95;     // underside of fascia

  // ---------- Massing ----------
  caja(0, 3.5, 0, S, G, 14, 'concreto', BEIGE);
  caja(4.4, 9, 0, S, G, 14, 'concreto', BEIGE);
  caja(3.5, 4.4, 0, S, 2.1, 14, 'concreto', BEIGE2);
  caja(0, 9, S, T, 0, 14, 'concreto', BEIGE);
  // rear single-storey wings following the lot outline
  caja(0, 5.95, 0, 2.7, 14, 16.8, 'concreto', BEIGE2);
  caja(0, 4.45, 0, 2.7, 16.8, 20.25, 'concreto', BEIGE2);
  caja(0, 5.95, 2.7, 2.82, 14, 16.8, 'concreto', GRIS);
  caja(0, 4.45, 2.7, 2.82, 16.8, 20.25, 'concreto', GRIS);

  // ---------- Roof and fascia ----------
  caja(0, 9, T, 5.15, 0, 14, 'concreto', GRIS);
  caja(0, 9, T, 5.45, -0.28, 0.12, 'concreto', TEJA);
  caja(0, 9, 5.45, 5.5, -0.32, 0.16, 'concreto', TEJA2);
  caja(0, 0.15, 5.15, 5.45, 0.12, 14, 'concreto', TEJA2);
  caja(8.85, 9, 5.15, 5.45, 0.12, 14, 'concreto', TEJA2);
  caja(0.15, 8.85, 5.15, 5.45, 13.85, 14, 'concreto', TEJA2);
  caja(6.2, 7.4, 5.15, 5.6, 7, 8.2, 'concreto', GRIS);
  techo(6.3, 7.3, 7.1, 8.1, 5.6, 'vidrio', VID);
  // weathering streaks and rain spout
  for (let i = 0; i < 14; i++) {
    const x = 0.2 + i * 0.63;
    const h = 0.08 + ((i * 7) % 5) * 0.035;
    pano('frente', x, x + 0.22 + ((i * 3) % 4) * 0.06, 5.44 - h, 5.44, -0.285, 'concreto', TEJA2);
  }
  caja(4.48, 4.62, 5.24, 5.34, -0.55, -0.28, 'concreto', TEJA2);

  // ---------- Helpers ----------
  function rombos(a0, a1, y0, y1, z, paso, w, color) {
    const m = 1.35, W = a1 - a0;
    for (let c = y0 - m * W + paso * 0.5; c < y1 - w; c += paso) {
      const xs = Math.max(a0, a0 + (y0 - c) / m);
      const xe = Math.min(a1, a0 + (y1 - w - c) / m);
      if (xe - xs < 0.03) continue;
      const ys = c + m * (xs - a0), ye = c + m * (xe - a0);
      cuad([xs, ys, z], [xe, ye, z], [xe, ye + w, z], [xs, ys + w, z], 'metal', color);
      const ms = a0 + a1 - xs, me = a0 + a1 - xe;
      cuad([ms, ys, z], [me, ye, z], [me, ye + w, z], [ms, ys + w, z], 'metal', color);
    }
  }

  // ---------- Upper windows: narrow / wide / narrow ----------
  function ventanaAlta(a0, a1) {
    const y0 = 3.45, y1 = 4.75, n = 0.52;
    const op = { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.05 };
    ventana('frente', a0, a0 + n, y0, y1, 0, op);
    ventana('frente', a0 + n, a1 - n, y0, y1, 0, op);
    ventana('frente', a1 - n, a1, y0, y1, 0, op);
    rombos(a0 + 0.04, a0 + n - 0.04, y0 + 0.04, y1 - 0.04, -0.045, 0.27, 0.022, BLANCO);
    rombos(a1 - n + 0.04, a1 - 0.04, y0 + 0.04, y1 - 0.04, -0.045, 0.27, 0.022, BLANCO);
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.08, y0, -0.14, 0, 'concreto', ZOCALO);
    caja(a0 - 0.05, a1 + 0.05, y1, y1 + 0.04, -0.07, 0, 'concreto', BEIGE2);
  }
  ventanaAlta(0.4, 3.2);
  ventanaAlta(5.8, 8.5);

  // ---------- Garage: four white leaves with barred glass ----------
  const g0 = 0.25, g1 = 3.05;
  caja(g0, g1, 0, 2.24, G - 0.06, G, 'metal', BLANCO);
  ventana('frente', g0, g1, 2.24, 2.46, G, { vidrio: VOSC, marco: BLANCO, grosor: 0.04, saliente: 0.06, nx: 2 });
  rejilla(g0, g1, 0.04, 2.2, 4, 1, (a0, a1, y0, y1, i) => {
    const z = G - 0.06;
    const c = (a0 + a1) / 2;
    ventana('frente', c - 0.16, c + 0.16, 0.42, 2.06, z, { vidrio: VOSC, marco: BLANCO, grosor: 0.035, saliente: 0.035 });
    for (let k = -1; k <= 1; k++) {
      caja(c + k * 0.075 - 0.008, c + k * 0.075 + 0.008, 0.45, 2.03, z - 0.03, z, 'metal', BLANCO);
    }
    caja(c - 0.14, c + 0.14, 1.28, 1.31, z - 0.032, z, 'metal', BLANCO);
    caja(c - 0.14, c + 0.14, 0.56, 0.59, z - 0.032, z, 'metal', BLANCO);
    // pressed vertical ribs
    for (const d of [-0.29, -0.23, 0.23, 0.29]) {
      pano('frente', c + d - 0.007, c + d + 0.007, 0.08, 2.18, z - 0.004, 'metal', 0xbfc1c0);
    }
    if (i > 0) pano('frente', a0 - 0.012, a0 + 0.012, 0.02, 2.22, z - 0.006, 'liso', 0x85888a);
  }, { margenX: 0, margenY: 0 });
  const gm = (g0 + g1) / 2;
  caja(gm - 0.1, gm - 0.07, 0.95, 1.2, G - 0.13, G - 0.06, 'metal', 0xd0d0cc);
  caja(gm + 0.07, gm + 0.1, 0.95, 1.2, G - 0.13, G - 0.06, 'metal', 0xd0d0cc);

  // ---------- Recessed entrance behind a lattice gate ----------
  techo(3.5, 4.4, G, 2.1, 0.04, 'concreto', 0x7c5a4c);
  caja(3.5, 4.4, 0, 0.04, G, 2.1, 'concreto', 0x7c5a4c);
  caja(3.62, 4.3, 0.04, 2.15, 2.04, 2.1, 'liso', 0xd9d7cf);
  ventana('frente', 3.75, 4.17, 1.2, 2.0, 2.04, { vidrio: VOSC, marco: BLANCO, grosor: 0.04, saliente: 0.03 });
  caja(3.5, 3.54, 0.04, S, G, G + 0.05, 'metal', BLANCO);
  caja(4.36, 4.4, 0.04, S, G, G + 0.05, 'metal', BLANCO);
  caja(3.54, 4.36, 0.04, 0.09, G, G + 0.05, 'metal', BLANCO);
  caja(3.54, 4.36, 2.44, S, G, G + 0.05, 'metal', BLANCO);
  rombos(3.53, 4.37, 0.08, 2.45, G + 0.02, 0.3, 0.035, BLANCO);
  caja(4.25, 4.36, 1.05, 1.25, G - 0.01, G + 0.05, 'metal', BLANCO);

  // ---------- Ground floor window with projecting grille ----------
  const w0 = 5.2, w1 = 8.5;
  const opB = { vidrio: 0x59645f, marco: BLANCO, grosor: 0.06, saliente: 0.05 };
  ventana('frente', w0, w0 + 0.6, 0.68, 2.3, G, opB);
  ventana('frente', w0 + 0.6, w1 - 0.6, 0.68, 2.3, G, opB);
  ventana('frente', w1 - 0.6, w1, 0.68, 2.3, G, opB);
  caja(4.4, 9, 0, 0.55, G - 0.05, G, 'concreto', ZOCALO);
  caja(w0 - 0.15, w1 + 0.15, 0.55, 0.62, G - 0.12, G, 'concreto', ZOCALO);

  const r0 = w0 - 0.1, r1 = w1 + 0.1, zr = G - 0.3;
  for (const y of [0.68, 1.42, 2.32]) {
    caja(r0, r1, y, y + 0.025, zr, zr + 0.02, 'metal', BLANCO);
    caja(r0, r0 + 0.02, y, y + 0.025, zr + 0.02, G, 'metal', BLANCO);
    caja(r1 - 0.02, r1, y, y + 0.025, zr + 0.02, G, 'metal', BLANCO);
  }
  const nb = 27;
  for (let i = 0; i <= nb; i++) {
    const x = r0 + (r1 - r0 - 0.018) * i / nb;
    caja(x, x + 0.018, 0.66, 2.38, zr - 0.012, zr + 0.008, 'metal', BLANCO);
    // curled ends, bottom and top
    inclinado(x, x + 0.018, 0.66, zr - 0.01, 0.72, zr - 0.08, 'metal', BLANCO);
    cuad([x, 0.72, zr - 0.08], [x + 0.018, 0.72, zr - 0.08], [x + 0.018, 0.8, zr - 0.05], [x, 0.8, zr - 0.05], 'metal', BLANCO);
    cuad([x, 2.38, zr], [x + 0.018, 2.38, zr], [x + 0.018, 2.42, zr + 0.08], [x, 2.42, zr + 0.08], 'metal', BLANCO);
  }
  for (const x of [r0, r1 - 0.018]) {
    for (const z of [zr + 0.1, zr + 0.2]) {
      caja(x, x + 0.018, 0.68, 2.34, z, z + 0.018, 'metal', BLANCO);
    }
  }

  // plinth on the remaining front piers
  caja(3.05, 3.5, 0, 0.12, G - 0.03, G, 'concreto', ZOCALO);
  caja(0, 0.25, 0, 0.12, G - 0.03, G, 'concreto', ZOCALO);
  // soffit edge line
  caja(0, 9, S, S + 0.04, -0.02, 0, 'concreto', BEIGE2);

  // ---------- Back (inferred); side walls are blank party walls ----------
  const opF = { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 3 };
  ventana('fondo', 0.8, 3.0, 3.45, 4.7, 14, opF);
  ventana('fondo', 3.9, 5.2, 3.65, 4.7, 14, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('fondo', 6.4, 8.5, 3.45, 4.7, 14, opF);
  ventana('fondo', 6.4, 8.5, 0.1, 2.2, 14, opF);
  ventana('fondo', 0.9, 3.4, 0.9, 2.2, 20.25, opF);
  ventana('fondo', 4.75, 5.6, 0.1, 2.15, 16.8, { vidrio: VOSC, marco: BLANCO });
  ventana('der', 17.6, 19.4, 0.9, 2.2, 4.45, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('der', 14.6, 16.2, 0.9, 2.2, 5.95, { vidrio: VID, marco: BLANCO, nx: 2 });
}

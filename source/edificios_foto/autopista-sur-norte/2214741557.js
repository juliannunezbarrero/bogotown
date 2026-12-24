export const medidas = { ancho: 14.1, fondo: 12.7, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.75, D = 12.6, X3 = 6.8;
  const LAD = 0x9a5a45, LAD2 = 0x8a4e3c, BLANCO = 0xd9dad6, TEAL = 0x2b9db8, TEALM = 0x2f8f98,
        PANEL = 0x2386ab, VID = 0x35444a, REJA = 0xe6e8e4, GRIS = 0x8d8d88, AMAR = 0xf4c94a, NARA = 0xf2b04a;

  // box attached to a street face: d0/d1 = distance outwards from the wall
  const cj = (cara, a0, a1, y0, y1, d0, d1, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, -d1, -d0, mat, col);
    else caja(W + d0, W + d1, y0, y1, a0, a1, mat, col);
  };
  const pl = (cara, d) => cara === 'frente' ? -d : W + d;
  const pt = (cara, a, y, d) => cara === 'frente' ? [a, y, -d] : [W + d, y, a];

  // ---------- massing ----------
  caja(0.05, W, 0, 6.2, 0, D, 'ladrillo', LAD);
  caja(X3, W, 6.2, 8.45, 0, D, 'ladrillo', LAD);
  caja(0, 0.05, 0, 6.2, 0, D, 'concreto', 0xb3b0a8); // party wall

  // terrace over the left half, with stepped parapet
  techo(0.05, X3, 0, D, 6.215, 'concreto', GRIS);
  caja(0, 2.3, 6.2, 6.7, 0, 0.2, 'ladrillo', LAD);
  caja(2.3, 4.2, 6.2, 6.95, 0, 0.2, 'ladrillo', LAD);
  caja(4.2, X3, 6.2, 7.2, 0, 0.2, 'ladrillo', LAD);
  caja(0, 2.3, 6.7, 6.76, -0.03, 0.23, 'concreto', 0x77706a);
  caja(2.3, 4.2, 6.95, 7.01, -0.03, 0.23, 'concreto', 0x77706a);
  caja(4.2, X3, 7.2, 7.26, -0.03, 0.23, 'concreto', 0x77706a);
  caja(0, 0.2, 6.2, 6.7, 0.2, D, 'ladrillo', LAD);
  caja(0.2, X3, 6.2, 6.7, D - 0.2, D, 'ladrillo', LAD);

  // main roof and parapet
  techo(X3, W, 0, D, 8.465, 'concreto', 0x85857f);
  caja(X3, W, 8.45, 8.82, 0, 0.2, 'ladrillo', LAD2);
  caja(X3, W, 8.45, 8.82, D - 0.2, D, 'ladrillo', LAD2);
  caja(X3, X3 + 0.2, 8.45, 8.82, 0.2, D - 0.2, 'ladrillo', LAD2);
  caja(W - 0.2, W, 8.45, 8.82, 0.2, D - 0.2, 'ladrillo', LAD2);
  caja(X3, W + 0.05, 8.82, 8.88, -0.05, 0.22, 'concreto', 0x5d5550);
  caja(W - 0.22, W + 0.05, 8.82, 8.88, 0.22, D, 'concreto', 0x5d5550);
  caja(X3, X3 + 0.22, 8.82, 8.88, 0.22, D, 'concreto', 0x5d5550);
  caja(X3 + 0.22, W - 0.22, 8.82, 8.88, D - 0.22, D, 'concreto', 0x5d5550);
  // small rooftop post with its brace
  caja(9.6, 9.78, 8.45, 9.35, 0.3, 0.48, 'metal', 0x5f6264);
  cuad([9.05, 8.82, 0.38], [9.12, 8.82, 0.38], [9.66, 9.3, 0.38], [9.6, 9.3, 0.38], 'metal', 0x777a7c);

  // ---------- white slab bands and corner column ----------
  cj('frente', 0, W + 0.06, 5.88, 6.2, 0, 0.06, 'liso', BLANCO);
  cj('der', 0, D, 5.88, 6.2, 0, 0.06, 'liso', BLANCO);
  cj('frente', X3, W + 0.06, 8.2, 8.45, 0, 0.06, 'liso', BLANCO);
  cj('der', 0, D, 8.2, 8.45, 0, 0.06, 'liso', BLANCO);
  caja(13.5, W + 0.05, 0, 8.2, -0.05, 0.27, 'liso', BLANCO);

  // ---------- helpers ----------
  // crescent moon of the logo
  const luna = (cara, ca, cy, r, d, col) => {
    const n = 12, ch = 0.64 * r, P = [];
    for (let i = 0; i <= n; i++) {
      const t = (50 + 260 * i / n) * Math.PI / 180;
      const ox = Math.cos(t) * r, oy = Math.sin(t) * r;
      P.push([ox, oy, ch + (ox - ch) * 0.42]);
    }
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[i + 1];
      cuad(pt(cara, ca + a[0], cy + a[1], d), pt(cara, ca + b[0], cy + b[1], d),
           pt(cara, ca + b[2], cy + b[1], d), pt(cara, ca + a[2], cy + a[1], d), 'liso', col);
    }
  };
  // shop window with white roll-up grille
  const reja = (cara, a0, a1, y0, y1) => {
    ventana(cara, a0, a1, y0, y1, pl(cara, 0), {vidrio: VID, marco: TEALM, grosor: 0.09, saliente: 0.09});
    const b0 = a0 + 0.09, b1 = a1 - 0.09, c0 = y0 + 0.09, c1 = y1 - 0.09;
    const nh = 14, nv = Math.max(4, Math.round((b1 - b0) / 0.3));
    for (let i = 1; i < nh; i++) {
      const y = c0 + (c1 - c0) * i / nh;
      cj(cara, b0, b1, y - 0.021, y + 0.021, 0, 0.05, 'liso', REJA);
    }
    for (let i = 1; i < nv; i++) {
      const a = b0 + (b1 - b0) * i / nv;
      cj(cara, a - 0.014, a + 0.014, c0, c1, 0, 0.045, 'liso', REJA);
    }
    cj(cara, b0, b1, c1 - 0.1, c1, 0, 0.07, 'metal', 0x9aa3a3);
  };
  // sticker strip along the bottom of the shop windows
  const franja = (cara, a0, a1) => {
    cj(cara, a0 + 0.12, a1 - 0.12, 0.55, 0.76, 0, 0.065, 'liso', 0xb9dcdc);
    const m = (a0 + a1) / 2;
    cj(cara, m - 0.13, m + 0.13, 0.67, 0.8, 0, 0.075, 'liso', 0xf0cb3c);
    cj(cara, m - 0.13, m + 0.13, 0.61, 0.67, 0, 0.075, 'liso', 0x2c4f9c);
    cj(cara, m - 0.13, m + 0.13, 0.55, 0.61, 0, 0.075, 'liso', 0xc23a3a);
    cj(cara, a0 + 0.15, a0 + 0.35, 0.56, 0.75, 0, 0.075, 'liso', TEALM);
    cj(cara, a1 - 0.35, a1 - 0.15, 0.56, 0.75, 0, 0.075, 'liso', TEALM);
  };
  const retro = (cara, a0, a1) => {
    const m = (a0 + a1) / 2;
    cj(cara, a0 + 0.15, a1 - 0.2, 2.17, 2.4, 0, 0.1, 'liso', 0x7a35b5);
    cj(cara, a0, a1, 1.55, 2.17, 0, 0.1, 'liso', 0x2a1850);
    cj(cara, m - 0.5, m + 0.55, 1.28, 1.55, 0, 0.1, 'liso', 0x2a1850);
    aviso(cara, a0 + 0.2, a1 - 0.25, 2.19, 2.38, pl(cara, 0.115), 'ÚLTIMOS DÍAS DE...', {fondo: 0x7a35b5, tinta: 0xf0d8ff});
    aviso(cara, a0 + 0.04, a1 - 0.04, 1.87, 2.15, pl(cara, 0.115), 'PRECIOS', {fondo: 0x2a1850, tinta: 0x9ff0ee});
    aviso(cara, a0 + 0.1, a1 - 0.1, 1.57, 1.86, pl(cara, 0.115), 'RETRO', {fondo: 0x2a1850, tinta: 0xa65cf0});
    aviso(cara, m - 0.45, m + 0.5, 1.3, 1.55, pl(cara, 0.115), '2024', {fondo: 0x2a1850, tinta: 0x7fe3ea});
  };
  // framed first-floor poster + spotlight above it
  const cartel = (cara, a0, a1, col) => {
    cj(cara, a0, a1, 3.95, 5.84, 0, 0.05, 'metal', TEALM);
    pano(cara, a0 + 0.08, a1 - 0.08, 4.03, 5.76, pl(cara, 0.06), 'liso', col);
    const m = (a0 + a1) / 2;
    cj(cara, m - 0.03, m + 0.03, 5.98, 6.03, 0.06, 0.3, 'metal', 0x2b2b2b);
    cj(cara, m - 0.12, m + 0.12, 5.93, 6.05, 0.26, 0.36, 'metal', 0x2b2b2b);
  };
  const logoCartel = (cara, a0, a1) => {
    cartel(cara, a0, a1, PANEL);
    const L = a1 - a0;
    luna(cara, a0 + 0.19 * L, 4.9, 0.37, 0.08, AMAR);
    aviso(cara, a0 + 0.2 * L, a0 + 0.56 * L, 5.08, 5.22, pl(cara, 0.073), 'COLCHONES', {fondo: PANEL, tinta: 0xa6c46a});
    aviso(cara, a0 + 0.23 * L, a0 + 0.93 * L, 4.72, 5.07, pl(cara, 0.072), 'DORMILUNA', {fondo: PANEL, tinta: 0xf4f6f4});
    aviso(cara, a0 + 0.38 * L, a0 + 0.82 * L, 4.55, 4.7, pl(cara, 0.072), '¡Calidad como ninguna!', {fondo: PANEL, tinta: 0xe2eef2});
  };
  // simplified person on a poster
  const persona = (cara, a, y, h, piel, ropa) => {
    const d = 0.075;
    const w = h * 0.24;
    pano(cara, a - w, a + w, y, y + h * 0.58, pl(cara, d), 'liso', ropa);
    pano(cara, a - w * 0.5, a + w * 0.5, y + h * 0.58, y + h * 0.88, pl(cara, d + 0.004), 'liso', piel);
    pano(cara, a - w * 0.58, a + w * 0.58, y + h * 0.84, y + h, pl(cara, d + 0.008), 'liso', 0x2a1d18);
  };
  const camion = (cara, a0, y0, s) => {
    const q = (x0, x1, h0, h1, c, d) =>
      pano(cara, a0 + x0 * s, a0 + x1 * s, y0 + h0 * s, y0 + h1 * s, pl(cara, d), 'liso', c);
    q(0.62, 1.75, 0.25, 1.0, 0x3f9a57, 0.074);
    q(0.62, 1.75, 0.92, 1.0, 0xe6ebe6, 0.079);
    q(0, 0.62, 0.15, 0.95, 0xe4e8ea, 0.076);
    q(0.06, 0.44, 0.52, 0.82, 0x2b3a44, 0.081);
    q(0.06, 0.44, 0.2, 0.42, 0x565d62, 0.081);
    q(0.42, 0.62, 0.02, 0.24, 0x202224, 0.085);
    q(1.15, 1.35, 0.02, 0.24, 0x202224, 0.085);
    q(1.42, 1.62, 0.02, 0.24, 0x202224, 0.085);
  };

  // ---------- main facade: ground floor ----------
  for (const [a0, a1] of [[0, 0.3], [3.12, 3.48], [6.5, 6.8], [9.98, 10.33]])
    cj('frente', a0, a1, 0, 2.85, 0, 0.1, 'liso', BLANCO);
  reja('frente', 0.34, 3.08, 0.45, 2.75);
  franja('frente', 0.34, 3.08);
  reja('frente', 3.52, 6.46, 0.45, 2.75);
  reja('frente', 8.38, 9.94, 0.45, 2.75);
  reja('frente', 10.37, 13.46, 0.45, 2.75);
  franja('frente', 10.37, 13.46);
  retro('frente', 11.1, 12.7);
  // notices beside the door
  cj('frente', 8.5, 8.72, 2.1, 2.32, 0, 0.07, 'liso', 0x2f6fb0);
  cj('frente', 8.76, 8.98, 2.1, 2.32, 0, 0.07, 'liso', 0xe6d65a);
  cj('frente', 8.6, 8.88, 1.45, 1.95, 0, 0.07, 'liso', 0xbfe0d2);

  // entrance door with diamond grille
  ventana('frente', 7.08, 8.32, 0.04, 2.72, 0, {vidrio: 0x2e3a3e, marco: TEALM, grosor: 0.12, saliente: 0.1});
  cj('frente', 7.08, 8.32, 0, 0.06, 0, 0.14, 'concreto', 0x9a9890);
  cj('frente', 7.2, 8.2, 1.15, 1.27, 0, 0.09, 'metal', TEALM);
  cj('frente', 7.2, 8.2, 2.42, 2.5, 0, 0.09, 'metal', TEALM);
  cj('frente', 8.08, 8.14, 1.3, 1.5, 0, 0.13, 'metal', 0xc8c8c0);
  for (const [y0, y1, ny] of [[0.16, 1.15, 4], [1.27, 2.42, 5]]) {
    rejilla(7.2, 8.2, y0, y1, 4, ny, (a0, a1, b0, b1) => {
      const e = 0.014, z = -0.06;
      cuad([a0 - e, b0, z], [a0 + e, b0, z], [a1 + e, b1, z], [a1 - e, b1, z], 'liso', REJA);
      cuad([a1 - e, b0, z], [a1 + e, b0, z], [a0 + e, b1, z], [a0 - e, b1, z], 'liso', REJA);
    }, {margenX: 0, margenY: 0});
  }

  // ---------- projecting fascia wrapping the corner ----------
  caja(0.5, 14.05, 2.82, 3.92, -0.35, 0, 'liso', TEAL);
  caja(W, 14.05, 2.82, 3.92, 0, 12.4, 'liso', TEAL);
  caja(0.5, 14.07, 3.92, 3.96, -0.37, 0, 'metal', 0x4b7f8c);
  caja(W, 14.07, 3.92, 3.96, 0, 12.4, 'metal', 0x4b7f8c);
  const logoFascia = (cara, a, d) => {
    luna(cara, a + 0.45, 3.37, 0.48, d + 0.025, NARA);
    aviso(cara, a + 0.42, a + 1.95, 3.66, 3.82, pl(cara, d + 0.017), 'COLCHONES', {fondo: TEAL, tinta: 0xb9cf7a});
    aviso(cara, a + 0.5, a + 3.4, 3.18, 3.64, pl(cara, d + 0.015), 'DORMILUNA', {fondo: TEAL, tinta: 0xffffff});
    aviso(cara, a + 1.05, a + 2.85, 2.94, 3.15, pl(cara, d + 0.015), '¡Calidad como ninguna!', {fondo: TEAL, tinta: 0xeaf4f6});
  };
  logoFascia('frente', 5.95, 0.35);
  aviso('frente', 11.05, 13.15, 3.2, 3.48, -0.365, 'PUNTO DE FABRICA', {fondo: TEAL, tinta: 0xf2f6f6});
  logoFascia('der', 0.9, 0.3);
  aviso('der', 8.7, 11.4, 3.2, 3.48, W + 0.315, 'PUNTO DE FABRICA', {fondo: TEAL, tinta: 0xf2f6f6});

  // ---------- main facade: first-floor posters ----------
  cartel('frente', 0.12, 3.1, PANEL);
  aviso('frente', 0.35, 1.75, 5.05, 5.45, -0.072, 'Dormi', {fondo: PANEL, tinta: 0xdff1f6});
  aviso('frente', 0.35, 1.75, 4.65, 5.05, -0.072, 'crédito', {fondo: PANEL, tinta: 0xdff1f6});
  pano('frente', 1.95, 2.8, 4.8, 5.35, -0.072, 'liso', 0xcfe6ee);
  pano('frente', 1.99, 2.76, 4.84, 5.31, -0.077, 'liso', PANEL);
  pano('frente', 1.99, 2.76, 5.1, 5.19, -0.082, 'liso', 0xcfe6ee);
  aviso('frente', 0.3, 2.95, 4.32, 4.5, -0.072, 'COLCHONES DORMILUNA, LA OPCIÓN', {fondo: PANEL, tinta: 0xffffff});
  aviso('frente', 0.3, 2.95, 4.12, 4.3, -0.072, 'DE COMPRAR CON DORMI CRÉDITO', {fondo: PANEL, tinta: 0xffffff});

  cartel('frente', 3.5, 6.48, 0xc9d4d6);
  pano('frente', 3.58, 4.95, 4.03, 5.76, -0.066, 'liso', 0xe3dc4a);
  aviso('frente', 4.02, 4.5, 5.25, 5.68, -0.074, '$', {fondo: 0x2f8f6a, tinta: 0xf3ec62});
  aviso('frente', 3.63, 4.9, 4.9, 5.2, -0.074, 'PRECIOS', {fondo: 0xe3dc4a, tinta: 0x1d6f8e});
  aviso('frente', 3.63, 4.9, 4.6, 4.9, -0.074, 'REALES,', {fondo: 0xe3dc4a, tinta: 0x1d6f8e});
  aviso('frente', 3.63, 4.9, 4.34, 4.54, -0.074, 'DESCUENTOS', {fondo: 0x2386ab, tinta: 0xf3ec62});
  aviso('frente', 3.63, 4.9, 4.12, 4.32, -0.074, 'REALES.', {fondo: 0x2386ab, tinta: 0xf3ec62});
  persona('frente', 5.3, 4.4, 1.15, 0xb67a58, 0xe8e6e0);
  persona('frente', 5.95, 4.4, 1.28, 0xa56a4a, 0x4a5a68);
  persona('frente', 5.6, 4.05, 0.95, 0xb67a58, 0x3f86b8);
  persona('frente', 6.12, 4.05, 0.85, 0xb67a58, 0xe8bd3c);

  cartel('frente', 6.98, 10.0, 0x9fc4d2);
  camion('frente', 7.12, 4.48, 1.0);
  persona('frente', 9.05, 4.42, 1.2, 0xb98060, 0xa8564e);
  persona('frente', 9.5, 4.42, 1.0, 0xc08a68, 0x8f4a52);
  pano('frente', 7.06, 9.92, 4.03, 4.42, -0.09, 'liso', 0x3a9cb4);
  aviso('frente', 7.35, 8.5, 4.23, 4.41, -0.1, 'ENTREGA', {fondo: 0x3a9cb4, tinta: 0xffffff});
  aviso('frente', 7.12, 8.6, 4.05, 4.22, -0.1, 'INMEDIATA O EN', {fondo: 0x3a9cb4, tinta: 0xffffff});
  aviso('frente', 8.68, 9.88, 4.08, 4.38, -0.1, '24 HRS', {fondo: 0xe9f1f2, tinta: 0x1f7f9c});

  logoCartel('frente', 10.35, 13.44);

  // ---------- main facade: top floor ----------
  const V3 = {vidrio: 0x66767c, marco: 0x3f7470, grosor: 0.07, saliente: 0.06};
  ventana('frente', 7.65, 8.6, 6.88, 8.17, 0, {...V3, nx: 2});
  ventana('frente', 10.95, 13.47, 6.88, 8.17, 0, {...V3, nx: 4});
  cj('frente', 7.6, 8.65, 6.82, 6.88, 0, 0.08, 'concreto', 0x8c6a5c);
  cj('frente', 10.9, 13.48, 6.82, 6.88, 0, 0.08, 'concreto', 0x8c6a5c);

  // ---------- side street facade ----------
  for (const [a0, a1] of [[3.75, 4.1], [8.72, 9.05], [12.35, 12.6]])
    cj('der', a0, a1, 0, 2.85, 0, 0.1, 'liso', BLANCO);
  reja('der', 0.32, 3.7, 0.45, 2.75);
  franja('der', 0.32, 3.7);
  retro('der', 1.15, 2.85);
  reja('der', 4.15, 8.67, 0.45, 2.75);
  franja('der', 4.15, 8.67);
  // teal corrugated garage door
  cj('der', 9.05, 12.35, 0, 2.82, 0, 0.04, 'metal', 0x2f9a9c);
  for (let i = 0; i < 16; i++) {
    const a = 9.12 + i * 0.2;
    cj('der', a, a + 0.09, 0.03, 2.8, 0.04, 0.075, 'metal', 0x3aa9a9);
  }
  logoCartel('der', 0.32, 3.05);
  cartel('der', 4.05, 6.7, 0x9fc4d2);
  camion('der', 4.18, 4.5, 0.85);
  persona('der', 5.85, 4.42, 1.2, 0xb98060, 0xa8564e);
  persona('der', 6.28, 4.42, 1.0, 0xc08a68, 0x8f4a52);
  pano('der', 4.13, 6.62, 4.03, 4.42, W + 0.09, 'liso', 0x3a9cb4);
  aviso('der', 4.2, 5.45, 4.1, 4.36, W + 0.1, 'ENTREGA EN', {fondo: 0x3a9cb4, tinta: 0xffffff});
  aviso('der', 5.5, 6.58, 4.08, 4.38, W + 0.1, '24 HRS', {fondo: 0xe9f1f2, tinta: 0x1f7f9c});
  for (const [a0, a1, n] of [[7.3, 9.7, 3], [10.2, 12.15, 2]]) {
    ventana('der', a0, a1, 4.5, 5.84, W, {...V3, nx: n});
    cj('der', a0 - 0.05, a1 + 0.05, 4.44, 4.5, 0, 0.08, 'concreto', 0x8c6a5c);
  }
  for (const [a0, a1, n] of [[0.32, 3.0, 3], [4.05, 6.7, 3], [7.3, 9.7, 3], [10.2, 12.15, 2]]) {
    ventana('der', a0, a1, 6.88, 8.17, W, {...V3, nx: n});
    cj('der', a0, a1 + 0.05, 6.82, 6.88, 0, 0.08, 'concreto', 0x8c6a5c);
  }

  // ---------- back and terrace side (inferred) ----------
  caja(0.05, W, 5.88, 6.2, D, D + 0.04, 'liso', BLANCO);
  caja(X3, W, 8.2, 8.45, D, D + 0.04, 'liso', BLANCO);
  for (const [a0, a1] of [[7.7, 9.6], [10.9, 12.8]]) {
    ventana('fondo', a0, a1, 6.95, 8.1, D, {...V3, nx: 2});
    ventana('fondo', a0, a1, 4.4, 5.6, D, {...V3, nx: 2});
  }
  ventana('fondo', 1.6, 3.2, 4.4, 5.6, D, {...V3, nx: 2});
  caja(X3 - 0.04, X3, 8.2, 8.45, 0, D, 'liso', BLANCO);
  ventana('izq', 2.2, 4.4, 7.0, 8.1, X3, {...V3, nx: 3});
  ventana('izq', 8.2, 10.4, 7.0, 8.1, X3, {...V3, nx: 3});
  caja(X3 - 0.05, X3, 6.2, 8.15, 5.8, 6.7, 'metal', TEALM); // terrace door
}

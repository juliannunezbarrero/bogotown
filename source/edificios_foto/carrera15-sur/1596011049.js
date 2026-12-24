export const medidas = { ancho: 15.2, fondo: 27.6, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6cbb2, CREMA2 = 0xc9bda3, BLANCO = 0xe4e0d6, MARRON = 0x3f2b24;
  const NEGRO = 0x1b1b1d, VID = 0x4a5254, CORT = 0x9a9682, GRIS = 0x85827b;
  const H0 = 3.3, HT = 12.6, HP = 13.1, XD = 15.1;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Massing (follows the lot, with its two light wells) ----------
  caja(0, XD, 0, H0, 1.6, 11.9, 'concreto', CREMA2);
  caja(0, XD, H0, HT, 0.3, 11.9, 'concreto', CREMA);
  caja(7.05, XD, 0, HT, 11.9, 13.0, 'concreto', CREMA);
  caja(7.05, 12.2, 0, HT, 13.0, 16.15, 'concreto', CREMA);
  caja(7.05, XD, 0, HT, 16.15, 17.35, 'concreto', CREMA);
  caja(0, XD, 0, HT, 17.35, 27.55, 'concreto', CREMA);
  // projecting right-hand body
  caja(5.9, 14.6, H0, HT, -0.45, 0.3, 'liso', MARRON);
  soffit(0, XD, 0, 1.6, H0 - 0.005, 0xb9b09c);
  soffit(5.9, 14.6, -0.75, 0, H0 - 0.005, 0xb9b09c);

  // ---------- Roof ----------
  const R = HT + 0.02;
  techo(0, XD, 0.3, 11.9, R, 'concreto', GRIS);
  techo(5.9, 14.6, -0.45, 0.3, R, 'concreto', GRIS);
  techo(7.05, XD, 11.9, 13.0, R, 'concreto', GRIS);
  techo(7.05, 12.2, 13.0, 16.15, R, 'concreto', GRIS);
  techo(7.05, XD, 16.15, 17.35, R, 'concreto', GRIS);
  techo(0, XD, 17.35, 27.55, R, 'concreto', GRIS);
  const par = [
    [0, 0.2, 0.3, 11.9], [14.9, XD, 0.3, 13.0],
    [0.2, 7.05, 11.7, 11.9], [7.05, 7.25, 11.7, 17.55],
    [12.2, 14.9, 12.8, 13.0], [12.0, 12.2, 12.8, 16.35],
    [12.2, 14.9, 16.15, 16.35], [14.9, XD, 16.15, 27.55],
    [0.2, 7.05, 17.35, 17.55], [0, 0.2, 17.35, 27.55],
    [0.2, 14.9, 27.35, 27.55]
  ];
  for (const q of par) caja(q[0], q[1], HT, HP, q[2], q[3], 'concreto', CREMA2);

  // ---------- Front: left pier with slits and right end strip ----------
  caja(0, 2.2, H0, HP, 0, 0.3, 'concreto', CREMA);
  caja(14.6, XD, H0, HP, 0, 0.3, 'concreto', CREMA);

  // Cream spandrel bands: straight left part, oblique step, projecting right part
  const bandas = [[H0, 4.9], [6.5, 7.9], [9.5, 10.9], [12.4, HP]];
  bandas.forEach((b, i) => {
    const y0 = b[0], y1 = b[1];
    const c = i === 0 ? 0xdcd2bb : CREMA;
    caja(2.2, 5.2, y0, y1, 0, 0.3, 'concreto', c);
    caja(5.9, 14.6, y0, y1, -0.75, -0.45, 'concreto', c);
    cuad([5.2, y0, 0], [5.9, y0, -0.75], [5.9, y1, -0.75], [5.2, y1, 0], 'concreto', c);
    cuad([5.2, y1, 0], [5.9, y1, -0.75], [5.9, y1, 0.3], [5.2, y1, 0.3], 'concreto', c);
    cuad([5.2, y0, 0], [5.9, y0, -0.75], [5.9, y0, 0.3], [5.2, y0, 0.3], 'concreto', CREMA2);
    if (i > 0) {
      soffit(2.2, 5.2, 0, 0.3, y0 - 0.005, CREMA2);
      soffit(5.9, 14.6, -0.75, -0.45, y0 - 0.005, CREMA2);
    }
    if (i < 3) {
      // dark sill line
      caja(2.2, 5.2, y1, y1 + 0.06, -0.04, 0.3, 'liso', MARRON);
      caja(5.9, 14.6, y1, y1 + 0.06, -0.8, -0.45, 'liso', MARRON);
      cuad([5.2, y1, -0.04], [5.9, y1, -0.8], [5.9, y1 + 0.06, -0.8], [5.2, y1 + 0.06, -0.04], 'liso', MARRON);
    } else {
      cuad([5.2, HT, 0.3], [5.9, HT, 0.3], [5.9, HP, 0.3], [5.2, HP, 0.3], 'concreto', CREMA2);
    }
  });

  // Window strips, 4 + 4 + 4 panes on every upper floor
  const pisos = [[4.96, 6.5], [7.96, 9.5], [10.96, 12.4]];
  pisos.forEach((f, k) => {
    const y0 = f[0], y1 = f[1];
    pano('frente', 2.2, 5.2, y0, y1, 0.28, 'liso', MARRON);
    cuad([5.2, y0, 0.28], [5.9, y0, -0.45], [5.9, y1, -0.45], [5.2, y1, 0.28], 'liso', MARRON);
    rejilla(2.25, 5.2, y0, y1, 4, 1, (a0, a1, b0, b1, i) => {
      const v = k === 0 ? 0x8b918e : ((i + k) % 4 === 3 ? CORT : VID);
      ventana('frente', a0, a1, b0, b1, 0.27, {vidrio: v, marco: MARRON, grosor: 0.06});
    }, {margenX: 0.02, margenY: 0.02});
    rejilla(6.0, 10.15, y0, y1, 4, 1, (a0, a1, b0, b1, i) => {
      const v = k === 0 ? CORT : ((i + k) % 3 === 0 ? 0x7f8078 : VID);
      ventana('frente', a0, a1, b0, b1, -0.46, {vidrio: v, marco: MARRON, grosor: 0.06});
    }, {margenX: 0.02, margenY: 0.02});
    rejilla(10.6, 14.5, y0, y1, 4, 1, (a0, a1, b0, b1, i) => {
      const v = k > 0 && i < 2 ? 0xa9aaa2 : 0x514b45;
      ventana('frente', a0, a1, b0, b1, -0.46, {vidrio: v, marco: MARRON, grosor: 0.06});
    }, {margenX: 0.02, margenY: 0.02});
    // brown pier between the two right-hand groups
    caja(10.2, 10.55, y0, y1, -0.58, -0.45, 'liso', 0x4a332a);
    // slit window in the left pier
    ventana('frente', 0.8, 1.18, y0, y1, 0, {vidrio: 0x39332f, marco: MARRON, grosor: 0.06});
  });
  aviso('frente', 4.0, 4.8, 3.42, 3.66, -0.02, '78-48', {fondo: 0xdcd2bb, tinta: 0x2a2624});

  // ---------- Ground floor: garage gate ----------
  caja(0, 0.4, 0, H0, 0, 1.6, 'concreto', CREMA2);
  caja(0.4, 2.6, 2.75, H0, 0.1, 1.6, 'concreto', CREMA2);
  soffit(0.4, 2.6, 0.1, 1.6, 2.745, 0x8f8878);
  aviso('frente', 1.3, 1.65, 2.85, 3.18, 0.08, 'P', {fondo: 0x2a2a2a, tinta: 0xf0ead8});
  pano('frente', 0.4, 2.6, 0, 2.75, 1.58, 'liso', 0x3a342c);
  const AM = 0xd9c98f;
  for (let i = 0; i < 16; i++) {
    const x = 0.42 + i * 0.141;
    caja(x, x + 0.045, 0, 2.75, 0.75, 0.8, 'metal', AM);
  }
  for (const y of [0.1, 1.2, 2.6]) caja(0.4, 2.6, y, y + 0.08, 0.8, 0.84, 'metal', AM);
  caja(2.6, 2.95, 0, H0, 0, 1.6, 'concreto', 0xb5aa94);

  // ---------- Residential entrance with white canopy ----------
  pano('frente', 2.95, 5.45, 0, H0, 1.58, 'concreto', 0xb8ab8e);
  caja(3.45, 4.85, 0, 2.45, 1.48, 1.6, 'liso', 0xd3c391);
  rejilla(3.5, 4.8, 0.08, 2.38, 2, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, 1.47, {vidrio: 0x8f8a6c, marco: 0xd9c98f, nx: 4, ny: 1});
  }, {margenX: 0.03, margenY: 0.02});
  caja(2.75, 5.75, 2.9, 3.12, -0.85, 1.6, 'liso', 0xefece2);
  soffit(2.75, 5.75, -0.85, 1.6, 2.895, 0xd5d0c3);
  caja(5.45, 5.85, 0, H0, 0, 1.6, 'concreto', 0xb5aa94);
  // brick planter against the pillar
  caja(4.6, 5.85, 0, 0.42, -0.95, 0.02, 'ladrillo', 0x9a5c43);
  techo(4.7, 5.75, -0.85, -0.08, 0.43, 'concreto', 0xa4745c);

  // ---------- Cigarreria: open front, counter, dark back ----------
  pano('frente', 5.85, 10.15, 0, H0, 1.57, 'liso', 0x2c2724);
  rejilla(6.0, 8.8, 1.35, 2.6, 4, 3, (a0, a1, b0, b1, i, j) => {
    pano('frente', a0, a1, b0, b1, 1.54, 'liso', [0x9c5a34, 0xb59b4c, 0x6d7d74, 0x8d3f38][(i + j * 3) % 4]);
  }, {margenX: 0.05, margenY: 0.06});
  caja(6.0, 8.7, 0, 0.5, 0.75, 1.6, 'liso', 0xd8d8d4);
  caja(6.0, 8.7, 0.5, 1.2, 0.95, 1.6, 'vidrio', 0x9fb0b0);
  inclinado(6.0, 8.7, 0.5, 0.75, 1.2, 0.95, 'vidrio', 0xa9babb);
  caja(6.0, 8.7, 1.2, 1.26, 0.9, 1.6, 'metal', 0xc8c8c4);
  ventana('frente', 8.95, 10.0, 0.05, 2.6, 1.55, {vidrio: 0x3c4244, marco: 0x26221f, nx: 2});
  caja(5.85, 10.15, 2.72, H0, -0.35, 0.1, 'liso', 0x241f1d);
  soffit(5.85, 10.15, -0.35, 0.1, 2.715, 0x241f1d);
  aviso('frente', 5.95, 10.05, 2.8, 3.22, -0.37, 'CIGARRERIA LAGO BAR', {fondo: 0x241f1d, tinta: 0xb98a5a});

  // ---------- American System shop ----------
  caja(10.15, 10.4, 0, H0, 0, 1.6, 'liso', NEGRO);
  caja(14.65, XD, 0, H0, 0, 1.6, 'liso', NEGRO);
  caja(10.4, 14.65, 0, 0.18, 0.4, 1.6, 'concreto', 0x8d8a84);
  caja(10.4, 14.65, 2.65, H0, 0.4, 1.6, 'liso', NEGRO);
  pano('frente', 10.4, 14.65, 0.18, 2.65, 1.56, 'liso', 0x5a5c5c);
  ventana('frente', 10.95, 12.0, 0.18, 2.65, 0.5, {vidrio: 0x5d6c6e, marco: 0xa9acac, grosor: 0.05});
  ventana('frente', 12.0, 14.1, 0.18, 2.65, 0.5, {vidrio: 0x6b7a7b, marco: 0xa9acac, grosor: 0.05, nx: 2});
  caja(10.4, 10.95, 0.18, 2.65, 0.3, 1.6, 'liso', 0x232326);
  caja(14.1, 14.65, 0.18, 2.65, 0.3, 1.6, 'liso', 0x232326);
  // pale streaks on the black side panels
  for (let i = 0; i < 4; i++) {
    const y = 0.35 + i * 0.55;
    cuad([10.45, y, 0.28], [10.52, y, 0.28], [10.9, y + 0.5, 0.28], [10.83, y + 0.5, 0.28], 'liso', 0x8c8c8e);
    cuad([14.6, y, 0.28], [14.53, y, 0.28], [14.15, y + 0.5, 0.28], [14.22, y + 0.5, 0.28], 'liso', 0x8c8c8e);
  }
  aviso('frente', 11.1, 11.85, 2.3, 2.53, 0.42, '78-40', {fondo: 0x2b2b2b, tinta: 0xe0673a});
  aviso('frente', 12.15, 12.9, 1.45, 2.1, 0.42, 'OUTLET', {fondo: 0xf0eeea, tinta: 0xb8322e});
  aviso('frente', 13.3, 13.95, 1.55, 2.05, 0.42, 'OFERTA', {fondo: 0xc9584e, tinta: 0xffffff});
  aviso('frente', 14.7, 15.05, 0.5, 2.0, -0.02, 'A', {fondo: 0xb8433c, tinta: 0xffffff});
  caja(10.15, XD, 2.7, H0, -0.5, 0.4, 'liso', NEGRO);
  soffit(10.15, XD, -0.5, 0.4, 2.695, NEGRO);
  aviso('frente', 10.25, 11.05, 2.88, 3.12, -0.52, 'OUTLET', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 11.25, 14.05, 2.78, 3.24, -0.52, 'AMERICAN SYSTEM', {fondo: NEGRO, tinta: 0xf2f2f2});
  aviso('frente', 14.2, 15.0, 2.88, 3.12, -0.52, 'OUTLET', {fondo: NEGRO, tinta: 0xf2f2f2});
  // small slanted logo mark
  cuad([11.12, 2.86, -0.53], [11.34, 2.86, -0.53], [11.4, 2.94, -0.53], [11.18, 2.94, -0.53], 'liso', 0xf2f2f2);
  cuad([11.12, 3.0, -0.53], [11.2, 3.0, -0.53], [11.4, 3.16, -0.53], [11.32, 3.16, -0.53], 'liso', 0xf2f2f2);

  // ---------- Back facade ----------
  pisos.forEach((f) => {
    rejilla(0.7, 14.4, f[0], f[1], 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 27.55, {vidrio: VID, marco: MARRON, nx: 3});
    }, {margenX: 0.3, margenY: 0.03});
    // light wells
    ventana('fondo', 1.2, 3.2, f[0], f[1], 11.9, {vidrio: VID, marco: MARRON, nx: 2});
    ventana('fondo', 4.0, 6.0, f[0], f[1], 11.9, {vidrio: VID, marco: MARRON, nx: 2});
    ventana('frente', 1.2, 3.2, f[0], f[1], 17.35, {vidrio: VID, marco: MARRON, nx: 2});
    ventana('frente', 4.0, 6.0, f[0], f[1], 17.35, {vidrio: VID, marco: MARRON, nx: 2});
    ventana('izq', 13.6, 15.4, f[0], f[1], 7.05, {vidrio: CORT, marco: MARRON, nx: 2});
    ventana('der', 13.8, 15.3, f[0], f[1], 12.2, {vidrio: CORT, marco: MARRON, nx: 2});
  });
  for (const y of [H0, 6.6, 9.6]) caja(0, XD, y, y + 0.12, 27.5, 27.6, 'concreto', CREMA2);
  ventana('fondo', 1.5, 4.5, 1.0, 2.5, 27.55, {vidrio: VID, marco: MARRON, nx: 3});
  ventana('fondo', 9.5, 13.5, 1.0, 2.5, 27.55, {vidrio: VID, marco: MARRON, nx: 4});
  pano('fondo', 6.4, 7.5, 0, 2.3, 27.57, 'metal', 0x5b4a40);

  // Rooftop hatch, below the parapet line so it stays hidden from the street
  caja(8.5, 10.0, HT, 13.05, 13.6, 15.2, 'concreto', BLANCO);
}

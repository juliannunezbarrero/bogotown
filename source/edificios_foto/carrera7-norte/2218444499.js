export const medidas = { ancho: 8.8, fondo: 28.9, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8d93, GRISOSC = 0x5d5f64, AMAR = 0xe0d23c, CREMA = 0xe3cf6a;
  const LAD = 0xb27a5c, LADR = 0xa0583f, NEGRO = 0x1d1d20, VID = 0x3a444c, LOGO = 0xf0c020;
  const SOF = 13.7;
  const niveles = [6.2, 8.8, 11.4];

  // ---------- MASSING ----------
  // front left tower, cantilevered over the ground floor
  caja(0.12, 4.46, 3.6, SOF, 0, 2.9, 'liso', GRIS);
  pano('der', 0, 2.9, 3.6, SOF, 4.48, 'liso', AMAR);
  caja(0.12, 4.4, 0, 3.6, 0.9, 2.9, 'ladrillo', LAD);
  // brick edge trim of the tower
  caja(0.1, 0.24, 3.6, SOF, -0.04, 0.1, 'ladrillo', LADR);
  // brick core with a recessed side entrance
  caja(0.12, 6.3, 0, SOF, 2.9, 10.7, 'ladrillo', LAD);
  caja(6.3, 8.2, 0, SOF, 2.9, 8.3, 'ladrillo', LAD);
  caja(6.3, 8.2, 6.2, SOF, 8.3, 10.7, 'ladrillo', LAD);
  caja(0.12, 8.2, 0, 13.5, 10.7, 28.55, 'ladrillo', LAD);
  // grey cantilevered panel on the right side
  caja(8.2, 8.7, 6.2, SOF, 2.6, 10.7, 'liso', GRIS);
  // grey left party wall
  pano('izq', 0.9, 2.9, 0, 3.6, 0.1, 'liso', GRIS);
  pano('izq', 0.1, 10.7, 3.6, SOF, 0.1, 'liso', GRIS);
  pano('izq', 2.9, 10.7, 0, 3.6, 0.1, 'liso', GRIS);
  pano('izq', 10.7, 28.55, 0, 13.5, 0.1, 'liso', GRIS);

  // ---------- ROOF AND CORNICES ----------
  caja(0.12, 4.46, SOF, 14, 0, 2.9, 'concreto', 0x85837e);
  caja(4.46, 8.7, SOF, 14, 1.6, 2.9, 'liso', GRISOSC);
  caja(0.12, 8.7, SOF, 14, 2.9, 10.7, 'concreto', 0x85837e);
  caja(0.12, 8.2, 13.5, 13.8, 10.7, 28.55, 'concreto', 0x85837e);
  const cornisa = (x0, x1, z0, z1, y) => {
    caja(x0, x1, y, y + 0.28, z0, z1, 'ladrillo', LADR);
    caja(x0, x1, y + 0.28, y + 0.58, z0, z1, 'liso', CREMA);
    caja(x0, x1, y + 0.58, y + 0.8, z0, z1, 'ladrillo', LADR);
  };
  cornisa(0.1, 4.56, -0.1, 0.16, SOF);
  cornisa(4.3, 4.56, 0.16, 1.5, SOF);
  cornisa(4.3, 8.8, 1.5, 1.76, SOF);
  cornisa(8.54, 8.8, 1.76, 10.8, SOF);
  cornisa(8.1, 8.36, 10.8, 28.6, 13.5);
  caja(0.1, 0.3, SOF, 14.5, 0.16, 10.8, 'liso', GRIS);
  caja(0.1, 0.3, 13.5, 14.3, 10.8, 28.6, 'liso', GRIS);
  caja(0.3, 8.1, 13.5, 14.3, 28.4, 28.6, 'ladrillo', LADR);
  caja(0.3, 8.54, 14, 14.5, 10.6, 10.8, 'liso', GRIS);
  // stair head on the roof
  caja(1.2, 4.2, 13.8, 15.5, 14, 18, 'liso', GRIS);
  caja(1.1, 4.3, 15.5, 15.6, 13.9, 18.1, 'concreto', 0x77756f);
  ventana('der', 15, 16, 14.2, 15.2, 4.2, {vidrio: VID, marco: NEGRO});

  // ---------- BALCONIES ----------
  for (const y of niveles) {
    caja(4.46, 8.4, y, y + 0.15, 1.6, 2.9, 'liso', GRISOSC);
    caja(4.48, 8.42, y + 0.02, y + 1.1, 1.55, 1.7, 'liso', AMAR);
    caja(8.27, 8.42, y + 0.02, y + 1.1, 1.7, 2.6, 'liso', AMAR);
    baranda('frente', 4.5, 8.4, y + 1.1, 1.63, {alto: 0.42, color: NEGRO, cada: 0.2});
    baranda('der', 1.65, 2.6, y + 1.1, 8.34, {alto: 0.42, color: NEGRO, cada: 0.2});
    ventana('frente', 5.0, 7.3, y + 0.17, y + 2.2, 2.9, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  }

  // ---------- FRONT GROUND FLOORS ----------
  ventana('frente', 0.45, 2.0, 0.6, 3.0, 0.9, {vidrio: 0x2a2e33, marco: NEGRO, nx: 7, ny: 2});
  ventana('frente', 2.4, 3.95, 0.6, 3.0, 0.9, {vidrio: 0x2a2e33, marco: NEGRO, nx: 7, ny: 2});
  // entrance steps and door
  caja(4.4, 8.2, 0, 0.3, 1.6, 2.9, 'concreto', 0x9a8f86);
  caja(4.4, 8.2, 0.3, 0.6, 1.95, 2.9, 'concreto', 0x9a8f86);
  caja(4.4, 8.2, 0.6, 0.9, 2.3, 2.9, 'concreto', 0x9a8f86);
  ventana('frente', 5.0, 6.9, 0.9, 3.3, 2.9, {vidrio: 0x24282c, marco: NEGRO, nx: 6, ny: 3});
  // window with advertising banner
  ventana('frente', 5.1, 7.0, 3.9, 5.9, 2.9, {vidrio: 0x7fa09a, marco: 0x4a4a48, nx: 2, ny: 1});
  aviso('frente', 5.18, 6.92, 5.1, 5.55, 2.82, 'EL ESPACIO QUE', {fondo: AMAR, tinta: NEGRO});
  aviso('frente', 5.18, 6.92, 4.65, 5.1, 2.82, 'NECESITAS', {fondo: AMAR, tinta: NEGRO});
  cuad([5.18, 4.65, 2.82], [6.92, 4.65, 2.82], [5.18, 4.05, 2.82], [5.18, 4.05, 2.82], 'liso', AMAR);
  aviso('frente', 7.4, 7.85, 3.5, 3.75, 2.87, 'CALLE', {fondo: 0x2f6b50, tinta: 0xffffff});

  // ---------- LOGOS ----------
  const logo = (cara, a, w, top, p, tel, telH) => {
    const s = cara === 'frente' ? -1 : 1;
    const P = (u, y, o) => cara === 'frente' ? [a + u * w, y, p + s * o] : [p + s * o, y, a + u * w];
    const h = w * 0.46, b = top - h;
    const casa = (m, o, c) => {
      const yl = b + h * 0.68 - m, yp = top - m * 1.2;
      cuad(P(m / w, b, o), P(0.5, b, o), P(0.5, yp, o), P(m / w, yl, o), 'liso', c);
      cuad(P(0.5, b, o), P(1 - m / w, b, o), P(1 - m / w, yl, o), P(0.5, yp, o), 'liso', c);
    };
    casa(0, 0.02, NEGRO);
    casa(0.08, 0.035, LOGO);
    aviso(cara, a + w * 0.47, a + w * 0.9, b + h * 0.5, b + h * 0.7, p + s * 0.05, 'OIKOS', {fondo: LOGO, tinta: NEGRO});
    aviso(cara, a + w * 0.05, a + w * 0.95, b + h * 0.04, b + h * 0.5, p + s * 0.05, 'storage', {fondo: LOGO, tinta: NEGRO});
    aviso(cara, a, a + w, b - 0.46, b - 0.04, p + s * 0.03, 'MINIBODEGAS', {fondo: NEGRO, tinta: 0xffffff});
    aviso(cara, a, a + w, b - 0.54 - telH, b - 0.54, p + s * 0.02, tel, {fondo: GRIS, tinta: NEGRO});
    aviso(cara, a, a + w, b - 0.88 - telH, b - 0.6 - telH, p + s * 0.02, 'WWW.OIKOSSTORAGE.COM', {fondo: GRIS, tinta: NEGRO});
  };
  logo('frente', 0.95, 2.9, 13.3, 0, '333 600 4000', 0.65);
  logo('der', 3.2, 2.7, 13.3, 8.7, '6516131', 0.75);

  // front floodlights: wall rail, arms and lamps
  caja(1.4, 4.1, 9.3, 9.36, -0.08, 0, 'metal', 0x3a3a3c);
  for (const x of [1.6, 3.6]) {
    caja(x, x + 0.05, 9.3, 9.35, -0.9, 0, 'metal', 0x3a3a3c);
    caja(x - 0.17, x + 0.22, 9.33, 9.45, -1.1, -0.82, 'metal', NEGRO);
  }
  // side floodlights stay close to the wall, within the lot
  for (const z of [4.4, 6.1]) {
    caja(8.7, 8.76, 9.8, 9.86, z, z + 0.75, 'metal', NEGRO);
    caja(8.7, 8.8, 9.84, 10.02, z + 0.6, z + 0.95, 'metal', NEGRO);
  }

  // ---------- RIGHT SIDE ----------
  ventana('der', 5.6, 6.6, 4.0, 5.7, 8.2, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  aviso('der', 3.5, 5.0, 2.75, 3.15, 8.24, 'INGRESO', {fondo: 0xf0d822, tinta: NEGRO});
  aviso('der', 3.5, 5.0, 2.3, 2.75, 8.24, 'storage →', {fondo: 0xf0d822, tinta: NEGRO});
  aviso('der', 3.5, 5.0, 2.0, 2.3, 8.24, 'OIKOS STORAGE', {fondo: 0xf0d822, tinta: NEGRO});
  // recessed side entrance
  for (let i = 0; i < 5; i++)
    caja(6.3, 8.2 - i * 0.28, i * 0.18, (i + 1) * 0.18, 8.3, 10.7, 'concreto', 0x9a8f86);
  ventana('der', 8.8, 10.2, 0.9, 3.1, 6.3, {vidrio: 0x24282c, marco: NEGRO, nx: 2, ny: 1});
  ventana('der', 8.8, 10.2, 3.9, 5.6, 6.3, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(7.9, 8.2, 0, 6.2, 10.4, 10.7, 'ladrillo', LAD);
  // rear wing: brick piers, slab bands and wide windows
  const zA = 10.7, zB = 28.55, n = 5, paso = (zB - zA) / n;
  for (let i = 0; i <= n; i++) {
    const c = Math.min(zB - 0.25, Math.max(zA + 0.25, zA + i * paso));
    caja(8.2, 8.34, 0, 13.5, c - 0.25, c + 0.25, 'ladrillo', LAD);
  }
  for (const y of [3.45, 6.05, 8.65, 11.25])
    caja(8.2, 8.28, y, y + 0.22, zA, zB, 'ladrillo', LADR);
  const pisos = [[0.7, 2.9], [4.1, 5.8], [6.8, 8.4], [9.4, 11.0], [11.9, 13.3]];
  for (let i = 0; i < n; i++) {
    const a = zA + i * paso + 0.5, b = zA + (i + 1) * paso - 0.5;
    pisos.forEach(([y0, y1]) =>
      ventana('der', a, b, y0, y1, 8.2, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1}));
  }

  // ---------- LEFT SIDE ----------
  for (const y of [9.3, 11.9])
    ventana('izq', 3.0, 4.4, y, y + 1.35, 0.1, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, saliente: 0.04});
  for (const [z, y] of [[5.4, 12.2], [7.4, 9.6], [9.4, 12.2], [9.4, 9.6]])
    ventana('izq', z, z + 0.5, y, y + 0.7, 0.1, {vidrio: VID, marco: NEGRO, saliente: 0.04});

  // ---------- BACK (inferred) ----------
  pisos.forEach(([y0, y1], j) => {
    if (j === 0) return;
    rejilla(0.7, 7.7, y0, y1, 3, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 28.55, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1}),
      {margenX: 0.4, margenY: 0.05});
  });
  ventana('fondo', 3.4, 5.0, 0, 2.4, 28.55, {vidrio: 0x24282c, marco: NEGRO, nx: 2, ny: 1});
}

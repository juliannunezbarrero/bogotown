export const medidas = { ancho: 15.2, fondo: 38.6, alto: 18.4 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeeeec, GRIS = 0x8b8d90, JUNTA = 0x66686b, MURO = 0xc9c7c1;
  const VID = 0x4b545e, VIDTOP = 0x6f8294, PARDO = 0x5e483d, MARCO = 0x777b80;
  const VERDE = 0x1f6b3a, MORADO = 0x4b2a86, AZUL = 0x4a8fd0;
  const ZB = 26;      // back of the tall volume
  const XF = 14.2;    // end of the glazed front, start of the grey pier
  const TOP = 17.0;

  // horizontal face visible from below
  const sof = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- MASSING ----------
  caja(0.1, XF, 4.5, TOP, 0, ZB, 'liso', MURO);
  caja(0.1, 7.5, 0, 4.5, 0.25, ZB, 'liso', MURO);
  caja(7.5, XF, 0, 4.5, 7, ZB, 'liso', MURO);
  caja(XF, 15.2, 0, TOP, -0.12, ZB, 'liso', GRIS);
  caja(0, 1.0, 0, 4.5, -0.1, 0.4, 'liso', GRIS);
  // lower rear volume
  caja(0.9, 14.3, 0, 8.4, ZB, 38.4, 'concreto', 0xbab7b0);
  techo(1.1, 14.1, ZB, 38.2, 8.42, 'concreto', 0x8d8c88);

  // cladding joints on the grey piers
  for (let y = 0.42; y < 16.9; y += 0.42) {
    pano('frente', XF, 15.2, y, y + 0.03, -0.126, 'liso', JUNTA);
    if (y < 4.4) pano('frente', 0, 1.0, y, y + 0.03, -0.106, 'liso', JUNTA);
  }

  // ---------- ROOF ----------
  techo(0.1, 15.2, 0, ZB, TOP + 0.02, 'concreto', 0x8f8e8a);
  caja(0, 15.2, TOP, 17.5, 0, 0.25, 'liso', BLANCO);
  caja(0.1, 0.3, TOP, 17.4, 0.25, ZB, 'liso', MURO);
  caja(15.0, 15.2, TOP, 17.4, 0.25, ZB, 'liso', GRIS);
  caja(0.3, 15.0, TOP, 17.4, ZB - 0.2, ZB, 'liso', MURO);
  caja(9.5, 13, TOP, 18.4, 15, 20, 'concreto', 0xb5b2ab);

  // ---------- LOUVRED CANOPY ----------
  caja(0, 15.2, 17.0, 17.55, -1.45, -1.25, 'liso', BLANCO);
  sof(0, 15.2, -1.45, -1.25, 17.0, 'liso', 0xd4d4d2);
  for (const x of [0, 14.95]) {
    caja(x, x + 0.25, 17.0, 17.5, -1.25, 0, 'liso', BLANCO);
    sof(x, x + 0.25, -1.25, 0, 17.0, 'liso', 0xd4d4d2);
  }
  const NL = 54;
  for (let i = 0; i < NL; i++) {
    const x = 0.36 + i * (14.4 / (NL - 1));
    caja(x, x + 0.09, 17.16, 17.32, -1.25, 0, 'metal', 0xc3c7cb);
    sof(x, x + 0.09, -1.25, 0, 17.16, 'metal', 0xaeb3b8);
  }
  for (const x of [0.4, 3.76, 7.52, 11.3, 14.7]) {
    caja(x - 0.05, x + 0.05, 17.02, 17.16, -1.25, 0, 'metal', 0x3c4046);
    sof(x - 0.05, x + 0.05, -1.25, 0, 17.02, 'metal', 0x3c4046);
    cuad([x, 16.3, 0], [x, 16.45, 0], [x, 17.1, -1.1], [x, 17.02, -1.2], 'metal', 0x3c4046);
  }

  // ---------- UPPER FACADE ----------
  const xs = [0.1, 1.88, 3.76, 5.64, 7.52, 9.4, 11.3, 12.75, XF];
  const pisos = [[7.15, 8.1], [8.5, 10.55], [10.95, 13.0]];
  pisos.forEach(([y0, y1], f) => {
    for (let i = 0; i < 8; i++) {
      const a = xs[i], b = xs[i + 1];
      ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.07});
      if (f === 0) {
        pano('frente', a + 0.05, b - 0.05, y1 - 0.35, y1 - 0.04, -0.045, 'vidrio', PARDO);
      } else if (i >= 1 && i <= 6) {
        // brown inner frame seen behind the curtain wall
        pano('frente', a + 0.04, a + 0.22, y0 + 0.04, y1 - 0.04, -0.045, 'vidrio', PARDO);
        pano('frente', b - 0.22, b - 0.04, y0 + 0.04, y1 - 0.04, -0.045, 'vidrio', PARDO);
        pano('frente', a + 0.22, b - 0.22, y1 - 0.34, y1 - 0.04, -0.045, 'vidrio', PARDO);
        pano('frente', a + 0.22, b - 0.22, y0 + 0.04, y0 + 0.2, -0.045, 'vidrio', PARDO);
        pano('frente', (a + b) / 2 - 0.02, (a + b) / 2 + 0.02, y0 + 0.2, y1 - 0.34, -0.05, 'metal', 0x33373c);
      }
    }
    // glazing turning the left corner
    ventana('izq', 0.05, 2.6, y0, y1, 0.1, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.06, nx: 2});
  });
  // double-height looking top storey
  for (let i = 0; i < 8; i++) {
    ventana('frente', xs[i], xs[i + 1], 13.4, 15.8, 0, {vidrio: VIDTOP, marco: MARCO, grosor: 0.035, saliente: 0.06});
    ventana('frente', xs[i], xs[i + 1], 15.8, 17.0, 0, {vidrio: VIDTOP, marco: MARCO, grosor: 0.035, saliente: 0.06});
  }
  ventana('izq', 0.05, 2.6, 13.4, 16.95, 0.1, {vidrio: VIDTOP, marco: MARCO, grosor: 0.05, saliente: 0.06, nx: 2, ny: 2});

  // white slab bands
  for (const [y0, y1] of [[8.1, 8.5], [10.55, 10.95], [13.0, 13.4]]) {
    caja(0, XF, y0, y1, -0.2, 0, 'liso', BLANCO);
    sof(0, XF, -0.2, 0, y0, 'liso', 0xbdbdbb);
    caja(0, 0.1, y0, y1, 0, 2.7, 'liso', BLANCO);
    for (let i = 1; i < 8; i++)
      pano('frente', xs[i] - 0.01, xs[i] + 0.01, y0, y1, -0.205, 'liso', 0xb4b4b2);
  }

  // ---------- SIGN BANDS ----------
  caja(0, XF, 5.9, 7.15, -0.35, 0, 'liso', 0xf5f6f7);
  sof(0, XF, -0.35, 0, 5.9, 'liso', 0xc4c4c2);
  caja(0, XF, 5.5, 5.9, -0.2, 0, 'liso', 0xd2d3d3);
  for (let i = 1; i < 8; i++)
    pano('frente', xs[i] - 0.01, xs[i] + 0.01, 5.5, 5.9, -0.205, 'liso', 0x9fa0a0);
  aviso('frente', 1.75, 11.9, 6.12, 6.95, -0.36, 'Salud Ocupacional de los Andes', {fondo: 0xf5f6f7, tinta: AZUL});
  // logo at the left
  cuad([0.45, 6.2, -0.36], [0.75, 6.2, -0.36], [1.1, 6.95, -0.36], [0.95, 6.95, -0.36], 'liso', AZUL);
  cuad([1.0, 6.75, -0.362], [1.1, 6.95, -0.362], [1.6, 6.2, -0.362], [1.3, 6.2, -0.362], 'liso', 0x2f6fb4);
  cuad([0.8, 6.2, -0.364], [1.22, 6.2, -0.364], [1.12, 6.42, -0.364], [0.92, 6.42, -0.364], 'liso', 0x7db4e4);
  // grupo altum
  cuad([12.3, 6.65, -0.36], [12.6, 6.65, -0.36], [12.46, 6.92, -0.36], [12.44, 6.92, -0.36], 'liso', 0x2c5c9c);
  aviso('frente', 12.65, 14.0, 6.62, 6.9, -0.36, 'grupo altum', {fondo: 0xf5f6f7, tinta: 0x2b3f63});

  // Cruz Verde
  caja(0, 7.78, 4.5, 5.5, -0.45, 0, 'liso', VERDE);
  sof(0, 7.78, -0.45, 0.25, 4.5, 'liso', 0xb9bab8);
  aviso('frente', 1.5, 5.1, 4.6, 5.4, -0.46, 'Cruz Verde.', {fondo: VERDE, tinta: 0xffffff});
  cuad([5.35, 4.5, -0.46], [6.05, 4.5, -0.46], [6.6, 5.5, -0.46], [5.95, 5.5, -0.46], 'liso', 0xe0b04a);
  cuad([5.95, 4.5, -0.465], [7.78, 4.5, -0.465], [7.78, 5.5, -0.465], [6.5, 5.5, -0.465], 'liso', 0xf4f5f3);
  pano('frente', 6.56, 7.44, 4.87, 5.13, -0.475, 'liso', 0x2c9a4b);
  pano('frente', 6.87, 7.13, 4.56, 5.44, -0.48, 'liso', 0x2c9a4b);

  // Actores
  caja(7.78, XF, 4.5, 5.5, -0.45, 0, 'liso', MORADO);
  sof(7.78, XF, -0.45, 0, 4.5, 'liso', 0xb9bab8);
  aviso('frente', 10.45, 13.1, 4.83, 5.42, -0.46, 'ACTORES', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 10.45, 13.1, 4.6, 4.8, -0.46, 'SOCIEDAD COLOMBIANA DE GESTIÓN', {fondo: MORADO, tinta: 0xffffff});
  // chameleon: body, head, legs and coiled tail
  const O1 = 0xf0b27a, O2 = 0xf7dcc0;
  cuad([9.2, 4.95, -0.46], [10.0, 4.92, -0.46], [9.85, 5.25, -0.46], [9.4, 5.36, -0.46], 'liso', O1);
  cuad([9.85, 4.93, -0.462], [10.32, 5.03, -0.462], [10.2, 5.18, -0.462], [9.8, 5.27, -0.462], 'liso', O2);
  cuad([9.0, 4.72, -0.462], [9.12, 4.72, -0.462], [9.42, 5.2, -0.462], [9.22, 5.12, -0.462], 'liso', O1);
  cuad([9.0, 4.62, -0.464], [9.35, 4.62, -0.464], [9.32, 4.7, -0.464], [9.02, 4.74, -0.464], 'liso', O2);
  cuad([9.28, 4.65, -0.464], [9.36, 4.65, -0.464], [9.32, 4.84, -0.464], [9.24, 4.82, -0.464], 'liso', O2);
  cuad([9.5, 4.78, -0.462], [9.58, 4.78, -0.462], [9.66, 4.96, -0.462], [9.54, 4.96, -0.462], 'liso', O2);
  cuad([9.86, 4.78, -0.464], [9.94, 4.78, -0.464], [9.92, 4.95, -0.464], [9.82, 4.95, -0.464], 'liso', O2);

  // ---------- PHARMACY SHOPFRONT ----------
  const sx = [1.0, 2.62, 4.25, 5.87, 7.5];
  for (let i = 0; i < 4; i++) {
    const a = sx[i], b = sx[i + 1];
    ventana('frente', a, b, 3.75, 4.5, 0.25, {vidrio: 0x5f7568, marco: 0xa9adb0, grosor: 0.05});
    if (i === 2) ventana('frente', a, b, 0.05, 3.75, 0.25, {vidrio: 0x4d5c58, marco: 0xa9adb0, grosor: 0.07, nx: 2});
    else ventana('frente', a, b, 0.12, 3.75, 0.25, {vidrio: 0x5c7466, marco: 0xa9adb0, grosor: 0.05});
  }
  // vinyls and posters on the glass
  pano('frente', 1.15, 2.5, 2.1, 3.3, 0.2, 'vidrio', 0x7da548);
  pano('frente', 2.75, 4.1, 2.1, 3.3, 0.2, 'vidrio', 0x7da548);
  pano('frente', 6.05, 6.7, 0.7, 2.0, 0.2, 'liso', 0x24463c);
  pano('frente', 3.4, 3.95, 0.9, 2.1, 0.2, 'liso', 0x6a4fa8);
  aviso('frente', 4.5, 5.6, 3.3, 3.55, 0.18, 'DROGUERÍA', {fondo: 0x2c9a4b, tinta: 0xffffff});
  // return along the entrance: glass, then brick
  ventana('der', 0.3, 3.4, 0.2, 4.45, 7.5, {vidrio: 0x5c7466, marco: 0xa9adb0, grosor: 0.05, nx: 2});
  pano('der', 0.45, 1.75, 0.5, 3.6, 7.57, 'vidrio', 0x879a7c);
  pano('der', 3.4, 7, 0, 4.5, 7.51, 'ladrillo', 0xa3623f);

  // ---------- MAIN ENTRANCE (recessed stair) ----------
  sof(7.5, XF, 0, 7, 4.49, 'liso', 0xd9d8d4);
  caja(7.5, 10.8, 0, 0.12, 0, 7, 'liso', 0xa3a5a6);
  for (let i = 0; i < 12; i++) {
    const z = 2.2 + i * 0.3, y = 0.12 + (i + 1) * 0.165;
    caja(7.5, 10.8, 0.1, y, z, i === 11 ? 7 : z + 0.3, 'liso', 0x55524f);
    pano('frente', 7.52, 10.78, y - 0.035, y, z - 0.005, 'liso', 0x827e79);
  }
  ventana('frente', 7.6, 10.7, 2.15, 4.4, 7, {vidrio: 0x2f363b, marco: 0x6c6f72, grosor: 0.06, nx: 4});
  // white pier between stair and garage
  caja(10.8, 11.2, 0, 4.5, 0.4, 7, 'liso', 0xe6e5e1);
  pano('izq', 2.0, 6.9, 2.1, 4.3, 10.79, 'liso', 0x9b7552);
  aviso('frente', 10.85, 11.15, 1.9, 2.1, 0.39, 'AVISO', {fondo: 0xc23a32, tinta: 0xffffff});
  pano('frente', 10.9, 11.1, 2.75, 2.85, 0.39, 'liso', 0x33363a);

  // ---------- GARAGE BAY ----------
  caja(11.2, XF, 0, 4.5, 4, 7, 'liso', 0xe6e5e1);
  caja(11.2, XF, 0, 0.06, 0, 4, 'concreto', 0x8b8c8e);
  techo(11.5, 13.9, 0.1, 1.2, 0.07, 'liso', 0x5468a8);
  pano('izq', 0, 4, 0, 4.5, 14.19, 'liso', 0xdddcd8);
  // rolling shutter with louvres
  pano('frente', 11.4, 13.9, 0.06, 2.0, 3.98, 'metal', 0x4a4d50);
  for (let y = 0.2; y < 1.95; y += 0.17)
    pano('frente', 11.4, 13.9, y, y + 0.05, 3.97, 'metal', 0x85888a);
  cuad([11.4, 2.0, 3.98], [13.9, 2.0, 3.98], [13.3, 2.18, 3.98], [12.0, 2.18, 3.98], 'metal', 0x4a4d50);
  ventana('frente', 11.4, 13.9, 2.5, 4.3, 4, {vidrio: 0x30383d, marco: 0x55585b, grosor: 0.06, nx: 2});
  // slanted white fascia under the purple sign
  cuad([10.3, 4.5, -0.05], [12.3, 4.22, -0.05], [12.3, 4.5, -0.05], [10.3, 4.5, -0.05], 'liso', 0xe4e4e2);
  cuad([12.3, 4.22, -0.05], [XF, 3.75, -0.05], [XF, 4.5, -0.05], [12.3, 4.5, -0.05], 'liso', 0xe4e4e2);
  cuad([10.3, 4.5, -0.05], [12.3, 4.22, -0.05], [12.3, 4.22, 0.5], [10.3, 4.5, 0.5], 'liso', 0xc6c6c4);
  cuad([12.3, 4.22, -0.05], [XF, 3.75, -0.05], [XF, 3.75, 0.5], [12.3, 4.22, 0.5], 'liso', 0xc6c6c4);
  baranda('frente', 11.25, 12.3, 0.06, 0.5, {alto: 0.95, color: 0xc4c8cb, cada: 0.26});

  // ---------- SIDES ----------
  // slab lines on the party walls
  for (const y of [4.5, 8.1, 10.55, 13.0]) {
    pano('izq', 2.7, ZB, y, y + 0.3, 0.09, 'liso', 0xb3b1ab);
    pano('der', 0, ZB, y, y + 0.04, 15.2, 'liso', JUNTA);
  }

  // ---------- BACK ----------
  for (const [y0, y1] of [[8.9, 10.4], [11.2, 12.8], [13.8, 15.8]]) {
    rejilla(0.8, 14.4, y0, y1, 6, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  }
  for (const [y0, y1] of [[1.1, 2.9], [5.2, 7.0]]) {
    rejilla(1.4, 13.8, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 38.4, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
}

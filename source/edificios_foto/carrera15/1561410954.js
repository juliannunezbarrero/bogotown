export const medidas = { ancho: 13.7, fondo: 26.2, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.7, D = 26.2;
  const AM = 0xe2b92f, AM2 = 0xc79f24, NEG = 0x24262a, VID = 0x262b31, VID2 = 0x1d2126;
  const MARCO = 0x4a4d51, GRIS = 0x595b60, CLARO = 0xc9c6bd, MAD = 0x4b3a31, CONC = 0x9a9890;
  const G = 0.6;          // glass plane behind the yellow bands
  const XB = 6.5;         // end of the yellow bands / start of curtain wall
  const XC = 12.75;       // start of the right yellow column
  const XE = 8.4;         // start of the entrance recess
  const TOP = 12.5;

  // ---------- main volumes ----------
  caja(0, XE, 0, 3.95, 0.9, D, 'liso', 0x3a3330);
  caja(XE, W, 0, 3.95, 3.2, D, 'liso', 0x55534f);
  caja(0, W, 3.95, 12.0, G, D, 'liso', GRIS);

  // ---------- yellow slab over ground floor ----------
  caja(0, W, 3.15, 3.95, 0, 0.92, 'liso', AM);
  caja(XE, W, 3.15, 3.95, 0.9, 3.25, 'liso', CLARO);
  cuad([0, 3.14, 0], [XE, 3.14, 0], [XE, 3.14, 0.9], [0, 3.14, 0.9], 'liso', 0x6b5a2a);
  cuad([XE, 3.14, 0], [W, 3.14, 0], [W, 3.14, 3.2], [XE, 3.14, 3.2], 'liso', 0xb9b6ad);
  techo(0, W, 0, G, 3.96, 'liso', AM2);

  // ---------- yellow frame ----------
  caja(0, 0.35, 3.95, TOP, 0, G + 0.02, 'liso', AM);
  caja(XC, W, 3.95, TOP, 0, G + 0.02, 'liso', AM);
  caja(XB, XC, 11.75, TOP, 0, G + 0.02, 'liso', AM);
  cuad([XB, 11.74, 0], [XC, 11.74, 0], [XC, 11.74, G], [XB, 11.74, G], 'liso', AM2);
  // projecting horizontal bands on the left half
  const bandas = [[5.95, 7.2], [8.65, 9.85], [11.2, TOP]];
  for (const [b0, b1] of bandas) {
    caja(0.35, XB, b0, b1, 0, G + 0.02, 'liso', AM);
    cuad([0.35, b0 - 0.01, 0], [XB, b0 - 0.01, 0], [XB, b0 - 0.01, G], [0.35, b0 - 0.01, G], 'liso', AM2);
  }
  // fine panel joints on the bands
  for (const [b0, b1] of bandas) {
    for (const x of [2.4, 4.45]) pano('frente', x, x + 0.015, b0, b1, -0.006, 'liso', AM2);
  }

  // ---------- left ribbon windows ----------
  const cintas = [[3.97, 5.94], [7.2, 8.64], [9.85, 11.19]];
  const colsI = [0.35, 0.95, 2.75, 4.55, 5.95, XB];
  for (const [y0, y1] of cintas) {
    pano('frente', 0.35, XB, y0, y1, G - 0.01, 'liso', NEG);
    const yt = y1 - 0.3;
    for (let i = 0; i < colsI.length - 1; i++) {
      const a = colsI[i], b = colsI[i + 1];
      if (b - a < 0.8) {
        ventana('frente', a, b, y0, y1, G - 0.02, {vidrio: VID2, marco: MARCO, grosor: 0.04, saliente: 0.05});
      } else {
        ventana('frente', a, b, y0, yt, G - 0.02, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
        ventana('frente', a, b, yt, y1, G - 0.02, {vidrio: VID2, marco: MARCO, grosor: 0.035, saliente: 0.05});
      }
    }
  }

  // ---------- dark curtain wall on the right ----------
  pano('frente', XB, XC, 3.95, 11.75, G - 0.01, 'liso', NEG);
  const colsD = [XB, 7.0, 8.7, 10.4, 12.1, XC];
  const filas = [
    [3.97, 5.62, 0], [5.62, 5.97, 1], [5.97, 6.75, 2],
    [6.75, 8.3, 0], [8.3, 8.65, 1], [8.65, 9.4, 2],
    [9.4, 10.9, 0], [10.9, 11.25, 1], [11.25, 11.74, 2]
  ];
  for (const [y0, y1, t] of filas) {
    for (let i = 0; i < colsD.length - 1; i++) {
      ventana('frente', colsD[i], colsD[i + 1], y0, y1, G - 0.02, {
        vidrio: t === 0 ? VID : (t === 1 ? 0x30353b : VID2),
        marco: MARCO, grosor: t === 0 ? 0.045 : 0.03, saliente: 0.05
      });
    }
  }
  // stronger vertical mullions
  for (let i = 1; i < colsD.length - 1; i++) {
    caja(colsD[i] - 0.03, colsD[i] + 0.03, 3.95, 11.75, G - 0.11, G, 'metal', 0x5b5e62);
  }
  // tilted-open vents
  for (const [a, b, y] of [[7.1, 8.0, 5.95], [9.5, 10.35, 5.95], [7.2, 8.1, 11.23]]) {
    inclinado(a, b, y - 0.28, G - 0.27, y, G - 0.05, 'vidrio', 0x8b9399);
  }

  // ---------- ground floor: Hornitos shop ----------
  const S = 0.9;
  caja(0, 0.35, 0, 3.15, 0, S + 0.02, 'liso', CLARO);
  caja(0.35, XE, 2.85, 3.15, 0.65, S + 0.02, 'liso', MAD);
  for (let k = 0; k < 3; k++) pano('frente', 0.35, XE, 2.9 + k * 0.08, 2.93 + k * 0.08, 0.64, 'liso', 0x2f2520);
  ventana('frente', 0.35, 1.15, 0.05, 2.85, S - 0.01, {vidrio: 0x3a3a38, marco: 0x2c2826, grosor: 0.06});
  // warm-lit doorway with wooden jambs
  pano('frente', 1.15, 2.6, 0, 2.85, S - 0.01, 'liso', 0x7a5233);
  ventana('frente', 1.25, 2.5, 0.04, 2.45, S - 0.02, {vidrio: 0x6e4c30, marco: 0x3a2a20, grosor: 0.07, nx: 2});
  caja(1.12, 1.24, 0, 2.85, 0.75, S, 'liso', MAD);
  caja(2.5, 2.66, 0, 2.85, 0.75, S, 'liso', MAD);
  // shop window
  caja(2.66, 7.75, 0, 0.4, 0.8, S + 0.02, 'liso', MAD);
  ventana('frente', 2.66, 5.3, 0.4, 2.85, S - 0.01, {vidrio: 0x3b3530, marco: 0x2c2826, grosor: 0.06, nx: 2});
  ventana('frente', 5.3, 7.75, 0.4, 2.85, S - 0.01, {vidrio: 0x34332f, marco: 0x2c2826, grosor: 0.06, nx: 2});
  caja(2.7, 5.3, 0.72, 0.8, 0.76, S, 'liso', 0x9a6a3c);
  pano('frente', 3.05, 3.75, 1.3, 1.85, 0.82, 'liso', 0xd8d3c8);
  // logo
  aviso('frente', 3.0, 5.35, 2.3, 2.78, 0.78, 'HORNITOS', {fondo: 0x332c29, tinta: 0xf4f1ec});
  aviso('frente', 4.1, 5.35, 1.98, 2.3, 0.78, 'Contigo', {fondo: 0x332c29, tinta: 0xe8504a});
  caja(3.0, 5.35, 1.98, 2.78, 0.79, S, 'liso', 0x332c29);
  // brown cabinet and pier by the entrance
  caja(7.75, XE, 0, 3.15, 0.6, S + 0.02, 'liso', 0xb8b3a8);
  caja(7.6, 8.35, 0, 1.6, 0.2, 0.62, 'liso', 0x594238);

  // ---------- recessed entrance on the right ----------
  const E = 3.2;
  pano('izq', S, E, 0, 3.15, XE, 'liso', 0xb8b3a8);
  pano('der', S, E, 0, 3.15, XE + 0.01, 'liso', 0xcfccc4);
  caja(13.25, W, 0, 3.15, 0.35, E + 0.02, 'liso', 0xdedbd2);
  caja(13.2, W, 0, 3.15, 0, 0.37, 'liso', AM);
  // transom row
  rejilla(XE + 0.05, 13.2, 2.4, 3.12, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, E - 0.01, {vidrio: 0x6b6d6b, marco: 0x2b2c2e, grosor: 0.05});
  });
  // glass door
  ventana('frente', XE + 0.1, 10.0, 0.03, 2.4, E - 0.01, {vidrio: 0x2a2e33, marco: 0x1e1f21, grosor: 0.08, nx: 2});
  caja(9.16, 9.2, 0.9, 1.4, E - 0.12, E, 'metal', 0xb0b2b4);
  caja(10.0, 10.2, 0, 2.4, E - 0.12, E + 0.02, 'liso', 0x2b2c2e);
  // dark panelled front with windows
  pano('frente', 10.2, 13.25, 0, 1.0, E - 0.02, 'metal', 0x37383a);
  for (const x of [11.2, 12.2]) pano('frente', x, x + 0.03, 0, 1.0, E - 0.03, 'liso', 0x1f2022);
  ventana('frente', 10.2, 13.2, 1.0, 1.7, E - 0.01, {vidrio: 0x5a5d5c, marco: 0x2b2c2e, grosor: 0.06, nx: 3});
  ventana('frente', 10.2, 13.2, 1.7, 2.4, E - 0.01, {vidrio: 0x4b4f50, marco: 0x2b2c2e, grosor: 0.06, nx: 3});

  // white sign panel over the entrance
  caja(XE, 13.15, 3.17, 3.93, -0.1, 0.02, 'liso', 0xe4e4df);
  aviso('frente', 8.9, 10.7, 3.68, 3.9, -0.115, 'En homenaje al amor', {fondo: 0xe4e4df, tinta: 0x5c6b4c});
  aviso('frente', 9.55, 11.1, 3.22, 3.66, -0.115, 'Olivia', {fondo: 0xe4e4df, tinta: 0x55703a});
  cuad([9.2, 3.42, -0.12], [9.36, 3.28, -0.12], [9.54, 3.46, -0.12], [9.36, 3.6, -0.12], 'liso', 0x9bb03c);
  aviso('frente', 11.6, 12.75, 3.2, 3.46, -0.115, 'La Campiña', {fondo: 0xe4e4df, tinta: 0xa8323a});
  pano('frente', 11.95, 12.08, 3.48, 3.85, -0.115, 'liso', 0xa8323a);
  pano('frente', 12.27, 12.4, 3.48, 3.85, -0.115, 'liso', 0xa8323a);
  pano('frente', 12.08, 12.27, 3.72, 3.85, -0.115, 'liso', 0xc65a50);

  // ---------- side party walls: slab lines and joints ----------
  for (const y of [6.6, 9.25]) {
    pano('der', G + 0.05, D, y, y + 0.05, W - 0.0, 'liso', 0x47494d);
    pano('izq', G + 0.05, D, y, y + 0.05, 0, 'liso', 0x47494d);
  }

  // ---------- back facade ----------
  pano('fondo', 0, W, 0, 12.0, D - 0.0, 'concreto', CONC);
  for (const [y0, y1] of [[4.9, 6.4], [7.6, 9.1], [10.2, 11.5]]) {
    rejilla(0.8, W - 0.8, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, D - 0.08, {vidrio: 0x39424a, marco: 0x6a6c6e, grosor: 0.06, saliente: 0.07, nx: 2});
      pano('fondo', a0, a1, b0, b1, D - 0.005, 'vidrio', 0x39424a);
    }, {margenX: 0.3, margenY: 0});
  }
  pano('fondo', 1.2, 2.3, 0, 2.2, D, 'metal', 0x55585b);

  // ---------- roof ----------
  techo(0.2, W - 0.2, G, D - 0.2, 12.02, 'concreto', 0x85837c);
  caja(0, 0.2, 12.0, TOP, G, D, 'liso', GRIS);
  caja(W - 0.2, W, 12.0, TOP, G, D, 'liso', GRIS);
  caja(0.2, W - 0.2, 12.0, TOP, D - 0.2, D, 'concreto', CONC);
  // set-back stair and tank core
  caja(3.2, 8.2, 12.0, 14.5, 11, 17, 'concreto', 0xaaa79e);
  caja(3.1, 8.3, 14.45, 14.6, 10.9, 17.1, 'concreto', 0x8f8d86);
  pano('der', 12.5, 13.4, 12.03, 14.1, 8.21, 'metal', 0x5a5d60);
  ventana('frente', 4.6, 6.8, 13.1, 14.0, 10.99, {vidrio: 0x39424a, marco: 0x6a6c6e, nx: 2});
  // skylight and rooftop equipment
  caja(9.6, 11.6, 12.0, 12.35, 6, 9, 'metal', 0x8a8d90);
  techo(9.7, 11.5, 6.1, 8.9, 12.36, 'vidrio', 0x4c5a64);
  caja(10, 11.2, 12.0, 13.0, 19, 20.2, 'metal', 0xa5a7a8);
}

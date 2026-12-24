export const medidas = { ancho: 13.5, fondo: 25.1, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a5140, LAD2 = 0x774436, CREMA = 0xd9d5c8, CONC = 0xa9a49a;
  const TEJA = 0x7d6a60, VID = 0x2b343a, MARCO = 0x3a3633, BLANCO = 0xe6e3da;
  const op = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05, nx: 2, ny: 2 };

  // ---- Main volumes ----
  caja(1.15, 3.5, 0, 6.55, 0.1, 3.7, 'ladrillo', LAD);
  caja(1.15, 6.3, 0, 7.6, 3.6, 17.4, 'ladrillo', LAD);
  caja(1.15, 13.4, 0, 7.6, 17.3, 23.95, 'ladrillo', LAD);
  caja(1.15, 10.4, 0, 7.6, 23.9, 25.0, 'ladrillo', LAD);

  // ---- Roofs ----
  // front wing: rises towards the back
  inclinado(0.75, 3.55, 6.6, 0.06, 8.3, 3.62, 'liso', TEJA);
  for (const x of [1.15, 3.5]) {
    cuad([x, 6.5, 0.1], [x, 6.5, 3.6], [x, 8.29, 3.6], [x, 6.61, 0.1], 'ladrillo', LAD);
  }
  // middle wing: rises from left to right
  cuad([0.75, 7.65, 3.58], [6.35, 9.2, 3.58], [6.35, 9.2, 17.35], [0.75, 7.65, 17.35], 'liso', TEJA);
  cuad([0.75, 7.5, 3.6], [6.3, 7.5, 3.6], [6.3, 9.18, 3.6], [0.75, 7.64, 3.6], 'ladrillo', LAD);
  pano('der', 3.6, 17.3, 7.55, 9.19, 6.3, 'ladrillo', LAD);
  // rear wing: falls towards the back
  inclinado(0.75, 13.45, 9.2, 17.27, 7.8, 24.0, 'liso', TEJA);
  pano('frente', 1.15, 13.4, 7.55, 9.19, 17.3, 'ladrillo', LAD);
  for (const x of [1.15, 13.4]) {
    cuad([x, 7.5, 17.3], [x, 7.5, 23.95], [x, 7.8, 23.95], [x, 9.18, 17.3], 'ladrillo', LAD);
  }
  pano('fondo', 1.15, 13.4, 7.5, 7.81, 23.95, 'ladrillo', LAD);
  techo(1.15, 10.4, 23.95, 25.0, 7.62, 'concreto', CONC);

  // ---- Left facade: brick piers and towers ----
  const pilas = [
    [0.1, 1.0, 7.3], [2.7, 5.2, 9.9], [7.1, 8.3, 8.4], [10.2, 12.4, 9.9],
    [14.3, 15.5, 8.4], [17.4, 19.4, 9.9], [21.3, 22.4, 8.4], [24.0, 25.0, 7.9]
  ];
  pilas.forEach(([z0, z1, h], i) => {
    const alta = h > 9;
    const x1 = alta ? 2.7 : 1.5;
    caja(0.75, x1, 0, h, z0, z1, 'ladrillo', i % 2 ? LAD : LAD2);
    caja(0.7, x1 + 0.05, h, h + 0.1, z0 - 0.04, z1 + 0.04, 'concreto', CONC);
    if (alta) {
      // narrow vertical slot giving relief to the towers
      const c = (z0 + z1) / 2;
      ventana('izq', c - 0.25, c + 0.25, 7.9, 9.1, 0.75,
        { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04 });
    }
  });

  // ---- Recessed light-coloured bays with stacked windows ----
  for (let i = 0; i < pilas.length - 1; i++) {
    const a = pilas[i][1], b = pilas[i + 1][0];
    const top = i === 0 ? 6.55 : 7.6;
    caja(1.05, 1.2, 0, top, a, b, 'liso', CREMA);
    caja(0.85, 1.1, 0, 0.75, a, b, 'ladrillo', LAD2);
    caja(0.88, 1.1, 3.25, 3.45, a, b, 'concreto', BLANCO);
    caja(0.8, 1.2, top - 0.3, top, a, b, 'concreto', CONC);
    ventana('izq', a + 0.22, b - 0.22, 1.0, 3.0, 1.05, op);
    ventana('izq', a + 0.22, b - 0.22, 4.0, 6.0, 1.05, op);
  }

  // ---- Main street end: narrow front wing ----
  caja(1.55, 3.0, 0, 6.5, 0.06, 0.2, 'liso', CREMA);
  caja(1.5, 3.05, 3.25, 3.45, 0.0, 0.15, 'concreto', BLANCO);
  caja(1.5, 3.05, 0, 0.6, 0.0, 0.15, 'ladrillo', LAD2);
  ventana('frente', 1.7, 2.85, 0.95, 3.0, 0.06, op);
  ventana('frente', 1.7, 2.85, 4.0, 6.0, 0.06, op);
  caja(3.05, 3.5, 0, 7.3, 0.04, 0.9, 'ladrillo', LAD2);
  caja(3.01, 3.55, 7.3, 7.4, 0.0, 0.94, 'concreto', CONC);
  ventana('der', 1.4, 2.9, 1.0, 3.0, 3.5, op);
  ventana('der', 1.4, 2.9, 4.0, 6.0, 3.5, op);

  // ---- Entrance in the setback ----
  caja(3.75, 5.9, 0, 7.3, 3.54, 3.7, 'liso', CREMA);
  caja(3.5, 6.3, 2.75, 2.93, 2.7, 3.65, 'concreto', CONC);
  caja(3.5, 6.3, 0, 0.12, 2.8, 3.65, 'concreto', CONC);
  caja(3.95, 4.95, 0.12, 2.4, 3.48, 3.6, 'liso', 0x4b3023);
  caja(4.78, 4.84, 1.1, 1.35, 3.43, 3.5, 'metal', 0xb8b8b4);
  ventana('frente', 5.1, 5.75, 0.3, 2.4, 3.54, { vidrio: VID, marco: MARCO, saliente: 0.05 });
  ventana('frente', 3.95, 5.7, 4.0, 6.0, 3.54, op);
  caja(5.9, 6.3, 0, 7.6, 3.5, 4.4, 'ladrillo', LAD2);

  // ---- Right side of the middle wing ----
  rejilla(4.8, 16.8, 0.6, 6.8, 4, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0 + 0.25, y1, 6.3, op);
    caja(6.25, 6.38, y0 + 0.1, y0 + 0.2, a0 - 0.05, a1 + 0.05, 'concreto', CONC);
  }, { margenX: 0.6, margenY: 0.4 });
  caja(6.25, 6.36, 3.35, 3.5, 4.4, 17.3, 'concreto', CONC);

  // ---- Rear wing, face looking to the main street ----
  for (const x of [7.2, 10.5]) {
    caja(x, x + 2.1, 0, 7.4, 17.24, 17.4, 'liso', CREMA);
    ventana('frente', x + 0.2, x + 1.9, 1.0, 3.0, 17.24, op);
    ventana('frente', x + 0.2, x + 1.9, 4.0, 6.0, 17.24, op);
    caja(x, x + 2.1, 3.25, 3.45, 17.2, 17.3, 'concreto', BLANCO);
  }

  // ---- Right end: mostly blank party wall ----
  caja(13.35, 13.46, 3.35, 3.5, 17.3, 23.95, 'concreto', CONC);
  ventana('der', 20.0, 21.2, 4.2, 5.8, 13.4, op);

  // ---- Back ----
  rejilla(1.6, 10.0, 0.6, 6.8, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.25, y1, 25.0, op);
  }, { margenX: 0.5, margenY: 0.4 });
  caja(1.5, 10.4, 3.35, 3.5, 24.9, 25.06, 'concreto', CONC);
  caja(11.2, 12.2, 0, 2.2, 23.9, 24.0, 'liso', 0x4b3023);
  ventana('fondo', 11.0, 12.8, 4.0, 5.9, 23.95, op);

  // ---- Chimney ----
  caja(8.6, 9.5, 7.5, 9.8, 19.6, 20.5, 'ladrillo', LAD2);
  caja(8.52, 9.58, 9.8, 9.92, 19.52, 20.58, 'concreto', CONC);
}

export const medidas = { ancho: 22.9, fondo: 13.7, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d2cc, ZOCALO = 0x8b8d8d, AZUL = 0x646d7c, PIZARRA = 0x4a5362;
  const NEGRO = 0x25272b, GRIS = 0xb5afb1, BEIGE = 0xb9ac94, OSCURO = 0x303237;
  const VID = 0x35424e, MARCO = 0xd5d6d4, ZB = 13.4;

  // ---------- Low white wing (left) ----------
  caja(0.05, 2.1, 0, 4.5, 0.12, 3.8, 'ladrillo', BLANCO);
  caja(0.05, 8.5, 0, 4.5, 3.8, ZB, 'ladrillo', BLANCO);
  // copings
  caja(0.05, 2.1, 4.5, 4.72, 0.07, 3.75, 'concreto', 0xa7a59e);
  caja(0.05, 8.5, 4.5, 4.72, 3.75, 4.05, 'concreto', 0xa7a59e);
  caja(0.05, 0.3, 4.5, 4.72, 4.05, ZB, 'concreto', 0xa7a59e);
  techo(0.3, 8.5, 4.05, ZB, 4.53, 'concreto', 0x77736c);
  // grey painted base
  pano('frente', 0.05, 2.1, 0, 0.9, 0.09, 'liso', ZOCALO);
  pano('frente', 2.1, 8.5, 0, 0.9, 3.77, 'liso', ZOCALO);
  pano('der', 0.12, 3.8, 0, 0.9, 2.13, 'liso', ZOCALO);
  // openings
  ventana('frente', 0.55, 1.6, 1.5, 2.7, 0.12, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 1.2, 2.6, 1.5, 2.7, 2.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 2.6, 3.8, 2.6, 3.5, 3.8, {vidrio: VID, marco: MARCO, nx: 2});
  aviso('frente', 2.7, 3.7, 1.55, 2.2, 3.72, 'SALIDA', {fondo: 0x2c8a57, tinta: 0xffffff});
  caja(4.25, 5.25, 0, 2.3, 3.7, 3.82, 'metal', 0x5b5f63);
  ventana('frente', 5.7, 8.0, 1.05, 2.5, 3.8, {vidrio: VID, marco: 0x55595c, nx: 3});
  // dark awning
  inclinado(5.5, 8.3, 2.75, 3.52, 3.2, 3.8, 'liso', NEGRO);
  caja(5.5, 8.3, 2.62, 2.77, 3.52, 3.8, 'liso', NEGRO);
  // dark lean-to roof above the white wall
  caja(1.0, 6.2, 4.5, 5.3, 6.2, 11.5, 'liso', 0x4b423b);
  inclinado(0.8, 6.3, 5.3, 6.0, 6.2, 9, 'metal', 0x3b3632);
  inclinado(0.8, 6.3, 6.2, 9, 5.3, 11.7, 'metal', 0x3b3632);
  for (const x of [1.0, 6.2]) {
    cuad([x, 5.3, 6.2], [x, 6.13, 9], [x, 5.3, 11.5], [x, 5.3, 9], 'liso', 0x4b423b);
  }

  // ---------- Workshop: ground floor, with recessed bays ----------
  caja(8.5, 14.5, 0, 4.2, 5.7, ZB, 'concreto', OSCURO);
  caja(14.5, 22.8, 0, 4.2, 7.4, ZB, 'concreto', BEIGE);
  // piers, left body
  for (const x of [8.5, 11.35, 14.1]) {
    caja(x, x + 0.4, 0, 4.2, 3.82, 5.7, 'liso', 0x3b3d42);
  }
  // piers, right body
  for (const x of [14.5, 18.3, 22.35]) {
    caja(x, x + 0.45, 0, 4.2, 5.92, 7.4, 'liso', x > 22 ? BEIGE : 0x55565a);
  }
  // left body: glazed shop and tyre bay
  ventana('frente', 8.95, 11.3, 0.25, 2.9, 5.7, {vidrio: 0x26313a, marco: 0x8d9296, nx: 3, ny: 2});
  ventana('frente', 11.8, 14.05, 0.05, 2.9, 5.7, {vidrio: 0x26313a, marco: 0x8d9296, nx: 2, ny: 2});
  // right body: large workshop doors
  pano('frente', 15.0, 18.25, 0, 3.5, 7.37, 'metal', 0x1d1f22);
  for (let k = 1; k < 9; k++) {
    caja(15.0, 18.25, k * 0.39, k * 0.39 + 0.04, 7.32, 7.4, 'metal', 0x4a4d50);
  }
  ventana('frente', 18.85, 22.25, 0.1, 3.4, 7.4, {vidrio: 0x202a31, marco: 0x6b6f72, nx: 4, ny: 3});
  // side poster and yellow price boards
  pano('frente', 22.4, 22.75, 1.0, 3.4, 5.89, 'liso', 0xd8bd2e);
  aviso('frente', 8.52, 8.88, 1.3, 2.5, 3.79, 'STP', {fondo: 0xb9322b, tinta: 0xffffff});

  // ---------- Sign fascias ----------
  caja(8.5, 14.5, 4.2, 6.0, 3.56, ZB, 'liso', NEGRO);
  aviso('frente', 9.7, 13.2, 4.75, 5.85, 3.53, 'Havoline', {fondo: 0x25272b, tinta: 0xf0cf28});
  pano('frente', 8.85, 9.55, 4.9, 5.7, 3.52, 'liso', 0x3d79ad);
  pano('frente', 8.95, 9.45, 5.15, 5.5, 3.5, 'liso', 0xe7e9e8);
  caja(13.4, 13.65, 4.6, 5.85, 3.5, 3.58, 'liso', 0xe1bd22);
  caja(13.8, 14.05, 4.6, 5.85, 3.5, 3.58, 'liso', 0xe1bd22);
  // hanging board
  caja(8.9, 14.1, 3.05, 4.22, 3.72, 3.86, 'liso', 0x34373b);
  aviso('frente', 9.0, 14.0, 3.65, 4.15, 3.69, 'MONTALLANTAS', {fondo: 0x34373b, tinta: 0xd7d9d8});
  aviso('frente', 9.4, 13.6, 3.12, 3.6, 3.69, 'ALINEACIÓN', {fondo: 0x34373b, tinta: 0xd7d9d8});

  caja(14.5, 22.8, 4.2, 6.0, 5.62, ZB, 'liso', GRIS);
  aviso('frente', 15.0, 22.0, 4.95, 5.75, 5.59, 'CENTRO DE LUBRICACIÓN', {fondo: 0xb5afb1, tinta: 0x3b3a40});
  caja(14.9, 20.2, 3.6, 4.25, 5.75, 5.92, 'liso', NEGRO);
  aviso('frente', 15.0, 20.1, 3.65, 4.18, 5.72, 'LUBRICACIÓN', {fondo: 0x25272b, tinta: 0xe5e5df});
  caja(14.5, 22.84, 5.95, 6.1, 5.57, 6.3, 'metal', 0x77797d);
  caja(8.5, 14.5, 5.95, 6.1, 3.51, 4.7, 'metal', 0x3a3c40);

  // ---------- Second storey ----------
  caja(8.5, 14.5, 6.0, 8.5, 4.6, ZB, 'liso', AZUL);
  caja(14.5, 22.78, 6.0, 8.5, 6.2, ZB, 'liso', 0x858a92);
  rejilla(8.8, 14.2, 6.65, 7.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4.6, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  rejilla(14.8, 22.5, 6.65, 7.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 6.2, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  // dark roof edge
  caja(8.5, 14.5, 8.5, 8.85, 4.5, 4.8, 'liso', OSCURO);
  caja(14.5, 22.84, 8.5, 8.85, 6.1, 6.4, 'liso', OSCURO);
  caja(22.54, 22.84, 8.5, 8.85, 6.4, ZB, 'liso', OSCURO);
  caja(14.5, 22.54, 8.5, 8.85, 13.1, ZB, 'liso', OSCURO);
  caja(14.5, 14.75, 8.5, 8.85, 4.8, 6.1, 'liso', OSCURO);
  techo(8.5, 14.5, 4.8, 8.6, 8.53, 'concreto', 0x74746f);
  techo(14.5, 22.54, 6.4, 13.1, 8.53, 'concreto', 0x74746f);

  // ---------- Rear slate volume, third storey ----------
  caja(6.4, 14.5, 4.5, 10.9, 8.6, 13.36, 'liso', PIZARRA);
  caja(6.35, 14.55, 10.9, 11.08, 8.55, ZB, 'metal', 0x343b46);
  rejilla(8.8, 14.1, 9.15, 10.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 8.6, {vidrio: 0x252e37, marco: 0x9b9fa3});
  }, {margenX: 0.12, margenY: 0});
  ventana('der', 9.6, 12.2, 9.2, 10.4, 14.5, {vidrio: VID, marco: 0x9b9fa3, nx: 3});
  caja(9.2, 10.3, 11.08, 11.5, 10.2, 11.3, 'concreto', 0x888a8a);
  caja(12.2, 12.8, 11.08, 11.6, 10.6, 11.2, 'metal', 0xa2a5a7);

  // ---------- Right side facade ----------
  pano('der', 7.4, ZB, 0, 1.0, 22.83, 'liso', 0x9c3c30);
  ventana('der', 8.2, 9.8, 1.7, 3.1, 22.8, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 10.8, 12.4, 1.7, 3.1, 22.8, {vidrio: VID, marco: MARCO, nx: 2});
  rejilla(6.6, 13.0, 6.65, 7.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 22.78, {vidrio: VID, marco: 0x3a3c40, nx: 2});
  }, {margenX: 0.2, margenY: 0});

  // ---------- Back: plain wall with small service windows ----------
  for (const x of [10, 13, 16, 19]) {
    ventana('fondo', x, x + 1.2, 6.8, 7.7, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 2.5, 3.7, 2.4, 3.2, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  caja(20.6, 21.6, 0, 2.2, 13.35, 13.44, 'metal', 0x5b5f63);
}

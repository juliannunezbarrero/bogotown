export const medidas = { ancho: 18.9, fondo: 29.2, alto: 12.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa0604a, L2 = 0x94543f, LO = 0x7d4838;
  const MARCO = 0x24211f, VID = 0x59636a, VOSC = 0x2b3134;
  const GRIS = 0x8b8880, CAP = 0x5a4a44, PISO = 0xb0a48c, BLANCO = 0xdcdcda;
  const TR = 12.0, TP = 12.6, B = 29.1;

  // ---------- Ground floor ----------
  caja(0.1, 5.8, 0, 3.0, 1.8, 5, 'ladrillo', L);
  caja(0.1, 15, 0, 4.2, 5, B, 'ladrillo', L);
  // projecting brick band above the portico
  caja(0.1, 12.7, 3.0, 4.2, 1.7, 5, 'ladrillo', L2);
  // portico floor and steps
  caja(5.8, 12.7, 0, 0.16, 1.8, 5, 'concreto', PISO);
  caja(5.1, 14.6, 0, 0.16, 1.1, 1.8, 'concreto', PISO);
  caja(5.1, 14.6, 0, 0.08, 0.6, 1.1, 'concreto', PISO);
  // free-standing column
  caja(9.7, 10.9, 0, 3.0, 1.9, 2.9, 'ladrillo', L);
  caja(9.64, 10.96, 0.16, 0.3, 1.84, 2.96, 'concreto', PISO);
  // rear pier of the portico
  caja(11.4, 11.95, 0.16, 3.0, 4.4, 5, 'ladrillo', L);

  // shopfronts and entrance
  ventana('frente', 0.7, 2.3, 0.75, 2.75, 1.8, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 6.1, 9.3, 0.6, 2.85, 5, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 9.7, 11.3, 0.16, 2.85, 5, {vidrio: 0x1c2022, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 12.0, 12.65, 0.6, 2.85, 5, {vidrio: VOSC, marco: MARCO});
  // signs
  aviso('frente', 4.35, 5.45, 2.45, 2.8, 1.77, '10-30', {fondo: L, tinta: 0x1d1715});
  pano('frente', 10.0, 10.22, 2.52, 2.86, 1.87, 'metal', 0x1d1a1a);
  pano('frente', 10.28, 10.6, 2.72, 2.86, 1.87, 'metal', 0x1d1a1a);
  pano('frente', 10.28, 10.6, 2.52, 2.65, 1.87, 'metal', 0x1d1a1a);
  aviso('frente', 9.8, 10.8, 2.26, 2.46, 1.87, 'CENTRO', {fondo: L, tinta: 0x1d1715});
  aviso('frente', 9.8, 10.8, 2.04, 2.24, 1.87, 'EMPRESARIAL', {fondo: L, tinta: 0x1d1715});

  // ---------- Front volume ----------
  caja(1.0, 3.4, 4.2, TR, 1.7, 5, 'ladrillo', L);
  caja(3.4, 12.7, 4.2, 11.2, 1.95, 5, 'metal', 0x2d2a28);
  caja(3.4, 12.7, 11.2, TR, 1.7, 5, 'ladrillo', L);
  caja(1.0, 1.4, 4.2, TR, 5, 6.2, 'ladrillo', L);
  // right pier, full height
  caja(12.7, 15, 0, TR, 2.9, 5, 'ladrillo', L);
  aviso('frente', 14.1, 14.6, 1.95, 2.1, 2.87, 'PARQUEADERO', {fondo: 0xd8d0bc, tinta: 0x333333});

  // great window: 6 bays, three storeys, each with a tall and a short pane
  const filas = [[4.2, 5.45], [5.45, 6.0], [6.0, 6.65], [6.65, 8.6], [8.6, 9.3], [9.3, 11.2]];
  const bw = 9.3 / 6;
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 6; j++) {
      ventana('frente', 3.4 + i * bw, 3.4 + (i + 1) * bw, filas[j][0], filas[j][1], 1.95,
        {vidrio: j % 2 === 0 && j > 0 ? 0x454c50 : VID, marco: MARCO, grosor: 0.06});
    }
  }
  // glazed return at the right corner
  for (let j = 0; j < 6; j++) {
    ventana('der', 1.95, 2.9, filas[j][0], filas[j][1], 12.7,
      {vidrio: j % 2 === 0 && j > 0 ? 0x454c50 : VID, marco: MARCO, grosor: 0.06});
  }
  // storey transoms
  caja(3.4, 12.76, 5.95, 6.05, 1.84, 1.95, 'metal', MARCO);
  caja(3.4, 12.76, 8.55, 8.65, 1.84, 1.95, 'metal', MARCO);
  // open awning sashes
  for (const i of [2, 4]) {
    const a = 3.4 + i * bw + 0.08;
    inclinado(a, a + bw - 0.16, 5.55, 1.6, 5.97, 1.86, 'vidrio', 0x7b858a);
    caja(a, a + bw - 0.16, 5.52, 5.57, 1.58, 1.9, 'metal', MARCO);
  }

  // side wall towards the ramp: white painted triangle and blind niche
  cuad([15.02, 12.6, 2.9], [15.02, 12.6, 4.8], [15.02, 12.45, 4.8], [15.02, 9.5, 2.9], 'liso', BLANCO);
  pano('der', 3.3, 4.5, 1.0, 2.95, 15.02, 'ladrillo', LO);
  caja(15, 15.08, 0.9, 1.0, 3.2, 4.6, 'ladrillo', L);
  // low wall beside the ramp
  caja(14.6, 15, 0, 0.75, 0.15, 2.9, 'ladrillo', L2);
  caja(14.57, 15, 0.75, 0.82, 0.15, 2.9, 'ladrillo', L);

  // ---------- Main body ----------
  caja(1.4, 15, 4.2, TR, 5, B, 'ladrillo', L);

  // ---------- Recessed right wing over the ramp ----------
  caja(15, 18.7, 3.2, TR, 4.85, B, 'ladrillo', L);
  caja(15, 18.7, 0, 3.2, 11, B, 'ladrillo', LO);
  caja(18.4, 18.7, 0, 3.2, 4.85, 11, 'ladrillo', L);
  // stair-like window: 2 uneven columns, 3 storeys
  const cols = [[15.25, 16.45], [16.45, 17.95]];
  const fr = [[4.2, 5.75], [5.75, 6.4], [6.4, 8.5], [8.5, 9.1], [9.1, 11.2]];
  for (const c of cols) for (const f of fr) {
    ventana('frente', c[0], c[1], f[0], f[1], 4.85, {vidrio: VID, marco: MARCO, grosor: 0.06});
  }
  caja(15.25, 17.95, 5.68, 5.8, 4.8, 4.86, 'metal', MARCO);
  caja(15.25, 17.95, 8.42, 8.54, 4.8, 4.86, 'metal', MARCO);
  // openings inside the vehicle passage
  ventana('der', 5.6, 7.6, 1.5, 3.0, 15, {vidrio: VOSC, marco: MARCO, nx: 3});
  ventana('der', 8.2, 10.2, 1.5, 3.0, 15, {vidrio: VOSC, marco: MARCO, nx: 3});
  ventana('frente', 15.5, 18.0, 1.5, 2.95, 11, {vidrio: VOSC, marco: MARCO, nx: 4});
  pano('frente', 15.6, 17.9, 0, 1.2, 10.97, 'metal', 0x1f1d1c);

  // ---------- Left side ----------
  const pisos = [[4.5, 6.1], [7.05, 8.65], [9.6, 11.2]];
  caja(1.0, 1.4, 4.2, TR, 15.4, 18.2, 'ladrillo', L);
  for (const p of pisos) {
    ventana('izq', 6.7, 11.1, p[0], p[1], 1.4, {vidrio: 0x7a8788, marco: MARCO, nx: 4, ny: 1});
    pano('izq', 11.1, 11.9, p[0], p[1], 1.37, 'metal', 0x352d2a);
    ventana('izq', 11.9, 14.8, p[0], p[1], 1.4, {vidrio: 0x7a8788, marco: MARCO, nx: 3, ny: 1});
    ventana('izq', 16.5, 17.1, p[0], p[1], 1.0, {vidrio: VOSC, marco: MARCO});
    ventana('izq', 19.2, 22.8, p[0], p[1], 1.4, {vidrio: 0x7a8788, marco: MARCO, nx: 4, ny: 1});
    ventana('izq', 24.2, 27.8, p[0], p[1], 1.4, {vidrio: 0x7a8788, marco: MARCO, nx: 4, ny: 1});
  }
  // planter on the ledge of the base
  caja(0.1, 0.3, 4.2, 4.45, 1.7, B, 'ladrillo', L2);
  techo(0.3, 1.4, 6.2, 15.4, 4.24, 'liso', 0x4f5d38);

  // ---------- Back ----------
  for (const p of pisos) {
    rejilla(2.2, 18.0, p[0], p[1], 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }, {margenX: 0.45, margenY: 0});
  }
  ventana('fondo', 3, 6.5, 1.0, 2.7, B, {vidrio: VOSC, marco: MARCO, nx: 3});
  ventana('fondo', 8, 11.5, 1.0, 2.7, B, {vidrio: VOSC, marco: MARCO, nx: 3});
  pano('fondo', 13, 14.1, 0, 2.3, B + 0.03, 'metal', 0x3a3634);

  // ---------- Roof and parapets ----------
  techo(1.25, 12.45, 1.95, 5, TR + 0.02, 'concreto', GRIS);
  techo(12.45, 14.75, 3.15, 5, TR + 0.02, 'concreto', GRIS);
  techo(1.65, 18.45, 5.1, 28.85, TR + 0.03, 'concreto', GRIS);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, TR, TP, z0, z1, 'ladrillo', L);
    caja(x0, x1, TP, TP + 0.05, z0, z1, 'liso', CAP);
  };
  par(1.0, 12.7, 1.7, 1.95);
  par(12.45, 12.7, 1.95, 3.15);
  par(12.7, 15, 2.9, 3.15);
  par(14.75, 15, 3.15, 5.1);
  par(15, 18.7, 4.85, 5.1);
  par(18.45, 18.7, 5.1, 28.85);
  par(1.4, 18.7, 28.85, B);
  par(1.0, 1.25, 1.95, 6.2);
  par(1.25, 1.65, 5.95, 6.2);
  par(1.4, 1.65, 6.2, 28.85);
  par(1.0, 1.4, 15.4, 18.2);
  // low rooftop skylight and equipment
  caja(7, 10.5, TR, 12.4, 13, 17, 'concreto', 0x9a968c);
  techo(7.2, 10.3, 13.2, 16.8, 12.43, 'vidrio', 0x77868c);
  caja(13, 14.6, TR, 12.55, 20, 22, 'metal', 0x9b9d9c);
}

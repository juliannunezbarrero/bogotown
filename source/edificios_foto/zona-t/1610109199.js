export const medidas = { ancho: 13.2, fondo: 19.2, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c20, JUNTA = 0x4b4e54, CREMA = 0xd3c9b9, BLANCO = 0xd6d7d6;
  const LAMA = 0x24262b, LAMAF = 0x121317, VID = 0x74817f, MARCO = 0x9a9c99;

  // ---------- GROUND FLOOR (set back under the black box) ----------
  caja(1.0, 6.5, 0, 3.92, 0.9, 15.2, 'liso', CREMA);
  caja(6.5, 13.2, 0, 3.92, 3.0, 15.2, 'liso', CREMA);
  // front wall layer
  caja(0.8, 6.1, 0, 0.3, 0.7, 0.9, 'liso', CREMA);
  caja(0.8, 6.5, 3.25, 3.92, 0.7, 0.9, 'liso', CREMA);
  caja(6.1, 6.5, 0, 3.25, 0.7, 0.9, 'liso', CREMA);
  caja(6.5, 6.8, 0, 3.92, 0.7, 3.0, 'liso', CREMA);
  caja(6.8, 12.4, 3.3, 3.92, 0.7, 3.0, 'liso', CREMA);
  caja(12.4, 13.2, 0, 3.92, 0.7, 3.0, 'liso', CREMA);
  caja(6.8, 12.4, 0, 0.08, 0.75, 3.0, 'liso', 0xc9c3b8);
  // left side wall layer
  caja(0.8, 1.0, 0, 0.3, 0.9, 14.0, 'liso', CREMA);
  caja(0.8, 1.0, 3.25, 3.92, 0.9, 15.2, 'liso', CREMA);
  caja(0.8, 1.0, 0, 3.25, 14.0, 15.2, 'liso', CREMA);

  // shop windows meeting at the glazed corner
  ventana('frente', 0.95, 6.1, 0.3, 3.25, 0.9, {vidrio: VID, marco: 0xb8b2a6, grosor: 0.04, saliente: 0.04, nx: 4, ny: 1});
  ventana('izq', 0.86, 14.0, 0.3, 3.25, 1.0, {vidrio: VID, marco: 0xb8b2a6, grosor: 0.04, saliente: 0.04, nx: 8, ny: 1});

  // rounded upper corners of the openings
  const curva = (cara, fin, top, r, p, q) => {
    const n = 8;
    const P = (a, y, d) => cara === 'frente' ? [a, y, d] : [d, y, a];
    for (let i = 0; i < n; i++) {
      const t0 = i / n * Math.PI / 2, t1 = (i + 1) / n * Math.PI / 2;
      const a0 = fin - r + r * Math.sin(t0), a1 = fin - r + r * Math.sin(t1);
      const y0 = top - r + r * Math.cos(t0), y1 = top - r + r * Math.cos(t1);
      cuad(P(a1, y1, p), P(a1, top + 0.02, p), P(a0, top + 0.02, p), P(a0, y0, p), 'liso', CREMA);
      cuad(P(a0, y0, p), P(a1, y1, p), P(a1, y1, q), P(a0, y0, q), 'liso', 0xc2b8a8);
    }
  };
  curva('frente', 6.1, 3.25, 0.85, 0.7, 0.9);
  curva('frente', 12.4, 3.3, 1.4, 0.7, 1.0);
  curva('izq', 14.0, 3.25, 1.2, 0.8, 1.0);

  // recessed entrance
  ventana('frente', 6.85, 10.3, 0.08, 3.2, 3.0, {vidrio: 0x5d5a52, marco: 0x8d8779, grosor: 0.05, nx: 3, ny: 1});
  cuad([10.3, 0.08, 2.95], [12.4, 0.08, 1.0], [12.4, 3.3, 1.0], [10.3, 3.3, 2.95], 'liso', 0xb9807a);
  cuad([10.95, 0.08, 2.32], [12.1, 0.08, 1.25], [11.9, 1.9, 1.44], [11.2, 1.9, 2.09], 'liso', 0xb8483f);
  cuad([11.3, 1.85, 1.98], [11.8, 1.85, 1.51], [11.75, 2.75, 1.56], [11.35, 2.75, 1.93], 'liso', 0xc99a80);
  cuad([10.36, 0.3, 2.86], [10.75, 0.3, 2.5], [10.75, 2.3, 2.5], [10.36, 2.3, 2.86], 'liso', 0x25211f);
  caja(8.5, 9.7, 0.08, 0.5, 2.0, 2.6, 'liso', 0xe8e5de);
  for (const x of [7.1, 9.75, 11.3]) {
    caja(x, x + 0.05, 0.08, 1.6, 1.0, 1.05, 'metal', 0xdedede);
    caja(x, x + 0.05, 0.08, 1.6, 1.4, 1.45, 'metal', 0xdedede);
    caja(x, x + 0.05, 1.55, 1.6, 1.05, 1.4, 'metal', 0xdedede);
  }
  aviso('frente', 6.13, 6.77, 1.75, 1.92, 0.685, 'STUDIO F', {fondo: CREMA, tinta: 0x8a8780});
  aviso('izq', 14.3, 15.05, 1.9, 2.08, 0.785, 'STUDIO F', {fondo: CREMA, tinta: 0x8a8780});

  // white soffit and edge below the black box
  caja(0.08, 13.2, 3.92, 4.0, 0, 15.2, 'liso', 0xe2dfd8);

  // ---------- BLACK BOX: storeys 2 and 3 ----------
  caja(0.35, 13.2, 4.0, 12.4, 1.0, 15.2, 'liso', NEGRO);
  for (const [y0, y1] of [[4.0, 4.95], [7.5, 8.7], [11.2, 12.4]]) {
    caja(0.1, 13.2, y0, y1, 0, 1.0, 'liso', NEGRO);
    caja(0.1, 0.35, y0, y1, 1.0, 15.2, 'liso', NEGRO);
  }
  for (const [y0, y1] of [[4.95, 7.5], [8.7, 11.2]]) {
    caja(2.6, 8.1, y0, y1, 0, 1.0, 'liso', NEGRO);
    caja(11.5, 13.2, y0, y1, 0, 1.0, 'liso', NEGRO);
    caja(0.35, 2.6, y0, y1, 0.25, 1.0, 'liso', NEGRO);
    caja(0.1, 0.35, y0, y1, 9.7, 15.2, 'liso', NEGRO);
    // wraparound corner glazing
    ventana('frente', 0.31, 2.6, y0, y1, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.035, saliente: 0.04, nx: 2, ny: 1});
    ventana('izq', 0.21, 9.7, y0, y1, 0.35, {vidrio: VID, marco: MARCO, grosor: 0.035, saliente: 0.04, nx: 6, ny: 1});
    // deep recessed window on the main facade
    ventana('frente', 8.1, 11.5, y0, y1, 1.0, {vidrio: VID, marco: 0x2a2b2e, grosor: 0.06, nx: 3, ny: 1});
    baranda('frente', 8.1, 11.5, y0, 0.8, {alto: 1.05, color: 0x8f9696, vidrio: 0xa9b8b6});
  }

  // panel joints
  const e = 0.012, bandas = [[4.0, 4.95], [7.5, 8.7], [11.2, 12.4]];
  const jf = (x, y0, y1) => pano('frente', x - e, x + e, y0, y1, -0.012, 'liso', JUNTA);
  const ji = (z, y0, y1) => pano('izq', z - e, z + e, y0, y1, 0.088, 'liso', JUNTA);
  for (const x of [2.6, 3.975, 5.35, 6.725, 8.1, 11.5, 12.35]) jf(x, 4.0, 12.4);
  for (const [y0, y1] of bandas) {
    jf(1.3, y0, y1);
    jf(9.8, y0, y1);
    for (let i = 1; i < 7; i++) ji(9.7 * i / 7, y0, y1);
  }
  for (let i = 0; i < 4; i++) ji(9.7 + i * 1.375, 4.0, 12.4);
  for (const y of [4.95, 7.5, 8.7, 11.2]) {
    pano('frente', 2.6, 8.1, y - e, y + e, -0.012, 'liso', JUNTA);
    pano('frente', 11.5, 13.2, y - e, y + e, -0.012, 'liso', JUNTA);
    pano('izq', 9.7, 15.2, y - e, y + e, 0.088, 'liso', JUNTA);
  }

  // main signs on the lower black band
  aviso('frente', 2.95, 6.85, 4.08, 4.88, -0.03, 'STUDIO F', {fondo: NEGRO, tinta: 0xd9dcdf});
  aviso('izq', 5.4, 9.8, 4.08, 4.88, 0.07, 'STUDIO F', {fondo: NEGRO, tinta: 0xd9dcdf});

  // ---------- REAR: louvred strip and white end wall ----------
  caja(0.95, 13.2, 0, 12.4, 15.2, 17.0, 'liso', LAMAF);
  caja(0.95, 13.2, 12.4, 14.6, 9.7, 17.0, 'liso', LAMAF);
  for (let i = 0; i < 73; i++) {
    const y = 0.05 + i * 0.2;
    if ((y > 4.0 && y < 4.4) || (y > 8.0 && y < 8.4) || (y > 12.0 && y < 12.4)) continue;
    caja(0.85, 0.95, y, y + 0.1, y > 12.4 ? 9.8 : 15.2, 17.0, 'metal', LAMA);
  }
  caja(0.8, 13.2, 0, 4.2, 17.0, 19.1, 'liso', CREMA);
  caja(0.8, 13.2, 4.2, 14.6, 17.0, 19.1, 'liso', BLANCO);
  pano('izq', 17.0, 19.1, 4.18, 4.22, 0.79, 'liso', 0xa7a39b);
  caja(0.8, 13.2, 14.6, 15.1, 9.7, 19.1, 'liso', BLANCO);
  caja(0.8, 1.0, 12.4, 14.6, 9.55, 9.8, 'liso', BLANCO);
  // utility cover on the white wall
  caja(0.76, 0.8, 1.2, 2.4, 17.3, 18.8, 'metal', 0xdcdad4);
  for (const z of [17.7, 18.25]) pano('izq', z, z + 0.12, 1.85, 1.97, 0.75, 'liso', 0x3a3a3a);

  // ---------- TOP FLOOR AND CORNER TERRACE ----------
  caja(3.2, 12.5, 12.4, 14.7, 2.5, 9.7, 'liso', BLANCO);
  caja(6.3, 12.5, 12.4, 14.7, 0.7, 2.5, 'liso', 0xcfd1d1);
  caja(12.05, 12.5, 12.4, 14.7, 0.5, 0.7, 'liso', BLANCO);
  caja(0.7, 12.5, 14.7, 15.2, 0.5, 9.7, 'liso', BLANCO);
  ventana('izq', 2.7, 9.4, 12.45, 14.35, 3.2, {vidrio: 0x82908e, marco: 0xc4c6c5, nx: 5, ny: 1});
  ventana('frente', 3.4, 6.2, 12.45, 14.35, 2.5, {vidrio: 0x82908e, marco: 0xc4c6c5, nx: 2, ny: 1});
  aviso('frente', 6.7, 11.5, 12.5, 13.65, 0.68, 'STUDIO F', {fondo: 0xcfd1d1, tinta: 0xffffff});
  // canopy joists and edge beams
  caja(0.7, 0.85, 14.45, 14.7, 0.5, 9.7, 'liso', BLANCO);
  caja(0.85, 6.3, 14.45, 14.7, 0.5, 0.65, 'liso', BLANCO);
  for (let i = 1; i < 12; i++) {
    const z = 0.5 + i * 0.77;
    caja(0.85, z < 2.5 ? 6.3 : 3.2, 14.48, 14.7, z, z + 0.1, 'liso', 0xc3c5c4);
  }
  // terrace floor, planting and glass balustrade
  techo(0.1, 6.3, 0, 9.7, 12.41, 'concreto', 0x8f8c86);
  caja(0.45, 0.75, 12.4, 12.8, 0.6, 9.4, 'liso', 0x4c5f3c);
  baranda('izq', 0.15, 9.65, 12.4, 0.22, {alto: 0.95, color: 0xa8b5b2, vidrio: 0xa9c4bd});
  baranda('frente', 0.22, 6.3, 12.4, 0.15, {alto: 0.95, color: 0xa8b5b2, vidrio: 0xa9c4bd});

  // ---------- ROOF ----------
  techo(0.9, 12.3, 0.7, 9.7, 15.215, 'concreto', 0xa5a6a4);
  techo(1.0, 13.0, 9.9, 18.9, 15.115, 'concreto', 0x9b9c9a);
  caja(1.3, 4.2, 15.1, 15.6, 12.6, 15.0, 'concreto', 0xb9bab8);
  caja(1.2, 4.3, 15.6, 15.68, 12.5, 15.1, 'liso', 0xc9cac8);
  caja(8.0, 9.6, 15.1, 15.6, 13.0, 14.4, 'metal', 0x9da0a1);

  // ---------- BACK (inferred, sober service elevation) ----------
  for (const y of [5.6, 9.3, 12.7]) {
    rejilla(1.6, 12.4, y, y + 1.3, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 19.1, {vidrio: 0x5f6c70, marco: 0x77797a, nx: 2, ny: 1});
    }, {margenX: 0.5, margenY: 0});
  }
  caja(2.0, 3.1, 0, 2.3, 19.1, 19.15, 'metal', 0x5b5d5f);
}

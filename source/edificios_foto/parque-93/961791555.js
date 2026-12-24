export const medidas = { ancho: 20, fondo: 30.5, alto: 18.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87553, LAD2 = 0xa9684a, LADC = 0xc58462, GRIS = 0x9a9a90, MAD = 0x7a3b28;
  const MARCO = 0x5a2a20, NEGRO = 0x1d1d1f, VID = 0x7f929c, VOSC = 0x2f3a40, TECHO = 0x8d8880, PUERTA = 0x9a5a34;
  const B = 4.2, T = 17.0, P = 17.3;

  // ---------- main massing ----------
  caja(4, 16, 0, B, 2.2, 30.3, 'ladrillo', LAD2);
  caja(4, 16, B, T, 1.5, 30.3, 'ladrillo', LAD);
  caja(4, 12.8, B, T, 0, 1.5, 'ladrillo', LAD);
  caja(12.8, 13.1, B, T - 0.2, 0.5, 1.5, 'ladrillo', LAD2);
  // rear wings, one storey lower
  caja(0.6, 4, 0, 14.3, 14, 30.3, 'ladrillo', LAD);
  caja(16, 19.4, 0, 14.3, 15, 30.3, 'ladrillo', LAD);
  techo(0.8, 4, 14.2, 30.1, 14.32, 'concreto', TECHO);
  techo(16, 19.2, 15.2, 30.1, 14.32, 'concreto', TECHO);
  caja(0.6, 0.8, 14.3, 14.7, 14, 30.3, 'ladrillo', LADC);
  caja(0.8, 4, 14.3, 14.7, 14, 14.2, 'ladrillo', LADC);
  caja(0.8, 4, 14.3, 14.7, 30.1, 30.3, 'ladrillo', LADC);
  caja(19.2, 19.4, 14.3, 14.7, 15, 30.3, 'ladrillo', LADC);
  caja(16, 19.2, 14.3, 14.7, 15, 15.2, 'ladrillo', LADC);
  caja(16, 19.2, 14.3, 14.7, 30.1, 30.3, 'ladrillo', LADC);

  // ---------- right bay with recessed balconies ----------
  caja(13.1, 13.5, B, T, 0, 1.5, 'ladrillo', LAD);
  caja(15.55, 16, B, T, 0, 1.5, 'ladrillo', LAD);
  const pisos = [5.3, 8.3, 11.1, 14.0], topes = [7.2, 10.1, 12.9, 15.9];
  let prev = B;
  for (let i = 0; i < 4; i++) {
    caja(13.5, 15.55, prev, pisos[i], 0, 1.5, 'ladrillo', LAD);
    ventana('frente', 13.6, 15.45, pisos[i] + 0.05, topes[i] - 0.08, 1.5, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
    baranda('frente', 13.5, 15.55, pisos[i], 0.08, {alto: 0.9, color: NEGRO, cada: 0.14});
    prev = topes[i];
  }
  caja(13.5, 15.55, prev, T, 0, 1.5, 'ladrillo', LAD);

  // ---------- projecting top centre volume ----------
  caja(7.9, 12.8, 13.05, P, -0.35, 0, 'ladrillo', LAD);
  caja(7.9, 12.8, 13.05, 13.3, -0.39, -0.35, 'ladrillo', LADC);

  // soldier courses at the base of the overhang
  caja(4, 12.8, B, B + 0.35, -0.04, 0, 'ladrillo', LADC);
  caja(13.1, 16, B, B + 0.35, -0.04, 0, 'ladrillo', LADC);

  // ---------- concrete-framed windows ----------
  const enmarcada = (x0, x1, y0, y1, z, nx) => {
    const g = 0.17, s = 0.24;
    caja(x0, x0 + g, y0, y1, z - s, z, 'concreto', GRIS);
    caja(x1 - g, x1, y0, y1, z - s, z, 'concreto', GRIS);
    caja(x0 + g, x1 - g, y1 - g, y1, z - s, z, 'concreto', GRIS);
    caja(x0 + g, x1 - g, y0, y0 + g, z - s, z, 'concreto', GRIS);
    ventana('frente', x0 + g, x1 - g, y0 + g, y1 - g, z, {vidrio: VID, marco: MARCO, nx: nx, ny: 1});
  };
  // left column: wide window above, concrete spandrel, narrow window below
  enmarcada(4.95, 6.7, 5.6, 7.25, 0, 1);
  caja(4.95, 7.2, 7.25, 8.25, -0.18, 0, 'concreto', GRIS);
  enmarcada(4.95, 7.2, 8.25, 10.0, 0, 1);
  enmarcada(4.95, 6.7, 11.4, 12.95, 0, 1);
  caja(4.95, 7.2, 12.95, 13.9, -0.18, 0, 'concreto', GRIS);
  enmarcada(4.95, 7.2, 13.9, 15.8, 0, 2);
  // top centre window
  enmarcada(8.4, 12.15, 14.4, 16.15, -0.35, 3);
  // slim windows
  ventana('frente', 7.25, 7.8, 5.65, 7.2, 0, {vidrio: VID, marco: MARCO});
  ventana('frente', 7.25, 7.8, 11.2, 12.9, 0, {vidrio: VID, marco: MARCO});
  // centre windows with timber spandrel
  ventana('frente', 9.0, 12.7, 5.6, 7.25, 0, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 9.0, 12.7, 8.55, 10.0, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(9.0, 12.7, 10.0, 11.1, -0.05, 0, 'liso', MAD);
  for (let i = 1; i < 19; i++) {
    const x = 9.0 + i * 3.7 / 19;
    pano('frente', x - 0.012, x + 0.012, 10.02, 11.08, -0.06, 'liso', 0x4e2419);
  }
  ventana('frente', 9.0, 12.7, 11.1, 12.75, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- ground floor under the overhang ----------
  caja(4, 5.3, 0, B, 0.4, 2.2, 'ladrillo', LAD);
  caja(14.9, 15.8, 0, B, 0.5, 2.2, 'ladrillo', LAD);
  caja(10.5, 11.2, 0, B, 1.5, 2.2, 'ladrillo', LAD);
  // garage wall
  caja(5.3, 6.2, 0, 2.9, 1.0, 2.2, 'ladrillo', LAD2);
  caja(9.2, 10.5, 0, 2.9, 1.0, 2.2, 'ladrillo', LAD2);
  caja(6.2, 9.2, 2.1, 2.9, 1.0, 2.2, 'ladrillo', LAD2);
  caja(5.3, 10.5, 2.9, 3.0, 0.95, 2.2, 'ladrillo', LADC);
  // timber garage door
  caja(6.2, 9.2, 0, 2.1, 1.25, 2.2, 'liso', PUERTA);
  for (let i = 1; i < 10; i++) pano('frente', 6.2, 9.2, i * 0.21 - 0.012, i * 0.21 + 0.012, 1.24, 'liso', 0x5e3520);
  pano('frente', 7.55, 7.85, 1.5, 1.65, 1.23, 'liso', 0xe0b428);
  // grilled strip above the garage
  ventana('frente', 5.35, 10.45, 3.05, 4.1, 2.2, {vidrio: VOSC, marco: NEGRO, nx: 5, ny: 1});
  baranda('frente', 5.3, 10.5, 3.0, 1.1, {alto: 1.15, color: NEGRO, cada: 0.16});
  // garden bay on the right
  caja(10.5, 14.9, 0, 0.9, 0.7, 2.2, 'ladrillo', LADC);
  techo(10.5, 14.9, 0.75, 2.15, 0.93, 'liso', 0x47663a);
  ventana('frente', 11.4, 12.9, 1.6, 3.9, 2.2, {vidrio: VOSC, marco: NEGRO, nx: 4, ny: 2});
  ventana('frente', 13.1, 14.7, 1.6, 3.9, 2.2, {vidrio: VOSC, marco: NEGRO, nx: 4, ny: 2});

  // ---------- left access ramp ----------
  caja(0, 0.3, 0, 1.0, 1.5, 7, 'ladrillo', LADC);
  caja(0, 0.3, 0, 2.0, 7, 14, 'ladrillo', LADC);
  inclinado(0.3, 4, 0.03, 1.6, 1.5, 13.8, 'concreto', 0x9c968a);
  for (let i = 1; i < 12; i++) {
    const z = 1.6 + i, y = 0.05 + 1.47 * i / 12.2;
    inclinado(0.3, 4, y, z, y + 0.024, z + 0.2, 'ladrillo', LADC);
  }
  caja(0.3, 4, 0, 3.6, 13.8, 14, 'liso', 0xa8683f);
  for (let i = 1; i < 9; i++) pano('frente', 0.3, 4, 1.5 + i * 0.23, 1.52 + i * 0.23, 13.79, 'liso', 0x69401f);

  // ---------- right pedestrian entrance ----------
  caja(16, 18.3, 0, 1.4, 1.65, 2.3, 'ladrillo', LADC);
  techo(16, 18.3, 1.7, 2.3, 1.43, 'liso', 0x47663a);
  for (let i = 0; i < 4; i++) caja(18.3, 19.7, 0, 0.18 * (i + 1), 2.0 + i * 0.35, 5.2, 'ladrillo', LAD2);
  caja(19.7, 20, 0, 3.4, 1.65, 6, 'ladrillo', LAD);
  caja(16, 19.7, 0, 3.4, 5.2, 6, 'liso', 0x27211f);
  ventana('frente', 16.2, 17.9, 0.8, 3.2, 5.2, {vidrio: VOSC, marco: NEGRO, nx: 6, ny: 1});
  ventana('frente', 18.1, 19.6, 0.75, 3.2, 5.2, {vidrio: VOSC, marco: NEGRO, nx: 4, ny: 1});
  caja(16, 20, 3.4, 3.95, 2.6, 6, 'concreto', 0xb3b1a8);
  // stepped brick arch and ironwork above the canopy
  for (let i = 0; i < 8; i++) {
    const a = 16.2 + i * 0.44, m = (i - 3.5) / 4;
    caja(a, a + 0.44, 3.95, 4.15 + 0.75 * Math.sqrt(1 - m * m), 3.4, 3.7, 'ladrillo', LADC);
  }
  baranda('frente', 16, 20, 3.95, 2.7, {alto: 0.8, color: NEGRO, cada: 0.18});

  // ---------- left side ----------
  caja(3.6, 4, B, T, 1.6, 3.8, 'ladrillo', LAD);
  caja(3.6, 4.9, T, 18.6, 1.6, 3.8, 'ladrillo', LAD);
  caja(3.7, 4.8, 18.6, 18.7, 1.7, 3.7, 'concreto', 0x55504a);
  for (let i = 0; i < 4; i++) {
    const y = 5.0 + i * 2.95;
    for (const z of [6.2, 10.6]) {
      ventana('izq', z, z + 1.3, y, y + 2.05, 4, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
      caja(3.65, 4, y - 0.12, y, z - 0.1, z + 1.4, 'concreto', GRIS);
      baranda('izq', z - 0.1, z + 1.4, y, 3.7, {alto: 0.95, color: NEGRO, cada: 0.14});
    }
  }
  for (let i = 0; i < 4; i++) {
    const y = 2.4 + i * 2.95;
    for (const z of [16, 20, 24, 27.6]) ventana('izq', z, z + 1.5, y, y + 1.5, 0.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 1.4, 3.1, y + 2.6 > 13 ? 11.6 : y + 2.6, y + 2.6 > 13 ? 13.1 : y + 4.1, 14, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- right side ----------
  for (let i = 0; i < 4; i++) {
    const y = 5.1 + i * 2.95;
    ventana('der', 3.4, 4.6, y, y + 2.0, 16, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
    caja(16, 16.35, y - 0.12, y, 3.3, 4.7, 'concreto', GRIS);
    baranda('der', 3.3, 4.7, y, 16.3, {alto: 0.95, color: NEGRO, cada: 0.14});
    ventana('der', 7.6, 8.4, y + 0.3, y + 1.9, 16, {vidrio: VID, marco: MARCO});
    ventana('der', 11.4, 12.2, y + 0.3, y + 1.9, 16, {vidrio: VID, marco: MARCO});
  }
  for (let i = 0; i < 4; i++) {
    const y = 2.4 + i * 2.95;
    for (const z of [17, 21, 25.5]) ventana('der', z, z + 1.2, y, y + 1.5, 19.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- back ----------
  for (let i = 0; i < 5; i++) {
    const y = 1.4 + i * 2.95;
    for (const x of [4.8, 8.8, 12.8]) ventana('fondo', x, x + 2.4, y, y + 1.6, 30.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    if (i < 4) {
      ventana('fondo', 1.5, 3.1, y, y + 1.6, 30.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      ventana('fondo', 16.9, 18.5, y, y + 1.6, 30.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // ---------- roof and parapets ----------
  techo(4.2, 15.8, 0.2, 30.1, T + 0.02, 'concreto', TECHO);
  caja(4, 12.8, T, P, 0, 0.2, 'ladrillo', LADC);
  caja(13.1, 16, T, P, 0, 0.2, 'ladrillo', LADC);
  caja(4, 4.2, T, P, 0.2, 30.3, 'ladrillo', LADC);
  caja(15.8, 16, T, P, 0.2, 30.3, 'ladrillo', LADC);
  caja(4.2, 15.8, T, P, 30.1, 30.3, 'ladrillo', LADC);
  baranda('frente', 5, 15.8, T, 0.9, {alto: 1.05, color: 0xc4cccc, vidrio: 0xc3d5d8});
  baranda('izq', 3.9, 13, T, 4.4, {alto: 1.05, color: 0xc4cccc, vidrio: 0xc3d5d8});
  // stair and lift housing, set back out of sight from the street
  caja(8, 12, T, 18.5, 15, 20, 'ladrillo', LAD2);
  techo(8, 12, 15, 20, 18.52, 'concreto', TECHO);
  pano('frente', 9.4, 10.4, T + 0.02, 18.4, 14.98, 'metal', 0x6b6b68);
  caja(12.8, 14, T, 18.2, 23, 24.4, 'ladrillo', LAD);
}

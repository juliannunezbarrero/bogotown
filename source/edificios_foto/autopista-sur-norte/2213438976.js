export const medidas = { ancho: 22, fondo: 29.2, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcfccc3, JUNTA = 0xaaa79e, OSCURO = 0x74503f, NARANJA = 0xb5653f;
  const VOL = 0x9f5a42, GRIS = 0x8b8f8f, GRIS2 = 0x747979, REMATE = 0xb9b3a7;
  const CUB = 0x8d8c87, VID = 0x35434b, MARCO = 0x4a4c4c;

  // parapet around a flat roof
  function pretil(x0, x1, z0, z1, y, h, mat, col){
    const t = 0.2;
    caja(x0, x1, y, y + h, z0, z0 + t, mat, col);
    caja(x0, x1, y, y + h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, mat, col);
  }

  // ---------- main white hall ----------
  caja(6.1, 19, 0, 5.0, 2.6, 18.3, 'liso', BLANCO);
  techo(6.3, 18.8, 2.8, 18.1, 5.02, 'concreto', CUB);
  pretil(6.1, 19, 2.6, 18.3, 5.0, 0.3, 'liso', BLANCO);
  caja(6.1, 19, 5.3, 5.37, 2.55, 2.82, 'metal', REMATE);
  // panel joints on the white wall
  for (const x of [7.5, 8.95, 14.65, 16.1, 17.55]) {
    caja(x - 0.02, x + 0.02, 0, 5.3, 2.57, 2.6, 'liso', JUNTA);
  }
  for (let z = 4.6; z < 18; z += 2) {
    caja(19, 19.02, 0, 5.3, z - 0.02, z + 0.02, 'liso', JUNTA);
    if (z < 13.5) caja(6.08, 6.1, 0, 5.3, z - 0.02, z + 0.02, 'liso', JUNTA);
  }
  // dark brick section, slightly proud and taller
  caja(10.4, 13.2, 0, 5.65, 2.35, 3.0, 'ladrillo', OSCURO);
  caja(10.36, 13.24, 5.65, 5.72, 2.31, 3.04, 'concreto', 0x8a6b5b);

  // ground-floor openings in the yard, behind the fence
  ventana('frente', 6.7, 8.7, 0.1, 2.4, 2.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 13.7, 15.7, 0.9, 2.4, 2.6, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 16.3, 18.5, 0.1, 2.4, 2.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});

  // ---------- brick volumes rising behind ----------
  caja(8.9, 9.9, 5.0, 7.5, 9, 13, 'ladrillo', VOL);
  caja(8.86, 9.94, 7.5, 7.58, 8.96, 13.04, 'concreto', REMATE);
  caja(9.9, 11.2, 5.0, 6.7, 9.6, 13, 'ladrillo', VOL);
  techo(9.9, 11.2, 9.6, 13, 6.72, 'concreto', CUB);

  caja(11.2, 14.4, 5.0, 8.2, 8.6, 15.5, 'ladrillo', 0xab6045);
  techo(11.4, 14.2, 8.8, 15.3, 8.22, 'concreto', CUB);
  pretil(11.2, 14.4, 8.6, 15.5, 8.2, 0.32, 'ladrillo', 0xab6045);
  caja(11.17, 14.43, 8.52, 8.6, 8.57, 8.83, 'concreto', REMATE);

  caja(14.4, 18.8, 5.0, 7.0, 10, 17.5, 'ladrillo', VOL);
  techo(14.6, 18.6, 10.2, 17.3, 7.02, 'concreto', CUB);
  pretil(14.4, 18.8, 10, 17.5, 7.0, 0.3, 'ladrillo', VOL);
  caja(14.4, 18.83, 7.3, 7.37, 9.97, 10.23, 'concreto', REMATE);
  ventana('der', 11.5, 13.3, 5.7, 6.5, 18.8, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 14.3, 16.1, 5.7, 6.5, 18.8, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- recessed left wing (dark brick, oblique corner) ----------
  caja(0, 6.1, 0, 5.0, 14.1, 18.3, 'ladrillo', OSCURO);
  caja(0, 2, 0, 5.0, 18.3, 26.6, 'ladrillo', OSCURO);
  techo(0, 6.1, 14.1, 18.3, 5.02, 'concreto', CUB);
  techo(0, 2, 18.3, 26.6, 5.02, 'concreto', CUB);
  cuad([0, 0, 12.5], [2, 0, 13.9], [2, 5.0, 13.9], [0, 5.0, 12.5], 'ladrillo', OSCURO);
  pano('izq', 12.5, 14.1, 0, 5.0, 0, 'ladrillo', OSCURO);
  pano('der', 13.9, 14.1, 0, 5.0, 2, 'ladrillo', OSCURO);
  cuad([0, 5.0, 12.5], [2, 5.0, 13.9], [2, 5.0, 14.1], [0, 5.0, 14.1], 'concreto', REMATE);
  caja(2, 6.1, 5.0, 5.25, 14.1, 14.3, 'ladrillo', OSCURO);
  caja(0, 0.2, 5.0, 5.25, 14.1, 26.6, 'ladrillo', OSCURO);
  // white panel next to the hall, with its low barred window
  caja(4.45, 5.5, 0, 4.6, 14.04, 14.1, 'liso', BLANCO);
  ventana('frente', 4.6, 5.35, 1.4, 2.5, 14.04, {vidrio: VID, marco: 0x8c8c86, nx: 3});
  ventana('frente', 2.9, 3.8, 1.6, 3.6, 14.1, {vidrio: VID, marco: MARCO, ny: 3});
  for (const z of [16, 19.5, 23]) {
    ventana('izq', z, z + 1.6, 3.1, 4.1, 0, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- rear volume ----------
  caja(2, 20.9, 0, 5.8, 18.3, 21.3, 'ladrillo', VOL);
  caja(2, 22, 0, 5.8, 21.3, 28.7, 'ladrillo', VOL);
  // slightly oblique back party wall
  cuad([2, 0, 28.7], [22, 0, 29.2], [22, 5.8, 29.2], [2, 5.8, 28.7], 'ladrillo', VOL);
  pano('der', 28.7, 29.2, 0, 5.8, 22, 'ladrillo', VOL);
  cuad([2, 5.8, 28.7], [22, 5.8, 28.7], [22, 5.8, 29.2], [12, 5.8, 28.95], 'concreto', REMATE);
  // low metal gable roof
  inclinado(2.2, 20.7, 5.82, 18.5, 6.7, 23.5, 'metal', 0xa3a5a2);
  inclinado(2.2, 20.7, 6.7, 23.5, 5.82, 28.5, 'metal', 0x9a9c99);
  for (const x of [2.2, 20.7]) {
    cuad([x, 5.78, 18.5], [x, 5.78, 28.5], [x, 6.7, 23.5], [x, 6.7, 23.5], 'ladrillo', VOL);
  }
  caja(2.2, 20.7, 6.62, 6.76, 23.38, 23.62, 'metal', GRIS);
  techo(20.7, 22, 21.3, 28.7, 5.82, 'concreto', CUB);
  caja(2, 19, 5.8, 6.05, 18.3, 18.5, 'ladrillo', VOL);
  for (const z of [22.3, 25.2]) {
    ventana('der', z, z + 1.8, 3.6, 4.7, 22, {vidrio: VID, marco: MARCO, nx: 3});
  }

  // rooftop equipment and skylights
  caja(7, 8.2, 5.0, 5.9, 11, 12.1, 'metal', 0xa9aaa6);
  for (const x of [7.2, 15.2, 17]) {
    caja(x, x + 1.1, 5.0, 5.2, 5.2, 7.4, 'metal', GRIS);
    techo(x + 0.08, x + 1.02, 5.28, 7.32, 5.22, 'vidrio', 0x7d949c);
  }

  // ---------- front yard and street enclosure ----------
  caja(6.1, 19, 0, 0.05, 0.1, 2.6, 'concreto', 0x96938b);
  caja(6.1, 6.25, 0, 2.6, 0.3, 2.6, 'ladrillo', NARANJA);
  caja(18.85, 19, 0, 2.6, 0.3, 2.6, 'ladrillo', NARANJA);

  // central orange brick wall
  caja(9.2, 15.5, 0, 2.6, 0.06, 0.3, 'ladrillo', NARANJA);
  caja(9.2, 15.5, 0, 0.16, 0.03, 0.06, 'concreto', 0x8f8579);
  caja(9.15, 15.55, 2.6, 2.68, 0.02, 0.34, 'concreto', REMATE);

  // grey ribbed metal gates
  function porton(a, b, hojas){
    caja(a, b, 0.05, 2.55, 0.16, 0.24, 'metal', GRIS2);
    const n = Math.round((b - a) / 0.2), w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * w + 0.03, a + (i + 1) * w - 0.05, 0.1, 2.5, 0.1, 0.16, 'metal', GRIS);
    }
    caja(a, b, 2.5, 2.6, 0.08, 0.26, 'metal', GRIS);
    caja(a, b, 0, 0.1, 0.08, 0.26, 'metal', GRIS2);
    for (let i = 0; i <= hojas; i++) {
      const x = a + 0.06 + (b - a - 0.12) * i / hojas;
      caja(x - 0.06, x + 0.06, 0, 2.64, 0.05, 0.28, 'metal', GRIS2);
    }
  }
  porton(6.1, 9.2, 2);
  porton(15.5, 19, 2);

  // security posts with angled tips and wires on top of the enclosure
  for (let i = 0; i < 6; i++) {
    const x = 6.3 + i * 2.48;
    caja(x - 0.025, x + 0.025, 2.55, 3.7, 0.17, 0.22, 'metal', 0x55585a);
    cuad([x - 0.025, 3.7, 0.2], [x + 0.025, 3.7, 0.2],
         [x + 0.025, 3.98, 0.02], [x - 0.025, 3.98, 0.02], 'metal', 0x55585a);
  }
  for (const y of [2.95, 3.3, 3.65]) {
    caja(6.3, 18.7, y, y + 0.012, 0.19, 0.202, 'metal', 0x6d7072);
  }
}

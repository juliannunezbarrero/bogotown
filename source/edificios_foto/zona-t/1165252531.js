export const medidas = { ancho: 10.5, fondo: 26.9, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9b97, GRIS2 = 0x8d8e8c, CREMA = 0xe6e3d6, JUNTA = 0xbab7aa;
  const VID = 0x3d444b, MARCO = 0x24262a, NEGRO = 0x25272b;
  const Y0 = 4.5, PISO = 2.85, HV = 1.4, N = 6;
  const YT = Y0 + PISO * (N - 1) + HV; // head of the top windows
  const YR = YT + 0.65;                // roof edge

  // ---------- Ground floor ----------
  caja(0, 0.5, 0, 3.1, 0.6, 7, 'liso', CREMA);
  caja(4.2, 8.8, 0, 3.1, 0.6, 7, 'liso', CREMA);
  caja(0.5, 4.2, 2.45, 3.1, 0.6, 7, 'liso', CREMA);
  caja(0.5, 4.2, 0, 2.45, 1.4, 7, 'liso', 0x35332f);
  caja(0.5, 4.2, 0, 0.15, 0.3, 1.4, 'concreto', 0xa9abab);
  // dark glazed entrance
  ventana('frente', 0.55, 2.2, 0.15, 2.43, 1.4, {vidrio: 0x25272a, marco: 0x191a1c, nx: 2});
  ventana('frente', 2.2, 3.4, 0.15, 2.43, 1.4, {vidrio: 0x2b2c2e, marco: 0x191a1c, nx: 2});
  ventana('frente', 3.4, 4.15, 0.15, 2.43, 1.4, {vidrio: 0x25272a, marco: 0x191a1c});
  caja(2.72, 2.76, 0.95, 1.45, 1.28, 1.4, 'metal', 0xb5b5b0);
  caja(2.84, 2.88, 0.95, 1.45, 1.28, 1.4, 'metal', 0xb5b5b0);
  aviso('frente', 1.75, 3.75, 2.6, 2.95, 0.57, 'Orión  78-32', {fondo: CREMA, tinta: 0x2a2826});
  // grey stone panel
  caja(5.6, 7.9, 0.1, 2.75, 0.5, 0.6, 'concreto', 0x7f8486);
  pano('frente', 6.74, 6.76, 0.1, 2.75, 0.49, 'liso', 0x6c7173);
  pano('frente', 5.6, 7.9, 1.42, 1.44, 0.49, 'liso', 0x6c7173);
  // end pier
  caja(8.8, 9.25, 0, 3.1, 0.35, 1.5, 'concreto', 0xb3b2ab);

  // rear ground floor and covered parking
  caja(0, 6.2, 0, 3.1, 7, 26.8, 'liso', 0xc9c6ba);
  for (const z of [2.3, 8.6, 15.4, 20.8, 26.2]) {
    caja(9.8, 10.4, 0, 3.1, z, z + 0.6, 'concreto', GRIS);
  }
  for (const z of [8.6, 15.4, 20.8]) {
    pano('der', z - 0.03, z + 0.03, 0, 3.1, 6.22, 'liso', JUNTA);
  }
  ventana('der', 10, 14, 1.5, 2.4, 6.2, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('fondo', 1, 5, 1.2, 2.5, 26.8, {vidrio: VID, marco: MARCO, nx: 4});

  // black vehicle gate under the overhang
  caja(9.25, 10.45, 0.12, 0.22, 1.2, 1.27, 'metal', NEGRO);
  caja(9.25, 10.45, 1.95, 2.05, 1.2, 1.27, 'metal', NEGRO);
  caja(9.25, 10.45, 0.4, 1.8, 1.24, 1.27, 'metal', NEGRO);
  for (let i = 0; i < 8; i++) {
    const x = 9.27 + i * 0.155;
    caja(x, x + 0.07, 0, 2.3, 1.16, 1.24, 'metal', NEGRO);
  }

  // ---------- Upper body ----------
  caja(0.03, 10.25, 3.7, YT, 0.15, 26.75, 'liso', 0xc9c7bd);
  caja(0, 10.5, 3.1, 3.7, -0.15, 26.9, 'concreto', GRIS);
  caja(0, 10.5, YT, YR, -0.15, 26.9, 'concreto', GRIS);
  // left party wall
  caja(0, 0.12, 3.7, YT, 0, 26.9, 'concreto', 0xb4b2a9);

  // projecting cream spandrels
  for (let i = 0; i < N; i++) {
    const a = i === 0 ? 3.7 : Y0 + PISO * (i - 1) + HV;
    const b = Y0 + PISO * i;
    caja(0.05, 10.38, a, b, 0, 26.88, 'liso', CREMA);
    const cortes = i === 0 ? [0.5] : [0.33, 0.7];
    for (const f of cortes) {
      const y = a + (b - a) * f;
      pano('frente', 0.6, 5.0, y, y + 0.02, -0.01, 'liso', JUNTA);
      pano('frente', 5.6, 10.38, y, y + 0.02, -0.01, 'liso', JUNTA);
      pano('der', 0, 2.3, y, y + 0.02, 10.39, 'liso', JUNTA);
      pano('der', 2.9, 8.6, y, y + 0.02, 10.39, 'liso', JUNTA);
      pano('der', 15.8, 26.3, y, y + 0.02, 10.39, 'liso', JUNTA);
    }
  }

  // grey columns: front
  caja(0, 0.6, 3.7, YT, -0.15, 0.4, 'concreto', GRIS);
  caja(5.0, 5.6, 3.7, YT, -0.15, 0.4, 'concreto', GRIS);
  // right side
  caja(10, 10.5, 3.7, YT, 2.3, 2.9, 'concreto', GRIS);
  caja(10, 10.5, 3.7, YT, 20.8, 21.3, 'concreto', GRIS);
  caja(10, 10.5, 3.7, YT, 26.3, 26.9, 'concreto', GRIS);
  // back
  caja(0, 0.6, 3.7, YT, 26.5, 26.9, 'concreto', GRIS);
  caja(5.0, 5.6, 3.7, YT, 26.5, 26.9, 'concreto', GRIS);
  // grey service wall on the right side
  caja(9.8, 10.42, 3.7, YT, 8.6, 15.8, 'concreto', GRIS2);

  // ---------- Window bands ----------
  for (let i = 0; i < N; i++) {
    const a = Y0 + PISO * i, b = a + HV;
    const o = {vidrio: VID, marco: MARCO, grosor: 0.06};
    const v = (cara, p0, p1, p, nx) =>
      ventana(cara, p0, p1, a, b, p, {...o, nx});
    v('frente', 0.6, 5.0, 0.15, 5);
    v('frente', 5.6, 10.25, 0.15, 5);
    // narrow sliding-sash uprights
    caja(1.98, 2.04, a, b, 0.08, 0.15, 'metal', MARCO);
    caja(7.05, 7.11, a, b, 0.08, 0.15, 'metal', MARCO);
    // glazed corner return and side bays
    v('der', 0.15, 2.3, 10.25, 3);
    v('der', 2.9, 8.6, 10.25, 5);
    v('der', 15.8, 20.8, 10.25, 5);
    v('der', 21.3, 26.3, 10.25, 5);
    // corner post
    caja(10.2, 10.31, a, b, 0.09, 0.2, 'metal', MARCO);
    // small service windows
    for (const z of [9.5, 12.6]) {
      ventana('der', z, z + 2.1, a + 0.45, a + 1.2, 10.42,
        {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3});
    }
    // back
    v('fondo', 0.6, 5.0, 26.75, 5);
    v('fondo', 5.6, 10.25, 26.75, 5);
  }

  // letting signs in the first-floor windows
  aviso('frente', 7.52, 8.36, Y0 + 0.12, Y0 + 0.95, 0.07, 'SE ARRIENDA 311 481 5504', {fondo: 0xd9c9b4, tinta: 0xc2482e});
  aviso('frente', 8.5, 9.28, Y0 + 0.12, Y0 + 0.8, 0.07, 'SE ARRIENDA 311 481 5504', {fondo: 0xe3d3dc, tinta: 0xa02a50});

  // ---------- Roof ----------
  techo(0.2, 10.3, 0.1, 26.7, YR + 0.02, 'concreto', 0x85857f);
  const rb = {alto: 0.8, color: 0x55585b, cada: 1.3};
  baranda('frente', 0.1, 10.4, YR, 0, rb);
  baranda('der', 0, 26.75, YR, 10.38, rb);
  baranda('izq', 0, 26.75, YR, 0.12, rb);
  baranda('fondo', 0.1, 10.4, YR, 26.75, rb);
  // stair and lift housing, set back from the street
  caja(3.2, 7.6, YR, 22.75, 10, 15, 'liso', 0xc4c2b8);
  caja(3.1, 7.7, 22.75, 22.9, 9.9, 15.1, 'concreto', GRIS);
  pano('frente', 4.2, 5.1, YR + 0.02, YR + 1.85, 9.98, 'metal', 0x55585b);
  ventana('der', 11.2, 13.4, YR + 0.9, YR + 1.5, 7.6, {vidrio: VID, marco: MARCO, nx: 3});
}

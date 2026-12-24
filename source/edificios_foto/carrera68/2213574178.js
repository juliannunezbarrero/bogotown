export const medidas = { ancho: 10.5, fondo: 14.8, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x86493a, LAD2 = 0x6f3b30, BANDA = 0xa89c8a, MARCO = 0x5d5148;
  const VERDE = 0x86c56c, BEIGE = 0xa69a7c, BEIGE2 = 0x8d8268, OSC = 0x25231f;
  const CLARO = 0xaeb4b0, VID = 0x4a5558, CORT = 0xd2d0c6;
  const XL = 0.1, XR = 8.5, ZB = 14.8, Y1 = 3.0, YR = 8.5, YP = 9.2;

  // ---------- main volumes (with the light-well notch on the left) ----------
  caja(XL, 7.9, 0, Y1, 1.0, 5.7, 'ladrillo', LAD2);
  caja(0.8, 7.9, 0, Y1, 5.7, 8.2, 'ladrillo', LAD2);
  caja(XL, 7.9, 0, Y1, 8.2, ZB, 'ladrillo', LAD2);
  caja(XL, XR, Y1, YR, 0, 5.7, 'ladrillo', LAD);
  caja(0.8, XR, Y1, YR, 5.7, 8.2, 'ladrillo', LAD);
  caja(XL, XR, Y1, YR, 8.2, ZB, 'ladrillo', LAD);
  // soffit of the overhang
  cuad([XL, 2.99, 0], [XR, 2.99, 0], [XR, 2.99, 1.65], [XL, 2.99, 1.65], 'concreto', 0x8f877b);

  // ---------- roof and parapets ----------
  techo(0.8, XR - 0.15, 0.15, ZB - 0.15, YR + 0.02, 'concreto', 0x8b8780);
  caja(XL, XR, YR, YP, 0, 0.18, 'ladrillo', LAD);
  caja(XR - 0.18, XR, YR, YP, 0.18, ZB, 'ladrillo', LAD);
  caja(XL, XR - 0.18, YR, YP, ZB - 0.18, ZB, 'ladrillo', LAD);
  caja(XL, XR, YP, YP + 0.04, 0, 0.2, 'concreto', 0x75594d);
  caja(XR - 0.2, XR, YP, YP + 0.04, 0.2, ZB, 'concreto', 0x75594d);
  // raised pier at the left end and green terrace walls
  caja(XL, 0.65, YR, 10.1, 0, 0.35, 'ladrillo', LAD);
  caja(XL, 0.28, YR, 9.95, 0.35, 5.7, 'liso', VERDE);
  caja(0.8, 0.98, YR, 9.8, 5.52, 8.38, 'liso', VERDE);
  caja(XL, 0.8, YR, 9.8, 5.52, 5.7, 'liso', VERDE);
  caja(XL, 0.8, YR, 9.8, 8.2, 8.38, 'liso', VERDE);
  caja(XL, 0.28, YR, 9.8, 8.38, ZB - 0.18, 'liso', VERDE);
  caja(0.98, 5.6, YR, 9.75, 8.2, 8.38, 'liso', VERDE);
  caja(0.98, 5.65, 9.75, 9.82, 8.15, 8.43, 'concreto', 0x9aa38f);

  // ---------- upper storeys ----------
  const pisos = [[4.2, 5.7], [6.6, 8.1]];
  const lat = [[4.3, 6.0], [6.7, 8.5], [9.3, 11.1], [12.0, 13.9]];
  for (let f = 0; f < 2; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    // continuous pale lintel line, wrapping the corner
    caja(XL, XR + 0.06, y1, y1 + 0.09, -0.06, 0.02, 'concreto', BANDA);
    caja(XR - 0.02, XR + 0.06, y1, y1 + 0.09, 0.02, ZB, 'concreto', BANDA);
    // brick sills
    caja(0.72, 3.03, y0 - 0.12, y0, -0.09, 0.02, 'ladrillo', LAD2);
    caja(3.57, XR + 0.08, y0 - 0.12, y0, -0.09, 0.02, 'ladrillo', LAD2);
    caja(XR - 0.02, XR + 0.08, y0 - 0.12, y0, 0.02, 3.65, 'ladrillo', LAD2);

    // front, left window
    if (f === 1) {
      ventana('frente', 0.8, 1.2, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
      ventana('frente', 1.2, 2.55, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
      ventana('frente', 2.55, 2.95, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
    } else {
      ventana('frente', 0.8, 1.3, y0, y1, 0, {vidrio: VID, marco: MARCO});
      ventana('frente', 1.3, 2.4, y0, y1, 0, {vidrio: VID, marco: MARCO});
      ventana('frente', 2.4, 2.95, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
      pano('frente', 1.62, 2.1, y0 + 0.08, y1 - 0.08, -0.035, 'liso', CORT);
    }
    // front, long corner window
    if (f === 1) {
      ventana('frente', 3.65, 4.0, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
      ventana('frente', 4.0, 5.85, y0, y1, 0, {vidrio: VID, marco: MARCO});
      pano('frente', 4.08, 5.77, y0 + 0.8, y1 - 0.08, -0.035, 'liso', 0xbfc2bd);
      ventana('frente', 5.85, 7.95, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
      for (let k = 1; k < 7; k++)
        pano('frente', 5.93, 7.87, y0 + k * 0.2, y0 + k * 0.2 + 0.02, -0.035, 'liso', 0x92968f);
      ventana('frente', 7.95, 8.46, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
    } else {
      ventana('frente', 3.65, 3.98, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
      ventana('frente', 3.98, 5.85, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', 5.85, 7.9, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', 7.9, 8.46, y0, y1, 0, {vidrio: CLARO, marco: MARCO});
      pano('frente', 5.05, 5.72, y0 + 0.08, y1 - 0.08, -0.035, 'liso', CORT);
      pano('frente', 6.98, 7.3, y0 + 0.08, y1 - 0.08, -0.035, 'liso', CORT);
    }
    // right side: corner window and four more
    ventana('der', 0.04, 0.95, y0, y1, XR, {vidrio: CLARO, marco: MARCO});
    ventana('der', 0.95, 2.2, y0, y1, XR, {vidrio: CLARO, marco: MARCO});
    ventana('der', 2.2, 3.55, y0, y1, XR, {vidrio: CLARO, marco: MARCO});
    for (let i = 0; i < lat.length; i++) {
      const a = lat[i][0], b = lat[i][1];
      ventana('der', a, b, y0, y1, XR, {vidrio: i % 2 ? CLARO : 0x7f8a8b, marco: MARCO, nx: 2});
      caja(XR - 0.02, XR + 0.08, y0 - 0.12, y0, a - 0.06, b + 0.06, 'ladrillo', LAD2);
    }
    // back and light well
    ventana('fondo', 1.4, 3.0, y0 + 0.1, y1, ZB - 0.07, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 5.4, 7.0, y0 + 0.1, y1, ZB - 0.07, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 6.3, 7.6, y0 + 0.2, y1, 0.8, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // pale edge of the first slab
  caja(XL, XR + 0.03, Y1, Y1 + 0.07, -0.03, 0.02, 'concreto', 0x9b7f6c);
  caja(XR - 0.02, XR + 0.03, Y1, Y1 + 0.07, 0.02, ZB, 'concreto', 0x9b7f6c);
  // small lamp on the facade
  caja(4.2, 4.38, 3.45, 3.6, -0.16, 0.01, 'metal', 0x2c2826);

  // ---------- ground floor, front (z = 1.0) ----------
  const G = 1.0;
  // entrance door
  caja(0.35, 1.4, 0, 2.75, G - 0.05, G + 0.02, 'metal', BEIGE2);
  pano('frente', 0.43, 1.32, 0.05, 2.1, G - 0.06, 'metal', BEIGE);
  pano('frente', 0.43, 1.32, 2.18, 2.67, G - 0.06, 'vidrio', 0x4d5048);
  for (let i = 1; i < 7; i++)
    caja(0.43 + i * 0.127 - 0.012, 0.43 + i * 0.127 + 0.012, 2.18, 2.67, G - 0.08, G - 0.04, 'metal', BEIGE);
  pano('frente', 0.62, 1.13, 1.2, 1.9, G - 0.065, 'vidrio', 0x6b6a5a);
  caja(0.86, 0.89, 0.1, 2.1, G - 0.08, G - 0.05, 'metal', BEIGE2);
  // utility meters
  rejilla(1.6, 2.2, 1.1, 2.0, 2, 2, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, G - 0.08, G + 0.01, 'metal', 0xb9b8ae);
    pano('frente', a0 + 0.07, a1 - 0.07, y0 + 0.18, y1 - 0.07, G - 0.085, 'vidrio', 0x3c4144);
  }, {margenX: 0.03, margenY: 0.03});
  // blue and white poster
  caja(2.6, 3.65, 2.15, 2.75, G - 0.05, G + 0.01, 'liso', 0xc5d5df);
  pano('frente', 2.65, 3.6, 2.2, 2.42, G - 0.055, 'liso', 0x3d6f9c);
  cuad([2.85, 2.42, G - 0.057], [3.2, 2.42, G - 0.057], [3.08, 2.68, G - 0.057], [2.95, 2.66, G - 0.057], 'liso', 0x27384c);
  caja(3.85, 4.2, 2.3, 2.5, G - 0.04, G + 0.01, 'liso', 0x3a3030);
  // roller shutter
  caja(4.38, 4.46, 0, 2.5, G - 0.07, G + 0.01, 'metal', 0x6d6555);
  caja(7.32, 7.4, 0, 2.5, G - 0.07, G + 0.01, 'metal', 0x6d6555);
  pano('frente', 4.46, 7.32, 0, 2.5, G - 0.02, 'metal', 0x978b73);
  for (let i = 0; i < 20; i++)
    caja(4.46, 7.32, 0.03 + i * 0.123, 0.09 + i * 0.123, G - 0.045, G - 0.01, 'metal', 0xa3977e);
  // main sign
  caja(4.3, 7.4, 2.5, 2.95, G - 0.12, G + 0.01, 'liso', 0xd9dcda);
  aviso('frente', 4.34, 7.36, 2.53, 2.92, G - 0.13, 'Casa de Oración', {fondo: 0xe3e6e4, tinta: 0x1c2b3d});
  // address plate on the pier
  caja(7.5, 7.8, 2.5, 2.65, G - 0.03, G + 0.01, 'liso', 0xd6d3c8);
  // plinth
  caja(1.4, 4.38, 0, 0.25, G - 0.04, G + 0.01, 'concreto', 0x6b6059);

  // ---------- lean-to garage on the right ----------
  const GX0 = 7.9, GX1 = 10.38, GZ = 1.6, YA = 2.25;
  caja(GX0, GX1, 0, YA, GZ, ZB, 'ladrillo', LAD2);
  // dark gable with bars, front and back
  const ySl = x => x <= XR ? 2.98 : 2.98 - (x - XR) * 0.315;
  cuad([GX0, YA, GZ], [XR, YA, GZ], [XR, 2.98, GZ], [GX0, 2.98, GZ], 'liso', OSC);
  cuad([XR, YA, GZ], [GX1, YA, GZ], [GX1, ySl(GX1), GZ], [XR, 2.98, GZ], 'liso', OSC);
  cuad([GX0, YA, ZB], [XR, YA, ZB], [XR, 2.98, ZB], [GX0, 2.98, ZB], 'ladrillo', LAD2);
  cuad([XR, YA, ZB], [GX1, YA, ZB], [GX1, ySl(GX1), ZB], [XR, 2.98, ZB], 'ladrillo', LAD2);
  cuad([GX1, YA, GZ], [GX1, YA, ZB], [GX1, ySl(GX1), ZB], [GX1, ySl(GX1), GZ], 'metal', 0x4a4540);
  for (let i = 0; i < 16; i++) {
    const x = GX0 + 0.08 + i * 0.152;
    caja(x, x + 0.03, YA - 0.02, ySl(x + 0.03), GZ - 0.04, GZ + 0.01, 'metal', BEIGE);
  }
  // sheet roof with ribs and front fascia
  cuad([XR, 3.0, 1.42], [10.5, 2.37, 1.42], [10.5, 2.37, ZB], [XR, 3.0, ZB], 'metal', 0x77716a);
  cuad([XR, 3.0, 1.42], [10.5, 2.37, 1.42], [10.5, 2.29, 1.42], [XR, 2.92, 1.42], 'metal', 0x544f49);
  cuad([10.5, 2.37, 1.42], [10.5, 2.37, ZB], [10.5, 2.29, ZB], [10.5, 2.29, 1.42], 'metal', 0x544f49);
  for (let i = 0; i < 26; i++) {
    const z = 1.6 + i * 0.51;
    cuad([XR, 3.015, z], [10.5, 2.385, z], [10.5, 2.385, z + 0.09], [XR, 3.015, z + 0.09], 'metal', 0x918a81);
  }
  // garage doors
  caja(8.0, 10.2, 0, 2.22, GZ - 0.05, GZ + 0.01, 'metal', BEIGE2);
  rejilla(8.04, 10.16, 0.05, 2.18, 3, 1, (a0, a1, y0, y1, i) => {
    caja(a0, a1, y0, y1, GZ - 0.08, GZ - 0.04, 'metal', 0xafa384);
    pano('frente', a0 + 0.08, a1 - 0.08, 1.65, 2.05, GZ - 0.085, 'vidrio', 0x34342f);
    for (let k = 1; k < 5; k++) {
      const x = a0 + 0.08 + k * (a1 - a0 - 0.16) / 5;
      caja(x - 0.012, x + 0.012, 1.65, 2.05, GZ - 0.1, GZ - 0.07, 'metal', 0xafa384);
    }
    for (let k = 1; k < 4; k++) {
      const x = a0 + k * (a1 - a0) / 4;
      pano('frente', x - 0.01, x + 0.01, 0.12, 1.55, GZ - 0.084, 'metal', BEIGE2);
    }
  }, {margenX: 0.015, margenY: 0});
  aviso('frente', 8.88, 9.32, 1.72, 1.98, GZ - 0.11, 'P', {fondo: 0xe8e4df, tinta: 0xb02a2a});
  // side of the garage: brick base, beige sheet panels, brick piers
  const n = 5, L = (ZB - GZ) / n;
  for (let i = 0; i < n; i++) {
    const a = GZ + i * L + 0.3, b = GZ + (i + 1) * L;
    pano('der', a, b, 1.0, 2.2, GX1 + 0.02, 'metal', 0x716a55);
    caja(GX1 - 0.01, GX1 + 0.05, 0.94, 1.02, a, b, 'metal', 0x4d483d);
    for (let k = 1; k < 5; k++) {
      const z = a + k * (b - a) / 5;
      caja(GX1 - 0.01, GX1 + 0.04, 1.0, 2.2, z - 0.02, z + 0.02, 'metal', 0x565040);
    }
    caja(GX1 - 0.01, GX1 + 0.06, 0, 2.27, a - 0.3, a, 'ladrillo', LAD);
  }
}

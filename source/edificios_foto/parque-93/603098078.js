export const medidas = { ancho: 16.0, fondo: 29.7, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694c, LAD2 = 0x92573f, MARCO = 0x37312d, VID = 0x8fa3ad;
  const MAD = 0xb8752f, MAD2 = 0x8f5820, GRIS = 0x8d8880, OSC = 0x2f2a27;
  const XL = 4.1, XR = 15.8, XB = 0.1, ZB = 29.5, ZS = 5.7;
  const T = 11.75, H = 12.3;
  const base = [3.2, 6.15, 9.1];
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx || 1, ny: ny || 1 });

  // ---------- Main volumes ----------
  caja(XL, XR, 0, T, 0.9, ZS, 'ladrillo', LAD);
  caja(XB, XR, 0, T, ZS, ZB, 'ladrillo', LAD);
  // projecting left bay and slightly set back right part
  caja(4.9, 9.2, 0, H, 0, 0.9, 'ladrillo', LAD);
  caja(11.0, XR, 0, H, 0.5, 0.9, 'ladrillo', LAD);
  // chamfered left corner
  cuad([XL, 0, 0.9], [4.9, 0, 0], [4.9, H, 0], [XL, H, 0.9], 'ladrillo', LAD);
  cuad([XL, H, 0.9], [4.5, H, 0.45], [4.9, H, 0], [4.9, H, 0.9], 'ladrillo', LAD2);
  // oblique wall above the entrance
  cuad([9.2, 0, 0], [11, 0, 0.5], [11, H, 0.5], [9.2, H, 0], 'ladrillo', LAD);
  cuad([9.2, H, 0], [11, H, 0.5], [11, H, 0.9], [9.2, H, 0.9], 'ladrillo', LAD2);

  // ---------- Parapets and flat roof ----------
  caja(XL, XR, T, H, 0.9, 1.15, 'ladrillo', LAD);
  caja(XR - 0.25, XR, T, H, 1.15, ZB, 'ladrillo', LAD);
  caja(XL, XL + 0.25, T, H, 1.15, ZS, 'ladrillo', LAD);
  caja(XB, XL + 0.25, T, H, ZS, ZS + 0.25, 'ladrillo', LAD);
  caja(XB, XB + 0.25, T, H, ZS + 0.25, ZB, 'ladrillo', LAD);
  caja(XB + 0.25, XR - 0.25, T, H, ZB - 0.25, ZB, 'ladrillo', LAD);
  techo(XL + 0.25, XR - 0.25, 1.15, ZS + 0.25, T + 0.02, 'concreto', GRIS);
  techo(XB + 0.25, XR - 0.25, ZS + 0.25, ZB - 0.25, T + 0.02, 'concreto', GRIS);
  // soldier-course coping
  caja(4.9, 9.2, H - 0.22, H, -0.05, 0, 'ladrillo', LAD2);
  caja(11, XR, H - 0.22, H, 0.45, 0.5, 'ladrillo', LAD2);
  caja(XR, XR + 0.05, H - 0.18, H, 0.5, ZB, 'metal', 0x5a4a42);
  caja(XL - 0.05, XL, H - 0.22, H, 0.9, ZS, 'ladrillo', LAD2);
  caja(XB - 0.05, XB, H - 0.22, H, ZS, ZB, 'ladrillo', LAD2);

  // ---------- Roof tower with openings, and glazed lantern ----------
  caja(9.7, 11.9, T, 14.9, 4.0, 6.4, 'ladrillo', LAD);
  caja(9.5, 12.1, 14.9, 15.15, 3.8, 6.6, 'ladrillo', LAD2);
  caja(10.1, 11.5, 15.15, 15.4, 4.4, 6.0, 'ladrillo', LAD);
  for (let i = 0; i < 3; i++) {
    const a = 9.95 + i * 0.65;
    pano('frente', a, a + 0.38, 14.0, 14.6, 3.98, 'liso', OSC);
    pano('fondo', a, a + 0.38, 14.0, 14.6, 6.42, 'liso', OSC);
    const b = 4.25 + i * 0.7;
    pano('izq', b, b + 0.4, 14.0, 14.6, 9.68, 'liso', OSC);
    pano('der', b, b + 0.4, 14.0, 14.6, 11.92, 'liso', OSC);
  }
  caja(8.0, 9.7, T, 14.0, 4.4, 6.2, 'ladrillo', LAD);
  ventana('frente', 8.15, 9.55, 12.5, 13.85, 4.4, op(2, 1));
  ventana('izq', 4.55, 6.05, 12.5, 13.85, 8.0, op(2, 1));
  // rear stair / machine room
  caja(5.5, 9.0, T, 13.7, 18.5, 22.5, 'ladrillo', LAD2);
  techo(5.5, 9.0, 18.5, 22.5, 13.72, 'concreto', GRIS);

  // ---------- Main facade: three upper storeys ----------
  for (let f = 0; f < 3; f++) {
    const y0 = base[f] + 0.35, y1 = base[f] + 2.5;
    ventana('frente', 5.05, 6.95, y0, y1, 0, op(2, 1));
    ventana('frente', 7.35, 8.95, y0, y1, 0, op(2, 1));
    ventana('frente', 11.5, 13.2, y0, y1, 0.5, op(2, 1));
    ventana('frente', 13.6, 15.2, y0, y1, 0.5, op(2, 1));
    // brick sills
    caja(4.95, 9.1, y0 - 0.22, y0 - 0.02, -0.08, 0, 'ladrillo', LAD2);
    caja(11.35, 15.35, y0 - 0.22, y0 - 0.02, 0.42, 0.5, 'ladrillo', LAD2);
    // brick lintels
    pano('frente', 4.95, 9.1, y1 + 0.03, y1 + 0.23, -0.015, 'ladrillo', LAD2);
    pano('frente', 11.35, 15.35, y1 + 0.03, y1 + 0.23, 0.485, 'ladrillo', LAD2);
  }

  // ---------- Ground floor ----------
  ventana('frente', 5.2, 7.3, 0.35, 2.6, 0, op(4, 1));
  for (let i = 0; i < 13; i++) {
    const a = 5.3 + i * 0.155;
    caja(a, a + 0.03, 0.35, 2.6, -0.08, 0, 'metal', 0x4a4540);
  }
  ventana('frente', 7.9, 8.6, 1.5, 2.6, 0, op(1, 1));

  // glass entrance on the oblique wall
  const obl = (t0, t1, y0, y1, d, mat, col) => {
    const x = t => 9.2 + 1.8 * t, z = t => 0.5 * t - d;
    cuad([x(t0), y0, z(t0)], [x(t1), y0, z(t1)], [x(t1), y1, z(t1)], [x(t0), y1, z(t0)], mat, col);
  };
  obl(0.08, 0.92, 0, 2.55, 0.02, 'metal', MARCO);
  obl(0.12, 0.48, 0.08, 2.47, 0.04, 'vidrio', VID);
  obl(0.52, 0.88, 0.08, 2.47, 0.04, 'vidrio', VID);
  obl(0.44, 0.46, 0.9, 1.5, 0.06, 'metal', 0xc0c0bc);
  obl(0.54, 0.56, 0.9, 1.5, 0.06, 'metal', 0xc0c0bc);
  caja(9.2, 11.0, 2.6, 3.15, -0.05, 0.5, 'ladrillo', LAD);
  aviso('frente', 9.3, 10.9, 2.68, 3.07, -0.07, 'Torre del Este', { fondo: LAD, tinta: 0x2b2320 });

  // timber garage door, front right
  caja(11.6, 15.3, 0, 2.6, 0.44, 0.5, 'liso', MAD);
  for (let i = 0; i <= 18; i++) {
    const a = 11.6 + i * 0.2;
    pano('frente', a, a + 0.03, 0.03, 2.57, 0.43, 'liso', MAD2);
  }
  caja(11.5, 15.4, 2.6, 2.72, 0.4, 0.5, 'metal', MARCO);
  caja(11.5, 11.6, 0, 2.6, 0.4, 0.5, 'metal', MARCO);
  caja(15.3, 15.4, 0, 2.6, 0.4, 0.5, 'metal', MARCO);
  // wall lamps
  for (const x of [7.6, 9.05]) caja(x - 0.05, x + 0.05, 2.85, 3.0, -0.4, 0, 'metal', OSC);
  caja(13.3, 13.45, 2.85, 3.0, 0.15, 0.5, 'metal', OSC);

  // ---------- Right side ----------
  for (let f = 0; f < 3; f++) {
    const b = base[f], y0 = b + 0.3, y1 = b + 2.45;
    const chicas = [[3.0, 3.95, 1], [4.4, 5.8, 2], [21.9, 22.6, 1], [26.0, 26.6, 1]];
    for (const [a, c, n] of chicas) {
      ventana('der', a, c, b + 1.35, b + 2.4, XR, op(n, 1));
      pano('der', a - 0.08, c + 0.08, b + 2.43, b + 2.63, XR + 0.015, 'ladrillo', LAD2);
    }
    // large windows with a narrow casement next to the fixed pane
    const grandes = [[8.0, 8.6, 10.9], [15.2, 15.75, 17.6], [18.8, 19.35, 21.2], [23.6, 24.1, 25.3]];
    for (const [a, m, c] of grandes) {
      ventana('der', a, m, y0, y1, XR, op(1, 2));
      ventana('der', m, c, y0, y1, XR, op(1, 1));
      pano('der', a - 0.1, c + 0.1, y1 + 0.03, y1 + 0.23, XR + 0.015, 'ladrillo', LAD2);
      caja(XR, XR + 0.08, y0 - 0.12, y0, a - 0.05, c + 0.05, 'ladrillo', LAD2);
    }
    ventana('der', 13.6, 14.6, y0, y1, XR, op(1, 2));
    ventana('der', 27.3, 28.6, y0, y1, XR, op(2, 1));
  }
  // side timber gate
  caja(XR, XR + 0.05, 0, 2.6, 1.3, 4.6, 'liso', MAD);
  for (let i = 0; i <= 16; i++) {
    const a = 1.3 + i * 0.2;
    pano('der', a, a + 0.03, 0.03, 2.57, XR + 0.06, 'liso', MAD2);
  }
  caja(XR, XR + 0.08, 2.6, 2.72, 1.2, 4.7, 'metal', MARCO);
  caja(XR, XR + 0.08, 0, 2.6, 4.6, 4.7, 'metal', MARCO);
  // downpipe
  caja(XR, XR + 0.07, 2.72, H - 0.18, 1.5, 1.58, 'metal', 0x9a6048);

  // ---------- Left side ----------
  for (let f = 0; f < 3; f++) {
    const b = base[f];
    ventana('izq', 2.9, 3.6, b + 1.35, b + 2.35, XL, op(1, 1));
    ventana('izq', 4.1, 5.4, b + 1.35, b + 2.35, XL, op(2, 1));
    pano('izq', 2.8, 5.5, b + 2.4, b + 2.6, XL - 0.015, 'ladrillo', LAD2);
    // front of the set back wing
    ventana('frente', 1.1, 3.1, b + 0.7, b + 2.4, ZS, op(2, 1));
    // rear stretch
    for (const z of [9, 15, 21, 26]) {
      ventana('izq', z, z + 1.4, b + 1.2, b + 2.4, XB, op(2, 1));
    }
  }
  ventana('izq', 3.5, 5.4, 0.4, 2.5, XL, op(3, 1));
  ventana('frente', 1.1, 3.1, 0.7, 2.4, ZS, op(2, 1));

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    const b = base[f];
    rejilla(1.0, 15.0, b + 0.4, b + 2.45, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, ZB, op(2, 1));
    }, { margenX: 0, margenY: 0 });
  }
  ventana('fondo', 2.0, 5.0, 0.4, 2.5, ZB, op(3, 1));
  ventana('fondo', 11.0, 14.0, 0.4, 2.5, ZB, op(3, 1));
  pano('fondo', 7.4, 8.4, 0, 2.2, ZB + 0.02, 'metal', MARCO);

  // ---------- Satellite dishes on the right parapet ----------
  for (const z of [15.0, 18.5]) {
    caja(XR - 0.16, XR - 0.1, H, H + 0.5, z, z + 0.06, 'metal', 0x55585a);
    cuad([XR - 0.13, H + 0.3, z - 0.3], [XR - 0.13, H + 0.3, z + 0.35],
         [XR - 0.4, H + 0.85, z + 0.35], [XR - 0.4, H + 0.85, z - 0.3], 'metal', 0x6d7072);
  }
}

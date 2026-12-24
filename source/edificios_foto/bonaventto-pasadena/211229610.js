export const medidas = { ancho: 12.2, fondo: 34.7, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdfe0e0, BL2 = 0xcdd0d1, ROJO = 0x8e1c28, GRIS = 0x565a61, OSC = 0x24262a, CAP = 0xb9bdbf;
  const XM = 5.65, XR = 12.0, ZF = 0.2, ZR = 2.4, ZB = 34.5;

  // ---- Left volume: opening framed by piers and upper wall ----
  caja(0.02, 1.0, 0, 4.7, ZF, 0.8, 'liso', BL);
  caja(5.1, XM, 0, 4.7, ZF, 0.8, 'liso', BL);
  caja(0.02, XM, 4.7, 6.2, ZF, 0.8, 'liso', BL);
  caja(0.02, XM, 0, 6.2, 0.8, 9.0, 'liso', BL);
  // ---- Right volume: overhanging upper floor, recessed ground floor ----
  caja(XM, XR, 3.0, 6.1, ZR, 9.0, 'liso', BL);
  caja(XM, XR, 0, 3.0, 4.3, 9.0, 'liso', BL2);
  // ---- Rear sales hall ----
  caja(0.02, XR, 0, 5.8, 9.0, ZB, 'concreto', 0xc3c1ba);

  // Front parapets
  caja(0.02, XM, 6.2, 7.0, ZF, 0.45, 'liso', BL);
  caja(0.02, 0.27, 6.2, 7.0, 0.45, 9.0, 'liso', BL);
  caja(XM - 0.25, XM, 6.1, 7.0, 0.45, 9.0, 'liso', BL);
  caja(XM, XR, 6.1, 6.75, ZR, 2.65, 'liso', BL);
  caja(XR - 0.25, XR, 6.1, 6.75, 2.65, 9.0, 'liso', BL);
  caja(0.02, XR, 5.8, 6.75, 8.8, 9.05, 'liso', BL2);
  // Parapet caps
  caja(0.02, XM + 0.03, 7.0, 7.1, 0.12, 0.5, 'concreto', CAP);
  caja(XM - 0.28, XM + 0.03, 7.0, 7.1, 0.5, 9.0, 'concreto', CAP);
  caja(0.02, 0.3, 7.0, 7.1, 0.5, 9.0, 'concreto', CAP);
  caja(XM + 0.03, XR, 6.75, 6.85, 2.32, 2.7, 'concreto', CAP);
  caja(XR - 0.28, XR, 6.75, 6.85, 2.7, 9.0, 'concreto', CAP);
  // Front flat roofs
  techo(0.27, XM - 0.25, 0.45, 8.8, 6.23, 'concreto', 0x85878a);
  techo(XM, XR - 0.25, 2.65, 8.8, 6.13, 'concreto', 0x85878a);

  // Rear parapets and low metal gable roof
  caja(0.02, 0.22, 5.8, 6.2, 9.05, ZB, 'concreto', 0xb5b4ae);
  caja(XR - 0.2, XR, 5.8, 6.2, 9.05, ZB, 'concreto', 0xb5b4ae);
  caja(0.22, XR - 0.2, 5.8, 6.2, ZB - 0.2, ZB, 'concreto', 0xb5b4ae);
  const z0 = 9.05, z1 = ZB - 0.2, a = 0.22, b = XR - 0.2;
  cuad([a, 5.85, z0], [a, 5.85, z1], [5.9, 6.7, z1], [5.9, 6.7, z0], 'metal', 0x969a9c);
  cuad([6.1, 6.7, z0], [6.1, 6.7, z1], [b, 5.85, z1], [b, 5.85, z0], 'metal', 0x969a9c);
  caja(5.85, 6.15, 6.62, 6.75, z0, z1, 'metal', 0x7f8486);
  cuad([a, 5.8, z1], [b, 5.8, z1], [6.1, 6.7, z1], [5.9, 6.7, z1], 'metal', 0x8b8f91);
  // Translucent skylight strips following the slope
  for (let i = 0; i < 5; i++) {
    const z = 11.5 + i * 4.6;
    cuad([1.2, 6.017, z], [1.2, 6.017, z + 0.9], [5.2, 6.616, z + 0.9], [5.2, 6.616, z], 'liso', 0xc9d2d2);
    cuad([6.8, 6.616, z], [6.8, 6.616, z + 0.9], [10.8, 6.019, z + 0.9], [10.8, 6.019, z], 'liso', 0xc9d2d2);
  }

  // ---- Red frame, left volume ----
  caja(0.2, 1.0, 0, 6.0, 0.12, ZF, 'liso', ROJO);
  caja(0.2, XM, 6.0, 6.65, 0.12, ZF, 'liso', ROJO);
  caja(XM, XM + 0.03, 5.95, 6.65, 0.2, ZR, 'liso', ROJO);
  // ---- Red frame, right volume ----
  caja(XM, 11.65, 5.8, 6.45, 2.32, ZR, 'liso', ROJO);
  caja(10.75, 11.65, 3.0, 5.8, 2.32, ZR, 'liso', ROJO);
  caja(11.1, XR, 0, 3.0, 4.18, 4.3, 'liso', ROJO);

  // ---- Roller shutter, half lowered ----
  caja(1.0, 5.1, 2.85, 4.7, 0.42, 0.8, 'metal', GRIS);
  caja(1.0, 5.1, 4.42, 4.7, 0.3, 0.42, 'metal', 0x4a4e55);
  for (let i = 0; i < 12; i++) {
    const y = 2.92 + i * 0.125;
    caja(1.04, 5.06, y, y + 0.07, 0.385, 0.42, 'metal', 0x6b7078);
  }
  caja(1.0, 5.1, 2.77, 2.87, 0.36, 0.8, 'metal', 0x3a3d42);

  // ---- Glass shopfront ----
  const gl = { vidrio: 0x2c363b, marco: 0xaeb3b5, grosor: 0.06, saliente: 0.05 };
  ventana('frente', 1.0, 2.3, 0.05, 2.77, 0.8, { ...gl, nx: 2, ny: 1 });
  ventana('frente', 2.3, 3.6, 0.03, 2.77, 0.8, { ...gl, vidrio: 0x15191c, nx: 2, ny: 1 });
  ventana('frente', 3.6, 5.1, 0.05, 2.77, 0.8, { ...gl, nx: 2, ny: 1 });
  caja(2.25, 3.65, 2.5, 2.7, 0.66, 0.8, 'metal', 0xb8bdbf);
  // Small notices on the piers
  pano('frente', 0.48, 0.73, 1.75, 2.1, 0.105, 'liso', 0xe8e8e8);
  pano('frente', 5.25, 5.5, 0.9, 1.2, 0.185, 'liso', 0xc9c8d8);
  pano('frente', 5.2, 5.5, 3.65, 3.8, 0.185, 'liso', 0x25304a);

  // ---- D1 logo box ----
  const sx = 2.05, sy = 5.35, sw = 1.95, sh = 1.95;
  caja(sx, sx + sw, sy, sy + sh, -0.18, 0.2, 'metal', 0xc5c8ca);
  pano('frente', sx + 0.06, sx + sw - 0.06, sy + 0.06, sy + sh - 0.06, -0.195, 'liso', 0xc3202c);
  const P = (u, v, z) => [sx + u * sw, sy + v * sh, z];
  const ext = [[.07, .80], [.35, .86], [.55, .72], [.69, .46], [.63, .22], [.32, .08]];
  const int = [[.25, .67], [.36, .69], [.46, .60], [.52, .42], [.47, .30], [.39, .27]];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    cuad(P(ext[i][0], ext[i][1], -0.21), P(ext[j][0], ext[j][1], -0.21),
         P(int[j][0], int[j][1], -0.21), P(int[i][0], int[i][1], -0.21), 'liso', 0xf2f2f2);
  }
  const cu = 0.68, cv = 0.68, r = 0.205;
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 4, q = Math.PI / 8;
    cuad(P(cu, cv, -0.225), P(cu + r * Math.cos(t), cv + r * Math.sin(t), -0.225),
         P(cu + r * Math.cos(t + q), cv + r * Math.sin(t + q), -0.225),
         P(cu + r * Math.cos(t + 2 * q), cv + r * Math.sin(t + 2 * q), -0.225), 'liso', 0xe9b52c);
  }
  cuad(P(.665, .55, -0.24), P(.735, .57, -0.24), P(.70, .82, -0.24), P(.63, .80, -0.24), 'liso', 0x27407e);
  cuad(P(.63, .80, -0.24), P(.66, .81, -0.24), P(.64, .72, -0.24), P(.57, .70, -0.24), 'liso', 0x27407e);
  cuad(P(.60, .53, -0.24), P(.79, .56, -0.24), P(.785, .61, -0.24), P(.595, .58, -0.24), 'liso', 0x27407e);

  // ---- Upper louvred window ----
  ventana('frente', 7.15, 9.75, 4.3, 5.7, ZR, { vidrio: 0x2a3034, marco: OSC, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1 });
  caja(7.15, 7.43, 4.3, 5.7, 2.32, ZR, 'metal', OSC);
  caja(9.5, 9.75, 4.3, 5.7, 2.32, ZR, 'metal', OSC);
  for (let i = 0; i < 12; i++) {
    const y = 4.4 + i * 0.102;
    caja(7.43, 9.5, y, y + 0.058, 2.32, ZR, 'metal', 0xa9afb2);
  }

  // ---- Side door of the left volume and its little canopy ----
  pano('der', 0.95, 1.95, 0.02, 2.3, XM + 0.015, 'metal', 0x25272b);
  caja(XM, XM + 0.03, 0, 2.36, 0.88, 0.95, 'metal', 0x3a3c40);
  caja(XM, XM + 0.03, 0, 2.36, 1.95, 2.02, 'metal', 0x3a3c40);
  caja(XM, XM + 0.03, 2.3, 2.36, 0.95, 1.95, 'metal', 0x3a3c40);
  cuad([XM, 2.7, 2.4], [XM, 2.7, 3.2], [XM + 0.4, 2.6, 3.2], [XM + 0.4, 2.6, 2.4], 'metal', OSC);
  cuad([XM + 0.4, 2.6, 2.4], [XM + 0.4, 2.6, 3.2], [XM + 0.7, 2.42, 3.2], [XM + 0.7, 2.42, 2.4], 'metal', OSC);
  // Low plinth in the recess
  caja(XM, 11.1, 0, 0.15, 4.25, 4.3, 'concreto', 0x9a9b99);
  // Security camera at the red corner
  caja(11.1, 11.3, 5.95, 6.07, 2.31, 2.33, 'liso', 0xe6e6e6);

  // ---- Side party walls: discreet structural bays ----
  for (let i = 0; i < 6; i++) {
    const z = 9.2 + i * 4.95;
    caja(XR, XR + 0.03, 0, 5.8, z, z + 0.3, 'concreto', 0xaaa9a3);
  }

  // ---- Inferred rear facade ----
  caja(1.2, 4.2, 0, 3.1, ZB, ZB + 0.06, 'metal', GRIS);
  for (let i = 0; i < 9; i++) {
    const y = 0.2 + i * 0.32;
    pano('fondo', 1.25, 4.15, y, y + 0.05, ZB + 0.07, 'metal', 0x3f4349);
  }
  pano('fondo', 5.4, 6.4, 0, 2.2, ZB + 0.02, 'metal', 0x3a3d42);
  rejilla(1.2, 10.9, 4.0, 5.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x3b474c, marco: 0x55595c, nx: 2, ny: 1 });
  }, { margenX: 0.4, margenY: 0.05 });
}

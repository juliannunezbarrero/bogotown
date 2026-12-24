export const medidas = { ancho: 12.9, fondo: 15.4, alto: 22.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272a, NEGRO2 = 0x17181a, GRIS = 0x8d8f8e, BLANCO = 0xd6d3ca;
  const TEJA = 0x85766a, TEJA2 = 0x6c5e54, LADR = 0x94563e, ACERO = 0x8a969d, VID = 0x2b353b;
  const NARANJA = 0xc8693a;

  // ---------- LEFT VOLUME: black "CAR AUTOS" warehouse ----------
  const W = 7.6, D = 14.9, E = 6.7, R = 7.45;
  caja(0, W, 0, 4.1, 1.2, D, 'liso', 0x3a3c3e);
  caja(0, W, 4.1, E, 0, D, 'liso', NEGRO);
  // front piers framing the recessed ground floor
  caja(0, 0.45, 0, 4.1, 0, 1.2, 'liso', NEGRO);
  caja(4.55, 5.0, 0, 4.1, 0, 1.2, 'liso', NEGRO);
  caja(7.2, W, 0, 4.1, 0, 1.2, 'liso', NEGRO);
  // low gable, front and back
  cuad([0, E, 0], [W, E, 0], [3.9, R, 0], [3.5, R, 0], 'liso', NEGRO);
  cuad([0, E, D], [W, E, D], [3.9, R, D], [3.5, R, D], 'liso', GRIS);
  // roof sheets
  cuad([0, E, 0], [3.5, R, 0], [3.5, R, D], [0, E, D], 'metal', 0x7d8183);
  cuad([W, E, 0], [3.9, R, 0], [3.9, R, D], [W, E, D], 'metal', 0x7d8183);
  techo(3.5, 3.9, 0, D, R, 'metal', 0x6c7072);
  // facade panel joints
  for (let i = 0; i < 4; i++) caja(5.1 + i * 0.7, 5.13 + i * 0.7, 4.15, 6.65, -0.03, 0, 'liso', NEGRO2);
  // main sign with orange frame
  caja(0.4, 4.6, 5.3, 6.68, -0.12, 0, 'liso', NARANJA);
  aviso('frente', 0.47, 4.53, 5.37, 6.61, -0.14, 'CAR AUTOS', {fondo: 0x1b1b1d, tinta: 0xf4f4f2});
  // secondary sign
  caja(0.4, 4.6, 4.1, 5.2, -0.1, 0, 'liso', 0x1b1b1d);
  aviso('frente', 0.5, 4.5, 4.68, 5.12, -0.12, 'COMPRA Y VENTA DE VEHICULOS', {fondo: 0x1b1b1d, tinta: 0xe08a3c});
  aviso('frente', 0.5, 4.5, 4.18, 4.62, -0.12, 'NUEVOS Y USADOS - FINANCIACION', {fondo: 0x1b1b1d, tinta: 0xd8d4cc});
  // small white sign over the right-hand entrance
  caja(5.1, 7.1, 4.15, 4.85, -0.1, 0, 'liso', 0xe4e2dc);
  aviso('frente', 5.15, 7.05, 4.2, 4.8, -0.12, 'CAR AUTOS', {fondo: 0xe4e2dc, tinta: 0x222222});
  // recessed shopfronts
  ventana('frente', 0.5, 2.5, 0.1, 3.9, 1.2, {vidrio: VID, marco: 0x3f4244, nx: 2, ny: 2});
  caja(2.6, 4.5, 0, 3.8, 1.12, 1.2, 'metal', 0x9b9e9f);
  for (let i = 1; i < 12; i++) caja(2.6, 4.5, i * 0.31, i * 0.31 + 0.04, 1.08, 1.12, 'metal', 0x777b7d);
  ventana('frente', 5.05, 7.15, 0.1, 3.9, 1.2, {vidrio: VID, marco: 0x3f4244, nx: 3, ny: 2});
  // back
  ventana('fondo', 1.0, 2.8, 3.8, 5.0, D, {vidrio: VID, marco: 0x666a6c, nx: 3});
  ventana('fondo', 4.6, 6.4, 3.8, 5.0, D, {vidrio: VID, marco: 0x666a6c, nx: 3});
  caja(3.2, 4.2, 0, 2.2, D, D + 0.05, 'metal', 0x5d6265);
  // low rear annex
  caja(W, 9.25, 0, 3.4, 8.85, 14.9, 'concreto', 0xa39e94);
  techo(W, 9.25, 8.85, 14.9, 3.42, 'metal', 0x85888a);

  // ---------- RIGHT VOLUME: tiled-roof house with restaurant ----------
  const X0 = W, X1 = 12.9, F = 1.8, B = 8.8, EV = 6.5, RG = 8.1, ZR = 5.3;
  caja(X0, X1, 0, 4.2, 1.0, B, 'liso', 0x55504a);
  caja(X0, X1, 4.2, EV, F, B, 'liso', BLANCO);
  // ground floor frame and fascia
  caja(X0, X1, 3.3, 4.35, 0, 1.9, 'liso', 0x35332f);
  caja(X0, X0 + 0.35, 0, 3.3, 0, 1.0, 'liso', 0x3b3834);
  caja(X1 - 0.35, X1, 0, 3.3, 0, 1.0, 'liso', 0x3b3834);
  // restaurant sign
  caja(8.9, 12.6, 4.25, 5.4, -0.1, 0.15, 'liso', 0xdedbd2);
  aviso('frente', 9.7, 12.5, 4.33, 5.32, -0.12, 'La Cesina', {fondo: 0xdedbd2, tinta: 0x2d2b29});
  aviso('frente', 9.0, 9.65, 4.5, 5.15, -0.12, 'LC', {fondo: 0x242424, tinta: 0xf0eee8});
  caja(9.2, 9.3, 4.3, 5.2, 0.15, 1.85, 'metal', 0x55585a);
  caja(12.2, 12.3, 4.3, 5.2, 0.15, 1.85, 'metal', 0x55585a);
  // dark awning
  inclinado(X0 + 0.1, X1 - 0.1, 2.85, -1.1, 3.6, 0, 'liso', 0x2c2927);
  pano('frente', X0 + 0.1, X1 - 0.1, 2.6, 2.86, -1.1, 'liso', 0x3a3532);
  // shopfront
  ventana('frente', 8.0, 9.5, 0.6, 3.1, 1.0, {vidrio: VID, marco: 0x4a3a2e, nx: 2});
  ventana('frente', 9.65, 10.85, 0.05, 3.1, 1.0, {vidrio: VID, marco: 0x4a3a2e, nx: 2, ny: 2});
  ventana('frente', 11.0, 12.5, 0.6, 3.1, 1.0, {vidrio: VID, marco: 0x4a3a2e, nx: 2});
  // set-back upper floor: brick end and strip windows
  caja(X0, 8.7, 4.35, EV, F - 0.06, F, 'ladrillo', LADR);
  ventana('frente', 8.95, 10.7, 4.95, 6.2, F, {vidrio: 0x46545b, marco: 0xe2e0da, nx: 3});
  ventana('frente', 10.95, 12.7, 4.95, 6.2, F, {vidrio: 0x46545b, marco: 0xe2e0da, nx: 3});
  // brick gable ends
  for (const x of [X0 + 0.02, X1 - 0.02]) {
    cuad([x, EV, F], [x, EV, B], [x, RG, ZR + 0.1], [x, RG, ZR - 0.1], 'ladrillo', LADR);
  }
  pano('der', F, B, 4.2, EV, X1 - 0.005 + 0.005, 'ladrillo', LADR);
  // tiled roof
  inclinado(X0, X1, EV - 0.12, F - 0.4, RG, ZR, 'liso', TEJA);
  inclinado(X0, X1, RG, ZR, EV, B, 'liso', TEJA);
  caja(X0, X1, EV - 0.2, EV - 0.08, F - 0.42, F, 'liso', TEJA2);
  caja(X0, X1, RG - 0.08, RG + 0.08, ZR - 0.14, ZR + 0.14, 'liso', 0x9a8372);
  // tile ribs
  const z0 = F - 0.4, y0 = EV - 0.12;
  for (let i = 0; i <= 20; i++) {
    const a = X0 + 0.03 + i * 0.257, b = a + 0.09;
    inclinado(a, b, y0 + 0.05, z0, RG + 0.05, ZR, 'liso', i % 3 ? TEJA2 : 0x9b8a7b);
    inclinado(a, b, RG + 0.05, ZR, EV + 0.05, B, 'liso', TEJA2);
  }
  // back windows
  ventana('fondo', 10.0, 11.0, 4.7, 5.9, B, {vidrio: VID, marco: 0xd8d6d0, nx: 2});
  ventana('fondo', 11.4, 12.4, 4.7, 5.9, B, {vidrio: VID, marco: 0xd8d6d0, nx: 2});
  caja(10.2, 11.1, 0, 2.1, B, B + 0.05, 'metal', 0x5d6265);

  // ---------- BILLBOARD on its steel column ----------
  const PX = 4.0, PZ = 10.0, PR = 0.45;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    const xa = PX + PR * Math.cos(a), za = PZ + PR * Math.sin(a);
    const xb = PX + PR * Math.cos(b), zb = PZ + PR * Math.sin(b);
    cuad([xa, 6.5, za], [xb, 6.5, zb], [xb, 17.2, zb], [xa, 17.2, za], 'metal', ACERO);
  }
  caja(PX - 0.55, PX + 0.55, 11.6, 11.75, PZ - 0.55, PZ + 0.55, 'metal', ACERO);
  // ladder
  caja(4.62, 4.67, 7.0, 17.1, 9.78, 9.83, 'metal', 0x737e84);
  caja(4.62, 4.67, 7.0, 17.1, 10.17, 10.22, 'metal', 0x737e84);
  for (let i = 0; i < 25; i++) caja(4.63, 4.66, 7.2 + i * 0.4, 7.24 + i * 0.4, 9.8, 10.2, 'metal', 0x737e84);
  for (let i = 0; i < 5; i++) caja(4.3, 4.65, 7.6 + i * 2.2, 7.66 + i * 2.2, 9.97, 10.03, 'metal', 0x737e84);
  // support beams and lattice
  const Z0 = 2.6, Z1 = 14.5, YB = 18.0, YT = 22.0, XA = 3.3, XB = 4.7;
  caja(PX - 0.25, PX + 0.25, 16.95, 17.35, Z0 + 0.3, Z1 - 0.3, 'metal', ACERO);
  for (const x of [XA, XB - 0.1]) {
    caja(x, x + 0.1, 17.25, 17.35, Z0, Z1, 'metal', 0x6d777c);
    caja(x, x + 0.1, 17.9, 18.0, Z0, Z1, 'metal', 0x6d777c);
  }
  const n = 8, st = (Z1 - Z0 - 0.1) / n;
  for (let i = 0; i <= n; i++) {
    const z = Z0 + i * st;
    caja(2.6, 5.4, 17.2, 17.3, z, z + 0.1, 'metal', 0x6d777c);
    for (const x of [XA, XB - 0.1]) {
      caja(x, x + 0.1, 17.25, 18.05, z, z + 0.1, 'metal', 0x6d777c);
      if (i < n) cuad([x + 0.05, 17.3, z], [x + 0.05, 17.3, z + 0.08], [x + 0.05, 17.95, z + st + 0.08], [x + 0.05, 17.95, z + st], 'metal', 0x6d777c);
    }
  }
  // catwalks on both sides
  caja(2.6, 3.1, 17.28, 17.34, Z0, Z1, 'metal', 0x7f898e);
  caja(4.9, 5.4, 17.28, 17.34, Z0, Z1, 'metal', 0x7f898e);
  // panel body, two faces
  caja(XA, XB, YB, YT, Z0, Z1, 'metal', 0x4a5054);
  // open truss look on the end facing the street
  for (let i = 0; i <= 4; i++) caja(XA, XB, YB + i * 0.97, YB + 0.08 + i * 0.97, Z0 - 0.06, Z0, 'metal', 0x9aa3a7);
  for (let i = 0; i < 4; i++) {
    const y = YB + 0.05 + i * 0.97, s = i % 2;
    const xa = s ? XB - 0.1 : XA, xb = s ? XA : XB - 0.1;
    cuad([xa, y, Z0 - 0.04], [xa + 0.1, y, Z0 - 0.04], [xb + 0.1, y + 0.95, Z0 - 0.04], [xb, y + 0.95, Z0 - 0.04], 'metal', 0x9aa3a7);
  }
  // advertising face (seen from the right)
  const ART = 0x354047, P = XB + 0.03;
  caja(XB, P, YB, YT, Z0, Z1, 'liso', ART);
  aviso('der', 4.2, 8.0, 20.95, 21.7, P + 0.02, 'JMEV', {fondo: ART, tinta: 0xf1f3f3});
  aviso('der', 3.8, 8.2, 20.15, 20.8, P + 0.02, 'TU PRÓXIMO', {fondo: ART, tinta: 0xf1f3f3});
  aviso('der', 3.8, 8.2, 19.45, 20.1, P + 0.02, 'ELÉCTRICO', {fondo: ART, tinta: 0xf1f3f3});
  aviso('der', 4.6, 7.4, 18.75, 19.4, P + 0.02, 'AQUÍ', {fondo: ART, tinta: 0xf1f3f3});
  // arrow
  pano('der', 3.25, 3.35, 19.0, 20.7, P + 0.02, 'liso', 0xe6eaea);
  pano('der', 3.1, 3.5, 18.9, 19.0, P + 0.02, 'liso', 0xe6eaea);
  // teal car artwork
  const q = P + 0.02, q2 = P + 0.035;
  cuad([q, 19.3, 9.2], [q, 19.0, 13.4], [q, 20.1, 13.7], [q, 20.5, 9.3], 'liso', 0x3f8c9c);
  cuad([q, 20.5, 9.5], [q, 20.1, 13.5], [q, 20.9, 12.4], [q, 21.2, 10.2], 'liso', 0x4fa3b2);
  cuad([q2, 20.45, 9.9], [q2, 20.2, 12.9], [q2, 20.75, 12.2], [q2, 21.02, 10.4], 'liso', 0x1c2a31);
  for (const z of [9.7, 12.2]) pano('der', z, z + 0.75, 18.9, 19.55, q2, 'liso', 0x15191c);
  aviso('der', 11.8, 14.1, 18.2, 18.7, P + 0.02, 'comagro', {fondo: ART, tinta: 0xdde2e2});
  // opposite face: plain grey, panel joints
  caja(XA - 0.03, XA, YB, YT, Z0, Z1, 'liso', 0x5c6266);
  for (let i = 1; i < 6; i++) pano('izq', Z0 + i * 1.98, Z0 + i * 1.98 + 0.04, YB, YT, XA - 0.04, 'liso', 0x474c50);
  caja(XA - 0.03, P, YT, YT + 0.08, Z0, Z1, 'metal', 0x3a3f42);
  // floodlight arms
  for (const z of [3.2, 6.8, 10.5, 14.0]) {
    caja(1.0, 7.0, 17.18, 17.25, z, z + 0.07, 'metal', 0x6d777c);
    caja(0.85, 1.25, 17.22, 17.45, z - 0.15, z + 0.22, 'metal', 0x2f3336);
    caja(6.75, 7.15, 17.22, 17.45, z - 0.15, z + 0.22, 'metal', 0x2f3336);
  }
}

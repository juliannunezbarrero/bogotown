export const medidas = { ancho: 13.8, fondo: 22.9, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd3, LAD = 0x9c5f48, LAD2 = 0xa9664a, TEJA = 0xa0694f, TEJA2 = 0x855340;
  const VID = 0x3c4850, MARCO = 0xe6e6e2, AZUL = 0x2468ae, GRIS = 0x85888a;
  const XR = 8.5, YR = 7.0, S = 1.8 / 5.2, EA = 5.2, L = 3.3, R = 13.5;
  const h = x => YR - S * Math.abs(x - XR);

  // ---------- massing ----------
  caja(0, L, 0, 3.4, 0.7, 17.7, 'concreto', BLANCO);
  caja(L, 9.1, 0, EA, 0.7, 17.7, 'concreto', BLANCO);
  caja(9.1, R, 0, EA, 0, 7.5, 'ladrillo', LAD);
  caja(9.1, 9.6, 0, EA, 7.5, 10.8, 'ladrillo', LAD);
  caja(9.1, R, 0, EA, 10.8, 17.7, 'ladrillo', LAD2);
  caja(0, 7, 0, 3.2, 17.7, 22.9, 'concreto', 0xcfcbc2);

  // gable walls under the sloping roof
  cuad([L, EA, 0.7], [XR, EA, 0.7], [XR, YR, 0.7], [L, h(L), 0.7], 'concreto', BLANCO);
  cuad([XR, EA, 0.7], [9.1, EA, 0.7], [9.1, h(9.1), 0.7], [XR, YR, 0.7], 'concreto', BLANCO);
  cuad([9.1, EA, 0], [R, EA, 0], [R, h(R), 0], [9.1, h(9.1), 0], 'ladrillo', LAD);
  cuad([9.1, EA, 0], [9.1, EA, 0.7], [9.1, h(9.1), 0.7], [9.1, h(9.1), 0], 'ladrillo', LAD);
  cuad([9.6, EA, 7.5], [R, EA, 7.5], [R, h(R), 7.5], [9.6, h(9.6), 7.5], 'ladrillo', LAD);
  cuad([9.6, EA, 10.8], [R, EA, 10.8], [R, h(R), 10.8], [9.6, h(9.6), 10.8], 'ladrillo', LAD2);
  pano('der', 7.5, 10.8, EA, h(9.6), 9.6, 'ladrillo', LAD);
  cuad([L, EA, 17.7], [XR, EA, 17.7], [XR, YR, 17.7], [L, h(L), 17.7], 'ladrillo', LAD2);
  cuad([XR, EA, 17.7], [R, EA, 17.7], [R, h(R), 17.7], [XR, YR, 17.7], 'ladrillo', LAD2);

  // ---------- clay tile roof ----------
  function tejado(xa, xb, z0, z1) {
    const t = 0.1, ya = h(xa), yb = h(xb);
    cuad([xa, ya + t, z0], [xb, yb + t, z0], [xb, yb + t, z1], [xa, ya + t, z1], 'liso', TEJA);
    for (const z of [z0, z1])
      cuad([xa, ya - 0.04, z], [xb, yb - 0.04, z], [xb, yb + t, z], [xa, ya + t, z], 'liso', TEJA2);
    const i0 = Math.ceil((z0 + 0.12) / 0.36), i1 = Math.floor((z1 - 0.12) / 0.36);
    for (let i = i0; i <= i1; i++) {
      const z = i * 0.36, c = i % 3 === 0 ? 0xb07a5e : (i % 3 === 1 ? 0x94604a : 0xa56e53);
      cuad([xa, ya + t, z - 0.11], [xb, yb + t, z - 0.11], [xb, yb + t + 0.08, z], [xa, ya + t + 0.08, z], 'liso', c);
      cuad([xa, ya + t + 0.08, z], [xb, yb + t + 0.08, z], [xb, yb + t, z + 0.11], [xa, ya + t, z + 0.11], 'liso', TEJA2);
    }
  }
  tejado(3.05, XR, 0.5, 17.9);
  tejado(XR, 9.1, 0.5, 17.9);
  tejado(9.1, 9.8, -0.2, 17.9);
  tejado(9.8, 13.8, -0.2, 7.65);
  tejado(9.8, 13.8, 10.6, 17.9);
  caja(XR - 0.13, XR + 0.13, YR + 0.02, YR + 0.2, 0.5, 17.9, 'liso', TEJA2);
  // eave edges
  pano('der', -0.2, 7.65, h(13.8) - 0.04, h(13.8) + 0.1, 13.8, 'liso', TEJA2);
  pano('der', 10.6, 17.9, h(13.8) - 0.04, h(13.8) + 0.1, 13.8, 'liso', TEJA2);
  pano('izq', 0.5, 17.9, h(3.05) - 0.04, h(3.05) + 0.1, 3.05, 'liso', 0x5e4a40);

  // ---------- chimney ----------
  caja(9.25, 11.4, 0, 7.6, -0.06, 0.9, 'ladrillo', LAD);
  caja(9.2, 11.45, 7.6, 7.7, -0.1, 0.95, 'ladrillo', 0x87503d);
  pano('frente', 10.85, 11.2, 6.85, 7.4, -0.075, 'liso', 0x2c2422);
  pano('der', 0.25, 0.65, 6.85, 7.4, 11.415, 'liso', 0x2c2422);

  // ---------- main facade, white part ----------
  ventana('frente', 4.35, 6.35, 3.75, 5.0, 0.7, {vidrio: VID, marco: 0x6b6a66, nx: 3, ny: 1});
  baranda('frente', 4.35, 6.35, 3.72, 0.6, {alto: 1.3, color: 0x34363a, cada: 0.15});
  caja(4.2, 6.5, 3.6, 3.7, 0.5, 0.72, 'concreto', 0xbdb9b0);
  ventana('frente', 4.35, 6.3, 0.08, 2.35, 0.7, {vidrio: VID, marco: MARCO, nx: 4, ny: 4, grosor: 0.09});
  caja(5.27, 5.39, 0.08, 2.35, 0.61, 0.72, 'metal', MARCO);
  caja(4.2, 6.5, 2.45, 2.58, 0.4, 0.72, 'concreto', 0x9d9a93);
  // low side wing
  ventana('frente', 1.5, 2.65, 1.1, 2.55, 0.7, {vidrio: VID, marco: MARCO, nx: 3, ny: 3});
  caja(1.4, 2.75, 2.6, 2.7, 0.52, 0.72, 'concreto', 0xa5a29a);
  caja(1.4, 2.75, 0.98, 1.07, 0.56, 0.72, 'concreto', 0xb5b1a8);
  baranda('frente', 1.5, 2.65, 1.1, 0.58, {alto: 1.4, color: MARCO, cada: 0.16});
  caja(0, L, 3.4, 3.5, 0.66, 0.9, 'concreto', 0x9b9890);
  for (let i = 0; i < 9; i++) {
    const a = 0.1 + i * 0.35;
    pano('frente', a, a + 0.14, 3.4 - 0.18 - ((i * 7) % 5) * 0.08, 3.4, 0.69, 'concreto', 0xb4b1a9);
  }
  // brick upper side wall, set above the low wing
  pano('izq', 1.05, 17.7, 3.4, EA, 3.28, 'ladrillo', LAD2);
  techo(0, 3.28, 0.9, 17.7, 3.41, 'concreto', 0x8f8c86);
  techo(0, 7, 17.7, 22.9, 3.21, 'concreto', 0x8f8c86);
  // dark weathered base
  pano('frente', 0, 4.25, 0, 0.3, 0.685, 'concreto', 0xb2aea5);
  pano('frente', 6.4, 9.1, 0, 0.3, 0.685, 'concreto', 0xb2aea5);

  // ---------- billboard on posts ----------
  const zb = -0.95, b0 = 3.1, b1 = 8.2, y0 = 4.45, y1 = 6.75;
  caja(b0, b1, y0, y1, zb, zb + 0.12, 'metal', AZUL);
  for (const x of [3.85, 7.2]) {
    caja(x - 0.06, x + 0.06, 0, 6.6, zb + 0.1, zb + 0.22, 'metal', GRIS);
    caja(x - 0.03, x + 0.03, 4.9, 4.96, zb + 0.15, 0.72, 'metal', GRIS);
    caja(x - 0.03, x + 0.03, 3.95, 4.01, -1.42, zb + 0.15, 'metal', GRIS);
    cuad([x, 3.1, zb + 0.12], [x, 3.18, zb + 0.12], [x, 4.0, -1.4], [x, 3.92, -1.4], 'metal', GRIS);
  }
  caja(3.6, 8.2, 3.95, 4.01, -1.45, -1.39, 'metal', GRIS);
  for (let i = 0; i < 4; i++) {
    const x = 4.6 + i * 1.1;
    caja(x - 0.11, x + 0.11, 4.0, 4.15, -1.47, -1.33, 'metal', 0x26282b);
  }
  // DOS logo: white capsule with blue head
  function ovalo(cx, cy, rx, ry, z, color) {
    const n = 12;
    for (let i = 0; i < n / 2; i++) {
      const a = -Math.PI / 2 + i * Math.PI / (n / 2), b = a + Math.PI / (n / 2);
      cuad([cx - rx * Math.cos(a), cy + ry * Math.sin(a), z], [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z], [cx - rx * Math.cos(b), cy + ry * Math.sin(b), z], 'liso', color);
    }
  }
  const zl = zb - 0.015;
  ovalo(3.8, 6.05, 0.44, 0.44, zl, 0xf4f5f5);
  ovalo(3.8, 5.15, 0.44, 0.44, zl, 0xf4f5f5);
  pano('frente', 3.36, 4.24, 5.15, 6.05, zl, 'liso', 0xf4f5f5);
  ovalo(3.8, 6.05, 0.34, 0.35, zl - 0.012, 0x1f4f9c);
  pano('frente', 3.78, 3.82, 5.7, 6.4, zl - 0.024, 'liso', 0xf4f5f5);
  aviso('frente', 3.42, 4.18, 5.22, 5.62, zl - 0.012, 'DOS', {fondo: 0xf4f5f5, tinta: 0x1c2430});
  aviso('frente', 4.4, 8.1, 6.2, 6.65, zl, 'DOS HEMISFERIOS PIENSAN', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 4.9, 7.6, 5.82, 6.2, zl, 'MEJOR QUE UNO', {fondo: AZUL, tinta: 0xffffff});
  for (let c = 0; c < 3; c++) for (let f = 0; f < 4; f++)
    pano('frente', 4.6 + c * 1.15, 5.45 + c * 1.15 - (f % 2) * 0.15, 5.4 + f * 0.1, 5.43 + f * 0.1, zl, 'liso', 0xb9d0e8);
  aviso('frente', 4.6, 7.9, 5.0, 5.32, zl, 'Niños, Adolescentes y Adultos', {fondo: AZUL, tinta: 0x14233c});
  aviso('frente', 4.4, 8.1, 4.52, 4.95, zl, 'SOLUCIÓNELAS YA!!! 310 4888638', {fondo: AZUL, tinta: 0xffffff});

  // ---------- brick corner: glazed white shopfront wrapping the corner ----------
  const FILM = 0xb4c3cc;
  ventana('frente', 12.6, 13.5, 0.3, 2.8, 0, {vidrio: FILM, marco: MARCO, grosor: 0.08});
  ventana('der', 0.05, 6.0, 0.3, 2.8, R, {vidrio: FILM, marco: MARCO, nx: 4, ny: 1, grosor: 0.09});
  pano('der', 0.12, 5.9, 2.25, 2.7, R + 0.045, 'liso', 0xd9dfe1);
  caja(12.55, 13.62, 2.8, 2.95, -0.1, 0.1, 'liso', MARCO);
  caja(R - 0.02, 13.62, 2.8, 2.95, 0.1, 6.05, 'liso', MARCO);
  aviso('der', 0.4, 1.35, 1.0, 1.5, R + 0.05, 'DOS', {fondo: FILM, tinta: 0x2468ae});
  aviso('der', 3.2, 4.3, 1.25, 1.55, R + 0.05, 'Dos Hemisferios', {fondo: FILM, tinta: 0x2468ae});
  // side sign
  caja(R - 0.02, 13.66, 2.97, 3.82, 0.8, 6.8, 'metal', AZUL);
  pano('der', 5.95, 6.65, 3.03, 3.76, 13.675, 'liso', AZUL);
  aviso('der', 1.7, 4.4, 3.4, 3.78, 13.675, 'DOS HEMISFERIOS PIENSAN MEJOR QUE UNO', {fondo: AZUL, tinta: 0xffffff});
  aviso('der', 4.5, 6.7, 3.4, 3.78, 13.675, 'SOLUCIÓNELAS YA!!!', {fondo: AZUL, tinta: 0xffffff});
  aviso('der', 4.5, 6.7, 3.01, 3.37, 13.675, '310 4888638', {fondo: AZUL, tinta: 0xffffff});
  aviso('der', 0.95, 1.55, 3.05, 3.75, 13.675, 'DOS', {fondo: 0xf4f5f5, tinta: 0x1f4f9c});
  // upper windows with bars and white lintel
  const altas = [[2.1, 3.75], [4.05, 6.0]];
  for (const [a, b] of altas) {
    ventana('der', a, b, 3.88, 4.93, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    baranda('der', a, b, 3.88, 13.6, {alto: 1.0, color: 0x3a3c40, cada: 0.16});
  }
  caja(R - 0.02, 13.64, 4.95, 5.12, 0, 7.5, 'concreto', 0xd5d2ca);

  // ---------- recessed patio with tall white gate ----------
  ventana('der', 8.2, 10.1, 3.6, 4.8, 9.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 8.5, 9.6, 0.05, 2.3, 9.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  for (const y of [0.15, 1.4, 2.65]) caja(13.36, 13.42, y, y + 0.07, 7.48, 10.82, 'metal', 0xeeeeea);
  for (let i = 0; i <= 18; i++) {
    const z = 7.56 + i * 0.177;
    caja(13.35, 13.43, 0, 2.85, z - 0.035, z + 0.035, 'metal', 0xf0f0ec);
  }

  // ---------- second brick volume ----------
  ventana('der', 11.7, 13.9, 3.7, 4.85, R, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 14.7, 16.9, 3.7, 4.85, R, {vidrio: VID, marco: MARCO, nx: 3});
  caja(R - 0.02, 13.62, 3.55, 3.66, 11.55, 17.05, 'concreto', 0xcfcac0);
  ventana('der', 11.7, 16.9, 0.9, 2.45, R, {vidrio: VID, marco: MARCO, nx: 6});
  baranda('der', 11.7, 16.9, 0.9, 13.6, {alto: 1.5, color: 0xe2e2de, cada: 0.2});
  caja(R - 0.02, 13.64, 2.55, 2.72, 11.3, 17.3, 'concreto', 0xcfcac0);
  caja(R - 0.02, 13.62, 4.97, 5.12, 10.8, 17.7, 'concreto', 0xcfcac0);

  // ---------- back (inferred) ----------
  ventana('fondo', 8.2, 9.8, 3.7, 4.8, 17.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 11.0, 12.6, 3.7, 4.8, 17.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 8.2, 9.8, 0.9, 2.3, 17.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 11.2, 12.2, 0.05, 2.3, 17.7, {vidrio: VID, marco: MARCO, ny: 2});
  ventana('der', 19.2, 21.2, 0.9, 2.3, 7, {vidrio: VID, marco: MARCO, nx: 2});
}

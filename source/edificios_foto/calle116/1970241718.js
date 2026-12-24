export const medidas = { ancho: 8.6, fondo: 21.4, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x5a3c40, BANDA = 0x4c2b3e, OSC = 0x3a2429, LOSA = 0xa4a8ac, JUNTA = 0x858a8f;
  const BEIGE = 0x958c78, BEIGE2 = 0x7d7562, MARCO = 0xa39a86, VID = 0x59605e, NEGRO = 0x1f2022;
  const XD = 8.15, ZP = 0.8, ZF = 11, H1 = 2.85, HT = 6.2;

  // ---------- main volumes ----------
  caja(0, 6.35, 0, H1, ZP, ZF, 'liso', LOSA);
  caja(6.35, XD, 0, H1, 2.9, ZF, 'liso', LOSA);
  caja(0, XD, H1, 5.75, 0, ZF, 'liso', MURO);
  pano('izq', ZP, ZF, 0, H1, -0.0, 'concreto', 0x8d8a84);

  // ---------- parapet and roof ----------
  caja(0, 8.3, 5.6, HT, -0.15, 0.15, 'liso', BANDA);
  caja(0, 8.3, 5.55, 5.61, -0.18, 0.1, 'liso', OSC);
  caja(0, 8.3, HT, HT + 0.05, -0.18, 0.2, 'metal', 0x35222c);
  caja(8.0, 8.3, 5.6, HT, 0.15, ZF, 'liso', BANDA);
  caja(0, 0.15, 5.7, HT, 0.15, ZF, 'liso', 0x6b5a5c);
  caja(0.15, 8.0, 5.7, 5.95, ZF - 0.15, ZF, 'liso', MURO);
  inclinado(0.15, 8.0, 6.1, 0.15, 5.78, ZF - 0.15, 'concreto', 0x77736d);
  for (let i = 1; i < 6; i++) {
    const z = 0.15 + i * 1.8;
    const y = 6.1 - 0.32 * (z - 0.15) / (ZF - 0.3);
    caja(0.15, 8.0, y - 0.05, y + 0.03, z, z + 0.06, 'concreto', 0x625e59);
  }

  // projecting volume of the side facade, with slanted underside
  caja(XD, 8.58, 4.1, HT, 3.6, 7.4, 'liso', MURO);
  caja(XD, 8.6, 5.6, HT + 0.05, 3.5, 7.5, 'liso', BANDA);
  cuad([XD, 3.6, 3.6], [8.58, 4.1, 3.6], [8.58, 4.1, 7.4], [XD, 3.6, 7.4], 'liso', OSC);
  cuad([XD, 3.6, 3.6], [8.58, 4.1, 3.6], [XD, 4.1, 3.6], [XD, 4.1, 3.6], 'liso', MURO);
  cuad([XD, 3.6, 7.4], [8.58, 4.1, 7.4], [XD, 4.1, 7.4], [XD, 4.1, 7.4], 'liso', MURO);

  // ---------- upper front windows with security bars ----------
  const alta = (a0, a1, nx) => {
    caja(a0 - 0.1, a1 + 0.1, 3.93, 4.05, -0.14, 0.05, 'liso', OSC);
    ventana('frente', a0, a1, 4.05, 5.5, 0, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.09, nx: nx, ny: 1});
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.01, x + 0.01, 4.1, 5.45, -0.07, 'metal', 0xc3bcad);
    }
    for (const y of [4.4, 4.78, 5.15])
      pano('frente', a0 + 0.05, a1 - 0.05, y - 0.012, y + 0.012, -0.075, 'metal', 0xc3bcad);
  };
  alta(0.3, 3.2, 4);
  alta(4.15, 7.45, 4);

  // underside trim of the overhang
  caja(0, XD, H1 - 0.06, H1 + 0.06, -0.02, ZP + 0.05, 'liso', OSC);

  // ---------- ground floor: beige garage gate ----------
  caja(0.05, 3.2, 0, 2.8, ZP - 0.05, ZP + 0.05, 'metal', BEIGE);
  caja(0.05, 0.15, 0, 2.8, ZP - 0.1, ZP, 'metal', BEIGE2);
  caja(3.1, 3.2, 0, 2.8, ZP - 0.1, ZP, 'metal', BEIGE2);
  // pedestrian door
  caja(0.35, 1.3, 0.05, 2.3, ZP - 0.08, ZP, 'metal', 0x9d947f);
  caja(1.14, 1.2, 1.0, 1.2, ZP - 0.13, ZP - 0.05, 'metal', 0x3a3834);
  pano('frente', 0.65, 0.95, 1.5, 1.68, ZP - 0.09, 'liso', 0xdedbd2);
  pano('frente', 1.4, 1.62, 2.4, 2.65, ZP - 0.06, 'liso', 0xe4e0da);
  // louvred leaves
  for (const [a, b] of [[1.45, 2.24], [2.28, 3.07]]) {
    caja(a, b, 0.05, 2.72, ZP - 0.07, ZP, 'metal', BEIGE2);
    for (let i = 0; i < 20; i++) {
      const y = 0.16 + i * 0.125;
      inclinado(a + 0.07, b - 0.07, y, ZP - 0.12, y + 0.1, ZP - 0.07, 'metal', 0xa0977f);
    }
    caja(a, a + 0.06, 0.05, 2.72, ZP - 0.12, ZP - 0.06, 'metal', BEIGE);
    caja(b - 0.06, b, 0.05, 2.72, ZP - 0.12, ZP - 0.06, 'metal', BEIGE);
  }

  // ---------- grey tile wall: joints and meters ----------
  for (let i = 1; i < 10; i++) {
    const y = i * 0.28;
    pano('frente', 3.2, i < 4 ? 6.35 : 4.0, y - 0.008, y + 0.008, ZP - 0.012, 'liso', JUNTA);
  }
  for (let i = 0; i < 6; i++)
    pano('frente', 3.45 + i * 0.5, 3.465 + i * 0.5, 0, i < 1 ? 2.75 : 0.9, ZP - 0.012, 'liso', JUNTA);
  caja(3.38, 3.82, 0.95, 2.25, ZP - 0.1, ZP, 'metal', 0xb3b2a8);
  for (let i = 0; i < 3; i++)
    pano('frente', 3.46, 3.74, 1.05 + i * 0.4, 1.32 + i * 0.4, ZP - 0.11, 'liso', 0x77786f);

  // ---------- bakery window ----------
  ventana('frente', 4.0, 6.3, 0.95, 2.7, ZP, {vidrio: 0x4a3f36, marco: 0x4b3a33, grosor: 0.08, saliente: 0.08, nx: 3, ny: 1});
  for (const y of [1.35, 1.75, 2.15])
    pano('frente', 4.08, 6.22, y, y + 0.05, ZP - 0.04, 'liso', 0xa98a62);
  caja(3.95, 6.35, 0.88, 0.96, ZP - 0.12, ZP, 'liso', 0xc2c4c5);

  // ---------- recessed corner entrance ----------
  caja(6.35, XD, 0, 0.06, ZP, 2.9, 'liso', 0xc9c5b8);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 6; j++)
    if ((i + j) % 2 === 0)
      techo(6.35 + i * 0.3, 6.65 + i * 0.3, ZP + j * 0.35, ZP + (j + 1) * 0.35, 0.068, 'liso', 0x4c4b48);
  ventana('frente', 6.4, 7.95, 0.06, 2.55, 2.9, {vidrio: 0x2c2825, marco: 0x3b302b, nx: 3, ny: 1});
  ventana('der', 1.0, 2.8, 0.85, 2.5, 6.35, {vidrio: 0x5a4a3a, marco: 0x8b8983, nx: 2, ny: 2});
  caja(6.35, 7.85, 2.55, H1, ZP, ZP + 0.12, 'liso', 0x3a2c2a);
  // corner column and side wall of the entrance
  caja(7.83, XD, 0, H1, ZP, ZP + 0.35, 'liso', LOSA);
  caja(7.98, XD, 0, 0.9, ZP + 0.35, 2.9, 'liso', LOSA);
  caja(7.98, XD, 2.5, H1, ZP + 0.35, 2.9, 'liso', LOSA);
  ventana('der', ZP + 0.35, 2.9, 0.9, 2.5, 8.08, {vidrio: 0x4d5250, marco: 0x55504c, nx: 2, ny: 1});
  for (let i = 1; i < 10; i++) {
    pano('frente', 7.83, XD, i * 0.28 - 0.008, i * 0.28 + 0.008, ZP - 0.01, 'liso', JUNTA);
    pano('der', i < 4 ? ZP : 2.9, i < 4 ? ZF : 3.3, i * 0.28 - 0.008, i * 0.28 + 0.008, XD + 0.01, 'liso', JUNTA);
  }

  // ---------- side facade ----------
  ventana('der', 3.3, 5.6, 0.9, 2.5, XD, {vidrio: 0x4d5250, marco: 0x55504c, nx: 3, ny: 1});
  ventana('der', 6.6, 8.6, 0.9, 2.5, XD, {vidrio: 0x4d5250, marco: 0x55504c, nx: 2, ny: 1});
  ventana('der', 8.3, 10.1, 4.05, 5.35, XD, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(XD, XD + 0.07, 3.5, 5.0, 1.9, 1.98, 'metal', 0x2d2023);
  caja(XD, XD + 0.18, 5.15, 5.35, 0.3, 0.7, 'metal', 0xd0cdc6);

  // ---------- projecting sign and street plate ----------
  caja(7.72, 7.82, 3.55, 4.9, -0.85, -0.1, 'metal', 0x25384f);
  caja(7.75, 7.79, 4.65, 4.7, -0.15, 0.02, 'metal', NEGRO);
  caja(7.75, 7.79, 3.75, 3.8, -0.15, 0.02, 'metal', NEGRO);
  aviso('izq', -0.82, -0.13, 3.6, 4.85, 7.705, 'C&C', {fondo: 0x2b4a68, tinta: 0xe6edf0});
  aviso('der', -0.82, -0.13, 3.6, 4.85, 7.835, 'C&C', {fondo: 0x2b4a68, tinta: 0xe6edf0});
  caja(7.4, 8.0, 3.08, 3.36, -0.03, 0.02, 'metal', 0x2c6b50);
  pano('frente', 7.46, 7.78, 3.25, 3.29, -0.04, 'liso', 0xe2ebe4);
  pano('frente', 7.46, 7.7, 3.15, 3.19, -0.04, 'liso', 0xe2ebe4);
  pano('frente', 7.83, 7.95, 3.14, 3.3, -0.04, 'liso', 0xe2ebe4);

  // ---------- floodlight and satellite dishes ----------
  caja(3.55, 3.6, HT, 6.4, -0.1, -0.05, 'metal', NEGRO);
  caja(3.4, 3.75, 6.35, 6.45, -0.42, -0.04, 'metal', NEGRO);
  const antena = (x, z) => {
    caja(x - 0.03, x + 0.03, 5.8, 6.52, z, z + 0.06, 'metal', 0x55565a);
    const r = 0.24, c = [x, 6.52, z - 0.02], p = [];
    for (let i = 0; i <= 10; i++) {
      const t = i * Math.PI / 5;
      p.push([x + r * Math.cos(t), 6.52 + r * Math.sin(t), z - 0.1 + 0.08 * Math.sin(t)]);
    }
    for (let i = 0; i < 10; i += 2) cuad(c, p[i], p[i + 1], p[i + 2], 'metal', 0x6c6d70);
  };
  antena(2.4, 0.8);
  antena(7.7, 1.2);

  // ---------- back of the main volume ----------
  ventana('fondo', 0.9, 2.9, 4.0, 5.3, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 4.9, 6.9, 4.0, 5.3, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- low rear annex: glazing, light roof and white panels ----------
  caja(0, 7.9, 0, 2.6, ZF, 21.4, 'liso', 0xb9bab5);
  inclinado(0, 8.1, 3.3, ZF, 2.7, 21.4, 'metal', 0xa9b0ab);
  cuad([7.9, 2.6, ZF], [7.9, 2.6, 21.4], [7.9, 2.7, 21.4], [7.9, 3.3, ZF], 'liso', 0x8d948e);
  cuad([0, 2.6, ZF], [0, 2.6, 21.4], [0, 2.7, 21.4], [0, 3.3, ZF], 'liso', 0x8d948e);
  pano('fondo', 0, 7.9, 2.6, 2.7, 21.4, 'liso', 0x8d948e);
  ventana('der', 11.2, 15.2, 0.8, 2.5, 7.9, {vidrio: 0x66706a, marco: 0x7b817b, nx: 4, ny: 1});
  caja(7.9, 7.98, 0, 2.3, 15.5, 21.3, 'metal', 0xd3d6d6);
  for (let i = 1; i < 12; i++)
    pano('der', 15.5, 21.3, i * 0.19, i * 0.19 + 0.02, 7.99, 'metal', 0xa8adae);
  caja(3.2, 4.2, 0, 2.1, 21.3, 21.39, 'metal', BEIGE2);
  pano('fondo', 3.25, 4.15, 0.05, 2.05, 21.4, 'metal', BEIGE);
}

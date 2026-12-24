export const medidas = { ancho: 16.0, fondo: 34.4, alto: 23.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xc2a57c, PIEDRA2 = 0xb08a5a, NEGRO = 0x1b1b1e, NEGRO2 = 0x26262a;
  const BLANCO = 0xd6d3cb, GRIS = 0x8b8982, VID = 0x3a444c, VID2 = 0x59626d, VID3 = 0x8d9aa3;
  const ORO = 0xd9a32a, ESCAL = 0xb5ab98;
  const H = 20.9, L = 5.4, R = 10.6, B = 3.7, ZR = 6.5;
  const sof = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- Massing ----------
  caja(0, 16, 0, H, ZR, 24, 'concreto', GRIS);
  caja(0, 16, 0, 11, 24, 34.2, 'concreto', GRIS);
  caja(0, L, B, 11, 0, ZR, 'concreto', PIEDRA);
  caja(R, 16, B, 11, 0, ZR, 'concreto', PIEDRA);
  caja(0, 16, 11, H, 0, ZR, 'concreto', PIEDRA);
  caja(L, R, 9.3, 11, 0, ZR, 'concreto', PIEDRA);
  sof(L, R, 0, ZR, 9.29, 'concreto', PIEDRA2);
  sof(0, L, 0, ZR, B - 0.01, 'liso', PIEDRA2);
  sof(R, 16, 0, ZR, B - 0.01, 'liso', PIEDRA2);

  // ---------- Stepped curtain wall ----------
  const y0 = 5.2, rh = 1.45;
  const op = { marco: NEGRO, grosor: 0.06, saliente: 0.08 };
  const win = (a, b, r, col) =>
    ventana('frente', a, b, y0 + r * rh, y0 + (r + 1) * rh, 0, { ...op, vidrio: col });
  const izqs = [12.65, 12.25, 11.88, 11.5];
  for (let r = 0; r < 4; r++) {
    const c = r === 3 ? VID2 : VID;
    const parts = [[14.02, 15.4], [12.65, 14.02]];
    if (r > 0) parts.push([izqs[r], 12.65]);
    for (const [a, b] of parts) {
      win(a, b, r, c);
      win(16 - b, 16 - a, r, c);
    }
  }
  const filas = [VID2, VID, VID3, VID2, VID3, VID2];
  rejilla(0.6, 15.4, y0 + 4 * rh, y0 + 10 * rh, 11, 6, (a0, a1, b0, b1) => {
    const j = Math.max(0, Math.min(5, Math.round((b0 - 11) / rh)));
    ventana('frente', a0, a1, b0, b1, 0, { ...op, vidrio: filas[j] });
  }, { margenX: 0, margenY: 0 });
  // heavy black edge profiles
  caja(0.5, 0.6, 5.12, 19.78, -0.12, 0, 'metal', NEGRO);
  caja(15.4, 15.5, 5.12, 19.78, -0.12, 0, 'metal', NEGRO);
  caja(0.5, 15.5, 19.68, 19.8, -0.12, 0, 'metal', NEGRO);
  caja(5.0, 11.0, 10.92, 11.02, -0.12, 0, 'metal', NEGRO);
  caja(12.6, 15.5, 5.1, 5.2, -0.12, 0, 'metal', NEGRO);
  caja(0.5, 3.4, 5.1, 5.2, -0.12, 0, 'metal', NEGRO);

  // ---------- Central recess ----------
  pano('frente', L, R, 1, 9.3, ZR - 0.02, 'liso', BLANCO);
  pano('der', 0.5, ZR, B, 9.3, L + 0.01, 'liso', BLANCO);
  pano('izq', 0.5, ZR, B, 9.3, R - 0.01, 'concreto', PIEDRA2);
  // second and third level galleries
  caja(L, R, 3.75, 4.15, 0.9, ZR, 'liso', BLANCO);
  sof(L, R, 0.9, ZR, 3.74, 'liso', BLANCO);
  caja(L, R, 6.75, 7.05, 3.2, ZR, 'liso', BLANCO);
  sof(L, R, 3.2, ZR, 6.74, 'liso', BLANCO);
  ventana('frente', 5.8, 7.9, 4.2, 6.5, ZR - 0.03, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('frente', 8.2, 10.3, 4.2, 6.5, ZR - 0.03, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('frente', 6.2, 9.8, 7.1, 8.9, ZR - 0.03, { vidrio: VID3, marco: NEGRO, nx: 3 });
  // diagonal stair flight behind the grille
  cuad([5.5, 6.75, 3.3], [5.5, 7.05, 3.3], [9.6, 4.6, 3.3], [9.6, 4.15, 3.3], 'liso', BLANCO);
  cuad([5.5, 6.75, 3.3], [9.6, 4.15, 3.3], [9.6, 4.15, 4.4], [5.5, 6.75, 4.4], 'liso', 0xaaa69d);
  // fretwork railing on third level
  caja(L, R, 7.05, 7.12, 3.2, 3.26, 'metal', NEGRO2);
  caja(L, R, 7.8, 7.87, 3.2, 3.26, 'metal', NEGRO2);
  for (let i = 0; i < 9; i++) {
    const a = L + 0.04 + i * 0.573, b = a + 0.5;
    caja(a, a + 0.04, 7.1, 7.82, 3.2, 3.25, 'metal', NEGRO2);
    caja(b - 0.04, b, 7.1, 7.82, 3.2, 3.25, 'metal', NEGRO2);
    caja(a, b, 7.27, 7.31, 3.2, 3.25, 'metal', NEGRO2);
    caja(a, b, 7.59, 7.63, 3.2, 3.25, 'metal', NEGRO2);
  }
  // tall black grille at the facade
  for (const y of [4.1, 4.45, 6.55, 6.85])
    caja(L - 0.05, R + 0.05, y, y + 0.07, -0.08, 0.02, 'metal', NEGRO);
  for (let i = 0; i <= 34; i++) {
    const x = L + 0.03 + i * 0.151;
    const low = i > 24 ? 3.6 : 4.0;
    caja(x - 0.022, x + 0.022, low, 6.98, -0.06, -0.01, 'metal', NEGRO2);
  }
  caja(9.1, R + 0.05, 3.68, 3.74, -0.08, 0.02, 'metal', NEGRO);
  for (let i = 0; i < 17; i++) {
    const a = L + 0.06 + i * 0.302;
    caja(a, a + 0.24, 4.28, 4.32, -0.075, -0.01, 'metal', NEGRO);
  }

  // ---------- Entrance steps and lobby ----------
  caja(L, R, 0, 1.0, 0.4, ZR, 'concreto', ESCAL);
  for (let i = 0; i < 5; i++) {
    const h = 0.2 * (i + 1), z = -1.2 + i * 0.34;
    caja(4.7, 11.0, 0, h, z, i === 4 ? 0.95 : z + 0.36, 'concreto', ESCAL);
    pano('frente', 4.7, 11.0, h - 0.05, h, z - 0.006, 'liso', 0xd0c7b5);
  }
  // salon shopfront inside the recess
  caja(L, 9.0, 1.0, 3.75, 3.0, ZR, 'liso', NEGRO);
  ventana('frente', 5.5, 7.2, 1.1, 3.1, 3.0, { vidrio: VID, marco: NEGRO2, nx: 2 });
  ventana('frente', 7.3, 8.9, 1.1, 3.1, 3.0, { vidrio: VID, marco: NEGRO2, nx: 2 });
  aviso('frente', 5.5, 8.9, 3.2, 3.65, 2.96, 'THE HAIR & BEAUTY SALON', { fondo: 0x1b1b1e, tinta: 0xe2ddd0 });
  pano('frente', 6.55, 6.62, 1.2, 3.0, 2.92, 'liso', 0xd8fff2);
  pano('frente', 6.8, 6.85, 1.2, 3.0, 2.92, 'liso', 0xd8fff2);
  ventana('der', 3.2, 6.3, 1.1, 3.1, 9.0, { vidrio: VID, marco: NEGRO2, nx: 3 });
  ventana('frente', 9.1, 10.5, 1.02, 3.3, ZR - 0.03, { vidrio: 0x20262b, marco: NEGRO, nx: 2 });
  // display case at the right of the entrance
  caja(9.85, R, 1.0, 3.75, 0.95, 2.4, 'liso', NEGRO);
  ventana('frente', 9.92, 10.54, 1.15, 3.45, 0.95, { vidrio: VID3, marco: NEGRO });
  ventana('izq', 1.05, 2.3, 1.15, 3.45, 9.85, { vidrio: VID3, marco: NEGRO });

  // ---------- Left ground floor: shop ----------
  caja(0, L, 0, B, 0.45, ZR, 'liso', NEGRO);
  caja(0, 0.35, 0, B, 0.1, 0.45, 'liso', NEGRO);
  caja(4.5, L, 0, B, 0.1, 0.45, 'liso', NEGRO);
  pano('frente', 0.35, 1.35, 0, 2.9, 0.43, 'ladrillo', 0x6e4a3a);
  pano('frente', 3.6, 4.5, 0, 2.9, 0.43, 'ladrillo', 0x6e4a3a);
  ventana('frente', 1.4, 2.5, 0.05, 2.8, 0.45, { vidrio: VID, marco: NEGRO2 });
  ventana('frente', 2.5, 3.55, 0.5, 2.8, 0.45, { vidrio: VID, marco: NEGRO2 });
  caja(0.35, 4.5, 2.95, 3.6, 0.2, 0.45, 'liso', NEGRO2);
  aviso('frente', 0.6, 4.3, 3.0, 3.55, 0.17, 'ESTILO', { fondo: 0x1b1b1e, tinta: 0xf0ece2 });
  // posters by the entrance
  aviso('frente', 4.6, 5.3, 2.0, 2.9, 0.07, 'DEPILACIÓN', { fondo: 0x2b2a26, tinta: 0xe5d9a8 });

  // ---------- Right ground floor: garage ----------
  caja(R, 16, 0, B, 0.8, ZR, 'liso', 0x101012);
  caja(R, 11.8, 0, B, 0.12, 0.8, 'liso', NEGRO2);
  caja(15.5, 16, 0, B, 0.12, 0.8, 'liso', NEGRO2);
  const gz = 0.5;
  for (const y of [0.05, 1.05, 1.75, 2.88, 3.58])
    caja(11.8, 15.5, y, y + 0.08, gz - 0.03, gz + 0.05, 'metal', NEGRO2);
  for (let i = 0; i <= 28; i++) {
    const x = 11.86 + i * 0.1279;
    caja(x - 0.02, x + 0.02, 0.05, 3.66, gz, gz + 0.04, 'metal', 0x303035);
  }
  caja(11.8, 11.9, 0, B, gz - 0.05, gz + 0.06, 'metal', NEGRO);
  caja(15.4, 15.5, 0, B, gz - 0.05, gz + 0.06, 'metal', NEGRO);
  // yellow fretwork panel
  caja(11.85, 15.45, 1.14, 1.72, gz - 0.09, gz, 'metal', ORO);
  const pz = gz - 0.1;
  for (let i = 0; i < 7; i++) {
    const a = 11.95 + i * 0.49, b = a + 0.4;
    pano('frente', a, b, 1.23, 1.63, pz, 'liso', NEGRO);
    pano('frente', a + 0.06, b - 0.06, 1.29, 1.57, pz - 0.008, 'liso', ORO);
    pano('frente', a + 0.12, b - 0.12, 1.35, 1.51, pz - 0.016, 'liso', NEGRO);
    if (i < 6) pano('frente', b, b + 0.09, 1.39, 1.47, pz, 'liso', NEGRO);
  }
  // no parking sign
  caja(13.1, 13.65, 1.9, 2.62, gz - 0.06, gz + 0.01, 'liso', 0xf2f2f0);
  aviso('frente', 13.2, 13.55, 2.2, 2.57, gz - 0.08, 'P', { fondo: 0xf2f2f0, tinta: 0xc02020 });
  aviso('frente', 13.12, 13.63, 1.93, 2.17, gz - 0.08, 'PROHIBIDO PARQUEAR', { fondo: 0xf2f2f0, tinta: 0x151515 });
  // small lamp under the overhang
  caja(13.45, 13.7, 3.56, 3.7, 0.15, 0.4, 'liso', 0xe6e4dc);

  // ---------- Rear facades ----------
  for (let f = 0; f < 3; f++)
    rejilla(1, 15, 11.9 + f * 2.9, 13.5 + f * 2.9, 5, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 24, { vidrio: VID, marco: NEGRO, nx: 2 }), { margenX: 0.35, margenY: 0 });
  for (let f = 0; f < 3; f++)
    rejilla(1, 15, 1.4 + f * 3.3, 3.0 + f * 3.3, 5, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 34.2, { vidrio: VID, marco: NEGRO, nx: 2 }), { margenX: 0.35, margenY: 0 });

  // ---------- Roofs ----------
  techo(0.25, 15.75, 0.25, 23.75, H + 0.01, 'concreto', 0x77746e);
  const Hp = H + 0.45;
  caja(0, 16, H, Hp, 0, 0.25, 'concreto', PIEDRA);
  caja(0, 16, H, Hp, 23.75, 24, 'concreto', GRIS);
  caja(0, 0.25, H, Hp, 0.25, 23.75, 'concreto', GRIS);
  caja(15.75, 16, H, Hp, 0.25, 23.75, 'concreto', GRIS);
  caja(0, 16, Hp, Hp + 0.06, 0, 0.3, 'metal', 0x9a958a);
  // stair / lift housing
  caja(5.6, 10.4, H, 22.9, 10, 15.5, 'concreto', 0xa39c8e);
  caja(5.5, 10.5, 22.9, 23.0, 9.9, 15.6, 'concreto', 0x7d7a74);
  ventana('frente', 6.2, 7.2, H + 0.05, 22.6, 10, { vidrio: VID, marco: NEGRO });
  caja(11.8, 13.8, H, 22.1, 14, 16, 'metal', 0x9da0a2);
  // lower rear roof
  techo(0.2, 15.8, 24, 34, 11.01, 'concreto', 0x77746e);
  caja(0, 16, 11, 11.7, 34.0, 34.2, 'concreto', GRIS);
  caja(0, 0.2, 11, 11.7, 24, 34.0, 'concreto', GRIS);
  caja(15.8, 16, 11, 11.7, 24, 34.0, 'concreto', GRIS);
}

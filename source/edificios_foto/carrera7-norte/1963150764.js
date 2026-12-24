export const medidas = { ancho: 22.7, fondo: 24.4, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xb96d4c, NAR2 = 0xb06345, LAD = 0xb0705a, JUN = 0x7d4833, BORDE = 0x6b4a3c;
  const CREMA = 0xcdccb6, GRIS = 0x8d8b84, ROJO = 0x8c4c3b, NEGRO = 0x24252a;
  const VID = 0x4a5a66, VOS = 0x232c33, MAR = 0x2b2b2d, OCRE = 0xb5843f, LOSA = 0x77726b;
  const R = 21.6, T = 22.5; // roof slab and parapet top
  const ZL = 0.2, ZR = 0.5;

  // ---------- main volumes ----------
  // left block (blind wall)
  caja(5.4, 13.4, 0, 6.2, ZL, 0.6, 'concreto', GRIS);
  caja(5.4, 13.4, 6.2, T, ZL, 0.6, 'liso', NAR);
  caja(5.4, 13.4, 0, R, 0.6, 14.4, 'liso', NAR2);
  // right block: overhangs the side street above the ground floor
  caja(15.6, 21.8, 0, 4.6, ZR, 14.6, 'ladrillo', ROJO);
  caja(15.6, 22.4, 4.6, T, ZR, 0.8, 'liso', NAR);
  caja(15.6, 22.4, 4.6, R, 0.8, 13.4, 'ladrillo', LAD);
  caja(15.6, 22.15, 4.6, R, 13.4, 14.6, 'liso', NEGRO);
  // centre, behind the open slot
  caja(13.4, 15.6, 0, R, 4, 14.6, 'liso', OCRE);
  caja(13.4, 15.6, 0, 6.2, ZR, 4, 'ladrillo', ROJO);
  // rear volumes
  caja(5.05, 12.1, 0, R, 14.4, 23.9, 'ladrillo', LAD);
  caja(12.1, 15.3, 0, R, 14.4, 20.4, 'ladrillo', LAD);
  // set-back left wing
  caja(0.12, 5.4, 0, R, 7.75, 14.2, 'ladrillo', 0x9a6450);

  // ---------- open slot with beams ----------
  for (const y of [7.9, 11.05, 14.4, 17.55, 20.8]) {
    caja(13.4, 15.6, y, y + 0.5, ZR, 0.85, 'liso', NAR2);
    pano('frente', 13.4, 15.6, y + 0.42, y + 0.5, ZR - 0.01, 'liso', BORDE);
  }
  caja(13.5, 15.6, 21.3, 22.4, 0.65, 0.85, 'ladrillo', 0x855443);
  pano('frente', 13.4, 15.6, 19.4, R, 3.98, 'ladrillo', 0xa08c7c);
  for (let k = 0; k < 5; k++) {
    const y = 6.4 + k * 3.22;
    ventana('izq', 2.5, 3.7, y, y + 1.3, 15.6, { vidrio: VOS, marco: 0x18181a });
  }

  // ---------- render joints on the blind wall ----------
  const jy = [7.9, 8.35, 11.1, 11.55, 14.4, 14.85, 17.6, 18.05, 21.1];
  for (const y of jy) {
    pano('frente', 5.4, 13.4, y, y + 0.035, ZL - 0.01, 'liso', JUN);
    pano('frente', 15.6, 22.4, y, y + 0.035, ZR - 0.01, 'liso', JUN);
  }
  const tramos = [[6.2, 7.9], [8.35, 11.1], [11.55, 14.4], [14.85, 17.6], [18.05, 21.1]];
  tramos.forEach((t, k) => {
    if (k === 0) return;
    for (const x of [6.2, 7.0, 11.6, 12.4]) pano('frente', x, x + 0.03, t[0], t[1], ZL - 0.01, 'liso', JUN);
    for (const x of [16.8, 17.6, 20.7, 21.5]) pano('frente', x, x + 0.03, t[0], t[1], ZR - 0.01, 'liso', JUN);
  });
  pano('frente', 15.6, 22.4, 7.8, 7.92, ZR - 0.015, 'liso', BORDE);
  // weathered parapet edge
  pano('frente', 5.4, 13.4, T - 0.14, T, ZL - 0.015, 'liso', BORDE);
  pano('frente', 15.6, 22.4, T - 0.12, T, ZR - 0.015, 'liso', BORDE);

  // ---------- lower wall, left: peeling cream panels ----------
  const tonos = [0xd2d1bc, 0xc8c8b4, 0xd8d6c4, 0xbfc0ae];
  rejilla(5.4, 13.4, 0.1, 6.1, 8, 6, (a0, a1, y0, y1, i, j) => {
    const h = (i * 7 + j * 5 + i * j * 3) % 11;
    if (h === 4 || (h === 7 && i > 1)) return;
    const d = ((i * 3 + j * 2) % 4) * 0.05;
    pano('frente', a0 + 0.02 + (h % 3 === 0 ? d : 0), a1 - 0.02, y0 + 0.02 + (h % 2 ? d : 0), y1 - 0.02,
      ZL - 0.012, 'liso', tonos[h % 4]);
  });
  pano('frente', 5.4, 13.4, 6.05, 6.2, ZL - 0.02, 'liso', 0x5f5a54);
  // graffiti
  pano('frente', 9.8, 12.4, 1.25, 2.35, ZL - 0.024, 'liso', 0x33484c);
  for (let i = 0; i < 5; i++) {
    const x = 9.92 + i * 0.48, o = (i % 2) * 0.12;
    pano('frente', x, x + 0.4, 1.4 + o, 2.12 + o, ZL - 0.034, 'liso', i % 2 ? 0x86bdb5 : 0x5fa8a2);
    pano('frente', x + 0.14, x + 0.25, 1.6 + o, 1.9 + o, ZL - 0.044, 'liso', 0x33484c);
  }
  for (let i = 0; i < 6; i++) {
    const x = 5.8 + i * 0.42;
    pano('frente', x, x + 0.1, 0.9 + (i % 3) * 0.2, 2.1 - (i % 2) * 0.3, ZL - 0.024, 'liso', 0x70757c);
  }

  // ---------- lower wall, right: exposed brick, cream bands ----------
  pano('frente', 15.6, 21.8, 4.6, 6.2, ZR - 0.012, 'ladrillo', ROJO);
  pano('frente', 21.35, 21.8, 6.2, 7.1, ZR - 0.012, 'ladrillo', 0x87594a);
  pano('frente', 13.4, 20.9, 4.65, 5.2, ZR - 0.024, 'liso', CREMA);
  pano('frente', 13.4, 20.9, 5.95, 6.15, ZR - 0.024, 'concreto', 0x75665c);
  pano('frente', 20.95, 21.65, 0.3, 6.1, ZR - 0.03, 'concreto', 0xb9b5a4);
  pano('frente', 21.0, 21.5, 2.6, 4.2, ZR - 0.04, 'liso', CREMA);
  pano('frente', 21.0, 21.45, 5.1, 5.9, ZR - 0.04, 'liso', CREMA);
  pano('frente', 14.8, 15.1, 1.9, 4.65, ZR - 0.024, 'concreto', 0x8f7466);
  pano('frente', 13.4, 20.9, 1.6, 1.95, ZR - 0.024, 'concreto', 0x99918a);
  pano('frente', 13.4, 20.9, 0, 0.5, ZR - 0.024, 'concreto', 0x8b8580);
  for (let i = 0; i < 5; i++)
    pano('frente', 13.7 + i * 1.4, 14.5 + i * 1.4, 1.2, 1.75 + (i % 2) * 0.35, ZR - 0.034, 'liso', i % 2 ? 0x9a9dac : 0xaaa79c);

  // ---------- side street facade: 5 floors x 3 windows ----------
  const wz = [[1.3, 4.5], [5.6, 8.8], [9.85, 12.95]];
  for (let k = 0; k < 5; k++) {
    const y = 6.2 + k * 3.2;
    for (const w of wz) {
      ventana('der', w[0], w[1], y, y + 1.85, 22.4, { vidrio: k > 2 ? 0x8498a6 : VID, marco: MAR, nx: 2, ny: 1 });
      pano('der', w[0] - 0.1, w[1] + 0.1, y - 0.14, y - 0.02, 22.42, 'ladrillo', 0x8f5845);
    }
  }
  pano('der', 0.5, 13.4, 4.6, 4.78, 22.415, 'liso', 0x8f5845);

  // recessed glazed ground floor
  pano('der', 0.8, 11.5, 0, 4.6, 21.815, 'liso', NEGRO);
  ventana('der', 1.1, 5.2, 0.35, 3.1, 21.83, { vidrio: VOS, marco: MAR, nx: 4, ny: 1 });
  ventana('der', 5.5, 9.2, 0.35, 3.1, 21.83, { vidrio: VOS, marco: MAR, nx: 4, ny: 1 });
  ventana('der', 1.1, 9.2, 3.25, 4.4, 21.83, { vidrio: 0x3a4852, marco: MAR, nx: 8, ny: 1 });
  ventana('der', 9.5, 11.3, 0.05, 2.5, 21.83, { vidrio: VOS, marco: 0x55565a, nx: 2, ny: 1 });
  ventana('der', 9.5, 11.3, 2.9, 4.4, 21.83, { vidrio: 0x3a4852, marco: MAR, nx: 2, ny: 1 });
  caja(21.8, 22.3, 0, 4.6, 5.22, 5.48, 'liso', NEGRO);
  caja(21.8, 22.3, 0, 4.6, 9.22, 9.48, 'liso', NEGRO);

  // ---------- black corner base ----------
  caja(15.3, 22.1, 0, 2.6, 14.6, 23.9, 'liso', 0x303136);
  caja(21.8, 22.1, 0, 2.6, 11.5, 14.6, 'liso', 0x303136);
  caja(15.3, 22.68, 2.6, 5.8, 14.6, 24.25, 'liso', NEGRO);
  caja(21.8, 22.68, 2.6, 5.8, 11.5, 14.6, 'liso', NEGRO);
  for (const c of [14.1, 17.1, 20.1, 23.1])
    ventana('der', c - 0.55, c + 0.55, 3.35, 5.05, 22.61, { vidrio: VOS, marco: 0xb08c74, grosor: 0.14, saliente: 0.08, nx: 2, ny: 1 });
  for (let i = 0; i < 4; i++) {
    const z = 11.8 + i * 3.02;
    ventana('der', z, z + 2.6, 0.3, 2.45, 22.1, { vidrio: VOS, marco: MAR, nx: 3, ny: 1 });
  }
  for (const c of [17, 19, 21])
    ventana('fondo', c - 0.55, c + 0.55, 3.35, 5.05, 24.25, { vidrio: VOS, marco: 0xb08c74, grosor: 0.12, saliente: 0.06 });
  ventana('fondo', 16, 21.5, 0.3, 2.4, 23.9, { vidrio: VOS, marco: MAR, nx: 5, ny: 1 });

  // ---------- curved curtain wall ----------
  const cx = 15.3, cz = 14.6, N = 14, V0 = 5.8, V1 = 21.2;
  const P = (i, e) => {
    const t = (i / N) * Math.PI / 2;
    return [cx + (6.95 + e) * Math.cos(t), cz + (9.5 + e) * Math.sin(t)];
  };
  const banda = (i, e, y0, y1, m, c) => {
    const a = P(i, e), b = P(i + 1, e);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  };
  caja(cx, 19.8, 5.8, 21.4, cz, 20.6, 'liso', NEGRO);
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 5; k++) {
      const y0 = V0 + k * (V1 - V0) / 5, y1 = V0 + (k + 1) * (V1 - V0) / 5;
      banda(i, 0, y0, y0 + 0.9, 'vidrio', i < 2 ? 0x2f3b44 : 0x5b6f7e);
      banda(i, 0, y0 + 0.9, y1, 'vidrio', i < 2 ? 0x35434d : ((i + k) % 5 === 0 ? 0x71899a : 0x8298a8));
      banda(i, 0.03, y0, y0 + 0.08, 'metal', 0x33363a);
      banda(i, 0.03, y0 + 0.9, y0 + 0.96, 'metal', 0x33363a);
    }
    banda(i, 0.05, V1, T, 'ladrillo', LAD);
    banda(i, -0.2, R, T, 'ladrillo', LAD);
    const a = P(i, 0.05), b = P(i + 1, 0.05), c = P(i + 1, -0.2), d = P(i, -0.2);
    cuad([a[0], T, a[1]], [b[0], T, b[1]], [c[0], T, c[1]], [d[0], T, d[1]], 'concreto', 0x8c6a5c);
  }
  for (let i = 1; i < N; i++) {
    const a = P(i, 0);
    caja(a[0] - 0.04, a[0] + 0.04, V0, V1, a[1] - 0.04, a[1] + 0.04, 'metal', 0x33363a);
  }
  for (let i = 0; i < N; i += 2) {
    const a = P(i, 0), b = P(i + 1, 0), c = P(i + 2, 0);
    cuad([cx, R, cz], [a[0], R, a[1]], [b[0], R, b[1]], [c[0], R, c[1]], 'concreto', LOSA);
  }
  // rear-notch side of the curved volume
  cuad([cx, 5.8, cz], [cx, 5.8, 24.1], [cx, T, 24.1], [cx, T, cz], 'ladrillo', LAD);
  // flat dark glass strip between the brick and the curve
  for (let k = 0; k < 5; k++) {
    const y = 5.8 + k * 3.08;
    ventana('der', 13.45, 14.55, y, y + 3.08, 22.15, { vidrio: VOS, marco: MAR, nx: 1, ny: 3 });
  }
  caja(21.9, 22.4, V1, T, 13.4, 14.65, 'ladrillo', LAD);

  // ---------- left wing and hidden sides ----------
  for (let k = 0; k < 6; k++) {
    const y = 3.35 + k * 3.2;
    ventana('frente', 0.9, 1.9, y, y + 1.5, 7.75, { vidrio: VOS, marco: MAR });
    ventana('frente', 2.9, 3.9, y, y + 1.5, 7.75, { vidrio: VOS, marco: MAR });
    ventana('fondo', 1.2, 3.8, y, y + 1.5, 14.2, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('fondo', 5.9, 8.1, y, y + 1.6, 23.9, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('fondo', 9.1, 11.3, y, y + 1.6, 23.9, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('fondo', 12.9, 14.5, y, y + 1.4, 20.4, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }
  caja(8, 9.1, 0, 2.3, 23.9, 23.95, 'metal', 0x4a4d50);

  // ---------- roof ----------
  techo(5.4, 13.4, 0.6, 14.4, R + 0.02, 'concreto', LOSA);
  techo(13.4, 15.6, 4, 14.6, R + 0.02, 'concreto', LOSA);
  techo(15.6, 22.2, 0.8, 14.6, R + 0.02, 'concreto', LOSA);
  techo(5.05, 12.1, 14.4, 23.9, R + 0.02, 'concreto', LOSA);
  techo(12.1, 15.3, 14.6, 20.4, R + 0.02, 'concreto', LOSA);
  techo(0.12, 5.4, 7.75, 14.2, R + 0.02, 'concreto', LOSA);
  // parapets
  caja(22.2, 22.4, R, T, 0.8, 13.4, 'ladrillo', LAD);
  caja(5.4, 5.6, R, T, 0.6, 7.75, 'liso', NAR2);
  caja(13.2, 13.4, R, T, 0.6, 4, 'liso', NAR2);
  caja(15.6, 15.8, R, T, 0.8, 4, 'liso', NAR2);
  caja(13.2, 15.8, R, T, 4, 4.2, 'ladrillo', 0xa08c7c);
  caja(0.12, 5.4, R, T, 7.75, 7.95, 'ladrillo', 0x9a6450);
  caja(0.12, 0.32, R, T, 7.95, 14.2, 'ladrillo', 0x9a6450);
  caja(0.32, 5.25, R, T, 14.0, 14.2, 'ladrillo', 0x9a6450);
  caja(5.05, 5.25, R, T, 14.2, 23.9, 'ladrillo', LAD);
  caja(5.25, 12.1, R, T, 23.7, 23.9, 'ladrillo', LAD);
  caja(11.9, 12.1, R, T, 20.4, 23.7, 'ladrillo', LAD);
  caja(11.9, 15.3, R, T, 20.2, 20.4, 'ladrillo', LAD);
  // stair and lift head
  caja(9.6, 13.2, R, 23.3, 9.5, 13.5, 'liso', NAR2);
  pano('frente', 10.8, 11.7, R + 0.02, 23.15, 9.48, 'metal', 0x55585b);
  // glass balustrade of the roof terrace
  baranda('frente', 15.8, 22.3, T, 0.65, { alto: 0.75, color: 0xb8bcc0, vidrio: 0xa9bcc6 });
  baranda('der', 0.7, 13.3, T, 22.3, { alto: 0.75, color: 0xb8bcc0, vidrio: 0xa9bcc6 });
}

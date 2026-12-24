export const medidas = { ancho: 49.7, fondo: 94.8, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f5440, BLANCO = 0xd3d5d4, OSC = 0x2f343c, NEGRO = 0x1f2124;
  const GRIS = 0xa9adad, LOSA = 0xb9b5ab, VID = 0x27323b, VIDT = 0x66737d, CUB = 0x8d9293;

  // ---------- FRONT BODY (brick / white, deep recess below) ----------
  caja(9.2, 28, 0, 10.3, 3, 30, 'ladrillo', LAD);
  caja(28, 41, 0, 11.1, 3, 30, 'liso', BLANCO);
  caja(41, 47.2, 0, 10.3, 3, 30, 'ladrillo', LAD);
  caja(9.2, 14.2, 0, 10.3, 0, 3, 'ladrillo', LAD);
  caja(41, 47.2, 0, 10.3, 0, 3, 'ladrillo', LAD);
  caja(14.2, 28, 8, 10.3, 0, 3, 'ladrillo', LAD);
  caja(28, 41, 8, 11.1, 0, 3, 'liso', BLANCO);
  // copings
  caja(9.2, 28, 10.3, 10.45, 0, 0.35, 'concreto', LOSA);
  caja(41, 47.2, 10.3, 10.45, 0, 0.35, 'concreto', LOSA);
  caja(28, 41, 11.1, 11.25, 0, 0.35, 'metal', GRIS);
  caja(9.2, 9.5, 10.3, 10.45, 0.35, 30, 'concreto', LOSA);
  caja(46.9, 47.2, 10.3, 10.45, 0.35, 30, 'concreto', LOSA);
  techo(9.5, 28, 0.35, 30, 10.33, 'concreto', CUB);
  techo(41, 46.9, 0.35, 30, 10.33, 'concreto', CUB);
  techo(28, 41, 0.35, 30, 11.13, 'metal', 0xb8bdbd);

  // long canopy
  caja(13.8, 41.4, 7.75, 8.1, -1.3, 0.1, 'concreto', LOSA);
  caja(13.8, 41.4, 7.45, 7.75, -0.2, 0.1, 'metal', NEGRO);

  // dark recessed front
  pano('frente', 14.2, 41, 0, 8, 2.96, 'liso', NEGRO);
  const n = 6, w = 26.8 / n;
  for (let i = 0; i < n; i++) {
    const a = 14.2 + i * w, b = a + w;
    ventana('frente', a + 0.25, b - 0.25, 4.6, 7.5, 2.95, {vidrio: VID, marco: 0x3b3e42, nx: 4, ny: 2});
    if (i === 1 || i === 4) {
      // workshop roller doors
      pano('frente', a + 0.3, b - 0.3, 0, 4.2, 2.93, 'metal', 0x4a4e52);
      for (let k = 1; k < 7; k++)
        caja(a + 0.3, b - 0.3, k * 0.6 - 0.03, k * 0.6 + 0.03, 2.87, 2.96, 'metal', 0x33363a);
    } else {
      ventana('frente', a + 0.25, b - 0.25, 0.15, 4.2, 2.95, {vidrio: VID, marco: 0x3b3e42, nx: 4, ny: 2});
    }
    if (i > 0) caja(a - 0.15, a + 0.15, 0, 8, 0.15, 0.45, 'metal', 0x2a2c30);
  }
  caja(14.2, 41, 4.25, 4.5, 2.7, 3, 'metal', 0x4a4d50);

  // brick piers: door and small openings
  caja(10.6, 12.2, 0, 2.5, -0.05, 0.05, 'metal', 0x3a4046);
  caja(10.3, 12.5, 2.6, 2.75, -0.7, 0.05, 'concreto', LOSA);
  ventana('frente', 42.4, 45.8, 1, 3, 0, {vidrio: VID, marco: 0x3b3e42, nx: 3});
  ventana('frente', 42.4, 45.8, 5, 7, 0, {vidrio: VID, marco: 0x3b3e42, nx: 3});

  // ---------- RIGHT SIDE: long dark upper storey, pale lower storey ----------
  pano('der', 0.4, 29.8, 4.7, 8.7, 47.22, 'liso', 0x35302f);
  pano('der', 0.4, 29.8, 0, 4.3, 47.22, 'liso', 0xb9b7b0);
  caja(47.15, 47.4, 8.7, 8.95, 0.4, 6.2, 'metal', GRIS);
  caja(47.15, 47.4, 8.7, 8.95, 6.8, 29.8, 'metal', GRIS);
  for (let i = 0; i < 8; i++) {
    const a = 0.8 + i * 3.62;
    ventana('der', a, a + 2.8, 5.6, 7.9, 47.23, {vidrio: VID, marco: 0x55575b, nx: 3, saliente: 0.05});
    if (i % 3 === 1) pano('der', a, a + 2.8, 0, 3.4, 47.25, 'metal', 0x5b6165);
    else ventana('der', a, a + 2.8, 1.1, 3.4, 47.23, {vidrio: VID, marco: 0x55575b, nx: 2, saliente: 0.05});
  }

  // left side of the front body
  for (let i = 0; i < 6; i++) {
    const a = 2 + i * 4;
    ventana('izq', a, a + 2.4, 5.8, 7.4, 9.2, {vidrio: VID, marco: 0x3b3e42, nx: 3});
  }

  // ---------- MIDDLE BODY ----------
  caja(2.5, 48, 0, 9.5, 30, 52, 'liso', 0xc4c7c6);
  techo(2.5, 48, 30, 52, 9.53, 'concreto', CUB);
  for (let i = 0; i < 5; i++) {
    const a = 31.2 + i * 4;
    ventana('der', a, a + 2.8, 5.6, 7.9, 48, {vidrio: VID, marco: 0x55575b, nx: 3});
    ventana('der', a, a + 2.8, 1.2, 3.4, 48, {vidrio: VID, marco: 0x55575b, nx: 3});
  }

  // ---------- DARK OFFICE TOWER ----------
  const tx0 = 2.45, tx1 = 34, tz0 = 29.95, tz1 = 46, H = 18.5;
  caja(tx0, tx1, 0, H, tz0, tz1, 'liso', OSC);
  techo(tx0 + 0.3, tx1 - 0.3, tz0 + 0.3, tz1 - 0.3, H + 0.02, 'concreto', 0x777b7d);
  caja(tx0, tx1, H, H + 0.35, tz0, tz0 + 0.25, 'metal', OSC);
  caja(tx0, tx1, H, H + 0.35, tz1 - 0.25, tz1, 'metal', OSC);
  caja(tx0, tx0 + 0.25, H, H + 0.35, tz0 + 0.25, tz1 - 0.25, 'metal', OSC);
  caja(tx1 - 0.25, tx1, H, H + 0.35, tz0 + 0.25, tz1 - 0.25, 'metal', OSC);
  caja(22, 28, H, 19.8, 36, 41, 'liso', 0x454a51);

  const filas = [[12.4, 13.9], [15.9, 17.4]];
  for (const [y0, y1] of filas) {
    for (let i = 0; i < 8; i++) {
      const a = 10 + i * 2.95;
      ventana('frente', a, a + 2.8, y0, y1, tz0, {vidrio: VIDT, marco: 0x8b9094, nx: 4, grosor: 0.06});
    }
    caja(tx0 + 0.4, tx1 - 0.2, y0 - 0.45, y0 - 0.3, tz0 - 0.1, tz0 + 0.05, 'metal', 0x92979b);
    for (let i = 0; i < 9; i++) {
      const a = 4 + i * 3.2;
      ventana('fondo', a, a + 2.8, y0, y1, tz1, {vidrio: VIDT, marco: 0x8b9094, nx: 3});
    }
    for (let i = 0; i < 4; i++) {
      const a = tz0 + 1.4 + i * 3.5;
      ventana('der', a, a + 2.8, y0, y1, tx1, {vidrio: VIDT, marco: 0x8b9094, nx: 3});
      ventana('izq', a, a + 2.8, y0, y1, tx0, {vidrio: VIDT, marco: 0x8b9094, nx: 3});
    }
  }
  caja(10, tx1 - 0.2, 14.75, 14.87, tz0 - 0.08, tz0 + 0.05, 'metal', 0x747a80);
  aviso('frente', 3.8, 8.8, 16.1, 17.3, tz0 - 0.06, 'VOLVO', {fondo: OSC, tinta: 0xd9dde0});
  // exposed lower floors of the tower at the left setback
  for (const y of [1.2, 4.8, 8.4]) {
    ventana('frente', 3.4, 8.4, y, y + 1.6, tz0, {vidrio: VID, marco: 0x8b9094, nx: 5});
    for (let i = 0; i < 4; i++) {
      const a = tz0 + 1.4 + i * 3.5;
      ventana('izq', a, a + 2.8, y, y + 1.6, tx0, {vidrio: VID, marco: 0x8b9094, nx: 3});
    }
  }

  // ---------- REAR WAREHOUSE ----------
  const rx0 = 15.1, rx1 = 48, rz0 = 52, rz1 = 94.6, rh = 8.6;
  caja(rx0, rx1, 0, rh, rz0, rz1, 'liso', 0xbfc3c2);
  const naves = 3, d = (rz1 - rz0) / naves;
  for (let i = 0; i < naves; i++) {
    const a = rz0 + i * d, b = a + d, m = (a + b) / 2;
    inclinado(rx0, rx1, rh, a, rh + 1.9, m, 'metal', 0xaab0b1);
    inclinado(rx0, rx1, rh + 1.9, m, rh, b, 'metal', 0xaab0b1);
    for (const x of [rx0, rx1])
      cuad([x, rh, a], [x, rh + 1.9, m], [x, rh, b], [x, rh, m], 'liso', 0xbfc3c2);
    for (let k = 0; k < 3; k++) {
      const s = a + 1.2 + k * 4.3;
      ventana('der', s, s + 3.2, 5.9, 7.6, rx1, {vidrio: VID, marco: 0x6d7275, nx: 4});
      ventana('izq', s, s + 3.2, 5.9, 7.6, rx0, {vidrio: VID, marco: 0x6d7275, nx: 4});
    }
    pano('der', m - 2.2, m + 2.2, 0, 4.6, rx1 + 0.03, 'metal', 0x6b7276);
  }
  for (let i = 0; i < 6; i++) {
    const a = rx0 + 1.4 + i * 5.3;
    ventana('fondo', a, a + 3.6, 5.9, 7.6, rz1, {vidrio: VID, marco: 0x6d7275, nx: 4});
  }
  pano('fondo', 28, 34, 0, 4.8, rz1 + 0.03, 'metal', 0x6b7276);

  // ---------- ROOF EQUIPMENT ----------
  for (let i = 0; i < 4; i++) {
    const x = 29.5 + i * 3;
    caja(x, x + 0.7, 11.1, 11.8, 9, 9.7, 'metal', 0x8b9092);
    caja(x - 0.12, x + 0.82, 11.8, 11.95, 8.88, 9.82, 'metal', 0x6f7476);
  }
  caja(17, 19.5, 10.3, 11.5, 14, 16.5, 'metal', 0x9ca1a2);
  caja(22, 24, 10.3, 11.3, 18, 20, 'metal', 0x9ca1a2);
  caja(39, 42, 9.5, 10.9, 36, 39, 'metal', 0x9ca1a2);
}

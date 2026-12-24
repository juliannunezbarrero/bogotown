export const medidas = { ancho: 26.2, fondo: 69.7, alto: 25.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb9b5aa, CON2 = 0xa5a196, BLANCO = 0xe6e8ea, ACERO = 0x8d959b, ACERO2 = 0x5f676d;
  const TERRA = 0xb0623f, TERRA2 = 0x7f432b, MADERA = 0xb5652f, JUNTA = 0x7c431f;
  const VOSC = 0x3b4448, VCLARO = 0x9dbccb, VMAD = 0xa8662f, PERFIL = 0xd5dadd, LOGO = 0xb0564a;
  const FT = 44, ZB = 1.2, ZE = 9.2, SOF = 11.2;

  // ---------- Massing ----------
  caja(1.2, 13.2, 0, 22.6, 0.15, FT, 'concreto', CON);
  caja(0.4, 1.2, 0, SOF, 0.9, FT, 'concreto', CON);
  caja(0, 1.2, SOF, 22, 0.9, FT, 'concreto', CON);
  caja(13.2, 21.5, SOF, 22, ZB, FT, 'concreto', CON);
  caja(13.2, 21.5, 0, SOF, ZE, FT, 'concreto', CON);
  caja(21.5, 24.8, 0, 22, 8, FT, 'concreto', CON);
  caja(0.4, 24.8, 0, 15, FT, 69.7, 'concreto', CON);

  // ---------- Projecting glass box ----------
  const X0 = 1.2, X1 = 13.2, bay = 3, row = 1.4;
  for (let j = 0; j < 10; j++) {
    for (let i = 0; i < 4; i++) {
      const a = X0 + i * bay, b = a + bay, y0 = j * row, y1 = y0 + row;
      let c = VOSC;
      if (j >= 7) c = 0x718791;
      if (j === 9) c = 0x93a9b3;
      if (j === 6 && i < 3) c = VMAD;
      if (i === 3 && j < 7) {
        pano('frente', a, a + 1.9, y0, y1, 0.1, 'vidrio', VMAD);
        pano('frente', a + 1.9, b, y0, y1, 0.1, 'vidrio', 0x6b6358);
      } else pano('frente', a, b, y0, y1, 0.1, 'vidrio', c);
    }
  }
  for (let j = 0; j <= 10; j++) {
    const y = j * row;
    caja(X0, X1 + 0.06, y, y + 0.12, 0, 0.16, 'metal', PERFIL);
  }
  // white panelled band
  pano('frente', X0, X1, 14.1, 18.6, 0.08, 'liso', BLANCO);
  for (let k = 1; k < 4; k++) pano('frente', X0, X1, 14.1 + k * 1.125, 14.125 + k * 1.125, 0.07, 'liso', 0xb4b9bd);
  for (let i = 1; i < 8; i++) pano('frente', X0 + i * 1.5 - 0.012, X0 + i * 1.5 + 0.012, 14.1, 18.6, 0.07, 'liso', 0xb4b9bd);
  // upper glass
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 4; i++)
      pano('frente', X0 + i * bay, X0 + (i + 1) * bay, 18.6 + j * 1.4, 20 + j * 1.4, 0.1, 'vidrio', j === 0 ? 0x86a5b5 : VCLARO);
    caja(X0, X1, 18.6 + j * 1.4, 18.67 + j * 1.4, 0.03, 0.16, 'metal', PERFIL);
  }
  caja(X0, X1 + 0.06, 22.6, 22.85, 0, 0.4, 'metal', PERFIL);
  // mullions
  for (let i = 1; i < 4; i++) {
    const x = X0 + i * bay;
    caja(x - 0.05, x + 0.05, 0, 14, 0.03, 0.16, 'metal', ACERO);
    caja(x - 0.04, x + 0.04, 18.6, 22.6, 0.05, 0.16, 'metal', ACERO);
  }
  caja(X0 - 0.06, X0 + 0.08, 0, 22.85, 0, 0.9, 'metal', ACERO);
  caja(X1 - 0.08, X1 + 0.1, 0, 22.85, 0, 0.2, 'metal', ACERO);
  // glazed return on the right edge of the box
  pano('der', 0.2, ZB, 0, 22.6, 13.23, 'vidrio', 0x7f959f);
  for (let j = 0; j <= 16; j++) caja(13.2, 13.27, j * 1.4, j * 1.4 + 0.08, 0.15, ZB, 'metal', PERFIL);

  // ---------- Logo and lettering ----------
  function disco(cara, u, v, r, p0, p1, col) {
    const n = 12, pt = (k, p) => {
      const t = (k % n) * Math.PI * 2 / n, a = u + r * Math.cos(t), y = v + r * Math.sin(t);
      return cara === 'frente' ? [a, y, p] : [p, y, a];
    };
    for (let k = 0; k < 5; k++) cuad(pt(k, p0), pt(k + 1, p0), pt(10 - k, p0), pt(11 - k, p0), 'liso', col);
    for (let k = 0; k < n; k++) cuad(pt(k, p0), pt(k + 1, p0), pt(k + 1, p1), pt(k, p1), 'metal', 0x747a80);
  }
  const puntos = [[5.17, 17.4], [6.15, 17.4], [4.2, 16.5], [5.17, 16.5], [5.27, 15.55], [6.27, 15.55]];
  for (const q of puntos) disco('frente', q[0], q[1], 0.49, -0.15, 0.1, LOGO);
  aviso('frente', 6.75, 11.2, 15.95, 16.95, 0.05, 'compensar', { fondo: BLANCO, tinta: 0x39424f });

  // ---------- Left concrete flank with timber recess ----------
  pano('frente', 0.4, 1.14, 8.7, SOF, 0.87, 'liso', MADERA);
  pano('izq', 0.9, 8, 8.7, SOF, 0.37, 'liso', MADERA);
  for (let k = 1; k < 4; k++) {
    pano('frente', 0.4, 1.14, 8.7 + k * 0.62, 8.73 + k * 0.62, 0.86, 'liso', JUNTA);
    pano('izq', 0.9, 8, 8.7 + k * 0.62, 8.73 + k * 0.62, 0.36, 'liso', JUNTA);
  }
  for (let y = 1.4; y < 8.6; y += 1.45) {
    pano('frente', 0.4, 1.14, y, y + 0.03, 0.88, 'liso', 0x8b887f);
    pano('izq', 0.9, FT, y, y + 0.03, 0.38, 'liso', 0x8b887f);
  }
  for (let y = 12.6; y < 21.9; y += 1.45) {
    pano('frente', 0, 1.14, y, y + 0.03, 0.88, 'liso', 0x8b887f);
    pano('izq', 0.9, FT, y, y + 0.03, -0.0, 'liso', 0x8b887f);
  }

  // ---------- Terracotta louvre volume ----------
  pano('frente', 13.3, 21.5, 12.6, 21, ZB - 0.02, 'liso', TERRA2);
  for (let k = 0; k < 35; k++) {
    const y = 12.62 + k * 0.24;
    caja(13.3, 21.5, y, y + 0.17, ZB - 0.1, ZB, 'liso', k % 3 === 1 ? 0xa65a39 : TERRA);
  }
  for (let i = 1; i < 6; i++)
    pano('frente', 13.3 + i * 1.367, 13.32 + i * 1.367, 12.6, 21, ZB - 0.11, 'liso', TERRA2);
  const luces = [[17.2, 20.2], [20.8, 20.2], [14.8, 17.3], [15.9, 17.3], [17.3, 17.3], [19.2, 17.3], [20.3, 17.3], [16, 15.1], [19.4, 16], [20.4, 16]];
  for (const q of luces) pano('frente', q[0], q[0] + 0.2, q[1], q[1] + 0.09, ZB - 0.12, 'liso', 0xe9ddc8);
  caja(13.27, 21.55, SOF, 12.6, ZB - 0.14, ZB + 0.1, 'concreto', CON);
  caja(13.27, 21.55, 21, 22.05, ZB - 0.14, ZB + 0.3, 'concreto', CON);
  for (let i = 1; i < 4; i++) pano('frente', 13.27 + i * 2.07, 13.29 + i * 2.07, SOF, 12.6, ZB - 0.15, 'liso', 0x8b887f);
  // pale soffit
  caja(13.25, 21.5, SOF - 0.08, SOF, ZB, ZE, 'liso', 0xc9c8c2);

  // round corner column
  const cil = (cx, cz, r, y0, y1, n, mat, col) => {
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      cuad([cx + r * Math.cos(a), y0, cz + r * Math.sin(a)], [cx + r * Math.cos(b), y0, cz + r * Math.sin(b)],
        [cx + r * Math.cos(b), y1, cz + r * Math.sin(b)], [cx + r * Math.cos(a), y1, cz + r * Math.sin(a)], mat, col);
    }
  };
  cil(20.95, 1.85, 0.38, 0, SOF, 14, 'concreto', 0xc6c3b9);

  // ---------- Entrance recess ----------
  pano('der', ZB, ZE, 0, SOF - 0.08, 13.23, 'liso', MADERA);
  for (let k = 1; k < 16; k++) pano('der', ZB, ZE, k * 0.7, k * 0.7 + 0.03, 13.24, 'liso', JUNTA);
  for (let k = 1; k < 4; k++) pano('der', ZB + k * 2, ZB + k * 2 + 0.03, 0, SOF - 0.08, 13.24, 'liso', JUNTA);
  const mini = [[4.0, 4.95], [4.34, 4.95], [3.66, 4.62], [4.0, 4.62], [4.0, 4.29], [4.34, 4.29]];
  for (const q of mini) disco('der', q[0], q[1], 0.16, 13.3, 13.22, 0xc9cdd0);
  aviso('der', 4.7, 6.7, 4.35, 4.85, 13.26, 'compensar', { fondo: MADERA, tinta: 0xd9dcde });
  // curtain wall above the doors
  for (let j = 0; j < 3; j++)
    ventana('frente', 13.3, 20.4, 2.95 + j * 2.7, 5.65 + j * 2.7, ZE, { vidrio: 0x46525a, marco: ACERO, nx: 3, ny: 1, grosor: 0.09 });
  // side lights and projecting door vestibule
  ventana('frente', 13.3, 14.5, 0, 2.9, ZE, { vidrio: VOSC, marco: ACERO });
  ventana('frente', 19.2, 20.4, 0, 2.9, ZE, { vidrio: VOSC, marco: ACERO });
  caja(14.5, 19.2, 0, 2.85, ZE - 0.7, ZE, 'metal', 0xaeb4b8);
  ventana('frente', 14.65, 15.6, 0.05, 2.5, ZE - 0.7, { vidrio: 0x4f5c63, marco: PERFIL });
  ventana('frente', 15.65, 18.05, 0.05, 2.5, ZE - 0.7, { vidrio: 0x2f383d, marco: PERFIL, nx: 4 });
  ventana('frente', 18.1, 19.05, 0.05, 2.5, ZE - 0.7, { vidrio: 0x4f5c63, marco: PERFIL });
  pano('frente', 13.65, 14.15, 2.45, 2.7, ZE - 0.1, 'liso', 0xb03a30);
  pano('frente', 19.55, 20.05, 2.45, 2.7, ZE - 0.1, 'liso', 0xb03a30);

  // ---------- Open stair tower ----------
  const niv = [0, 2.9, 5.7, 9.1, 12.5, 15.9, 19.3, 22];
  const sx0 = 21.5, sx1 = 24.8;
  for (let k = 0; k < niv.length; k++) {
    const h = niv[k];
    if (k > 0) {
      caja(sx0, sx1, h - 0.2, h, 2.3, 3.7, 'metal', ACERO);
      baranda('frente', sx0 + 0.05, sx1 - 0.05, h, 2.34, { alto: 1.05, color: PERFIL, vidrio: 0xa9c0c6 });
      baranda('der', 2.35, 3.7, h, sx1 - 0.05, { alto: 1.05, color: PERFIL, vidrio: 0xa9c0c6 });
      caja(sx1 - 0.1, 26.1, h - 0.2, h - 0.06, 2.4, 2.54, 'metal', ACERO);
    }
    if (k < niv.length - 1) {
      const m = (niv[k + 1] - h) / 2, n = 9, dy = m / n, dz = 2.9 / n;
      caja(sx0, sx1, h + m - 0.16, h + m, 6.6, 8, 'metal', ACERO2);
      for (let i = 0; i < n; i++) {
        caja(21.75, 23.05, h + i * dy, h + (i + 1) * dy + 0.01, 3.7 + i * dz, 3.71 + (i + 1) * dz, 'metal', ACERO2);
        caja(23.3, 24.6, h + m + i * dy - 0.02, h + m + (i + 1) * dy, 6.59 - (i + 1) * dz, 6.6 - i * dz, 'metal', ACERO2);
      }
      // stringers and handrails
      for (const x of [21.72, 23.08]) {
        cuad([x, h, 3.7], [x, h + 0.3, 3.7], [x, h + m + 0.12, 6.6], [x, h + m - 0.18, 6.6], 'metal', ACERO);
        cuad([x, h + 0.95, 3.7], [x, h + 1.02, 3.7], [x, h + m + 1.02, 6.6], [x, h + m + 0.95, 6.6], 'metal', PERFIL);
        caja(x - 0.02, x + 0.02, h, h + 1.02, 3.68, 3.72, 'metal', PERFIL);
        caja(x - 0.02, x + 0.02, h + m - 0.1, h + m + 1.02, 6.58, 6.62, 'metal', PERFIL);
      }
      for (const x of [23.27, 24.63]) {
        cuad([x, h + m - 0.18, 6.6], [x, h + m + 0.12, 6.6], [x, h + 2 * m + 0.05, 3.7], [x, h + 2 * m - 0.2, 3.7], 'metal', ACERO);
        cuad([x, h + m + 0.95, 6.6], [x, h + m + 1.02, 6.6], [x, h + 2 * m + 1.02, 3.7], [x, h + 2 * m + 0.95, 3.7], 'metal', PERFIL);
        caja(x - 0.02, x + 0.02, h + m - 0.1, h + m + 1.02, 6.58, 6.62, 'metal', PERFIL);
      }
      baranda('der', 6.65, 7.95, h + m, sx1 - 0.05, { alto: 1.05, color: PERFIL, cada: 0.3 });
    }
  }
  caja(23.1, 23.24, 0, 24.5, 3.5, 3.64, 'metal', ACERO);
  caja(23.1, 23.24, 0, 22, 6.65, 6.79, 'metal', ACERO);
  caja(24.68, 24.8, 0, 24.5, 2.4, 2.52, 'metal', ACERO);

  // ---------- Steel screen on the right ----------
  const zs0 = -0.9, zs1 = 17.1;
  for (let z = 0.6; z < 17; z += 5.4) {
    cil(25.3, z, 0.15, 0, 24.6, 8, 'metal', ACERO);
    for (const y of [6.2, 9, 12.4, 15.8, 19.2, 22.6]) caja(25.3, 26.1, y, y + 0.12, z - 0.06, z + 0.06, 'metal', ACERO);
  }
  for (let k = 0; k <= 14; k++) {
    const y = 6.1 + k * 1.33;
    const g = (k === 0 || k === 14) ? 0.2 : 0.08;
    caja(25.75, 26.15, y, y + g, zs0, zs1, 'metal', k === 0 || k === 14 ? ACERO : 0x7b8389);
  }
  for (let k = 0; k <= 10; k++) {
    const z = zs0 + k * 1.785;
    caja(25.98, 26.12, 6.1, 24.9, z, z + 0.12, 'metal', ACERO);
  }

  // ---------- Pergola over the roof ----------
  const zp0 = -0.9, zp1 = 14;
  for (let k = 0; k <= 20; k++) {
    const x = 0.2 + k * 1.285;
    caja(x, x + 0.1, 24.55, 24.85, zp0, zp1, 'metal', ACERO2);
  }
  for (let k = 0; k <= 41; k++) {
    const z = zp0 + k * 0.36;
    caja(0.1, 26.1, 24.85, 24.91, z, z + 0.13, 'metal', 0xa5abaf);
  }
  for (const z of [zp0, 1.6, 7.5, zp1 - 0.2])
    caja(0.1, 26.1, 24.4, 24.7, z, z + 0.2, 'metal', ACERO);
  for (const x of [0.7, 5, 9.3, 13, 17.2, 21.2])
    for (const z of [1.65, 7.55, 13.85]) caja(x, x + 0.14, 21.9, 24.5, z, z + 0.14, 'metal', ACERO);

  // ---------- Side, rear and roof ----------
  // left side
  for (let f = 0; f < 3; f++)
    for (let i = 0; i < 6; i++)
      ventana('izq', 11 + i * 5.4, 14.6 + i * 5.4, 12.8 + f * 3.1, 14.4 + f * 3.1, 0.07 - 0.07, { vidrio: 0x5f7580, marco: ACERO, nx: 3, saliente: 0 });
  for (let f = 0; f < 3; f++)
    for (let i = 0; i < 6; i++)
      ventana('izq', 11 + i * 5.4, 14.6 + i * 5.4, 1.7 + f * 3.3, 3.3 + f * 3.3, 0.4, { vidrio: 0x5f7580, marco: ACERO, nx: 3 });
  // right side
  for (let f = 0; f < 6; f++)
    for (let i = 0; i < 5; i++)
      ventana('der', 18 + i * 5.1, 21.6 + i * 5.1, 1.6 + f * 3.4, 3.2 + f * 3.4, 24.8, { vidrio: 0x5f7580, marco: ACERO, nx: 3 });
  // rear block sides and back
  for (let f = 0; f < 4; f++) {
    const y = 1.5 + f * 3.5;
    for (let i = 0; i < 4; i++) {
      ventana('izq', 46 + i * 5.9, 49.8 + i * 5.9, y, y + 1.6, 0.4, { vidrio: 0x5f7580, marco: ACERO, nx: 3 });
      ventana('der', 46 + i * 5.9, 49.8 + i * 5.9, y, y + 1.6, 24.8, { vidrio: 0x5f7580, marco: ACERO, nx: 3 });
    }
    for (let i = 0; i < 5; i++)
      ventana('fondo', 1.7 + i * 4.7, 4.9 + i * 4.7, y, y + 1.6, 69.7, { vidrio: 0x5f7580, marco: ACERO, nx: 3, saliente: 0 });
  }
  for (let f = 0; f < 2; f++)
    for (let i = 0; i < 5; i++)
      ventana('fondo', 1.7 + i * 4.7, 4.9 + i * 4.7, 16 + f * 3, 17.6 + f * 3, FT, { vidrio: 0x5f7580, marco: ACERO, nx: 3 });
  // roof finishes
  techo(1.3, 13.1, 0.5, FT - 0.2, 22.63, 'concreto', 0x8f8d86);
  techo(13.3, 21.4, 1.6, FT - 0.2, 22.03, 'concreto', 0x8f8d86);
  techo(0.7, 24.5, FT + 0.1, 69.4, 15.03, 'concreto', 0x8f8d86);
  // parapets
  caja(0, 0.25, 22, 22.7, 0.9, FT, 'concreto', CON2);
  caja(24.55, 24.8, 22, 22.7, 8, FT, 'concreto', CON2);
  caja(0, 24.8, 22, 22.9, FT - 0.25, FT, 'concreto', CON2);
  caja(0.4, 0.65, 15, 15.7, FT, 69.7, 'concreto', CON2);
  caja(24.55, 24.8, 15, 15.7, FT, 69.7, 'concreto', CON2);
  caja(0.4, 24.8, 15, 15.7, 69.45, 69.7, 'concreto', CON2);
  // plant rooms
  caja(8, 17, 22, 25, 22, 31, 'concreto', CON2);
  for (let k = 0; k < 6; k++) caja(9, 16, 23 + k * 0.28, 23.12 + k * 0.28, 21.92, 22, 'metal', ACERO2);
  caja(5, 8.5, 15, 16.6, 53, 57, 'metal', ACERO);
  caja(15, 18.5, 15, 16.6, 53, 57, 'metal', ACERO);
}

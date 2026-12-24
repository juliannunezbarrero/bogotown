export const medidas = { ancho: 33.6, fondo: 15.3, alto: 27.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25262b, JUNTA = 0x3d3f46, GRIS = 0x5f646c, JGRIS = 0x4a4e56;
  const PIEDRA = 0x9c9c9a, PIEDRA2 = 0x868787, VID = 0x33424c, CLARO = 0xb9c6ce, MARCO = 0x24262a;
  const H0 = 3.6, H1 = 11.5, HR = 25.2, HP = 26.0;
  const X0 = 5.85, XF = 30.4, XD = 32.75, ZF = 0.2, ZB = 15.2;

  // ---------- main volumes ----------
  caja(X0, XF, 0, H0, 0.8, ZB, 'concreto', PIEDRA);
  caja(X0, XF, H0, HR, ZF, ZB, 'liso', GRIS);
  caja(XF, XD, 0, HR, 2.6, ZB, 'liso', GRIS);
  // soffit over the recessed ground floor
  cuad([X0, H0, 0.1], [XF, H0, 0.1], [XF, H0, 0.82], [X0, H0, 0.82], 'liso', 0x35363a);
  // black cladding of the lower band
  caja(6.6, XF, H0, H1, 0.1, 0.22, 'liso', NEGRO);
  // pale stone strip at the left edge
  caja(X0, 6.6, 0, HP, 0.1, 0.85, 'concreto', PIEDRA);

  // cladding joints
  for (let i = 1; i < 20; i++) {
    const x = 6.6 + i * 1.19;
    pano('frente', x - 0.015, x + 0.015, H0, H1, 0.085, 'liso', JUNTA);
  }
  for (let j = 1; j < 6; j++) {
    const y = H0 + j * (H1 - H0) / 6;
    pano('frente', 6.6, XF, y - 0.015, y + 0.015, 0.085, 'liso', JUNTA);
  }
  for (let j = 0; j < 17; j++) {
    const y = H1 + 0.45 + j * 0.8;
    pano('frente', 6.6, XF, y - 0.012, y + 0.012, 0.185, 'liso', JGRIS);
  }

  // ---------- upper office windows ----------
  const filas = [12.0, 15.2, 18.4, 21.6];
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 8; i++) {
      const c = 7.85 + i * 2.64;
      const claro = (i * 3 + j * 2) % 5 < 3;
      ventana('frente', c - 0.88, c + 0.88, filas[j], filas[j] + 1.55, ZF - 0.01,
        { vidrio: claro ? CLARO : VID, marco: MARCO, grosor: 0.08, saliente: 0.07 });
    }
  }

  // ---------- big sign ----------
  aviso('frente', 9.3, 26.8, 4.6, 6.7, 0.05, 'DECORCERAMICA', { fondo: NEGRO, tinta: 0xf4f4f2 });
  caja(9.3, 26.8, 4.6, 6.7, 0.055, 0.12, 'liso', NEGRO);

  // ---------- ground floor ----------
  caja(6.6, 11.5, 0, H0, 0.3, 0.85, 'concreto', PIEDRA);
  aviso('frente', 6.7, 8.9, 2.2, 2.9, 0.27, 'SPACES.', { fondo: PIEDRA2, tinta: 0xffffff });
  aviso('frente', 9.2, 11.3, 1.7, 2.8, 0.27, 'TORRE DC', { fondo: 0xb4b5b3, tinta: 0xffffff });
  ventana('frente', 11.55, 14.75, 0.05, 3.45, 0.79, { vidrio: 0x3a474c, marco: 0x2b2d30, nx: 4, ny: 1 });
  pano('frente', 11.6, 14.7, 2.55, 2.63, 0.72, 'metal', 0x2b2d30);
  const pilares = [[14.8, 15.4], [20.4, 21.1], [26.2, 26.7], [28.9, 30.4]];
  for (const q of pilares) caja(q[0], q[1], 0, H0, 0.3, 0.85, 'concreto', PIEDRA);
  const vit = [[15.4, 20.4, 3], [21.1, 26.2, 3], [26.7, 28.9, 2]];
  for (const v of vit) {
    ventana('frente', v[0] + 0.03, v[1] - 0.03, 0.12, 3.5, 0.79,
      { vidrio: 0x7d7563, marco: 0x3a3a3a, grosor: 0.06, nx: v[2], ny: 1 });
  }

  // ---------- rounded right corner ----------
  const N = 8, CZ = 2.6;
  const pt = (k, r, y) => {
    const a = k / N * Math.PI / 2;
    return [XF + Math.sin(a) * r, y, CZ - Math.cos(a) * r];
  };
  const curva = (r, y0, y1, k0, k1, mat, col) => {
    for (let k = k0; k < k1; k++)
      cuad(pt(k, r, y0), pt(k + 1, r, y0), pt(k + 1, r, y1), pt(k, r, y1), mat, col);
  };
  const tapa = (r, y, mat, col) => {
    for (let k = 0; k < N; k += 2)
      cuad([XF, y, CZ], pt(k, r, y), pt(k + 1, r, y), pt(k + 2, r, y), mat, col);
  };
  const RG = 2.1, RU = 2.35;
  curva(RG, 0, H0, 0, N, 'vidrio', 0x5d7078);
  curva(RU, H0, H1, 0, N, 'vidrio', 0x55656e);
  curva(RU, H1, HP, 0, N, 'liso', GRIS);
  tapa(RU, H0, 'liso', 0x35363a);
  tapa(RU, HR, 'concreto', 0x77787a);
  // mullions and transoms of the curved glass
  for (let k = 0; k <= N; k++) {
    const a = pt(k, RG, 0), b = pt(k, RU, 0);
    caja(a[0] - 0.03, a[0] + 0.03, 0, H0, a[2] - 0.03, a[2] + 0.03, 'metal', 0xa9adb0);
    if (k < N) caja(b[0] - 0.03, b[0] + 0.03, H0, H1, b[2] - 0.03, b[2] + 0.03, 'metal', 0x8b9094);
  }
  curva(RU + 0.03, H0, H0 + 0.25, 0, N, 'metal', 0xb0b3b5);
  curva(RU + 0.03, H1 - 0.25, H1, 0, N, 'metal', 0x8b9094);
  curva(RG + 0.03, 2.6, 2.7, 0, N, 'metal', 0xa9adb0);
  // pale curved billboard
  curva(RU + 0.04, 5.8, 10.2, 1, 7, 'liso', 0xc9c6c1);
  // small corner sign
  caja(30.45, 32.1, 2.85, 3.4, 0.35, 0.9, 'liso', NEGRO);
  aviso('frente', 30.45, 32.1, 2.85, 3.4, 0.33, 'DECORCERAMICA', { fondo: NEGRO, tinta: 0xffffff });
  // windows on the rounded corner
  for (let j = 0; j < 4; j++) {
    curva(RU + 0.02, filas[j] - 0.07, filas[j] + 1.62, 3, 6, 'liso', MARCO);
    curva(RU + 0.035, filas[j], filas[j] + 1.55, 3, 6, 'vidrio', j % 2 ? VID : CLARO);
  }

  // ---------- right side ----------
  caja(XD - 0.05, 33.5, H0, H1, 3.2, 11.0, 'liso', NEGRO);
  cuad([XD, H0, 3.2], [33.5, H0, 3.2], [33.5, H0, 11.0], [XD, H0, 11.0], 'liso', 0x35363a);
  for (let i = 1; i < 6; i++) {
    const z = 3.2 + i * 1.3;
    pano('der', z - 0.015, z + 0.015, H0, H1, 33.515, 'liso', JUNTA);
  }
  for (let j = 1; j < 6; j++) {
    const y = H0 + j * (H1 - H0) / 6;
    pano('der', 3.2, 11.0, y - 0.015, y + 0.015, 33.515, 'liso', JUNTA);
  }
  pano('der', 2.65, ZB, 0, H0, XD + 0.01, 'concreto', PIEDRA);
  ventana('der', 3.2, 6.8, 0.12, 3.4, XD + 0.02, { vidrio: 0x5d6a6c, marco: 0x3a3a3a, nx: 3 });
  ventana('der', 7.4, 11.0, 0.12, 3.4, XD + 0.02, { vidrio: 0x5d6a6c, marco: 0x3a3a3a, nx: 3 });
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 4; i++) {
      const c = 4.6 + i * 2.75;
      ventana('der', c - 0.88, c + 0.88, filas[j], filas[j] + 1.55, XD + 0.01,
        { vidrio: (i + j) % 3 ? VID : CLARO, marco: MARCO, grosor: 0.08 });
    }
  }

  // ---------- left side (party wall above the car park) ----------
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 2; i++) {
      const c = 5.0 + i * 5.2;
      ventana('izq', c - 0.8, c + 0.8, filas[j], filas[j] + 1.55, X0 - 0.01,
        { vidrio: VID, marco: MARCO, grosor: 0.08 });
    }
  }
  for (let j = 0; j < 6; j++) {
    const y = 8.3 + j * 3.2;
    pano('izq', 0.9, ZB, y - 0.02, y + 0.02, X0 - 0.015, 'liso', JGRIS);
  }

  // ---------- back ----------
  const filasB = [4.6, 8.2, 12.0, 15.2, 18.4, 21.6];
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 9; i++) {
      const c = 7.85 + i * 2.85;
      ventana('fondo', c - 0.88, c + 0.88, filasB[j], filasB[j] + 1.55, ZB + 0.01,
        { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05 });
    }
  }
  caja(17.5, 19.0, 0, 2.3, ZB - 0.05, ZB + 0.05, 'metal', 0x55585c);

  // ---------- roof ----------
  techo(X0 + 0.2, XD - 0.2, 2.7, ZB - 0.2, HR + 0.02, 'concreto', 0x77787a);
  caja(6.6, XF, HR, HP, ZF, ZF + 0.2, 'liso', GRIS);
  caja(X0, XD, HR, HP, ZB - 0.2, ZB, 'liso', GRIS);
  caja(X0, X0 + 0.2, HR, HP, 0.8, ZB - 0.2, 'liso', GRIS);
  caja(XD - 0.2, XD, HR, HP, 2.6, ZB - 0.2, 'liso', GRIS);
  caja(6.6, XF, HP - 0.1, HP, ZF - 0.06, ZF + 0.22, 'metal', 0x3a3d42);
  curva(RU + 0.03, HP - 0.1, HP, 0, N, 'metal', 0x3a3d42);
  caja(12.0, 18.5, HR, 27.8, 7.0, 12.5, 'concreto', 0x7d7f82);
  ventana('fondo', 14.0, 15.0, HR + 0.05, 27.3, 12.51, { vidrio: 0x3a3f44, marco: MARCO });
  for (let i = 0; i < 3; i++)
    caja(21.5 + i * 2.6, 23.3 + i * 2.6, HR, 26.7, 8.0, 10.0, 'metal', 0xa2a5a7);

  // ---------- car park annex on the left ----------
  const AX = 0.12, AZ = 1.0, AH = 5.5;
  caja(AX, X0, 0, 4.6, 4.5, ZB, 'concreto', PIEDRA2);
  caja(AX, 1.6, 0, 4.6, AZ, 4.5, 'concreto', PIEDRA);
  caja(5.2, X0, 0, 4.6, AZ, 4.5, 'concreto', PIEDRA);
  caja(1.6, 5.2, 3.1, 4.6, AZ, 4.5, 'concreto', PIEDRA);
  cuad([1.6, 3.1, AZ], [5.2, 3.1, AZ], [5.2, 3.1, 4.5], [1.6, 3.1, 4.5], 'liso', 0x303236);
  pano('izq', AZ + 0.02, 4.5, 0, 3.1, 5.19, 'liso', 0x3a3c40);
  pano('der', AZ + 0.02, 4.5, 0, 3.1, 1.61, 'liso', 0x3a3c40);
  pano('frente', 1.6, 5.2, 0, 3.1, 4.48, 'metal', 0x1c1e22);
  for (let i = 1; i < 6; i++)
    pano('frente', 1.6, 5.2, i * 0.52, i * 0.52 + 0.04, 4.46, 'metal', 0x3a3d42);
  caja(1.55, 5.25, 3.0, 3.15, AZ - 0.05, AZ + 0.1, 'metal', 0x2d2f33);
  // stone parapet
  caja(AX, X0, 4.6, AH, AZ, AZ + 0.2, 'concreto', PIEDRA);
  caja(AX, AX + 0.2, 4.6, AH, AZ + 0.2, ZB, 'concreto', PIEDRA);
  caja(AX, X0, 4.6, AH, ZB - 0.2, ZB, 'concreto', PIEDRA);
  baranda('frente', AX + 0.05, X0, AH, AZ + 0.1, { alto: 0.55, color: 0x2a2c30, cada: 0.4 });
  // parking sign
  caja(3.25, 4.45, 3.65, 4.85, AZ - 0.06, AZ + 0.05, 'metal', 0x55585c);
  aviso('frente', 3.25, 4.45, 3.65, 4.85, AZ - 0.08, 'P', { fondo: 0x55585c, tinta: 0xffffff });
  // terrace: set-back glazed room and dark pergola
  caja(AX + 0.2, X0, 4.6, 7.5, 7.5, ZB - 0.2, 'liso', 0x55585c);
  ventana('frente', 0.6, 5.5, 4.75, 7.2, 7.49, { vidrio: VID, marco: MARCO, nx: 5 });
  for (const x of [0.45, 3.0, 5.6])
    caja(x - 0.07, x + 0.07, 4.6, 7.5, 1.5, 1.64, 'metal', 0x26282c);
  caja(AX, X0, 7.5, 7.68, 1.4, 1.6, 'metal', 0x26282c);
  caja(AX, AX + 0.15, 7.5, 7.68, 1.4, 7.6, 'metal', 0x26282c);
  caja(X0 - 0.15, X0, 7.5, 7.68, 1.4, 7.6, 'metal', 0x26282c);
  for (let i = 1; i < 13; i++) {
    const z = 1.5 + i * 0.47;
    caja(AX, X0, 7.52, 7.66, z - 0.05, z + 0.05, 'metal', 0x2f3135);
  }
}

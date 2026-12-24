export const medidas = { ancho: 36, fondo: 28.3, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, GRIS = 0x9b9a95, GRISOSC = 0x6d6c69, PIEDRA = 0xa8916c, PIEDRA2 = 0x8d7857;
  const VID = 0x39444a, VIDCLARO = 0x7f9ba3, MARCO = 0x3a3733, CANOPY = 0xb5b0a5, REJA = 0x24262a;
  const L = 0.9, R = 35.3, F = 4.4, N = 4.9, B = 18.5, WX = 6.1, WB = 27.7;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volumes (L-shaped plan) ----------
  caja(L, R, 0, 3.3, 5.5, B, 'concreto', 0x85796a);
  caja(L, WX, 0, 3.3, B, WB, 'concreto', 0x85796a);
  caja(L, R, 3.3, 12.5, N, B, 'liso', BLANCO);
  caja(L, WX, 3.3, 12.5, B, WB, 'liso', BLANCO);
  soffit(L, R, F, 5.5, 3.3, 0xb9b8b4);

  // ---------- front skin with truly recessed openings ----------
  const cols = [
    [1.6, 5.7, 'bay'], [6.4, 13.4, 'cinta'], [14.2, 22.0, 'gran'],
    [22.8, 29.8, 'cinta'], [30.5, 34.6, 'bay']
  ];
  const filas = [4.6, 7.5, 10.4];
  let xa = L;
  for (const [a0, a1] of cols) {
    caja(xa, a0, 3.3, 12.5, F, N, 'liso', BLANCO);
    xa = a1;
  }
  caja(xa, R, 3.3, 12.5, F, N, 'liso', BLANCO);

  for (const [a0, a1, tipo] of cols) {
    const cinta = tipo === 'cinta';
    let y = 3.3;
    filas.forEach((b, i) => {
      const lo = cinta ? b + 0.65 : b - 0.7;
      const hi = b + 1.6;
      caja(a0, a1, y, lo, F, N, 'liso', BLANCO);
      y = hi;
      soffit(a0, a1, F, N, hi, 0xc4c4c2);
      if (cinta) {
        ventana('frente', a0, a1, lo, hi, N - 0.12, { vidrio: VID, marco: MARCO, nx: 6, ny: 1, saliente: 0.08 });
        cuad([a0, lo, N - 0.12], [a1, lo, N - 0.12], [a1, hi, N - 0.12], [a0, hi, N - 0.12], 'vidrio', VID);
        caja(a0 - 0.05, a1 + 0.05, lo - 0.1, lo, F - 0.08, N, 'concreto', GRIS);
        if (i === 0) baranda('frente', a0, a1, lo, F + 0.08, { alto: 0.9, color: REJA, cada: 0.25 });
      } else {
        ventana('frente', a0, a1, b, hi, N, { vidrio: VID, marco: MARCO, nx: tipo === 'gran' ? 4 : 3, ny: 1 });
        // projecting grey parapet / planter
        caja(a0 - 0.08, a1 + 0.08, b - 0.7, b, F - 0.35, N, 'concreto', GRIS);
        soffit(a0 - 0.08, a1 + 0.08, F - 0.35, F, b - 0.7, GRISOSC);
        techo(a0, a1, F - 0.25, N - 0.08, b + 0.01, 'liso', 0x5d5a50);
        if (i === 0) baranda('frente', a0, a1, b, F + 0.08, { alto: 1.5, color: REJA, cada: 0.25 });
      }
    });
    caja(a0, a1, y, 12.5, F, N, 'liso', BLANCO);
  }

  // ---------- grey band, set-back top floor and overhanging roof ----------
  caja(0.65, 35.5, 12.5, 13.2, F - 0.25, B + 0.15, 'concreto', GRIS);
  caja(0.65, WX + 0.2, 12.5, 13.2, B + 0.15, WB + 0.2, 'concreto', GRIS);
  soffit(0.65, 35.5, F - 0.25, F, 12.5, GRISOSC);
  soffit(0.65, L, F, WB + 0.2, 12.5, GRISOSC);
  soffit(R, 35.5, F, B + 0.15, 12.5, GRISOSC);
  soffit(WX, 35.5, B, B + 0.15, 12.5, GRISOSC);

  const AL = 1.3, AR = 34.9, AF = 5.2;
  caja(AL, AR, 13.2, 15.1, AF, B - 0.2, 'liso', 0xaaa9a4);
  caja(AL, WX - 0.2, 13.2, 15.1, B - 0.2, WB - 0.3, 'liso', 0xaaa9a4);
  for (const [a0, a1, tipo] of cols) {
    const bay = tipo === 'bay';
    ventana('frente', a0, a1, bay ? 13.3 : 13.55, 14.75, AF, {
      vidrio: bay ? VIDCLARO : VID, marco: MARCO,
      nx: bay ? 2 : tipo === 'gran' ? 5 : 6, ny: 1
    });
  }
  caja(0.4, 35.6, 15.1, 15.45, F - 0.4, B + 0.3, 'concreto', 0x77756f);
  caja(0.4, WX + 0.35, 15.1, 15.45, B + 0.3, WB + 0.4, 'concreto', 0x77756f);
  soffit(0.4, 35.6, F - 0.4, B + 0.3, 15.1, 0xd2d1cc);
  soffit(0.4, WX + 0.35, B + 0.3, WB + 0.4, 15.1, 0xd2d1cc);
  techo(0.7, 35.3, F - 0.1, B, 15.47, 'concreto', 0x8b8984);
  techo(0.7, WX + 0.05, B, WB + 0.1, 15.47, 'concreto', 0x8b8984);
  // low stair / lift housing and skylights, away from the street edge
  caja(15.5, 20.5, 15.45, 16.5, 12.5, 16.5, 'concreto', 0xa3a19b);
  caja(8, 10, 15.45, 15.8, 11, 13, 'metal', 0x8d9294);
  caja(26, 28, 15.45, 15.8, 11, 13, 'metal', 0x8d9294);

  // ---------- ground floor: stone walls with high barred windows ----------
  const muroPiedra = (x0, x1, n) => {
    caja(x0, x1, 0, 2.2, 5.0, 5.5, 'concreto', PIEDRA);
    caja(x0, x1, 2.2, 2.3, 4.95, 5.5, 'concreto', GRIS);
    ventana('frente', x0 + 0.2, x1 - 0.2, 2.35, 3.2, 5.5, { vidrio: 0x262d31, marco: REJA, nx: n, ny: 1 });
    baranda('frente', x0 + 0.2, x1 - 0.2, 2.3, 5.15, { alto: 0.9, color: REJA, cada: 0.3 });
    // stone courses
    for (let j = 1; j < 5; j++)
      pano('frente', x0, x1, j * 0.44, j * 0.44 + 0.03, 4.985, 'liso', PIEDRA2);
    const m = Math.floor((x1 - x0) / 0.9);
    for (let j = 0; j < 5; j++) for (let k = 1; k < m; k++) {
      const xx = x0 + (k + (j % 2) * 0.5) * (x1 - x0) / m;
      if (xx < x1 - 0.1) pano('frente', xx, xx + 0.03, j * 0.44, j * 0.44 + 0.44, 4.985, 'liso', PIEDRA2);
    }
  };
  muroPiedra(L, 12.6, 9);
  muroPiedra(25.4, R, 8);
  // stone piers flanking the entrance
  caja(12.6, 14.1, 0, 3.3, 4.5, 5.5, 'concreto', PIEDRA);
  caja(24.6, 25.4, 0, 3.3, 4.5, 5.5, 'concreto', PIEDRA);
  for (let j = 1; j < 7; j++) {
    pano('frente', 12.6, 14.1, j * 0.47, j * 0.47 + 0.03, 4.485, 'liso', PIEDRA2);
    pano('frente', 24.6, 25.4, j * 0.47, j * 0.47 + 0.03, 4.485, 'liso', PIEDRA2);
  }
  // garage gates with horizontal slats
  pano('frente', 14.1, 24.6, 0, 3.3, 5.48, 'liso', 0x4b4844);
  rejilla(14.2, 21.8, 0.05, 2.6, 4, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 5.38, 5.5, 'metal', 0x74777a);
    for (let k = 1; k < 9; k++)
      pano('frente', a0 + 0.08, a1 - 0.08, y0 + k * 0.28, y0 + k * 0.28 + 0.05, 5.365, 'metal', 0x3f4245);
  }, { margenX: 0.05, margenY: 0 });
  ventana('frente', 14.2, 21.8, 2.68, 3.2, 5.45, { vidrio: 0x2a3236, marco: MARCO, nx: 8, ny: 1 });
  // glazed pedestrian entrance
  caja(21.85, 22.15, 0, 3.3, 5.1, 5.5, 'concreto', PIEDRA);
  ventana('frente', 22.2, 24.55, 0.05, 2.9, 5.45, { vidrio: 0x3d4a50, marco: 0x55504a, nx: 3, ny: 1 });

  // ---------- entrance canopy ----------
  const CX0 = 13.4, CX1 = 25.4, CZ = -0.7;
  caja(CX0, CX1, 3.42, 3.7, CZ, F + 0.02, 'concreto', CANOPY);
  soffit(CX0, CX1, CZ, F, 3.42, 0x8f8a80);
  // tapered underside core
  cuad([CX0, 3.42, CZ + 0.1], [CX1, 3.42, CZ + 0.1], [CX1 - 1, 3.18, 1.0], [CX0 + 1, 3.18, 1.0], 'concreto', 0x99948a);
  cuad([CX0 + 1, 3.18, 1.0], [CX1 - 1, 3.18, 1.0], [CX1 - 1, 3.18, F + 0.1], [CX0 + 1, 3.18, F + 0.1], 'concreto', 0x8f8a80);
  cuad([CX0, 3.42, CZ + 0.1], [CX0 + 1, 3.18, 1.0], [CX0 + 1, 3.18, F], [CX0, 3.42, F], 'concreto', 0x99948a);
  cuad([CX1, 3.42, CZ + 0.1], [CX1 - 1, 3.18, 1.0], [CX1 - 1, 3.18, F], [CX1, 3.42, F], 'concreto', 0x99948a);
  pano('frente', CX0, CX1, 3.62, 3.7, CZ - 0.015, 'metal', 0x77736b);
  // slightly raked blade columns
  const columna = (xb, xt) => {
    const w = 0.3, z0 = 1.1, z1 = 1.6, h = 3.3, c = 0x8c8a84;
    cuad([xb, 0, z0], [xb + w, 0, z0], [xt + w, h, z0], [xt, h, z0], 'concreto', c);
    cuad([xb, 0, z1], [xb + w, 0, z1], [xt + w, h, z1], [xt, h, z1], 'concreto', c);
    cuad([xb, 0, z0], [xb, 0, z1], [xt, h, z1], [xt, h, z0], 'concreto', c);
    cuad([xb + w, 0, z0], [xb + w, 0, z1], [xt + w, h, z1], [xt + w, h, z0], 'concreto', c);
  };
  columna(15.7, 15.5);
  columna(23.0, 22.7);

  // ---------- left side ----------
  for (const b of filas) {
    for (const z0 of [10.2, 18.6, 23.6]) {
      ventana('izq', z0, z0 + 2.4, b, b + 1.6, L, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
      caja(L - 0.3, L, b - 0.6, b, z0 - 0.08, z0 + 2.48, 'concreto', GRIS);
      soffit(L - 0.3, L, z0 - 0.08, z0 + 2.48, b - 0.6, GRISOSC);
    }
  }
  for (const [z0, z1] of [[5.5, 10.2], [10.9, 16.2], [16.9, 21.6], [22.3, 27]])
    ventana('izq', z0, z1, 13.5, 14.75, AL, { vidrio: VIDCLARO, marco: MARCO, nx: 4, ny: 1 });
  pano('izq', 5.5, WB, 0, 2.2, L - 0.02, 'concreto', PIEDRA);
  for (const z0 of [7, 12, 17, 22])
    ventana('izq', z0, z0 + 3, 2.35, 3.15, L, { vidrio: 0x262d31, marco: REJA, nx: 3, ny: 1 });

  // ---------- right side: mostly blank ----------
  for (const b of filas)
    for (const z0 of [9.2, 14])
      ventana('der', z0, z0 + 1.6, b + 0.4, b + 1.6, R, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('der', 6, 11, 13.5, 14.75, AR, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  ventana('der', 12, 17.5, 13.5, 14.75, AR, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  pano('der', 5.5, B, 0, 2.2, R + 0.02, 'concreto', PIEDRA);

  // ---------- back and inner courtyard faces ----------
  const atras = [[7.2, 11.2], [12.2, 16.8], [18, 22], [23, 27.6], [28.8, 34.2]];
  for (const [a0, a1] of atras) {
    for (const b of filas)
      ventana('fondo', a0, a1, b + 0.2, b + 1.6, B, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('fondo', a0, a1, 13.5, 14.75, B - 0.2, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('fondo', a0 + 0.5, a1 - 0.5, 1.1, 2.6, B, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  }
  for (const b of filas) {
    ventana('fondo', 1.7, 5.3, b, b + 1.6, WB, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    for (const z0 of [19.8, 24])
      ventana('der', z0, z0 + 2.6, b + 0.2, b + 1.6, WX, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }
  ventana('fondo', 1.8, 5.3, 13.5, 14.75, WB - 0.3, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('der', 19.5, 26.8, 13.5, 14.75, WX - 0.2, { vidrio: VID, marco: MARCO, nx: 5, ny: 1 });
  ventana('fondo', 2.2, 4.8, 1.1, 2.6, WB, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
}

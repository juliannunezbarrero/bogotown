export const medidas = { ancho: 26.2, fondo: 35.0, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d5da, MA = 0x5f5152, MA2 = 0x574a4b, OSC = 0x3a3638, GRIS = 0xa9abad;
  const MARCO = 0x25272a, CAP = 0x4a4d57, TEJA = 0xb4573a, CON = 0x8f8a7c;
  const VID = [0x66747a, 0x8b979a, 0x55626a, 0x9aa3a3, 0x707d83];
  const Y0 = 4.4, H = 2.7, N = 4, YR = 15.2, YP = 16.1, YM = 15.6;
  const XD = 25.95, XG = 25.2, ZB = 34.9, ZG = 2.0;

  // ---------- main masses (L-shaped plan) ----------
  caja(0.1, XD, Y0, YR, 1.0, 14, 'liso', BL);
  caja(13.5, XD, Y0, YR, 14, ZB, 'liso', BL);
  caja(0.1, XG, 0, Y0, 4, 14, 'liso', MA2);
  caja(13.5, XG, 0, Y0, 14, ZB, 'liso', MA2);
  // dark soffit beneath the overhang
  caja(0.1, XD - 0.1, Y0 - 0.12, Y0 + 0.02, 1.0, 4.1, 'liso', OSC);
  caja(XG - 0.1, XD - 0.1, Y0 - 0.12, Y0 + 0.02, 4, ZB, 'liso', OSC);

  // ---------- roof ----------
  techo(0.1, XD, 1.0, 14, YR + 0.02, 'concreto', 0x85837f);
  techo(13.5, XD, 14, ZB, YR + 0.02, 'concreto', 0x85837f);
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, YR, YP, z0, z1, 'liso', BL);
    caja(x0, x1, YP, YP + 0.06, z0, z1, 'metal', CAP);
  };
  pretil(0.1, XD, 1.0, 1.2);
  pretil(0.1, 0.3, 1.2, 14);
  pretil(0.3, 13.7, 13.8, 14);
  pretil(13.5, 13.7, 14, ZB);
  pretil(13.7, XD, ZB - 0.2, ZB);
  pretil(XD - 0.2, XD, 1.2, ZB - 0.2);
  // set-back roof volumes
  caja(7.5, 20.5, YR, 17.2, 4.2, 11.5, 'liso', BL);
  caja(7.4, 20.6, 17.2, 17.32, 4.1, 11.6, 'metal', CAP);
  for (let i = 0; i < 4; i++) ventana('frente', 8.3 + i * 3.1, 10.4 + i * 3.1, 15.9, 16.9, 4.2, {vidrio: VID[i], marco: MARCO, nx: 3});
  caja(16.5, 22.5, YR, 17.0, 17, 27, 'concreto', 0xbfc0c0);
  caja(16.4, 22.6, 17.0, 17.1, 16.9, 27.1, 'metal', CAP);

  // ---------- upper front: bays and brown piers ----------
  // type: w = white glazed bay, m = brown pier, s = brown pier with small windows
  const cols = [
    ['w', 0.1, 1.5, 0.85], ['m', 1.5, 2.6, 0.4], ['w', 2.6, 4.1, 0.6], ['m', 4.1, 7.3, -0.3],
    ['w', 7.3, 9.0, 0.1], ['m', 9.0, 9.7, 0.88], ['w', 9.7, 11.9, 0.5], ['m', 11.9, 13.5, -0.3],
    ['w', 13.5, 15.7, 0.5], ['m', 15.7, 17.4, -0.3], ['w', 17.4, 19.1, 0.1], ['m', 19.1, 20.6, 0.82],
    ['w', 20.6, 22.7, 0.9], ['s', 22.7, 24.2, 0.8], ['w', 24.2, XD, 0.7]
  ];
  cols.forEach((c, k) => {
    const [t, x0, x1, z] = c;
    if (t === 'w') {
      caja(x0, x1, Y0, YP, z, 1.05, 'liso', k === 0 ? GRIS : BL);
      caja(x0, x1, YP, YP + 0.06, z, 1.05, 'metal', CAP);
      pano('frente', x0, x1, Y0 + 0.42, Y0 + 0.45, z - 0.01, 'liso', 0x9b9da2);
    } else {
      caja(x0, x1, Y0, YM, z, 1.05, 'concreto', MA);
      inclinado(x0, x1, YM + 0.01, z, YP - 0.05, 1.0, 'liso', 0xa89a8c);
    }
    caja(x0 + 0.06, x1 - 0.06, Y0 - 0.12, Y0 + 0.02, z + 0.08, 1.1, 'liso', OSC);
    for (let f = 0; f < N; f++) {
      const y0 = Y0 + f * H + 1.22, y1 = y0 + 1.4;
      const v = VID[(k * 2 + f * 3) % 5];
      if (t === 's') {
        ventana('frente', x0 + 0.5, x0 + 1.1, y0 + 0.35, y0 + 1.1, z, {vidrio: 0x4d5c60, marco: MARCO, grosor: 0.05, nx: 2});
      } else if (t === 'w') {
        const a = x0 + 0.07, b = x1 - 0.05;
        if (k === 14) {
          ventana('frente', a, b, y0, y1, z, {vidrio: v, marco: MARCO, nx: 4});
          ventana('der', z + 0.04, 2.5, y0, y1, XD, {vidrio: v, marco: MARCO, nx: 2});
        } else if (k === 6 || k === 8 || k === 2 || k === 0) {
          ventana('frente', a, b, y0, y1, z, {vidrio: v, marco: MARCO, nx: k > 4 ? 3 : 2});
        } else {
          const m = a + (b - a) * 0.36;
          ventana('frente', a, m, y0, y1, z, {vidrio: VID[(k + f) % 5], marco: MARCO, nx: 2, grosor: 0.06});
          ventana('frente', m, b, y0, y1, z, {vidrio: v, marco: MARCO, grosor: 0.06});
        }
        // glass returns on the projecting bays
        if (k === 4 || k === 10) ventana('der', z + 0.04, 0.8, y0, y1, x1, {vidrio: v, marco: MARCO});
        // white security grilles on the first upper floor
        if (f === 0 && (k === 8 || k === 12 || k === 14)) {
          for (let r = 1; r < 5; r++) {
            const yy = y0 + r * 0.28;
            caja(a, b, yy, yy + 0.02, z - 0.08, z, 'metal', 0xc9c9c0);
            for (let q = 0; q < 5; q++) {
              const xx = a + (b - a) * (q + (r % 2 ? 0.3 : 0.75)) / 5;
              caja(xx, xx + 0.02, yy - 0.28, yy, z - 0.08, z, 'metal', 0xc9c9c0);
            }
          }
        }
      }
    }
  });

  // ---------- recessed ground floor ----------
  const bajo = (x0, x1, nx, claro) => {
    caja(x0, x1, 1.1, 1.4, ZG + 0.15, 4, 'liso', 0x242324);
    caja(x0, x1, 1.4, 4.3, ZG, 4, 'liso', BL);
    ventana('frente', x0 + 0.06, x1 - 0.06, 2.6, 4.22, ZG, {vidrio: claro ? 0x8f9a92 : 0x3f484a, marco: MARCO, nx: nx});
    const n = Math.round((x1 - x0) / 0.22);
    const col = claro ? 0xd0d0c8 : 0x1d1f21;
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.01, x + 0.01, 2.6, 4.22, ZG - 0.09, ZG, 'metal', col);
    }
    for (let j = 1; j < 4; j++) caja(x0 + 0.06, x1 - 0.06, 2.6 + j * 0.4, 2.62 + j * 0.4, ZG - 0.09, ZG, 'metal', col);
  };
  const muro = (x0, x1, z) => caja(x0, x1, 0, 4.3, z, 4, 'concreto', MA);
  bajo(9.7, 11.9, 3, false);
  bajo(13.2, 15.9, 4, false);
  bajo(17.4, 19.1, 2, false);
  bajo(19.4, 22.7, 3, false);
  bajo(24.2, XG, 2, true);
  muro(8.9, 9.7, 1.9);
  muro(11.9, 13.2, 1.9);
  muro(15.9, 17.4, 1.9);
  muro(19.1, 19.4, 1.9);
  muro(22.7, 24.2, 1.9);
  muro(4.0, 4.4, 1.9);
  muro(0.1, 0.4, 1.9);

  // garage: recessed dark entrance, white parapet and windows above
  caja(4.4, 8.9, 2.15, 4.3, ZG, 4, 'liso', BL);
  ventana('frente', 4.5, 6.6, 3.0, 4.22, ZG, {vidrio: 0x3f484a, marco: MARCO, nx: 3});
  ventana('frente', 6.8, 8.8, 3.0, 4.22, ZG, {vidrio: 0x3f484a, marco: MARCO, nx: 3});
  pano('frente', 4.4, 8.9, 0, 2.15, 3.97, 'metal', 0x232426);
  for (let i = 1; i < 7; i++) caja(4.4, 8.9, i * 0.31, i * 0.31 + 0.03, 3.92, 4, 'metal', 0x3a3c3f);

  // pedestrian entrance with steps and brick planter
  caja(0.4, 4.0, 0, 1.05, 1.2, 4, 'concreto', 0x9b8f84);
  for (let s = 0; s < 6; s++) caja(1.5, 4.0, 0, 0.15 + s * 0.15, -0.6 + s * 0.3, 1.25, 'concreto', 0xa3775f);
  caja(0.1, 1.5, 0, 1.15, -0.8, 1.25, 'ladrillo', TEJA);
  techo(0.15, 1.45, -0.75, 1.2, 1.17, 'liso', 0x4d6b2f);
  ventana('frente', 0.45, 2.0, 1.1, 4.1, 4, {vidrio: 0x4b5759, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 2.1, 3.95, 1.05, 3.5, 4, {vidrio: 0x5d6b6d, marco: MARCO, nx: 2});
  baranda('frente', 0.4, 1.5, 1.15, 1.2, {alto: 0.9, color: 0x2a2c2e, cada: 0.2});

  // ---------- terrace with terracotta tiled wall ----------
  const ZT = -1.4;
  caja(9.0, 26.2, 0, 1.15, ZT, ZG + 0.2, 'liso', TEJA);
  caja(XG, 26.2, 0, 1.15, ZG + 0.2, ZB, 'liso', TEJA);
  techo(9.12, 26.1, ZT + 0.12, ZG, 1.17, 'liso', 0x4d7030);
  techo(XG, 26.1, ZG, ZB - 0.1, 1.17, 'liso', 0x4d7030);
  const tonos = [0xc4694a, 0xa84d33, 0xcb7a58, 0xb0553a];
  for (let i = 0; i < 48; i++) for (let j = 0; j < 3; j++) {
    const h = (i * 7 + j * 5 + i * j * 3) % 11;
    if (h < 4) pano('frente', 9.05 + i * 0.355, 9.405 + i * 0.355, 0.05 + j * 0.36, 0.41 + j * 0.36, ZT - 0.006, 'liso', tonos[h]);
  }
  for (let i = 0; i <= 48; i++) pano('frente', 9.04 + i * 0.355, 9.06 + i * 0.355, 0, 1.15, ZT - 0.012, 'liso', 0x6e3a2a);
  for (let j = 0; j < 4; j++) pano('frente', 9.0, 26.2, 0.04 + j * 0.36, 0.06 + j * 0.36, ZT - 0.012, 'liso', 0x6e3a2a);
  for (let i = 0; i < 4; i++) caja(10.6 + i * 4.6, 10.9 + i * 4.6, 0, 1.13, ZT - 0.04, ZT + 0.1, 'concreto', CON);
  caja(21.3, 21.85, 0.12, 0.8, ZT - 0.05, ZT + 0.05, 'metal', 0x2c2d2f);

  // ---------- right side facade (side street) ----------
  const lat = [
    ['w', 2.7, 8.5], ['m', 8.5, 9.8], ['w', 9.8, 15.6], ['s', 15.6, 17.6], ['w', 17.6, 23.4],
    ['m', 23.4, 24.7], ['w', 24.7, 30.4], ['s', 30.4, 31.6], ['w', 31.6, ZB]
  ];
  // ground floor in white with windows
  caja(XG - 0.3, XG + 0.02, 1.4, 4.3, ZG, ZB, 'liso', BL);
  lat.forEach((c, k) => {
    const [t, z0, z1] = c;
    if (t !== 'w') {
      caja(XD - 0.1, 26.12, Y0, YM, z0, z1, 'concreto', MA);
      caja(XG - 0.1, XG + 0.12, 0, 4.35, z0, z1, 'concreto', MA);
    }
    const n = z1 - z0 > 4 ? 2 : 1, w = (z1 - z0) / n;
    for (let f = 0; f < N; f++) {
      const y0 = Y0 + f * H + 1.22, y1 = y0 + 1.4;
      if (t === 's') {
        const m = (z0 + z1) / 2;
        ventana('der', m - 0.35, m + 0.35, y0 + 0.35, y0 + 1.1, 26.12, {vidrio: 0x4d5c60, marco: MARCO, grosor: 0.05, nx: 2});
      } else if (t === 'w') {
        for (let q = 0; q < n; q++)
          ventana('der', z0 + q * w + 0.2, z0 + (q + 1) * w - 0.2, y0, y1, XD, {vidrio: VID[(k + f * 2 + q) % 5], marco: MARCO, nx: 3});
      }
    }
    if (t === 'w') {
      pano('der', z0, z1, Y0 + 0.42, Y0 + 0.45, XD + 0.01, 'liso', 0x9b9da2);
      for (let q = 0; q < n; q++)
        ventana('der', z0 + q * w + 0.2, z0 + (q + 1) * w - 0.2, 2.6, 4.2, XG + 0.02, {vidrio: 0x4a5557, marco: MARCO, nx: 4, ny: 2});
    }
  });

  // ---------- rear and courtyard facades (inferred) ----------
  for (let f = 0; f < N; f++) {
    const y0 = Y0 + f * H + 1.22, y1 = y0 + 1.4;
    for (let i = 0; i < 4; i++)
      ventana('fondo', 0.9 + i * 3.1, 3.0 + i * 3.1, y0, y1, 14, {vidrio: VID[(i + f) % 5], marco: MARCO, nx: 3});
    for (let i = 0; i < 3; i++)
      ventana('fondo', 14.6 + i * 3.9, 17.0 + i * 3.9, y0, y1, ZB, {vidrio: VID[(i * 2 + f) % 5], marco: MARCO, nx: 3});
    for (let i = 0; i < 5; i++)
      ventana('izq', 15.2 + i * 3.9, 17.4 + i * 3.9, y0, y1, 13.5, {vidrio: VID[(i + f * 2) % 5], marco: MARCO, nx: 3});
  }
  for (let i = 0; i < 4; i++) ventana('fondo', 0.9 + i * 3.1, 3.0 + i * 3.1, 2.4, 3.9, 14, {vidrio: 0x4a5557, marco: MARCO, nx: 3});
  for (let i = 0; i < 5; i++) ventana('izq', 15.2 + i * 3.9, 17.4 + i * 3.9, 2.4, 3.9, 13.5, {vidrio: 0x4a5557, marco: MARCO, nx: 3});
  // slab joints on the blank party wall
  for (let f = 0; f <= N; f++) pano('izq', 1.05, 14, Y0 + f * H - 0.03, Y0 + f * H + 0.03, 0.09, 'liso', 0xa4a6aa);
}

export const medidas = { ancho: 30.8, fondo: 13.1, alto: 34.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9593b, BR2 = 0x8c4630, GR = 0x9b9d93, GR2 = 0x85877e, MK = 0x2b2b2d, TEJA = 0x6e4335;
  const H0 = 3.35, P = 2.7, N = 10, HV = 1.75, YB = 30.75, YT = 33.1;
  const Z1 = 0.3, ZG = 1.0;
  const sill = i => H0 + 0.9 + P * i;
  const top = i => sill(i) + HV;
  const tonos = [0x56616a, 0xb9beba, 0x78838a, 0xcac3ae, 0x4a545c, 0xa3aaa9, 0x66727a];
  const tono = (i, k) => tonos[(i * 3 + k * 5 + ((i * k) % 4)) % tonos.length];
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', c);

  // ---------- main volumes following the stepped lot ----------
  const vol = [
    [1.2, 10.6, Z1, 2.2], [1.0, 10.6, 2.2, 10.9], [10.6, 13.4, Z1, 6.45], [13.4, 16.1, Z1, 8.55],
    [16.1, 20.1, Z1, 11.25], [20.1, 22.8, Z1, 12.3], [22.8, 30.3, Z1, 12.3]
  ];
  for (const [a, b, c, d] of vol) {
    caja(a, b, H0, YT, c, d, 'concreto', GR);
    if (d > ZG) caja(Math.max(a, 1.5), b, 0, H0, Math.max(c, ZG), d, 'ladrillo', BR);
  }
  // underside of the overhang
  soffit(0.92, 7.3, 0, ZG, H0, GR2);
  soffit(7.3, 9.7, Z1, ZG, H0, GR2);
  soffit(9.7, 24, 0, ZG, H0, GR2);
  soffit(24, 26, Z1, ZG, H0, GR2);
  soffit(26, 30.65, 0, ZG, H0, GR2);
  soffit(0.75, 1.5, 2.2, 10.9, H0, GR2);

  // ---------- projecting brick bays, main facade ----------
  function bahia(x0, x1, huecos, grisEn) {
    let x = x0;
    for (const [a, b] of huecos) {
      if (a - x > 0.02) caja(x, a, H0, YB, 0, Z1, 'ladrillo', BR);
      for (let i = 0; i <= N; i++) {
        const y0 = i === 0 ? H0 : top(i - 1), y1 = i === N ? YB : sill(i);
        const gris = i === grisEn;
        caja(a, b, y0, y1, gris ? 0.12 : 0, Z1, gris ? 'concreto' : 'ladrillo', gris ? GR : BR);
        if (i > 0) {
          soffit(a, b, 0.01, Z1, y0 - 0.005, GR);
          pano('frente', a, b, y0, y0 + 0.07, gris ? 0.11 : -0.012, 'concreto', GR);
        }
      }
      x = b;
    }
    if (x1 - x > 0.02) caja(x, x1, H0, YB, 0, Z1, 'ladrillo', BR);
    pano('frente', x0, x1, H0, H0 + 0.24, -0.012, 'ladrillo', BR2);
  }
  bahia(0.92, 7.3, [[0.92, 6.85]], -1);
  bahia(9.7, 24, [[11, 19.4], [20.7, 23.4]], -1);
  bahia(26, 30.65, [[26.9, 30.05]], 9);

  const barraV = (x, y0, y1) => caja(x - 0.03, x + 0.03, y0, y1, Z1 - 0.06, Z1, 'metal', MK);
  const barraH = (a, b, y) => caja(a, b, y - 0.025, y + 0.025, Z1 - 0.06, Z1, 'metal', MK);
  const win = (a, b, y0, y1, c) => ventana('frente', a, b, y0, y1, Z1, { vidrio: c, marco: MK, grosor: 0.06 });

  for (let i = 0; i < N; i++) {
    const y0 = sill(i) + 0.04, y1 = top(i) - 0.07, yh = y0 + 0.42;
    // left bay, glazing turning the corner
    win(1.24, 4.05, y0, y1, tono(i, 0));
    win(4.25, 6.78, y0, y1, tono(i, 1));
    barraV(2.55, y0, y1); barraV(5.6, y0, y1);
    barraH(1.24, 4.05, yh); barraH(4.25, 6.78, yh);
    ventana('izq', 0.36, 1.36, y0, y1, 1.2, { vidrio: tono(i, 0), marco: MK, grosor: 0.06 });
    // central triple window
    win(11.08, 12.8, y0, y1, tono(i, 2));
    win(13.0, 16.4, y0, y1, tono(i, 3));
    win(16.6, 19.32, y0, y1, tono(i, 4));
    barraV(12.28, y0, y1); barraV(13.5, y0, y1); barraV(15.9, y0, y1); barraV(18.8, y0, y1);
    // single window column
    win(20.78, 23.32, y0, y1, tono(i, 5));
    barraV(21.2, y0, y1); barraV(22.9, y0, y1); barraH(20.78, 23.32, yh);
    // right bay
    win(26.98, 28.42, y0, y1, tono(i, 6));
    win(28.56, 29.97, y0, y1, tono(i, 7));
    barraV(27.3, y0, y1); barraV(29.65, y0, y1);
    if (i < 2) barraH(26.98, 29.97, yh);
    // concrete service shafts
    const s0 = top(i) - 1.25, s1 = top(i) - 0.03;
    ventana('frente', 7.5, 9.5, s0, s1, Z1, { vidrio: tono(i, 8), marco: MK, grosor: 0.06, nx: 3 });
    ventana('frente', 24.1, 25.65, s0, s1, Z1, { vidrio: tono(i, 9), marco: MK, grosor: 0.06, nx: 2 });
    caja(7.65, 7.87, s0 - 0.68, s0 - 0.48, Z1 - 0.05, Z1, 'metal', 0x55574f);
    caja(24.2, 24.42, s0 - 0.68, s0 - 0.48, Z1 - 0.05, Z1, 'metal', 0x55574f);
  }
  // downpipes
  caja(9.58, 9.67, H0, YT, Z1 - 0.09, Z1, 'metal', 0x777970);
  caja(25.86, 25.95, H0, YT, Z1 - 0.09, Z1, 'metal', 0x777970);

  // ---------- concrete top storey ----------
  const ty0 = 31.2, ty1 = 32.7;
  [[1.9, 3.4, 1], [3.5, 6.3, 2], [7.8, 9.3, 2], [11, 13, 2], [16.2, 18.4, 2], [20.1, 22.9, 3],
   [24.3, 25.75, 2], [26.9, 28.4, 2], [28.5, 30, 2]].forEach(([a, b, nx], k) =>
    ventana('frente', a, b, ty0, ty1, Z1, { vidrio: tono(k, 3), marco: MK, grosor: 0.06, nx }));

  // ---------- left side ----------
  for (let i = 0; i <= N; i++) {
    const y0 = i === 0 ? H0 : top(i - 1), y1 = i === N ? YB : sill(i);
    caja(0.92, 1.2, y0, y1, Z1, 1.4, 'ladrillo', BR);
    caja(0.75, 1.0, y0, y1, 3.7, 5.2, 'ladrillo', BR);
    caja(0.6, 1.0, y0, y1, 9.0, 10.3, 'ladrillo', BR);
    if (i > 0) {
      soffit(0.93, 1.2, Z1, 1.4, y0 - 0.005, GR);
      soffit(0.76, 1.0, 3.7, 5.2, y0 - 0.005, GR);
      soffit(0.61, 1.0, 9.0, 10.3, y0 - 0.005, GR);
    }
  }
  caja(0.83, 1.2, H0, YT, 1.4, 2.2, 'concreto', GR);
  caja(0.86, 1.7, 0, H0, 0.9, 2.2, 'concreto', GR);
  caja(0.75, 1.0, H0, YB, 2.2, 3.7, 'ladrillo', BR);
  caja(0.75, 1.0, H0, YB, 5.2, 5.5, 'ladrillo', BR);
  caja(0.6, 1.0, H0, YB, 8.3, 9.0, 'ladrillo', BR);
  caja(0.6, 1.0, H0, YB, 10.3, 10.9, 'ladrillo', BR);
  for (let i = 0; i <= N; i++) {
    const y0 = i === N ? ty0 : sill(i) + 0.04, y1 = i === N ? ty1 : top(i) - 0.06;
    const o = k => ({ vidrio: tono(i, k), marco: MK, grosor: 0.06 });
    ventana('izq', 3.76, 5.14, y0, y1, 1.0, o(2));
    ventana('izq', 5.75, 6.6, y0 + 0.45, y1, 1.0, o(4));
    ventana('izq', 7.15, 8.0, y0 + 0.45, y1, 1.0, o(1));
    ventana('izq', 9.06, 10.24, y0, y1, 1.0, o(6));
  }
  // side ground floor
  aviso('izq', 2.6, 5.0, 2.6, 3.15, 1.46, 'ODONTO QUALITY', { fondo: 0x17627a, tinta: 0xe8f2f4 });
  ventana('izq', 2.7, 4.9, 0.8, 2.4, 1.5, { vidrio: 0x9fc4cc, marco: 0xb9bcb8, nx: 2 });
  pano('izq', 6.7, 10.0, 0, 2.6, 1.48, 'metal', 0x5f5b43);
  for (let k = 0; k <= 11; k++) caja(1.43, 1.5, 0, 2.6, 6.7 + k * 0.294, 6.76 + k * 0.294, 'metal', 0x4c4935);

  // ---------- right side: brick return, then painted party wall ----------
  caja(30.3, 30.65, H0, YB, Z1, 4.4, 'ladrillo', BR);
  caja(30.3, 30.65, 0, H0, ZG, 4.4, 'ladrillo', BR);
  caja(30.3, 30.6, YB, YT, Z1, 4.4, 'concreto', GR);
  caja(30.3, 30.39, 0, YT, 4.4, 12.3, 'concreto', 0xd3d1ca);

  // ---------- back ----------
  [[1.0, 10.6, 10.9, 4], [10.6, 13.4, 6.45, 1], [13.4, 16.1, 8.55, 1], [16.1, 20.1, 11.25, 2],
   [20.1, 22.8, 12.3, 1], [22.8, 30.3, 12.3, 3]].forEach(([a, b, z, n], k) => {
    pano('fondo', a, b, H0, YB, z + 0.012, 'ladrillo', BR);
    const w = (b - a) / n;
    for (let i = 0; i <= N; i++) for (let j = 0; j < n; j++) {
      const y0 = i === N ? ty0 : sill(i) + 0.1, y1 = i === N ? ty1 : top(i) - 0.1;
      ventana('fondo', a + j * w + w * 0.2, a + (j + 1) * w - w * 0.2, y0, y1, z + 0.012,
        { vidrio: tono(i, j + k), marco: MK, grosor: 0.06 });
    }
    // rear parapet
    caja(a, b, YT, YT + 0.4, z - 0.2, z, 'concreto', GR);
  });

  // ---------- cornice and roof ----------
  caja(0.95, 30.65, YT - 0.2, YT + 0.05, 0.12, Z1 + 0.2, 'ladrillo', BR2);
  caja(0.92, 30.7, YT + 0.05, YT + 0.4, 0.0, Z1 + 0.25, 'liso', TEJA);
  soffit(0.95, 30.65, 0.12, Z1, YT - 0.2, TEJA);
  soffit(0.92, 30.7, 0.0, Z1, YT + 0.05, TEJA);
  caja(0.86, 1.25, YT, YT + 0.4, 0.55, 2.2, 'liso', TEJA);
  caja(0.8, 1.25, YT, YT + 0.4, 2.2, 10.9, 'liso', TEJA);
  caja(30.1, 30.39, YT, YT + 0.4, 0.55, 12.3, 'concreto', GR);
  caja(10.4, 10.6, YT, YT + 0.4, 6.45, 10.9, 'concreto', GR);
  caja(16.1, 16.3, YT, YT + 0.4, 8.55, 11.25, 'concreto', GR);
  for (const [a, b, c, d] of vol) techo(a, b, c, d, YT + 0.012, 'concreto', 0x7d7b75);
  // set-back stair and lift housing
  caja(17, 21, YT, 34.6, 6.2, 9.6, 'concreto', GR2);
  caja(16.9, 21.1, 34.55, 34.7, 6.1, 9.7, 'concreto', 0x74756e);

  // ---------- ground floor, main facade ----------
  const G = ZG;
  pano('frente', 1.7, 30.65, 0, 0.32, G - 0.012, 'ladrillo', BR2);
  pano('frente', 1.7, 30.65, 2.62, 2.85, G - 0.012, 'ladrillo', BR2);
  // dental clinic
  ventana('frente', 1.85, 2.75, 0, 2.3, G, { vidrio: 0x3f9db5, marco: 0x22333a, ny: 2 });
  aviso('frente', 1.98, 2.62, 1.45, 1.8, G - 0.08, 'ODONTO', { fondo: 0x2f8ca6, tinta: 0xffffff });
  caja(3.5, 7.05, 2.66, 3.22, G - 0.18, G, 'liso', 0x17566c);
  aviso('frente', 3.5, 7.05, 2.66, 3.22, G - 0.2, 'ODONTO QUALITY', { fondo: 0x17627a, tinta: 0xdcecf0 });
  ventana('frente', 3.6, 6.95, 0.8, 2.45, G, { vidrio: 0x9cc6cc, marco: 0xc4c6c0 });
  pano('frente', 3.75, 5.1, 0.95, 2.3, G - 0.07, 'liso', 0xb9d3d2);
  pano('frente', 5.5, 6.75, 0.95, 2.3, G - 0.07, 'liso', 0x4fa3ae);
  pano('frente', 5.75, 6.5, 1.1, 2.1, G - 0.08, 'liso', 0xd5dcd3);
  // barred windows with brick surrounds
  for (const [a, b] of [[8.35, 10.0], [13.85, 15.75]]) {
    caja(a - 0.2, a, 0.5, 2.62, G - 0.08, G, 'ladrillo', BR2);
    caja(b, b + 0.2, 0.5, 2.62, G - 0.08, G, 'ladrillo', BR2);
    caja(a - 0.2, b + 0.2, 0.5, 0.7, G - 0.12, G, 'ladrillo', BR2);
    ventana('frente', a, b, 0.7, 2.5, G, { vidrio: 0x30383c, marco: 0x1c1c1e, nx: 8, ny: 3, grosor: 0.05 });
  }
  // residential entrance
  caja(10.8, 11.02, 0, 2.6, G - 0.1, G, 'ladrillo', BR2);
  caja(12.9, 13.12, 0, 2.6, G - 0.1, G, 'ladrillo', BR2);
  caja(10.8, 13.12, 2.4, 2.62, G - 0.1, G, 'ladrillo', BR2);
  ventana('frente', 11.02, 12.9, 0, 2.4, G, { vidrio: 0x2e2f31, marco: 0x241d1b, nx: 4, ny: 2, grosor: 0.09 });
  caja(11.93, 11.99, 0.8, 1.5, G - 0.13, G, 'metal', 0xb0a890);
  aviso('frente', 11.55, 12.4, 2.86, 3.08, G - 0.03, '44A29', { fondo: BR, tinta: 0xd8d2c6 });
  caja(13.3, 13.48, 1.3, 1.65, G - 0.05, G, 'metal', 0xa5a7a4);
  // pharmacy
  ventana('frente', 17.4, 18.75, 0, 2.45, G, { vidrio: 0x1d1f21, marco: 0x1a1a1c, nx: 3, grosor: 0.09 });
  caja(16.8, 23.15, 2.66, 3.26, G - 0.22, G, 'liso', 0x1b2660);
  aviso('frente', 18.4, 23.1, 2.68, 3.24, G - 0.24, 'Farmalite', { fondo: 0x1f2d70, tinta: 0xf2f2f4 });
  aviso('frente', 16.95, 18.2, 2.68, 3.24, G - 0.24, 'HF', { fondo: 0x1f2d70, tinta: 0xd8392f });
  'DROGUERIA'.split('').forEach((ch, k) =>
    aviso('frente', 19.2, 19.55, 2.3 - k * 0.18, 2.48 - k * 0.18, G - 0.04, ch, { fondo: 0x23439a, tinta: 0xffffff }));
  ventana('frente', 19.9, 22.75, 0.8, 2.5, G, { vidrio: 0x7fb0bf, marco: 0xb5b7b0 });
  pano('frente', 20.05, 21.15, 1.2, 2.35, G - 0.07, 'liso', 0xb9cfc4);
  pano('frente', 21.4, 22.55, 1.2, 2.35, G - 0.07, 'liso', 0xd9cf86);
  pano('frente', 21.65, 22.4, 1.3, 2.2, G - 0.08, 'liso', 0x8fbccb);
  aviso('frente', 20.0, 22.65, 0.88, 1.12, G - 0.08, 'DROGUERIA FARMALITE', { fondo: 0xdfe3dc, tinta: 0x24407e });
  pano('frente', 23.45, 23.95, 2.0, 2.5, G - 0.02, 'metal', 0x1e1c1b);
  // garage doors
  pano('frente', 24.8, 29.75, 0, 2.5, G - 0.02, 'metal', 0x77704a);
  for (let k = 0; k <= 24; k++) {
    const x = 24.8 + k * 0.204;
    caja(x, x + 0.055, 0, 2.5, G - 0.07, G, 'metal', k % 6 === 0 ? 0x4b472f : 0x625c3b);
  }
  caja(24.75, 29.8, 2.5, 2.58, G - 0.08, G, 'metal', 0x4b472f);
  aviso('frente', 27.5, 28.15, 2.7, 3.08, G - 0.03, 'GARAJE', { fondo: 0xcfcdc4, tinta: 0x3a3a3a });
  // building name on the first brick band
  aviso('frente', 11.0, 12.1, 3.74, 4.0, -0.03, 'Edificio', { fondo: BR, tinta: 0xd6d4cd });
  aviso('frente', 12.6, 18.2, 3.66, 4.14, -0.03, 'VILLA VENETTO', { fondo: BR, tinta: 0xe2e0da });
}

export const medidas = { ancho: 18.0, fondo: 19.1, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8c4e38, BANDA = 0x8b96a9, BANDA2 = 0x737e91, MARCO = 0x2f2b29;
  const REVOQUE = 0xb9b2a5, TEJA = 0x99978f, TEJA2 = 0x77756f, OSC = 0x2b3036;
  const Y1 = 2.7, PISO = 2.8, HB = 0.95, YT = 14.55, ZR = 9.2, PEND = 0.28;

  // stepped sections: x0, x1, brick plane, back plane, ground floor glass plane
  const S = [
    [0.02, 8.4, 0.9, 18.2, 1.9],
    [8.4, 11.4, 1.3, 17.75, 2.1],
    [11.4, 14.0, 2.4, 17.0, 3.0],
    [14.0, 17.98, 4.5, 16.2, 5.0]
  ];

  // ---------- massing and roofs ----------
  for (const [x0, x1, zf, zb, zg] of S) {
    caja(x0, x1, 0, Y1, zg, zb, 'concreto', 0x8d8a86);
    caja(x0, x1, Y1, YT, zf, zb, 'ladrillo', LAD);
    const yr = YT + (ZR - zf) * PEND;
    // corrugated tile roof, two slopes
    const n = Math.round((x1 - x0) / 0.3), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      const faldas = [[zf, YT, ZR, yr], [zb, YT, ZR, yr]];
      for (const [za, ya, zc, yc] of faldas) {
        cuad([a, ya, za], [m, ya + 0.08, za], [m, yc + 0.08, zc], [a, yc, zc], 'concreto', TEJA);
        cuad([m, ya + 0.08, za], [b, ya, za], [b, yc, zc], [m, yc + 0.08, zc], 'concreto', TEJA2);
      }
    }
    caja(x0, x1, yr - 0.06, yr + 0.12, ZR - 0.14, ZR + 0.14, 'concreto', TEJA2);
    // gable ends
    for (const x of [x0, x1]) {
      cuad([x, YT, ZR], [x, YT, zf], [x, yr, ZR], [x, YT, zb], 'ladrillo', LAD);
    }
  }

  // plastered party walls
  pano('izq', 0.9, 18.2, 0, YT, 0.005, 'concreto', REVOQUE);
  pano('der', 4.5, 16.2, 0, YT, 17.995, 'concreto', REVOQUE);

  // ---------- projecting bays ----------
  const vidrios = [0xaaa89c, 0x343a40, 0x6d7479, 0xa3a5a4];
  // x0, x1, band plane, window plane, brick plane, pane divisions
  const B = [
    [0.05, 1.9, 0.45, 0.6, 0.9, [0, 0.76, 1]],
    [2.35, 7.95, 0.05, 0.25, 0.9, [0, 0.29, 0.37, 0.69, 0.77, 1]],
    [9.6, 11.35, 0.6, 0.75, 1.3, [0, 0.74, 1]],
    [12.35, 13.98, 1.75, 1.9, 2.4, [0, 0.74, 1]],
    [16.1, 17.95, 3.85, 4.0, 4.5, [0, 0.74, 1]]
  ];
  B.forEach(([x0, x1, zb, zw, zl, div], k) => {
    const e = k === 1 ? 0.12 : 0.05;
    caja(x0 + e, x1 - e, Y1, YT, zw, zl + 0.05, 'liso', 0x6f7682);
    for (let f = 0; f <= 4; f++) {
      const y = Y1 + f * PISO;
      const yt = f === 4 ? y + 0.82 : y + HB;
      caja(x0, x1, y, yt, zb, zl + 0.05, 'concreto', BANDA);
      // shadow line and top coping
      pano('frente', x0, x1, y, y + 0.07, zb - 0.006, 'liso', BANDA2);
      caja(x0, x1, yt, yt + 0.04, zb, zb + 0.14, 'liso', 0xa2abba);
      if (f === 4) continue;
      const wa = x0 + e, wb = x1 - e, L = wb - wa;
      const y0 = y + HB, y1 = y + PISO;
      for (let i = 0; i < div.length - 1; i++) {
        let v = vidrios[f];
        if (k > 1 && f === 1) v = k === 3 ? 0xb4b5b0 : 0x747b80;
        if (k > 1 && f === 2) v = 0x596169;
        if (k === 0 && f === 2) v = 0x555d64;
        if (div[i + 1] - div[i] < 0.1) v = 0x4b5258;
        ventana('frente', wa + L * div[i], wa + L * div[i + 1], y0, y1, zw,
          { vidrio: v, marco: MARCO, grosor: 0.05, saliente: 0.05 });
      }
      // glazed returns of the large bay
      if (k === 1) {
        ventana('izq', zw + 0.04, zl - 0.02, y0, y1, wa, { vidrio: vidrios[f], marco: MARCO, grosor: 0.05, saliente: 0.04 });
        ventana('der', zw + 0.04, zl - 0.02, y0, y1, wb, { vidrio: vidrios[f], marco: MARCO, grosor: 0.05, saliente: 0.04 });
      }
    }
  });

  // building name on the first band, sale posters on the first floor windows
  aviso('frente', 4.9, 7.7, 2.84, 3.56, 0.03, 'BALCONES Calle 116 # 9-37', { fondo: BANDA, tinta: 0x1d2230 });
  aviso('frente', 5.15, 6.0, 4.65, 5.15, 0.17, 'SE VENDE', { fondo: 0xdfe8f2, tinta: 0x2468b4 });
  aviso('frente', 6.75, 7.55, 4.65, 5.15, 0.17, 'SE ARRIENDA', { fondo: 0xf0e4e2, tinta: 0xc0392f });

  // ---------- ground floor ----------
  // plinths and entrance steps
  caja(0.02, 5.5, 0, 0.45, 0.6, 1.95, 'concreto', 0x9a9994);
  caja(5.5, 8.4, 0, 0.45, 0.9, 1.95, 'concreto', 0xa5a19a);
  caja(5.6, 8.3, 0, 0.3, 0.6, 0.95, 'concreto', 0xada9a1);
  caja(5.6, 8.3, 0, 0.15, 0.3, 0.65, 'concreto', 0xb5b1a8);
  caja(8.4, 11.4, 0, 0.45, 1.3, 2.15, 'concreto', 0xa5a19a);
  caja(8.45, 11.35, 0, 0.3, 1.0, 1.35, 'concreto', 0xada9a1);
  caja(8.45, 11.35, 0, 0.15, 0.7, 1.05, 'concreto', 0xb5b1a8);
  caja(11.4, 14.0, 0, 0.3, 2.3, 3.05, 'concreto', 0xa5a19a);

  // grey-blue columns under the overhang
  const col = (a, b, z0, z1) => caja(a, b, 0, Y1 + 0.02, z0, z1, 'concreto', BANDA);
  col(0.05, 0.25, 0.65, 1.95);
  col(2.0, 2.35, 0.6, 1.95);
  col(5.35, 5.65, 0.35, 0.75);
  col(6.95, 7.2, 0.95, 1.3);
  col(7.95, 8.38, 0.92, 1.95);
  col(11.1, 11.38, 1.32, 2.15);
  col(13.7, 13.98, 2.42, 3.05);
  col(17.65, 17.95, 4.5, 5.05);

  // left shop window with its three posters
  ventana('frente', 0.25, 2.0, 0.45, 2.6, 1.2, { vidrio: 0x3a4750, marco: MARCO, nx: 3 });
  caja(0.25, 2.0, 0.45, Y1, 1.22, 1.95, 'liso', 0x4a5058);
  const post = [0x9db4c6, 0x5e7f9b, 0xb3a9a6];
  for (let i = 0; i < 3; i++) {
    const a = 0.33 + i * 0.56;
    pano('frente', a, a + 0.48, 0.75, 2.4, 1.12, 'liso', post[i]);
    pano('frente', a + 0.08, a + 0.4, 1.0, 1.5, 1.11, 'liso', 0xe4dfdc);
    pano('frente', a + 0.12, a + 0.36, 1.65, 1.95, 1.11, 'liso', 0x5d3f3b);
  }
  // large shop window
  ventana('frente', 2.4, 5.45, 0.45, 2.65, 1.9, { vidrio: 0x3b434a, marco: MARCO, nx: 4 });
  // recessed main entrance
  ventana('frente', 5.5, 6.2, 0.45, 2.65, 1.9, { vidrio: OSC, marco: 0x4b3a30 });
  ventana('frente', 6.2, 7.4, 0.45, 2.45, 1.9, { vidrio: 0x23272b, marco: 0x4b3a30, nx: 2, grosor: 0.09 });
  ventana('frente', 7.4, 7.95, 0.45, 2.65, 1.9, { vidrio: OSC, marco: 0x4b3a30 });
  caja(6.74, 6.79, 1.1, 1.8, 1.78, 1.92, 'metal', 0xb8b8b4);
  // shop in the second section
  ventana('frente', 8.5, 10.1, 0.45, 2.6, 2.1, { vidrio: 0x40392f, marco: 0x5a4030, nx: 3 });
  ventana('frente', 10.1, 11.08, 0.45, 2.6, 2.1, { vidrio: 0x2b2a28, marco: 0x5a4030, nx: 2 });
  // pet shop in the third section
  ventana('frente', 11.45, 12.6, 0.3, 2.2, 3.0, { vidrio: 0x3f3a30, marco: 0x5a4030, nx: 2 });
  ventana('frente', 12.6, 13.68, 0.3, 2.2, 3.0, { vidrio: 0x2d2c2a, marco: 0x5a4030, nx: 2 });
  caja(11.45, 13.95, 2.22, 2.72, 2.3, 3.02, 'liso', 0x2a211b);
  aviso('frente', 11.5, 13.9, 2.25, 2.68, 2.28, 'SANDY PET STORE', { fondo: 0x2a211b, tinta: 0xe0a93a });
  inclinado(11.5, 13.9, 2.02, 1.8, 2.24, 2.31, 'liso', 0xd1a03c);
  // fourth section: shop glass and garage gate
  ventana('frente', 14.1, 15.5, 0.2, 2.5, 5.0, { vidrio: 0x32383d, marco: MARCO, nx: 2 });
  pano('frente', 15.6, 17.6, 0, 2.5, 4.98, 'metal', 0x34373a);
  for (let i = 0; i <= 10; i++) {
    const a = 15.6 + i * 0.195;
    caja(a, a + 0.04, 0, 2.5, 4.92, 5.0, 'metal', 0x55595d);
  }

  // ---------- roof elements ----------
  // glazed attic
  caja(3.7, 7.2, 14.6, 15.85, 2.4, 5.4, 'liso', 0x4d4a45);
  ventana('frente', 3.7, 7.2, 15.0, 15.85, 2.4, { vidrio: 0x4a4f50, marco: 0x3a342e, nx: 6 });
  ventana('izq', 2.45, 5.0, 15.2, 15.85, 3.7, { vidrio: 0x4a4f50, marco: 0x3a342e, nx: 3 });
  ventana('der', 2.45, 5.0, 15.2, 15.85, 7.2, { vidrio: 0x4a4f50, marco: 0x3a342e, nx: 3 });
  inclinado(3.6, 7.3, 15.86, 2.3, 16.15, 5.4, 'vidrio', 0x5a5d5a);
  for (let i = 0; i <= 6; i++) {
    const a = 3.68 + i * 0.58;
    inclinado(a, a + 0.06, 15.89, 2.3, 16.18, 5.4, 'metal', 0x3a342e);
  }
  caja(3.6, 7.3, 15.8, 15.9, 2.3, 2.42, 'metal', 0x3a342e);
  cuad([3.7, 15.85, 2.4], [3.7, 15.87, 2.4], [3.7, 16.15, 5.4], [3.7, 15.85, 5.4], 'liso', 0x4d4a45);
  cuad([7.2, 15.85, 2.4], [7.2, 15.87, 2.4], [7.2, 16.15, 5.4], [7.2, 15.85, 5.4], 'liso', 0x4d4a45);

  // brick chimney with vents and cap
  caja(2.6, 3.5, 14.8, 17.3, 3.6, 4.4, 'ladrillo', 0x94523a);
  caja(2.52, 3.58, 17.3, 17.45, 3.52, 4.48, 'ladrillo', 0x7d4431);
  caja(2.7, 3.4, 17.45, 17.58, 3.7, 4.3, 'concreto', 0x6e625a);
  for (let i = 0; i < 3; i++) {
    const a = 2.7 + i * 0.26;
    pano('frente', a, a + 0.16, 16.85, 17.2, 3.59, 'liso', 0x2a2320);
  }
  for (let i = 0; i < 2; i++) {
    const a = 3.7 + i * 0.35;
    pano('izq', a, a + 0.2, 16.85, 17.2, 2.59, 'liso', 0x2a2320);
    pano('der', a, a + 0.2, 16.85, 17.2, 3.51, 'liso', 0x2a2320);
  }

  // ---------- rear facade (inferred) ----------
  S.forEach(([x0, x1, zf, zb], k) => {
    const n = k === 0 ? 3 : 1, w = (x1 - x0) / n;
    for (let f = 0; f < 4; f++) {
      const y = Y1 + f * PISO;
      pano('fondo', x0, x1, y, y + 0.25, zb + 0.01, 'concreto', BANDA);
      for (let i = 0; i < n; i++) {
        const a = x0 + i * w + 0.5, b = x0 + (i + 1) * w - 0.5;
        ventana('fondo', a, b, y + 1.0, y + 2.45, zb, { vidrio: 0x5b646b, marco: MARCO, nx: 2 });
      }
    }
    pano('fondo', x0, x1, YT - 0.25, YT, zb + 0.01, 'concreto', BANDA);
    ventana('fondo', x0 + 0.6, x0 + 2.2, k === 0 ? 0.05 : 0.9, 2.3, zb, { vidrio: OSC, marco: MARCO, nx: 2 });
  });
}

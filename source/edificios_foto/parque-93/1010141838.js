export const medidas = { ancho: 19.9, fondo: 35.2, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AM = 0xe3b62c, AMO = 0xc4981f, AZ = 0x5f7396, AZO = 0x4c5e7d;
  const CEL = 0x3f8fdc, CELO = 0x2467b5, NEG = 0x22252a, GR = 0x3a3e44;
  const BL = 0xeeeeea, VID = 0x1f2a33, ACERO = 0xb4b8ba;

  // flat octagonal sticker on a front-facing plane
  const disco = (cx, cy, r, z, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + i * Math.PI / 4;
      p.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[0], p[3], p[4], p[7], 'liso', col);
    cuad(p[4], p[5], p[6], p[7], 'liso', col);
  };

  // container lying along z, corrugated on both long sides
  const contZ = (x0, x1, y0, y1, z0, z1, col, osc) => {
    caja(x0, x1, y0, y1, z0, z1, 'metal', col);
    const n = Math.floor((z1 - z0 - 0.4) / 0.32);
    for (let i = 0; i < n; i++) {
      const z = z0 + 0.25 + i * 0.32;
      caja(x1, x1 + 0.04, y0 + 0.16, y1 - 0.14, z, z + 0.16, 'metal', col);
      if (i % 2 === 0) caja(x0 - 0.04, x0, y0 + 0.16, y1 - 0.14, z, z + 0.16, 'metal', col);
    }
    caja(x1, x1 + 0.06, y0, y0 + 0.15, z0, z1, 'metal', osc);
    caja(x1, x1 + 0.06, y1 - 0.12, y1, z0, z1, 'metal', osc);
    caja(x1, x1 + 0.06, y0, y1, z0, z0 + 0.15, 'metal', osc);
    caja(x1, x1 + 0.06, y0, y1, z1 - 0.15, z1, 'metal', osc);
  };

  // double cargo doors on the front end of a container
  const puertas = (x0, x1, y0, y1, z, col, osc) => {
    const m = (x0 + x1) / 2;
    caja(x0, x1, y1 - 0.13, y1, z - 0.07, z, 'metal', osc);
    caja(x0, x1, y0, y0 + 0.14, z - 0.07, z, 'metal', osc);
    caja(x0, x0 + 0.12, y0, y1, z - 0.07, z, 'metal', osc);
    caja(x1 - 0.12, x1, y0, y1, z - 0.07, z, 'metal', osc);
    caja(m - 0.02, m + 0.02, y0 + 0.14, y1 - 0.13, z - 0.03, z, 'metal', NEG);
    rejilla(x0 + 0.14, x1 - 0.14, y0 + 0.18, y1 - 0.17, 2, 4, (a, b, c, d) => {
      caja(a, b, c, d, z - 0.035, z, 'metal', col);
    }, { margenX: 0.06, margenY: 0.05 });
    [x0 + 0.42, m - 0.22, m + 0.22, x1 - 0.42].forEach(x => {
      caja(x - 0.02, x + 0.02, y0 + 0.08, y1 - 0.06, z - 0.08, z, 'metal', osc);
      caja(x - 0.07, x + 0.07, y0 + 0.95, y0 + 1.02, z - 0.09, z, 'metal', osc);
    });
  };

  // ---------- ground slab of the narrow left strip ----------
  caja(0, 2.88, 0, 0.12, 0.05, 32.4, 'concreto', 0x85837d);

  // ---------- street wall, painted light blue ----------
  caja(0, 1.85, 0, 2.6, 0.1, 0.3, 'liso', CEL);
  caja(0, 1.85, 2.6, 2.68, 0.06, 0.34, 'concreto', 0x6f7478);
  caja(0, 0.14, 0, 2.6, 0.3, 4.2, 'liso', CEL);
  // electricity meters
  caja(0.2, 0.72, 1.3, 2.05, 0.02, 0.1, 'metal', 0xb9b4a6);
  pano('frente', 0.27, 0.42, 1.65, 1.92, 0.01, 'liso', 0x4a4d50);
  pano('frente', 0.5, 0.65, 1.65, 1.92, 0.01, 'liso', 0x4a4d50);
  // banner and WiFi sign
  aviso('frente', 1.05, 1.83, 1.05, 1.85, 0.07, 'WiFi', { fondo: 0x1c1f24, tinta: 0xf0f0f0 });
  pano('frente', 0.82, 1.4, 1.3, 2.08, 0.04, 'liso', 0xe8cf3a);
  // barbed wire on the wall
  for (let i = 0; i < 4; i++) {
    const x = 0.08 + i * 0.56;
    caja(x - 0.015, x + 0.015, 2.66, 3.2, 0.18, 0.21, 'metal', GR);
  }
  [2.83, 2.99, 3.15].forEach(y => caja(0.06, 1.8, y, y + 0.015, 0.19, 0.205, 'metal', GR));

  // ---------- blue gate leaf with the CONVENIOS board ----------
  caja(1.86, 1.94, 0, 3.0, 0.08, 0.2, 'metal', CELO);
  caja(2.78, 2.88, 0, 3.0, 0.08, 0.2, 'metal', CELO);
  caja(1.86, 2.88, 2.92, 3.0, 0.08, 0.2, 'metal', CELO);
  caja(1.86, 2.88, 0.08, 0.18, 0.08, 0.2, 'metal', CELO);
  for (let i = 1; i < 7; i++) {
    const x = 1.9 + i * 0.132;
    caja(x - 0.015, x + 0.015, 0.15, 2.95, 0.14, 0.18, 'metal', CEL);
  }
  caja(2.0, 2.72, 0.25, 2.75, 0.06, 0.15, 'liso', CEL);
  pano('frente', 2.04, 2.68, 2.42, 2.7, 0.045, 'liso', 0x3b7f8c);
  aviso('frente', 2.02, 2.7, 2.14, 2.38, 0.045, 'CONVENIOS', { fondo: CELO, tinta: 0xffffff });
  rejilla(2.1, 2.62, 0.85, 2.08, 2, 6, (a, b, c, d) => {
    pano('frente', a, b, c, d, 0.045, 'liso', BL);
  }, { margenX: 0.03, margenY: 0.025 });
  pano('frente', 2.44, 2.62, 0.56, 0.76, 0.045, 'liso', 0xd8d8d0);
  pano('frente', 2.1, 2.62, 0.34, 0.48, 0.045, 'liso', 0xe6d9cf);

  // ---------- stacked containers at the front of the strip ----------
  const X0 = 0.2, X1 = 2.7, Z0 = 4.2, Z1 = 16.4;
  contZ(X0, X1, 0.1, 2.75, Z0, Z1, AZ, AZO);
  puertas(X0, X1, 0.1, 2.75, Z0, AZ, AZO);
  caja(X0 + 0.05, X1 - 0.02, 2.75, 2.95, Z0 + 0.05, Z1 - 0.05, 'metal', NEG);
  contZ(X0, X1, 2.95, 5.7, Z0, Z1, AM, AMO);
  puertas(X0, X1, 2.95, 5.7, Z0, AM, AMO);
  [[0.86, 5.2, 0x4e6b35], [2.02, 5.2, 0xf1e9dd], [0.86, 4.6, BL],
   [2.02, 4.6, BL], [0.86, 4.12, 0xdfe6ea], [2.02, 4.12, 0xe9dcc0]].forEach(s => {
    disco(s[0], s[1], 0.2, Z0 - 0.095, s[2]);
  });
  // roof extractor on the yellow container
  caja(0.7, 1.5, 5.7, 5.95, 5.2, 6.0, 'metal', ACERO);
  caja(0.85, 1.35, 5.95, 6.12, 5.35, 5.85, 'metal', 0x8d9294);

  // ---------- dark service volume behind them ----------
  contZ(X0, X1, 0.1, 2.75, 16.4, 28.6, AZ, AZO);
  caja(X0, X1, 2.75, 5.3, 16.4, 28.6, 'metal', NEG);
  for (let i = 0; i < 4; i++) {
    const z = 17.2 + i * 2.85;
    ventana('der', z, z + 2.1, 3.65, 4.85, X1, { vidrio: VID, marco: GR, nx: 3 });
  }
  cuad([0.1, 5.65, 16.4], [2.86, 5.3, 16.4], [2.86, 5.3, 28.6], [0.1, 5.65, 28.6], 'metal', GR);
  cuad([0.2, 5.3, 28.6], [2.7, 5.3, 28.6], [2.7, 5.32, 28.6], [0.2, 5.64, 28.6], 'metal', NEG);
  cuad([0.2, 5.3, 16.42], [2.7, 5.3, 16.42], [2.7, 5.32, 16.42], [0.2, 5.64, 16.42], 'metal', NEG);
  caja(0.1, 0.2, 5.25, 5.64, 16.4, 28.6, 'metal', NEG);

  // corner block linking both wings
  caja(0.1, 2.7, 0, 5.75, 28.6, 35.1, 'metal', GR);
  caja(2.7, 2.78, 0.12, 2.35, 29.5, 30.5, 'metal', NEG);
  ventana('der', 30.8, 32.0, 1.0, 2.3, 2.7, { vidrio: VID, marco: NEG, nx: 2 });
  ventana('der', 29.2, 31.8, 3.8, 5.1, 2.7, { vidrio: VID, marco: NEG, nx: 3 });
  techo(0.1, 2.7, 28.6, 35.1, 5.76, 'metal', 0x2b2e33);

  // ---------- rear wing: MUNCHER containers ----------
  const F = 32.65, B = 35.05;
  caja(2.7, 19.7, 0, 0.38, F + 0.15, B, 'liso', 0x1b1c1e);

  // lower level: yellow bay and long blue container
  caja(2.7, 7.5, 0.35, 2.95, F, B, 'metal', AM);
  caja(7.5, 19.7, 0.35, 2.95, F, B, 'metal', AZ);
  // dark joint between the levels
  caja(2.7, 19.65, 2.95, 3.1, F + 0.04, B, 'metal', NEG);
  // upper level: grey-blue bay, yellow kitchen bay, yellow container
  caja(2.7, 7.0, 3.1, 5.75, F, B, 'metal', AZO);
  caja(7.0, 11.2, 3.1, 5.75, F, B, 'metal', AM);
  caja(11.2, 19.7, 3.1, 5.75, F, B, 'metal', AM);

  const nervios = (a, b, y0, y1, col, huecos) => {
    const n = Math.floor((b - a - 0.2) / 0.28);
    for (let i = 0; i < n; i++) {
      const x = a + 0.15 + i * 0.28;
      if (huecos.some(h => x + 0.14 > h[0] && x < h[1])) continue;
      caja(x, x + 0.14, y0 + 0.15, y1 - 0.13, F - 0.04, F, 'metal', col);
    }
  };
  nervios(7.5, 19.7, 0.35, 2.95, AZ, [[9.0, 11.6]]);
  nervios(11.2, 19.7, 3.1, 5.75, AM, [[12.9, 17.6]]);
  nervios(2.7, 7.5, 0.35, 2.95, AM, [[3.3, 6.9]]);
  nervios(2.7, 7.0, 3.1, 5.75, AZO, [[3.2, 6.8]]);

  // container rails and corner posts
  const marco = (a, b, y0, y1, col) => {
    caja(a, b, y0, y0 + 0.14, F - 0.06, F, 'metal', col);
    caja(a, b, y1 - 0.12, y1, F - 0.06, F, 'metal', col);
    caja(a, a + 0.14, y0, y1, F - 0.06, F, 'metal', col);
    caja(b - 0.14, b, y0, y1, F - 0.06, F, 'metal', col);
  };
  marco(7.5, 19.7, 0.35, 2.95, AZO);
  marco(11.2, 19.7, 3.1, 5.75, AMO);
  marco(7.0, 11.2, 3.1, 5.75, AMO);
  marco(2.7, 7.5, 0.35, 2.95, AMO);

  // lower openings
  caja(9.1, 11.5, 1.3, 2.4, F - 0.05, F, 'metal', NEG);
  ventana('frente', 9.2, 11.4, 1.38, 2.32, F - 0.05, { vidrio: VID, marco: NEG, nx: 3 });
  ventana('frente', 3.4, 5.2, 0.5, 2.6, F, { vidrio: VID, marco: NEG, nx: 2 });
  ventana('frente', 5.5, 6.8, 1.2, 2.6, F, { vidrio: VID, marco: NEG, nx: 2 });

  // upper openings: glazed bay, white door, kitchen hatch
  ventana('frente', 3.3, 5.4, 3.4, 5.4, F, { vidrio: VID, marco: GR, nx: 3 });
  caja(5.75, 6.7, 3.2, 5.35, F - 0.06, F, 'liso', BL);
  ventana('frente', 5.95, 6.5, 4.3, 5.1, F - 0.06, { vidrio: VID, marco: 0xcfd2d2 });
  ventana('frente', 7.3, 8.5, 3.3, 5.35, F, { vidrio: VID, marco: NEG, nx: 2 });
  caja(8.85, 11.0, 4.2, 5.2, F - 0.05, F, 'metal', NEG);
  ventana('frente', 8.95, 10.9, 4.65, 5.12, F - 0.05, { vidrio: VID, marco: NEG, nx: 3 });
  pano('frente', 9.0, 10.85, 4.27, 4.58, F - 0.065, 'liso', 0x3b2e22);
  baranda('frente', 2.9, 7.0, 3.1, F - 0.12, { alto: 1.0, color: NEG, cada: 0.35 });
  caja(2.7, 7.1, 2.98, 3.1, F - 0.2, F + 0.05, 'metal', NEG);

  // MUNCHER sign
  caja(13.0, 17.5, 3.75, 5.2, F - 0.08, F, 'liso', 0x17181a);
  aviso('frente', 13.04, 17.46, 3.79, 5.16, F - 0.095, 'MUNCHER', { fondo: 0x17181a, tinta: 0xffffff });

  // timber steps
  caja(8.3, 11.5, 0, 0.18, F - 0.4, F + 0.2, 'liso', 0xb5713a);
  caja(8.3, 11.5, 0.18, 0.36, F - 0.2, F + 0.2, 'liso', 0xc88146);
  for (let i = 0; i < 9; i++) {
    const x = 8.42 + i * 0.37;
    pano('frente', x, x + 0.1, 0.03, 0.15, F - 0.41, 'liso', 0x5c3a20);
  }

  // right end of the containers
  for (let i = 0; i < 7; i++) {
    const z = F + 0.2 + i * 0.3;
    caja(19.7, 19.74, 0.5, 2.82, z, z + 0.15, 'metal', AZ);
    caja(19.7, 19.74, 3.25, 5.62, z, z + 0.15, 'metal', AM);
  }

  // back: service openings on a plain face
  for (let i = 0; i < 4; i++) {
    const x = 4.2 + i * 4;
    ventana('fondo', x, x + 1.4, 4.1, 5.0, B, { vidrio: VID, marco: GR, nx: 2 });
  }

  // ---------- dark curved roof above the rear wing ----------
  const RX0 = 2.7, RX1 = 19.6, RF = 33.3, RB = 35.1, N = 14;
  const yR = x => {
    const t = (x - 11.15) / 8.45;
    return 5.95 + 1.6 * (1 - t * t);
  };
  for (let i = 0; i < N; i++) {
    const a = RX0 + (RX1 - RX0) * i / N, b = RX0 + (RX1 - RX0) * (i + 1) / N;
    const ya = yR(a), yb = yR(b);
    cuad([a, 5.7, RF], [b, 5.7, RF], [b, yb, RF], [a, ya, RF], 'metal', 0x2a2d32);
    cuad([a, 5.7, RB], [b, 5.7, RB], [b, yb, RB], [a, ya, RB], 'metal', 0x2a2d32);
    cuad([a, ya, RF - 0.15], [b, yb, RF - 0.15], [b, yb, RB], [a, ya, RB], 'metal', 0x3b3f45);
    cuad([a, ya - 0.14, RF - 0.15], [b, yb - 0.14, RF - 0.15], [b, yb, RF - 0.15], [a, ya, RF - 0.15], 'metal', 0x4a4e54);
    caja(a, a + 0.05, 5.7, ya - 0.05, RF - 0.04, RF, 'metal', 0x363a40);
  }
  cuad([RX0, 5.7, RF], [RX0, 5.7, RB], [RX0, yR(RX0), RB], [RX0, yR(RX0), RF], 'metal', 0x2a2d32);
  cuad([RX1, 5.7, RF], [RX1, 5.7, RB], [RX1, yR(RX1), RB], [RX1, yR(RX1), RF], 'metal', 0x2a2d32);

  // twin steel kitchen flues
  [12.95, 13.75].forEach(x => {
    caja(x, x + 0.5, 5.7, 7.2, 32.72, 33.12, 'metal', ACERO);
    caja(x - 0.08, x + 0.58, 6.3, 6.42, 32.68, 33.14, 'metal', 0x8f9496);
    caja(x - 0.1, x + 0.6, 7.2, 7.5, 32.68, 33.14, 'metal', 0xc9cccd);
    caja(x + 0.05, x + 0.45, 7.5, 7.7, 32.74, 33.1, 'metal', 0x9a9fa1);
  });
}

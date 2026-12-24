export const medidas = { ancho: 34, fondo: 25.7, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd6d8da, JUNTA = 0xc0c3c6, DARK = 0x2f2b29, BRONCE = 0x4a4440;
  const VID = 0x3b3a3c, CORT = 0x6a625b, CORT2 = 0x575250, NEGRO = 0x17181a;
  const MARMOL = 0xcfd2d0, ORO = 0x8d8262, TEJA = 0xa5644a, MADERA = 0x4a3a32, ALU = 0xc9cac8;
  const X1 = 33.9, ZB = 1.15, ZG = 2.0, ZC = 2.5, ZW = 1.55, ZF = 10.9;

  // ---------- Ground floor: core plus a front layer with real openings ----------
  caja(0.15, 15.2, 0, 4.9, ZC, ZF, 'liso', W);
  caja(18.2, 33.75, 0, 4.9, ZC, ZF, 'liso', W);
  caja(15.2, 18.2, 0, 4.9, 3.4, ZF, 'liso', W);
  caja(15.2, 18.2, 0, 1.98, ZG, 3.4, 'liso', MARMOL);
  // lower part, leaving both garage mouths open
  for (const s of [[0.15, 1.6], [7.1, 15.2], [18.2, 25.5], [32.2, 33.75]])
    caja(s[0], s[1], 0, 1.95, ZG, ZC, 'liso', W);
  caja(0.15, 15.2, 1.95, 4.9, ZG, ZC, 'liso', W);
  caja(18.2, 33.75, 1.95, 4.9, ZG, ZC, 'liso', W);

  // garage doors, recessed
  for (const g of [[1.6, 7.1], [25.5, 32.2]]) {
    const a = g[0], b = g[1];
    pano('frente', a, b, 0, 1.95, 2.47, 'metal', ORO);
    for (const y of [0.45, 0.9, 1.4, 1.8])
      caja(a, b, y, y + 0.03, 2.43, 2.48, 'metal', 0x6d6449);
    for (const y of [0.06, 1.0]) {
      rejilla(a + 0.12, b - 0.12, y, y + 0.34, 22, 2, (a0, a1, y0, y1) => {
        pano('frente', a0, a1, y0, y1, 2.455, 'liso', NEGRO);
      }, { margenX: 0.03, margenY: 0.02 });
    }
    caja(a, a + 0.1, 0, 1.95, 2.38, 2.5, 'metal', 0x6d6449);
    caja(b - 0.1, b, 0, 1.95, 2.38, 2.5, 'metal', 0x6d6449);
  }

  // basement vents with white bars
  for (const v of [[8.0, 13.2], [19.4, 24.1]]) {
    pano('frente', v[0], v[1], 0.85, 1.7, ZG - 0.01, 'liso', NEGRO);
    const n = 24, d = (v[1] - v[0]) / n;
    for (let i = 0; i <= n; i++) {
      const x = v[0] + i * d;
      caja(x - 0.035, x + 0.035, 0.85, 1.7, ZG - 0.05, ZG, 'liso', W);
    }
    caja(v[0] - 0.05, v[1] + 0.05, 0.79, 0.86, ZG - 0.06, ZG, 'liso', W2);
  }

  // ground floor windows: [x0, x1, colour]
  const bajos = [
    [0.5, 0.95, VID], [0.95, 3.8, VID], [3.8, 6.65, VID], [6.65, 7.1, VID],
    [7.6, 8.05, VID], [8.05, 12.6, VID], [12.6, 13.05, VID], [13.05, 14.9, CORT2],
    [18.6, 19.05, VID], [19.05, 23.6, CORT2], [23.6, 24.1, VID],
    [24.7, 25.15, VID], [25.15, 28.9, CORT2], [28.9, 29.35, VID], [29.35, 32.9, CORT], [32.9, 33.4, VID]
  ];
  for (const b of bajos)
    ventana('frente', b[0], b[1], 3.05, 4.62, ZG, { vidrio: b[2], marco: ALU, grosor: 0.05, saliente: 0.05 });
  for (const s of [[0.4, 7.2], [7.5, 15.0], [18.5, 24.2], [24.6, 33.5]])
    caja(s[0], s[1], 2.98, 3.05, ZG - 0.08, ZG, 'liso', W2);
  // faint cladding joints on the ground floor
  for (let x = 1.6; x < 33; x += 1.45) {
    if (x > 13.4 && x < 19) continue;
    pano('frente', x, x + 0.015, 1.97, 2.97, ZG - 0.006, 'liso', JUNTA);
  }

  // recessed entrance
  ventana('frente', 15.3, 16.1, 1.98, 4.75, 3.4, { vidrio: 0x2a2523, marco: DARK, ny: 2 });
  ventana('frente', 16.1, 17.2, 1.98, 4.4, 3.4, { vidrio: 0x211d1c, marco: 0x3a2a22, grosor: 0.1 });
  ventana('frente', 17.2, 18.1, 1.98, 4.75, 3.4, { vidrio: 0x2a2523, marco: DARK, ny: 2 });
  caja(16.1, 17.2, 4.4, 4.75, 3.3, 3.4, 'metal', DARK);
  caja(17.08, 17.13, 2.8, 3.4, 3.27, 3.36, 'metal', 0xb09a5a);

  // ---------- Upper floors ----------
  caja(0.4, 33.5, 4.9, 14.9, ZW, 2.7, 'liso', W2);
  caja(0.15, 33.75, 4.9, 14.9, 2.6, ZF, 'liso', W);
  const bandas = [[4.9, 6.35], [7.8, 9.3], [10.75, 12.25]];
  for (const b of bandas) {
    caja(0, X1, b[0], b[1] - 0.05, ZB, ZF, 'liso', W);
    caja(0, X1, b[1] - 0.05, b[1], ZB - 0.04, ZF, 'liso', W2);
  }
  // crown: recessed moulding and tall parapet
  caja(0.1, 33.8, 13.7, 13.95, ZB + 0.2, ZF, 'liso', W2);
  caja(0.04, 33.86, 13.95, 14.08, ZB + 0.08, ZF, 'liso', W);
  caja(0, X1, 14.08, 14.9, ZB, ZF, 'liso', W);
  caja(0, X1, 14.9, 15.4, ZB, ZB + 0.2, 'liso', W);
  caja(0, 0.2, 14.9, 15.4, ZB + 0.2, ZF, 'liso', W);
  caja(X1 - 0.2, X1, 14.9, 15.4, ZB + 0.2, ZF, 'liso', W);
  caja(0, X1, 15.4, 15.45, ZB - 0.04, ZB + 0.22, 'liso', 0xb9bcbf);
  // panel joints
  for (const b of [[4.92, 6.28], [7.82, 9.23], [10.77, 12.18], [14.1, 15.38]])
    for (let x = 1.2; x < 33.6; x += 1.21)
      pano('frente', x, x + 0.018, b[0], b[1], ZB - 0.006, 'liso', JUNTA);

  // continuous ribbon windows: [x0, x1, colour per floor]
  const tramos = [
    [0.45, 3.3, [CORT, CORT, CORT]],
    [3.95, 7.25, [CORT, VID, CORT2]],
    [7.55, 9.7, [VID, VID, CORT2]],
    [9.7, 12.6, [CORT, CORT2, CORT2]],
    [12.6, 15.25, [CORT, VID, CORT]],
    [15.95, 19.8, [CORT, CORT, CORT2]],
    [19.8, 21.6, [CORT, VID, VID]],
    [21.6, 23.85, [VID, CORT, CORT]],
    [24.15, 28.6, [CORT, CORT, VID]],
    [29.3, 30.9, [CORT, CORT2, CORT]],
    [30.9, 33.45, [VID, VID, VID]]
  ];
  const pisos = [[6.35, 7.8], [9.3, 10.75], [12.25, 13.7]];
  pisos.forEach((p, k) => {
    const y0 = p[0], y1 = p[1];
    for (const t of tramos)
      ventana('frente', t[0], t[1], y0, y1, ZW, { vidrio: t[2][k], marco: DARK, grosor: 0.06, saliente: 0.06 });
    // double bronze piers with a narrow sash between them
    for (const c of [3.625, 15.6, 28.95]) {
      caja(c - 0.33, c - 0.17, y0, y1, ZW - 0.14, ZW, 'metal', BRONCE);
      caja(c + 0.17, c + 0.33, y0, y1, ZW - 0.14, ZW, 'metal', BRONCE);
      pano('frente', c - 0.17, c + 0.17, y0, y1, ZW - 0.03, 'vidrio', VID);
    }
    for (const c of [7.4, 24.0])
      caja(c - 0.15, c + 0.15, y0, y1, ZW - 0.12, ZW, 'metal', BRONCE);
    // the glass turns the corner
    pano('izq', ZW + 0.03, 2.6, y0, y1, 0.39, 'vidrio', VID);
    pano('der', ZW + 0.03, 2.6, y0, y1, 33.51, 'vidrio', VID);
    // side windows
    for (const z of [4.6, 8.0]) {
      ventana('izq', z, z + 1.4, y0 + 0.05, y1 - 0.05, 0.15, { vidrio: VID, marco: DARK, nx: 2 });
      ventana('der', z, z + 1.4, y0 + 0.05, y1 - 0.05, 33.75, { vidrio: VID, marco: DARK, nx: 2 });
    }
  });

  // ---------- Entrance porch ----------
  const CX0 = 13.4, CX1 = 19.4;
  caja(CX0, CX1, 4.68, 5.4, -1.45, ZG, 'liso', W);
  caja(CX0 - 0.04, CX1 + 0.04, 5.4, 5.46, -1.48, ZB, 'liso', 0xb9bcbf);
  aviso('frente', 14.1, 18.7, 4.78, 5.32, -1.47, 'SANTA BARBARA II', { fondo: W, tinta: 0x26282b });
  caja(13.5, 13.95, 0, 4.68, -1.1, -0.6, 'liso', W);
  caja(18.85, 19.3, 0, 4.68, -1.1, -0.6, 'liso', W);
  for (const x of [14.8, 16.4, 18.0])
    caja(x - 0.08, x + 0.08, 4.65, 4.68, -0.1, 0.06, 'metal', 0xf4f0e0);

  // marble stairs, the upper flight is narrower
  const N = 11, H = 1.98 / N, D = 3.3 / N;
  for (let i = 0; i < N; i++) {
    const ancho = i < 6;
    const a = ancho ? 13.95 : 15.3, b = ancho ? 18.85 : 18.4;
    const z = -1.3 + i * D;
    caja(a, b, i * H, (i + 1) * H, z, ZG, 'liso', i % 2 ? MARMOL : 0xc4c8c6);
    pano('frente', a, b, (i + 1) * H - 0.03, (i + 1) * H, z - 0.006, 'liso', 0x9a9f9e);
  }
  // flank walls and planter
  caja(13.5, 13.95, 0, 1.2, -0.6, ZG, 'liso', W);
  caja(18.85, 19.3, 0, 1.2, -0.6, ZG, 'liso', W);
  caja(18.4, 18.85, 1.08, 1.98, 0.5, ZG, 'liso', W);
  caja(13.95, 15.3, 1.08, 1.4, 0.7, ZG, 'liso', W);
  caja(14.05, 15.2, 1.4, 1.65, 0.85, 1.95, 'liso', 0x3f5a30);
  caja(14.4, 14.7, 1.65, 1.95, 1.1, 1.4, 'liso', 0xa8434a);

  // wrought-iron handrails following the stairs
  const yr = z => 0.95 + (z + 1.3) * 0.6;
  for (const x of [14.02, 18.78]) {
    cuad([x, yr(-1.25), -1.25], [x, yr(1.95), 1.95], [x, yr(1.95) + 0.07, 1.95], [x, yr(-1.25) + 0.07, -1.25], 'metal', NEGRO);
    cuad([x, yr(-1.25) - 0.75, -1.25], [x, yr(1.95) - 0.75, 1.95], [x, yr(1.95) - 0.7, 1.95], [x, yr(-1.25) - 0.7, -1.25], 'metal', NEGRO);
    for (let i = 0; i <= 10; i++) {
      const z = -1.25 + i * 0.318;
      const piso = Math.min(6, Math.floor((z + 1.3) / D) + 1) * H;
      caja(x - 0.018, x + 0.018, piso - 0.02, yr(z) + 0.03, z - 0.018, z + 0.018, 'metal', NEGRO);
      if (i < 10) {
        const z2 = z + 0.318, m = (z + z2) / 2, ym = yr(m) - 0.35;
        cuad([x, ym - 0.2, m], [x, ym, m + 0.14], [x, ym + 0.2, m], [x, ym, m + 0.1], 'metal', NEGRO);
        cuad([x, ym - 0.2, m], [x, ym, m - 0.14], [x, ym + 0.2, m], [x, ym, m - 0.1], 'metal', NEGRO);
      }
    }
    caja(x - 0.05, x + 0.05, yr(-1.25), yr(-1.25) + 0.14, -1.3, -1.2, 'metal', 0xb8964a);
  }

  // ---------- Rear wing ----------
  const RX0 = 3.7, RX1 = 30.45, RZ = 25.55;
  caja(RX0, RX1, 0, 14.9, ZF, RZ, 'liso', W);
  caja(RX0, RX1, 14.9, 15.4, RZ - 0.2, RZ, 'liso', W);
  caja(RX0, RX0 + 0.2, 14.9, 15.4, ZF, RZ - 0.2, 'liso', W);
  caja(RX1 - 0.2, RX1, 14.9, 15.4, ZF, RZ - 0.2, 'liso', W);
  techo(RX0 + 0.2, RX1 - 0.2, ZF, RZ - 0.2, 14.92, 'concreto', 0x9b9a96);
  techo(0.2, X1 - 0.2, ZB + 0.2, ZF, 14.92, 'concreto', 0xa08a7c);
  for (const y of [3.05, 6.35, 9.3, 12.25]) {
    rejilla(RX0 + 0.6, RX1 - 0.6, y, y + 1.45, 7, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, RZ, { vidrio: i % 2 ? CORT2 : VID, marco: DARK, nx: 2 });
    }, { margenX: 0.35, margenY: 0 });
    for (const z of [13, 17, 21]) {
      ventana('izq', z, z + 2, y, y + 1.4, RX0, { vidrio: VID, marco: DARK, nx: 2 });
      ventana('der', z, z + 2, y, y + 1.4, RX1, { vidrio: VID, marco: DARK, nx: 2 });
    }
  }
  ventana('fondo', 16, 18, 0, 2.3, RZ, { vidrio: VID, marco: DARK, nx: 2 });

  // ---------- Set-back attic with tiled roof ----------
  const AX0 = 1.6, AX1 = 32.2, AZ0 = 4.7, AZ1 = 10.7, ZR = 7.7;
  caja(AX0, AX1, 14.9, 17, AZ0, AZ1, 'liso', 0xd9d6d0);
  rejilla(AX0 + 0.3, AX1 - 0.3, 15.05, 16.8, 11, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, AZ0, { vidrio: i % 3 ? VID : CORT2, marco: MADERA, nx: 2 });
    ventana('fondo', a0, a1, y0 + 0.6, y1, AZ1, { vidrio: VID, marco: MADERA });
  }, { margenX: 0.15, margenY: 0 });
  caja(AX0 - 0.2, AX1 + 0.2, 16.95, 17.08, AZ0 - 0.35, 10.85, 'liso', MADERA);
  inclinado(AX0 - 0.2, AX1 + 0.2, 17.08, AZ0 - 0.35, 18.4, ZR, 'ladrillo', TEJA);
  cuad([AX0 - 0.2, 17.08, 10.85], [AX1 + 0.2, 17.08, 10.85], [AX1 + 0.2, 18.4, ZR], [AX0 - 0.2, 18.4, ZR], 'ladrillo', TEJA);
  for (const x of [AX0 - 0.1, AX1 + 0.1])
    cuad([x, 17.08, AZ0 - 0.35], [x, 18.38, ZR], [x, 17.08, 10.85], [x, 17.08, ZR], 'liso', W);
  caja(AX0 - 0.2, AX1 + 0.2, 18.34, 18.44, ZR - 0.1, ZR + 0.1, 'liso', 0x8d523c);

  // white chimneys
  for (const x of [2.6, 11.6, 24.6]) {
    caja(x, x + 0.95, 14.9, 18.85, 3.9, 4.75, 'liso', W);
    caja(x + 0.12, x + 0.83, 18.85, 19.05, 4.0, 4.65, 'liso', 0x55534f);
    caja(x - 0.08, x + 1.03, 19.05, 19.2, 3.82, 4.83, 'liso', W2);
  }

  // terrace: low glass balustrade on the left
  baranda('frente', 0.6, 15.4, 15.45, ZB + 0.1, { alto: 0.4, color: 0x5a5560, vidrio: 0x8f98a6 });

  // timber pergola on the right
  const PX0 = 16.0, PX1 = 33.2, PZ = 1.5;
  for (const x of [16.0, 20.4, 23.4, 26.4, 29.8, 33.05]) {
    caja(x, x + 0.15, 14.9, 17, PZ, PZ + 0.15, 'liso', MADERA);
  }
  caja(PX0, 20.55, 16.75, 16.95, PZ, PZ + 0.15, 'liso', MADERA);
  caja(23.4, PX1, 16.75, 16.95, PZ, PZ + 0.15, 'liso', MADERA);
  caja(PX0, PX1, 16.0, 16.08, PZ + 0.03, PZ + 0.1, 'liso', MADERA);
  for (let x = PX0; x < 32; x += 1.1) {
    if (x > 20.6 && x < 23.3) continue;
    caja(x, x + 0.1, 16.8, 16.93, PZ + 0.1, AZ0, 'liso', MADERA);
  }
  caja(PX1 - 0.15, PX1, 16.8, 16.93, PZ + 0.1, AZ1 - 5, 'liso', MADERA);
  caja(32.1, PX1, 16.8, 16.93, AZ0, AZ0 + 0.15, 'liso', MADERA);
  // small gable in the middle of the pergola
  for (const z of [PZ, PZ + 1.5, AZ0 - 0.4]) {
    cuad([20.4, 16.75, z], [21.97, 17.75, z], [21.97, 17.95, z], [20.4, 16.95, z], 'liso', MADERA);
    cuad([23.55, 16.75, z], [21.97, 17.75, z], [21.97, 17.95, z], [23.55, 16.95, z], 'liso', MADERA);
  }
  caja(21.91, 22.03, 17.75, 17.93, PZ, 6.2, 'liso', MADERA);
  caja(20.4, 20.52, 16.8, 16.95, PZ, AZ0, 'liso', MADERA);
  caja(23.43, 23.55, 16.8, 16.95, PZ, AZ0, 'liso', MADERA);
  baranda('frente', PX0, 33.6, 15.45, ZB + 0.1, { alto: 0.55, color: 0x8a8f94, vidrio: 0xa9b6bd });
  // terrace planting behind the parapet
  for (const p of [[16.3, 1.6], [18.4, 1.2], [21.4, 1.1], [31.2, 1.4]])
    caja(p[0], p[0] + p[1], 14.9, 15.8, 1.75, 2.3, 'liso', 0x4c6638);
}

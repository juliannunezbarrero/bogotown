export const medidas = { ancho: 9.1, fondo: 24.4, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e5e2, CR = 0xd9cfb0, MAD = 0x7a4a32, PUE = 0x9a6238, NEG = 0x24242a;
  const TEJ = 0xb5835f, TEJ2 = 0xa06f4e, LAD = 0x9c5a44, VID = 0x55626a, CORT = 0xb9bdb8;
  const X0 = 0.02, X1 = 9.0, F = 4.5, B = 12.9, ZR = 8.7, YR = 6.75;

  // ---------- massing ----------
  caja(X0, X1, 0, 5.2, F, B, 'liso', BL);
  caja(X0, 4.05, 0, 4.7, B, 24.2, 'liso', BL);
  // rear wing parapet and flat roof
  techo(X0, 4.05, B, 24.2, 4.71, 'concreto', 0x9b8f84);
  caja(X0, 0.17, 4.7, 4.95, B, 24.2, 'liso', BL);
  caja(3.9, 4.05, 4.7, 4.95, B, 24.2, 'liso', BL);
  caja(0.17, 3.9, 4.7, 4.95, 24.05, 24.2, 'liso', BL);

  // ---------- tiled gable roof ----------
  const ze = 3.68, zb = 13.12, ye = 5.32;
  inclinado(X0, X1, ye, ze, YR, ZR, 'liso', TEJ);
  inclinado(X0, X1, YR, ZR, ye, zb, 'liso', TEJ);
  for (const x of [X0, X1]) {
    cuad([x, 5.1, ze], [x, 5.1, ZR], [x, YR, ZR], [x, ye, ze], 'liso', BL);
    cuad([x, 5.1, ZR], [x, 5.1, zb], [x, ye, zb], [x, YR, ZR], 'liso', BL);
  }
  const n = 38, paso = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso, m = a + paso * 0.4, b = a + paso * 0.8, h = 0.08;
    cuad([a, ye, ze], [m, ye + h, ze], [m, YR + h, ZR], [a, YR, ZR], 'liso', TEJ);
    cuad([m, ye + h, ze], [b, ye, ze], [b, YR, ZR], [m, YR + h, ZR], 'liso', TEJ2);
    cuad([a, YR, ZR], [m, YR + h, ZR], [m, ye + h, zb], [a, ye, zb], 'liso', TEJ);
    cuad([m, YR + h, ZR], [b, YR, ZR], [b, ye, zb], [m, ye + h, zb], 'liso', TEJ2);
    caja(a, b, ye - 0.04, ye + 0.05, ze - 0.03, ze + 0.05, 'liso', TEJ2);
  }
  caja(X0, X1, YR - 0.05, YR + 0.15, ZR - 0.13, ZR + 0.13, 'liso', TEJ2);
  // eaves: white fascia and timber soffit
  caja(X0, X1, 5.1, 5.31, ze, ze + 0.1, 'liso', 0xdededb);
  caja(X0, X1, 5.06, 5.14, ze + 0.1, F + 0.02, 'liso', 0x6b4230);
  for (let i = 0; i <= 12; i++) {
    const x = 0.08 + i * 0.72;
    caja(x, x + 0.08, 5.0, 5.07, ze + 0.12, F + 0.02, 'liso', 0x573424);
  }
  caja(X0, X1, 5.06, 5.31, B - 0.02, zb, 'liso', 0xdededb);

  // ---------- main facade, upper floor ----------
  const ventanal = (a, b) => {
    const s = (b - a) * 0.28;
    ventana('frente', a, a + s, 3.55, 4.75, F, { vidrio: VID, marco: MAD, grosor: 0.09, saliente: 0.08, nx: 2, ny: 3 });
    ventana('frente', a + s, b - s, 3.55, 4.75, F, { vidrio: CORT, marco: MAD, grosor: 0.08, saliente: 0.07 });
    ventana('frente', b - s, b, 3.55, 4.75, F, { vidrio: VID, marco: MAD, grosor: 0.09, saliente: 0.08, nx: 2, ny: 3 });
    caja(a - 0.08, b + 0.08, 3.45, 3.56, F - 0.16, F + 0.02, 'liso', 0x8f5a42);
  };
  ventanal(0.3, 3.0);
  ventanal(5.0, 7.9);

  // projecting cream band between storeys
  caja(0.25, X1, 2.8, 3.16, F - 0.4, F + 0.02, 'liso', CR);
  caja(0.2, X1, 3.16, 3.23, F - 0.46, F + 0.02, 'liso', 0xe6dfc8);
  caja(0.25, X1, 2.72, 2.8, F - 0.32, F + 0.02, 'liso', 0x6b4230);

  // ---------- main facade, ground floor ----------
  ventana('frente', 0.3, 1.9, 0.5, 2.6, F, { vidrio: 0x30383c, marco: MAD, nx: 3, ny: 2 });
  // carved double timber door
  caja(2.05, 3.55, 0, 2.62, F - 0.08, F + 0.02, 'liso', MAD);
  for (let k = 0; k < 2; k++) {
    const a = 2.14 + k * 0.67;
    caja(a, a + 0.65, 0.05, 2.52, F - 0.11, F - 0.07, 'liso', PUE);
    rejilla(a + 0.06, a + 0.59, 0.15, 2.45, 2, 5, (p, q, r, s) => {
      caja(p, q, r, s, F - 0.14, F - 0.1, 'liso', 0xa96e40);
    }, { margenX: 0.03, margenY: 0.04 });
  }
  caja(2.72, 2.76, 1.0, 1.25, F - 0.18, F - 0.1, 'metal', 0xb09a5c);
  caja(2.68, 2.72, 1.0, 1.25, F - 0.2, F - 0.1, 'metal', 0xb09a5c);
  caja(1.95, 3.65, 0, 0.12, F - 0.5, F, 'liso', LAD);
  // white pier
  caja(3.68, 4.0, 0, 2.74, F - 0.3, F + 0.02, 'liso', BL);
  // large dark window behind the garden
  ventana('frente', 4.12, 6.2, 0.35, 2.6, F, { vidrio: 0x2d363a, marco: 0x3a2c26, nx: 4, ny: 2 });
  // white garage door
  caja(6.45, 8.8, 0, 2.55, F - 0.06, F + 0.02, 'liso', MAD);
  for (let j = 0; j < 8; j++) {
    caja(6.53, 8.72, 0.03 + j * 0.305, 0.31 + j * 0.305, F - 0.1, F - 0.05, 'liso', 0xe9e9e6);
  }

  // ---------- front yard and enclosure ----------
  caja(X0, X1, 0, 0.04, 0.14, F, 'liso', 0xa8705c);
  caja(X0, 0.17, 0, 2.1, 0.7, F + 0.02, 'liso', BL);
  caja(8.85, X1, 0, 2.1, 0.5, F + 0.02, 'liso', CR);
  // brick pillar on the left
  caja(X0, 0.65, 0, 2.35, 0.14, 0.72, 'ladrillo', LAD);
  caja(X0, 0.7, 2.35, 2.43, 0.12, 0.77, 'liso', 0x5a4a44);
  // cream pillars
  for (const [a, b] of [[4.75, 5.1], [8.65, 9.0]]) {
    caja(a, b, 0, 2.35, 0.14, 0.5, 'liso', CR);
    caja(a - (a < 8 ? 0.05 : 0.05), Math.min(b + 0.05, 9.0), 2.35, 2.45, 0.12, 0.55, 'liso', 0xe6dfc8);
  }
  const zf = 0.3;
  const reja = (a, b, base) => {
    if (base > 0.1) caja(a, b, 0, base, zf - 0.09, zf + 0.09, 'liso', CR);
    for (const y of [base, 1.0, 1.25, 1.95, 2.2]) caja(a, b, y, y + 0.045, zf - 0.025, zf + 0.025, 'metal', NEG);
    const k = Math.round((b - a) / 0.13);
    for (let i = 0; i <= k; i++) {
      const x = a + (b - a - 0.025) * i / k;
      caja(x, x + 0.025, base, 2.38, zf - 0.012, zf + 0.012, 'metal', NEG);
    }
    // scroll-work bands, simplified to crossed bars
    const m = Math.round((b - a) / 0.26), w = (b - a) / m;
    for (const y of [1.03, 1.98]) for (let i = 0; i < m; i++) {
      const p = a + i * w, q = p + w, t = 0.035, z = zf - 0.03;
      cuad([p, y, z], [p + t, y, z], [q, y + 0.23, z], [q - t, y + 0.23, z], 'metal', NEG);
      cuad([q - t, y, z], [q, y, z], [p + t, y + 0.23, z], [p, y + 0.23, z], 'metal', NEG);
    }
  };
  reja(0.65, 4.75, 0.35);
  reja(5.1, 8.65, 0.04);
  // gate stiles
  for (const x of [5.1, 6.84, 8.57]) caja(x, x + 0.08, 0, 2.4, zf - 0.04, zf + 0.04, 'metal', NEG);
  // electric fence
  for (const x of [0.4, 2.6, 4.92, 6.86, 8.8]) caja(x, x + 0.03, 2.2, 3.1, zf - 0.015, zf + 0.015, 'metal', NEG);
  for (let j = 0; j < 4; j++) caja(0.4, 8.83, 2.6 + j * 0.15, 2.61 + j * 0.15, zf - 0.006, zf + 0.006, 'metal', 0x55555a);

  // ---------- back and courtyard side (inferred) ----------
  ventana('fondo', 4.8, 6.4, 3.4, 4.6, B, { vidrio: VID, marco: MAD, nx: 2 });
  ventana('fondo', 7.0, 8.5, 3.4, 4.6, B, { vidrio: VID, marco: MAD, nx: 2 });
  ventana('fondo', 4.8, 8.3, 0.1, 2.4, B, { vidrio: VID, marco: MAD, nx: 4 });
  for (let i = 0; i < 3; i++) {
    const z = 14.4 + i * 3.2;
    ventana('der', z, z + 1.6, 3.2, 4.3, 4.05, { vidrio: VID, marco: MAD, nx: 2 });
    ventana('der', z, z + 1.6, 0.9, 2.2, 4.05, { vidrio: VID, marco: MAD, nx: 2 });
  }
  ventana('fondo', 1.2, 2.9, 3.2, 4.3, 24.2, { vidrio: VID, marco: MAD, nx: 2 });
  ventana('fondo', 1.2, 2.9, 0.9, 2.2, 24.2, { vidrio: VID, marco: MAD, nx: 2 });
}

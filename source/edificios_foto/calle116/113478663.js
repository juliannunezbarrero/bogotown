export const medidas = { ancho: 10, fondo: 22.6, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, NEGRO = 0x1d1f24, GRIS = 0xa9a7a1, AZUL = 0x3563c4;
  const X0 = 2.9, X1 = 10, ZR = 11, YR = 7.2, YE = 2.9, ZB = 22.2, YB = 4.7;
  const yFrente = z => YE + (YR - YE) * z / ZR;
  const yFondo = z => YR + (YB - YR) * (z - ZR) / (ZB - ZR);

  // corrugated sheet roof: zigzag profile, laid in overlapping rows
  function teja(x0, x1, ya, za, yb, zb, filas, paso, colores, alto) {
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let f = 0; f < filas; f++) {
      const t0 = f / filas, t1 = (f + 1) / filas;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      const y0 = ya + (yb - ya) * t0 + 0.035, y1 = ya + (yb - ya) * t1;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        const c = colores[(Math.floor(i / 3) * 5 + f * 3) % colores.length];
        cuad([a, y0, z0], [m, y0 + alto, z0], [m, y1 + alto, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + alto, z0], [b, y0, z0], [b, y1, z1], [m, y1 + alto, z1], 'liso', c);
      }
    }
  }

  // diamond lattice in front of a pane
  function rombos(a0, a1, y0, y1, nx, ny, p, color) {
    rejilla(a0, a1, y0, y1, nx, ny, (a, b, c, d) => {
      const mx = (a + b) / 2, my = (c + d) / 2;
      cuad([mx, c, p], [b, my, p], [mx, d, p], [a, my, p], 'liso', color);
    });
  }

  // ---------- main body ----------
  caja(X0, X1, 0, 2.8, 0.15, ZB, 'liso', BLANCO);
  for (const x of [X0, X1]) {
    cuad([x, 2.8, 0.15], [x, 2.8, ZR], [x, YR, ZR], [x, yFrente(0.15), 0.15], 'liso', BLANCO);
    cuad([x, 2.8, ZR], [x, 2.8, ZB], [x, YB, ZB], [x, YR, ZR], 'liso', BLANCO);
  }
  pano('fondo', X0, X1, 2.8, YB, ZB, 'liso', BLANCO);

  // ---------- ground floor front ----------
  caja(X0, 3.25, 0, 2.8, 0, 0.15, 'liso', BLANCO);
  caja(9.7, X1, 0, 2.8, 0, 0.15, 'liso', BLANCO);
  caja(3.25, 9.7, 2.42, 2.8, 0, 0.15, 'liso', BLANCO);
  caja(3.25, 9.7, 0, 0.8, 0.05, 0.15, 'ladrillo', 0x2a2c35);
  caja(3.25, 9.7, 0.78, 0.86, 0, 0.15, 'liso', NEGRO);
  for (let k = 1; k < 5; k++) pano('frente', 3.25, 9.7, k * 0.15, k * 0.15 + 0.015, 0.04, 'liso', 0x15161b);
  ventana('frente', 3.25, 9.7, 0.86, 2.42, 0.15, { vidrio: 0x39434a, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: 7, ny: 1 });
  rombos(3.35, 4.12, 0.95, 2.34, 4, 7, 0.1, 0x74583f);
  aviso('frente', 3.36, 4.1, 1.5, 2.02, 0.06, 'SE VENDE', { fondo: 0xf0eeea, tinta: 0xc03028 });
  // downpipes
  caja(2.92, 3.02, 0, 2.8, -0.09, 0, 'metal', NEGRO);
  caja(9.86, 9.95, 0, 2.8, -0.09, 0, 'metal', NEGRO);

  // eave
  const yAl = yFrente(-0.35);
  caja(X0, X1, yAl - 0.12, yAl - 0.02, -0.35, -0.27, 'metal', 0x33353a);
  inclinado(X0, X1, yAl - 0.04, -0.35, yFrente(0.15) - 0.04, 0.15, 'liso', 0x77756f);
  caja(X0, X1, 2.68, 2.8, -0.28, 0.15, 'liso', 0xd2d1cc);

  // ---------- main roof ----------
  const claros = [0xb4b3ae, 0xa9a8a3, 0xbcbcb8, 0xafada6, 0xa39f97];
  teja(X0, X1, yAl, -0.35, YR, ZR, 6, 0.3, claros, 0.06);
  teja(X0, X1, YB - 0.05, 22.4, YR, ZR, 5, 0.42, [0xa19d94, 0x98948b, 0xaaa69d], 0.06);
  // ridge
  const nc = 14, wc = (X1 - X0) / nc;
  for (let i = 0; i < nc; i++) {
    caja(X0 + i * wc, X0 + (i + 1) * wc - 0.04, YR - 0.05, YR + 0.13, ZR - 0.17, ZR + 0.17, 'liso', i % 2 ? 0xa5a39c : 0xb3b1aa);
  }
  // sheet joints on the upper slope
  for (let k = 1; k < 6; k++) {
    const z = -0.35 + (ZR + 0.35) * k / 6, y = yFrente(z);
    inclinado(X0, X1, y + 0.07, z - 0.04, y + 0.1, z + 0.03, 'liso', 0x85837d);
  }
  // edge flashings
  for (const x of [X0, X1 - 0.12]) {
    inclinado(x, x + 0.12, yAl + 0.11, -0.35, YR + 0.11, ZR, 'liso', 0xcfcec9);
  }

  // ---------- dormer ----------
  const DX = 5.7, DZ = 3.6;
  caja(DX, X1, 4.15, 5.56, DZ, 6.6, 'liso', 0xeeeeea);
  ventana('frente', 6.1, 7.95, 4.46, 5.4, DZ, { vidrio: 0x2b3136, marco: 0x24262a, grosor: 0.06, nx: 3, ny: 1 });
  rombos(6.17, 7.88, 4.52, 5.34, 9, 5, DZ - 0.05, 0xb9b8b2);
  aviso('frente', 6.62, 7.5, 4.62, 5.26, DZ - 0.09, 'SE VENDE', { fondo: 0xf2f0ec, tinta: 0xc03028 });
  caja(DX - 0.35, X1, 5.46, 5.56, 3.28, DZ + 0.02, 'liso', 0xd8d7d2);
  teja(DX - 0.35, X1, 5.55, 3.25, 6.12, 8.1, 2, 0.3, [0xaaa8a1, 0x9f9c94, 0xb3b1aa], 0.06);
  cuad([DX - 0.35, 5.54, 3.28], [DX, 5.54, 3.28], [DX, 5.98, 7.2], [DX - 0.35, 5.98, 7.2], 'liso', 0xc4c3be);
  // flashing at the dormer foot
  caja(DX, X1, 4.28, 4.42, DZ - 0.05, DZ, 'liso', 0xb9b8b3);
  // satellite dish on the dormer corner
  caja(5.42, 5.48, 4.2, 4.95, 3.7, 3.76, 'metal', 0x777777);
  caja(5.42, DX, 4.8, 4.85, 3.7, 3.75, 'metal', 0x777777);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4, m = (a + b) / 2;
    const q = t => [5.42 + 0.27 * Math.cos(t), 4.9 + 0.27 * Math.sin(t), 3.6];
    cuad([5.42, 4.9, 3.72], q(a), q(m), q(b), 'liso', 0xc6c6c2);
  }

  // thin posts at both ends of the eave
  caja(3.0, 3.05, 2.7, 4.2, -0.2, -0.15, 'metal', 0x2b2b2d);
  caja(9.88, 9.93, 2.7, 4.2, -0.2, -0.15, 'metal', 0x2b2b2d);

  // ---------- left side: black gate and blue roof ----------
  caja(0, X0, 0, 2.5, 6.85, ZR, 'liso', 0xd9d9d5);
  caja(0.05, 2.85, 0, 2.35, 6.77, 6.85, 'metal', NEGRO);
  for (let i = 0; i <= 10; i++) {
    const x = 0.08 + i * 0.27;
    caja(x, x + 0.03, 0.05, 2.3, 6.74, 6.77, 'metal', 0x30333a);
  }
  caja(0, X0, 2.35, 2.55, 6.74, 6.87, 'liso', 0xe0e0dc);
  cuad([0, 2.5, 6.85], [0, 2.5, ZR], [0, 3.75, ZR], [0, 2.55, 6.85], 'liso', BLANCO);
  teja(0, X0, 2.56, 6.73, 3.75, ZR, 2, 0.26, [AZUL, 0x2f5ab6, 0x3d6bcd], 0.05);
  // small side windows above the blue roof
  ventana('izq', 7.4, 7.95, 4.0, 4.85, X0, { vidrio: 0x2a3036, marco: 0x33363a, nx: 1, ny: 1 });
  ventana('izq', 9.0, 9.65, 4.2, 5.2, X0, { vidrio: 0x2a3036, marco: 0x33363a, nx: 1, ny: 2 });

  // ---------- rear left low volume ----------
  caja(0, X0, 0, 3.85, ZR, ZB, 'liso', 0xdcdcd7);
  techo(0.12, X0, ZR + 0.12, ZB - 0.12, 3.87, 'concreto', GRIS);
  caja(0, 0.12, 3.85, 4.05, ZR, ZB, 'liso', BLANCO);
  caja(0, X0, 3.85, 4.05, ZR, ZR + 0.12, 'liso', BLANCO);
  caja(0, X0, 3.85, 4.05, ZB - 0.12, ZB, 'liso', BLANCO);

  // ---------- back ----------
  const op = { vidrio: 0x46535b, marco: 0xe9e9e6, nx: 3, ny: 1 };
  ventana('fondo', 3.6, 5.6, 3.2, 4.3, ZB, op);
  ventana('fondo', 7.0, 9.0, 3.2, 4.3, ZB, op);
  ventana('fondo', 3.6, 6.4, 0.2, 2.3, ZB, { vidrio: 0x46535b, marco: 0x33363a, nx: 4, ny: 1 });
  ventana('fondo', 7.4, 9.0, 1.0, 2.2, ZB, op);
  caja(0.9, 1.8, 0, 2.1, ZB, ZB + 0.05, 'metal', 0x5a5d60);
}

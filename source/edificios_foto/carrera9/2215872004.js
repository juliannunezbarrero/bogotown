export const medidas = { ancho: 26.5, fondo: 19.4, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PARED = 0xd3d5d9, BLANCO = 0xe6e8ea, TEJA = 0xd9dcde, JUNTA = 0xb4b9bd;
  const ZOCALO = 0x9b9d9f, VIDRIO = 0x4d5960, MARCO = 0xeceeef, PUERTA = 0x8d959b;

  // Walls of the street pavilion
  const wx0 = 2.6, wx1 = 21.9, wz0 = 4.4, wz1 = 10.8;
  // Eaves
  const ex0 = 0.6, ex1 = 23.9, ez0 = 2.6, ez1 = 12.6;
  const yb = 3.1, ye = 3.55, yr = 5.85;
  const run = (ez1 - ez0) / 2, zr = (ez0 + ez1) / 2, m = (yr - ye) / run;
  const rx0 = ex0 + run, rx1 = ex1 - run;

  // Main volume and plinth
  caja(wx0, wx1, 0, yb + 0.05, wz0, wz1, 'liso', PARED);
  caja(wx0 - 0.05, wx1 + 0.05, 0, 0.22, wz0 - 0.05, wz1 + 0.05, 'concreto', ZOCALO);
  // White band under the soffit
  caja(wx0 - 0.04, wx1 + 0.04, 2.92, yb + 0.02, wz0 - 0.04, wz1 + 0.04, 'liso', BLANCO);

  // Eaves: soffit, fascia and gutter
  caja(ex0, ex1, yb, ye - 0.01, ez0, ez1, 'liso', BLANCO);
  cuad([ex0, yb - 0.01, ez0], [ex1, yb - 0.01, ez0], [ex1, yb - 0.01, ez1], [ex0, yb - 0.01, ez1], 'liso', 0xc3c6c9);
  const g = 0.09;
  caja(ex0 - g, ex1 + g, ye - 0.17, ye, ez0 - g, ez0, 'metal', BLANCO);
  caja(ex0 - g, ex1 + g, ye - 0.17, ye, ez1, ez1 + g, 'metal', BLANCO);
  caja(ex0 - g, ex0, ye - 0.17, ye, ez0, ez1, 'metal', BLANCO);
  caja(ex1, ex1 + g, ye - 0.17, ye, ez0, ez1, 'metal', BLANCO);

  // Hipped roof
  const A = [ex0, ye, ez0], B = [ex1, ye, ez0], C = [ex1, ye, ez1], D = [ex0, ye, ez1];
  const R0 = [rx0, yr, zr], R1 = [rx1, yr, zr];
  const medio = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2];
  cuad(A, B, R1, R0, 'liso', TEJA);
  cuad(C, D, R0, R1, 'liso', TEJA);
  cuad(D, A, R0, medio(R0, D), 'liso', TEJA);
  cuad(B, C, R1, medio(R1, B), 'liso', TEJA);

  // Standing seams
  const h = 0.06, w = 0.025;
  const nF = 38;
  for (let i = 1; i < nF; i++) {
    const x = ex0 + (ex1 - ex0) * i / nF;
    const r = Math.min(x - ex0, ex1 - x, run);
    const y1 = ye + r * m;
    for (const s of [1, -1]) {
      const za = s > 0 ? ez0 : ez1, zb = za + s * r;
      cuad([x, ye, za], [x, y1, zb], [x, y1 + h, zb], [x, ye + h, za], 'liso', JUNTA);
      cuad([x - w, ye + h, za], [x + w, ye + h, za], [x + w, y1 + h, zb], [x - w, y1 + h, zb], 'liso', BLANCO);
    }
  }
  const nL = 16;
  for (let i = 1; i < nL; i++) {
    const z = ez0 + (ez1 - ez0) * i / nL;
    const r = Math.min(z - ez0, ez1 - z);
    const y1 = ye + r * m;
    for (const s of [1, -1]) {
      const xa = s > 0 ? ex0 : ex1, xb = xa + s * r;
      cuad([xa, ye, z], [xb, y1, z], [xb, y1 + h, z], [xa, ye + h, z], 'liso', JUNTA);
      cuad([xa, ye + h, z - w], [xa, ye + h, z + w], [xb, y1 + h, z + w], [xb, y1 + h, z - w], 'liso', BLANCO);
    }
  }

  // Ridge cap and hip flashings
  caja(rx0 - 0.1, rx1 + 0.1, yr - 0.06, yr + 0.1, zr - 0.13, zr + 0.13, 'metal', BLANCO);
  const lima = (e, r, sx, sz) => {
    const t = 0.13, u = 0.08;
    const e0 = [e[0], e[1] + u, e[2]], r0 = [r[0], r[1] + u, r[2]];
    cuad(e0, r0, [r[0] + sx * t, r[1] + 0.02, r[2]], [e[0] + sx * t, e[1] + 0.02, e[2]], 'metal', BLANCO);
    cuad(e0, r0, [r[0], r[1] + 0.02, r[2] + sz * t], [e[0], e[1] + 0.02, e[2] + sz * t], 'metal', BLANCO);
  };
  lima(A, R0, 1, 1);
  lima(B, R1, -1, 1);
  lima(C, R1, -1, -1);
  lima(D, R0, 1, -1);

  // Beam ends carrying the eaves
  for (const x of [2.72, 11.1, 17.1, 21.78]) {
    caja(x - 0.12, x + 0.12, yb - 0.26, yb + 0.02, ez0 + 0.25, wz0 + 0.02, 'liso', BLANCO);
  }
  for (const z of [4.52, 7.6, 10.68]) {
    caja(ex0 + 0.25, wx0 + 0.02, yb - 0.26, yb + 0.02, z - 0.12, z + 0.12, 'liso', BLANCO);
    caja(wx1 - 0.02, ex1 - 0.25, yb - 0.26, yb + 0.02, z - 0.12, z + 0.12, 'liso', BLANCO);
  }

  // Rear wing (inferred from the cadastre): lower, hidden from the street
  const bx0 = 3.2, bx1 = 21.3, bz1 = 18.4;
  const fx0 = 1.6, fx1 = 22.9, fz1 = 19.2, fb = 2.85, fe = 3.1, ft = 3.5;
  caja(bx0, bx1, 0, fb + 0.05, wz1 - 0.1, bz1, 'liso', PARED);
  caja(bx0 - 0.05, bx1 + 0.05, 0, 0.22, wz1, bz1 + 0.05, 'concreto', ZOCALO);
  caja(fx0, fx1, fb, fe, wz1 + 0.1, fz1, 'liso', BLANCO);
  caja(fx0, fx1, fe - 0.17, fe + 0.02, fz1, fz1 + 0.09, 'metal', BLANCO);
  // Lean-to roof rising to the pavilion's rear fascia
  inclinado(fx0, fx1, ft, ez1, fe + 0.01, fz1, 'liso', TEJA);
  for (const x of [fx0, fx1]) {
    cuad([x, fe - 0.02, ez1], [x, fe - 0.02, fz1], [x, fe + 0.01, fz1], [x, ft, ez1], 'liso', BLANCO);
  }
  const nB = 34;
  for (let i = 0; i <= nB; i++) {
    const x = fx0 + w + (fx1 - fx0 - 2 * w) * i / nB;
    cuad([x, ft, ez1], [x, fe + 0.01, fz1], [x, fe + 0.01 + h, fz1], [x, ft + h, ez1], 'liso', JUNTA);
    cuad([x - w, ft + h, ez1], [x + w, ft + h, ez1], [x + w, fe + 0.01 + h, fz1], [x - w, fe + 0.01 + h, fz1], 'liso', BLANCO);
  }
  for (const x of [3.32, 9.2, 15.3, 21.18]) {
    caja(x - 0.12, x + 0.12, fb - 0.2, fb + 0.02, bz1 - 0.02, fz1 - 0.15, 'liso', BLANCO);
  }

  // Covered link at the rear right corner, following the lot outline
  caja(21.5, 26.35, 2.67, 2.87, 18.5, 19.3, 'metal', BLANCO);
  for (const x of [24.0, 26.15]) {
    for (const z of [18.62, 19.18]) {
      caja(x - 0.06, x + 0.06, 0, 2.69, z - 0.06, z + 0.06, 'metal', BLANCO);
    }
  }

  // Windows with sills
  const vent = (cara, a0, a1, p, nx, y0 = 1.42, y1 = 2.8) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.06, nx, ny: 1 });
    const s = 0.1, b0 = a0 - 0.08, b1 = a1 + 0.08, q0 = y0 - 0.1;
    if (cara === 'frente') caja(b0, b1, q0, y0, p - s, p + 0.02, 'liso', BLANCO);
    else if (cara === 'fondo') caja(b0, b1, q0, y0, p - 0.02, p + s, 'liso', BLANCO);
    else if (cara === 'izq') caja(p - s, p + 0.02, q0, y0, b0, b1, 'liso', BLANCO);
    else caja(p - 0.02, p + s, q0, y0, b0, b1, 'liso', BLANCO);
  };

  // Main facade: wide, central pair, wide
  vent('frente', 3.1, 6.1, wz0, 4);
  vent('frente', 9.1, 11.3, wz0, 3);
  vent('frente', 11.9, 14.2, wz0, 3);
  vent('frente', 17.7, 21.0, wz0, 4);

  // Right side
  vent('der', 4.9, 8.7, wx1, 5);
  vent('der', 13.4, 16.6, bx1, 4, 1.3, 2.55);

  // Left side: window and service door
  vent('izq', 4.95, 7.4, wx0, 3);
  caja(wx0 - 0.06, wx0 + 0.02, 0, 2.35, 8.7, 9.8, 'liso', MARCO);
  pano('izq', 8.78, 9.72, 0.05, 2.27, wx0 - 0.07, 'metal', PUERTA);
  vent('izq', 13.4, 16.6, bx0, 4, 1.3, 2.55);

  // Back (inferred): matching windows and a glazed double entrance
  vent('fondo', 3.8, 6.6, bz1, 4, 1.3, 2.55);
  vent('fondo', 7.8, 10.2, bz1, 3, 1.3, 2.55);
  vent('fondo', 14.2, 16.5, bz1, 3, 1.3, 2.55);
  vent('fondo', 17.9, 20.7, bz1, 4, 1.3, 2.55);
  ventana('fondo', 11.2, 13.2, 0.23, 2.55, bz1 + 0.05, { vidrio: VIDRIO, marco: MARCO, grosor: 0.09, saliente: 0.06, nx: 2, ny: 1 });
}

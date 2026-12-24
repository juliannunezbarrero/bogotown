export const medidas = { ancho: 21, fondo: 32.6, alto: 37.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIZ = 0x646b73, PIZ2 = 0x4a5057, MARCO = 0xacaeb0, OSC = 0x25282c;
  const VID = 0x2f4258, VID2 = 0x26364a, MONT = 0x3a4048, BLA = 0xd3d5d7, PIEDRA = 0xaaa79f;
  const P = 6.1, B = 3.6, H = 3.05, T = 34.1, TOP = 37.3;

  // ---------- Main volumes ----------
  caja(4.2, 20, 0, B, 0.4, 15.5, 'concreto', PIEDRA);
  caja(4, 20.4, B, T, 0, 12, 'liso', PIZ);
  caja(20, 20.4, 0, B, 0, 12, 'liso', PIZ);
  caja(4, 19.7, B, T, 12, 15.5, 'liso', PIZ2);
  caja(4, 19.5, 0, 7, 15.5, 32.45, 'concreto', 0x77736c);
  caja(4, 20.5, 7, 31.4, 15.5, 22, 'liso', PIZ);
  caja(4, 20.5, 7, 25.3, 22, 32.45, 'liso', PIZ);
  caja(4, 11, 25.3, 28.3, 22, 32.45, 'liso', BLA);

  // Stone courses of the plinth
  for (let y = 0.4; y < 3.5; y += 0.4) {
    pano('frente', 4.2, 20, y, y + 0.05, 0.39, 'liso', 0x7d7a74);
  }
  // Slate courses on the right-hand wall
  for (let y = 1.2; y < 37; y += 1.2) {
    pano('der', 0, 12, y, y + 0.04, 20.41, 'liso', 0x535a62);
  }

  // ---------- Front: five framed double-storey glass boxes ----------
  const X0 = 4.1, X1 = 19.9, G = 0.36;
  for (let i = 0; i < 5; i++) {
    const y0 = B + i * P + 0.05, y1 = y0 + 5.65;
    caja(X0, X1, y0, y0 + G, -0.55, 0, 'metal', MARCO);
    caja(X0, X1, y1 - G, y1, -0.55, 0, 'metal', MARCO);
    caja(X0, X0 + G, y0 + G, y1 - G, -0.55, 0, 'metal', MARCO);
    caja(X1 - G, X1, y0 + G, y1 - G, -0.55, 0, 'metal', MARCO);
    pano('frente', X0, X1, y1, y1 + 0.45, -0.02, 'liso', OSC);
    const a = X0 + G, b = X1 - G, c = y0 + G, d = y1 - G, h = d - c, w = (b - a) / 6;
    pano('frente', a, b, c, d, -0.06, 'vidrio', i === 0 ? VID2 : VID);
    pano('frente', a, b, c + h * 0.45, c + h * 0.54, -0.08, 'vidrio', 0x1d2733);
    for (const f of [0.17, 0.45, 0.54, 0.71]) {
      caja(a, b, c + h * f - 0.035, c + h * f + 0.035, -0.18, -0.05, 'metal', MONT);
    }
    for (let k = 0; k < 6; k++) {
      if (k > 0) caja(a + k * w - 0.045, a + k * w + 0.045, c, d, -0.22, -0.05, 'metal', MONT);
      caja(a + (k + 0.24) * w - 0.025, a + (k + 0.24) * w + 0.025, c, d, -0.17, -0.05, 'metal', MONT);
    }
  }

  // ---------- Roof terrace and open crown ----------
  techo(4, 20.4, 0, 15.5, T + 0.01, 'concreto', 0x7b7b78);
  caja(20.05, 20.4, T, TOP, 0, 12, 'liso', PIZ);
  caja(4, 4.35, T, TOP, 0, 12, 'liso', PIZ);
  caja(4.35, 20.05, 36.65, TOP, 0, 0.5, 'metal', 0x747a80);
  caja(4.35, 20.05, 36.8, 37.2, 3.4, 12, 'liso', 0x5b5f63);
  caja(6.5, 17.5, T, 36.8, 4.5, 11.8, 'liso', PIZ2);
  rejilla(6.7, 17.3, T + 0.15, 36.6, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 4.5, { vidrio: VID, marco: MONT });
  }, { margenX: 0.05, margenY: 0 });
  for (let k = 1; k < 5; k++) {
    const x = 4.35 + k * 3.14;
    caja(x - 0.09, x + 0.09, T, 36.65, 0.15, 0.35, 'metal', 0x666c72);
    caja(x - 0.09, x + 0.09, 36.85, 37.15, 0.5, 3.4, 'metal', 0x666c72);
  }
  baranda('frente', 4.35, 20.05, T, 0.12, { alto: 1.0, color: MONT, vidrio: 0x61788a });
  caja(9, 14, T, 36.2, 12.3, 15.2, 'concreto', 0x85878a);

  // ---------- Right side: recessed vertical glass strip ----------
  pano('der', 12.1, 15.4, 3.6, 33.8, 19.73, 'vidrio', VID);
  for (let k = 0; k <= 10; k++) {
    const y = B + k * H;
    caja(19.7, 19.82, y - 0.06, y + 0.06, 12, 15.5, 'metal', MONT);
    if (k < 10) caja(19.7, 19.79, y + 0.92, y + 0.97, 12, 15.5, 'metal', MONT);
  }
  for (const z of [13.1, 14.3]) caja(19.7, 19.82, B, T, z - 0.035, z + 0.035, 'metal', MONT);
  ventana('der', 12.2, 15.3, 0.1, 3.2, 20, { vidrio: VID2, marco: OSC, nx: 3 });

  // ---------- Right side: rear framed glass boxes ----------
  function cajaDer(z0, z1, y0, y1, n) {
    const g = 0.34;
    caja(20.5, 21, y0, y0 + g, z0, z1, 'metal', MARCO);
    caja(20.5, 21, y1 - g, y1, z0, z1, 'metal', MARCO);
    caja(20.5, 21, y0 + g, y1 - g, z0, z0 + g, 'metal', MARCO);
    caja(20.5, 21, y0 + g, y1 - g, z1 - g, z1, 'metal', MARCO);
    const a = z0 + g, b = z1 - g, c = y0 + g, d = y1 - g, h = d - c, w = (b - a) / n;
    pano('der', a, b, c, d, 20.56, 'vidrio', 0x3a5878);
    for (const f of [0.17, 0.45, 0.54, 0.71]) {
      caja(20.5, 20.68, c + h * f - 0.03, c + h * f + 0.03, a, b, 'metal', MONT);
    }
    for (let k = 0; k < n; k++) {
      if (k > 0) caja(20.5, 20.72, c, d, a + k * w - 0.04, a + k * w + 0.04, 'metal', MONT);
      caja(20.5, 20.67, c, d, a + (k + 0.24) * w - 0.025, a + (k + 0.24) * w + 0.025, 'metal', MONT);
    }
  }
  for (let i = 0; i < 3; i++) {
    const y = 7 + i * P;
    cajaDer(15.55, 32.4, y + 0.05, y + 5.7, 6);
    pano('der', 15.55, 32.4, y + 5.7, y + 6.1, 20.52, 'liso', OSC);
  }
  cajaDer(15.55, 21.95, 25.35, 31.3, 2);

  // Rear terrace with its dark open frame
  techo(11, 20.5, 22, 32.45, 25.32, 'concreto', 0x7b7b78);
  caja(19.9, 20.5, 27.8, 28.4, 22, 32.45, 'metal', PIZ2);
  caja(11, 19.9, 27.8, 28.4, 31.95, 32.45, 'metal', PIZ2);
  caja(19.9, 20.5, 25.3, 27.8, 31.95, 32.45, 'metal', PIZ2);
  caja(15, 15.3, 25.3, 27.8, 32.05, 32.35, 'metal', PIZ2);
  caja(11, 17.5, 27.9, 28.3, 22, 31.95, 'liso', 0x5b5f63);
  baranda('der', 22, 31.95, 25.3, 20.35, { alto: 1.1, color: MONT, vidrio: 0x61788a });
  baranda('fondo', 11, 19.9, 25.3, 32.3, { alto: 1.1, color: MONT, vidrio: 0x61788a });
  for (let k = 0; k < 4; k++) {
    ventana('der', 22.5 + k * 2.3, 24.6 + k * 2.3, 25.5, 27.7, 11, { vidrio: VID, marco: MONT, nx: 2 });
  }
  techo(4, 20.5, 15.5, 22, 31.42, 'concreto', 0x7b7b78);
  caja(7, 12, 31.4, 33.2, 16.5, 21, 'concreto', 0x85878a);

  // Entrance level under the rear boxes
  for (let k = 0; k < 6; k++) {
    const z = 15.9 + k * 2.75;
    ventana('der', z, z + 2.4, 0.1, 3.2, 19.5, { vidrio: VID2, marco: OSC, nx: 2 });
    ventana('der', z, z + 2.4, 4.1, 6.6, 19.5, { vidrio: VID2, marco: OSC, nx: 2 });
  }
  caja(19.5, 20.9, 3.4, 3.8, 16, 32.3, 'liso', 0xb29c80);
  for (const z of [16.3, 24, 31.8]) caja(20.3, 20.7, 0, 3.4, z - 0.2, z + 0.2, 'concreto', 0x8d8579);

  // ---------- Vertical ESTELAR sign, reading downwards ----------
  const SX = 20.4, TIN = 0xe8eaec, CAP = 1.15, ESC = 0.95, SZ = 1.6;
  const letras = {
    E: [[0,.2,0,1],[.2,.7,0,.18],[.2,.62,.41,.59],[.2,.7,.82,1]],
    S: [[0,.7,0,.18],[0,.7,.41,.59],[0,.7,.82,1],[0,.2,.59,.82],[.5,.7,.18,.41]],
    T: [[0,.7,.82,1],[.25,.45,0,.82]],
    L: [[0,.2,0,1],[.2,.7,0,.18]],
    A: [[.16,.54,.25,.41]],
    R: [[0,.2,0,1],[.2,.7,.82,1],[.2,.7,.41,.59],[.5,.7,.59,.82]]
  };
  const trazo = (yt, q) => {
    const p = q.map(([u, v]) => [SX + 0.07, yt - u * ESC, SZ + v * CAP]);
    cuad(p[0], p[1], p[2], p[3], 'liso', TIN);
  };
  'ESTELAR'.split('').forEach((l, i) => {
    const yt = 33.3 - i * 0.92;
    for (const [u0, u1, v0, v1] of letras[l]) {
      caja(SX, SX + 0.08, yt - u1 * ESC, yt - u0 * ESC, SZ + v0 * CAP, SZ + v1 * CAP, 'liso', TIN);
    }
    if (l === 'A') {
      trazo(yt, [[0,0],[.18,0],[.44,1],[.26,1]]);
      trazo(yt, [[.52,0],[.7,0],[.44,1],[.26,1]]);
    }
    if (l === 'R') trazo(yt, [[.5,0],[.72,0],[.45,.41],[.25,.41]]);
  });
  // Round logo
  const cy = 34.75, cz = SZ + CAP / 2;
  const arco = (r0, r1, n0, n1, N) => {
    for (let k = n0; k < n1; k++) {
      const a = k / N * Math.PI * 2, b = (k + 1) / N * Math.PI * 2;
      const q = (r, t) => [SX + 0.06, cy + r * Math.sin(t), cz + r * Math.cos(t)];
      cuad(q(r0, a), q(r1, a), q(r1, b), q(r0, b), 'liso', TIN);
    }
  };
  arco(0.82, 1.0, 0, 24, 24);
  arco(0.32, 0.5, 0, 20, 24);
  caja(SX, SX + 0.07, cy - 0.08, cy + 0.08, cz - 0.4, cz + 0.45, 'liso', TIN);
  aviso('der', 7.5, 10.7, 1.1, 1.8, 20.44, 'ESTELAR', { fondo: 0x3b4148, tinta: 0xf0f0f0 });

  // ---------- Left side: slate corner, white wall, dark pier, white wall ----------
  caja(3.88, 4, B, TOP, 3, 12, 'liso', BLA);
  caja(3.5, 4, 0, T + 0.6, 12, 14.6, 'liso', PIZ2);
  caja(3.88, 4, 4.2, 31.4, 14.6, 22, 'liso', BLA);
  caja(3.88, 4, 4.2, 28.3, 22, 32.45, 'liso', BLA);
  for (let k = 0; k < 10; k++) {
    const y = B + k * H + (k === 0 ? 0.75 : 0.65);
    ventana('izq', 3.25, 5.0, y, y + 1.75, 3.88, { vidrio: VID2, marco: 0x6d7379, nx: 2 });
    ventana('izq', 10.7, 11.7, y + 0.1, y + 1.6, 3.88, { vidrio: VID2, marco: 0x555b61 });
    if (y + 1.7 < 28.2) {
      for (let j = 0; j < 5; j++) {
        const z = 15.6 + j * 3.4;
        ventana('izq', z, z + 1.8, y, y + 1.6, 3.88, { vidrio: VID2, marco: 0x555b61, nx: 2 });
      }
    }
  }

  // ---------- Low black restaurant annex on the left ----------
  caja(0, 4.2, 0, 4.1, 3, 32.45, 'liso', 0x3a3b3d);
  caja(0, 4.2, 3.2, 4.2, 2.4, 3, 'metal', 0x1f2124);
  techo(0, 3.5, 3, 32.45, 4.11, 'concreto', 0x6d6d6a);
  ventana('frente', 0.2, 1.45, 0.1, 3.1, 3, { vidrio: VID2, marco: 0x15171a, nx: 1, ny: 2 });
  ventana('frente', 1.55, 2.75, 0.05, 3.1, 3, { vidrio: 0x34414a, marco: 0x15171a, nx: 2 });
  ventana('frente', 2.85, 4.0, 0.1, 3.1, 3, { vidrio: VID2, marco: 0x15171a, nx: 1, ny: 2 });
  pano('izq', 3, 32.45, 0, 4.1, -0.0 + 0.0, 'concreto', 0xa39a8a);

  // ---------- Back ----------
  for (let k = 0; k < 7; k++) {
    const y = 4.25 + k * H;
    for (let j = 0; j < 5; j++) {
      const x = 4.9 + j * 3.1;
      if (y < 7 && x + 2.1 > 19.4) continue;
      ventana('fondo', x, x + 2.1, y, y + 1.65, 32.45, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
  for (let j = 0; j < 2; j++) {
    ventana('fondo', 4.9 + j * 3.1, 7 + j * 3.1, 25.9, 27.5, 32.45, { vidrio: VID, marco: 0x6d7379, nx: 2 });
  }
  for (let j = 0; j < 3; j++) {
    ventana('fondo', 12 + j * 2.7, 14 + j * 2.7, 28.9, 30.6, 22, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 6, 8.4, 0.1, 2.6, 32.45, { vidrio: VID2, marco: OSC, nx: 2 });
}

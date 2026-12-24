export const medidas = { ancho: 32.2, fondo: 39.0, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xbda795, PIEDRA2 = 0xa8937f, JUNTA = 0x85756a;
  const BRONCE = 0x8b7c54, BRONCE2 = 0x6f6343, MALLA = 0x8a8169, PERFIL = 0xa8a294;
  const VID = 0x5d7f99, VIDOSC = 0x2f3d47, MARCO = 0x4c4a45;
  const X0 = 0.1, X1 = 28.5, ZF = 8.2, ZR = 10.8, ZB = 36;
  const YB = 3.9, PISO = 3.1, YT = 16.3, YR = 19.1, YP = 19.8;
  const LX0 = 6.9, REC = 20.7, LX1 = 27.6, BAY = 3.45;
  const W = 1.65, H = 1.6;
  const filas = [4.8, 7.9, 11.0, 14.1, 17.2];

  // ---------- main volumes ----------
  caja(X0, X1, 0, YR, ZR, ZB, 'concreto', PIEDRA);
  caja(X0, LX0, 0, YR, ZF, ZR, 'concreto', PIEDRA);
  caja(LX0, X1, YT, YR, ZF, ZR, 'concreto', PIEDRA);
  caja(LX0, REC, 0, YB, ZF, ZR, 'concreto', PIEDRA);
  caja(LX0, REC, YB, YT, 8.9, ZR, 'concreto', PIEDRA2);
  caja(LX1, X1, 0, YT, ZF, ZR, 'concreto', PIEDRA);
  // stone body hanging inside the deep recess
  caja(REC, 25.4, 6.6, YT, 9.6, ZR, 'concreto', PIEDRA);
  cuad([REC, 6.6, 9.6], [25.4, 6.6, 9.6], [25.4, 5.6, ZR], [REC, 5.6, ZR], 'concreto', PIEDRA2);
  // low rear volume
  caja(X0, X1, 0, 3.4, ZB, 38.9, 'concreto', PIEDRA2);

  // ---------- parapet and roof ----------
  caja(X0, X1, YR, YP, ZF, ZF + 0.3, 'concreto', PIEDRA);
  caja(X0, X1, YR, YP, ZB - 0.3, ZB, 'concreto', PIEDRA);
  caja(X0, X0 + 0.3, YR, YP, ZF + 0.3, ZB - 0.3, 'concreto', PIEDRA);
  caja(X1 - 0.3, X1, YR, YP, ZF + 0.3, ZB - 0.3, 'concreto', PIEDRA);
  techo(X0 + 0.3, X1 - 0.3, ZF + 0.3, ZB - 0.3, YR + 0.02, 'concreto', 0x8b8882);
  caja(10, 17, YR, 21.4, 20, 26, 'concreto', 0xa99c8e);
  caja(19, 21.5, YR, 20.4, 21, 24, 'metal', 0x9a9d9e);

  // ---------- stone joints ----------
  const OFF = { frente: -0.01, izq: -0.01, fondo: 0.01, der: 0.01 };
  function jH(cara, a0, a1, y, p, huecos) {
    let a = a0;
    for (const h of huecos) {
      if (h[0] > a) pano(cara, a, h[0], y - 0.015, y + 0.015, p + OFF[cara], 'liso', JUNTA);
      a = h[1];
    }
    if (a1 > a + 0.01) pano(cara, a, a1, y - 0.015, y + 0.015, p + OFF[cara], 'liso', JUNTA);
  }
  function jV(cara, a, y0, y1, p) {
    pano(cara, a - 0.012, a + 0.012, y0, y1, p + OFF[cara], 'liso', JUNTA);
  }
  function hiladas(cara, a0, a1, p, huecosDe, desde) {
    for (let r = desde; r < 5; r++) {
      const y = filas[r];
      jH(cara, a0, a1, y, p, []);
      jH(cara, a0, a1, y + H / 2, p, huecosDe(r));
      jH(cara, a0, a1, y + H, p, []);
      if (r < 4) jH(cara, a0, a1, y + H + 0.75, p, []);
    }
  }
  function vent(cara, a, y, p) {
    ventana(cara, a, a + W, y, y + H, p, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05 });
  }

  // ---------- main facade: stone parts ----------
  const colF = [1.0, 4.4];
  for (let i = 0; i < 6; i++) colF.push(LX0 + BAY * (i + 0.5) - W / 2);
  for (const a of colF) vent('frente', a, filas[4], ZF);
  for (let r = 0; r < 4; r++) vent('frente', colF[0], filas[r], ZF);
  hiladas('frente', X0, LX0, ZF, r => r === 4
    ? [[colF[0], colF[0] + W], [colF[1], colF[1] + W]]
    : [[colF[0], colF[0] + W]], 0);
  jH('frente', LX0, X1, filas[4], ZF, []);
  jH('frente', LX0, X1, filas[4] + H, ZF, []);
  jH('frente', LX0, X1, filas[4] + H / 2, ZF, colF.slice(2).map(a => [a, a + W]));
  for (const a of [colF[0], colF[0] + W, 3.55, 4.4, 6.05]) jV('frente', a, 0, YP, ZF);
  for (let i = 2; i < 8; i++) {
    jV('frente', colF[i], YT, YP, ZF);
    jV('frente', colF[i] + W, YT, YP, ZF);
  }
  for (const y of [0.8, 1.6, 2.4, 3.2]) jH('frente', X0, REC, y, ZF, []);
  for (let x = 7.8; x < REC - 0.3; x += 1.3) jV('frente', x, 0, YB, ZF);
  for (let y = 4.7; y < YT; y += 0.78) jH('frente', LX1, X1, y, ZF, []);

  // ---------- glazing behind the screen ----------
  rejilla(LX0, REC, YB, YT, 4, 4, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.08, a1 - 0.08, y0 + 0.75, y1 - 0.15, 8.9,
      { vidrio: 0x46627a, marco: 0x55534d, grosor: 0.07, nx: 3, ny: 2 });
  }, { margenX: 0, margenY: 0 });
  // recess: entrance glazing and stone joints
  ventana('frente', REC + 0.1, 24.9, 0.1, 5.4, ZR, { vidrio: VIDOSC, marco: BRONCE2, nx: 4, ny: 2 });
  for (let y = 7.4; y < YT; y += 0.78) jH('frente', REC, 25.4, y, 9.6, []);
  ventana('frente', 21.6, 23.4, 14.5, 15.3, 9.6, { vidrio: VID, marco: MARCO });

  // ---------- metal screen over four storeys ----------
  const ZL = 7.92;
  for (let i = 0; i <= 6; i++) {
    const x = LX0 + BAY * i;
    const z1 = i === 5 ? ZL + 0.14 : ZF + 0.02;
    caja(x - 0.07, x + 0.07, YB, YT, ZL, z1, 'metal', PERFIL);
  }
  for (let j = 0; j <= 4; j++) {
    const y = YB + PISO * j;
    caja(LX0, LX1, y - 0.06, y + 0.06, ZL - 0.01, ZL + 0.14, 'metal', PERFIL);
  }
  for (let i = 0; i < 6; i++) {
    for (let k = 1; k < 14; k++) {
      const x = LX0 + BAY * i + BAY * k / 14;
      pano('frente', x - 0.022, x + 0.022, YB, YT, ZL + 0.04, 'metal', MALLA);
    }
  }
  for (let j = 0; j < 4; j++) {
    for (let k = 1; k < 13; k++) {
      const y = YB + PISO * j + PISO * k / 13;
      pano('frente', LX0, LX1, y - 0.022, y + 0.022, ZL + 0.03, 'metal', MALLA);
    }
  }
  // brackets of the screen on the corner side
  for (let j = 0; j <= 4; j++) {
    caja(LX1 - 0.05, LX1 + 0.25, YB + PISO * j - 0.05, YB + PISO * j + 0.05, ZL + 0.05, ZF + 0.02, 'metal', BRONCE2);
  }

  // ---------- right side facade (side street) ----------
  const colD = [];
  for (let i = 0; i < 8; i++) colD.push(9.2 + 3.5 * i);
  const abiertas = { '3_3': 1, '3_6': 1, '1_5': 1 };
  for (let r = 0; r < 5; r++) {
    for (let i = (r === 4 ? 0 : 2); i < 8; i++) {
      const a = colD[i], y = filas[r];
      vent('der', a, y, X1);
      if (abiertas[r + '_' + i]) {
        cuad([X1 + 0.05, y + H, a + 0.05], [X1 + 0.05, y + H, a + W - 0.05],
             [X1 + 0.45, y + 0.15, a + W - 0.05], [X1 + 0.45, y + 0.15, a + 0.05], 'vidrio', VID);
      }
    }
  }
  hiladas('der', ZF, ZB, X1, r => colD.slice(r === 4 ? 0 : 2).map(a => [a, a + W]), 0);
  for (const y of [0.8, 1.6, 2.4, 3.2, 4.0]) jH('der', ZF, ZB, y, X1, []);
  for (const a of colD) { jV('der', a, 0, YP, X1); jV('der', a + W, 0, YP, X1); }

  // ---------- left side and back (inferred, same rhythm) ----------
  const huecosI = colD.slice(2, 7).map(a => [a, a + W]);
  for (let r = 0; r < 5; r++) for (let i = 2; i < 7; i++) vent('izq', colD[i], filas[r], X0);
  hiladas('izq', ZF, ZB, X0, () => huecosI, 0);
  for (const a of colD) jV('izq', a, 0, YP, X0);
  const colB = [];
  for (let i = 0; i < 7; i++) colB.push(2.6 + 3.7 * i);
  for (let r = 0; r < 5; r++) for (const a of colB) vent('fondo', a, filas[r], ZB);
  hiladas('fondo', X0, X1, ZB, () => colB.map(a => [a, a + W]), 0);
  for (let i = 0; i < 7; i += 2) {
    ventana('fondo', colB[i], colB[i] + W, 1.0, 2.5, 38.9, { vidrio: VID, marco: MARCO });
  }

  // ---------- corner entrance pavilion ----------
  const HP = 3.6;
  // strip along a segment A->B between fractions t0..t1, pushed outwards by off
  function muro(A, B, t0, t1, y0, y1, off, mat, col) {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    const ax = A[0] + dx * t0 + nx, az = A[1] + dz * t0 + nz;
    const bx = A[0] + dx * t1 + nx, bz = A[1] + dz * t1 + nz;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, col);
  }
  const E0 = [29.6, 0.2], S0 = [25.0, 8.2];
  const C = [[31.3, 0.6], [31.75, 1.85], [31.75, 3.05], [31.35, 3.85], [30.75, 4.8], [29.85, 6.35], [28.9, 7.9], [28.5, 8.2]];
  const n = C.length - 1;
  for (let i = 0; i < n; i++) {
    const A = C[i], B = C[i + 1];
    muro(A, B, 0, 1, 0, HP, 0, 'concreto', PIEDRA);
    muro(A, B, 0, 1, 0, 0.28, 0.015, 'concreto', 0x85817a);
    for (const y of [1.05, 1.85, 2.65, 3.25]) muro(A, B, 0, 1, y - 0.012, y + 0.012, 0.012, 'liso', JUNTA);
    muro(A, B, 0, 0.02, 0, HP, 0.012, 'liso', JUNTA);
    // planted edge on the pavilion roof
    muro(A, B, 0, 1, HP - 0.02, HP + 0.25, -0.12, 'liso', 0x6f7d3c);
    for (let k = 0; k < 5; k++) {
      const h = 0.35 + 0.13 * ((i * 3 + k * 2) % 5);
      muro(A, B, k / 5 + 0.02, k / 5 + 0.13, HP - 0.02, HP + h, -0.2, 'liso', k % 2 ? 0x7f8c45 : 0x5d6e35);
    }
    // roof slice
    const t0 = i / n, t1 = (i + 1) / n;
    const P = t => [E0[0] + (S0[0] - E0[0]) * t, HP, E0[1] + (S0[1] - E0[1]) * t];
    cuad(P(t0), [A[0], HP, A[1]], [B[0], HP, B[1]], P(t1), 'concreto', 0x8f8a7d);
  }
  caja(25.0, LX1, 0, HP, ZF, ZR, 'concreto', PIEDRA2);
  // waiting-room window and visa sign
  muro(C[0], C[1], 0.07, 0.95, 1.02, 2.68, 0.025, 'metal', BRONCE);
  muro(C[0], C[1], 0.12, 0.90, 1.09, 2.61, 0.045, 'vidrio', 0x3f5a5c);
  aviso('der', 1.98, 2.86, 1.25, 1.85, 31.78, 'SALA DE ESPERA VISAS', { fondo: 0x7f8083, tinta: 0x17181a });
  // glazed double door
  muro(E0, C[0], 0, 1, 0, HP, 0, 'metal', BRONCE);
  muro(E0, C[0], 0.09, 0.485, 0.15, 2.4, 0.03, 'vidrio', VIDOSC);
  muro(E0, C[0], 0.515, 0.91, 0.15, 2.4, 0.03, 'vidrio', VIDOSC);
  muro(E0, C[0], 0.09, 0.91, 2.5, 2.95, 0.03, 'vidrio', VIDOSC);
  muro(E0, C[0], 0.44, 0.46, 0.8, 1.6, 0.06, 'metal', 0xc0ad74);
  muro(E0, C[0], 0.54, 0.56, 0.8, 1.6, 0.06, 'metal', 0xc0ad74);
  // canopy with lettering
  caja(28.95, 31.4, 3.0, HP + 0.04, -0.6, 1.0, 'metal', BRONCE);
  aviso('frente', 29.75, 31.35, 3.06, 3.58, -0.62, 'AMBASSADE DE FRANCE', { fondo: 0x9b8c62, tinta: 0x3d331d });
  aviso('frente', 29.0, 29.7, 3.06, 3.58, -0.62, 'CRA 11 N 93-12', { fondo: 0x9b8c62, tinta: 0x5d5030 });
  // oblique bronze side towards the garden
  muro(S0, E0, 0, 1, 0, HP, 0, 'metal', BRONCE2);
  muro(S0, E0, 0.03, 0.62, 0.5, 2.8, 0.02, 'vidrio', VIDOSC);
  muro(S0, E0, 0, 1, 3.0, HP + 0.04, 0.06, 'metal', BRONCE);
  for (let k = 0; k <= 46; k++) muro(S0, E0, k / 47, k / 47 + 0.007, 0.1, 3.0, 0.05, 'metal', BRONCE);
  for (let k = 0; k < 10; k++) muro(S0, E0, 0, 1, 0.3 + k * 0.28, 0.34 + k * 0.28, 0.04, 'metal', BRONCE);
  // notice case and French shield
  muro(S0, E0, 0.70, 0.87, 0.8, 2.4, 0.07, 'metal', BRONCE2);
  muro(S0, E0, 0.71, 0.86, 0.9, 2.3, 0.085, 'liso', 0xcfd8d6);
  muro(S0, E0, 0.79, 0.85, 1.3, 2.2, 0.095, 'liso', 0x5a1f2c);
  muro(S0, E0, 0.91, 0.93, 1.4, 1.95, 0.08, 'liso', 0x24408e);
  muro(S0, E0, 0.93, 0.95, 1.35, 1.95, 0.08, 'liso', 0xf2f2f0);
  muro(S0, E0, 0.95, 0.97, 1.4, 1.95, 0.08, 'liso', 0xcf2a36);

  // flagpoles standing on the pavilion
  const mastil = (x, z, colores) => {
    caja(x - 0.04, x + 0.04, HP - 0.05, 9.4, z - 0.04, z + 0.04, 'metal', 0xb5a87f);
    caja(x - 0.07, x + 0.07, 9.4, 9.52, z - 0.07, z + 0.07, 'metal', 0xc9a94e);
    const w = 0.75 / colores.length;
    for (let k = 0; k < colores.length; k++) {
      const a = k * w, b = a + w;
      cuad([x + a, 6.9 - a * 0.6, z + a * 0.3], [x + b, 6.9 - b * 0.6, z + b * 0.3],
           [x + b, 9.2 - b * 0.9, z + b * 0.3], [x + a, 9.2 - a * 0.9, z + a * 0.3], 'liso', colores[k]);
    }
  };
  mastil(29.1, 2.1, [0x213f9a]);
  mastil(30.0, 2.1, [0x24408e, 0xf2f2f0, 0xcf2a36]);

  // ---------- bronze perimeter grille, tied to the building ----------
  function reja(cara, a0, a1, p) {
    const fr = cara === 'frente';
    const bloque = (a, b, y0, y1, g, mat, col) => fr
      ? caja(a, b, y0, y1, p, p + g, mat, col)
      : caja(p - g, p, y0, y1, a, b, mat, col);
    bloque(a0, a1, 0, 0.22, 0.12, 'concreto', 0x77736a);
    bloque(a0, a1, 2.45, 2.53, 0.08, 'metal', BRONCE);
    const m = Math.max(1, Math.round((a1 - a0) / 2.6));
    for (let i = 0; i <= m; i++) {
      const a = a0 + (a1 - a0 - 0.1) * i / m;
      bloque(a, a + 0.1, 0, 2.6, 0.12, 'metal', BRONCE);
    }
    const q = Math.round((a1 - a0) / 0.2);
    const s = fr ? 1 : -1;
    for (let i = 1; i < q; i++) {
      const a = a0 + (a1 - a0) * i / q;
      pano(cara, a - 0.035, a + 0.035, 0.2, 2.47, p + s * 0.02, 'metal', BRONCE);
    }
    for (let y = 0.35; y < 2.4; y += 0.16) {
      pano(cara, a0, a1, y, y + 0.045, p + s * 0.05, 'metal', BRONCE2);
    }
  }
  reja('frente', 0.1, 22.5, 6.15);
  reja('der', 8.0, 38.9, 28.95);
  // short returns joining the grille to the walls
  caja(0.1, 0.18, 0, 2.5, 6.15, ZF, 'metal', BRONCE);
  caja(22.42, 22.5, 0, 2.5, 6.15, ZF, 'metal', BRONCE);
  caja(22.42, 25.0, 0, 2.5, ZF, ZF + 0.08, 'metal', BRONCE);
  caja(REC - 0.05, 22.5, 0, 2.5, ZF, ZF + 0.08, 'metal', BRONCE);
  caja(X1, 28.95, 0, 2.5, 38.8, 38.9, 'metal', BRONCE);
  caja(X1 - 0.02, 28.9, 0, 2.5, ZF, ZF + 0.08, 'metal', BRONCE);
}

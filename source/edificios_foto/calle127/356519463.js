export const medidas = { ancho: 18.1, fondo: 21.6, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WALL = 0xc3c6cd, LIGHT = 0xd9dbdf, BASE = 0x82848f, WHITE = 0xe9e9e8;
  const NAVY = 0x1d2a5e, LOGO = 0x2c5cab, BLUE = 0x3d59ae, RIB = 0x2a3f86;
  const GLASS = 0x4a5a68, FRAME = 0xd3d6da, JOINT = 0x9a9ca4, INK = 0xffffff;

  // ---------- main volumes ----------
  caja(4.1, 13.4, 0, 4.9, 0, 6.2, 'liso', WALL);        // front wing
  caja(1.1, 7.2, 0, 4.9, 2.1, 20.6, 'liso', WALL);      // left wing
  caja(7.2, 18.1, 0, 4.2, 6.2, 21.6, 'concreto', 0xb4b6bb); // rear infill block
  caja(13.4, 18.1, 0, 3.2, 0, 6.2, 'liso', 0xb9bcc4);   // low volume on the right
  caja(7.2, 10.2, 4.2, 4.9, 6.2, 9.2, 'liso', WALL);    // support under pyramid
  // copings of the low volumes
  caja(13.4, 18.1, 3.2, 3.35, 0, 0.3, 'liso', LIGHT);
  caja(17.85, 18.1, 3.2, 3.35, 0.3, 6.2, 'liso', LIGHT);
  caja(10.4, 18.1, 4.2, 4.45, 6.2, 6.45, 'liso', LIGHT);
  caja(17.85, 18.1, 4.2, 4.45, 6.45, 21.6, 'liso', LIGHT);
  caja(8, 17.85, 4.2, 4.45, 21.35, 21.6, 'liso', LIGHT);

  // ---------- eaves: stepped white fascia with soffits ----------
  const soffit = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', 0xd4d5d8);
  caja(0.25, 14.15, 4.9, 5.1, -0.75, 6.95, 'liso', 0xdadbdd);
  caja(0.25, 7.75, 4.9, 5.1, 6.95, 21.35, 'liso', 0xdadbdd);
  caja(0, 14.4, 5.1, 5.55, -1, 7.2, 'liso', WHITE);
  caja(0, 8, 5.1, 5.55, 7.2, 21.6, 'liso', WHITE);
  caja(7.75, 10.4, 4.9, 5.55, 6.95, 9.4, 'liso', WHITE);
  soffit(0.25, 14.15, -0.75, 6.95, 4.895);
  soffit(0.25, 7.75, 6.95, 21.35, 4.895);
  soffit(0, 14.4, -1, 7.2, 5.095);
  soffit(0, 8, 7.2, 21.6, 5.095);

  // ---------- standing seam roof ----------
  // eave E0->E1, top edge between distances ta..tb along the eave; T0 = top point at ta
  const faldon = (E0, E1, T0, ta, tb, desde, hasta) => {
    const dx = E1[0] - E0[0], dz = E1[2] - E0[2];
    const L = Math.sqrt(dx * dx + dz * dz), ux = dx / L, uz = dz / L;
    const up = [T0[0] - E0[0] - ux * ta, T0[1] - E0[1], T0[2] - E0[2] - uz * ta];
    let T1 = [T0[0] + ux * (tb - ta), T0[1], T0[2] + uz * (tb - ta)];
    if (tb - ta < 0.01) T1 = [(E1[0] + T0[0]) / 2, (E1[1] + T0[1]) / 2, (E1[2] + T0[2]) / 2];
    cuad(E0, E1, T1, T0, 'metal', BLUE);
    for (let s = 0.3; s < L - 0.1; s += 0.42) {
      if (s < desde || s > hasta) continue;
      let f = 1;
      if (s < ta) f = s / ta; else if (s > tb) f = (L - s) / (L - tb);
      const a = [E0[0] + ux * s, E0[1], E0[2] + uz * s];
      const b = [a[0] + up[0] * f, a[1] + up[1] * f, a[2] + up[2] * f];
      cuad(a, b, [b[0], b[1] + 0.07, b[2]], [a[0], a[1] + 0.07, a[2]], 'metal', RIB);
    }
  };
  const Y = 5.55, YR = 6.95, AP = [5.2, 10, 4.2];
  // corner pyramid
  faldon([0, Y, -1], [10.4, Y, -1], AP, 5.2, 5.2, 0, 99);
  faldon([0, Y, 9.4], [0, Y, -1], AP, 5.2, 5.2, 0, 99);
  faldon([10.4, Y, -1], [10.4, Y, 9.4], AP, 5.2, 5.2, 0, 99);
  faldon([10.4, Y, 9.4], [0, Y, 9.4], AP, 5.2, 5.2, 0, 99);
  // front wing, hipped at the right end
  faldon([5.2, Y, -1], [14.4, Y, -1], [5.2, YR, 3.1], 0, 8, 3, 99);
  faldon([14.4, Y, -1], [14.4, Y, 7.2], [13.2, YR, 3.1], 4.1, 4.1, 0, 99);
  faldon([14.4, Y, 7.2], [5.2, Y, 7.2], [13.2, YR, 3.1], 1.2, 9.2, 0, 6);
  // left wing, hipped at the back
  faldon([0, Y, 21.6], [0, Y, 4.2], [4, YR, 20.4], 1.2, 17.4, 0, 14.4);
  faldon([8, Y, 21.6], [0, Y, 21.6], [4, YR, 20.4], 4, 4, 0, 99);
  faldon([8, Y, 4.2], [8, Y, 21.6], [4, YR, 4.2], 0, 16.2, 3, 99);
  // floodlights on the eave
  [[0.6, -0.8], [4.6, -0.9], [7.2, -0.9], [10.6, -0.9]].forEach(([x, z]) => {
    caja(x + 0.12, x + 0.18, 5.5, 5.75, z + 0.05, z + 0.11, 'metal', 0x333333);
    caja(x, x + 0.3, 5.72, 5.92, z, z + 0.16, 'metal', 0x26282c);
  });

  // ---------- logo and lettering on any plane: M(u, v) -> point ----------
  const rect = (M, a, b, c, d, mat, col) => cuad(M(a, b), M(c, b), M(c, d), M(a, d), mat, col);
  const logo = (M, u, v, s) => {
    const q = (k, col, ...n) => cuad(
      M(u + n[0] * s, v + n[1] * s, k), M(u + n[2] * s, v + n[3] * s, k),
      M(u + n[4] * s, v + n[5] * s, k), M(u + n[6] * s, v + n[7] * s, k), 'liso', col);
    q(0, INK, 0, 0, 1, 0, 1, 1, 0, 1);
    q(0.015, LOGO, 0.05, 0.05, 0.95, 0.05, 0.95, 0.95, 0.05, 0.95);
    q(0.03, INK, 0.49, 0.45, 0.42, 0.8, 0.2, 0.88, 0.16, 0.62);
    q(0.03, INK, 0.51, 0.45, 0.58, 0.8, 0.8, 0.88, 0.84, 0.62);
    q(0.03, INK, 0.47, 0.42, 0.24, 0.46, 0.15, 0.3, 0.34, 0.2);
    q(0.03, INK, 0.53, 0.42, 0.76, 0.46, 0.85, 0.3, 0.66, 0.2);
    q(0.03, INK, 0.47, 0.12, 0.53, 0.12, 0.53, 0.45, 0.47, 0.45);
  };
  const R = (a, b, c, d) => [a, b, c, b, c, d, a, d];
  const O = [];
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    O.push([0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a), 0.5 + 0.5 * Math.cos(b), 0.5 + 0.5 * Math.sin(b),
      0.5 + 0.22 * Math.cos(b), 0.5 + 0.25 * Math.sin(b), 0.5 + 0.22 * Math.cos(a), 0.5 + 0.25 * Math.sin(a)]);
  }
  const G = {
    F: [R(0, 0, 0.28, 1), R(0.28, 0.77, 0.92, 1), R(0.28, 0.4, 0.78, 0.62)],
    A: [[0, 0, 0.28, 0, 0.64, 1, 0.36, 1], [0.72, 0, 1, 0, 0.64, 1, 0.36, 1], [0.2, 0.18, 0.8, 0.18, 0.72, 0.38, 0.28, 0.38]],
    R: [R(0, 0, 0.28, 1), R(0.28, 0.78, 0.8, 1), R(0.28, 0.36, 0.8, 0.57), R(0.7, 0.42, 0.95, 0.94), [0.68, 0, 0.98, 0, 0.72, 0.4, 0.42, 0.4]],
    M: [R(0, 0, 0.24, 1), R(0.76, 0, 1, 1), [0, 1, 0.26, 1, 0.6, 0.25, 0.4, 0.25], [1, 1, 0.74, 1, 0.4, 0.25, 0.6, 0.25]],
    T: [R(0.36, 0, 0.64, 1), R(0, 0.77, 1, 1)],
    D: [R(0, 0, 0.28, 1), R(0.28, 0.78, 0.68, 1), R(0.28, 0, 0.68, 0.22), R(0.72, 0.28, 1, 0.72),
      [0.68, 1, 1, 0.72, 0.72, 0.72, 0.62, 0.78], [0.68, 0, 1, 0.28, 0.72, 0.28, 0.62, 0.22]],
    O: O
  };
  const letrero = (M, u0, u1, v0, v1) => {
    const t = 'FARMATODO', paso = (u1 - u0) / t.length, w = paso * 0.88, h = v1 - v0;
    for (let i = 0; i < t.length; i++) {
      const u = u0 + i * paso;
      G[t[i]].forEach(n => cuad(
        M(u + n[0] * w, v0 + n[1] * h, 0.02), M(u + n[2] * w, v0 + n[3] * h, 0.02),
        M(u + n[4] * w, v0 + n[5] * h, 0.02), M(u + n[6] * w, v0 + n[7] * h, 0.02), 'liso', INK));
    }
  };

  // ---------- main facade ----------
  // plain panel with joints and the Davivienda sign
  [1.35, 2.75, 3.85].forEach(y => caja(4.15, 6.1, y, y + 0.06, -0.03, 0, 'liso', LIGHT));
  caja(4.35, 6.0, 1.7, 2.4, -0.07, 0, 'liso', 0xe6e2dc);
  aviso('frente', 4.4, 5.95, 1.75, 2.35, -0.08, 'DAVIVIENDA', { fondo: 0xe9e5df, tinta: 0xa8322c });
  // plinth and columns
  caja(6.4, 13.4, 0, 1.05, -0.05, 0, 'liso', BASE);
  caja(6.35, 13.2, 1.05, 1.12, -0.1, 0, 'liso', LIGHT);
  [[6.1, 6.4], [10.0, 10.4], [13.1, 13.4]].forEach(([a, b]) =>
    caja(a, b, 0, 4.9, -0.14, 0, 'liso', 0xb6b9c1));
  // shop windows: tall lower panes, transom row above
  const W = { vidrio: GLASS, marco: FRAME, grosor: 0.06 };
  [[6.4, 10.0], [10.4, 13.1]].forEach(([a, b]) => {
    ventana('frente', a, b, 1.12, 2.4, 0, { ...W, nx: 2, ny: 1 });
    ventana('frente', a, b, 2.4, 3.55, 0, { ...W, nx: 3, ny: 1 });
  });
  // large sign
  caja(6.35, 13.4, 3.55, 4.65, -0.28, 0, 'liso', NAVY);
  const MF = (u, v, k = 0) => [u, v, -0.295 - k];
  logo(MF, 6.42, 3.61, 0.98);
  letrero(MF, 7.55, 11.75, 3.8, 4.4);
  pano('frente', 11.95, 13.33, 3.62, 4.58, -0.295, 'liso', 0x17204a);
  aviso('frente', 12.05, 13.25, 3.95, 4.35, -0.31, 'ABIERTO', { fondo: 0x17204a, tinta: 0xc23a3f });

  // low volume at the right
  caja(13.4, 18.1, 0, 1.05, -0.04, 0, 'liso', BASE);
  ventana('frente', 13.7, 17.6, 1.95, 2.5, 0, { vidrio: 0x39434d, marco: 0xa9acb3, nx: 4, ny: 1 });
  caja(13.4, 18.1, 2.75, 2.8, -0.03, 0, 'liso', JOINT);

  // ---------- chamfered entrance corner ----------
  const LC = Math.sqrt(3 * 3 + 2.1 * 2.1), cx = 3 / LC, cz = -2.1 / LC;
  const C = o => (u, v, k = 0) => [1.1 + u * cx + (o + k) * cz, v, 2.1 + u * cz - (o + k) * cx];
  rect(C(0), 0, 0, LC, 4.9, 'liso', WALL);
  rect(C(0.03), 0.25, 0.1, LC - 0.25, 2.85, 'vidrio', GLASS);
  rect(C(0.03), 0.25, 3.5, LC - 0.25, 4.75, 'vidrio', GLASS);
  const marco = (a, b, c, d) => rect(C(0.07), a, b, c, d, 'metal', FRAME);
  [0.22, 1.22, 2.36, LC - 0.29].forEach(u => { marco(u, 0, u + 0.07, 2.85); marco(u, 3.5, u + 0.07, 4.78); });
  marco(1.8, 0.05, 1.85, 2.2);
  marco(0.22, 2.2, LC - 0.22, 2.27);
  marco(0.22, 4.72, LC - 0.22, 4.79);
  marco(0.22, 0, LC - 0.22, 0.1);
  // promotional posters at both sides of the door
  [[0.32, 1.2], [2.46, LC - 0.32]].forEach(([a, b]) => {
    rect(C(0.05), a, 0.12, b, 1.55, 'liso', 0x9fcbe6);
    rect(C(0.06), a, 0.12, b, 0.27, 'liso', 0x24448c);
    rect(C(0.06), a + 0.1, 0.4, (a + b) / 2, 0.95, 'liso', 0xb98a78);
    rect(C(0.06), a + 0.25, 1.25, b - 0.15, 1.4, 'liso', 0xf2f6fa);
  });
  // entrance sign box
  const s0 = 0.05, s1 = LC - 0.05, y0 = 2.85, y1 = 3.5, A = C(0), B = C(0.16);
  rect(B, s0, y0, s1, y1, 'liso', NAVY);
  cuad(A(s0, y1), A(s1, y1), B(s1, y1), B(s0, y1), 'liso', NAVY);
  cuad(A(s0, y0), A(s1, y0), B(s1, y0), B(s0, y0), 'liso', NAVY);
  cuad(A(s0, y0), A(s0, y1), B(s0, y1), B(s0, y0), 'liso', NAVY);
  cuad(A(s1, y0), A(s1, y1), B(s1, y1), B(s1, y0), 'liso', NAVY);
  logo(C(0.175), 0.12, 2.9, 0.55);
  letrero(C(0.175), 0.8, 3.45, 2.99, 3.36);

  // ---------- left facade (parking side) ----------
  caja(1.05, 1.1, 0, 0.9, 2.15, 20.6, 'liso', 0x9b9da6);
  [2.15, 5.1, 14.3, 20.3].forEach(z => caja(0.98, 1.1, 0, 4.9, z, z + 0.3, 'liso', LIGHT));
  [1.7, 2.5].forEach(y => caja(1.07, 1.1, y, y + 0.05, 2.45, 20.3, 'liso', JOINT));
  [3.55].forEach(y => caja(1.07, 1.1, y, y + 0.05, 2.45, 5.1, 'liso', JOINT));
  for (let i = 0; i < 4; i++) {
    const z = 5.45 + i * 2.2;
    ventana('izq', z, z + 2.1, 2.58, 3.55, 1.1, { ...W, nx: 2, ny: 1 });
  }
  for (let i = 0; i < 2; i++) {
    const z = 14.95 + i * 2.6;
    ventana('izq', z, z + 2.4, 2.58, 3.65, 1.1, { ...W, nx: 2, ny: 1 });
  }
  caja(0.85, 1.1, 3.6, 4.65, 5.1, 14.6, 'liso', NAVY);
  const MI = (u, v, k = 0) => [0.835 - k, v, 14.5 - u];
  logo(MI, 0.05, 3.66, 0.93);
  letrero(MI, 1.2, 6.0, 3.84, 4.4);
  pano('izq', 5.25, 8.0, 3.68, 4.57, 0.835, 'liso', 0x17204a);

  // ---------- back and right side (party walls, inferred) ----------
  caja(2.0, 3.1, 0, 2.2, 20.6, 20.66, 'metal', 0x70747c);
  ventana('fondo', 4.0, 6.4, 2.6, 3.5, 20.6, { ...W, nx: 3, ny: 1 });
  pano('fondo', 9.2, 11.8, 0, 2.8, 21.6, 'metal', 0x7d8189);
  // rooftop unit on the hidden flat roof
  caja(12.5, 14.3, 4.2, 5.2, 13, 14.6, 'metal', 0xa9adb2);
}

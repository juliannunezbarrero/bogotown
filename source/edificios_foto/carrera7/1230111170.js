export const medidas = { ancho: 19.3, fondo: 24, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ALU = 0xb4b6b6, ALU2 = 0xd2d4d3, CONC = 0x8a8577, FRAME = 0x77736a;
  const STUCCO = 0xc9c5bd, STUCCO2 = 0xb3a798, SIDE = 0xa49d90, ROOF = 0x77746d;
  const Y0 = 3.1, SP = 1.3, WI = 1.4, ST = SP + WI, YT = 15.2, YR = 14.5;
  const X0 = 0.12, X1 = 19.22, N = 19, B = (X1 - X0) / N;

  // ---------- Massing ----------
  caja(X0, X1, Y0, YT, 0, 0.5, 'liso', 0x8f9294);
  caja(X0, 19.05, Y0, YR, 0.5, 10.25, 'concreto', SIDE);
  caja(8.4, 18.98, 0, YR, 10.25, 12.35, 'concreto', SIDE);
  caja(0.12, 18.78, 0, YR, 12.35, 23.25, 'concreto', SIDE);
  // ground floor, set back under the curtain wall, with a recessed entrance
  caja(X0, 19.05, 0, Y0, 1.5, 10.25, 'concreto', SIDE);
  caja(0.45, 10.95, 0, Y0, 0.6, 1.5, 'concreto', STUCCO);
  caja(13.5, 19.05, 0, Y0, 0.6, 1.5, 'concreto', STUCCO2);
  caja(X0, 0.45, 0, Y0, 0.15, 1.5, 'concreto', CONC);
  caja(18.7, 19.2, 0, Y0, 0.12, 0.6, 'concreto', CONC);
  // soffit of the overhang
  cuad([X0, Y0 - 0.01, 0], [X1, Y0 - 0.01, 0], [X1, Y0 - 0.01, 1.5], [X0, Y0 - 0.01, 1.5], 'concreto', 0x9b9588);

  // ---------- Curtain wall ----------
  const D = 0x4b535c, G = 0x7c868e, C = 0xb4b8b6, K = 0x9fa8a8;
  const tone = [
    [G, G, G, G, G, D, G, D, G, G, D, K, K, K, C, K, C, K, C],
    [C, D, G, C, C, K, D, D, C, K, C, G, G, G, C, C, C, C, C],
    [C, K, G, D, C, C, D, D, D, C, G, G, D, G, G, G, G, D, D],
    [C, C, K, C, D, D, K, C, G, G, D, G, G, K, G, K, G, G, G]
  ];
  const blues = [0x1f438f, 0x24499a, 0x1c3d86];
  for (let r = 0; r < 5; r++) {
    const yb = Y0 + r * ST;
    for (let i = 0; i < N; i++) {
      const a = X0 + i * B, b = a + B;
      const col = (r === 0 && i < 3) ? 0x142b78 : blues[(i * 2 + r) % 3];
      pano('frente', a + 0.03, b - 0.03, yb + 0.04, yb + SP - 0.02, -0.02, 'vidrio', col);
      if (r < 4) {
        const oper = (i % 2 === 1) && r !== 2;
        ventana('frente', a + 0.035, b - 0.035, yb + SP + 0.02, yb + ST - 0.02, 0, {
          vidrio: tone[r][i],
          marco: oper ? ALU2 : 0x8d9193,
          grosor: oper ? 0.065 : 0.03,
          saliente: oper ? 0.08 : 0.04
        });
        // half-lowered blinds behind the second-row glazing
        if (r === 1 && i >= 11 && i <= 13) {
          pano('frente', a + 0.11, b - 0.11, yb + SP + 0.7, yb + ST - 0.1, -0.05, 'vidrio', 0xc8cbc8);
        }
      }
    }
    caja(X0, X1, yb - 0.02, yb + 0.04, -0.06, 0, 'metal', ALU);
    if (r < 4) caja(X0, X1, yb + SP - 0.025, yb + SP + 0.025, -0.06, 0, 'metal', ALU);
  }
  for (let i = 0; i <= N; i++) {
    const x = Math.min(X1 - 0.035, Math.max(X0 + 0.035, X0 + i * B));
    caja(x - 0.035, x + 0.035, Y0 - 0.03, YT, -0.13, 0, 'metal', ALU);
  }
  caja(X0, X1, Y0 - 0.08, Y0, -0.08, 0.06, 'metal', ALU);
  caja(X0, X1, YT - 0.06, YT + 0.03, -0.08, 0.5, 'metal', ALU);
  // sale sign in the ninth bay
  aviso('frente', X0 + 8 * B + 0.08, X0 + 9 * B - 0.08, Y0 + ST + SP + 0.12, Y0 + ST + SP + 0.88, -0.09, 'VENTA', { fondo: 0xe6e6e2, tinta: 0xb5443a });

  // ---------- Garage doors ----------
  const garage = (g0, g1, n, signs) => {
    const top = 2.3;
    caja(g0 - 0.25, g0, 0, top + 0.22, 0.38, 0.6, 'concreto', FRAME);
    caja(g1, g1 + 0.25, 0, top + 0.22, 0.38, 0.6, 'concreto', FRAME);
    caja(g0, g1, top, top + 0.22, 0.38, 0.6, 'concreto', FRAME);
    caja(g0, g1, top - 0.1, top, 0.44, 0.6, 'metal', 0xbab6ae);
    const w = (g1 - g0) / n;
    for (let d = 0; d < n; d++) {
      const a = g0 + d * w, b = a + w;
      pano('frente', a, b, 0, top - 0.1, 0.58, 'metal', 0x9b958d);
      caja(a, a + 0.07, 0.04, top - 0.1, 0.5, 0.6, 'metal', 0xb0aca5);
      caja(b - 0.07, b, 0.04, top - 0.1, 0.5, 0.6, 'metal', 0xb0aca5);
      caja(a + 0.07, b - 0.07, 0.04, 0.14, 0.5, 0.6, 'metal', 0xb0aca5);
      caja(a + 0.07, b - 0.07, 0.72, 0.8, 0.52, 0.6, 'metal', 0xa8a39b);
      caja(a + 0.07, b - 0.07, top - 0.18, top - 0.1, 0.5, 0.6, 'metal', 0xb0aca5);
      const gw = (w - 0.14) / 5;
      for (let k = 0; k < 5; k++) {
        const c = a + 0.07 + (k + 0.5) * gw;
        for (let q = -1; q <= 1; q++) {
          const x = c + q * 0.085;
          caja(x - 0.022, x + 0.022, 0.16, 0.7, 0.535, 0.6, 'metal', 0xc2bfb9);
          caja(x - 0.022, x + 0.022, 0.82, top - 0.2, 0.535, 0.6, 'metal', 0xc2bfb9);
        }
      }
      const s = a + w * signs[d];
      caja(s - 0.17, s + 0.17, 1.58, 1.78, 0.51, 0.6, 'liso', 0x1d1d1f);
    }
  };
  garage(3.4, 10.55, 3, [0.8, 0.42, 0.24]);
  garage(13.95, 18.4, 2, [0.58, 0.45]);

  // ---------- Entrance gate ----------
  pano('frente', 10.95, 13.5, 0, Y0, 1.48, 'vidrio', 0x25282a);
  caja(10.95, 11.03, 0, Y0, 0.62, 0.72, 'metal', 0x5d5a54);
  caja(13.42, 13.5, 0, Y0, 0.62, 0.72, 'metal', 0x5d5a54);
  caja(12.19, 12.27, 0, 2.35, 0.61, 0.73, 'metal', 0x5d5a54);
  caja(11.03, 13.42, 0.03, 0.12, 0.62, 0.72, 'metal', 0x5d5a54);
  caja(11.03, 13.42, 2.3, 2.4, 0.62, 0.72, 'metal', 0x5d5a54);
  for (let i = 1; i < 18; i++) {
    const x = 11.03 + i * 2.39 / 18;
    caja(x - 0.025, x + 0.025, 0.05, Y0, 0.64, 0.7, 'metal', 0x77736b);
  }
  caja(12.0, 12.45, 2.44, 2.6, 0.59, 0.65, 'liso', 0x2f6b55);

  // round drum fixture beside the entrance
  {
    const cx = 13.7, cy = 2.3, R = 0.2, zf = 0.18, zb = 0.4, p = [], b = [];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) * Math.PI / 4;
      p.push([cx + R * Math.cos(t), cy + R * Math.sin(t), zf]);
      b.push([cx + R * Math.cos(t), cy + R * Math.sin(t), zb]);
    }
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;
      cuad(p[i], p[j], b[j], b[i], 'liso', 0xb9b3a5);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', 0xd0cbbd);
    cuad(p[0], p[3], p[4], p[7], 'liso', 0xd0cbbd);
    cuad(p[4], p[5], p[6], p[7], 'liso', 0xd0cbbd);
    pano('frente', cx - 0.07, cx + 0.07, cy - 0.07, cy + 0.07, zf - 0.01, 'liso', 0x4a4740);
  }

  // ---------- Concrete entrance canopy ----------
  const cA = 10.1, cB = 14.5, cZ = -1.5, cY = 2.86;
  caja(cA, cB, cY, 3.0, cZ, 0.6, 'concreto', 0xa39e92);
  cuad([cA, cY - 0.005, cZ], [cB, cY - 0.005, cZ], [cB, cY - 0.005, 0.6], [cA, cY - 0.005, 0.6], 'concreto', 0x8c8678);
  const pA = 11.0, pB = 13.55, zA = -1.25, zB = -0.75;
  caja(pA, pA + 0.45, 0, cY, zA, zB, 'concreto', 0x8e8a7a);
  caja(pB - 0.45, pB, 0, cY, zA, zB, 'concreto', 0x8e8a7a);
  const beam = (xt, xp) => {
    const a = zA + 0.08, b = zB - 0.08, lo = 2.48, tip = cY - 0.05;
    cuad([xt, tip, a], [xp, lo, a], [xp, cY, a], [xt, cY, a], 'concreto', 0x8e8a7a);
    cuad([xt, tip, b], [xp, lo, b], [xp, cY, b], [xt, cY, b], 'concreto', 0x8e8a7a);
    cuad([xt, tip, a], [xp, lo, a], [xp, lo, b], [xt, tip, b], 'concreto', 0x7f7a6c);
    cuad([xt, tip, a], [xt, cY, a], [xt, cY, b], [xt, tip, b], 'concreto', 0x8e8a7a);
  };
  beam(cA + 0.1, pA);
  beam(cB - 0.1, pB);
  beam(12.27, pA + 0.45);
  beam(12.28, pB - 0.45);
  for (const x of [pA + 0.05, pB - 0.4]) {
    caja(x, x + 0.35, 2.55, cY, zB, 0.6, 'concreto', 0x8e8a7a);
    cuad([x, 2.55, zB], [x + 0.35, 2.55, zB], [x + 0.35, 2.55, 0.6], [x, 2.55, 0.6], 'concreto', 0x7f7a6c);
  }

  // ---------- Roof ----------
  techo(X0 + 0.15, 18.9, 0.5, 10.1, YR + 0.02, 'concreto', ROOF);
  techo(8.55, 18.83, 10.1, 12.5, YR + 0.02, 'concreto', ROOF);
  techo(0.27, 18.63, 12.5, 23.1, YR + 0.02, 'concreto', ROOF);
  const par = (a, b, c, d) => caja(a, b, YR, YT, c, d, 'concreto', 0x9c968a);
  par(X0, X0 + 0.15, 0.5, 10.25);
  par(18.9, 19.05, 0.5, 10.25);
  par(X0 + 0.15, 8.4, 10.1, 10.25);
  par(8.4, 8.55, 10.1, 12.5);
  par(18.83, 18.98, 10.25, 12.35);
  par(0.27, 8.4, 12.35, 12.5);
  par(0.12, 0.27, 12.35, 23.25);
  par(18.63, 18.78, 12.35, 23.25);
  par(0.27, 18.63, 23.1, 23.25);
  // stair and lift housing
  caja(9.2, 13.2, YR, 16.7, 11, 15.2, 'concreto', 0x9c968a);
  caja(9.1, 13.3, 16.7, 16.8, 10.9, 15.3, 'concreto', 0x7f7b73);
  ventana('frente', 10.4, 12, 15.5, 16.3, 11, { vidrio: D, marco: ALU, nx: 2 });
  // steel guard frames at the roof edge
  const guard = (a, b) => {
    const n = 3;
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.025, x + 0.025, YT, YT + 1.05, 0.2, 0.25, 'metal', 0x4c4d4e);
    }
    for (let k = 1; k <= 4; k++) {
      caja(a, b, YT + k * 0.25, YT + k * 0.25 + 0.04, 0.2, 0.25, 'metal', 0x4c4d4e);
    }
  };
  guard(0.7, 2.2);
  guard(9.4, 11.0);

  // ---------- Rear and light well ----------
  for (let r = 0; r < 4; r++) {
    const y = Y0 + r * ST + SP - 0.2;
    rejilla(0.8, 18.1, y, y + 1.45, 9, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 23.25, { vidrio: G, marco: ALU, nx: 2 });
    }, { margenX: 0.2, margenY: 0 });
    rejilla(0.8, 7.9, y, y + 1.45, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 10.25, { vidrio: G, marco: ALU, nx: 2 });
      ventana('frente', a0, a1, y0, y1, 12.35, { vidrio: G, marco: ALU, nx: 2 });
    }, { margenX: 0.3, margenY: 0 });
  }
  for (let i = 0; i < 4; i++) {
    const a = 2 + i * 4.2;
    ventana('fondo', a, a + 2, 1, 2.4, 23.25, { vidrio: D, marco: ALU, nx: 2 });
  }
  // floor lines on the blank party walls
  for (let r = 0; r < 5; r++) {
    const y = Y0 + r * ST;
    pano('izq', 0.5, 10.25, y - 0.12, y + 0.12, X0 - 0.01, 'concreto', 0x8c867a);
    pano('izq', 12.35, 23.25, y - 0.12, y + 0.12, 0.11, 'concreto', 0x8c867a);
    pano('der', 0.5, 10.25, y - 0.12, y + 0.12, 19.06, 'concreto', 0x8c867a);
    pano('der', 12.35, 23.25, y - 0.12, y + 0.12, 18.79, 'concreto', 0x8c867a);
  }
}

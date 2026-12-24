export const medidas = { ancho: 15, fondo: 25.8, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa08a6e, DARK = 0x33353b, BLACK = 0x1b1c1f, FRAME = 0x24262b;
  const CURT = 0xbfc6c8, GREY = 0x6c7073, SHOPGL = 0x3a4348, GOLD = 0xd9a044;
  const T = 12.2, T2 = 11.6, ZF = 3.6, ZR = 20.8, ZB = 24.2;
  const S = 14.75, H = 3.8, B = 3.7, TOP = 19.95;
  const N = 5, Y0 = 4.6, P = 3.05, WH = 2.35, D = 0.25;

  // ---------- Tower core ----------
  caja(0.05, T - D, B, 19.4, ZF + D, ZR, 'ladrillo', BRICK);
  caja(0.05, T2 - D, B, 19.4, ZR, ZB, 'ladrillo', BRICK);
  // left party wall and parapets
  caja(0, 0.25, B, TOP, ZF + D, 6, 'ladrillo', BRICK);
  caja(0, 0.25, B, TOP, 6, ZB, 'concreto', 0x85868a);
  caja(0.25, T2 - D, 19.4, TOP, ZB - 0.25, ZB, 'ladrillo', BRICK);
  caja(T2 - D, T, 19.4, TOP, ZR - 0.25, ZR, 'ladrillo', BRICK);

  // Window with a wide fixed pane and a narrow one with a low vent
  const win = (cara, a0, a1, y0, y1, p, narrow) => {
    const o = { vidrio: CURT, marco: FRAME, grosor: 0.06, saliente: 0.05 };
    const low = y0 + (y1 - y0) * 0.28;
    if (narrow === 0) {
      ventana(cara, a0, a1, y0, low, p, o);
      ventana(cara, a0, a1, low, y1, p, o);
      return;
    }
    const w = (a1 - a0) * 0.27;
    const m = narrow < 0 ? a0 + w : a1 - w;
    const n0 = narrow < 0 ? a0 : m, n1 = narrow < 0 ? m : a1;
    ventana(cara, narrow < 0 ? m : a0, narrow < 0 ? a1 : m, y0, y1, p, o);
    ventana(cara, n0, n1, y0, low, p, o);
    ventana(cara, n0, n1, low, y1, p, o);
  };

  // Brick skin with really recessed windows; columns: [a0, a1, darkSpandrels, narrow side]
  const skin = (cara, s0, s1, plane, cols) => {
    const box = (a0, a1, y0, y1, inset, mat, col) => {
      if (cara === 'frente') caja(a0, a1, y0, y1, plane + inset, plane + D, mat, col);
      else caja(plane - D, plane - inset, y0, y1, a0, a1, mat, col);
    };
    const gp = cara === 'frente' ? plane + D - 0.02 : plane - D + 0.02;
    let c = s0;
    for (const [a0, a1, dark, narrow] of cols) {
      box(c, a0, B, TOP, 0, 'ladrillo', BRICK);
      c = a1;
      const mat = dark ? 'liso' : 'ladrillo', col = dark ? DARK : BRICK, ins = dark ? 0.1 : 0;
      box(a0, a1, B, Y0, ins, mat, col);
      for (let i = 0; i < N; i++) {
        const y0 = Y0 + i * P, y1 = y0 + WH;
        win(cara, a0, a1, y0, y1, gp, narrow);
        if (i < N - 1) box(a0, a1, y1, y0 + P, ins, mat, col);
        else {
          if (dark) box(a0, a1, y1, y1 + 0.25, ins, mat, col);
          box(a0, a1, dark ? y1 + 0.25 : y1, TOP, 0, 'ladrillo', BRICK);
        }
      }
    }
    box(c, s1, B, TOP, 0, 'ladrillo', BRICK);
  };
  skin('frente', 0, T, ZF, [
    [1.37, 3.16, true, 1], [4.43, 5.04, true, 0],
    [5.73, 7.65, false, -1], [10.65, 11.2, false, 0]
  ]);
  skin('der', ZF + D, ZR, T, [
    [6.3, 8.65, false, 1], [9.55, 12.1, true, -1],
    [13.1, 15.5, true, 1], [16.4, 18.9, true, -1]
  ]);
  skin('der', ZR, ZB, T2, [[21.2, 23.5, false, -1]]);

  // Slots in the return wall, and rear windows
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * P;
    ventana('fondo', T - 0.44, T - 0.14, y, y + WH, ZR, { vidrio: 0x59636a, marco: FRAME, grosor: 0.05 });
    for (const a of [1.5, 5, 8.5])
      ventana('fondo', a, a + 1.8, y + 0.3, y + WH, ZB, { vidrio: CURT, marco: FRAME, nx: 2 });
  }

  // Dark coping
  caja(0, T, TOP, TOP + 0.07, ZF, ZF + 0.3, 'metal', DARK);
  caja(T - 0.3, T, TOP, TOP + 0.07, ZF + 0.3, ZR, 'metal', DARK);
  caja(T2 - 0.3, T2, TOP, TOP + 0.07, ZR, ZB, 'metal', DARK);
  caja(0, 0.3, TOP, TOP + 0.07, ZF + 0.3, ZB, 'metal', DARK);
  caja(0.3, T2 - 0.3, TOP, TOP + 0.07, ZB - 0.3, ZB, 'metal', DARK);
  // Roof
  techo(0.25, T - D, ZF + D, ZR - 0.25, 19.43, 'concreto', 0x77787a);
  techo(0.25, T2 - D, ZR - 0.25, ZB - 0.25, 19.43, 'concreto', 0x77787a);
  caja(0.6, 4.6, 19.4, 21.5, 11, 16.5, 'concreto', 0x85868a);
  caja(0.5, 4.7, 21.5, 21.6, 10.9, 16.6, 'concreto', 0x5c5e61);
  caja(4.6, 4.64, 19.45, 21.4, 13, 13.9, 'metal', DARK);
  caja(7, 8.4, 19.4, 20.3, 15, 16.4, 'metal', 0x9a9d9f);

  // ---------- Ground floor ----------
  const G = 14.15;
  caja(5.5, G, 0, H, 0, 25.8, 'liso', BLACK);
  caja(0, 5.5, 0, H, 6, 25.8, 'liso', 0x3a3a3c);
  let z = 0;
  for (const [a, b] of [[4.8, 5.97], [18.1, 19.7], [19.9, 21.4]]) {
    caja(G, S, 0, H, z, a, 'liso', BLACK);
    caja(G, S, 3.0, H, a, b, 'liso', BLACK);
    caja(G, S, 0, 0.1, a, b, 'concreto', 0x4c4a48);
    z = b;
  }
  caja(G, S, 0, H, z, 25.8, 'liso', BLACK);
  techo(5.5, S, 0, ZF, H + 0.02, 'concreto', 0x3c3d40);
  techo(T, S, ZF, 25.8, H + 0.02, 'concreto', 0x3c3d40);
  techo(0, T, ZB, 25.8, H + 0.02, 'concreto', 0x3c3d40);

  // Driveway: party wall, white column, recessed lobby
  caja(0, 0.15, 0, 2.6, 0.1, 6, 'liso', 0x2a2c2e);
  caja(0, 0.15, 2.6, B, ZF, 6, 'liso', 0x2a2c2e);
  caja(1.5, 2.2, 0, B, 3.8, 4.5, 'liso', 0xd5d7d6);
  caja(0.05, 5.5, B - 0.12, B, ZF, 6, 'liso', 0xc4c6c6);
  ventana('frente', 0.5, 3.0, 0.1, 3.1, 6, { vidrio: 0x77858a, marco: FRAME, nx: 2 });
  ventana('frente', 3.1, 5.3, 0.1, 3.1, 6, { vidrio: 0x5d696e, marco: FRAME, nx: 2 });

  // Bamboo posts at the shop corner
  caja(5.22, 5.34, 0, H, 0.05, 0.17, 'liso', 0xa8693a);
  caja(5.38, 5.5, 0, H, 0.05, 0.17, 'liso', 0xb87a45);

  // Front wall: textured panel, plinth, fascia
  caja(5.5, S, 0, 0.6, -0.08, 0, 'concreto', GREY);
  for (let i = 0; i < 16; i++) {
    const y = 0.62 + i * 0.155;
    caja(5.7, 10.7, y, y + 0.135, i % 2 ? -0.03 : -0.045, 0, 'liso', i % 2 ? 0x222327 : 0x292a2e);
  }
  pano('frente', 5.6, 9.4, 3.15, 3.75, -0.02, 'vidrio', 0x24272b);
  ventana('frente', 11.1, 14.4, 1.25, 2.95, 0, { vidrio: SHOPGL, marco: 0x111214, nx: 3, grosor: 0.09 });
  aviso('frente', 12.5, 14.2, 3.2, 3.6, -0.03, 'Artesanal', { fondo: BLACK, tinta: 0xe0a63c });

  // Discs for round logos
  const disc = (cara, a, y, p, r, col) => {
    const n = 20;
    const pt = k => {
      const t = k * 2 * Math.PI / n, u = a + r * Math.cos(t), v = y + r * Math.sin(t);
      return cara === 'frente' ? [u, v, p] : [p, v, u];
    };
    const c = cara === 'frente' ? [a, y, p] : [p, y, a];
    for (let k = 0; k < n; k += 2) cuad(c, pt(k), pt(k + 1), pt(k + 2), 'liso', col);
  };
  // Miguel Burger logo
  caja(7.75, 8.75, 1.6, 2.6, -0.1, -0.03, 'liso', BLACK);
  disc('frente', 8.25, 2.1, -0.11, 0.78, GOLD);
  disc('frente', 8.25, 2.1, -0.125, 0.71, 0x17181a);
  aviso('frente', 7.62, 8.88, 1.92, 2.2, -0.14, 'BURGER', { fondo: 0x17181a, tinta: 0xe4e6ee });
  aviso('frente', 8.02, 8.48, 2.22, 2.34, -0.14, 'MIGUEL', { fondo: 0x17181a, tinta: GOLD });
  pano('frente', 8.12, 8.38, 2.37, 2.41, -0.14, 'liso', GOLD);
  pano('frente', 8.14, 8.36, 2.43, 2.5, -0.14, 'liso', GOLD);
  pano('frente', 8.12, 8.38, 1.83, 1.87, -0.14, 'liso', GOLD);
  for (let k = 0; k < 18; k++) {
    const t = k * Math.PI / 9;
    if (Math.abs(Math.sin(t)) < 0.5) continue;
    const c = Math.cos(t), s = Math.sin(t), w = 0.012;
    const q = (r, e) => [8.25 + r * c - e * s, 2.1 + r * s + e * c, -0.14];
    cuad(q(0.47, -w), q(0.62, -w), q(0.62, w), q(0.47, w), 'liso', GOLD);
  }
  disc('frente', 12.75, 2.1, -0.08, 0.31, 0xc8434a);
  aviso('frente', 12.5, 13.0, 2.0, 2.18, -0.09, 'BURGER', { fondo: 0xc8434a, tinta: 0x241a1a });

  // Glass canopy on black steel
  const cy = 3.95;
  caja(0, S, cy - 0.08, cy + 0.06, -0.75, -0.67, 'metal', FRAME);
  caja(0, S, cy - 0.15, cy + 0.06, -0.02, 0.08, 'metal', FRAME);
  techo(0, S, -0.67, 0, cy + 0.02, 'vidrio', 0x9aa7aa);
  techo(0, 5.5, 0.08, ZF, cy + 0.02, 'vidrio', 0x9aa7aa);
  cuad([0, cy - 0.02, -0.67], [5.5, cy - 0.02, -0.67], [5.5, cy - 0.02, ZF], [0, cy - 0.02, ZF], 'liso', 0xaab2b3);
  for (let i = 0; i <= 10; i++) {
    const x = i * (S - 0.06) / 10;
    caja(x, x + 0.06, cy - 0.08, cy + 0.05, -0.67, x < 5.4 ? ZF : 0, 'metal', FRAME);
  }

  // ---------- Side street shopfronts ----------
  caja(S, S + 0.06, 0, 0.55, 0, 4.8, 'concreto', GREY);
  caja(S, S + 0.06, 0, 0.5, 5.97, 9.1, 'concreto', GREY);
  caja(S, S + 0.06, 0, 0.18, 9.1, 18.1, 'concreto', GREY);
  caja(S, S + 0.1, H - 0.08, H + 0.06, 0, 25.8, 'metal', FRAME);
  const sg = (a0, a1, y0, y1, nx, col) =>
    ventana('der', a0, a1, y0, y1, S, { vidrio: col || SHOPGL, marco: 0x111214, nx: nx || 1, grosor: 0.08 });
  // Miguel Burger
  sg(0.32, 1.85, 1.2, 2.85, 1);
  sg(2.25, 4.6, 1.2, 2.85, 2);
  sg(6.4, 8.9, 1.2, 2.85, 2);
  for (const [a, b] of [[0.42, 1.75], [2.35, 4.5]])
    pano('der', a, b, 1.28, 1.6, S + 0.03, 'liso', 0x49633a);
  for (const a of [1.05, 7.05]) {
    disc('der', a, 2.25, S + 0.08, 0.27, 0xc8434a);
    aviso('der', a - 0.22, a + 0.22, 2.16, 2.32, S + 0.09, 'BURGER', { fondo: 0xc8434a, tinta: 0x241a1a });
  }
  disc('der', 4.2, 2.45, S + 0.08, 0.2, 0xd8c9ae);
  aviso('der', 0.4, 3.6, 3.15, 3.62, S + 0.03, 'MIGUEL BURGER', { fondo: BLACK, tinta: 0xe8e8e8 });
  aviso('der', 7.3, 8.7, 3.15, 3.55, S + 0.03, 'Artesanal', { fondo: BLACK, tinta: 0xe0a63c });
  // Burger door, recessed
  pano('der', 4.8, 5.97, 0.1, 3.0, G + 0.02, 'liso', 0x8a6238);
  for (let i = 0; i < 8; i++) {
    const a = 4.84 + i * 0.14;
    caja(G, G + 0.05, 1.7, 3.0, a, a + 0.06, 'liso', 0xb5834c);
  }
  aviso('der', 4.86, 5.9, 2.05, 2.4, G + 0.08, 'BURGER', { fondo: 0x3a2a1a, tinta: 0xe0943a });
  // El Rocio cafe
  sg(9.4, 10.8, 0.25, 3.05, 1);
  sg(10.8, 11.6, 0.2, 3.05, 1, 0x5a3526);
  sg(11.65, 13.45, 0.65, 3.05, 1);
  caja(S, S + 0.08, 0.18, 0.65, 11.65, 13.45, 'liso', 0xc9c4b4);
  pano('der', 9.5, 10.7, 0.35, 1.1, S + 0.03, 'liso', 0x5d7345);
  pano('der', 11.8, 13.3, 0.75, 1.3, S + 0.03, 'liso', 0x5d7345);
  aviso('der', 9.7, 10.55, 1.95, 2.25, S + 0.04, 'El Rocío', { fondo: 0x30383b, tinta: 0xf0f0f0 });
  aviso('der', 10.75, 12.0, 3.15, 3.6, S + 0.03, 'CAFÉ', { fondo: BLACK, tinta: 0xc9cfca });
  // Round hanging signs
  const round = (a, rim, fill, txt, ink) => {
    caja(S, S + 0.14, 3.15, 3.55, a - 0.2, a + 0.2, 'metal', BLACK);
    disc('der', a, 3.35, S + 0.15, 0.38, rim);
    disc('der', a, 3.35, S + 0.165, 0.33, fill);
    aviso('der', a - 0.28, a + 0.28, 3.25, 3.45, S + 0.18, txt, { fondo: fill, tinta: ink });
  };
  round(9.3, GOLD, 0x17181a, 'BURGER', 0xf0f0f0);
  round(12.9, 0xc8d2cb, 0x173c32, 'El Rocío', 0xf0f0f0);
  // Roadshow
  sg(13.6, 17.95, 0.2, 3.05, 4, 0x20262b);
  aviso('der', 14.2, 16.9, 3.15, 3.62, S + 0.03, 'ROADSHOW', { fondo: BLACK, tinta: 0xc9d5f2 });
  aviso('der', 17.0, 17.6, 3.15, 3.65, S + 0.03, '10', { fondo: 0x2f5fc0, tinta: 0xffffff });
  pano('der', 17.5, 17.8, 2.5, 2.8, S + 0.08, 'liso', 0xe0a23a);
  ventana('der', 18.1, 19.7, 0.1, 3.0, G, { vidrio: 0x23292e, marco: 0x111214, nx: 2 });
  // Cannabis
  ventana('der', 19.9, 21.4, 0.1, 3.0, G, { vidrio: 0x6b6458, marco: 0x111214, nx: 2 });
  caja(G, S - 0.02, 0.1, 3.0, 19.9, 19.95, 'liso', 0xa8713f);
  sg(21.55, 24.3, 0.25, 3.0, 2, 0x79807e);
  sg(24.45, 25.4, 1.5, 3.05, 1, 0x7c8583);
  caja(S, S + 0.04, 0.45, 1.3, 24.5, 25.35, 'metal', 0x2a2b2e);
  for (let i = 0; i < 5; i++)
    caja(S + 0.04, S + 0.06, 0.55 + i * 0.14, 0.6 + i * 0.14, 24.58, 25.27, 'metal', 0x46484c);
  aviso('der', 20.2, 23.4, 3.1, 3.7, S + 0.03, 'CANNABIS', { fondo: BLACK, tinta: 0xf2f2f2 });
  caja(S, S + 0.12, 3.05, 3.6, 25.25, 25.7, 'metal', BLACK);
  disc('der', 25.47, 3.33, S + 0.135, 0.2, 0x59b52e);

  // Rear service door
  caja(6, 7.1, 0, 2.2, 25.76, 25.8, 'metal', 0x4a4c50);
}

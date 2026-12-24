export const medidas = { ancho: 10.6, fondo: 24.4, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMARILLO = 0xf0a420, BLANCO = 0xe9e9e5, AZUL = 0x1c2f9c, NAVY = 0x18206b,
        CELESTE = 0x69b5e6, ROSA = 0xe88bb0, FUCSIA = 0xd8437f, VERDE = 0x2f9247,
        LIMA = 0xb9cf3a, TEAL = 0x2aa79b, CREMA = 0xf5ead2, NARANJA = 0xee7d2b,
        SOL = 0xf7cf3c, MORADO = 0x7a4fb0, VIDRIO = 0x3f4c55, REJA = 0xd3d6d6;
  const XL = 1.05, XR = 10.2, ZF = 0.3, ZB = 20.3;

  // ---------- massing ----------
  caja(XL, XR, 0, 5.05, ZF, ZB, 'liso', AMARILLO);
  caja(XL, XR, 0, 3.1, ZB, 24.2, 'liso', 0xe2e0d8);
  caja(XL, XR, 3.1, 3.25, ZB, 24.25, 'concreto', 0xb9b6ae);
  techo(XL + 0.1, XR - 0.1, ZB + 0.1, 24.1, 3.26, 'concreto', 0x9b9992);

  // ---------- white overhanging roof slab (left edge follows the lot) ----------
  const prisma = (p, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad(...p.map(q => [q[0], y1, q[1]]), mat, col);
    cuad(...p.map(q => [q[0], y0, q[1]]), mat, col);
  };
  prisma([[0.36, -0.62], [XR, -0.62], [XR, 20.25], [1.02, 20.25]], 5.0, 5.6, 'liso', BLANCO);
  prisma([[0.26, -0.72], [XR, -0.72], [XR, 20.32], [1.0, 20.32]], 5.58, 5.8, 'liso', 0xf4f4f1);
  techo(1.2, 10.0, -0.45, 20.1, 5.81, 'concreto', 0x9a9992);
  caja(8.7, 9.7, 5.8, 6.5, 3.2, 4.2, 'metal', 0xa9adad);
  caja(5.2, 6.2, 5.8, 6.25, 13, 14.2, 'concreto', 0xb5b2aa);

  // ---------- projecting band between storeys ----------
  caja(XL, XR, 2.07, 2.8, 0.05, ZF, 'liso', ROSA);

  // ---------- mural helpers (front uses photo-like units) ----------
  const X = u => XL + (u - 205) * 9.15 / 445;
  const Y = v => (770 - v) / 41;
  const F = (u, v, l) => [X(u), Y(v), ZF - 0.008 * l];
  const B = (u, v, l) => [X(u), Y(v), 0.05 - 0.008 * l];
  const S = (u, v, l) => [XL - 0.008 * l, v, u];
  const Q = (P, l, col, a, b, c, d) =>
    cuad(P(a[0], a[1], l), P(b[0], b[1], l), P(c[0], c[1], l), P(d[0], d[1], l), 'liso', col);
  const R = (P, l, col, u0, u1, v0, v1) => Q(P, l, col, [u0, v0], [u1, v0], [u1, v1], [u0, v1]);
  const arco = (P, l, col, cu, cv, r0, r1, g0, g1, n) => {
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      Q(P, l, col,
        [cu + r0 * Math.cos(a), cv + r0 * Math.sin(a)], [cu + r1 * Math.cos(a), cv + r1 * Math.sin(a)],
        [cu + r1 * Math.cos(b), cv + r1 * Math.sin(b)], [cu + r0 * Math.cos(b), cv + r0 * Math.sin(b)]);
    }
  };
  const trazo = (P, l, col, w, pts) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const du = b[0] - a[0], dv = b[1] - a[1], m = Math.sqrt(du * du + dv * dv) || 1;
      const nu = -dv / m * w / 2, nv = du / m * w / 2, eu = du / m * w * 0.2, ev = dv / m * w * 0.2;
      Q(P, l, col, [a[0] + nu - eu, a[1] + nv - ev], [b[0] + nu + eu, b[1] + nv + ev],
        [b[0] - nu + eu, b[1] - nv + ev], [a[0] - nu - eu, a[1] - nv - ev]);
    }
  };

  // ---------- upper mural, front ----------
  // left: green half disc, blue curl, pink field
  arco(F, 1, TEAL, 291, 655, 0.5, 23, 180, 360, 12);
  arco(F, 2, NAVY, 293, 655, 6, 15, 180, 360, 10);
  Q(F, 1, ROSA, [328, 655], [345, 626], [417, 618], [417, 655]);
  arco(F, 2, SOL, 342, 655, 0.5, 19, 180, 360, 10);
  Q(F, 3, AZUL, [366, 655], [384, 620], [397, 620], [392, 655]);
  arco(F, 2, CELESTE, 410, 655, 0.5, 20, 180, 360, 10);
  // centre: pink, green arch, yellow and sky blue
  R(F, 1, ROSA, 418, 494, 655, 566);
  arco(F, 2, SOL, 493, 640, 0.5, 58, 180, 269, 10);
  arco(F, 3, VERDE, 493, 640, 57, 73, 180, 269, 12);
  Q(F, 3, CELESTE, [446, 655], [494, 592], [494, 655], [470, 655]);
  R(F, 1, CELESTE, 494, 559, 655, 617);
  R(F, 1, 0x4f9ddb, 494, 559, 617, 566);
  trazo(F, 5, AZUL, 7, [[436, 606], [447, 603], [458, 608], [461, 618], [454, 627], [444, 632],
    [441, 641], [448, 647], [460, 643], [470, 632], [480, 627], [486, 634], [482, 645], [472, 652]]);
  // white leaves with orange
  Q(F, 4, CREMA, [490, 655], [497, 622], [512, 634], [508, 655]);
  Q(F, 4, CREMA, [506, 655], [519, 618], [531, 634], [524, 655]);
  Q(F, 4, CREMA, [522, 655], [552, 622], [547, 640], [540, 655]);
  arco(F, 5, NARANJA, 517, 655, 0.5, 15, 180, 360, 8);
  // right: pink strip, green panel with yellow waves
  R(F, 1, FUCSIA, 558, 573, 655, 566);
  R(F, 1, VERDE, 573, 649, 626, 566);
  for (let k = 0; k < 5; k++) {
    const pts = [];
    for (let i = 0; i <= 10; i++) pts.push([576 + i * 7, 573 + k * 11 + 3.2 * Math.sin(i * 1.25 + k * 0.6)]);
    trazo(F, 2, SOL, 5, pts);
  }
  R(F, 1, CELESTE, 573, 649, 655, 626);
  Q(F, 2, ROSA, [573, 655], [573, 630], [600, 640], [612, 655]);
  arco(F, 3, CREMA, 630, 655, 0.5, 17, 180, 360, 8);

  // ---------- mural on the projecting band ----------
  R(B, 1, CELESTE, 328, 440, 684.5, 655.5);
  R(B, 1, 0x3f7fd0, 440, 520, 684.5, 655.5);
  arco(B, 2, TEAL, 291, 656, 0.5, 23, 0, 180, 12);
  arco(B, 3, NAVY, 293, 656, 6, 15, 0, 180, 10);
  arco(B, 2, SOL, 342, 656, 0.5, 18, 0, 180, 10);
  trazo(B, 3, AZUL, 9, [[312, 679], [330, 676], [348, 668], [366, 660]]);
  for (let i = 0; i < 7; i++)
    Q(B, 2, i % 2 ? CREMA : TEAL, [376 + i * 9, 657], [385 + i * 9, 657], [381 + i * 9, 673], [372 + i * 9, 673]);
  trazo(B, 3, AZUL, 8, [[372, 662], [386, 671], [404, 677], [424, 676], [440, 667]]);
  arco(B, 3, AZUL, 468, 657, 5, 14, 0, 180, 9);
  Q(B, 2, CREMA, [488, 656], [548, 656], [532, 673], [500, 678]);
  Q(B, 2, AZUL, [512, 684], [545, 664], [562, 661], [562, 684]);
  Q(B, 2, AZUL, [562, 684], [562, 661], [592, 665], [622, 684]);
  R(B, 1, 0xf2a0bb, 575, 649, 684.5, 655.5);

  // ---------- ground floor mural, front ----------
  R(F, 1, CELESTE, 205, 285, 769, 685);
  Q(F, 2, FUCSIA, [206, 686], [236, 686], [222, 725], [206, 740]);
  arco(F, 2, CREMA, 246, 768, 40, 54, 180, 300, 10);
  arco(F, 3, NAVY, 246, 768, 24, 39, 180, 325, 10);
  arco(F, 3, TEAL, 246, 768, 0.5, 23, 180, 360, 8);
  Q(F, 4, SOL, [252, 686], [283, 686], [283, 718], [268, 722]);
  Q(F, 4, NARANJA, [262, 742], [283, 724], [283, 768], [272, 768]);
  R(F, 1, ROSA, 327, 337, 769, 685);
  R(F, 1, TEAL, 378, 388, 769, 685);
  R(F, 1, 0x2b4fa8, 575, 626, 769, 685);
  R(F, 1, FUCSIA, 626, 649, 769, 685);
  trazo(F, 3, NAVY, 3, [[600, 766], [598, 735], [601, 694]]);
  for (let i = 0; i < 4; i++) {
    trazo(F, 3, NAVY, 2.5, [[599, 750 - i * 13], [585, 738 - i * 13]]);
    trazo(F, 3, NAVY, 2.5, [[599, 746 - i * 13], [614, 734 - i * 13]]);
    arco(F, 4, i % 2 ? NARANJA : CREMA, 585, 737 - i * 13, 0.3, 3.5, 0, 360, 6);
    arco(F, 4, i % 2 ? ROSA : SOL, 614, 733 - i * 13, 0.3, 3.5, 0, 360, 6);
  }
  // yellow pillars
  [[431, 448], [492.5, 500.5], [545, 573]].forEach(p =>
    caja(X(p[0]), X(p[1]), 0, 2.07, 0.18, ZF, 'liso', AMARILLO));

  // ---------- front windows with pale security grilles ----------
  const vent = (u0, u1, y0, y1, nx, ny) => {
    const a = X(u0), b = X(u1);
    caja(a, b, y0, y1, ZF - 0.06, ZF, 'liso', 0x55595a);
    ventana('frente', a, b, y0, y1, ZF - 0.06, { vidrio: VIDRIO, marco: REJA, grosor: 0.05, saliente: 0.05, nx, ny });
  };
  [[287, 347], [360, 417], [496, 557]].forEach(w => {
    vent(w[0], w[1], 3.72, 4.93, 6, 3);
    caja(X(w[0]) - 0.04, X(w[1]) + 0.04, 3.64, 3.72, ZF - 0.14, ZF, 'liso', 0xd9952a);
  });
  [[286, 327], [337, 378], [388, 430], [450, 491], [502, 543]].forEach(w =>
    vent(w[0], w[1], 0.4, 2.03, 6, 2));
  vent(630, 647, 0.1, 2.03, 2, 2);

  // ---------- left side: yellow wall, mural along the base ----------
  const cols = [CELESTE, ROSA, SOL, CREMA, TEAL, 0x8ec7ea, FUCSIA, LIMA, CELESTE, NARANJA];
  for (let i = 0; i < 10; i++) {
    const a = ZF + i * 2, b = a + 2;
    Q(S, 1, cols[i], [a, 0], [b, 0], [b, 2.1 + 0.15 * Math.sin(i * 1.7 + 1.7)], [a, 2.1 + 0.15 * Math.sin(i * 1.7)]);
  }
  // arches close to the street corner
  for (let i = 0; i < 4; i++) {
    const c = 1.15 + i * 1.45, h = 0.75 + 0.2 * (i % 2);
    R(S, 2, i % 2 ? MORADO : AZUL, c - 0.68, c + 0.68, 0, h);
    arco(S, 2, i % 2 ? MORADO : AZUL, c, h, 0.02, 0.68, 0, 180, 10);
    R(S, 3, i % 2 ? SOL : ROSA, c - 0.4, c + 0.4, 0, h);
    arco(S, 3, i % 2 ? SOL : ROSA, c, h, 0.02, 0.4, 0, 180, 8);
    R(S, 4, NAVY, c - 0.17, c + 0.17, 0, h);
    arco(S, 4, NAVY, c, h, 0.02, 0.17, 0, 180, 6);
  }
  for (let i = 0; i < 5; i++) {
    const c = 7.4 + i * 2.7;
    arco(S, 2, i % 2 ? AZUL : VERDE, c, 0.02, 0.75, 1.2, 0, 180, 10);
    arco(S, 3, i % 2 ? NARANJA : CREMA, c, 0.02, 0.02, 0.55, 0, 180, 8);
    trazo(S, 4, i % 2 ? FUCSIA : NAVY, 0.16, [[c - 0.9, 1.45], [c - 0.45, 1.75], [c, 1.5], [c + 0.45, 1.3], [c + 0.9, 1.6]]);
  }
  const ventIzq = (a, b, y0, y1, nx, ny) => {
    caja(XL - 0.06, XL, y0, y1, a, b, 'liso', 0x55595a);
    ventana('izq', a, b, y0, y1, XL - 0.06, { vidrio: VIDRIO, marco: REJA, grosor: 0.05, saliente: 0.05, nx, ny });
  };
  ventIzq(9.4, 10.8, 2.75, 4.7, 6, 3);
  ventIzq(15.6, 18.2, 3.4, 4.7, 8, 2);
  // side service door
  caja(XL - 0.06, XL, 0, 2.15, 18.6, 19.6, 'metal', 0x8d9293);

  // ---------- back (inferred) ----------
  pano('fondo', XL, XR, 3.25, 5.0, ZB + 0.01, 'liso', 0xe2e0d8);
  [[2.2, 3.6], [4.9, 6.3], [7.6, 9.0]].forEach(w =>
    ventana('fondo', w[0], w[1], 3.65, 4.75, ZB + 0.01, { vidrio: VIDRIO, marco: REJA, nx: 3, ny: 1 }));
  ventana('fondo', 2.2, 3.8, 1.1, 2.3, 24.2, { vidrio: VIDRIO, marco: REJA, nx: 3, ny: 1 });
  ventana('fondo', 7.2, 8.8, 1.1, 2.3, 24.2, { vidrio: VIDRIO, marco: REJA, nx: 3, ny: 1 });
  caja(5, 6, 0, 2.15, 24.2, 24.25, 'metal', 0x7f8586);

  // ---------- right side: blank party wall ----------
  pano('der', ZF, ZB, 0, 5.0, XR + 0.005, 'concreto', 0xd8d6cf);
}

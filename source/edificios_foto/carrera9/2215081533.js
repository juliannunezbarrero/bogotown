export const medidas = { ancho: 15.6, fondo: 15.9, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x65747d, PARAPETO = 0x9b9ba1, NEGRO = 0x2b2d32;
  const ROSA = 0xb765b3, ROSA_MARCO = 0xc552ab, ROSA_OSC = 0x9f4f9c;
  const ROJO = 0x7c3a36, ROJO_OSC = 0x642d2b;
  const LADRILLO = 0xa9694c, CEMENTO = 0x918d83, REVOQUE = 0xb3aea0, ZINC = 0x96979a;
  const W = 15.4, XM = 8.2, D = 15.9;

  // ---------- main volumes ----------
  caja(0, XM, 0, 4.6, 0.25, D, 'liso', GRIS);
  caja(XM, 12.1, 0, 4.6, 0.25, D, 'concreto', REVOQUE);
  caja(12.1, W, 0, 4.6, 1.5, D, 'concreto', REVOQUE);
  caja(12.1, W, 3.85, 4.6, 0.25, 1.5, 'concreto', CEMENTO);
  caja(15.2, W, 0, 3.85, 0.25, 1.5, 'concreto', REVOQUE);

  // ---------- butterfly roof: side profiles, back and corrugated sheets ----------
  const yF = 5.2, yV = 4.68, yB = 5.3, zV = 8;
  for (const x of [0, W]) {
    const c = x === 0 ? 0x85837d : REVOQUE;
    cuad([x, 4.6, 0.25], [x, 4.6, zV], [x, yV, zV], [x, yF, 0.25], 'concreto', c);
    cuad([x, 4.6, zV], [x, 4.6, D], [x, yB, D], [x, yV, zV], 'concreto', c);
  }
  pano('fondo', 0, W, 4.6, yB, D, 'concreto', REVOQUE);
  const onda = (x0, x1, n, amp, za, ya, zb, yb, col) => {
    const s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * s, b = a + s;
      const ha = i % 2 ? amp : 0, hb = i % 2 ? 0 : amp;
      cuad([a, ya + ha, za], [b, ya + hb, za], [b, yb + hb, zb], [a, yb + ha, zb], 'metal', col);
    }
  };
  onda(0, W, 56, 0.07, 0.2, yF, zV, yV, 0x8b8b8a);
  onda(0, W, 56, 0.07, zV, yV, D, yB, 0x858583);
  // coping of the side wall
  cuad([W - 0.15, yF + 0.08, 0.25], [W + 0.08, yF + 0.08, 0.25], [W + 0.08, yV + 0.08, zV], [W - 0.15, yV + 0.08, zV], 'concreto', 0x77736b);
  cuad([W - 0.15, yV + 0.08, zV], [W + 0.08, yV + 0.08, zV], [W + 0.08, yB + 0.08, D], [W - 0.15, yB + 0.08, D], 'concreto', 0x77736b);

  // ---------- roller shutters ----------
  const persiana = (a0, a1, y0, y1, col, osc, marco) => {
    caja(a0, a1, y0, y1, 0.14, 0.27, 'metal', col);
    const top = y1 - 0.36;
    const n = Math.floor((top - y0) / 0.16);
    const h = (top - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + 0.08, a1 - 0.08, y0 + i * h + 0.025, y0 + (i + 1) * h - 0.015, 0.11, 0.15, 'metal', col);
    // ribbed housing on top
    caja(a0, a1, top, y1, 0.07, 0.15, 'metal', osc);
    const m = Math.floor((a1 - a0) / 0.14), w = (a1 - a0) / m;
    for (let i = 0; i < m; i++)
      pano('frente', a0 + i * w + 0.02, a0 + (i + 1) * w - 0.025, top + 0.03, y1 - 0.02, 0.06, 'metal', col);
    caja(a0, a0 + 0.09, y0, y1, 0.03, 0.16, 'metal', marco);
    caja(a1 - 0.09, a1, y0, y1, 0.03, 0.16, 'metal', marco);
  };

  // ---------- purple and grey unit ----------
  caja(0, 0.35, 0, 4.05, 0, 0.25, 'liso', GRIS);
  caja(3.3, 4.65, 0, 4.05, 0, 0.25, 'liso', GRIS);
  caja(7.8, XM, 0, 4.05, 0, 0.25, 'liso', GRIS);
  caja(0.35, 3.3, 3.68, 4.05, 0, 0.25, 'liso', GRIS);
  caja(4.65, 7.8, 3.68, 4.05, 0, 0.25, 'liso', GRIS);
  persiana(0.35, 3.3, 0.04, 3.68, ROSA, ROSA_OSC, ROSA_MARCO);
  persiana(4.65, 7.8, 0.04, 3.68, ROSA, ROSA_OSC, ROSA_MARCO);
  // projecting plain parapet
  caja(0, XM, 4.05, 5.3, -0.45, 0.25, 'concreto', PARAPETO);
  caja(0, XM, 5.3, 5.35, -0.48, 0.28, 'concreto', 0x7f8084);
  caja(0, XM, 3.95, 4.06, -0.4, 0.02, 'liso', 0x41474d);
  caja(0, 0.28, 3.7, 4.06, -0.45, 0.02, 'liso', NEGRO);
  caja(7.8, XM, 3.7, 4.06, -0.45, 0.02, 'liso', NEGRO);
  // lamp hanging under the parapet
  caja(3.78, 4.05, 3.62, 3.96, -0.3, 0.02, 'metal', NEGRO);
  caja(3.8, 4.03, 3.48, 3.62, -0.36, -0.08, 'metal', 0x4b4d50);
  // electricity meter box
  caja(3.62, 4.3, 1.2, 1.92, -0.07, 0.02, 'metal', 0xb0aca0);
  ventana('frente', 3.7, 3.92, 1.6, 1.84, -0.07, {vidrio: 0x25282b, marco: 0x77756e, grosor: 0.03, saliente: 0.02});
  ventana('frente', 4.0, 4.22, 1.6, 1.84, -0.07, {vidrio: 0x25282b, marco: 0x77756e, grosor: 0.03, saliente: 0.02});
  pano('frente', 3.94, 3.98, 1.35, 1.45, -0.075, 'metal', 0x44443f);

  // ---------- exposed brick unit ----------
  caja(XM, XM + 0.15, 0, 3.85, 0, 0.25, 'concreto', 0x6d6a66);
  caja(11.15, 12.1, 0, 3.85, 0, 0.27, 'concreto', 0x9a9484);
  caja(15.25, W, 0, 3.85, 0, 0.27, 'ladrillo', LADRILLO);
  caja(XM, W, 3.85, 4.06, -0.08, 0.27, 'concreto', CEMENTO);
  caja(XM, 11.85, 4.06, 5.27, 0, 0.27, 'ladrillo', LADRILLO);
  caja(12.05, W, 4.06, 5.27, 0, 0.27, 'ladrillo', LADRILLO);
  caja(11.85, 12.05, 4.06, 5.27, 0.06, 0.27, 'concreto', 0x7f7a71);
  // mortar smears and paler bricks
  for (let i = 0; i < 13; i++) {
    const a = 8.45 + ((i * 37) % 65) / 10, r = (i * 5) % 9;
    if (a > 11.4 && a < 12.1) continue;
    pano('frente', a, a + 0.3, 4.12 + r * 0.12, 4.21 + r * 0.12, -0.008, 'ladrillo', i % 2 ? 0xc08a68 : 0x8b4f39);
  }
  persiana(XM + 0.15, 11.15, 0.04, 3.85, ROJO, ROJO_OSC, ROJO_OSC);
  // half-open shutter with a dark interior behind
  persiana(12.1, 15.25, 2.5, 3.85, ROJO, ROJO_OSC, ROJO_OSC);
  caja(12.1, 15.25, 2.42, 2.52, 0.08, 0.2, 'metal', 0x4c2422);
  caja(13.6, 13.78, 2.6, 2.7, 0.07, 0.13, 'metal', 0x1d1b1b);
  caja(12.1, 12.18, 0, 2.5, 0.04, 0.27, 'metal', ROJO_OSC);
  caja(15.17, 15.25, 0, 2.5, 0.04, 0.27, 'metal', ROJO);
  pano('frente', 12.1, 15.2, 0, 3.85, 1.47, 'vidrio', 0x17191b);
  caja(12.1, 15.2, 0, 0.04, 0.2, 1.5, 'concreto', 0x55524d);

  // loose, wavy roofing sheets over the front
  onda(9.35, 12.5, 8, 0.24, -0.55, 5.24, 2.4, 5.2, ZINC);
  onda(12.4, 15.55, 8, 0.2, -0.5, 5.22, 2.4, 5.18, 0xa5a6a8);
  // the displaced, tilted sheet by the parapet
  cuad([7.1, 5.3, -0.2], [7.85, 5.85, -0.35], [7.85, 5.5, 1.9], [7.1, 5.15, 1.9], 'metal', 0x77777a);
  cuad([7.85, 5.85, -0.35], [8.15, 5.6, -0.35], [8.15, 5.25, 1.9], [7.85, 5.5, 1.9], 'metal', 0x8b8b8e);
  cuad([8.15, 5.6, -0.35], [8.8, 5.85, -0.35], [8.8, 5.5, 1.9], [8.15, 5.25, 1.9], 'metal', 0x6e6e71);
  cuad([8.8, 5.85, -0.35], [9.1, 5.25, 0.1], [9.1, 5.1, 1.9], [8.8, 5.5, 1.9], 'metal', 0x88888b);

  // ---------- right side facade ----------
  caja(W - 0.05, W + 0.04, 0, 3.8, 0, 2.9, 'ladrillo', LADRILLO);
  caja(W - 0.05, W + 0.07, 3.8, 4.02, 0, 2.9, 'concreto', CEMENTO);
  caja(W - 0.05, W + 0.04, 4.02, 5.1, 0, 2.9, 'ladrillo', 0xa3654a);
  caja(W - 0.05, W + 0.04, 0, 4.7, 7.9, 8.15, 'concreto', 0x9d988b);
  pano('der', 2.9, D, 0, 0.3, W + 0.006, 'concreto', 0x77746c);
  // damp stains
  for (let i = 0; i < 9; i++) {
    const z = 3.4 + i * 1.33;
    if (z > 11.7 && z < 13.9) continue;
    const l = 0.5 + ((i * 7) % 5) * 0.2;
    pano('der', z, z + 0.28, 4.58 - l, 4.58, W + 0.006, 'concreto', i % 2 ? 0x98937f : 0xa19c8e);
  }
  // barred window
  ventana('der', 12.2, 13.8, 2.85, 4.15, W, {vidrio: 0x4d555a, marco: 0x6b6860, nx: 4, ny: 3});
  caja(W - 0.02, W + 0.1, 2.75, 2.84, 12.1, 13.9, 'concreto', CEMENTO);

  // ---------- graffiti ----------
  const g = (k, pts, col) => {
    const x = W + 0.012 + k * 0.008;
    cuad([x, pts[0][1], pts[0][0]], [x, pts[1][1], pts[1][0]], [x, pts[2][1], pts[2][0]], [x, pts[3][1], pts[3][0]], 'liso', col);
  };
  const disco = (k, zc, yc, rz, ry, n, col) => {
    const w = t => Math.max(0.03, Math.sqrt(Math.max(0, 1 - t * t)));
    for (let i = 0; i < n; i++) {
      const t0 = -1 + 2 * i / n, t1 = -1 + 2 * (i + 1) / n;
      g(k, [[zc - rz * w(t0), yc + ry * t0], [zc + rz * w(t0), yc + ry * t0],
            [zc + rz * w(t1), yc + ry * t1], [zc - rz * w(t1), yc + ry * t1]], col);
    }
  };
  // blue-grey shapes
  g(0, [[3.0, 0.3], [6.2, 0.3], [6.0, 2.3], [3.0, 2.65]], 0x55646f);
  disco(1, 4.0, 1.75, 0.8, 0.75, 8, 0x7e909b);
  disco(2, 4.0, 1.75, 0.45, 0.42, 6, 0x3a444c);
  g(1, [[4.7, 0.5], [5.2, 0.5], [6.0, 2.1], [5.4, 2.2]], 0x2d343a);
  g(1, [[5.3, 0.5], [5.8, 0.4], [5.0, 1.8], [4.7, 1.5]], 0x8fa0aa);
  // owl
  disco(1, 7.8, 1.4, 1.75, 1.25, 12, 0x3f464b);
  disco(2, 7.8, 1.4, 1.6, 1.12, 12, 0x9b9f9f);
  for (let i = 0; i < 9; i++) {
    const z = 6.6 + i * 0.3;
    g(3, [[z, 0.75], [z + 0.09, 0.75], [z + 0.05, 1.15], [z - 0.04, 1.15]], 0x4a5053);
  }
  for (const z of [7.2, 8.4]) {
    disco(3, z, 1.7, 0.5, 0.48, 8, 0x33383c);
    disco(4, z, 1.7, 0.38, 0.36, 8, 0xd3d3cc);
    disco(5, z, 1.7, 0.17, 0.17, 6, 0x202325);
  }
  g(4, [[7.76, 1.0], [7.84, 1.0], [8.0, 1.5], [7.6, 1.5]], 0x2b2e30);
  g(4, [[6.6, 2.05], [7.75, 1.95], [7.75, 2.1], [6.4, 2.4]], 0x2f3437);
  g(4, [[7.85, 1.95], [9.0, 2.05], [9.2, 2.4], [7.85, 2.1]], 0x2f3437);
  // orange lettering: blocks with a dark shadow
  const NAR = 0xc98468, SOM = 0x3e4347;
  g(2, [[9.7, 0.35], [15.75, 0.4], [15.6, 1.9], [9.9, 2.2]], 0x6b7478);
  const trazo = (pts) => {
    g(3, pts.map((p, i) => [p[0] + (i === 0 || i === 3 ? -0.07 : 0.09), p[1] + (i < 2 ? -0.08 : 0.06)]), SOM);
    g(4, pts, NAR);
  };
  trazo([[9.9, 0.55], [10.3, 0.55], [10.6, 2.3], [10.2, 2.3]]);
  trazo([[10.5, 0.55], [11.1, 0.8], [11.3, 1.8], [10.8, 2.25]]);
  trazo([[11.4, 0.5], [11.8, 0.5], [12.0, 2.2], [11.6, 2.2]]);
  trazo([[11.95, 0.5], [12.6, 0.6], [12.6, 0.9], [11.95, 0.85]]);
  trazo([[12.05, 1.2], [12.6, 1.25], [12.65, 1.55], [12.1, 1.5]]);
  trazo([[12.1, 1.85], [12.75, 1.9], [12.8, 2.25], [12.15, 2.2]]);
  trazo([[12.95, 0.5], [13.25, 0.5], [13.4, 2.1], [13.1, 2.2]]);
  trazo([[13.4, 1.0], [13.7, 1.0], [13.9, 2.0], [13.5, 2.0]]);
  trazo([[13.95, 0.5], [14.25, 0.5], [14.3, 2.1], [14.0, 2.1]]);
  trazo([[14.5, 0.5], [15.4, 0.6], [15.4, 0.95], [14.5, 0.85]]);
  trazo([[15.05, 0.95], [15.4, 0.95], [15.0, 1.6], [14.6, 1.55]]);
  trazo([[14.55, 1.55], [15.4, 1.65], [15.45, 2.0], [14.6, 1.95]]);

  // ---------- back (inferred) ----------
  ventana('fondo', 2.2, 3.8, 2.5, 3.7, D - 0.08, {vidrio: 0x4d555a, marco: 0x6b6860, nx: 3, ny: 2, saliente: 0.07});
  ventana('fondo', 10.8, 12.4, 2.5, 3.7, D - 0.08, {vidrio: 0x4d555a, marco: 0x6b6860, nx: 3, ny: 2, saliente: 0.07});

  // ---------- rooftop post ----------
  caja(4.95, 5.1, 4.5, 7.4, 8.4, 8.55, 'concreto', 0x6f6c66);
  caja(4.8, 5.25, 4.5, 4.95, 8.25, 8.7, 'concreto', 0x7d7a73);
}

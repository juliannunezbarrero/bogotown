export const medidas = { ancho: 11.2, fondo: 26.8, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf1f1ef, G = 0xcfd1d2, SOF = 0xdededc, AZ = 0x1c50b4, NAVY = 0x17264f;
  const MARCO = 0xc9cccd, VID = 0x46525b, FROST = 0xa9b0b5, CRUZ = 0x3a4046;
  const T1 = 0xb5754f, T2 = 0x9c5f40, DK = 0x33363b;
  const ZB = 15.6;

  // box attached to a front or left face, projecting d outward
  function box(cara, a0, a1, y0, y1, p, d, mat, col){
    const lo = Math.min(a0, a1), hi = Math.max(a0, a1);
    if (cara === 'frente') caja(lo, hi, y0, y1, p - d, p, mat, col);
    else caja(p - d, p, y0, y1, lo, hi, mat, col);
  }
  function cruz(cara, a, y, s, p, col){
    const t = s * 0.17;
    pano(cara, a - s / 2, a + s / 2, y - t, y + t, p, 'liso', col);
    pano(cara, a - t, a + t, y - s / 2, y + s / 2, p - 0.004, 'liso', col);
  }
  // window in three horizontal bands, the middle one frosted with crosses
  function vent(cara, a0, a1, y0, y1, p, nx, lado){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07, nx: nx, ny: 3});
    const h = (y1 - y0) / 3, b0 = y0 + h + 0.03, b1 = y0 + 2 * h - 0.03;
    pano(cara, a0 + 0.07, a1 - 0.07, b0, b1, p - 0.045, 'liso', FROST);
    const w = a1 - a0, s = Math.min(0.17, (b1 - b0) / 2.3);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++){
      const u = 0.14 + i * 0.19 + j * 0.095;
      if (u > w * 0.6) continue;
      const a = lado > 0 ? a1 - u - 0.04 : a0 + u + 0.04;
      cruz(cara, a, b0 + (b1 - b0) * (0.27 + 0.46 * j), s, p - 0.052, CRUZ);
    }
  }
  function junta(cara, y, p, segs){
    for (const s of segs) pano(cara, s[0], s[1], y - 0.015, y + 0.015, p - 0.008, 'liso', G);
  }

  // ---------- GROUND FLOOR, with chamfered corner ----------
  caja(0.95, 11.15, 0, 2.85, 2.3, ZB, 'liso', W);
  caja(2.1, 11.15, 0, 2.85, 0.9, 2.3, 'liso', W);
  cuad([2.1, 0, 0.9], [0.95, 0, 2.3], [0.95, 2.85, 2.3], [2.1, 2.85, 0.9], 'liso', W);
  // glazed double door on the chamfer
  const nx = -0.773, nz = -0.635;
  const C = (t, y, d) => [2.1 - 1.15 * t + nx * d, y, 0.9 + 1.4 * t + nz * d];
  const ch = (t0, t1, y0, y1, d, m, c) => cuad(C(t0, y0, d), C(t1, y0, d), C(t1, y1, d), C(t0, y1, d), m, c);
  ch(0.08, 0.92, 0.08, 2.5, 0.02, 'vidrio', VID);
  for (const t of [0.08, 0.28, 0.48, 0.70, 0.89]) ch(t, t + 0.035, 0.08, 2.5, 0.045, 'metal', MARCO);
  for (const y of [0.08, 0.68, 1.28, 1.88, 2.44]) ch(0.08, 0.925, y, y + 0.05, 0.05, 'metal', MARCO);

  // ---------- UPPER FLOOR ----------
  caja(0.5, 4.4, 2.85, 5.7, 0.8, ZB, 'liso', W);
  caja(4.4, 11.15, 2.85, 5.7, 0.5, ZB, 'liso', W);
  techo(0.5, 11.15, 0.8, ZB, 5.7, 'liso', W);
  // undersides of the overhangs
  cuad([0.5, 2.845, 0.8], [4.4, 2.845, 0.8], [4.4, 2.845, 2.3], [0.5, 2.845, 2.3], 'liso', SOF);
  cuad([0.5, 2.845, 2.3], [0.95, 2.845, 2.3], [0.95, 2.845, ZB], [0.5, 2.845, ZB], 'liso', SOF);
  cuad([4.4, 2.845, 0.5], [11.15, 2.845, 0.5], [11.15, 2.845, 0.9], [4.4, 2.845, 0.9], 'liso', SOF);

  // gable walls, front and back
  for (const z of [0.8, ZB])
    cuad([0.5, 5.7, z], [4.4, 5.7, z], [4.4, 6.05, z], [3.8, 6.85, z], 'liso', W);
  for (const z of [0.5, ZB])
    cuad([4.4, 5.7, z], [11.15, 5.7, z], [7.5, 7.15, z], [4.4, 6.05, z], 'liso', W);
  cuad([4.4, 5.7, 0.5], [4.4, 5.7, 0.8], [4.4, 6.05, 0.8], [4.4, 6.05, 0.5], 'liso', W);

  // ---------- CLAY TILE ROOF ----------
  function falda(xa, ya, xb, yb, z0, z1){
    const n = Math.round((z1 - z0) / 0.24), d = (z1 - z0) / n, e = 0.08;
    for (let i = 0; i < n; i++){
      const a = z0 + i * d, b = a + d;
      const ha = e + (i % 2 ? 0.07 : 0), hb = e + (i % 2 ? 0 : 0.07);
      cuad([xa, ya + ha, a], [xb, yb + ha, a], [xb, yb + hb, b], [xa, ya + hb, b], 'liso', i % 2 ? T2 : T1);
    }
    for (const z of [z0, z1]){
      // tile edge and white fascia
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + e, z], [xa, ya + e, z], 'liso', T2);
      cuad([xa, ya - 0.2, z], [xb, yb - 0.2, z], [xb, yb, z], [xa, ya, z], 'liso', W);
    }
    // sloped soffit of the front overhang
    cuad([xa, ya - 0.2, z0], [xb, yb - 0.2, z0], [xb, yb - 0.2, z0 + 0.32], [xa, ya - 0.2, z0 + 0.32], 'liso', SOF);
  }
  const ZF = ZB + 0.1;
  falda(0.25, 5.70, 3.8, 6.88, 0.5, ZF);
  falda(3.8, 6.88, 4.4, 6.08, 0.5, ZF);
  falda(4.4, 6.08, 7.5, 7.18, 0.2, ZF);
  falda(7.5, 7.18, 11.18, 5.74, 0.2, ZF);
  // ridge caps
  caja(3.7, 3.9, 6.86, 7.05, 0.46, ZF, 'liso', T2);
  caja(7.4, 7.6, 7.16, 7.35, 0.16, ZF, 'liso', T2);
  caja(3.69, 3.91, 6.85, 7.08, 0.42, 0.6, 'liso', 0x5d4a3e);
  caja(7.39, 7.61, 7.15, 7.38, 0.12, 0.3, 'liso', 0x5d4a3e);
  // side eave / gutter, right edge
  caja(0.22, 0.52, 5.5, 5.7, 0.5, ZF, 'liso', W);
  caja(11.0, 11.18, 5.5, 5.75, 0.25, ZF, 'liso', W);

  // ---------- WHITE CANOPY over the corner ----------
  inclinado(0.3, 4.38, 2.95, 0.02, 3.6, 0.8, 'liso', 0xf8f8f7);
  caja(0.3, 4.38, 2.83, 2.95, 0.02, 0.8, 'liso', W);
  cuad([0.3, 2.95, 0.02], [0.3, 2.95, 0.8], [0.3, 3.6, 0.8], [0.3, 3.6, 0.79], 'liso', W);
  cuad([4.38, 2.95, 0.02], [4.38, 2.95, 0.8], [4.38, 3.6, 0.8], [4.38, 3.6, 0.79], 'liso', W);

  // ---------- MAIN FACADE ----------
  vent('frente', 0.55, 2.3, 4.05, 5.35, 0.8, 1, 1);
  vent('frente', 5.45, 7.3, 4.1, 5.4, 0.5, 1, 1);
  vent('frente', 8.35, 10.3, 4.1, 5.4, 0.5, 1, 1);
  vent('frente', 3.25, 5.1, 0.65, 2.5, 0.9, 1, 1);
  vent('frente', 8.45, 10.5, 0.65, 2.5, 0.9, 1, 1);
  // door and step
  ventana('frente', 6.8, 7.7, 0.28, 2.5, 0.9, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 1, ny: 4});
  caja(7.58, 7.62, 1.1, 1.5, 0.78, 0.9, 'metal', 0x9a9da0);
  caja(6.7, 7.85, 0, 0.26, 0.5, 0.9, 'concreto', 0xc9c4b8);
  // shallow joints in the render
  junta('frente', 5.6, 0.5, [[4.4, 11.15]]);
  junta('frente', 4.97, 0.5, [[4.4, 5.43], [7.32, 8.33], [10.32, 11.15]]);
  junta('frente', 3.02, 0.5, [[4.4, 11.15]]);
  junta('frente', 5.5, 0.8, [[0.5, 4.4]]);
  junta('frente', 4.92, 0.8, [[2.32, 4.4]]);
  junta('frente', 4.0, 0.8, [[2.32, 4.4]]);
  junta('frente', 1.5, 0.9, [[2.1, 3.23], [5.12, 6.78], [7.72, 8.43], [10.52, 11.15]]);
  // no-parking plate, vent grille, downpipe, small camera at the valley
  aviso('frente', 5.78, 6.12, 0.95, 1.35, 0.88, 'P', {fondo: 0xf4f4f4, tinta: 0xb3262b});
  pano('frente', 2.75, 2.9, 0.25, 0.36, 0.885, 'liso', 0x77736b);
  caja(11.05, 11.13, 2.85, 5.6, 0.42, 0.5, 'metal', 0xd8d8d6);
  caja(4.28, 4.4, 5.55, 5.7, 0.68, 0.8, 'liso', 0x6b5a4c);

  // ---------- LOGO, front and side ----------
  function logo(cara, a, dir, p){
    const U = u => a + dir * u;
    const seg = (u0, u1) => [Math.min(U(u0), U(u1)), Math.max(U(u0), U(u1))];
    let s = seg(0, 2.95);
    aviso(cara, s[0], s[1], 3.24, 3.76, p - 0.03, 'MASCOTAS', {fondo: W, tinta: AZ});
    box(cara, U(0), U(1.87), 3.09, 3.21, p, 0.06, 'liso', NAVY);
    s = seg(0.35, 1.55);
    aviso(cara, s[0], s[1], 3.1, 3.2, p - 0.068, 'CLINICA VETERINARIA', {fondo: NAVY, tinta: 0x5f8fe0});
    s = seg(1.93, 2.95);
    aviso(cara, s[0], s[1], 3.05, 3.23, p - 0.03, 'EXPRESS', {fondo: W, tinta: NAVY});
    // curved tail rising from the O
    const t = [[1.72, 3.72], [1.63, 3.84], [1.58, 3.97], [1.62, 4.08], [1.72, 4.13], [1.83, 4.08]];
    for (let i = 0; i < t.length; i++)
      box(cara, U(t[i][0] - 0.06), U(t[i][0] + 0.06), t[i][1] - 0.075, t[i][1] + 0.075, p, 0.06, 'liso', NAVY);
    const c = [[1.17, 3.98], [1.32, 3.98], [1.46, 4.02], [1.32, 3.85], [1.46, 3.87]];
    for (const q of c) cruz(cara, U(q[0]), q[1], 0.12, p - 0.03, 0x2f6fd6);
  }
  logo('frente', 6.45, 1, 0.5);
  logo('izq', 10.1, -1, 0.5);

  // ---------- LEFT SIDE FACADE ----------
  vent('izq', 0.85, 3.6, 4.05, 5.35, 0.5, 2, -1);
  vent('izq', 5.0, 7.2, 4.05, 5.35, 0.5, 2, -1);
  vent('izq', 9.8, 11.9, 4.05, 5.35, 0.5, 1, -1);
  vent('izq', 12.9, 14.8, 4.05, 5.35, 0.5, 1, -1);
  vent('izq', 4.2, 6.4, 0.65, 2.5, 0.95, 1, -1);
  vent('izq', 9.0, 11.1, 0.65, 2.5, 0.95, 1, -1);
  // white grille gate
  ventana('izq', 12.1, 14.8, 0.05, 2.45, 0.95, {vidrio: 0x8d979d, marco: 0xf2f2f0, grosor: 0.1, saliente: 0.08, nx: 8, ny: 5});
  box('izq', 13.4, 13.52, 0.05, 2.45, 0.95, 0.1, 'liso', W);
  aviso('izq', 7.5, 7.85, 0.95, 1.35, 0.93, 'P', {fondo: 0xf4f4f4, tinta: 0xb3262b});
  junta('izq', 4.92, 0.5, [[3.62, 4.98], [7.22, 9.78], [11.92, 12.88], [14.82, ZB]]);
  junta('izq', 3.0, 0.5, [[0.8, ZB]]);
  junta('izq', 1.5, 0.95, [[2.3, 4.18], [6.42, 8.98], [11.12, 12.08], [14.82, ZB]]);

  // ---------- RIGHT PARTY WALL ----------
  for (const y of [1.5, 3.0, 4.95])
    pano('der', 0.95, ZB, y - 0.015, y + 0.015, 11.158, 'liso', G);

  // ---------- SIDE YARD WALL AND DARK REAR VOLUMES ----------
  caja(0.7, 0.92, 0, 2.85, ZB, 21, 'liso', W);
  caja(0.66, 0.96, 2.85, 2.93, ZB, 21, 'liso', G);
  caja(0.92, 3.6, 0, 0.1, ZB, 21, 'concreto', 0xa8a49a);
  caja(3.6, 11.15, 0, 5.5, ZB, 21, 'liso', DK);
  caja(0.45, 11.15, 0, 2.9, 21, 26.65, 'liso', W);
  caja(0.45, 11.15, 2.9, 5.6, 21, 26.65, 'liso', DK);
  techo(3.6, 11.15, ZB, 21, 5.5, 'concreto', 0x77787a);
  techo(0.45, 11.15, 21, 26.65, 5.6, 'concreto', 0x77787a);
  // parapets
  caja(0.45, 0.65, 5.6, 5.95, 21, 26.65, 'liso', DK);
  caja(10.95, 11.15, 5.6, 5.95, 21, 26.65, 'liso', DK);
  caja(0.65, 10.95, 5.6, 5.95, 26.45, 26.65, 'liso', DK);
  caja(0.65, 10.95, 5.6, 5.95, 21, 21.2, 'liso', DK);
  // white pier with red emblem
  caja(0.37, 0.45, 2.9, 5.95, 21, 21.9, 'liso', W);
  cuad([0.35, 3.5, 21.45], [0.35, 4.0, 21.12], [0.35, 4.6, 21.45], [0.35, 4.0, 21.78], 'liso', 0xc4252c);
  const osc = {vidrio: 0x39434b, marco: 0x202226, nx: 2, ny: 1};
  ventana('izq', 22.4, 24.0, 3.4, 5.1, 0.45, osc);
  ventana('izq', 24.6, 26.2, 3.4, 5.1, 0.45, osc);
  ventana('izq', 16.8, 19.8, 3.3, 5.0, 3.6, {vidrio: 0x39434b, marco: 0x202226, nx: 3, ny: 1});
  ventana('izq', 22.2, 23.3, 0.05, 2.3, 0.45, {vidrio: 0x39434b, marco: 0x55585c, nx: 1, ny: 2});
  ventana('izq', 24.2, 26.0, 0.9, 2.2, 0.45, osc);
  // rear facade
  rejilla(1.0, 10.6, 3.4, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.65, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  // rooftop water tank
  caja(5.0, 6.2, 5.6, 6.7, 22.6, 23.8, 'liso', 0x25272a);
}

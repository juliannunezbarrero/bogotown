export const medidas = { ancho: 22.8, fondo: 9.0, alto: 7.02 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xf1f1ee, K = 0x24242a, G = 0x4b4d54, V = 0x56646c, T = 0x9a5546, C = 0x9b988f;
  const F = 8.9; // back wall plane

  // ---------- TWO-STOREY HOUSE ----------
  const hx0 = 2.9, hx1 = 11.2, xr = 7.05, ye = 5.6, yr = 6.8, t = 0.22;
  caja(hx0, hx1, 0, ye, 0, F, 'liso', W);
  for (const z of [0, F])
    cuad([xr, ye, z], [hx1, ye, z], [xr, yr, z], [hx0, ye, z], 'liso', W);

  // gable roof, ridge perpendicular to the main street
  const s = (yr - ye) / (xr - hx0);
  const xl = 2.3, xd = 11.5, yl = ye - s * (hx0 - xl), yd = ye - s * (xd - hx1);
  const zf = -0.55, zb = 9.0;
  for (const [xe, y] of [[xl, yl], [xd, yd]]) {
    cuad([xe, y + t, zf], [xr, yr + t, zf], [xr, yr + t, zb], [xe, y + t, zb], 'liso', 0x3a3b40);
    cuad([xe, y, zf], [xr, yr, zf], [xr, yr, zb], [xe, y, zb], 'liso', K);
    cuad([xe, y, zf], [xr, yr, zf], [xr, yr + t, zf], [xe, y + t, zf], 'liso', K);
    cuad([xe, y, zb], [xr, yr, zb], [xr, yr + t, zb], [xe, y + t, zb], 'liso', K);
    cuad([xe, y, zf], [xe, y, zb], [xe, y + t, zb], [xe, y + t, zf], 'liso', K);
  }

  // corner windows, main street side
  const o = {vidrio: V, marco: K, grosor: 0.11, saliente: 0.14};
  ventana('frente', 3.25, 5.35, 3.85, 5.4, 0, {...o, nx: 1, ny: 1});
  ventana('frente', 3.25, 5.35, 1.1, 3.1, 0, {...o, nx: 1, ny: 1});
  caja(3.15, 5.5, 1.0, 1.1, -0.2, 0.05, 'liso', G);
  // black band wrapping the corner
  caja(2.65, 5.5, 3.4, 3.85, -0.25, 0.05, 'liso', K);
  caja(2.65, 2.95, 3.4, 3.85, 0.05, 2.9, 'liso', K);

  // tall narrow window
  ventana('frente', 7.35, 8.3, 2.8, 5.75, 0, {...o, grosor: 0.13, nx: 1, ny: 4});
  caja(9.3, 9.5, 4.3, 4.55, -0.08, 0.02, 'metal', 0xb9b9b5);

  // side street facade (left)
  ventana('izq', 0.4, 2.7, 3.85, 5.3, hx0, {...o, nx: 3, ny: 1});
  ventana('izq', 0.4, 2.7, 1.1, 3.05, hx0, {...o, nx: 3, ny: 1});
  ventana('izq', 5.95, 8.75, 3.75, 5.25, hx0, {...o, nx: 1, ny: 1});
  ventana('izq', 5.95, 8.75, 1.05, 3.0, hx0, {...o, nx: 1, ny: 1});
  // side lights with a transom, next to the large panes
  for (const y of [3.75, 1.05]) {
    caja(hx0 - 0.13, hx0 + 0.02, y, y + 1.5, 6.5, 6.57, 'liso', K);
    caja(hx0 - 0.13, hx0 + 0.02, y + 1.0, y + 1.06, 5.98, 6.55, 'liso', K);
  }
  // downpipes
  for (const z of [2.85, 5.85]) {
    caja(hx0 - 0.09, hx0 + 0.02, 3.0, 5.25, z - 0.045, z + 0.045, 'liso', 0xe6e6e2);
    caja(xl + 0.05, hx0 + 0.02, 5.25, 5.37, z - 0.06, z + 0.06, 'liso', 0xe6e6e2);
  }

  // entrance porch
  caja(2.2, hx0 + 0.02, 2.55, 2.95, 2.95, 5.15, 'liso', K);
  caja(2.35, hx0 + 0.02, 0, 2.55, 4.95, 5.12, 'liso', K);
  caja(hx0 - 0.06, hx0 + 0.02, 0.45, 2.55, 3.1, 4.95, 'liso', 0x30282a);
  ventana('izq', 3.15, 3.65, 0.6, 2.4, hx0 - 0.06, {vidrio: V, marco: K});
  caja(hx0 - 0.1, hx0, 1.35, 1.5, 3.85, 3.92, 'metal', 0xc0b080);
  // tiled yard and steps
  caja(0.2, hx0, 0, 0.12, 0.2, F, 'ladrillo', T);
  caja(1.4, hx0, 0.12, 0.24, 2.95, 5.6, 'ladrillo', T);
  caja(1.75, hx0, 0.24, 0.36, 2.95, 5.6, 'ladrillo', T);
  caja(2.1, hx0, 0.36, 0.48, 2.95, 5.6, 'ladrillo', T);

  // ---------- FRONT YARD FENCE ----------
  // main street side
  caja(0, hx0, 0, 0.6, 0, 0.2, 'liso', W);
  caja(0, 0.3, 0.6, 1.85, 0, 0.2, 'liso', W);
  caja(2.65, hx0, 0.6, 1.85, 0, 0.2, 'liso', W);
  caja(0, hx0, 1.85, 2.02, 0, 0.2, 'liso', W);
  caja(0, hx0, 2.02, 2.12, -0.05, 0.25, 'liso', G);
  baranda('frente', 0.3, 2.65, 0.6, 0.1, {alto: 1.25, color: 0x18181b, cada: 0.13});
  // side street
  const pan = (z0, z1, a, b) => {
    caja(0, 0.2, 0, 0.6, z0, z1, 'liso', W);
    caja(0, 0.2, 0.6, 1.85, z0, a, 'liso', W);
    caja(0, 0.2, 0.6, 1.85, b, z1, 'liso', W);
    caja(0, 0.2, 1.85, 2.02, z0, z1, 'liso', W);
    caja(0, 0.25, 2.02, 2.12, z0, z1, 'liso', K);
    baranda('izq', a, b, 0.6, 0.1, {alto: 1.25, color: 0x18181b, cada: 0.13});
    caja(0.08, 0.12, 1.2, 1.24, a, b, 'metal', 0x18181b);
  };
  pan(0.2, 3.2, 0.4, 2.9);
  pan(6.1, F, 6.4, 8.65);
  // gate, slightly taller
  caja(0, 0.25, 2.12, 2.32, 3.0, 6.3, 'liso', K);
  caja(0, 0.2, 2.02, 2.14, 3.2, 6.1, 'liso', W);
  caja(0, 0.2, 0, 0.06, 3.2, 6.1, 'ladrillo', T);
  for (const z of [3.2, 4.1, 4.65, 6.02])
    caja(0.05, 0.15, 0.04, 2.04, z, z + 0.08, 'metal', K);
  for (const y of [0.1, 1.05])
    caja(0.07, 0.13, y, y + 0.07, 3.2, 6.1, 'metal', K);
  baranda('izq', 3.28, 6.02, 0.06, 0.1, {alto: 1.96, color: 0x18181b, cada: 0.13});
  caja(-0.0, 0.1, 1.15, 1.4, 2.93, 3.1, 'metal', K);

  // ---------- LOW WING: LONG BLANK WALL ----------
  const a = 11.2, b = 16.2, c = 19.2, d = 22.8;
  caja(a, b, 0, 3.6, 0, F, 'liso', W);
  techo(a, b, 0.2, F, 3.61, 'concreto', C);
  caja(a, b, 3.6, 4.12, 0, 0.2, 'liso', W);
  caja(a, b, 4.12, 4.24, -0.06, 0.25, 'liso', G);
  caja(a, b, 2.88, 3.0, -0.1, 0.02, 'liso', G);
  aviso('frente', 15.5, 15.95, 1.75, 2.04, -0.03, 'Casa', {fondo: 0xc9c1a4, tinta: 0x7a6d4c});
  caja(15.5, 15.95, 1.75, 2.04, -0.025, 0.01, 'liso', 0xc9c1a4);

  // ---------- GARAGE BAY ----------
  caja(b, c, 0, 4.0, 0.12, F, 'liso', W);
  techo(b, c, 0.3, F, 4.01, 'concreto', C);
  caja(b, c, 3.1, 4.62, 0, 0.25, 'liso', W);
  // raised parapet outline
  caja(b - 0.05, c + 0.05, 4.62, 4.75, -0.07, 0.3, 'liso', G);
  caja(b - 0.05, b + 0.05, 4.12, 4.62, -0.07, 0.25, 'liso', G);
  caja(c - 0.05, c + 0.05, 3.4, 4.62, -0.07, 0.25, 'liso', G);
  // portal
  const dx0 = 16.52, dx1 = 18.95, dy = 2.35;
  caja(b, dx0, 0, 3.0, -0.16, 0.14, 'liso', W);
  caja(dx1, c, 0, 3.0, -0.16, 0.14, 'liso', W);
  caja(dx0, dx1, dy, 3.0, -0.12, 0.14, 'liso', W);
  caja(b - 0.08, c + 0.05, 3.0, 3.13, -0.26, 0.1, 'liso', G);
  aviso('frente', 17.6, 17.86, 2.53, 2.67, -0.145, '47A-66', {fondo: 0x15201c, tinta: 0xf0f0ea});
  caja(17.58, 17.88, 2.51, 2.69, -0.14, -0.1, 'liso', 0xd8d8cc);
  // ribbed metal door
  const P = 0x272030;
  caja(dx0, dx1, 0.05, dy, 0.03, 0.13, 'metal', P);
  caja(dx0, dx1, 0, 0.05, -0.15, 0.13, 'ladrillo', T);
  const n = 22, w = (dx1 - dx0) / n;
  for (let i = 0; i < n; i++)
    caja(dx0 + i * w + 0.02, dx0 + (i + 1) * w - 0.03, 0.38, dy - 0.06, 0.005, 0.04, 'metal', 0x2e2638);
  for (const x of [dx0, 17.27, 18.12, dx1 - 0.05])
    caja(x, x + 0.05, 0.05, dy, -0.02, 0.04, 'metal', 0x1c1724);
  caja(dx0, dx1, 0.33, 0.37, -0.01, 0.04, 'metal', 0x5a5262);
  caja(16.88, 17.08, 1.45, 1.67, -0.015, 0.04, 'metal', 0x1a1520);
  caja(17.36, 17.42, 1.08, 1.15, -0.05, 0.04, 'metal', 0xc8c4b4);

  // rooftop structure with green corrugated roof and vent
  caja(16.75, 18.75, 4.0, 4.95, 1.3, 4.6, 'concreto', 0xa8a594);
  inclinado(16.65, 18.85, 4.93, 1.15, 5.5, 2.95, 'metal', 0xa3ad72);
  inclinado(16.65, 18.85, 5.5, 2.95, 4.93, 4.75, 'metal', 0xa3ad72);
  for (const x of [16.75, 18.75])
    cuad([x, 4.93, 2.95], [x, 4.93, 4.6], [x, 5.48, 2.95], [x, 4.93, 1.3], 'liso', 0xa8a594);
  for (let i = 0; i <= 14; i++) {
    const x = 16.68 + i * 0.15;
    cuad([x, 4.95, 1.15], [x + 0.04, 4.95, 1.15], [x + 0.04, 5.52, 2.95], [x, 5.52, 2.95], 'metal', 0x858f58);
  }
  caja(16.95, 17.07, 5.2, 5.75, 2.7, 2.82, 'metal', 0x4a4a48);
  caja(16.83, 17.19, 5.75, 5.83, 2.58, 2.94, 'metal', 0x4a4a48);
  caja(b, b + 0.15, 4.0, 5.05, 0.8, 3.0, 'concreto', 0xa09d92);

  // ---------- RIGHT BAY WITH THE LARGE WINDOW ----------
  caja(c, d, 0, 2.95, 0, F, 'liso', W);
  techo(c, d, 0.2, F, 2.96, 'concreto', C);
  caja(c, d, 2.95, 3.4, 0, 0.2, 'liso', W);
  caja(d - 0.18, d, 2.95, 3.4, 0.2, F, 'liso', W);
  caja(c, d, 2.88, 3.0, -0.1, 0.02, 'liso', G);
  caja(22.45, d, 0, 2.88, -0.08, 0.02, 'liso', W);
  ventana('frente', 19.7, 22.2, 0.82, 2.7, 0, {vidrio: 0xc3d8cf, marco: 0x2b2d31, grosor: 0.08, saliente: 0.05});
  caja(19.62, 22.28, 0.74, 0.82, -0.05, 0.01, 'liso', W);
  caja(19.55, 19.67, 2.72, 2.85, -0.05, 0.01, 'metal', 0xb4b2a8);
  // timber screen on the roof terrace
  for (let i = 0; i < 6; i++)
    caja(c, 20.6, 2.98 + i * 0.13, 3.07 + i * 0.13, 2.5, 2.55, 'liso', 0xb0683a);
  for (const x of [c, 19.9, 20.54])
    caja(x, x + 0.06, 2.95, 3.76, 2.55, 2.61, 'liso', 0x8d5230);

  // drain outlets at the foot of the walls
  for (const x of [14.1, 19.35])
    caja(x, x + 0.1, 0.05, 0.15, -0.03, 0.02, 'liso', 0x222222);

  // ---------- BACK (inferred) ----------
  const r = {vidrio: V, marco: K, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1};
  ventana('fondo', 4.0, 5.8, 3.8, 5.1, F, r);
  ventana('fondo', 8.2, 10.0, 3.8, 5.1, F, r);
  ventana('fondo', 4.0, 5.8, 1.0, 2.3, F, r);
  ventana('fondo', 8.2, 10.0, 1.0, 2.3, F, r);
  ventana('fondo', 13.0, 14.6, 1.0, 2.2, F, r);
  ventana('fondo', 20.2, 21.6, 1.0, 2.2, F, r);
}

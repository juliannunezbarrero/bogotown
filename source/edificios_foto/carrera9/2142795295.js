export const medidas = { ancho: 13.4, fondo: 22, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa87c5e, B2 = 0x946a50, B3 = 0xb58a6b, DARK = 0x25272a, GL = 0x71808a;
  const GREEN = 0x6f8a6c, CREAM = 0xb5a27c, ROOF = 0x8a8379, SILL = 0xb39b83, CONC = 0xa5a29a;
  const H0 = 3.1, FH = 2.7, TOP = 13.3;

  // ---------- main volumes ----------
  // left wing (set back)
  caja(0, 3.4, H0, TOP, 1.45, 19.5, 'ladrillo', B);
  caja(0, 3.4, 0, H0, 1.9, 19.5, 'ladrillo', B);
  // main body, upper storeys overhanging the ground floor
  caja(3.4, 13.4, H0, TOP, 0.25, 19.5, 'ladrillo', B);
  caja(3.5, 13.4, 0, TOP, 19.5, 22, 'ladrillo', B);
  // ground floor of the main body
  caja(3.4, 9.3, 0, H0, 1.3, 19.5, 'ladrillo', B);
  caja(9.3, 13.4, 0, H0, 4.5, 19.5, 'ladrillo', B);
  caja(12.2, 13.4, 0, H0, 0, 4.5, 'ladrillo', B);

  // ---------- facade skin with recessed windows ----------
  function skin(x0, x1, cols, z0, z1, top) {
    let x = x0;
    for (const c of cols) {
      caja(x, c.a, H0, top, z0, z1, 'ladrillo', B);
      x = c.b;
      let y = H0;
      for (let k = 0; k < c.n; k++) {
        const b = H0 + FH * k;
        caja(c.a, c.b, y, b + c.lo, z0, z1, 'ladrillo', B);
        y = b + c.hi;
      }
      caja(c.a, c.b, y, top, z0, z1, 'ladrillo', B);
    }
    caja(x, x1, H0, top, z0, z1, 'ladrillo', B);
  }
  const C1 = { a: 4.55, b: 6.6, lo: 0.72, hi: 2.15, n: 3 };
  const C2 = { a: 7.5, b: 9.2, lo: 0.72, hi: 2.15, n: 3 };
  const C3 = { a: 9.95, b: 11.85, lo: 0.3, hi: 2.2, n: 3 };
  const CL = { a: 0.8, b: 3.0, lo: 0.72, hi: 2.15, n: 4 };
  skin(3.4, 13.4, [C1, C2, C3], 0, 0.25, TOP);
  skin(0, 3.4, [CL], 1.2, 1.45, 13.8);

  function hueco(c, k, zf) {
    const y0 = H0 + FH * k + c.lo, y1 = H0 + FH * k + c.hi;
    ventana('frente', c.a, c.b, y0, y1, zf + 0.25, { vidrio: GL, marco: DARK });
    const m = c.a + (c.b - c.a) * 0.8;
    caja(m - 0.03, m + 0.03, y0, y1, zf + 0.18, zf + 0.25, 'metal', DARK);
    caja(c.a - 0.06, c.b + 0.06, y0 - 0.1, y0, zf - 0.06, zf + 0.25, 'ladrillo', SILL);
  }
  for (let k = 0; k < 4; k++) hueco(CL, k, 1.2);
  for (let k = 0; k < 3; k++) { hueco(C1, k, 0); hueco(C2, k, 0); hueco(C3, k, 0); }

  // iron balconies of the right-hand column
  for (let k = 0; k < 4; k++) {
    const y = H0 + FH * k + 0.3;
    caja(C3.a - 0.06, C3.b + 0.06, y - 0.1, y, -0.2, 0.1, 'ladrillo', SILL);
    baranda('frente', C3.a, C3.b, y, -0.14, { alto: 0.72, color: 0x1d1f21, cada: 0.12 });
    caja(C3.a, C3.b, y + 0.34, y + 0.38, -0.16, -0.12, 'metal', 0x1d1f21);
  }
  // flower pots on one balcony
  for (let i = 0; i < 5; i++) {
    const x = 10.2 + i * 0.32, y = H0 + FH * 2 + 1.0;
    caja(x, x + 0.2, y, y + 0.17, -0.23, -0.05, 'liso', 0x9a5238);
    caja(x - 0.02, x + 0.22, y + 0.17, y + 0.32, -0.24, -0.04, 'liso', 0x6e4b3c);
  }

  // ---------- dentil brick courses ----------
  for (let k = 1; k < 4; k++) {
    const y = H0 + FH * k - 0.12;
    caja(3.4, 12.2, y + 0.1, y + 0.17, -0.05, 0, 'ladrillo', B2);
    for (let x = 3.45; x < 12.1; x += 0.3) caja(x, x + 0.14, y, y + 0.1, -0.05, 0, 'ladrillo', B2);
    caja(0, 3.4, y + 0.1, y + 0.17, 1.15, 1.2, 'ladrillo', B2);
    for (let x = 0.05; x < 3.2; x += 0.3) caja(x, x + 0.14, y, y + 0.1, 1.15, 1.2, 'ladrillo', B2);
    caja(12.2, 13.4, y + 0.06, y + 0.15, -0.29, -0.25, 'ladrillo', B2);
  }
  // soldier course at the lower edge of the overhang
  caja(3.4, 12.2, H0, H0 + 0.2, -0.03, 0, 'ladrillo', B2);

  // ---------- top storey: arched windows under gables ----------
  function gable(a, b, hw, lo) {
    const c = (a + b) / 2, r = (b - a) / 2, yb = H0 + FH * 3 + lo, ya = 12.9, ry = 0.9;
    const apex = 14.8, s = (apex - TOP) / hw;
    const line = x => apex - Math.abs(x - c) * s;
    const zb = 3.2, zf = -0.35;
    ventana('frente', a, b, yb, ya, 0, { vidrio: GL, marco: DARK });
    const m = a + (b - a) * 0.8;
    caja(m - 0.03, m + 0.03, yb, ya, -0.07, 0, 'metal', DARK);
    if (lo > 0.5) caja(a - 0.06, b + 0.06, yb - 0.1, yb, -0.08, 0, 'ladrillo', SILL);
    // brick gable wall, front and back
    for (const z of [0, zb]) {
      cuad([c - hw, TOP, z], [c, TOP, z], [c, apex, z], [c - hw / 2, (TOP + apex) / 2, z], 'ladrillo', B);
      cuad([c, TOP, z], [c + hw, TOP, z], [c + hw / 2, (TOP + apex) / 2, z], [c, apex, z], 'ladrillo', B);
    }
    // arch: glass, dark ring and green surround
    const N = 10;
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
      const x0 = c + r * Math.cos(t0), x1 = c + r * Math.cos(t1);
      const y0 = ya + ry * Math.sin(t0), y1 = ya + ry * Math.sin(t1);
      const f = 0.9;
      cuad([x0, ya - 0.01, -0.03], [x1, ya - 0.01, -0.03], [x1, y1 + 0.005, -0.03], [x0, y0 + 0.005, -0.03], 'vidrio', GL);
      cuad([x0, y0, -0.07], [x1, y1, -0.07],
        [c + (x1 - c) * f, ya + (y1 - ya) * f, -0.07], [c + (x0 - c) * f, ya + (y0 - ya) * f, -0.07], 'metal', DARK);
      cuad([x0, y0, -0.05], [x1, y1, -0.05], [x1, line(x1), -0.05], [x0, line(x0), -0.05], 'liso', GREEN);
    }
    // fan mullions
    for (const t of [0.25, 0.5, 0.75]) {
      const u = Math.PI * t, dx = Math.cos(u), dy = Math.sin(u), w = 0.025;
      cuad([c - dy * w, ya + dx * w, -0.075], [c + dy * w, ya - dx * w, -0.075],
        [c + dx * r * 0.95 + dy * w, ya + dy * ry * 0.95 - dx * w, -0.075],
        [c + dx * r * 0.95 - dy * w, ya + dy * ry * 0.95 + dx * w, -0.075], 'metal', DARK);
    }
    // roof slopes, fascia boards and green soffits
    for (const d of [-1, 1]) {
      const xe = c + d * hw, t = 0.2;
      cuad([c, apex, zf], [xe, TOP, zf], [xe, TOP, zb], [c, apex, zb], 'liso', ROOF);
      cuad([c, apex, zf], [xe, TOP, zf], [xe, TOP - t, zf], [c, apex - t, zf], 'liso', CREAM);
      cuad([c, apex - t, zf], [xe, TOP - t, zf], [xe, TOP - t, 0], [c, apex - t, 0], 'liso', GREEN);
      cuad([xe, TOP, zf], [xe, TOP - t, zf], [xe, TOP - t, 0], [xe, TOP, 0], 'liso', CREAM);
    }
  }
  gable(C1.a, C1.b, 1.4, 0.72);
  gable(C2.a, C2.b, 1.2, 0.72);
  gable(C3.a, C3.b, 1.25, 0.3);

  // ---------- chimney tower at the right end ----------
  caja(12.2, 13.4, 0, 16.3, -0.25, 0, 'ladrillo', B);
  caja(12.2, 13.4, TOP, 16.3, 0, 1.3, 'ladrillo', B);
  caja(12.17, 13.4, 16.3, 16.4, -0.28, 1.33, 'ladrillo', B2);
  pano('frente', 12.5, 13.1, 15.65, 16.0, -0.26, 'liso', 0x2c2723);
  pano('fondo', 12.5, 13.1, 15.65, 16.0, 1.31, 'liso', 0x2c2723);

  // ---------- ground floor: garage in the left wing ----------
  caja(0, 0.65, 0, H0, 1.2, 1.9, 'ladrillo', B);
  caja(2.95, 3.4, 0, H0, 1.2, 1.9, 'ladrillo', B);
  caja(0.65, 2.95, 2.95, H0, 1.2, 1.9, 'ladrillo', B2);
  pano('frente', 0.65, 2.95, 0, 2.95, 1.88, 'metal', 0x25282c);
  for (let i = 0; i < 6; i++) caja(0.65, 2.95, 0.06 + i * 0.47, 0.14 + i * 0.47, 1.82, 1.9, 'metal', 0x40464b);
  for (const x of [0.65, 1.77, 2.87]) caja(x, x + 0.08, 0, 2.95, 1.81, 1.9, 'metal', 0x33383d);
  ventana('frente', 0.8, 2.8, 2.1, 2.85, 1.87, { vidrio: 0x39434a, marco: 0x33383d, nx: 4, ny: 2 });
  // downpipe in the inner corner
  caja(3.28, 3.38, 0, TOP, 1.1, 1.2, 'metal', 0x9a6750);

  // ---------- ground floor: large window, corbelled walls, entrance ----------
  ventana('frente', 4.3, 7.2, 0.85, 2.9, 1.3, { vidrio: 0x3d4650, marco: DARK, nx: 2 });
  ventana('frente', 7.85, 8.5, 0.85, 2.9, 1.3, { vidrio: 0x3d4650, marco: DARK });
  for (const x of [3.4, 8.85]) {
    for (let i = 0; i < 9; i++) {
      const y = 1.75 + i * 0.15;
      caja(x, x + 0.45, y, y + 0.15, 1.17 - i * 0.135, 1.3, 'ladrillo', i % 2 ? B : B2);
    }
  }
  // raised entrance floor and steps
  caja(9.3, 12.2, 0, 0.6, 0.9, 4.5, 'ladrillo', B2);
  caja(10.4, 12.2, 0, 0.4, 0.55, 0.9, 'concreto', CONC);
  caja(10.4, 12.2, 0, 0.2, 0.2, 0.55, 'concreto', CONC);
  ventana('frente', 10.5, 11.8, 0.6, 2.85, 4.5, { vidrio: 0x39434a, marco: DARK, nx: 2 });
  ventana('frente', 9.5, 10.2, 1.3, 2.7, 4.5, { vidrio: 0x39434a, marco: DARK });
  // brick planters attached to the facade
  caja(3.85, 8.85, 0, 0.65, 0.35, 1.3, 'ladrillo', B3);
  caja(3.95, 8.75, 0.65, 0.8, 0.45, 1.25, 'liso', 0x4e6b39);
  caja(9.3, 10.4, 0, 0.8, 0.2, 0.9, 'ladrillo', B3);
  caja(9.38, 10.32, 0.8, 0.95, 0.28, 0.85, 'liso', 0xa8483a);

  aviso('frente', 8.2, 9.85, 3.36, 3.68, -0.04, 'EL ROBLE', { fondo: B, tinta: 0x2b2623 });

  // ---------- roof ----------
  techo(0, 3.4, 1.45, 19.5, TOP + 0.02, 'concreto', ROOF);
  techo(3.4, 13.4, 3.25, 19.5, TOP + 0.02, 'concreto', ROOF);
  techo(3.5, 13.4, 19.5, 22, TOP + 0.02, 'concreto', ROOF);
  caja(0, 0.2, TOP, 13.8, 1.45, 19.5, 'ladrillo', B);
  caja(0.2, 3.5, TOP, 13.8, 19.3, 19.5, 'ladrillo', B);
  caja(3.5, 3.7, TOP, 13.8, 19.3, 22, 'ladrillo', B);
  caja(3.7, 13.2, TOP, 13.8, 21.8, 22, 'ladrillo', B);
  caja(13.2, 13.4, TOP, 13.8, 1.3, 22, 'ladrillo', B);
  caja(3.4, 3.6, TOP, 13.8, 0, 3.2, 'ladrillo', B);
  caja(0, 3.45, 13.8, 13.88, 1.15, 1.5, 'ladrillo', B2);
  // stair core
  caja(5, 8.6, TOP, 15.3, 10, 14, 'ladrillo', B2);
  caja(4.9, 8.7, 15.3, 15.42, 9.9, 14.1, 'concreto', CONC);
  pano('frente', 6.2, 7.1, TOP, 15.2, 9.98, 'metal', 0x4a4e50);

  // ---------- party walls ----------
  pano('der', 1.4, 21.9, 0, 13.75, 13.4, 'concreto', CONC);

  // ---------- back facade ----------
  for (let k = 0; k < 5; k++) {
    const y = k === 0 ? 0.9 : H0 + FH * (k - 1) + 0.72;
    for (const x of [4.4, 7.4, 10.4]) {
      ventana('fondo', x, x + 2, y, y + 1.43, 22, { vidrio: GL, marco: DARK, nx: 2 });
    }
    ventana('fondo', 0.8, 2.7, y, y + 1.43, 19.5, { vidrio: GL, marco: DARK, nx: 2 });
  }
}

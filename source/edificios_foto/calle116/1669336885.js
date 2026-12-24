export const medidas = { ancho: 19.2, fondo: 45.8, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa8613f, L2 = 0x96543a, N = 0x1d1e21, M = 0x24252a;
  const V = 0x8d989b, VC = 0xb4bab8, VO = 0x3b444a, G = 0x8f8b84;
  const lad = (x0, x1, y0, y1, z0, z1, c = L) => caja(x0, x1, y0, y1, z0, z1, 'ladrillo', c);
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volumes ----------
  lad(0, 19.2, 0, 15.9, 3, 24);              // core
  lad(1, 16, 0, 13.2, 24, 38);               // lower rear wing
  lad(0, 1.1, 0, 15.9, 1.5, 3);              // A: set-back left strip
  lad(1.1, 3.2, 0, 16.2, 0.5, 3);            // B: left bay
  lad(3.2, 4.4, 0, 17.4, 0, 3);              // C: pier
  lad(4.4, 8.2, 1.9, 16.1, 0.9, 3);          // D: glazed bay above the garage
  lad(7.4, 8.2, 0, 1.9, 0.5, 3);
  lad(8.2, 11.3, 4, 16.1, 0.9, 3);           // F: glazed bay above the entrance
  lad(11.3, 12.3, 0, 17.4, 0, 3);            // G: pier
  lad(12.3, 15.7, 4, 17.4, 0.5, 3);          // H: right bay
  lad(15.7, 17.8, 4, 16.5, 1.3, 3);          // I: stepped-back bay
  caja(17.8, 19.2, 0, 15.9, 2.5, 3, 'liso', N); // J: dark recess
  lad(18.85, 19.2, 0, 15.9, 2.2, 3);
  lad(7.2, 8.2, 4, 19.4, 0, 1.9);            // tall central fin
  lad(7.2, 8.2, 16.1, 17.4, 1.9, 3);

  // plinth, entrance steps and recess
  lad(8.2, 11.3, 0, 1, 0.3, 3);
  lad(12.3, 17.8, 0, 1, 0.5, 3);
  for (let i = 0; i < 5; i++)
    caja(8.4, 11.2, 0, 0.17 * (i + 1), -1.5 + i * 0.36, 0.3, 'ladrillo', i % 2 ? L : L2);
  baranda('izq', -1.45, 0.3, 0.85, 8.45, {alto: 0.9, color: 0xb5b8ba, cada: 0.9});
  baranda('der', -1.45, 0.3, 0.85, 11.15, {alto: 0.9, color: 0xb5b8ba, cada: 0.9});
  lad(17.45, 17.8, 1, 4, 1.3, 3);
  soffit(4.4, 7.4, 0.9, 3, 1.89, 0x4a3026);
  soffit(8.2, 11.3, 0.9, 3, 3.99, 0x5a3a2c);
  soffit(12.3, 15.7, 0.5, 3, 3.99, 0x5a3a2c);
  soffit(15.7, 17.8, 1.3, 3, 3.99, 0x5a3a2c);
  soffit(7.2, 8.2, 0, 0.9, 3.99, 0x5a3a2c);

  // garage mouth
  pano('frente', 4.4, 7.4, 0, 1.9, 2.96, 'liso', 0x121212);
  for (let i = 1; i < 6; i++)
    caja(4.4, 7.4, i * 0.32, i * 0.32 + 0.03, 2.9, 2.96, 'metal', 0x2c2c2e);

  // entrance and dark ground-floor glazing
  ventana('frente', 8.3, 9.5, 1.05, 3.85, 3, {vidrio: VO, marco: M, ny: 2});
  ventana('frente', 9.5, 11.2, 1.05, 3.4, 3, {vidrio: VO, marco: M, nx: 2});
  ventana('frente', 9.5, 11.2, 3.4, 3.85, 3, {vidrio: VO, marco: M});
  caja(10.28, 10.32, 1.8, 2.5, 2.88, 3, 'metal', 0xb8babc);
  ventana('frente', 12.4, 15.2, 1.05, 3.85, 3, {vidrio: VO, marco: M, nx: 3, ny: 2});
  ventana('frente', 15.2, 17.4, 1.05, 3.85, 3, {vidrio: VO, marco: M, nx: 2, ny: 2});
  baranda('frente', 12.4, 17.4, 1, 0.6, {alto: 0.9, color: M, cada: 0.3});

  // corbelled brick band above the ground floor
  lad(4.4, 11.3, 4.1, 4.9, 0.25, 0.9);
  lad(4.4, 11.3, 3.85, 4.1, 0.55, 0.9, L2);
  soffit(4.4, 11.3, 0.25, 0.55, 4.09, 0x6b3f2c);
  soffit(4.4, 11.3, 0.55, 0.9, 3.84, 0x6b3f2c);

  // ---------- ground windows with diamond grilles ----------
  const rombos = (a0, a1, y0, y1, z) => {
    const h = y1 - y0, w = a1 - a0, t = 0.025;
    for (let s = -h + 0.14; s < w - 0.03; s += 0.28) {
      const u0 = Math.max(0, s), u1 = Math.min(w, s + h);
      if (u1 - u0 < 0.05) continue;
      const v0 = u0 - s, v1 = u1 - s;
      const top = Math.min(v1 + t, h), bot = Math.min(v0 + t, h);
      cuad([a0 + u0, y0 + v0, z], [a0 + u1, y0 + v1, z],
           [a0 + u1, y0 + top + 0.005, z], [a0 + u0, y0 + bot, z], 'liso', 0xd2d2cc);
      cuad([a1 - u0, y0 + v0, z], [a1 - u1, y0 + v1, z],
           [a1 - u1, y0 + top + 0.005, z], [a1 - u0, y0 + bot, z], 'liso', 0xd2d2cc);
    }
  };
  ventana('frente', 0.15, 1.0, 2.2, 3.6, 1.5, {vidrio: V, marco: M});
  rombos(0.22, 0.93, 2.27, 3.5, 1.44);
  ventana('frente', 1.2, 3.15, 2.2, 3.6, 0.5, {vidrio: V, marco: M, nx: 3});
  rombos(1.27, 3.08, 2.27, 3.5, 0.44);
  ventana('frente', 4.5, 8.1, 2.2, 3.6, 0.9, {vidrio: V, marco: M, nx: 3});
  rombos(4.57, 8.03, 2.27, 3.5, 0.84);

  // ---------- upper storeys: brick bays ----------
  for (let i = 1; i <= 4; i++) {
    const y = 2.2 + 2.8 * i, y1 = y + 1.4;
    const c = i % 2 ? VC : V, d = i % 2 ? V : VC;
    ventana('frente', 0.15, 1.02, y, y1, 1.5, {vidrio: d, marco: M});
    // left bay: wide pane + narrow sash
    ventana('frente', 1.25, 2.6, y, y1, 0.5, {vidrio: c, marco: M});
    ventana('frente', 2.6, 3.17, y, y1, 0.5, {vidrio: d, marco: M});
    // right bay
    ventana('frente', 12.35, 13.15, y, y1, 0.5, {vidrio: d, marco: M});
    ventana('frente', 13.15, 15.6, y, y1, 0.5, {vidrio: c, marco: M});
    // stepped-back bay
    ventana('frente', 15.76, 16.35, y, y1, 1.3, {vidrio: d, marco: M});
    ventana('frente', 16.35, 17.72, y, y1, 1.3, {vidrio: c, marco: M});
    // dark recess
    ventana('frente', 17.88, 18.8, y - 0.2, y1 + 0.1, 2.5, {vidrio: V, marco: N, ny: 2});
    // brick sill courses
    lad(1.1, 3.2, y - 0.1, y, 0.45, 0.5, L2);
    lad(12.3, 15.7, y - 0.1, y, 0.45, 0.5, L2);
    lad(15.7, 17.8, y - 0.1, y, 1.25, 1.3, L2);
  }
  ventana('frente', 17.88, 18.8, 1.2, 3.6, 2.5, {vidrio: VO, marco: N});

  // ---------- central glazed bays with black spandrels ----------
  const bays = [[4.4, 7.2], [8.2, 11.3]];
  const gl = [[4.92, 6.3], [7.2, 9.1], [10.0, 11.9], [12.8, 14.7]];
  const sp = [[6.3, 7.2], [9.1, 10.0], [11.9, 12.8], [14.7, 16.1]];
  for (let b = 0; b < 2; b++) {
    const x0 = bays[b][0], x1 = bays[b][1];
    const xm = x0 + (x1 - x0) * (b ? 0.6 : 0.66);
    for (let i = 0; i < 4; i++) {
      const y0 = gl[i][0], y1 = gl[i][1], ym = y0 + (i ? 0.72 : 0.45);
      const c = (i + b) % 2 ? VC : V;
      ventana('frente', x0, xm, y0, ym, 0.9, {vidrio: c, marco: N});
      ventana('frente', xm, x1, y0, ym, 0.9, {vidrio: c, marco: N});
      ventana('frente', x0, xm, ym, y1, 0.9, {vidrio: c, marco: N});
      ventana('frente', xm, x1, ym, y1, 0.9, {vidrio: VC, marco: N});
      caja(x0, x1, sp[i][0], sp[i][1], 0.8, 0.9, 'liso', N);
    }
    // open slot under the brick lintel at the roof terrace
    lad(x0, x1, 16.8, 17.4, 0.4, 0.9);
    soffit(x0, x1, 0.4, 0.9, 16.79, 0x5a3a2c);
    lad(x0, x1, 16.1, 17.2, 2.6, 3);
    pano('frente', x0, x1, 16.1, 17.2, 2.57, 'liso', 0x2a2422);
    baranda('frente', x0, x1, 16.1, 0.95, {alto: 0.68, color: N, cada: 0.2});
  }
  // bars on the top right-hand glazed bay
  baranda('frente', 8.3, 11.2, 12.85, 0.85, {alto: 0.75, color: 0x3a3a3c, cada: 0.25});

  // ---------- roof ----------
  // left terrace pergola
  for (const x of [1.15, 2.1, 3.1]) {
    caja(x, x + 0.08, 16.2, 17.2, 0.6, 0.68, 'metal', M);
    caja(x, x + 0.08, 17.12, 17.2, 0.6, 3, 'metal', M);
    caja(x, x + 0.08, 16.2, 17.2, 2.9, 2.98, 'metal', M);
  }
  caja(1.15, 3.2, 17.12, 17.22, 0.55, 0.65, 'metal', M);
  caja(1.15, 3.2, 17.12, 17.22, 2.9, 3, 'metal', M);
  lad(1.1, 2.0, 16.2, 16.6, 0.5, 0.65);
  ventana('frente', 2.18, 3.1, 16.22, 17.1, 0.68, {vidrio: V, marco: M});
  techo(1.15, 3.2, 0.6, 3, 17.23, 'vidrio', 0x7d898c);

  techo(0.2, 19, 3, 23.8, 15.93, 'concreto', G);
  techo(1.2, 15.8, 24, 37.8, 13.23, 'concreto', G);
  // parapets
  lad(0, 0.2, 15.9, 16.6, 3, 24);
  lad(19, 19.2, 15.9, 16.6, 3, 24);
  lad(0.2, 19, 15.9, 16.6, 23.8, 24);
  lad(0.2, 1.1, 15.9, 16.6, 3, 3.2);
  lad(17.8, 19, 15.9, 16.6, 3, 3.2);
  lad(1, 1.2, 13.2, 13.9, 24, 38);
  lad(15.8, 16, 13.2, 13.9, 24, 38);
  lad(1.2, 15.8, 13.2, 13.9, 37.8, 38);
  // copings on the front crown
  caja(3.2, 4.4, 17.4, 17.46, 0, 3, 'concreto', 0x8b5a45);
  caja(11.3, 15.7, 17.4, 17.46, 0.5, 3, 'concreto', 0x8b5a45);
  caja(7.2, 8.2, 19.34, 19.4, 0, 1.9, 'concreto', 0x8b5a45);
  // flue beside the right pier
  caja(11.5, 11.68, 17.4, 18.3, 0.6, 0.78, 'metal', N);
  // stair and lift housing
  lad(6.5, 12.5, 15.9, 18.2, 10, 16);
  techo(6.5, 12.5, 10, 16, 18.23, 'concreto', G);
  ventana('fondo', 8, 11, 16.6, 17.7, 16, {vidrio: V, marco: M, nx: 3});
  caja(3, 4.6, 15.9, 17.1, 13, 14.6, 'concreto', 0xa7a49c);

  // ---------- left side: black glazed strip, then punched windows ----------
  caja(0, 0.03, 0.8, 15.4, 4, 6.4, 'liso', N);
  pano('izq', 4, 6.4, 0.8, 15.4, 0, 'liso', N);
  for (let i = 0; i < 5; i++) {
    const y = 2.2 + 2.8 * i;
    ventana('izq', 4.1, 6.3, y - 0.3, y + 1.4, 0.06, {vidrio: i % 2 ? VC : V, marco: N, nx: 2});
    for (const z of [8.6, 13.2, 18.4])
      ventana('izq', z, z + 1.8, y, y + 1.4, 0.06, {vidrio: i % 2 ? V : VC, marco: M, nx: 2});
    // right side: narrow service windows
    for (const z of [7, 13, 19])
      ventana('der', z, z + 1.2, y, y + 1.4, 19.14, {vidrio: V, marco: M});
    if (i < 4) {
      for (const z of [26.5, 32])
        ventana('izq', z, z + 2, y, y + 1.4, 1, {vidrio: V, marco: M, nx: 2});
      for (const z of [26.5, 32])
        ventana('der', z, z + 2, y, y + 1.4, 16, {vidrio: V, marco: M, nx: 2});
      // back of the rear wing
      rejilla(1.6, 15.4, y, y + 1.4, 4, 1, (a0, a1, b0, b1) =>
        ventana('fondo', a0, a1, b0, b1, 38, {vidrio: V, marco: M, nx: 3}),
        {margenX: 0.5, margenY: 0});
    }
  }
  // back of the main block above and beside the rear wing
  for (let i = 0; i < 5; i++) {
    const y = 2.2 + 2.8 * i;
    ventana('fondo', 16.7, 18.5, y, y + 1.4, 24, {vidrio: V, marco: M, nx: 2});
  }
  for (const x of [2.4, 6, 9.6, 13.2])
    ventana('fondo', x, x + 2, 14.0, 15.2, 24, {vidrio: V, marco: M, nx: 2});
}

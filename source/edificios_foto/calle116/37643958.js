export const medidas = { ancho: 17.0, fondo: 25.4, alto: 24.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a43, BR2 = 0x8a4c39, AZ = 0x50667a, MA = 0x5d5c52, OSC = 0x2b2f33;
  const GL = 0x3d464d, CORT = 0x7d7b76, TAN = 0x9b8a6c, COP = 0x4a3a3c, REV = 0x929b94, BL = 0xe8eaea;
  const B = 4.0, P = 2.65, H = 1.45;      // first sill, storey pitch, window height
  const TOP = 19.9, ROOF = 19.3, ZT = 19; // parapet, roof slab, tower depth
  const WT = B + 5 * P + H;               // top of the last window row

  // ---------- main volumes ----------
  caja(0, 8.2, 0, 2.65, 0.4, ZT, 'ladrillo', BR);
  caja(8.2, 13.7, 0, 2.65, 1.9, ZT, 'ladrillo', BR);
  caja(0, 11.2, 2.65, ROOF, 0.4, ZT, 'ladrillo', BR);
  caja(11.2, 13.7, 2.65, ROOF, 1.5, ZT, 'ladrillo', BR);
  // low side volume on the right
  caja(13.7, 17, 0, 2.65, 1.9, 25.2, 'ladrillo', BR);
  caja(13.7, 17, 2.65, 5.9, 1.4, 25.2, 'ladrillo', BR);
  caja(16.6, 17, 0, 2.65, 1.4, 1.9, 'ladrillo', BR);
  caja(13.7, 17, 5.9, 6.0, 1.4, 25.2, 'liso', COP);
  techo(13.8, 16.9, 1.6, 25.1, 6.02, 'concreto', 0x858079);
  // low rear volume
  caja(0, 13.7, 0, 5.9, ZT, 25.2, 'ladrillo', BR);
  techo(0.1, 13.7, ZT, 25.1, 5.92, 'concreto', 0x858079);

  // ---------- front brick relief ----------
  caja(0, 13.7, 2.65, B, 0, 0.4, 'ladrillo', BR);
  caja(11.2, 13.7, 2.65, B, 0.4, 1.5, 'ladrillo', BR);
  const piers = [[0, 1.1], [3.65, 4.9], [6.6, 7.3], [9.4, 11.2]];
  for (const [a, b] of piers) {
    caja(a, b, B, TOP, 0, 0.4, 'ladrillo', BR);
    caja(a, b, TOP, TOP + 0.08, 0, 0.7, 'liso', COP);
  }
  // brick above the first column, with the oculus
  caja(1.1, 3.65, B + 4 * P + H, TOP, 0.1, 0.4, 'ladrillo', BR);
  caja(4.9, 6.6, WT, TOP, 0.15, 0.4, 'ladrillo', BR);
  caja(7.3, 9.4, WT, TOP, 0.15, 0.4, 'ladrillo', BR);
  caja(1.1, 3.65, TOP, TOP + 0.06, 0.1, 0.7, 'liso', COP);
  caja(4.9, 6.6, TOP, TOP + 0.06, 0.15, 0.7, 'liso', COP);
  caja(7.3, 9.4, TOP, TOP + 0.06, 0.15, 0.7, 'liso', COP);
  caja(0, 11.2, ROOF, TOP, 0.4, 0.7, 'ladrillo', BR);

  // oculus
  const ox = 2.35, oy = 17.85, r = 0.56, R = 0.82, N = 16;
  const ang = k => (k + 0.5) * 2 * Math.PI / N + Math.PI / 2;
  for (let k = 0; k < N; k++) {
    const a = ang(k), b = ang(k + 1);
    cuad([ox + r * Math.cos(a), oy + r * Math.sin(a), 0.05], [ox + R * Math.cos(a), oy + R * Math.sin(a), 0.05],
         [ox + R * Math.cos(b), oy + R * Math.sin(b), 0.05], [ox + r * Math.cos(b), oy + r * Math.sin(b), 0.05], 'ladrillo', BR2);
  }
  for (let k = 0; k < 7; k++) {
    const a = ang(k), b = ang(k + 1);
    const xa = r * Math.abs(Math.cos(a)), xb = r * Math.abs(Math.cos(b));
    const ya = oy + r * Math.sin(a), yb = oy + r * Math.sin(b);
    cuad([ox - xa, ya, 0.07], [ox + xa, ya, 0.07], [ox + xb, yb, 0.07], [ox - xb, yb, 0.07], 'vidrio', 0x6b7378);
  }
  caja(ox - 0.02, ox + 0.02, oy - 0.54, oy + 0.54, 0.04, 0.1, 'metal', MA);
  caja(ox - 0.24, ox - 0.2, oy - 0.48, oy + 0.48, 0.04, 0.1, 'metal', MA);

  // ---------- window columns 1 and 2 ----------
  const c1 = [0x545451, GL, CORT, 0x66625e, 0x77787a];
  const c2 = [0x545451, 0x4a4f54, 0x9a9994, 0x6d6864, GL, 0x343a40];
  const rombos = (a0, a1, y0, y1, nx) => {
    rejilla(a0, a1, y0, y1, nx, 2, (a, b, c, d) => {
      const t = 0.02;
      cuad([a - t, c, 0.33], [a + t, c, 0.33], [b + t, d, 0.33], [b - t, d, 0.33], 'metal', 0xb0aa9c);
      cuad([b - t, c, 0.325], [b + t, c, 0.325], [a + t, d, 0.325], [a - t, d, 0.325], 'metal', 0xb0aa9c);
    }, {margenX: 0, margenY: 0});
  };
  const columna = (a0, a1, n, cols, corte) => {
    for (let i = 0; i < n; i++) {
      const y = B + i * P;
      ventana('frente', a0, a1, y, y + H, 0.4, {vidrio: cols[i], marco: MA});
      caja(a0 + corte, a0 + corte + 0.05, y, y + H, 0.33, 0.4, 'metal', MA);
      if (i > 0) caja(a0, a1, y - (P - H), y, 0.08, 0.4, 'liso', AZ);
    }
  };
  columna(1.1, 3.65, 5, c1, 0.3);
  columna(4.9, 6.6, 6, c2, 0.27);
  rombos(1.17, 3.58, B + 0.05, B + H - 0.05, 8);
  rombos(4.97, 6.53, B + 0.05, B + H - 0.05, 5);
  // light blinds in the upper window of column 1
  for (let s = 0; s < 5; s++) {
    const y = B + 4 * P + 0.18 + s * 0.24;
    pano('frente', 1.47, 3.55, y, y + 0.1, 0.35, 'liso', 0xa5a4a0);
  }

  // ---------- continuous stair glazing ----------
  for (let i = 0; i < 6; i++) {
    const y0 = B + i * P, y1 = i < 5 ? y0 + P : WT;
    const m = y0 + H;
    const col = i === 0 ? 0x6b6455 : (i === 5 ? 0x5f6062 : GL);
    pano('frente', 7.3, 9.4, y0, Math.min(m, y1), 0.36, 'vidrio', col);
    if (i < 5) pano('frente', 7.3, 9.4, m, y1, 0.36, 'vidrio', 0x2f363c);
    caja(7.3, 9.4, y0 - 0.03, y0 + 0.04, 0.28, 0.4, 'metal', 0x77756a);
    caja(7.3, 9.4, m - 0.03, m + 0.03, 0.28, 0.4, 'metal', 0x77756a);
  }
  for (const x of [7.3, 7.68, 8.98, 9.34])
    caja(x, x + 0.06, B, WT, 0.26, 0.4, 'metal', 0x77756a);
  for (let s = 0; s < 6; s++)
    caja(7.36, 9.34, B + 0.12 + s * 0.22, B + 0.24 + s * 0.22, 0.3, 0.4, 'liso', TAN);

  // ---------- chimney pier ----------
  caja(9.4, 10.5, B, 21.2, -0.18, 0.9, 'ladrillo', BR);
  caja(9.32, 10.58, 21.2, 21.38, -0.26, 0.98, 'ladrillo', BR2);
  caja(9.4, 10.5, 21.38, 21.44, -0.18, 0.9, 'liso', COP);

  // ---------- corner bay with projecting blue parapets ----------
  caja(11.2, 13.5, B, WT, 0.2, 1.5, 'liso', 0x55504b);
  caja(11.2, 13.7, WT, TOP, 0, 1.5, 'ladrillo', BR);
  caja(11.2, 13.7, TOP, TOP + 0.08, 0, 1.5, 'liso', COP);
  const c3 = [0x7d6f58, 0x6f7376, 0x5b5f62, 0x807d79, 0x33393f, 0x777a7c];
  for (let i = 0; i < 6; i++) {
    const y = B + i * P;
    ventana('frente', 11.2, 13.5, y, y + H, 0.2, {vidrio: c3[i], marco: MA, nx: 2});
    ventana('der', 0.2, 1.5, y, y + H, 13.5, {vidrio: c3[i], marco: MA});
    if (i > 0) caja(11.2, 13.7, y - (P - H), y, -0.35, 1.5, 'liso', AZ);
  }
  for (let s = 0; s < 6; s++)
    caja(11.27, 13.45, B + 0.12 + s * 0.22, B + 0.24 + s * 0.22, 0.12, 0.2, 'liso', TAN);

  // ---------- ground floor ----------
  caja(0, 0.9, 0, 2.65, 0, 0.4, 'ladrillo', BR);
  caja(3.95, 4.2, 0, 2.65, 0, 0.4, 'ladrillo', BR);
  caja(7.9, 8.2, 0, 2.65, 0, 1.9, 'ladrillo', BR);
  caja(10.7, 11.9, 0, 2.65, 0, 1.9, 'ladrillo', BR);
  // pharmacy window
  caja(0.9, 3.95, 0, 0.15, 0.1, 0.4, 'concreto', 0x8d8a84);
  ventana('frente', 0.9, 3.95, 0.15, 2.6, 0.3, {vidrio: 0x55636b, marco: 0xb9bcbc});
  caja(0.9, 3.95, 2.55, 2.65, 0.1, 0.4, 'metal', 0xb9bcbc);
  caja(0.9, 0.98, 0.15, 2.6, 0.24, 0.4, 'metal', 0xb9bcbc);
  caja(3.87, 3.95, 0.15, 2.6, 0.24, 0.4, 'metal', 0xb9bcbc);
  pano('frente', 1.1, 3.75, 1.2, 1.32, 0.23, 'liso', 0xd5dde2);
  pano('frente', 1.1, 1.75, 0.2, 1.1, 0.23, 'liso', 0x6fa3c8);
  // pharmacy doorway and white doors
  ventana('frente', 5.0, 6.95, 0, 2.6, 0.4, {vidrio: 0x4b545a, marco: 0xc5c8c8, nx: 2});
  caja(4.2, 5.0, 0, 2.5, 0.12, 0.4, 'liso', BL);
  pano('frente', 4.35, 4.85, 1.45, 2.3, 0.1, 'vidrio', 0x66737a);
  aviso('frente', 4.35, 4.85, 0.75, 1.05, 0.1, 'Abierto', {fondo: 0xf2f2f2, tinta: 0xc4323a});
  caja(6.95, 7.9, 0, 2.5, 0.12, 0.4, 'liso', BL);
  for (let s = 0; s < 5; s++)
    pano('frente', 7.02, 7.83, 0.45 + s * 0.42, 0.47 + s * 0.42, 0.1, 'liso', 0xbfc4c6);
  // pharmacy sign
  caja(1.75, 6.5, 2.66, 3.24, -0.12, 0, 'liso', 0x3f86c4);
  aviso('frente', 1.8, 5.0, 2.92, 3.22, -0.14, 'LA FARMACIA HOMEOPATICA', {fondo: 0xdfeaf2, tinta: 0x2f6faa});
  aviso('frente', 1.8, 5.0, 2.68, 2.91, -0.14, 'Más alternativas, más salud', {fondo: 0x3f86c4, tinta: 0xffffff});
  aviso('frente', 5.05, 6.45, 2.94, 3.22, -0.14, '619 2253', {fondo: 0x3f86c4, tinta: 0xffffff});
  aviso('frente', 5.05, 6.45, 2.68, 2.93, -0.14, 'Droguería', {fondo: 0x3f86c4, tinta: 0xffffff});
  // building name
  aviso('frente', 6.8, 9.9, 3.38, 3.68, -0.02, 'EDIFICIO AV PEPE SIERRA', {fondo: BR, tinta: 0x2c2220});
  aviso('frente', 7.65, 9.15, 2.92, 3.2, -0.02, 'LOS ANDES', {fondo: BR, tinta: 0x2c2220});
  // recessed residential entrance
  ventana('frente', 8.2, 10.7, 0, 2.6, 1.9, {vidrio: 0x272c30, marco: 0x3a3430, nx: 4});
  caja(8.2, 10.7, 0, 0.08, 0.2, 1.9, 'concreto', 0x77736d);
  // notice board on the pier
  caja(10.9, 11.75, 1.0, 1.75, -0.05, 0, 'metal', 0xb4b8ba);
  pano('frente', 10.97, 11.68, 1.07, 1.68, -0.065, 'liso', 0xdadfe0);
  // garage gate
  caja(11.9, 16.6, 0, 2.65, 1.78, 1.9, 'metal', OSC);
  for (let s = 0; s < 8; s++)
    caja(11.9, 16.6, 0.2 + s * 0.3, 0.25 + s * 0.3, 1.73, 1.78, 'metal', 0x454b50);
  for (const x of [13.4, 15.0])
    caja(x, x + 0.07, 0, 2.65, 1.7, 1.78, 'metal', 0x1f2326);
  // window of the low side volume
  ventana('frente', 13.8, 16.4, B, B + H, 1.4, {vidrio: GL, marco: MA, nx: 3});

  // ---------- left party wall ----------
  pano('izq', 1.2, ZT, 0, ROOF, 0, 'liso', REV);

  // ---------- right side facade ----------
  for (let i = 1; i < 6; i++) {
    const y = B + i * P;
    for (const z of [3.4, 7.0, 10.6, 14.6]) {
      const w = z === 7.0 ? 1.0 : 1.7;
      ventana('der', z, z + w, y + 0.1, y + H - 0.05, 13.7, {vidrio: i % 2 ? GL : 0x5b5f62, marco: MA, nx: 2});
      caja(13.7, 13.78, y, y + 0.1, z - 0.05, z + w + 0.05, 'concreto', 0x8c7a6e);
    }
  }

  // ---------- back facade ----------
  for (let i = 1; i < 6; i++) {
    const y = B + i * P;
    for (const [a, b] of [[1.2, 3.8], [5.0, 6.6], [7.6, 9.2], [10.3, 12.7]])
      ventana('fondo', a, b, y, y + H, ZT, {vidrio: GL, marco: MA, nx: 2});
  }
  for (const a of [1.5, 5.5, 9.5])
    ventana('fondo', a, a + 2.4, 0.9, 2.4, 25.2, {vidrio: GL, marco: MA, nx: 2});
  ventana('fondo', 14.2, 16.4, 0.9, 2.4, 25.2, {vidrio: GL, marco: MA, nx: 2});

  // ---------- roof ----------
  techo(0.25, 13.45, 0.7, ZT - 0.25, ROOF + 0.02, 'concreto', 0x7f7a73);
  caja(0, 0.25, ROOF, TOP, 0.7, ZT, 'ladrillo', BR);
  caja(13.45, 13.7, ROOF, TOP, 1.5, ZT, 'ladrillo', BR);
  caja(0.25, 13.45, ROOF, TOP, ZT - 0.25, ZT, 'ladrillo', BR);
  caja(0, 0.25, TOP, TOP + 0.06, 0.7, ZT, 'liso', COP);
  caja(13.45, 13.7, TOP, TOP + 0.06, 1.5, ZT, 'liso', COP);
  caja(0.25, 13.45, TOP, TOP + 0.06, ZT - 0.25, ZT, 'liso', COP);
  // stair / lift head and water tank
  caja(6.2, 9.6, ROOF, 21.5, 8.5, 12.5, 'ladrillo', BR2);
  caja(6.1, 9.7, 21.5, 21.62, 8.4, 12.6, 'concreto', 0x77726b);
  pano('frente', 7.4, 8.3, ROOF + 0.05, 21.3, 8.48, 'metal', 0x55585a);
  caja(10.2, 12.6, ROOF, 21.2, 13, 15.6, 'liso', 0x4c5052);
  // antennas
  caja(7.86, 7.94, 21.6, 24.6, 10.4, 10.48, 'metal', 0xa0a3a5);
  caja(7.45, 8.35, 23.7, 23.76, 10.41, 10.47, 'metal', 0xa0a3a5);
  for (const x of [7.4, 8.25])
    caja(x, x + 0.14, 23.2, 24.3, 10.37, 10.51, 'liso', 0xc9cccd);
  for (const x of [10.3, 12.4])
    caja(x, x + 0.06, 21.2, 23.0, 13.2, 13.26, 'metal', 0xa0a3a5);
}

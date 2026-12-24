export const medidas = { ancho: 31.9, fondo: 70.9, alto: 14.2 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B1 = 0xbd9074, B2 = 0x9c6d52, B3 = 0xb0785c, B4 = 0xa87a5f;
  const TEJA = 0xa4623f, ROJO = 0xa8322c, TUBO = 0xb0505a, NEGRO = 0x23282a;
  const PISO = 0xa9705a, VID = 0x2c3b45, MARCO = 0x4a4640;
  const T = 1.5; // entrance terrace level

  // ---------- helpers ----------
  // volume whose roof slopes along z
  function shedZ(x0, x1, z0, z1, ya, yb, col){
    const b = Math.min(ya, yb) - 0.4;
    caja(x0, x1, 0, b, z0, z1, 'ladrillo', col);
    pano('frente', x0, x1, b, ya, z0, 'ladrillo', col);
    pano('fondo', x0, x1, b, yb, z1, 'ladrillo', col);
    for (const s of [[x0, -0.03], [x1, 0.03]]) {
      const x = s[0], e = x + s[1];
      cuad([x, b, z0], [x, b, z1], [x, yb, z1], [x, ya, z0], 'ladrillo', col);
      cuad([e, ya - 0.14, z0], [e, yb - 0.14, z1], [e, yb + 0.05, z1], [e, ya + 0.05, z0], 'liso', TEJA);
    }
    inclinado(x0 - 0.03, x1 + 0.03, ya + 0.05, z0, yb + 0.05, z1, 'ladrillo', TEJA);
  }
  // volume whose roof slopes along x
  function shedX(x0, x1, z0, z1, ya, yb, col){
    const b = Math.min(ya, yb) - 0.4;
    caja(x0, x1, 0, b, z0, z1, 'ladrillo', col);
    pano('izq', z0, z1, b, ya, x0, 'ladrillo', col);
    pano('der', z0, z1, b, yb, x1, 'ladrillo', col);
    for (const s of [[z0, -0.05], [z1, 0.05]]) {
      const z = s[0], e = z + s[1];
      cuad([x0, b, z], [x1, b, z], [x1, yb, z], [x0, ya, z], 'ladrillo', col);
      cuad([x0, ya - 0.13, e], [x1, yb - 0.13, e], [x1, yb + 0.06, e], [x0, ya + 0.06, e], 'liso', TEJA);
    }
    cuad([x0, ya + 0.06, z0 - 0.05], [x1, yb + 0.06, z0 - 0.05], [x1, yb + 0.06, z1 + 0.05], [x0, ya + 0.06, z1 + 0.05], 'ladrillo', TEJA);
  }
  // disc (or upper half) on a plane; f maps (u, y) to a 3D point
  function disco(f, cu, cy, r, mat, col, half){
    const n = 10, a0 = half ? 0 : -Math.PI / 2 + 0.08, a1 = Math.PI / 2 - 0.08;
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      const ca = r * Math.cos(a), cb = r * Math.cos(b), ya = cy + r * Math.sin(a), yb = cy + r * Math.sin(b);
      cuad(f(cu - ca, ya), f(cu + ca, ya), f(cu + cb, yb), f(cu - cb, yb), mat, col);
    }
  }
  function anillo(f, cu, cy, r0, r1, a0, a1, n, mat, col){
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      cuad(f(cu + r0 * Math.cos(a), cy + r0 * Math.sin(a)), f(cu + r1 * Math.cos(a), cy + r1 * Math.sin(a)),
           f(cu + r1 * Math.cos(b), cy + r1 * Math.sin(b)), f(cu + r0 * Math.cos(b), cy + r0 * Math.sin(b)), mat, col);
    }
  }
  const planoZ = z => (u, y) => [u, y, z];
  const planoX = x => (u, y) => [x, y, u];
  function tubo(x, z, y0, y1, r){
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a), xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', TUBO);
    }
    caja(x - r - 0.03, x + r + 0.03, y1 - 0.02, y1 + 0.14, z - r - 0.03, z + r + 0.03, 'metal', NEGRO);
  }
  // gabled house unit, ridge parallel to the street
  function unidad(x0, x1, z0, z1, al, cu, col, izq, der){
    const zm = (z0 + z1) / 2;
    shedZ(x0, x1, z0, zm, al, cu, col);
    shedZ(x0, x1, zm, z1, cu, al, col);
    const pisos = Math.floor((al - T) / 2.55);
    for (let j = 0; j < pisos; j++) {
      const y = T + 0.75 + j * 2.6;
      for (let i = 0; i < 3; i++) {
        const c = z0 + (z1 - z0) * (i + 0.5) / 3;
        if (izq) ventana('izq', c - 0.95, c + 0.95, y, y + 1.45, x0, {vidrio: VID, marco: MARCO, nx: 2});
        if (der) ventana('der', c - 0.95, c + 0.95, y, y + 1.45, x1, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
  }
  function chimeneas(x0, x1, z0, z1, yb, yt, col){
    caja(x0, x1, yb, yt, z0, z1, 'ladrillo', col);
    const w = x1 - x0, d = z1 - z0;
    [[0.2, 0.28, 1.5], [0.5, 0.28, 1.65], [0.8, 0.28, 1.8], [0.3, 0.75, 1.95], [0.7, 0.75, 1.75]].forEach(p =>
      tubo(x0 + w * p[0], z0 + d * p[1], yt, yt + p[2], 0.14));
  }

  // ---------- terrace and front steps ----------
  caja(0.1, 20.4, 0, T, 3.6, 66, 'ladrillo', PISO);
  for (let i = 0; i < 8; i++) {
    const y = (i + 1) * T / 9;
    caja(5, 17.6, 0, y, i * 0.45, 3.62, 'ladrillo', i % 2 ? 0xb07a63 : 0xa8705a);
    pano('frente', 5, 17.6, y - 0.035, y, i * 0.45 - 0.01, 'liso', 0xc9b3a2);
  }
  // red handrail on the left of the steps
  caja(5.1, 5.17, 0, 1.15, 0.5, 0.57, 'metal', ROJO);
  caja(5.1, 5.17, 1, 2.4, 3.3, 3.37, 'metal', ROJO);
  for (const h of [0, -0.45])
    cuad([5.13, 1.08 + h, 0.5], [5.13, 1.15 + h, 0.5], [5.13, 2.4 + h, 3.37], [5.13, 2.33 + h, 3.37], 'metal', ROJO);

  // ---------- low walls and red fences ----------
  caja(0.1, 13.2, T, 2.05, 5, 5.25, 'ladrillo', B3);
  baranda('frente', 0.15, 13.2, 2.05, 5.12, {alto: 1.95, color: ROJO, cada: 0.2});
  caja(15.4, 17.6, T, 2.05, 5, 5.25, 'ladrillo', B3);
  baranda('frente', 15.4, 17.6, 2.05, 5.12, {alto: 2.15, color: ROJO, cada: 0.18});

  // ---------- entrance arch ----------
  {
    const cx = 14.3, cy = 3.45, r0 = 0.66, r1 = 1.1, za = 4.4, zb = 6.2, n = 12;
    caja(cx - r1, cx - r0, T, cy, za, zb, 'ladrillo', B3);
    caja(cx + r0, cx + r1, T, cy, za, zb, 'ladrillo', B3);
    anillo(planoZ(za), cx, cy, r0, r1, 0, Math.PI, n, 'ladrillo', B3);
    anillo(planoZ(zb), cx, cy, r0, r1, 0, Math.PI, n, 'ladrillo', B3);
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      for (const r of [r0, r1])
        cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), za], [cx + r * Math.cos(b), cy + r * Math.sin(b), za],
             [cx + r * Math.cos(b), cy + r * Math.sin(b), zb], [cx + r * Math.cos(a), cy + r * Math.sin(a), zb],
             'ladrillo', r === r1 ? 0xb58468 : 0x8a5b45);
    }
    baranda('frente', cx - r0, cx + r0, T, 5.4, {alto: 2.15, color: ROJO, cada: 0.15});
    caja(cx - r0, cx + r0, 2.45, 2.53, 5.36, 5.44, 'metal', ROJO);
    caja(cx - r1 + 0.12, cx - r1 + 0.26, 2.9, 3.12, za - 0.04, za, 'liso', 0xd8d4c8);
  }

  // ---------- gatehouse with sign and planter ----------
  {
    const x0 = 17.6, x1 = 22.2, z = 1.3, h = 5.45;
    caja(x0, x1, 0, h, z, 6.4, 'ladrillo', B3);
    caja(x0 - 0.04, x1 + 0.04, h, h + 0.12, z - 0.04, 6.44, 'ladrillo', 0xa66e55);
    // planter
    caja(x0, x1, 0, 1.6, 0.02, z, 'ladrillo', B3);
    caja(x0, x1, 1.6, 1.78, 0.02, 0.2, 'ladrillo', 0xa66e55);
    caja(x1 - 0.18, x1, 1.6, 1.78, 0.2, z, 'ladrillo', 0xa66e55);
    techo(x0, x1 - 0.18, 0.2, z, 1.63, 'liso', 0x3f3a24);
    for (let i = 0; i < 64; i++) {
      const x = x0 + 0.35 + (i % 32) * 0.122, zz = i < 32 ? 0.42 : 0.85;
      const dx = ((i * 7) % 11 - 5) * 0.055, hh = 0.75 + ((i * 5) % 7) * 0.075, dz = ((i * 3) % 5 - 2) * 0.07;
      cuad([x - 0.05, 1.6, zz], [x + 0.05, 1.6, zz], [x + dx + 0.025, 1.6 + hh, zz + dz], [x + dx - 0.025, 1.6 + hh, zz + dz],
           'liso', i % 3 ? 0x5f8a2e : 0x7da53f);
    }
    // round window
    const cx = 20.45, cy = 3.3;
    disco(planoZ(z - 0.02), cx, cy, 0.76, 'vidrio', 0x1f2628, false);
    anillo(planoZ(z - 0.035), cx, cy, 0.74, 1.0, 0, Math.PI * 2, 24, 'ladrillo', 0xa9684c);
    anillo(planoZ(z - 0.045), cx, cy, 0.7, 0.76, 0, Math.PI * 2, 24, 'liso', 0x5a4035);
    // lettering
    aviso('frente', 18.7, 21.2, 4.8, 5.2, z - 0.03, 'LOS SAUCES', {fondo: 0xb0785c, tinta: 0x36463a});
    aviso('frente', 18.9, 21.05, 4.38, 4.68, z - 0.03, 'AV. 9 Nº 135 C 45', {fondo: 0xb0785c, tinta: 0x36463a});
    aviso('frente', 17.65, 18.05, 4.52, 4.7, z - 0.03, '135-45', {fondo: 0xd5e0e4, tinta: 0x24506e});
    // floodlight and wrought-iron hook
    caja(19.8, 20.02, h + 0.1, h + 0.28, z + 0.05, z + 0.2, 'metal', NEGRO);
    caja(21.72, 21.77, 4.1, 4.5, z - 0.07, z, 'metal', NEGRO);
    // side window and small canopy
    ventana('der', 2.7, 3.7, 3.1, 4.3, x1, {vidrio: VID, marco: 0x6b2f28});
    caja(x1, x1 + 0.6, 4.42, 4.5, 2.5, 3.9, 'metal', 0x8b8d8a);
  }

  // ---------- red steel frame and vehicle gate ----------
  for (const p of [[22.75, 1.6], [24.4, 1.6], [22.75, 4.6], [24.4, 4.6]])
    caja(p[0], p[0] + 0.09, 0, 4.9, p[1], p[1] + 0.09, 'metal', ROJO);
  for (const y of [1.75, 3.7, 4.82]) {
    caja(22.2, 24.49, y, y + 0.08, 1.6, 1.69, 'metal', ROJO);
    caja(22.2, 24.49, y, y + 0.08, 4.6, 4.69, 'metal', ROJO);
    caja(24.4, 24.49, y, y + 0.08, 1.6, 4.69, 'metal', ROJO);
  }
  cuad([22.75, 3.7, 1.63], [22.75, 3.79, 1.63], [24.45, 1.84, 1.63], [24.45, 1.75, 1.63], 'metal', ROJO);
  for (const x of [22.3, 26.9, 31.5]) caja(x, x + 0.1, 0, 1.95, 0.8, 0.9, 'metal', ROJO);
  baranda('frente', 22.4, 31.5, 0, 0.85, {alto: 1.85, color: ROJO, cada: 0.2});
  caja(22.4, 31.5, 0.42, 0.5, 0.82, 0.88, 'metal', ROJO);

  // ---------- tall blind right-hand block ----------
  shedX(20.8, 28, 7, 19, 13.7, 12.75, B1);
  caja(27.95, 28.3, 12.5, 12.72, 6.95, 19, 'liso', 0x7a3a2c); // eave
  caja(28, 28.1, 9, 12.55, 7.5, 7.6, 'metal', 0x2f3b52);       // downpipe
  // lower chimney shoulder on its left
  caja(19.3, 20.8, 0, 10.3, 7.5, 18.5, 'ladrillo', B1);
  caja(19.3, 20.8, 10.3, 10.42, 7.5, 18.5, 'ladrillo', 0xa66e55);
  [[19.55, 7.85, 11.9], [19.9, 7.85, 12], [20.25, 8.3, 12.7], [20.58, 8.3, 12.8]].forEach(c => tubo(c[0], c[1], 10.4, c[2], 0.14));
  // brick louvre
  pano('frente', 20.02, 20.76, 7.45, 8.15, 7.48, 'liso', 0x4d3528);
  for (let i = 0; i < 6; i++) caja(20.02, 20.76, 7.46 + i * 0.12, 7.51 + i * 0.12, 7.42, 7.5, 'ladrillo', B4);
  for (let j = 0; j < 3; j++) for (const z of [9.5, 13, 16.3])
    ventana('izq', z - 0.7, z + 0.7, 2.4 + j * 2.6, 3.8 + j * 2.6, 19.3, {vidrio: VID, marco: MARCO, nx: 2});
  // stepped-back right annex with red pipes and bay
  shedZ(28, 29.4, 9.5, 19, 9.3, 10, B4);
  caja(29.3, 29.42, 0.4, 9.35, 9.38, 9.5, 'metal', ROJO);
  caja(27.95, 29.5, 9.2, 9.34, 9.35, 9.5, 'metal', ROJO);
  caja(29.4, 30.1, 1.6, 6.2, 11, 17.5, 'liso', 0x7d2f2a);
  for (let j = 0; j < 2; j++) for (const z of [12.4, 16])
    ventana('der', z - 0.9, z + 0.9, 2.3 + j * 2.2, 3.6 + j * 2.2, 30.1, {vidrio: VID, marco: ROJO, nx: 2});

  // ---------- left block: gable facing the left boundary ----------
  shedZ(0.1, 7.3, 7, 10.5, 9.2, 10.4, B2);
  shedZ(0.1, 10.6, 10.5, 14.5, 10.8, 12.2, B2);
  shedZ(0.1, 10.6, 14.5, 21, 12.2, 9.6, B2);
  caja(0.1, 7.3, 9.05, 9.25, 6.82, 7.02, 'metal', ROJO); // red gutter
  for (let j = 0; j < 3; j++) {
    const y = T + 0.55 + j * 2.6;
    for (const x of [0.9, 4.4]) {
      ventana('frente', x, x + 2.4, y, y + 1.65, 7, {vidrio: VID, marco: MARCO, nx: 3});
      caja(x - 0.08, x + 2.48, y - 0.12, y, 6.88, 7, 'ladrillo', 0x855a43);
      if (j < 2) pano('frente', x + 0.1, x + 1.55, y + 1.05, y + 1.55, 6.955, 'liso', 0xb9b5a8);
    }
  }
  // projecting chimney tower
  caja(7.3, 8.75, 0, 11.1, 6.2, 10.5, 'ladrillo', 0xa57458);
  chimeneas(7.35, 8.7, 6.3, 7.8, 11.1, 11.6, 0xa57458);
  // satellite dish
  caja(6.6, 6.66, 9.2, 10.7, 7.5, 7.56, 'metal', 0x6b6b6b);
  disco(planoZ(7.47), 6.63, 10.7, 0.38, 'metal', 0x4d5054, false);
  // right bay: porthole, half-moon and window
  shedX(8.75, 10.6, 6.8, 10.5, 10.9, 10.4, B2);
  disco(planoZ(6.77), 9.65, 8.35, 0.42, 'vidrio', 0x24384a, false);
  anillo(planoZ(6.755), 9.65, 8.35, 0.4, 0.52, 0, Math.PI * 2, 18, 'ladrillo', 0x7f523d);
  disco(planoZ(6.77), 9.65, 6.45, 0.45, 'vidrio', 0x24303a, true);
  ventana('frente', 9.0, 10.35, 4.7, 5.75, 6.8, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 9.0, 10.35, 2.1, 3.5, 6.8, {vidrio: VID, marco: MARCO, nx: 2});
  // low garden terrace
  caja(10.6, 12.4, 0, 4.5, 8.5, 13, 'ladrillo', B2);
  caja(10.7, 12.3, 4.5, 4.75, 8.6, 9.0, 'liso', 0x4d6a30);
  // right side windows toward the court, and vent near the blind gable's peak
  for (let j = 0; j < 3; j++) for (const z of [15, 18.4])
    ventana('der', z - 0.8, z + 0.8, 2.3 + j * 2.6, 3.7 + j * 2.6, 10.6, {vidrio: VID, marco: MARCO, nx: 2});
  disco(planoX(0.06), 13.6, 10.7, 0.42, 'vidrio', 0x2b2a28, false);

  // ---------- central gabled house ----------
  shedX(10.6, 13.5, 22, 33, 7.2, 9.2, B4);
  shedX(13.5, 16.5, 22, 33, 9.2, 8.1, B4);
  disco(planoZ(21.93), 13.5, 7.9, 0.36, 'vidrio', 0xa9bccb, false);
  anillo(planoZ(21.92), 13.5, 7.9, 0.34, 0.46, 0, Math.PI * 2, 18, 'liso', 0xd3c5b4);
  for (let j = 0; j < 2; j++) for (const z of [24.2, 27.5, 30.8]) {
    ventana('der', z - 0.65, z + 0.65, 2.6 + j * 2.6, 4 + j * 2.6, 16.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', z - 0.65, z + 0.65, 2.4 + j * 2.4, 3.7 + j * 2.4, 10.6, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(16.45, 16.65, 7.95, 8.1, 22, 33, 'metal', ROJO);

  // ---------- rear houses around the inner court ----------
  unidad(19.6, 28, 19, 32, 9.8, 12, B4, true, true);
  unidad(20.4, 28, 32, 45, 9.3, 11.4, B4, true, true);
  unidad(19.6, 28, 45, 58, 9.8, 12, B4, true, true);
  chimeneas(19.7, 21, 30.6, 32, 9, 11.6, B4);
  chimeneas(20.5, 21.8, 43.6, 45, 8.5, 11, B4);
  chimeneas(19.7, 21, 56.4, 57.8, 9, 11.6, B4);

  unidad(0.1, 8.4, 24, 37, 9.2, 11.4, B2, false, true);
  unidad(0.1, 9.0, 37, 50, 8.8, 11, B2, false, true);
  unidad(0.1, 8.4, 50, 63, 9.2, 11.4, B2, false, true);
  chimeneas(7, 8.3, 35.5, 36.9, 8.5, 11.2, B2);
  chimeneas(7.6, 8.9, 48.5, 49.9, 8, 10.8, B2);

  unidad(11.8, 17.2, 40, 52, 7.2, 9.4, B4, true, true);
  chimeneas(15.8, 17.1, 40.1, 41.4, 6.7, 9.2, B4);

  // windows on street-facing and back-facing ends
  for (let j = 0; j < 3; j++) {
    const y = 2.25 + j * 2.6;
    for (const x of [21.6, 25]) ventana('fondo', x, x + 1.9, y, y + 1.4, 58, {vidrio: VID, marco: MARCO, nx: 2});
    for (const x of [1.4, 5.2]) ventana('fondo', x, x + 1.9, y, y + 1.4, 63, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (let j = 0; j < 2; j++) for (const x of [12.4, 15]) {
    ventana('frente', x, x + 1.5, 2.3 + j * 2.5, 3.6 + j * 2.5, 40, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', x, x + 1.5, 2.3 + j * 2.5, 3.6 + j * 2.5, 52, {vidrio: VID, marco: MARCO, nx: 2});
  }
}

export const medidas = { ancho: 12.8, fondo: 15.3, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e2, NE = 0x1d1e20, ROJO = 0xb01f2c, GR = 0x8b8782, VID = 0x2b3338;
  const TE = [0x9c8568, 0x8a7258, 0xa58c70, 0x937a5e];

  // ---------- helpers ----------
  const lerp = (a, b, t) => [a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t, a[2] + (b[2]-a[2])*t];
  const up = (p, h) => [p[0], p[1] + h, p[2]];
  // triangle a-b (base) and c (apex)
  const tri = (a, b, c, mat, col) => cuad(lerp(a, b, 0.5), b, c, a, mat, col);
  // clay tile slope with real ribs
  const teja = (e0, e1, r0, r1, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = i/n, tm = (i+0.5)/n, t1 = (i+1)/n;
      const em = up(lerp(e0, e1, tm), 0.08), rm = up(lerp(r0, r1, tm), 0.08);
      cuad(lerp(e0, e1, t0), em, rm, lerp(r0, r1, t0), 'liso', TE[i % 4]);
      cuad(em, lerp(e0, e1, t1), lerp(r0, r1, t1), rm, 'liso', TE[(i + 1) % 4]);
    }
  };

  // ---------- ground floor volumes ----------
  const H = 3.2;
  caja(0.55, 11.3, 0, H, 1.3, 13.2, 'liso', 0xd2d0ca);
  caja(0.55, 1.35, 0, H, 0.45, 1.3, 'liso', NE);
  caja(3.1, 11.3, 0, H, 0.45, 1.3, 'liso', NE);
  caja(1.35, 3.1, 2.4, H, 0.45, 1.3, 'liso', NE);
  caja(11.3, 12.5, 0, H, 1.65, 11.15, 'liso', NE);
  caja(0.55, 1.95, 0, 2.9, 13.2, 15.25, 'liso', 0xd2d0ca);
  // chamfered corner
  const k = Math.SQRT1_2;
  const ch = (off, s0, s1, y0, y1, mat, col) => {
    const f = (s, y) => [11.3 + s*k + off*k, y, 0.45 + s*k - off*k];
    cuad(f(s0, y0), f(s1, y0), f(s1, y1), f(s0, y1), mat, col);
  };
  const LC = 1.697;
  ch(0, 0, LC, 0, H, 'liso', NE);
  tri([11.3, H, 0.45], [12.5, H, 1.65], [11.3, H, 1.65], 'concreto', 0x77736d);
  ch(0.05, 0, LC, 0, 0.52, 'concreto', GR);
  ch(0.03, 0.12, 0.8, 0.6, 2.35, 'vidrio', VID);
  ch(0.03, 0.88, 1.6, 0.6, 2.35, 'vidrio', VID);
  ch(0.05, 0.1, 1.6, 1.0, 1.3, 'liso', 0x3a3a3d);
  for (let i = 0; i <= 8; i++) ch(0.06, 0.1 + i*0.185, 0.125 + i*0.185, 0.55, 2.4, 'metal', NE);

  // tiled plinth
  caja(0.55, 1.35, 0, 0.52, 0.38, 0.46, 'concreto', GR);
  caja(4.2, 11.3, 0, 0.52, 0.38, 0.46, 'concreto', GR);
  caja(12.49, 12.56, 0, 0.52, 1.65, 11.15, 'concreto', GR);
  for (let x = 4.8; x < 11.2; x += 0.6) pano('frente', x, x + 0.015, 0, 0.52, 0.375, 'liso', 0x6d6964);
  for (let z = 2.2; z < 11; z += 0.6) pano('der', z, z + 0.015, 0, 0.52, 12.565, 'liso', 0x6d6964);

  // entrance: steps and recessed door
  caja(1.15, 4.15, 0, 0.14, 0.05, 0.46, 'concreto', 0x7d7974);
  caja(1.35, 3.1, 0, 0.28, 0.42, 1.3, 'concreto', 0x86827c);
  ventana('frente', 1.4, 2.2, 0.3, 2.36, 1.3, {vidrio: VID, marco: NE, nx: 2, ny: 3});
  ventana('frente', 2.25, 3.05, 0.3, 2.36, 1.3, {vidrio: VID, marco: NE, nx: 2, ny: 3});
  baranda('frente', 2.3, 3.1, 0.28, 0.5, {alto: 0.95, color: NE, cada: 0.12});

  // front shop windows
  ventana('frente', 0.6, 1.3, 0.56, 2.36, 0.45, {vidrio: VID, marco: NE, nx: 1, ny: 2});
  caja(0.62, 1.28, 1.02, 1.34, 0.36, 0.46, 'liso', 0x35353a);
  aviso('frente', 0.63, 1.27, 1.04, 1.32, 0.35, 'POSTRES', {fondo: 0x35353a, tinta: 0xe8e8e8});
  // renovation posters
  const poster = (a) => {
    caja(a, a + 1.0, 0.56, 2.2, 0.36, 0.46, 'liso', 0x26282b);
    aviso('frente', a + 0.2, a + 0.8, 1.72, 2.08, 0.35, 'Aroma', {fondo: 0x26282b, tinta: 0xffffff});
    aviso('frente', a + 0.04, a + 0.96, 1.42, 1.62, 0.35, 'EN REMODELACIÓN', {fondo: 0x26282b, tinta: 0xf0e04a});
    pano('frente', a + 0.1, a + 0.4, 0.95, 1.25, 0.35, 'liso', 0xe6cf2e);
    for (let i = 0; i < 4; i++) pano('frente', a + 0.5, a + 0.9, 0.95 + i*0.09, 0.99 + i*0.09, 0.35, 'liso', 0xd8d8d8);
  };
  poster(3.15);
  poster(9.75);
  const nom = ['PASABOCAS', 'PANADERÍA', 'DESAYUNOS', 'GALLETAS'];
  for (let i = 0; i < 4; i++) {
    const a = 4.25 + i*1.36;
    ventana('frente', a, a + 1.32, 0.56, 2.36, 0.45, {vidrio: VID, marco: NE, nx: 3, ny: 2});
    caja(a, a + 1.32, 1.0, 1.32, 0.36, 0.46, 'liso', 0x3a3a3f);
    aviso('frente', a + 0.06, a + 1.26, 1.03, 1.29, 0.35, nom[i], {fondo: 0x3a3a3f, tinta: 0xe4e4e4});
  }
  ventana('frente', 10.8, 11.25, 0.56, 2.36, 0.45, {vidrio: VID, marco: NE, nx: 1, ny: 2});

  // side shop windows
  const nomL = ['ALMUERZOS', 'DESAYUNOS', 'ALDO COSTILLA', 'CAFETERÍA', '', 'POSTRES'];
  for (let i = 0; i < 6; i++) {
    const a = 1.75 + i*1.56;
    if (i === 4) {
      caja(12.45, 12.6, 0.56, 2.3, a + 0.1, a + 1.4, 'liso', 0x26282b);
      aviso('der', a + 0.3, a + 1.2, 1.7, 2.1, 12.61, 'Aroma', {fondo: 0x26282b, tinta: 0xffffff});
      aviso('der', a + 0.15, a + 1.35, 1.35, 1.6, 12.61, 'EN REMODELACIÓN', {fondo: 0x26282b, tinta: 0xf0e04a});
      pano('der', a + 0.25, a + 0.6, 0.85, 1.2, 12.61, 'liso', 0xe6cf2e);
      continue;
    }
    ventana('der', a, a + 1.5, 0.56, 2.36, 12.5, {vidrio: VID, marco: NE, nx: 4, ny: 2});
    caja(12.45, 12.59, 1.0, 1.32, a, a + 1.5, 'liso', 0x3a3a3f);
    aviso('der', a + 0.08, a + 1.42, 1.03, 1.29, 12.6, nomL[i], {fondo: 0x3a3a3f, tinta: 0xe4e4e4});
  }

  // ---------- sign band ----------
  const Y0 = 2.4, Y1 = 3.25;
  caja(0.5, 11.3, Y0, Y1, 0.12, 0.6, 'liso', NE);
  caja(12.4, 12.72, Y0, Y1, 1.54, 11.15, 'liso', NE);
  const P = [11.3, 0.12], Q = [12.72, 1.54];
  cuad([P[0], Y0, P[1]], [Q[0], Y0, Q[1]], [Q[0], Y1, Q[1]], [P[0], Y1, P[1]], 'liso', NE);
  cuad([P[0], Y0, P[1]], [Q[0], Y0, Q[1]], [12.5, Y0, 1.65], [11.3, Y0, 0.45], 'liso', NE);
  cuad([P[0], Y1, P[1]], [Q[0], Y1, Q[1]], [12.4, Y1, 1.7], [11.3, Y1, 0.6], 'liso', NE);
  const franja = (y0, y1, d, col) => {
    caja(0.5, 11.3, y0, y1, 0.12 - d, 0.14, 'liso', col);
    caja(12.7, 12.72 + d, y0, y1, 1.54, 11.15, 'liso', col);
    cuad([P[0], y0, P[1] - d], [Q[0] + d, y0, Q[1]], [Q[0] + d, y1, Q[1]], [P[0], y1, P[1] - d], 'liso', col);
  };
  franja(Y0, Y0 + 0.08, 0.06, ROJO);
  franja(Y1 - 0.08, Y1, 0.06, ROJO);
  for (let i = 0; i < 5; i++) franja(2.55 + i*0.125, 2.585 + i*0.125, 0.02, 0x77787a);

  const rot = (a, b, t) => {
    caja(a, b, 2.55, 3.1, 0.06, 0.13, 'liso', 0xe8e8e8);
    caja(a + 0.03, b - 0.03, 2.58, 3.07, 0.045, 0.1, 'liso', 0x25272a);
    aviso('frente', a + 0.08, b - 0.08, 2.62, 3.03, 0.035, t, {fondo: 0x25272a, tinta: 0xffffff});
  };
  rot(0.75, 2.65, 'PANADERÍA');
  rot(2.85, 4.75, 'PASTELERÍA');
  rot(4.95, 6.95, 'CAFETERÍA');
  rot(7.15, 9.25, 'RESTAURANTE');
  caja(9.65, 11.2, 2.5, 3.15, 0.05, 0.13, 'liso', NE);
  aviso('frente', 9.7, 10.95, 2.52, 3.13, 0.04, 'Aroma', {fondo: NE, tinta: 0xffffff});
  cuad([10.93, 2.68, 0.035], [11.12, 2.72, 0.035], [11.17, 2.88, 0.035], [10.95, 2.8, 0.035], 'liso', 0xf2f2f2);
  // side band: product panels and PANADERÍA
  for (let i = 0; i < 4; i++) {
    const a = 2.0 + i*1.25;
    caja(12.7, 12.75, 2.55, 3.1, a, a + 0.8, 'liso', 0xe0e0e0);
    pano('der', a + 0.04, a + 0.76, 2.59, 3.06, 12.76, 'liso', 0x3a2a28);
    pano('der', a + 0.22, a + 0.58, 2.68, 2.88, 12.765, 'liso', 0xe2dcd2);
    pano('der', a + 0.32, a + 0.48, 2.88, 2.98, 12.765, 'liso', 0xe2dcd2);
  }
  caja(12.7, 12.75, 2.55, 3.1, 7.4, 9.7, 'liso', 0xe8e8e8);
  pano('der', 7.43, 9.67, 2.58, 3.07, 12.76, 'liso', 0x25272a);
  aviso('der', 7.5, 9.6, 2.62, 3.03, 12.77, 'PANADERÍA', {fondo: 0x25272a, tinta: 0xffffff});

  // ---------- upper volumes ----------
  caja(0.55, 5.0, H - 0.05, 6.3, 2.9, 10.6, 'liso', BL);     // left wing
  caja(5.0, 11.2, H - 0.05, 6.6, 2.4, 9.0, 'liso', BL);      // front gable
  caja(5.0, 11.8, H - 0.05, 6.6, 7.0, 11.0, 'liso', BL);     // side gable
  tri([5.0, 6.6, 2.4], [11.2, 6.6, 2.4], [8.1, 8.6, 2.4], 'liso', BL);
  tri([11.8, 6.6, 7.0], [11.8, 6.6, 11.0], [11.8, 8.6, 9.0], 'liso', BL);
  tri([5.0, 6.6, 7.0], [5.0, 6.6, 11.0], [5.0, 8.6, 9.0], 'liso', BL);
  tri([0.55, 6.3, 2.9], [0.55, 6.3, 10.6], [0.55, 8.0, 6.75], 'liso', BL);

  // roofs
  teja([0.5, 6.19, 2.65], [7.2, 6.19, 2.65], [0.5, 8.0, 6.75], [7.2, 8.0, 6.75], 26);
  teja([0.5, 6.19, 10.85], [7.2, 6.19, 10.85], [0.5, 8.0, 6.75], [7.2, 8.0, 6.75], 26);
  teja([11.45, 6.44, 2.27], [11.45, 6.44, 9.0], [8.1, 8.6, 2.27], [8.1, 8.6, 9.0], 26);
  teja([4.9, 6.54, 2.27], [4.9, 6.54, 9.0], [8.1, 8.6, 2.27], [8.1, 8.6, 9.0], 26);
  teja([4.95, 6.4, 6.8], [11.95, 6.4, 6.8], [4.95, 8.6, 9.0], [11.95, 8.6, 9.0], 26);
  teja([4.95, 6.4, 11.2], [11.95, 6.4, 11.2], [4.95, 8.6, 9.0], [11.95, 8.6, 9.0], 26);
  caja(0.5, 7.1, 7.95, 8.13, 6.65, 6.85, 'liso', 0x8a7258);
  caja(8.0, 8.2, 8.55, 8.72, 2.27, 9.0, 'liso', 0x8a7258);
  caja(4.95, 11.95, 8.55, 8.72, 8.9, 9.1, 'liso', 0x8a7258);

  // dark verge trims on gables
  const w = 0.17;
  cuad([4.88, 6.55, 2.26], [8.1, 8.66, 2.26], [8.1, 8.66 - w, 2.26], [4.88, 6.55 - w, 2.26], 'liso', NE);
  cuad([11.45, 6.48, 2.26], [8.1, 8.66, 2.26], [8.1, 8.66 - w, 2.26], [11.45, 6.48 - w, 2.26], 'liso', NE);
  cuad([4.88, 6.55 - w, 2.26], [8.1, 8.66 - w, 2.26], [8.1, 8.66 - w, 2.42], [4.88, 6.55 - w, 2.42], 'liso', NE);
  cuad([11.45, 6.48 - w, 2.26], [8.1, 8.66 - w, 2.26], [8.1, 8.66 - w, 2.42], [11.45, 6.48 - w, 2.42], 'liso', NE);
  cuad([11.96, 6.44, 6.8], [11.96, 8.66, 9.0], [11.96, 8.66 - w, 9.0], [11.96, 6.44 - w, 6.8], 'liso', NE);
  cuad([11.96, 6.44, 11.2], [11.96, 8.66, 9.0], [11.96, 8.66 - w, 9.0], [11.96, 6.44 - w, 11.2], 'liso', NE);
  cuad([0.49, 6.23, 2.65], [0.49, 8.05, 6.75], [0.49, 7.9, 6.75], [0.49, 6.08, 2.65], 'liso', NE);
  cuad([0.49, 6.23, 10.85], [0.49, 8.05, 6.75], [0.49, 7.9, 6.75], [0.49, 6.08, 10.85], 'liso', NE);
  // gutters
  caja(0.5, 4.98, 6.1, 6.22, 2.6, 2.92, 'metal', NE);
  caja(11.18, 11.5, 6.34, 6.46, 2.3, 6.1, 'metal', NE);
  caja(0.55, 5.0, 6.1, 6.2, 10.58, 10.88, 'metal', NE);
  caja(5.0, 11.8, 6.3, 6.42, 10.98, 11.22, 'metal', NE);

  // ---------- upper front details ----------
  const vo = {vidrio: 0x4a5552, marco: NE, grosor: 0.08, saliente: 0.07};
  ventana('frente', 2.2, 3.8, 4.7, 6.02, 2.9, {...vo, nx: 5, ny: 4});
  caja(2.12, 3.88, 4.62, 4.71, 2.8, 2.92, 'liso', NE);
  ventana('frente', 6.2, 7.25, 4.85, 6.18, 2.4, {...vo, nx: 4, ny: 4});
  ventana('frente', 8.45, 9.95, 4.85, 6.18, 2.4, {...vo, nx: 5, ny: 4});
  // white painted brick panel between the windows
  caja(7.25, 8.45, 4.85, 6.18, 2.36, 2.42, 'ladrillo', 0xeeeeea);
  for (let i = 1; i < 11; i++) pano('frente', 7.27, 8.43, 4.85 + i*0.12, 4.862 + i*0.12, 2.355, 'liso', 0xc4c4be);
  caja(5.95, 10.2, 4.7, 4.84, 2.24, 2.42, 'liso', NE);
  caja(5.0, 11.2, 6.38, 6.41, 2.375, 2.41, 'liso', 0xa9a8a2);
  // diamond vent
  cuad([8.1, 7.98, 2.385], [8.2, 8.08, 2.385], [8.1, 8.18, 2.385], [8.0, 8.08, 2.385], 'liso', 0x3a3a38);
  // arched moulding above the shop roof
  const cx = 5.88, cy = 3.2, n = 14;
  const arco = (ri, re, z, col) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI*i/n, b = Math.PI*(i+1)/n;
      cuad([cx + ri*Math.cos(a), cy + ri*Math.sin(a), z], [cx + re*Math.cos(a), cy + re*Math.sin(a), z],
           [cx + re*Math.cos(b), cy + re*Math.sin(b), z], [cx + ri*Math.cos(b), cy + ri*Math.sin(b), z], 'liso', col);
    }
  };
  arco(0.5, 0.8, 2.36, i0());
  arco(0.45, 0.5, 2.35, 0x55544f);
  arco(0.8, 0.83, 2.37, 0xa5a49e);
  function i0() { return 0xdadad5; }
  // street plate
  caja(10.45, 10.95, 3.72, 3.95, 2.37, 2.41, 'liso', 0xd8dcd6);
  pano('frente', 10.48, 10.92, 3.8, 3.87, 2.365, 'liso', 0x3d5a4a);
  // weathered flashing at the shop roof
  caja(0.55, 5.0, H, 3.32, 2.82, 2.92, 'liso', 0x3b3b36);
  caja(6.75, 11.2, H, 3.28, 2.34, 2.42, 'liso', 0x3b3b36);
  caja(11.18, 11.26, H, 3.28, 2.4, 6.0, 'liso', 0x3b3b36);
  // downpipes
  caja(4.92, 5.02, H, 6.5, 2.32, 2.42, 'metal', NE);
  caja(4.55, 4.63, H, 6.15, 2.82, 2.92, 'metal', 0xc9c9c5);
  caja(0.55, 0.63, H, 6.15, 2.82, 2.92, 'metal', NE);
  caja(11.1, 11.2, H, 6.42, 2.31, 2.41, 'metal', NE);

  // ---------- right side ----------
  caja(11.19, 11.29, 4.0, 6.4, 5.7, 5.8, 'metal', NE);
  caja(11.19, 11.29, 3.9, 4.0, 4.9, 5.8, 'metal', NE);
  caja(11.19, 11.29, H, 4.0, 4.9, 5.0, 'metal', NE);
  caja(11.79, 11.89, H, 6.4, 7.05, 7.15, 'metal', NE);
  ventana('der', 8.15, 9.85, 4.75, 6.1, 11.8, {...vo, nx: 6, ny: 4});
  caja(11.78, 11.92, 4.66, 4.76, 8.05, 9.95, 'liso', NE);
  caja(11.79, 11.83, 7.2, 7.8, 8.82, 9.18, 'liso', 0x9a9994);
  for (let i = 0; i < 5; i++) pano('der', 8.85, 9.15, 7.25 + i*0.11, 7.31 + i*0.11, 11.84, 'liso', 0x3c3c3a);

  // side chimney stack
  caja(11.0, 11.85, H - 0.05, 6.7, 5.95, 7.02, 'liso', BL);
  cuad([11.85, 6.7, 5.95], [11.85, 6.7, 7.02], [11.75, 7.0, 6.85], [11.75, 7.0, 6.1], 'liso', BL);
  cuad([11.0, 6.7, 5.95], [11.85, 6.7, 5.95], [11.75, 7.0, 6.1], [11.05, 7.0, 6.1], 'liso', BL);
  const chimenea = (x0, x1, z0, z1, yb, yt, col, remate) => {
    caja(x0, x1, yb, yt, z0, z1, 'liso', col);
    caja(x0 - 0.07, x1 + 0.07, yt - 0.5, yt - 0.42, z0 - 0.07, z1 + 0.07, 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = x0 + (x1 - x0)*(i + 0.3)/4, b = x0 + (x1 - x0)*(i + 0.7)/4;
      pano('frente', a, b, yt - 0.34, yt - 0.08, z0 - 0.01, 'liso', 0x2a2826);
      pano('fondo', a, b, yt - 0.34, yt - 0.08, z1 + 0.01, 'liso', 0x2a2826);
      const c = z0 + (z1 - z0)*(i + 0.3)/4, d = z0 + (z1 - z0)*(i + 0.7)/4;
      pano('der', c, d, yt - 0.34, yt - 0.08, x1 + 0.01, 'liso', 0x2a2826);
      pano('izq', c, d, yt - 0.34, yt - 0.08, x0 - 0.01, 'liso', 0x2a2826);
    }
    const o = 0.13, mx = (x0 + x1)/2, mz = (z0 + z1)/2, y = yt, t = yt + 0.24;
    caja(x0 - o, x1 + o, y - 0.02, y + 0.05, z0 - o, z1 + o, 'liso', TE[1]);
    const A = [x0 - o, y + 0.05, z0 - o], B = [x1 + o, y + 0.05, z0 - o], C = [x1 + o, y + 0.05, z1 + o], D = [x0 - o, y + 0.05, z1 + o], T = [mx, t, mz];
    tri(A, B, T, 'liso', TE[0]); tri(B, C, T, 'liso', TE[2]);
    tri(C, D, T, 'liso', TE[0]); tri(D, A, T, 'liso', TE[2]);
    caja(mx - 0.08, mx + 0.08, t - 0.08, t + remate, mz - 0.08, mz + 0.08, 'liso', TE[1]);
  };
  chimenea(11.05, 11.75, 6.1, 6.85, 6.65, 8.95, BL, 0.14);
  chimenea(3.5, 4.2, 7.0, 7.7, 7.2, 8.75, 0x9b8f82, 0.06);

  // TV antenna fixed to the left chimney
  caja(4.18, 4.22, 8.0, 9.5, 7.3, 7.34, 'metal', 0x6c6c6c);
  caja(3.5, 5.3, 9.38, 9.41, 7.305, 7.335, 'metal', 0x6c6c6c);
  for (let i = 0; i < 8; i++) caja(3.52 + i*0.25, 3.54 + i*0.25, 9.385, 9.405, 7.02, 7.62, 'metal', 0x6c6c6c);

  // ---------- back and left (inferred) ----------
  ventana('fondo', 1.8, 3.4, 4.6, 5.9, 10.6, {...vo, nx: 4, ny: 3});
  ventana('fondo', 6.0, 7.4, 4.7, 6.0, 11.0, {...vo, nx: 4, ny: 3});
  ventana('fondo', 9.0, 10.4, 4.7, 6.0, 11.0, {...vo, nx: 4, ny: 3});
  ventana('fondo', 3.2, 4.6, 1.0, 2.3, 13.2, {...vo, nx: 3, ny: 2});
  ventana('fondo', 8.4, 9.8, 1.0, 2.3, 13.2, {...vo, nx: 3, ny: 2});
  caja(6.2, 7.2, 0, 2.2, 13.18, 13.25, 'metal', 0x3a3c3e);
  techo(0.6, 11.25, 11.0, 13.15, H + 0.01, 'concreto', 0x85817a);
  techo(0.6, 11.25, 0.65, 2.35, H + 0.01, 'concreto', 0x77736d);
  techo(11.3, 12.4, 1.75, 11.1, H + 0.01, 'concreto', 0x77736d);
  techo(0.6, 1.9, 13.25, 15.2, 2.91, 'concreto', 0x85817a);
}

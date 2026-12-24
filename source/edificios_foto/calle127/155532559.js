export const medidas = { ancho: 12.6, fondo: 25.1, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.3, D = 24.9;
  const BL = 0xe4e4e0, BL2 = 0xd3d3ce, LOSA = 0xb9b8b2, NEG = 0x1d1e20, NEG2 = 0x2b2c2f;
  const VID = 0x39434a, VCL = 0x77838a, MOSC = 0x25272a, MCL = 0xc9cac6, TEAL = 0x3fb8a4;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.9, 1.5, D, 'liso', BL);
  caja(0, 8.9, 0, 3.9, 0, 1.5, 'liso', NEG);
  caja(8.9, 11.8, 2.75, 3.9, 0, 1.5, 'liso', NEG);
  caja(11.8, W, 0, 3.9, 0, 1.5, 'liso', BL);
  pano('frente', 11.8, W, 0, 3.9, -0.02, 'liso', NEG);
  caja(0, W, 3.9, 9.0, 0, D, 'liso', BL);

  // slab over the shops, and the ledge between 2nd and 3rd floors
  caja(0, 12.6, 3.85, 4.2, -0.95, 0.1, 'concreto', LOSA);
  caja(0, 12.6, 4.2, 4.27, -0.95, 0.1, 'liso', BL2);
  caja(W - 0.05, 12.6, 3.9, 4.2, 0.1, D, 'concreto', LOSA);
  caja(0, 12.6, 6.45, 6.7, -0.5, 0.1, 'concreto', LOSA);
  caja(0, 12.6, 6.7, 6.75, -0.5, 0.1, 'liso', BL2);
  caja(W - 0.05, 12.6, 6.45, 6.7, 0.1, D, 'concreto', LOSA);

  // parapet
  caja(0, W, 9.0, 9.4, 0, 0.2, 'liso', BL);
  caja(0, W, 9.0, 9.4, D - 0.2, D, 'liso', BL);
  caja(0, 0.2, 9.0, 9.4, 0.2, D - 0.2, 'liso', BL);
  caja(W - 0.2, W, 9.0, 9.4, 0.2, D - 0.2, 'liso', BL);
  caja(0, W + 0.05, 9.36, 9.45, -0.2, 0.25, 'concreto', LOSA);
  caja(W - 0.22, W + 0.05, 9.36, 9.45, 0.25, D, 'concreto', LOSA);

  // ---------- third floor: pilasters framing four dark windows ----------
  caja(0, W, 8.98, 9.36, -0.14, 0, 'liso', BL);
  const pil = [[0, 0.28], [3.08, 3.32], [6.08, 6.32], [9.1, 9.34], [12.04, W]];
  for (const p of pil) caja(p[0], p[1], 6.7, 8.98, -0.14, 0, 'liso', BL);
  const v3 = [[0.36, 3.0], [3.4, 6.0], [6.4, 9.02], [9.42, 11.96]];
  v3.forEach((v, i) => {
    ventana('frente', v[0], v[1], 7.65, 8.9, 0, {vidrio: VID, marco: MOSC, grosor: 0.08, nx: 3, ny: 1});
    caja(v[0], v[1], 7.56, 7.65, -0.1, 0, 'liso', BL2);
    const c = (v[0] + v[1]) / 2, y = 7.8;
    aviso('frente', c - 0.55, c + 0.55, y + 0.42, y + 0.86, -0.07, i === 0 ? 'SALE' : 'SE VENDE', {fondo: 0xc9bdb6, tinta: 0xb8392f});
    aviso('frente', c - 0.55, c + 0.55, y, y + 0.42, -0.07, '311 590 6921', {fondo: 0xc9c4be, tinta: 0x333333});
  });

  // ---------- second floor: two pairs of windows with light grilles ----------
  const v2 = [[0.4, 2.65], [3.3, 5.45], [7.15, 9.3], [9.85, 11.95]];
  for (const v of v2) {
    ventana('frente', v[0], v[1], 4.98, 6.4, 0, {vidrio: VCL, marco: MCL, grosor: 0.05, nx: 9, ny: 3});
    caja(v[0] - 0.05, v[1] + 0.05, 4.89, 4.98, -0.1, 0, 'liso', BL2);
  }
  aviso('frente', 3.5, 5.4, 5.93, 6.35, -0.08, 'SE ARRIENDA', {fondo: 0xe9e6e2, tinta: 0xc9241f});
  aviso('frente', 3.5, 5.4, 5.53, 5.93, -0.08, '311 812 2294', {fondo: 0xe9e6e2, tinta: 0x1b1b1b});
  aviso('frente', 3.5, 5.4, 5.13, 5.53, -0.08, '321 389 2393', {fondo: 0xe9e6e2, tinta: 0x1b1b1b});

  // ---------- ground floor ----------
  // large shop window: glazed top, whitened lower panes
  ventana('frente', 0.35, 4.6, 2.2, 3.7, 0, {vidrio: 0x4a5153, marco: MOSC, nx: 3, ny: 1});
  ventana('frente', 0.35, 4.6, 0.45, 2.15, 0, {vidrio: 0xb9c0c0, marco: MOSC, nx: 3, ny: 1});
  caja(0.25, 4.7, 0, 0.42, -0.06, 0, 'liso', NEG2);
  aviso('frente', 1.95, 2.95, 1.6, 1.95, -0.07, 'SE ARRIENDA', {fondo: 0xe6dfda, tinta: 0xc9241f});
  aviso('frente', 1.95, 2.95, 1.25, 1.6, -0.07, '311 812 2294', {fondo: 0xe6dfda, tinta: 0x222222});
  // black doors with small transom
  caja(4.85, 5.75, 0, 2.35, -0.05, 0, 'metal', NEG2);
  caja(5.85, 6.75, 0, 2.35, -0.05, 0, 'metal', NEG2);
  caja(5.6, 5.66, 1.0, 1.2, -0.1, -0.04, 'metal', 0xa0a0a0);
  caja(5.94, 6.0, 1.0, 1.2, -0.1, -0.04, 'metal', 0xa0a0a0);
  aviso('frente', 5.55, 6.05, 2.45, 2.65, -0.03, '125', {fondo: 0x2d5a4c, tinta: 0xffffff});
  ventana('frente', 5.4, 6.75, 3.3, 3.7, 0, {vidrio: VCL, marco: MCL, grosor: 0.04, nx: 6, ny: 1});
  // narrow window with grille
  ventana('frente', 7.0, 8.35, 2.3, 3.72, 0, {vidrio: VCL, marco: MCL, grosor: 0.05, nx: 6, ny: 2});
  ventana('frente', 7.0, 8.35, 0.75, 2.15, 0, {vidrio: 0x59656a, marco: MOSC, nx: 2, ny: 1});
  aviso('frente', 7.1, 8.25, 1.85, 2.08, -0.07, 'MOTOS', {fondo: 0x2b2c2f, tinta: 0xd8d8d8});

  // recessed RODDOS entrance
  pano('frente', 8.9, 11.8, 0, 2.75, 1.48, 'liso', 0x121315);
  ventana('frente', 9.0, 10.3, 0.1, 2.6, 1.48, {vidrio: 0x2a3236, marco: MOSC, nx: 2, ny: 1});
  ventana('frente', 10.4, 11.7, 0.1, 2.6, 1.48, {vidrio: 0x2a3236, marco: MOSC, nx: 2, ny: 1});
  pano('der', 0, 1.5, 0, 2.75, 8.92, 'liso', NEG);
  pano('izq', 0, 1.5, 0, 2.75, 11.78, 'liso', NEG);
  caja(8.9, 11.8, 2.6, 2.75, 0, 0.3, 'metal', 0x3a3c3f);
  caja(8.82, 8.9, 0, 2.75, -0.04, 0.1, 'metal', 0x3a3c3f);
  caja(11.8, 11.88, 0, 2.75, -0.04, 0.1, 'metal', 0x3a3c3f);

  // sign box: R + turquoise disc + DDOS
  caja(8.75, 12.1, 2.72, 3.83, -0.22, 0, 'liso', 0x26282a);
  aviso('frente', 9.1, 9.62, 3.02, 3.52, -0.235, 'R', {fondo: 0x26282a, tinta: 0xf4f4f4});
  aviso('frente', 10.32, 11.95, 3.02, 3.52, -0.235, 'DDOS', {fondo: 0x26282a, tinta: 0xf4f4f4});
  const cx = 9.97, cy = 3.27, N = 20;
  const anillo = (r0, r1, desde, hasta, z, col) => {
    for (let k = desde; k < hasta; k++) {
      const a = k * 2 * Math.PI / N, b = (k + 1) * 2 * Math.PI / N;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  anillo(0.4, 0.48, 3, 17, -0.24, TEAL);
  anillo(0.27, 0.35, 0, N, -0.24, TEAL);
  anillo(0.12, 0.23, 0, N, -0.24, 0xf4f4f4);
  aviso('frente', 11.92, 12.22, 1.75, 2.15, -0.035, 'P', {fondo: 0xd9b32e, tinta: 0x1b1b1b});

  // ---------- right side (alley) ----------
  rejilla(0.5, 24.4, 7.65, 8.9, 8, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, W, {vidrio: VID, marco: MOSC, nx: 3, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  for (const z of [3.2, 9.2, 15.2, 21.2])
    ventana('der', z, z + 1.8, 5.0, 6.35, W, {vidrio: VCL, marco: MCL, grosor: 0.05, nx: 6, ny: 2});
  pano('der', 0, D, 0, 0.45, W + 0.015, 'concreto', 0xaaa9a3);
  caja(W, W + 0.08, 0.4, 3.9, 6.0, 6.08, 'metal', 0x9a9a96);
  caja(W, W + 0.16, 1.3, 1.9, 6.4, 6.9, 'metal', 0x8d908f);

  // ---------- back ----------
  rejilla(0.4, 11.9, 7.65, 8.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: MOSC, nx: 3, ny: 1});
  }, {margenX: 0.25, margenY: 0});
  rejilla(0.4, 11.9, 4.95, 6.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VCL, marco: MCL, grosor: 0.05, nx: 4, ny: 2});
  }, {margenX: 0.4, margenY: 0});
  caja(5.6, 6.6, 0, 2.2, D, D + 0.05, 'metal', 0x55585a);
  ventana('fondo', 1.5, 3.5, 1.2, 2.5, D, {vidrio: VCL, marco: MCL, nx: 3, ny: 1});
  ventana('fondo', 8.8, 10.8, 1.2, 2.5, D, {vidrio: VCL, marco: MCL, nx: 3, ny: 1});

  // ---------- roof ----------
  techo(0.2, W - 0.2, 0.2, D - 0.2, 9.02, 'concreto', 0x98978f);
  // low bluish sheet roof behind the parapet
  const z0 = 0.6, zm = 6.2, z1 = 11.8, xa = 0.4, xb = 11.9, yb = 9.0, yr = 9.95;
  caja(xa, xb, yb, 9.2, z0, z1, 'liso', BL2);
  inclinado(xa, xb, 9.2, z0, yr, zm, 'metal', 0x7f9fc0);
  inclinado(xa, xb, 9.2, z1, yr, zm, 'metal', 0x7f9fc0);
  for (const x of [xa, xb])
    cuad([x, 9.2, z0], [x, 9.2, zm], [x, 9.2, z1], [x, yr, zm], 'liso', BL2);
  // white rooftop room with two dark water tanks
  caja(0.2, 4.8, 9.0, 10.6, 13.5, 18.5, 'liso', BL);
  caja(0.1, 4.9, 10.6, 10.7, 13.4, 18.6, 'concreto', LOSA);
  ventana('der', 15.2, 16.8, 9.5, 10.4, 4.8, {vidrio: VID, marco: MOSC, nx: 2, ny: 1});
  for (const tx of [1.6, 3.4]) {
    const tz = 14.8, r = 0.65, M = 10;
    for (let k = 0; k < M; k++) {
      const a = k * 2 * Math.PI / M, b = (k + 1) * 2 * Math.PI / M;
      const ax = tx + r * Math.cos(a), az = tz + r * Math.sin(a);
      const bx = tx + r * Math.cos(b), bz = tz + r * Math.sin(b);
      const m = (a + b) / 2;
      cuad([ax, 10.7, az], [bx, 10.7, bz], [bx, 11.5, bz], [ax, 11.5, az], 'liso', 0x232526);
      cuad([ax, 11.5, az], [tx + r * Math.cos(m) * 0.95, 11.5, tz + r * Math.sin(m) * 0.95], [bx, 11.5, bz], [tx, 11.7, tz], 'liso', 0x2d2f30);
    }
  }
}

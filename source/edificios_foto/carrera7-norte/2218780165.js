export const medidas = { ancho: 19.0, fondo: 19.8, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const h = n => { const s = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };
  const BEIGE = 0xd3bb9b, CREMA = 0xe2dcc8, TEJA = 0x85878a, TEJA2 = 0x6a6c70;
  const PIEDRA = 0x9c8868, VID = 0x3a444c, CORT = 0xaeb4ba, BLANCO = 0xeeeeea;
  const OSC = 0x2c2826, TEAL = 0x2f5f60;

  // ---------- MAIN TWO-STOREY HOUSE ----------
  caja(0.35, 9.3, 0, 5.12, 4.3, 13.7, 'liso', BEIGE);
  caja(1.4, 9.3, 0, 5.12, 13.7, 16.5, 'liso', CREMA);
  caja(0.35, 9.3, 0, 5.12, 16.5, 19.7, 'liso', CREMA);
  pano('frente', 0.35, 9.3, 2.5, 5.12, 4.28, 'liso', CREMA);
  pano('der', 4.3, 9.9, 2.5, 5.12, 9.32, 'liso', CREMA);
  // gable ends
  for (const [z, c] of [[4.28, CREMA], [19.71, CREMA]])
    cuad([0.35, 5.12, z], [4.65, 5.12, z], [9.3, 5.12, z], [4.65, 6.47, z], 'liso', c);
  // roof, ridge running to the back
  cuad([0, 5.15, 4.0], [4.65, 6.5, 4.0], [4.65, 6.5, 19.8], [0, 5.15, 19.8], 'concreto', TEJA);
  cuad([9.4, 5.12, 4.0], [4.65, 6.5, 4.0], [4.65, 6.5, 19.8], [9.4, 5.12, 19.8], 'concreto', TEJA);
  for (let i = 0; i < 28; i++) {
    const z = 4.1 + i * 0.56;
    cuad([0.01, 5.175, z], [4.65, 6.525, z], [4.65, 6.525, z + 0.13], [0.01, 5.175, z + 0.13], 'concreto', TEJA2);
    cuad([9.38, 5.145, z], [4.65, 6.525, z], [4.65, 6.525, z + 0.13], [9.38, 5.145, z + 0.13], 'concreto', TEJA2);
  }
  caja(4.5, 4.8, 6.42, 6.56, 4.0, 19.8, 'concreto', 0x74767a);
  caja(0.02, 0.4, 5.0, 5.14, 4.05, 19.75, 'liso', 0x77716a);

  // left side: courtyard facade
  ventana('izq', 5.2, 8.2, 3.45, 4.9, 0.35, {vidrio: CORT, marco: BLANCO, nx: 8, ny: 2});
  ventana('izq', 9.3, 11.1, 3.45, 4.9, 0.35, {vidrio: CORT, marco: BLANCO, nx: 5, ny: 2});
  ventana('izq', 5.2, 8.2, 0.9, 2.2, 0.35, {vidrio: VID, marco: BLANCO, nx: 6, ny: 2});
  caja(0.3, 0.4, 0, 2.15, 9.6, 10.6, 'liso', 0x5a4032);
  ventana('izq', 11.4, 13.0, 0.9, 2.2, 0.35, {vidrio: VID, marco: BLANCO, nx: 4, ny: 2});
  caja(0.31, 0.4, 2.62, 2.8, 4.3, 13.7, 'liso', 0xb89e80);
  // recessed balcony
  caja(0.35, 1.45, 2.62, 2.8, 13.7, 16.5, 'liso', CREMA);
  baranda('izq', 13.7, 16.5, 2.8, 0.42, {alto: 0.95, color: BLANCO, cada: 0.14});
  ventana('izq', 14.7, 16.3, 3.6, 4.8, 1.4, {vidrio: VID, marco: 0x4a3a30, nx: 2});
  ventana('izq', 13.8, 14.5, 2.8, 4.85, 1.4, {vidrio: CORT, marco: BLANCO, nx: 3, ny: 4});
  caja(1.34, 1.45, 0, 2.15, 14.0, 15.0, 'liso', 0x5a4032);
  ventana('izq', 15.3, 16.3, 0.9, 2.2, 1.4, {vidrio: VID, marco: BLANCO, nx: 2});
  // cream end house
  ventana('izq', 17.2, 18.8, 3.5, 4.85, 0.35, {vidrio: VID, marco: 0x4a3a30, nx: 3, ny: 2});
  ventana('izq', 17.0, 19.0, 0.9, 2.2, 0.35, {vidrio: VID, marco: BLANCO, nx: 5, ny: 2});

  // front windows above the garden wall
  ventana('frente', 1.2, 3.2, 3.75, 4.9, 4.28, {vidrio: CORT, marco: BLANCO, nx: 4});
  ventana('frente', 5.6, 7.6, 3.75, 4.9, 4.28, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('der', 5.6, 7.4, 3.7, 4.85, 9.32, {vidrio: VID, marco: 0x4a3a30, nx: 3});

  // ---------- RIGHT TWO-STOREY WING ----------
  caja(9.3, 18.95, 0, 4.97, 9.9, 19.5, 'liso', CREMA);
  cuad([9.3, 5.0, 9.65], [19, 5.0, 9.65], [19, 6.1, 14.62], [6.1, 6.1, 14.62], 'concreto', TEJA);
  cuad([9.3, 5.0, 19.6], [19, 5.0, 19.6], [19, 6.1, 14.62], [6.1, 6.1, 14.62], 'concreto', TEJA);
  for (let i = 0; i < 17; i++) {
    const x = 9.45 + i * 0.56;
    cuad([x, 5.025, 9.66], [x + 0.13, 5.025, 9.66], [x + 0.13, 6.125, 14.62], [x, 6.125, 14.62], 'concreto', TEJA2);
    cuad([x, 5.025, 19.59], [x + 0.13, 5.025, 19.59], [x + 0.13, 6.125, 14.62], [x, 6.125, 14.62], 'concreto', TEJA2);
  }
  cuad([18.95, 4.97, 9.9], [18.95, 4.97, 14.62], [18.95, 4.97, 19.5], [18.95, 6.08, 14.62], 'liso', CREMA);
  caja(9.35, 18.97, 4.86, 4.99, 9.67, 9.95, 'liso', 0x77716a);
  ventana('frente', 10.2, 12.0, 3.55, 4.7, 9.9, {vidrio: VID, marco: 0x4a3a30, nx: 3});
  ventana('frente', 15.0, 17.4, 3.4, 4.7, 9.9, {vidrio: CORT, marco: BLANCO, nx: 5, ny: 2});
  ventana('frente', 17.3, 18.6, 0.9, 2.2, 9.9, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(16.0, 16.95, 0, 2.15, 9.83, 9.95, 'liso', 0x4c382e);
  ventana('der', 12.6, 13.8, 3.6, 4.6, 18.95, {vidrio: VID, marco: 0x4a3a30, nx: 2, saliente: 0.04});

  // back facade
  for (const x of [1.4, 5.6, 10.6, 15.0]) {
    const p = x < 9 ? 19.7 : 19.5;
    ventana('fondo', x, x + 2.0, 3.5, 4.7, p, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('fondo', x, x + 2.0, 0.95, 2.15, p, {vidrio: VID, marco: BLANCO, nx: 3});
  }

  // ---------- LOW FRONT VOLUME, PALE CORRUGATED ROOF ----------
  caja(9.3, 15.7, 0, 2.55, 2.6, 9.9, 'concreto', PIEDRA);
  inclinado(9.3, 15.7, 2.65, 2.75, 3.3, 9.9, 'concreto', 0xc3c5c2);
  for (let i = 0; i < 12; i++) {
    const x = 9.5 + i * 0.52;
    inclinado(x, x + 0.1, 2.67, 2.76, 3.32, 9.9, 'concreto', 0xa4a7a6);
  }
  cuad([15.69, 2.55, 2.75], [15.69, 2.55, 9.9], [15.69, 3.3, 9.9], [15.69, 2.65, 2.75], 'liso', CREMA);
  caja(9.3, 15.7, 2.5, 2.66, 2.65, 2.85, 'concreto', 0x8c8a84);

  // ---------- STONE GARDEN WALL ----------
  const zw = x => 2.7 + (x - 0.2) * 0.5 / 9.1;
  const WH = 2.5;
  caja(0.2, 9.3, 0, WH, 3.2, 4.3, 'concreto', PIEDRA);
  cuad([0.2, 0, zw(0.2)], [9.3, 0, zw(9.3)], [9.3, WH, zw(9.3)], [0.2, WH, zw(0.2)], 'concreto', PIEDRA);
  pano('izq', 2.7, 3.2, 0, WH, 0.2, 'concreto', PIEDRA);
  cuad([0.2, WH, 2.7], [9.3, WH, 3.2], [4.7, WH, 3.2], [0.2, WH, 3.2], 'concreto', PIEDRA);
  caja(9.3, 12.2, 0, WH, 0, 3.2, 'concreto', PIEDRA);

  // individual stone blocks
  const tonos = [0xa8946f, 0x8f7b5d, 0xb39c76, 0x97805c, 0x877761, 0xa58a62];
  const piedras = (xa, xb, zf, seed) => {
    for (let j = 0; j < 8; j++) {
      let x = xa + 0.03, k = 0;
      while (x < xb - 0.12) {
        const n = seed + j * 57 + k;
        const x2 = Math.min(xb - 0.03, x + 0.35 + h(n) * 0.4);
        const y0 = 0.03 + j * 0.305, y1 = y0 + 0.275;
        const c = tonos[Math.floor(h(n + 300) * 6)];
        cuad([x, y0, zf(x) - 0.012], [x2, y0, zf(x2) - 0.012], [x2, y1, zf(x2) - 0.012], [x, y1, zf(x) - 0.012], 'concreto', c);
        x = x2 + 0.03; k++;
      }
    }
  };
  piedras(0.2, 9.3, zw, 1);
  piedras(9.3, 12.2, () => 0, 700);
  piedras(12.25, 13.7, () => 2.6, 1300);

  // graffiti: white painted panel with lettering, then the teal mural
  caja(0.25, 3.3, 0.75, 2.42, 2.66, 2.95, 'liso', 0xc9c1bb);
  aviso('frente', 0.45, 3.1, 0.98, 2.25, 2.64, 'HERS', {fondo: 0x24242a, tinta: 0xe8e8ec});
  const trazo = (x0, y0, x1, y1, zf, g, c) => {
    const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * g / 2, ny = (x1 - x0) / L * g / 2;
    const q = (x, y) => [x, y, zf(x) - 0.028];
    cuad(q(x0 + nx, y0 + ny), q(x1 + nx, y1 + ny), q(x1 - nx, y1 - ny), q(x0 - nx, y0 - ny), 'liso', c);
  };
  const linea = (pts, zf, g) => {
    for (let i = 0; i + 1 < pts.length; i++)
      trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], zf, g, TEAL);
  };
  const verde = (x0, x1, y0, y1) =>
    cuad([x0, y0, zw(x0) - 0.02], [x1, y0, zw(x1) - 0.02], [x1, y1, zw(x1) - 0.02], [x0, y1, zw(x0) - 0.02], 'liso', 0x93a083);
  verde(4.3, 6.2, 1.25, 1.95);
  verde(7.3, 8.8, 0.7, 1.4);
  linea([[3.9, 0.3], [3.6, 1.0], [4.4, 1.8], [5.2, 1.65], [5.1, 2.3], [6.0, 2.3], [5.9, 1.8], [6.4, 1.35], [6.0, 0.9], [5.0, 1.3], [4.9, 0.95], [5.9, 0.75], [6.2, 0.3], [3.9, 0.3]], zw, 0.09);
  linea([[6.6, 2.35], [6.8, 1.2], [7.1, 0.5]], zw, 0.1);
  linea([[7.1, 2.3], [7.4, 1.5], [7.7, 2.2], [8.0, 1.5], [8.3, 2.3]], zw, 0.12);
  linea([[7.4, 0.3], [7.9, 1.2], [8.7, 1.3], [8.3, 0.8], [8.9, 0.3]], zw, 0.1);
  const z0 = () => 0;
  linea([[9.6, 2.2], [9.7, 1.4], [10.3, 1.4], [10.4, 2.2], [9.6, 2.2]], z0, 0.1);
  linea([[10.7, 1.4], [10.8, 2.25], [11.4, 2.1], [10.9, 1.8], [11.6, 1.35]], z0, 0.1);
  linea([[9.6, 0.3], [10.2, 1.1], [11.0, 0.9], [11.5, 0.3]], z0, 0.11);

  // ---------- ENTRANCE AT THE RIGHT ----------
  caja(13.75, 15.68, 0, 2.45, 2.5, 2.65, 'liso', OSC);
  caja(13.9, 14.8, 0.05, 2.0, 2.45, 2.55, 'liso', 0x432c22);
  rejilla(13.95, 14.75, 0.12, 1.95, 2, 4, (a, b, c, d) => {
    pano('frente', a, b, c, d, 2.435, 'liso', 0x573a2c);
  }, {margenX: 0.05, margenY: 0.05});
  rejilla(14.88, 15.62, 0.1, 2.0, 2, 4, (a, b, c, d) => {
    pano('frente', a, b, c, d, 2.485, 'liso', 0x3a3431);
  }, {margenX: 0.04, margenY: 0.05});
  rejilla(13.85, 15.6, 2.06, 2.4, 5, 1, (a, b, c, d) => {
    pano('frente', a, b, c, d, 2.485, 'liso', 0x3a3431);
  }, {margenX: 0.04, margenY: 0.03});
  caja(14.7, 14.76, 0.95, 1.15, 2.4, 2.46, 'metal', 0xb0a890);
  caja(13.6, 15.7, 2.5, 2.62, 2.05, 2.9, 'metal', 0x68777d);
  // meter box in the stone pier
  caja(12.85, 13.35, 1.55, 1.95, 2.55, 2.65, 'liso', 0xb5a482);
  pano('frente', 12.97, 13.23, 1.65, 1.85, 2.54, 'liso', 0x25221f);

  // ---------- BOUGAINVILLEA ON THE WALL ----------
  const hojas = [0x34422a, 0x2b3824, 0x3e4b2e, 0x46532f, 0x303a2a];
  const seto = (xa, xb, zf, zb, alt, seed) => {
    const n = Math.round((xb - xa) / 0.36), w = (xb - xa) / n;
    for (let i = 0; i < n; i++) {
      const x0 = xa + i * w, x1 = x0 + w, xm = x0 + w / 2, H = alt(xm), s = seed + i * 11;
      const f = zf(xm);
      // stepped mass, each tier starting inside the one below
      caja(x0, x1, 2.2 - h(s) * 0.25, 2.5 + H * 0.5, f - 0.16 - h(s + 1) * 0.16, zb, 'liso', hojas[Math.floor(h(s + 2) * 5)]);
      caja(x0, x1, 2.45 + H * 0.4, 2.5 + H * (0.78 + h(s + 3) * 0.12), f + h(s + 4) * 0.22, zb - 0.05, 'liso', hojas[Math.floor(h(s + 5) * 5)]);
      caja(x0 + 0.05, x1 - 0.04, 2.5 + H * 0.7, 2.5 + H * (0.9 + h(s + 6) * 0.2), f + 0.3 + h(s + 7) * 0.2, zb - 0.2, 'liso', hojas[Math.floor(h(s + 8) * 5)]);
      // leaf clumps sticking out of the lower tier
      for (let k = 0; k < 3; k++) {
        const cx = x0 + h(s + k + 20) * (w - 0.16);
        const cy = 2.3 + h(s + k + 30) * H * 0.38;
        caja(cx, cx + 0.16, cy, cy + 0.15, f - 0.37, f + 0.05, 'liso', hojas[Math.floor(h(s + k + 40) * 5)]);
      }
    }
  };
  seto(0.2, 9.3, zw, 4.25, x => 0.95 + x * 0.09, 2000);
  seto(9.3, 12.2, z0, 2.6, x => 1.75 + 0.2 * Math.sin(x * 2), 4000);
  seto(12.2, 13.7, () => 2.6, 3.6, x => 1.5 - (x - 12.2) * 0.4, 5000);
  // red flowers
  for (let i = 0; i < 46; i++) {
    const x = i < 12 ? 0.8 + h(i + 900) * 2.2 : 3.6 + h(i + 900) * 2.6;
    const y = i < 12 ? 2.4 + h(i + 950) * 0.4 : 2.55 + h(i + 950) * 0.45;
    caja(x, x + 0.08, y, y + 0.07, zw(x) - 0.39, zw(x) + 0.04, 'liso', i % 3 ? 0xa3213a : 0xc23a50);
  }

  // ---------- ROOFTOP TANKS AND ANTENNA ----------
  caja(3.7, 5.9, 5.8, 7.0, 10.6, 12.6, 'concreto', 0x9b9a92);
  caja(3.55, 6.05, 7.0, 7.1, 10.45, 12.75, 'concreto', 0x85857f);
  for (const [cx, cz] of [[4.3, 11.2], [5.35, 11.9]]) {
    caja(cx - 0.45, cx + 0.45, 7.1, 7.95, cz - 0.22, cz + 0.22, 'liso', 0x1d1f22);
    caja(cx - 0.22, cx + 0.22, 7.1, 7.95, cz - 0.45, cz + 0.45, 'liso', 0x1d1f22);
    caja(cx - 0.35, cx + 0.35, 7.1, 7.99, cz - 0.35, cz + 0.35, 'liso', 0x25282b);
  }
  caja(3.72, 3.77, 7.1, 9.38, 12.3, 12.35, 'metal', 0x6d6f72);
  caja(3.1, 4.5, 9.1, 9.14, 12.3, 12.34, 'metal', 0x6d6f72);
  for (let i = 0; i < 6; i++) {
    const x = 3.12 + i * 0.26;
    caja(x, x + 0.03, 9.1, 9.13, 12.0, 12.64, 'metal', 0x6d6f72);
  }
}

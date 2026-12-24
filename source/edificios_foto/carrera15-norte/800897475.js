export const medidas = { ancho: 16.2, fondo: 30.7, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const R = 15.7, D = 12, FONDO = 30.7;
  const ACERO = 0x8b999e, ACERO2 = 0x9fadb1, NEGRO = 0x24262c, PANEL = 0x3b3e45;
  const V_ALTO = 0x4d6680, V_MEDIO = 0x2c363d, V_BAJO = 0x222a2e, JUNTA = 0x2b353c;
  const BLANCO = 0xf2f3f3, MURO = 0xb9bab6;

  // ---------- main volumes ----------
  caja(0, R, 0, 7.9, 0.3, D, 'liso', PANEL);
  caja(0, R, 0, 6, D, FONDO, 'concreto', MURO);

  // ---------- glazed front ----------
  caja(0, R, 0, 0.12, 0, 0.3, 'concreto', 0x55585a);
  caja(0, R, 0.12, 3.2, 0, 0.3, 'vidrio', V_BAJO);
  caja(0, R, 3.2, 4.6, 0, 0.3, 'vidrio', V_MEDIO);
  caja(0, R, 4.6, 7.9, 0, 0.3, 'vidrio', V_ALTO);

  // horizontal steel beams
  caja(0, R, 3.05, 3.36, -0.16, 0.05, 'metal', ACERO2);
  caja(0, R, 4.42, 4.72, -0.1, 0.05, 'metal', ACERO);
  caja(0, R, 4.42, 4.47, -0.15, 0.05, 'metal', ACERO2);
  caja(0, R, 4.67, 4.72, -0.15, 0.05, 'metal', ACERO2);
  caja(0, R, 7.28, 7.52, -0.08, 0.05, 'metal', ACERO);
  caja(0, R, 7.82, 7.9, -0.08, 0.05, 'metal', 0x59636a);

  // glass joints and connection plates
  const COL = 11.8, n = 11, paso = COL / n;
  const juntas = [];
  for (let i = 1; i < n; i++) juntas.push(i * paso);
  juntas.push(COL + 1.3, COL + 2.6);
  for (const x of juntas) {
    caja(x - 0.015, x + 0.015, 4.72, 7.28, -0.02, 0.02, 'liso', JUNTA);
    caja(x - 0.015, x + 0.015, 3.36, 4.42, -0.02, 0.02, 'liso', JUNTA);
    caja(x - 0.17, x + 0.17, 4.38, 4.76, -0.18, 0, 'metal', ACERO2);
    caja(x - 0.17, x + 0.17, 7.48, 7.82, -0.12, 0, 'metal', ACERO2);
  }

  // steel columns: left edge, intermediate, right corner
  caja(0, 0.14, 0, 7.9, -0.08, 0.3, 'metal', ACERO);
  caja(COL - 0.13, COL + 0.13, 3.36, 7.9, -0.12, 0.05, 'metal', ACERO);
  caja(R - 0.16, R, 0, 7.9, -0.08, 0.3, 'metal', ACERO2);
  caja(7.15, 7.23, 3.36, 4.42, -0.05, 0.02, 'metal', ACERO);

  // red structure seen right behind the glass
  pano('frente', 12.42, 12.62, 0.12, 3.05, -0.012, 'liso', 0x6e3029);
  pano('frente', 12.42, 12.62, 3.36, 4.42, -0.012, 'liso', 0x6e3029);
  pano('frente', 12.42, 12.62, 4.72, 7.28, -0.012, 'liso', 0x7b3a33);
  cuad([14.55, 4.72, -0.012], [14.72, 4.72, -0.012], [13.95, 7.28, -0.012], [13.78, 7.28, -0.012], 'liso', 0x74382f);

  // ---------- ground floor shopfront ----------
  for (const x of [1.75, 3.5, 5.6, 9.15, 13.6])
    caja(x - 0.018, x + 0.018, 0.12, 3.05, -0.025, 0.02, 'liso', 0x59646a);
  for (const x of [7.8, 10.5, 11.75, 14.85])
    caja(x - 0.045, x + 0.045, 0, 3.05, -0.07, 0.02, 'metal', 0xb4bcbf);
  caja(0.14, R - 0.16, 0.1, 0.18, -0.05, 0.02, 'metal', 0x7d878b);
  caja(7.8, 11.75, 2.93, 3.05, -0.06, 0.02, 'metal', 0xa9b2b5);
  // door handles
  for (const x of [9.0, 9.3, 10.68, 11.57])
    caja(x - 0.02, x + 0.02, 0.8, 1.8, -0.09, 0, 'metal', 0xd0d5d7);
  // street numbers and safety stickers
  aviso('frente', 6.05, 6.95, 2.0, 2.3, -0.03, '103-24', {fondo: V_BAJO, tinta: 0xffffff});
  aviso('frente', 12.72, 13.5, 2.0, 2.3, -0.03, '103-24', {fondo: V_BAJO, tinta: 0xffffff});
  caja(6.92, 7.16, 1.55, 1.79, -0.025, 0, 'liso', 0xd6d23a);
  caja(15.2, 15.44, 2.55, 2.81, -0.025, 0, 'liso', 0xd6d23a);
  caja(0.6, 0.8, 3.55, 3.75, -0.025, 0, 'liso', 0xd6d23a);

  // ---------- extruded "-Aggar" lettering ----------
  const trazos = [];
  const linea = (pts) => {
    for (let i = 0; i < pts.length - 1; i++) trazos.push([pts[i], pts[i + 1]]);
  };
  const anillo = (cx) => {
    const p = [];
    for (let k = 0; k <= 10; k++) {
      const a = k / 10 * Math.PI * 2;
      p.push([cx + 0.27 * Math.cos(a), 0.33 + 0.31 * Math.sin(a)]);
    }
    linea(p);
  };
  linea([[0, 0], [0.42, 1], [0.84, 0]]);
  linea([[-0.28, 0.3], [0.68, 0.3]]);
  for (const cx of [1.22, 1.97]) {
    anillo(cx);
    linea([[cx + 0.28, 0.66], [cx + 0.28, -0.1], [cx + 0.18, -0.26], [cx, -0.32], [cx - 0.2, -0.27]]);
  }
  anillo(2.72);
  linea([[3.0, 0.66], [3.0, 0]]);
  linea([[3.24, 0], [3.24, 0.66]]);
  linea([[3.24, 0.4], [3.34, 0.57], [3.54, 0.63]]);

  const letrero = (esc, u0, v0, grosor, punto) => {
    for (const [a, b] of trazos) {
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const L = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / L, uy = dy / L, h = grosor / 2, e = grosor * 0.2;
      const q = [
        [a[0] - ux * e - uy * h, a[1] - uy * e + ux * h],
        [a[0] - ux * e + uy * h, a[1] - uy * e - ux * h],
        [b[0] + ux * e + uy * h, b[1] + uy * e - ux * h],
        [b[0] + ux * e - uy * h, b[1] + uy * e + ux * h]
      ].map(p => [u0 + p[0] * esc, v0 + p[1] * esc]);
      const f = q.map(p => punto(p[0], p[1], 1));
      const t = q.map(p => punto(p[0], p[1], 0));
      cuad(f[0], f[1], f[2], f[3], 'liso', BLANCO);
      for (let k = 0; k < 4; k++) {
        const m = (k + 1) % 4;
        cuad(f[k], f[m], t[m], t[k], 'liso', 0xb9bec2);
      }
    }
  };
  letrero(1.08, 5.95, 5.3, 0.135, (u, v, s) => [u, v, -0.12 * s]);
  caja(9.88, 9.98, 5.28, 5.38, -0.08, 0, 'liso', BLANCO);

  // ---------- right side: dark panels with light rails ----------
  caja(R, R + 0.05, 0, 7.9, 0, 0.35, 'metal', 0xb3bdc1);
  caja(R, R + 0.03, 0, 4.4, 0.35, D, 'liso', 0xa8abab);
  caja(R, R + 0.06, 4.4, 4.55, 0.35, D, 'metal', 0xaab2b5);
  caja(R, R + 0.05, 6.2, 6.28, 0.35, D, 'metal', 0xaab2b5);
  for (const z of [4.2, 8.1, 11.92])
    caja(R, R + 0.05, 4.55, 7.9, z, z + 0.08, 'metal', 0xaab2b5);
  letrero(0.8, 0.95, 6.85, 0.14, (u, v, s) => [R + 0.08 * s, v, u]);

  // ---------- outward-leaning black crown ----------
  const y0 = 7.9, y1 = 9.3, W = 16.2, zf = -0.9, zb = 12.5;
  cuad([0, y0, 0], [R, y0, 0], [W, y1, zf], [0, y1, zf], 'liso', NEGRO);
  cuad([R, y0, 0], [R, y0, D], [W, y1, zb], [W, y1, zf], 'liso', 0x2b2d33);
  cuad([R, y0, D], [0, y0, D], [0, y1, zb], [W, y1, zb], 'liso', NEGRO);
  cuad([0, y0, 0], [0, y0, D], [0, y1, zb], [0, y1, zf], 'liso', NEGRO);
  // coping
  const bi = [0.15, 16.05, -0.75, 12.35];
  techo(0, W, zf, bi[2], y1, 'metal', 0x34363c);
  techo(0, W, bi[3], zb, y1, 'metal', 0x34363c);
  techo(0, bi[0], bi[2], bi[3], y1, 'metal', 0x34363c);
  techo(bi[1], W, bi[2], bi[3], y1, 'metal', 0x34363c);
  // inner faces of the parapet and recessed roof
  const yr = 8.7, r = [0.15, 15.8, -0.4, 12.1];
  cuad([r[0], yr, r[2]], [r[1], yr, r[2]], [bi[1], y1, bi[2]], [bi[0], y1, bi[2]], 'liso', 0x4a4c50);
  cuad([r[1], yr, r[2]], [r[1], yr, r[3]], [bi[1], y1, bi[3]], [bi[1], y1, bi[2]], 'liso', 0x4a4c50);
  cuad([r[0], yr, r[3]], [r[1], yr, r[3]], [bi[1], y1, bi[3]], [bi[0], y1, bi[3]], 'liso', 0x4a4c50);
  cuad([r[0], yr, r[2]], [r[0], yr, r[3]], [bi[0], y1, bi[3]], [bi[0], y1, bi[2]], 'liso', 0x4a4c50);
  techo(r[0], r[1], r[2], r[3], yr, 'concreto', 0x85878a);
  caja(3, 4.6, yr, 9.15, 7.5, 9, 'metal', 0xa7abad);

  // ---------- rear showroom hall: low pitched roof with skylights ----------
  const zm = (D + FONDO) / 2, yc = 7.2;
  inclinado(0, R, 6, D, yc, zm, 'metal', 0xa3a8aa);
  inclinado(0, R, yc, zm, 6, FONDO, 'metal', 0xa3a8aa);
  for (const x of [0, R])
    cuad([x, 6, D], [x, 6, zm], [x, 6, FONDO], [x, yc, zm], 'liso', MURO);
  const yEn = z => 6 + (yc - 6) * (1 - Math.abs(z - zm) / (zm - D)) + 0.03;
  for (let i = 0; i < 4; i++) {
    const x = 1.6 + i * 3.7;
    inclinado(x, x + 1.2, yEn(13.2), 13.2, yEn(20.6), 20.6, 'vidrio', 0xb4c6cc);
    inclinado(x, x + 1.2, yEn(22.1), 22.1, yEn(29.5), 29.5, 'vidrio', 0xb4c6cc);
  }
  caja(0, R, yc - 0.03, yc + 0.06, zm - 0.15, zm + 0.15, 'metal', 0x8b9092);

  // side pilasters of the hall
  for (let i = 0; i < 5; i++) {
    const z = 13 + i * 4.2;
    caja(R, R + 0.08, 0, 6, z, z + 0.3, 'concreto', 0xa7a8a4);
  }

  // back facade: high windows and service door
  rejilla(0.6, R - 0.6, 3.9, 5.2, 5, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, FONDO - 0.08, {vidrio: 0x40515c, marco: 0x6f777b, nx: 3, saliente: 0.07});
    pano('fondo', a0 + 0.07, a1 - 0.07, b0 + 0.07, b1 - 0.07, FONDO, 'vidrio', 0x40515c);
  }, {margenX: 0.3, margenY: 0});
  pano('fondo', 6.4, 9.3, 0, 2.9, FONDO, 'metal', 0x6b7276);
}

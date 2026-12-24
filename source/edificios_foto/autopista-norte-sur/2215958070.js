export const medidas = { ancho: 12.9, fondo: 25, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x33a565, VERDE_MID = 0x2f9c5e, BANDA = 0x1c7d43, OSCURO = 0x176437;
  const BLANCO = 0xf1f3f1, MARCO = 0xc9cecb, GRIS = 0xb4b9b6, VIDRIO = 0x3a4648, HIERRO = 0x45484a;

  // ---------- Volumes ----------
  caja(0, 12.7, 0, 2.5, 0.2, 25, 'liso', VERDE);
  caja(0.08, 12.62, 2.5, 4.8, 0.08, 24.92, 'liso', VERDE_MID);
  // front ground floor: piers, sill and lintel leave the shop windows recessed
  const vf = [[0.62, 4.26, 3], [5.55, 8.3, 2], [8.6, 12.0, 3]];
  const Y0 = 0.2, Y1 = 2.25;
  caja(0, 12.7, 0, Y0, 0, 0.2, 'liso', VERDE);
  caja(0, 12.7, Y1, 2.5, 0, 0.2, 'liso', VERDE);
  let x = 0;
  for (const [a, b] of vf) { caja(x, a, Y0, Y1, 0, 0.2, 'liso', VERDE); x = b; }
  caja(x, 12.7, Y0, Y1, 0, 0.2, 'liso', VERDE);
  for (const [a, b, n] of vf) {
    ventana('frente', a, b, Y0, Y1, 0.2, { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, nx: n, ny: 1 });
    caja(a + 0.06, b - 0.06, 1.18, 1.38, 0.13, 0.2, 'liso', 0x8d9997);
    caja(a - 0.05, b + 0.05, Y0 - 0.05, Y0, -0.05, 0.2, 'liso', GRIS);
  }

  // ---------- Projecting fascia / parapet ----------
  const B0 = 3.88, B1 = 5.4, XB = 12.82;
  caja(0, XB, B0, B1, -0.1, 0.2, 'liso', BANDA);
  caja(0, XB, B0, B1, 24.75, 25, 'liso', BANDA);
  caja(0, 0.25, B0, B1, 0.2, 24.75, 'liso', BANDA);
  caja(12.57, XB, B0, B1, 0.2, 24.75, 'liso', BANDA);
  // metal coping
  caja(0, XB, B1, B1 + 0.04, -0.1, 0.2, 'metal', OSCURO);
  caja(0, XB, B1, B1 + 0.04, 24.75, 25, 'metal', OSCURO);
  caja(0, 0.25, B1, B1 + 0.04, 0.2, 24.75, 'metal', OSCURO);
  caja(12.57, XB, B1, B1 + 0.04, 0.2, 24.75, 'metal', OSCURO);
  // roof
  techo(0.25, 12.57, 0.2, 24.75, 4.83, 'concreto', 0x8c8d88);
  for (let i = 1; i < 6; i++) caja(0.25, 12.57, 4.8, 4.88, i * 4.1, i * 4.1 + 0.08, 'metal', 0x9b9d99);
  caja(4.2, 5.6, 4.8, 5.35, 15, 16.2, 'metal', 0xa9adab);

  // ---------- Right side ----------
  const vd = [[6.4, 8.05], [9.2, 10.95], [12.1, 13.9], [15.2, 16.9]];
  for (const [a, b] of vd) {
    ventana('der', a, b, 0.35, 2.15, 12.7, { vidrio: VIDRIO, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1 });
    caja(12.65, 12.8, 0.28, 0.35, a - 0.05, b + 0.05, 'liso', GRIS);
  }
  // corner entrance with its roller shutter box
  caja(12.55, 12.76, 0, 3.35, 0.65, 3.5, 'metal', GRIS);
  caja(12.7, 12.85, 2.7, 3.35, 0.65, 3.5, 'metal', MARCO);
  caja(12.7, 12.86, 2.98, 3.02, 0.65, 3.5, 'metal', 0x8f9693);
  ventana('der', 0.85, 3.3, 0.05, 2.65, 12.76, { vidrio: VIDRIO, marco: BLANCO, grosor: 0.09, saliente: 0.05, nx: 3, ny: 1 });
  // rear side door
  caja(12.55, 12.76, 0, 3.35, 19.1, 21.7, 'metal', GRIS);
  caja(12.7, 12.85, 2.7, 3.35, 19.1, 21.7, 'metal', MARCO);
  ventana('der', 19.35, 21.45, 0.05, 2.6, 12.76, { vidrio: VIDRIO, marco: BLANCO, grosor: 0.09, saliente: 0.05, nx: 2, ny: 1 });

  // ---------- Back (inferred) ----------
  caja(8.6, 9.7, 0, 2.2, 24.9, 25, 'metal', 0x8f9693);
  pano('fondo', 8.68, 9.62, 0.05, 2.12, 25, 'metal', 0x7d8582);

  // ---------- Signs, on the front and on the right side ----------
  const pt = (c, u, y, d) => c === 'frente' ? [u, y, -0.1 - d] : [XB + d, y, u];
  const barra = (c, u0, u1, y0, y1, d, col) => c === 'frente'
    ? caja(u0, u1, y0, y1, -0.1 - d, -0.05, 'liso', col)
    : caja(XB - 0.05, XB + d, y0, y1, u0, u1, 'liso', col);
  const disco = (c, u, y, r, d, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) * Math.PI / 4;
      p.push(pt(c, u + r * Math.cos(t), y + r * Math.sin(t), d));
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[0], p[3], p[4], p[7], 'liso', col);
    cuad(p[4], p[5], p[6], p[7], 'liso', col);
  };
  const letrero = (c, u, w) => {
    // clover logo
    const cx = u + 0.6, cy = 4.75;
    const pet = [
      [-0.33, -0.05, 0.25, 0x3f9f58], [-0.17, 0.27, 0.25, 0x57ad68],
      [0.19, 0.27, 0.25, 0x8a78ad], [0.34, -0.05, 0.25, 0x75659b]
    ];
    cuad(pt(c, cx - 0.12, cy, 0.02), pt(c, cx + 0.14, cy, 0.02), pt(c, cx + 0.24, 4.02, 0.02), pt(c, cx - 0.08, 4.02, 0.02), 'liso', BLANCO);
    disco(c, cx, cy + 0.05, 0.3, 0.02, BLANCO);
    for (const q of pet) disco(c, cx + q[0], cy + q[1], q[2], 0.022, BLANCO);
    for (const q of pet) {
      disco(c, cx + q[0], cy + q[1], q[2] - 0.065, 0.035, q[3]);
      disco(c, cx + q[0] * 1.05, cy + q[1] * 1.05, 0.07, 0.045, 0x1f6b3b);
    }
    cuad(pt(c, cx - 0.04, cy - 0.05, 0.035), pt(c, cx + 0.05, cy - 0.05, 0.035), pt(c, cx + 0.16, 4.08, 0.035), pt(c, cx, 4.08, 0.035), 'liso', 0x3f9f58);
    // lettering with its white rounded outline
    const a = u + 1.2, b = u + w, y0 = 4.08, y1 = 5.28, g = 0.06, k = 0.2;
    aviso(c, a + 0.05, b - 0.12, y0 + 0.13, y1 - 0.13, c === 'frente' ? -0.12 : XB + 0.02, "animal's", { fondo: BANDA, tinta: 0xffffff });
    barra(c, a - 0.1, b - k, y0, y0 + g, 0.05, BLANCO);
    barra(c, a - 0.1, b - k, y1 - g, y1, 0.05, BLANCO);
    barra(c, b - g, b, y0 + k, y1 - k, 0.05, BLANCO);
    cuad(pt(c, b - k, y0, 0.05), pt(c, b, y0 + k, 0.05), pt(c, b - g, y0 + k, 0.05), pt(c, b - k, y0 + g, 0.05), 'liso', BLANCO);
    cuad(pt(c, b - k, y1, 0.05), pt(c, b, y1 - k, 0.05), pt(c, b - g, y1 - k, 0.05), pt(c, b - k, y1 - g, 0.05), 'liso', BLANCO);
    // registered mark
    disco(c, b + 0.15, 5.18, 0.09, 0.02, BLANCO);
    disco(c, b + 0.15, 5.18, 0.06, 0.03, BANDA);
  };
  letrero('frente', 3.3, 5.9);
  letrero('der', 0.55, 5.75);

  // ---------- Floodlights on the parapet ----------
  for (const u of [3.8, 6.3, 8.7]) {
    caja(u - 0.03, u + 0.03, 5.4, 5.5, -0.1, 0.1, 'metal', HIERRO);
    caja(u - 0.14, u + 0.14, 5.46, 5.56, -0.3, -0.05, 'metal', 0x2e3133);
  }
  for (const u of [2.2, 5.6, 11.5]) {
    caja(12.65, 12.72, 5.4, 5.5, u - 0.03, u + 0.03, 'metal', HIERRO);
    caja(12.65, 12.88, 5.46, 5.56, u - 0.14, u + 0.14, 'metal', 0x2e3133);
  }
  // small red beacon at the centre of the front
  caja(6.22, 6.27, 5.4, 6.2, 0.05, 0.1, 'metal', HIERRO);
  caja(6.1, 6.39, 6.16, 6.3, 0, 0.15, 'liso', 0xc2452f);

  // ---------- Electric fence ----------
  const F = 0.035, H = 6.3;
  for (const z of [0.1, 6.3, 12.5, 18.7, 24.85]) {
    caja(0.1, 0.1 + F, 5.4, H, z, z + F, 'metal', HIERRO);
    caja(12.68, 12.68 + F, 5.4, H, z, z + F, 'metal', HIERRO);
  }
  for (const y of [5.65, 5.85, 6.05, 6.25]) {
    caja(0.11, 0.122, y, y + 0.012, 0.1, 24.88, 'metal', 0x8a8d8e);
    caja(12.69, 12.702, y, y + 0.012, 0.1, 24.88, 'metal', 0x8a8d8e);
    caja(0.1, 12.71, y, y + 0.012, 0.11, 0.122, 'metal', 0x8a8d8e);
    caja(0.1, 12.71, y, y + 0.012, 24.86, 24.872, 'metal', 0x8a8d8e);
  }
  // diagonal braces at the front corners
  cuad([0.12, 6.25, 0.13], [0.12, 6.2, 0.13], [0.8, 5.4, 0.13], [0.85, 5.4, 0.13], 'metal', HIERRO);
  cuad([12.69, 6.25, 0.13], [12.69, 6.2, 0.13], [12.05, 5.4, 0.13], [12.0, 5.4, 0.13], 'metal', HIERRO);

  // ---------- Camera mast on the front right corner ----------
  caja(12.35, 12.42, 4.8, 7.6, 0.5, 0.57, 'metal', HIERRO);
  caja(12.35, 12.42, 7.5, 7.57, -0.4, 0.5, 'metal', HIERRO);
  caja(12.3, 12.47, 7.22, 7.5, -0.42, -0.25, 'metal', 0xd5d8d8);
  caja(12.32, 12.45, 7.1, 7.22, -0.4, -0.27, 'metal', 0x2e3133);
  cuad([12.37, 6.4, 0.54], [12.4, 6.4, 0.54], [11.8, 4.83, 0.54], [11.75, 4.83, 0.54], 'metal', HIERRO);
  cuad([12.385, 6.4, 0.55], [12.385, 6.35, 0.55], [12.385, 4.83, 1.15], [12.385, 4.83, 1.2], 'metal', HIERRO);
}

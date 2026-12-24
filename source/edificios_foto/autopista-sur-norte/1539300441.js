export const medidas = { ancho: 21, fondo: 31.5, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 21, D = 31.5;
  const BLANCO = 0xe6e5e1, BLANCO2 = 0xd6d5d0, TEAL = 0x3f9c88, TEAL2 = 0x2f8574, TEAL3 = 0x4bab96;
  const LETRA = 0x35a5a5, LETRA2 = 0x27888a;
  const OSCURO = 0x26282a, GRIS = 0x8b9196, VIDRIO = 0x3c4a50, GALVA = 0xaeb3b6, TECHO = 0x8d8c88;

  // ---------- Main volumes ----------
  // recessed ground floor of the front block
  caja(0.3, W - 0.3, 0, 3.05, 1.0, 5, 'concreto', BLANCO2);
  // left party wall and right rear pier reach the ground
  caja(0, 0.3, 0, 3.05, 0, 5, 'concreto', BLANCO);
  caja(W - 0.3, W, 0, 3.05, 1.0, 5, 'concreto', BLANCO);
  // large blank upper wall / front block
  caja(0, W, 3.05, 6.0, 0, 5, 'concreto', BLANCO);
  // parapets around the front block
  caja(0, W, 6.0, 6.8, 0, 0.3, 'concreto', BLANCO);
  caja(0, 0.2, 6.0, 6.5, 0.3, 5, 'concreto', BLANCO);
  caja(W - 0.2, W, 6.0, 6.5, 0.3, 5, 'concreto', BLANCO);
  caja(0.2, W - 0.2, 6.0, 6.3, 4.8, 5, 'concreto', BLANCO2);
  techo(0.2, W - 0.2, 0.3, 4.8, 6.02, 'concreto', TECHO);
  // rear body, slightly lower
  caja(0, W, 0, 5.4, 5, D, 'concreto', BLANCO2);
  caja(0, 0.2, 5.4, 5.8, 5, D, 'concreto', BLANCO2);
  caja(W - 0.2, W, 5.4, 5.8, 5, D, 'concreto', BLANCO2);
  caja(0.2, W - 0.2, 5.4, 5.8, D - 0.2, D, 'concreto', BLANCO2);
  techo(0.2, W - 0.2, 5, D - 0.2, 5.42, 'concreto', TECHO);

  // ---------- Stepped green cornice ----------
  caja(0, W, 6.28, 6.46, -0.1, 0, 'liso', TEAL2);
  caja(0, W, 6.46, 6.64, -0.2, 0, 'liso', TEAL);
  caja(0, W, 6.64, 6.8, -0.3, 0, 'liso', TEAL3);
  caja(0, W, 6.8, 6.84, -0.3, 0.3, 'liso', TEAL);

  // dark shadow line below the overhanging wall
  caja(0.3, W, 2.88, 3.05, 0.12, 1.0, 'metal', OSCURO);

  // ---------- "idime" raised letters ----------
  const zl = -0.16, yb = 4.4, xh = 0.84;
  const L = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, zl, 0, 'liso', LETRA);
  const anillo = (cx, cy, r, g, desde, hasta, n) => {
    const q = r - g;
    for (let k = 0; k < n; k++) {
      const a = (desde + (hasta - desde) * k / n) * Math.PI / 180;
      const b = (desde + (hasta - desde) * (k + 1) / n) * Math.PI / 180;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const A = [cx + r * ca, cy + r * sa], B = [cx + r * cb, cy + r * sb];
      const C = [cx + q * cb, cy + q * sb], E = [cx + q * ca, cy + q * sa];
      cuad([A[0], A[1], zl], [B[0], B[1], zl], [C[0], C[1], zl], [E[0], E[1], zl], 'liso', LETRA);
      cuad([A[0], A[1], zl], [B[0], B[1], zl], [B[0], B[1], 0], [A[0], A[1], 0], 'liso', LETRA2);
      cuad([E[0], E[1], zl], [C[0], C[1], zl], [C[0], C[1], 0], [E[0], E[1], 0], 'liso', LETRA2);
    }
  };
  const letraI = (x) => {
    L(x, x + 0.52, yb, yb + 0.17);
    L(x + 0.13, x + 0.39, yb + 0.17, yb + xh - 0.17);
    L(x, x + 0.39, yb + xh - 0.17, yb + xh);
    L(x + 0.12, x + 0.4, yb + 0.93, yb + 1.18);
  };
  letraI(0.9);
  // d
  anillo(1.95, yb + 0.42, 0.42, 0.24, 40, 320, 14);
  L(2.12, 2.38, yb, yb + 1.18);
  L(1.96, 2.12, yb + 1.01, yb + 1.18);
  L(2.38, 2.52, yb, yb + 0.17);
  letraI(2.62);
  // m
  L(3.24, 4.4, yb + xh - 0.2, yb + xh);
  for (let k = 0; k < 3; k++) {
    const x = 3.34 + k * 0.42;
    L(x, x + 0.24, yb + 0.17, yb + xh - 0.2);
    L(x - 0.08, x + 0.32, yb, yb + 0.17);
  }
  // e
  anillo(5.04, yb + 0.42, 0.42, 0.22, 0, 318, 16);
  L(4.8, 5.45, yb + 0.35, yb + 0.49);

  // ---------- Recessed ground floor ----------
  // louvred shutters on the left
  for (let k = 0; k < 2; k++) {
    const x = 0.7 + k * 2.0;
    pano('frente', x, x + 1.75, 0.3, 2.6, 0.97, 'metal', 0xb4b7b6);
    for (let j = 0; j < 10; j++)
      caja(x, x + 1.75, 0.35 + j * 0.225, 0.42 + j * 0.225, 0.93, 1.0, 'metal', 0x92989a);
  }
  // windows
  rejilla(4.9, 10.1, 0.75, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.0, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1});
  }, {margenX: 0.12, margenY: 0});
  ventana('frente', 14.9, 18.0, 0.75, 2.6, 1.0, {vidrio: VIDRIO, marco: OSCURO, nx: 3, ny: 1});
  // glazed entrance under the canopy
  ventana('frente', 10.6, 14.4, 0.02, 2.65, 1.0, {vidrio: 0x34444a, marco: 0xd9dad8, nx: 4, ny: 1, grosor: 0.09});
  caja(12.42, 12.46, 0.9, 1.5, 0.88, 1.0, 'metal', GALVA);
  caja(12.56, 12.6, 0.9, 1.5, 0.88, 1.0, 'metal', GALVA);
  aviso('frente', 11.5, 13.5, 2.68, 2.86, 0.96, 'idime', {fondo: 0xf0f0ee, tinta: LETRA});
  // white supports flanking the entrance
  caja(10.2, 10.45, 0, 3.05, 0.15, 0.4, 'concreto', BLANCO);
  caja(14.55, 14.8, 0, 3.05, 0.15, 0.4, 'concreto', BLANCO);
  // grey ribbed metal enclosure at the right end
  caja(18.4, W, 0, 2.5, 0.2, 0.28, 'metal', GRIS);
  for (let k = 0; k < 13; k++)
    caja(18.42 + k * 0.2, 18.5 + k * 0.2, 0, 2.5, 0.14, 0.2, 'metal', 0x9aa1a6);
  caja(18.4, 18.48, 0, 2.5, 0.28, 1.0, 'metal', GRIS);
  caja(W - 0.08, W, 0, 2.5, 0.28, 1.0, 'metal', GRIS);

  // ---------- Curved entrance canopy ----------
  const cx0 = 8.2, cx1 = 16.4, cy = 3.0, alza = 0.72, zf = -1.45, N = 14;
  const arco = (t) => cy + 0.08 + alza * (1 - Math.pow(2 * t - 1, 2));
  for (let k = 0; k < N; k++) {
    const t0 = k / N, t1 = (k + 1) / N;
    const xa = cx0 + (cx1 - cx0) * t0, xb = cx0 + (cx1 - cx0) * t1;
    const ya = arco(t0), yb2 = arco(t1);
    cuad([xa, ya, 0], [xb, yb2, 0], [xb, yb2, zf], [xa, ya, zf], 'liso', 0xa9aca6);
    // front and wall ribs
    cuad([xa, ya - 0.05, zf], [xb, yb2 - 0.05, zf], [xb, yb2 + 0.05, zf], [xa, ya + 0.05, zf], 'metal', OSCURO);
    cuad([xa, ya - 0.04, -0.03], [xb, yb2 - 0.04, -0.03], [xb, yb2 + 0.06, -0.03], [xa, ya + 0.06, -0.03], 'metal', OSCURO);
    // purlins and lattice posts
    if (k > 0 && k % 2 === 0) {
      caja(xa - 0.025, xa + 0.025, ya - 0.04, ya + 0.03, zf, 0, 'metal', OSCURO);
      caja(xa - 0.02, xa + 0.02, cy + 0.04, ya, zf, zf + 0.04, 'metal', OSCURO);
    }
  }
  caja(cx0, cx1, cy - 0.04, cy + 0.06, zf, zf + 0.07, 'metal', OSCURO);
  caja(cx0, cx0 + 0.07, cy - 0.04, cy + 0.1, zf, 0.15, 'metal', OSCURO);
  caja(cx1 - 0.07, cx1, cy - 0.04, cy + 0.1, zf, 0.15, 'metal', OSCURO);
  caja(12.27, 12.33, cy - 0.04, cy + 0.05, zf, 0.15, 'metal', OSCURO);

  // ---------- Floodlights and frame on the parapet ----------
  for (const x of [3.6, 8.2, 12.8, 17.2]) {
    caja(x - 0.025, x + 0.025, 6.8, 7.12, 0.05, 0.1, 'metal', OSCURO);
    caja(x - 0.025, x + 0.025, 7.07, 7.12, -0.45, 0.1, 'metal', OSCURO);
    caja(x - 0.2, x + 0.2, 7.05, 7.17, -0.7, -0.4, 'metal', 0x3b4043);
  }
  baranda('frente', 18.4, 19.7, 6.82, 0.2, {alto: 0.45, color: 0x4a5053, cada: 0.65});
  baranda('der', 0.5, 4.8, 6.48, W - 0.1, {alto: 0.5, color: GALVA, cada: 0.35});

  // ---------- Roof: skylights, ducts and equipment ----------
  for (let k = 0; k < 3; k++) {
    const z = 9 + k * 6.5;
    caja(8.5, 12.5, 5.4, 5.75, z, z + 2.4, 'concreto', BLANCO2);
    inclinado(8.5, 12.5, 5.75, z, 6.15, z + 1.2, 'vidrio', 0x6f858c);
    inclinado(8.5, 12.5, 6.15, z + 1.2, 5.75, z + 2.4, 'vidrio', 0x6f858c);
    for (const x of [8.5, 12.5])
      cuad([x, 5.75, z], [x, 6.15, z + 1.2], [x, 5.75, z + 2.4], [x, 5.75, z + 1.2], 'metal', GALVA);
  }
  caja(2, 4.2, 5.4, 6.9, 8, 10, 'metal', GALVA);
  caja(2.3, 3.9, 6.9, 7.05, 8.3, 9.7, 'metal', 0x6f7579);
  caja(2.7, 3.4, 5.4, 6.1, 10, 18, 'metal', GALVA);
  caja(2, 4.2, 5.4, 6.7, 18, 20, 'metal', 0x9da3a6);
  caja(16.5, 18.3, 5.4, 6.5, 15, 17, 'metal', GALVA);
  // elbow duct next to the right edge
  caja(20.1, 20.5, 5.4, 7.0, 6, 6.4, 'metal', GALVA);
  caja(20.1, 20.9, 6.7, 7.1, 6, 6.4, 'metal', GALVA);

  // ---------- Side walls: blank, small high windows at the rear ----------
  for (let k = 0; k < 4; k++) {
    const z = 10 + k * 5;
    ventana('der', z, z + 1.6, 3.7, 4.6, W, {vidrio: VIDRIO, marco: GRIS, nx: 2, saliente: 0});
  }
  pano('der', 5.2, 5.28, 0, 5.4, W, 'liso', 0xbcbbb6);

  // ---------- Back ----------
  rejilla(1, 20, 3.4, 4.9, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VIDRIO, marco: GRIS, nx: 2, saliente: 0});
  }, {margenX: 0.6, margenY: 0.1});
  rejilla(1, 14, 0.9, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VIDRIO, marco: GRIS, nx: 2, saliente: 0});
  }, {margenX: 0.6, margenY: 0});
  pano('fondo', 15.5, 18, 0, 2.5, D, 'metal', GRIS);
}

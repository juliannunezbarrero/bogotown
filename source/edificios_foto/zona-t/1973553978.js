export const medidas = { ancho: 10.1, fondo: 25.8, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a7ad, GRIS2 = 0x999da2, CLARO = 0xb7babd, OSC = 0x1d1e21;
  const AMAR = 0xe2d62f, AMAR2 = 0xbfb022, ALU = 0xc3c6c9, CUB = 0x85878a;
  const W = 7.75, H = 12.3, R = 11.85;

  // ---------- MASSING ----------
  caja(0, W, 0, 4.0, 0.25, 9.6, 'liso', 0x9b9ea3);        // ground floor, slightly recessed
  caja(0, W, 4.0, R, 0, 9.6, 'concreto', GRIS);           // blank upper front volume
  caja(3.1, W, 0, R, 9.6, 17.2, 'concreto', GRIS);        // middle, beside the left patio
  caja(0, 5.5, 0, R, 15.8, 20.2, 'concreto', GRIS);       // link, beside the right patio
  caja(0, 10, 0, R, 20.2, 25.7, 'concreto', GRIS);        // rear volume, full width
  caja(W, 10, 0, 3.7, 0.45, 17.2, 'liso', 0xb9bcbf);      // low side entrance passage

  // ---------- PARAPETS ----------
  const t = 0.18;
  const par = (x0, x1, z0, z1) => caja(x0, x1, R, H, z0, z1, 'concreto', GRIS);
  par(0, W, 0, t);
  par(0, t, t, 9.6);
  par(t, 3.1, 9.6 - t, 9.6);
  par(3.1, 3.1 + t, 9.6, 15.8);
  par(0, 3.1 + t, 15.8, 15.8 + t);
  par(0, t, 15.8 + t, 25.7);
  par(t, 10, 25.7 - t, 25.7);
  par(10 - t, 10, 20.2, 25.7 - t);
  par(5.5, 10 - t, 20.2, 20.2 + t);
  par(5.5 - t, 5.5, 17.2, 20.2 + t);
  par(5.5, W, 17.2 - t, 17.2);
  par(W - t, W, t, 17.2 - t);

  // Roof finishes
  techo(t, W - t, t, 9.42, R + 0.02, 'concreto', CUB);
  techo(3.28, W - t, 9.42, 17.02, R + 0.02, 'concreto', CUB);
  techo(t, 5.32, 15.98, 20.38, R + 0.025, 'concreto', CUB);
  techo(t, 10 - t, 20.38, 25.52, R + 0.02, 'concreto', CUB);
  techo(W, 10, 0.45, 17.2, 3.72, 'concreto', CUB);
  // Stair bulkhead and small roof equipment
  caja(3.6, 6.2, R, 13.3, 13.2, 16.6, 'concreto', 0xb5a68c);
  caja(3.5, 6.3, 13.25, 13.4, 13.1, 16.7, 'concreto', 0xa09482);
  pano('frente', 4.4, 5.3, R + 0.05, 13.0, 13.17, 'metal', 0x55585c);
  caja(1.5, 2.6, R, 12.7, 21.5, 22.6, 'metal', 0x9a9da0);
  caja(7.2, 8.0, R, 12.6, 22.4, 23.2, 'metal', 0x9a9da0);

  // ---------- UPPER FRONT ----------
  caja(0, W, 4.0, 4.5, -0.05, 0.02, 'liso', CLARO);
  caja(0, W, 3.93, 4.02, -0.09, 0.3, 'metal', 0x6c7075);
  caja(0, 0.1, 4.5, H, -0.03, 0.02, 'liso', 0x808b4b);
  caja(0, W, H - 0.07, H, -0.03, 0.02, 'metal', 0x8d9196);
  pano('frente', 0.1, W, 8.3, 8.33, -0.008, 'liso', 0x969aa0);
  pano('frente', 0.1, W, 11.1, 11.13, -0.008, 'liso', 0x969aa0);

  // ---------- SHOPFRONT ----------
  const F = 0.25;
  caja(0, W, 0, 0.38, 0.14, F, 'liso', 0x8f9297);         // plinth
  caja(0, 0.45, 0.38, 3.93, 0.14, F, 'liso', 0x8e9196);   // left pier
  caja(7.56, W, 0.38, 3.93, 0.08, F, 'liso', 0xa9acb0);   // right pier
  caja(0.4, 3.78, 3.48, 3.95, 0.0, F, 'metal', OSC);
  aviso('frente', 0.44, 3.74, 3.5, 3.93, -0.012, 'MINIBODEGAS', {fondo: 0x18191b, tinta: 0xe9e4d2});

  const hojas = [[0.52, 2.16], [2.2, 3.84], [3.88, 5.5], [5.54, 7.52]];
  const y0 = 0.42, y1 = 3.4;
  for (let i = 0; i < 4; i++) {
    const a = hojas[i][0], b = hojas[i][1];
    ventana('frente', a, b, y0, y1, F - 0.02, {vidrio: AMAR, marco: ALU, grosor: 0.08, saliente: 0.1});
    const n = 9, ya = y0 + 0.1, yb = y1 - 0.1, h = (yb - ya) / n;
    for (let k = 0; k < n; k++) {
      aviso('frente', a + 0.09, b - 0.09, ya + k * h, ya + (k + 1) * h, F - 0.065,
        (k + i) % 2 ? 'OIKOS STORAGE' : 'STORAGE OIKOS', {fondo: AMAR, tinta: AMAR2});
    }
  }
  aviso('frente', 0.64, 2.04, 3.04, 3.27, F - 0.085, '#SabemosDeEspacio', {fondo: AMAR, tinta: 0x22220f});
  aviso('frente', 2.4, 3.65, 3.04, 3.27, F - 0.085, 'MINIBODEGAS', {fondo: AMAR, tinta: 0x22220f});
  aviso('frente', 2.55, 3.5, 2.88, 3.03, F - 0.085, 'DESDE 1m²', {fondo: 0xf0eed8, tinta: 0x333322});

  // Stacked cardboard boxes with the "storage" logo
  const cajaLogo = (x, y) => {
    pano('frente', x, x + 0.46, y, y + 0.43, F - 0.08, 'liso', 0x94751f);
    pano('frente', x + 0.05, x + 0.41, y + 0.06, y + 0.37, F - 0.09, 'liso', 0x1c1b14);
    cuad([x + 0.08, y + 0.24, F - 0.1], [x + 0.23, y + 0.32, F - 0.1], [x + 0.23, y + 0.355, F - 0.1], [x + 0.08, y + 0.275, F - 0.1], 'liso', AMAR);
    cuad([x + 0.23, y + 0.32, F - 0.1], [x + 0.38, y + 0.24, F - 0.1], [x + 0.38, y + 0.275, F - 0.1], [x + 0.23, y + 0.355, F - 0.1], 'liso', AMAR);
    aviso('frente', x + 0.06, x + 0.4, y + 0.09, y + 0.23, F - 0.1, 'storage', {fondo: 0x1c1b14, tinta: AMAR});
  };
  cajaLogo(0.62, 0.53); cajaLogo(1.1, 0.53); cajaLogo(1.58, 0.53);
  cajaLogo(0.86, 0.98); cajaLogo(1.34, 0.98);
  cajaLogo(1.1, 1.43);
  cajaLogo(3.26, 0.53); cajaLogo(2.98, 0.98);

  // White notices on the third pane
  rejilla(4.1, 5.25, 1.3, 3.1, 2, 3, (a0, a1, b0, b1) => {
    pano('frente', a0, a1, b0, b1, F - 0.085, 'liso', 0xe9ebe6);
    pano('frente', a0 + 0.08, a1 - 0.08, b0 + 0.14, b0 + 0.18, F - 0.095, 'liso', 0x9b9d98);
    pano('frente', a0 + 0.08, a1 - 0.08, b0 + 0.24, b0 + 0.28, F - 0.095, 'liso', 0x9b9d98);
  }, {margenX: 0.07, margenY: 0.09});

  // Clear glass in the fourth pane
  pano('frente', 5.76, 7.2, 0.54, 3.08, F - 0.09, 'vidrio', 0x8b959c);
  aviso('frente', 6.88, 7.1, 2.1, 2.24, F - 0.1, 'OIKOS', {fondo: 0xf0dc20, tinta: 0x222222});
  caja(0.47, 0.51, 1.4, 2.1, 0.06, 0.15, 'metal', 0x222326);
  // Intercom and notice on the right pier
  pano('frente', 7.59, 7.73, 1.95, 2.2, 0.07, 'liso', 0xe8eaea);
  pano('frente', 7.6, 7.72, 2.3, 2.5, 0.07, 'liso', 0x91b5c4);

  // ---------- SIDE ENTRANCE ----------
  const D = 0.45;
  caja(W, 10, 3.5, 3.78, 0.32, 0.6, 'liso', 0xb0b3b6);
  caja(W + 0.03, 9.75, 0, 3.5, D - 0.04, D + 0.05, 'metal', 0x303238);
  caja(W + 0.12, 9.66, 0.05, 3.42, D - 0.08, D, 'metal', 0x22242a);
  for (let k = 1; k < 6; k++) {
    pano('frente', W + 0.12, 9.66, 0.05 + k * 0.56, 0.08 + k * 0.56, D - 0.09, 'metal', 0x454850);
  }
  caja(8.05, 8.1, 1.1, 2.2, D - 0.16, D - 0.07, 'metal', 0xb9bcc0);
  caja(9.75, 10, 0, 3.5, D - 0.06, D + 0.05, 'liso', 0xc6c8ca);
  pano('frente', 9.79, 9.95, 2.0, 2.25, D - 0.07, 'liso', 0xe5e6e6);
  caja(8.6, 8.85, 3.55, 3.68, 0.22, 0.34, 'metal', 0xd9a640);

  // ---------- RIGHT FLANK: blank wall with the giant sign ----------
  for (let k = 0; k < 2; k++) {
    const y = 6.6 + k * 2.8;
    pano('der', 0, 17.2, y, y + 0.04, W + 0.008, 'liso', GRIS2);
    pano('der', 20.2, 25.7, y, y + 0.04, 10.008, 'liso', GRIS2);
    pano('frente', 5.5, 10, y, y + 0.04, 20.192, 'liso', GRIS2);
  }
  pano('der', 5.4, 5.44, 3.75, H, W + 0.008, 'liso', GRIS2);
  const S0 = 10.8, S1 = 15.8, sx = W + 0.12, s = sx + 0.015;
  caja(W - 0.02, sx, 4.5, 11.9, S0, S1, 'liso', 0xe8d63a);
  // House-shaped logo
  const trazo = (za, ya, zb, yb, g) =>
    cuad([s, ya, za], [s, yb, zb], [s, yb + g, zb], [s, ya + g, za], 'liso', 0x1b1b18);
  trazo(S0 + 0.6, 9.9, S0 + 2.3, 10.75, 0.24);
  trazo(S0 + 2.3, 10.75, S1 - 0.6, 9.8, 0.24);
  aviso('der', S0 + 2.6, S1 - 0.7, 9.42, 9.86, s, 'OIKOS', {fondo: 0xe8d63a, tinta: 0x1b1b18});
  aviso('der', S0 + 0.5, S1 - 0.5, 8.45, 9.4, s, 'storage', {fondo: 0xe8d63a, tinta: 0x1b1b18});
  aviso('der', S0 + 0.5, S1 - 0.5, 7.85, 8.38, s, 'MINIBODEGAS', {fondo: 0x1b1b18, tinta: 0xf1e9b0});
  aviso('der', S0 + 0.4, S1 - 0.3, 6.95, 7.7, s, '333 600 4000', {fondo: 0xe8d63a, tinta: 0x1b1b18});
  aviso('der', S0 + 0.4, S1 - 0.4, 6.45, 6.85, s, 'WWW.OIKOS-STORAGE.COM', {fondo: 0xe8d63a, tinta: 0x1b1b18});
  // Floodlights on arms
  for (let k = 0; k < 2; k++) {
    const z = S0 + 1.4 + k * 2.2;
    caja(sx - 0.02, sx + 1.3, 5.3, 5.36, z, z + 0.06, 'metal', 0x2a2b2d);
    caja(sx + 1.2, sx + 1.5, 5.28, 5.44, z - 0.22, z + 0.28, 'metal', 0x222326);
  }

  // ---------- INFERRED SIDES ----------
  // Left patio: small service windows
  for (let k = 0; k < 3; k++) {
    const y = 1.6 + k * 3.7;
    ventana('izq', 11.6, 13.4, y, y + 1.1, 3.1, {vidrio: 0x66747d, marco: 0x54585c, nx: 2});
  }
  // Right patio
  for (let k = 0; k < 3; k++) {
    const y = 1.6 + k * 3.7;
    ventana('der', 18.0, 19.4, y, y + 1.1, 5.5, {vidrio: 0x66747d, marco: 0x54585c, nx: 2});
  }
  // Rear facade
  rejilla(0.6, 9.4, 4.6, 11.4, 3, 2, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 25.7, {vidrio: 0x66747d, marco: 0x54585c, nx: 2});
  }, {margenX: 0.65, margenY: 1.05});
  pano('fondo', 4.4, 5.5, 0, 2.3, 25.72, 'metal', 0x4a4d52);
  pano('fondo', 0, 10, 4.0, 4.06, 25.71, 'liso', GRIS2);
}

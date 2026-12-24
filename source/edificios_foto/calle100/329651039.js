export const medidas = { ancho: 24.3, fondo: 39.9, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5694a, LAD2 = 0x99603f, ROJO = 0x6e2b27, LINEA = 0x5c2c24;
  const MARCO = 0xcfd1cc, TECHO = 0x7d7871, OSC = 0x2b2a2a;
  const N = 7, H = 2.6, S0 = 4.0, VH = 1.45;   // seven upper floors over a ground floor
  const SOF = 2.9, AZ = 21.6, TOP = 22.3, ALTO = 22.8;
  const VID = [0x8f9a9e, 0x59646a, 0xb4b9b8, 0x6d777b, 0xc3c5c1, 0x4b555a, 0xa3aaaa];
  const vid = (k, c) => VID[(k * 3 + c * 2 + ((k * c) % 3)) % VID.length];

  // ---- helpers for oblique walls ----
  const eje = (x0, z0, x1, z1) => {
    const dx = x1 - x0, dz = z1 - z0, L = Math.sqrt(dx * dx + dz * dz);
    return { x: x0, z: z0, ux: dx / L, uz: dz / L, nx: dz / L, nz: -dx / L, L };
  };
  const pt = (F, s, y, d) => [F.x + F.ux * s + F.nx * d, y, F.z + F.uz * s + F.nz * d];
  const muro = (x0, z0, x1, z1, y0, y1, col) =>
    cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], 'ladrillo', col || LAD);
  const plano = (F, s0, s1, y0, y1, d, mat, col) =>
    cuad(pt(F, s0, y0, d), pt(F, s1, y0, d), pt(F, s1, y1, d), pt(F, s0, y1, d), mat, col);
  const barra = (F, s0, s1, y0, y1, d, mat, col) => {
    plano(F, s0, s1, y0, y1, d, mat, col);
    cuad(pt(F, s0, y1, 0), pt(F, s1, y1, 0), pt(F, s1, y1, d), pt(F, s0, y1, d), mat, col);
    cuad(pt(F, s0, y0, 0), pt(F, s1, y0, 0), pt(F, s1, y0, d), pt(F, s0, y0, d), mat, col);
    cuad(pt(F, s0, y0, 0), pt(F, s0, y0, d), pt(F, s0, y1, d), pt(F, s0, y1, 0), mat, col);
    cuad(pt(F, s1, y0, 0), pt(F, s1, y0, d), pt(F, s1, y1, d), pt(F, s1, y1, 0), mat, col);
  };
  const ventOb = (F, s0, s1, y0, y1, col, divs) => {
    const g = 0.07, d = 0.06;
    plano(F, s0, s1, y0, y1, 0.02, 'vidrio', col);
    barra(F, s0, s1, y0, y0 + g, d, 'metal', MARCO);
    barra(F, s0, s1, y1 - g, y1, d, 'metal', MARCO);
    barra(F, s0, s0 + g, y0 + g, y1 - g, d, 'metal', MARCO);
    barra(F, s1 - g, s1, y0 + g, y1 - g, d, 'metal', MARCO);
    for (const t of divs) {
      const m = s0 + (s1 - s0) * t;
      barra(F, m - g / 2, m + g / 2, y0 + g, y1 - g, d, 'metal', MARCO);
    }
    barra(F, s0 - 0.08, s1 + 0.08, y0 - 0.12, y0, 0.09, 'ladrillo', LINEA);
    barra(F, s0 - 0.05, s1 + 0.05, y1, y1 + 0.1, 0.04, 'ladrillo', LINEA);
  };
  const losa = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);

  // ---- main oblique block, upper floors overhanging the shops ----
  const A = [12.2, 1.7], B = [22.15, 9.85], C = [22.85, 12.2], D = [12.2, 12.2];
  const FM = eje(A[0], A[1], B[0], B[1]);
  const FC = eje(B[0], B[1], C[0], C[1]);
  muro(A[0], A[1], B[0], B[1], SOF, TOP);
  muro(B[0], B[1], C[0], C[1], SOF, TOP);
  muro(A[0], A[1], 12.2, 3.7, SOF, TOP);
  losa(A, B, C, D, AZ, 'concreto', TECHO);
  losa(A, B, C, D, SOF, 'liso', 0x6a5a50);
  barra(FM, 0, FM.L, SOF, SOF + 0.14, 0.05, 'ladrillo', LINEA);
  barra(FC, 0, FC.L, SOF, SOF + 0.14, 0.05, 'ladrillo', LINEA);
  barra(FM, 0, FM.L, TOP - 0.12, TOP, 0.04, 'ladrillo', LAD2);
  barra(FC, 0, FC.L, TOP - 0.12, TOP, 0.04, 'ladrillo', LAD2);

  for (let k = 0; k < N; k++) {
    const y = S0 + k * H;
    ventOb(FM, 0.35, 5.6, y, y + VH, vid(k, 1), k % 2 ? [0.6, 0.7] : [0.08, 0.64]);
    ventOb(FM, 7.0, 10.9, y, y + VH, vid(k, 2), [0.09, 0.86]);
    ventOb(FC, 0.75, 1.5, y, y + VH, vid(k, 5), [0.5]);
    barra(FC, 0.98, 1.27, y - 0.45, y - 0.25, 0.04, 'liso', 0x5a3b30);
  }
  barra(FC, 2.15, 2.24, SOF + 0.4, TOP, 0.09, 'metal', 0x3a2f2b); // downpipe

  // recessed ground floor with shops
  const FG = eje(12.2, 3.12, 21.45, 10.7);
  muro(12.2, 3.12, 21.45, 10.7, 0, SOF, LAD2);
  muro(21.45, 10.7, 22.2, 12.2, 0, SOF, LAD2);
  muro(12.2, 3.12, 12.2, 3.7, 0, SOF, LAD2);
  barra(FG, 1.7, 10.4, 2.5, 2.85, 0.1, 'liso', 0x3a3432);
  plano(FG, 1.8, 6.0, 0.1, 2.5, 0.03, 'vidrio', 0x39424a);
  for (let i = 0; i <= 4; i++) barra(FG, 1.8 + i * 1.03, 1.87 + i * 1.03, 0, 2.5, 0.08, 'metal', 0x4b4a48);
  barra(FG, 1.8, 6.0, 0, 0.14, 0.08, 'metal', 0x4b4a48);
  plano(FG, 6.0, 7.2, 0, 2.5, 0.04, 'metal', 0x55524e);
  for (let i = 0; i < 7; i++) barra(FG, 6.05 + i * 0.18, 6.09 + i * 0.18, 0, 2.5, 0.08, 'metal', 0xb9b8b2);
  plano(FG, 7.2, 8.2, 0, 2.5, 0.04, 'liso', OSC);
  plano(FG, 8.2, 10.4, 0, 2.5, 0.04, 'vidrio', 0x6b7376);
  const POS = [0xb9382f, 0xe4dfd2, 0xc98f3a, 0xd9d6ce, 0x8c3b35, 0x4f7390, 0xe8e3d8, 0xb5463a];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
    plano(FG, 8.3 + i * 0.52, 8.72 + i * 0.52, 0.3 + j * 0.72, 0.9 + j * 0.72, 0.07, 'liso', POS[(i * 3 + j * 5) % 8]);
  barra(FG, 8.15, 8.23, 0, 2.5, 0.1, 'metal', MARCO);
  barra(FG, 10.36, 10.44, 0, 2.5, 0.1, 'metal', MARCO);

  // ---- recessed link with the oblique window column ----
  const FL = eje(6.5, 4.8, 9.9, 3.5);
  muro(6.5, 4.8, 9.9, 3.5, 0, TOP);
  muro(9.9, 3.5, 12.2, 3.7, 0, TOP);
  losa([6.5, 4.8], [9.9, 3.5], [9.9, 12.2], [6.5, 12.2], AZ, 'concreto', TECHO);
  losa([9.9, 3.5], [12.2, 3.7], [12.2, 12.2], [9.9, 12.2], AZ, 'concreto', TECHO);
  for (let k = 0; k < N; k++) {
    const y = S0 + k * H;
    ventOb(FL, 0.45, 3.1, y, y + VH, vid(k, 3), [0.13, 0.65]);
  }
  // entrance: glazed doors behind a white grille
  plano(FL, 0.4, 3.3, 0.05, 2.35, 0.03, 'vidrio', 0x4d585c);
  for (let i = 0; i <= 12; i++) barra(FL, 0.4 + i * 0.238, 0.45 + i * 0.238, 0, 2.35, 0.08, 'metal', 0xe2e2dd);
  barra(FL, 0.4, 3.31, 2.3, 2.42, 0.1, 'metal', 0xe2e2dd);

  // ---- left wing ----
  muro(0.7, 1.0, 6.4, 1.0, 0, TOP);
  muro(6.4, 1.0, 6.5, 4.8, 0, TOP);
  muro(0.7, 1.0, 0.2, 11.1, 0, TOP);
  muro(0.2, 11.1, 6.5, 12.2, 0, TOP);
  losa([0.7, 1.0], [6.4, 1.0], [6.5, 12.2], [0.2, 11.1], AZ, 'concreto', TECHO);
  caja(4.3, 6.4, 0, ALTO, 0.25, 1.05, 'ladrillo', LAD);
  caja(0.75, 1.8, 0, TOP, 0.6, 1.05, 'ladrillo', LAD);
  for (let k = 0; k < N; k++) {
    const y = S0 + k * H;
    ventana('frente', 2.0, 4.1, y, y + VH, 1.0, { vidrio: vid(k, 4), marco: MARCO, nx: 2 });
    caja(1.9, 4.2, y - 0.12, y, 0.9, 1.02, 'ladrillo', LINEA);
  }

  // ---- long rear body ----
  caja(5.0, 22.2, 0, AZ, 12.2, 27, 'ladrillo', LAD);
  caja(5.8, 22.2, 0, AZ, 27, 38.9, 'ladrillo', LAD);
  techo(5.1, 22.1, 12.3, 26.9, AZ + 0.02, 'concreto', TECHO);
  techo(5.9, 22.1, 27, 38.8, AZ + 0.02, 'concreto', TECHO);
  caja(5.0, 5.25, AZ, TOP, 12.2, 27, 'ladrillo', LAD);
  caja(5.0, 6.05, AZ, TOP, 26.8, 27.02, 'ladrillo', LAD);
  caja(5.8, 6.05, AZ, TOP, 27, 38.9, 'ladrillo', LAD);
  caja(5.8, 22.2, AZ, TOP, 38.65, 38.9, 'ladrillo', LAD);

  // volumes hanging over the ground floor on the long right side
  const X0 = 22.0;
  const vol = (x, z0, z1, y0, y1, col, mat) => caja(X0, x, y0, y1, z0, z1, mat || 'ladrillo', col);
  const base = (x, z0, z1) => {
    cuad([X0, SOF, z0], [x, SOF, z0], [x, SOF, z1], [X0, SOF, z1], 'liso', 0x6a5a50);
    caja(x - 0.05, x + 0.03, SOF, SOF + 0.14, z0, z1, 'ladrillo', LINEA);
  };
  const banda = (x, z0, z1, yr, yt) => {
    vol(x, z0, z1, SOF, S0 - 0.12, LAD);
    vol(x, z0, z1, S0 - 0.12, yr, ROJO, 'liso');
    if (yt > yr) vol(x, z0, z1, yr, yt, LAD);
    base(x, z0, z1);
  };
  const pila = (x, z0, z1, yt) => { vol(x, z0, z1, SOF, yt, LAD); base(x, z0, z1); };
  const RT = S0 + 6 * H + VH + 0.05;

  banda(22.85, 12.2, 14.9, RT, TOP);
  banda(23.6, 14.9, 16.6, RT, TOP);
  pila(23.8, 16.6, 20.2, ALTO);
  banda(22.75, 20.2, 23.3, RT, TOP);
  pila(23.08, 23.3, 26.8, ALTO);
  banda(22.5, 26.8, 34.6, S0 + 5 * H + VH + 0.1, TOP);
  banda(22.78, 34.6, 36.2, S0 + 5 * H + VH + 0.1, S0 + 5 * H + VH + 0.75);
  vol(22.5, 34.6, 36.2, 19, TOP, LAD);
  pila(22.95, 36.2, 38.9, TOP + 0.2);

  for (let k = 0; k < N; k++) {
    const y = S0 + k * H, y1 = y + VH;
    ventana('der', 12.3, 14.82, y, y1, 22.85, { vidrio: vid(k, 6), marco: MARCO, nx: k % 2 ? 3 : 2 });
    ventana('der', 15.0, 16.52, y, y1, 23.6, { vidrio: vid(k, 2), marco: MARCO });
    ventana('frente', 22.95, 23.54, y, y1, 14.9, { vidrio: vid(k, 2), marco: MARCO });
    ventana('der', 20.28, 21.3, y, y1, 22.75, { vidrio: vid(k, 3), marco: MARCO });
    ventana('der', 21.5, 23.22, y, y1, 22.75, { vidrio: vid(k, 1), marco: MARCO, nx: 2 });
    ventana('der', 26.9, 28.1, y, y1, 22.5, { vidrio: vid(k, 5), marco: MARCO });
    ventana('der', 28.1, 31.3, y, y1, 22.5, { vidrio: vid(k, 4), marco: MARCO, nx: 2 });
    ventana('der', 31.3, 34.5, y, y1, 22.5, { vidrio: vid(k, 1), marco: MARCO, nx: 2 });
    if (k < 6) ventana('der', 34.7, 36.12, y, y1, 22.78, { vidrio: vid(k, 3), marco: MARCO, nx: 2 });
  }

  // ground floor windows with white lattice grilles
  const PB = [[12.7, 16.2], [16.9, 21.5], [22.3, 27.5], [28.5, 31.2], [32.4, 35.4]];
  for (const [a, b] of PB) {
    ventana('der', a, b, 0.85, 2.55, 22.2, { vidrio: 0x3f484b, marco: 0xdcdcd6, nx: Math.round((b - a) * 3), ny: 4, grosor: 0.04 });
    caja(22.15, 22.32, 0.72, 0.85, a - 0.1, b + 0.1, 'ladrillo', LINEA);
  }
  aviso('der', 13.9, 14.8, 1.3, 1.95, 22.3, 'VENDO', { fondo: 0xe8c81e, tinta: 0xb02a20 });

  // ---- back facade: projecting banded bays ----
  for (const [a, b] of [[8, 13], [16, 21.4]]) {
    caja(a, b, 0, S0 - 0.12, 38.85, 39.75, 'ladrillo', LAD);
    caja(a, b, S0 - 0.12, RT, 38.85, 39.75, 'liso', ROJO);
    caja(a, b, RT, TOP, 38.85, 39.75, 'ladrillo', LAD);
    for (let k = 0; k < N; k++) {
      const y = S0 + k * H;
      ventana('fondo', a + 0.15, b - 0.15, y, y + VH, 39.75, { vidrio: vid(k, 2), marco: MARCO, nx: 4 });
      if (b > 20) ventana('der', 38.95, 39.68, y, y + VH, b, { vidrio: vid(k, 1), marco: MARCO });
    }
    ventana('fondo', a + 0.6, b - 0.6, 0.9, 2.5, 39.75, { vidrio: 0x4d585c, marco: MARCO, nx: 3 });
  }
  for (let k = 0; k < N; k++) {
    const y = S0 + k * H;
    ventana('fondo', 13.9, 15.1, y, y + VH, 38.9, { vidrio: vid(k, 5), marco: MARCO, nx: 2 });
    // left side
    ventana('izq', 15.5, 17.7, y, y + VH, 5.0, { vidrio: vid(k, 1), marco: MARCO, nx: 2 });
    ventana('izq', 21.5, 23.7, y, y + VH, 5.0, { vidrio: vid(k, 3), marco: MARCO, nx: 2 });
    ventana('izq', 29.2, 31.4, y, y + VH, 5.8, { vidrio: vid(k, 4), marco: MARCO, nx: 2 });
    ventana('izq', 34.2, 36.4, y, y + VH, 5.8, { vidrio: vid(k, 2), marco: MARCO, nx: 2 });
  }
  pano('fondo', 13.9, 15.1, 0, 2.2, 38.93, 'metal', 0x5b5955);

  // ---- rooftop: stair and lift housing, tank room, chimney ----
  caja(10, 14, AZ, 24.2, 18, 23, 'ladrillo', LAD2);
  caja(11, 14.5, AZ, 23.5, 29, 32.5, 'ladrillo', LAD2);
  ventana('der', 19, 20.2, 22.4, 23.4, 14, { vidrio: 0x59646a, marco: MARCO });
  caja(21.5, 22.1, AZ, 23.0, 35.0, 35.6, 'ladrillo', LAD2);
}

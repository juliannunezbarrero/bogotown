export const medidas = { ancho: 11.5, fondo: 12, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, BLANCO2 = 0xcfd0cf, GRIS = 0x8b9093, ACERO = 0xa4a9ab;
  const OSCURO = 0x2b2f33, VID = 0x66747d, VIDOSC = 0x1d2327, TECHO = 0x8d9193;
  const L = 0.1, M = 5.3, T = 8.7, R = 11.4, B = 11.9;

  // ---------- Main volumes ----------
  caja(L, M, 0, 4.9, 0, B, 'liso', BLANCO);            // white base of the glazed wing
  caja(L, M, 4.9, 11.6, 0.7, B, 'liso', BLANCO2);      // glazed wing, recessed behind the frame
  caja(M, R, 0, 11.7, 0, B, 'liso', BLANCO);           // white body
  caja(M, T, 11.7, 14.55, 0, 4.6, 'liso', BLANCO);     // tall block
  caja(M, T + 0.05, 14.55, 14.7, 0, 4.65, 'liso', 0xc2c4c4);

  // Lower right part: roof falling towards the back
  const yf = 13.0, yb = 11.8;
  const yt = yf + (yb - yf) * 4.6 / B;
  cuad([T, 11.7, 0], [R, 11.7, 0], [R, yf, 0], [T, yf, 0], 'liso', BLANCO);
  cuad([R, 11.7, 0], [R, 11.7, B], [R, yb, B], [R, yf, 0], 'liso', BLANCO);
  cuad([M, 11.7, 4.6], [M, 11.7, B], [M, yb, B], [M, yt, 4.6], 'liso', BLANCO);
  cuad([M, 11.7, B], [R, 11.7, B], [R, yb, B], [M, yb, B], 'liso', BLANCO);
  inclinado(T, R, yf, 0, yt, 4.6, 'metal', TECHO);
  inclinado(M, R, yt, 4.6, yb, B, 'metal', TECHO);
  // Grey metal flashing along the side and front edges
  cuad([R + 0.03, yf - 0.2, 0], [R + 0.03, yb - 0.2, B], [R + 0.03, yb + 0.05, B], [R + 0.03, yf + 0.05, 0], 'metal', GRIS);
  caja(T, R + 0.03, yf - 0.08, yf + 0.06, -0.04, 0.12, 'metal', GRIS);

  // ---------- Glazed wing: curtain wall behind the steel frame ----------
  rejilla(0.4, M - 0.05, 5.0, 11.5, 4, 3, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.7, {vidrio: VID, marco: GRIS, grosor: 0.06, nx: 1, ny: 3});
  });
  // Exposed frame
  caja(L, 0.42, 4.9, 11.95, 0, 0.32, 'metal', ACERO);
  caja(M - 0.2, M, 4.9, 11.95, 0, 0.3, 'metal', ACERO);
  caja(L, M, 11.6, 11.95, 0, 0.9, 'metal', ACERO);
  caja(L, M, 9.25, 9.43, 0.05, 0.7, 'metal', ACERO);
  caja(L, M, 7.4, 7.55, 0.05, 0.7, 'metal', ACERO);
  caja(L, M, 4.9, 5.05, 0, 0.7, 'liso', BLANCO2);
  caja(2.75, 2.89, 7.4, 11.6, 0.1, 0.26, 'metal', ACERO);
  // Diagonal braces, built as slim prisms
  const barra = (x0, y0, x1, y1, h) => {
    const za = 0.06, zb = 0.24;
    cuad([x0, y0, za], [x1, y1, za], [x1, y1 + h, za], [x0, y0 + h, za], 'metal', ACERO);
    cuad([x0, y0, zb], [x1, y1, zb], [x1, y1 + h, zb], [x0, y0 + h, zb], 'metal', ACERO);
    cuad([x0, y0, za], [x1, y1, za], [x1, y1, zb], [x0, y0, zb], 'metal', GRIS);
    cuad([x0, y0 + h, za], [x1, y1 + h, za], [x1, y1 + h, zb], [x0, y0 + h, zb], 'metal', ACERO);
  };
  barra(0.35, 9.4, 5.15, 11.45, 0.2);
  barra(0.35, 9.3, 2.82, 7.45, 0.18);
  barra(2.82, 7.45, 5.15, 9.3, 0.18);

  // Bar sign
  caja(0.95, 4.35, 5.05, 7.4, 0.12, 0.7, 'liso', 0x20202a);
  aviso('frente', 1.35, 3.95, 6.25, 7.3, 0.1, 'ONE', {fondo: 0x20202a, tinta: 0xf0f0f0});
  aviso('frente', 1.35, 3.95, 5.7, 6.2, 0.1, 'ELEVEN', {fondo: 0x20202a, tinta: 0xe4e4ea});
  pano('frente', 1.0, 4.3, 5.12, 5.6, 0.1, 'liso', 0x5b3a86);
  pano('frente', 1.0, 4.3, 5.6, 5.66, 0.09, 'liso', 0xc9b13c);

  // ---------- White front: low horizontal window and subtle joints ----------
  ventana('frente', 6.6, 9.6, 3.7, 4.65, 0, {vidrio: VIDOSC, marco: OSCURO, grosor: 0.09, nx: 3, ny: 1});
  caja(6.5, 9.7, 3.58, 3.68, -0.08, 0, 'liso', BLANCO2);
  pano('frente', M, R, 8.3, 8.34, -0.012, 'liso', 0xc3c5c5);
  pano('frente', T, T + 0.04, 4.9, 12.9, -0.014, 'liso', 0xc3c5c5);

  // ---------- Ground floor (hidden by the hoarding, inferred) ----------
  pano('frente', L, R, 0, 0.4, -0.012, 'concreto', 0x8f908d);
  ventana('frente', 0.6, 3.3, 0.6, 2.9, 0, {vidrio: VID, marco: OSCURO, nx: 3, ny: 1});
  ventana('frente', 3.7, 4.9, 0.02, 2.9, 0, {vidrio: VIDOSC, marco: OSCURO, nx: 2, ny: 1});
  caja(0.4, 5.1, 3.05, 3.2, -0.6, 0, 'metal', GRIS);
  caja(6.2, 9.3, 0, 2.9, -0.05, 0, 'metal', 0x6d7275);
  for (let i = 1; i < 8; i++) {
    pano('frente', 6.25, 9.25, i * 0.36, i * 0.36 + 0.03, -0.062, 'metal', 0x4c5053);
  }
  caja(9.9, 10.9, 0, 2.4, -0.05, 0, 'metal', OSCURO);

  // ---------- Left side ----------
  rejilla(1.2, 6.2, 5.2, 11.3, 3, 2, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, L, {vidrio: VID, marco: GRIS, nx: 1, ny: 3});
  }, {margenX: 0.12, margenY: 0.2});

  // ---------- Right side: blank party wall with joints ----------
  for (const y of [4.9, 8.3]) {
    pano('der', 0, B, y, y + 0.04, R + 0.012, 'liso', 0xc3c5c5);
  }
  ventana('der', 8.6, 9.8, 9.2, 10.3, R, {vidrio: VIDOSC, marco: GRIS, nx: 2, ny: 1});

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.2 + f * 3.7;
    for (const x of [0.9, 3.2, 6.1, 8.8]) {
      if (f === 0 && x === 3.2) continue;
      ventana('fondo', x, x + 1.7, y, y + 1.5, B, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
    }
  }
  caja(3.5, 4.5, 0, 2.3, B, B + 0.05, 'metal', OSCURO);

  // ---------- Roof of the glazed wing and equipment ----------
  techo(L + 0.15, M, 0.9, B - 0.15, 11.63, 'concreto', 0x85878a);
  caja(L, L + 0.15, 11.6, 11.95, 0.9, B, 'liso', BLANCO2);
  caja(L, M, 11.6, 11.95, B - 0.15, B, 'liso', BLANCO2);
  caja(1.2, 2.5, 11.6, 12.5, 6.2, 7.3, 'metal', 0x9da1a3);
  caja(3.2, 4.2, 11.6, 12.3, 8.2, 9.2, 'metal', 0x9da1a3);
}

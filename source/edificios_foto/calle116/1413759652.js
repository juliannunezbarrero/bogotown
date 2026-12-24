export const medidas = { ancho: 10.8, fondo: 27.0, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0x94683f, OCRE2 = 0x7d5533, TEJA = 0xccb06c, TEJA2 = 0xb3975a;
  const GRIS = 0x8d8c88, GRIS2 = 0x64625e, HIERRO = 0x3a2f28, MADERA = 0x5d4a35;
  const VID = 0x2b2a28, PISO = 0x8a5f50;
  const L = 0.4, R = 10.75, F = 2.0, B = 16, G = 7.8, D = 5.6, FIN = 26.8;

  // corrugated sloped roof
  function teja(x0, x1, y0, z0, y1, z1, c, c2, paso) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', c);
    const n = Math.floor((x1 - x0) / paso);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + (i + 0.3) * w, b = a + w * 0.38;
      cuad([a, y0 + 0.03, z0], [b, y0 + 0.03, z0], [b, y1 + 0.03, z1], [a, y1 + 0.03, z1], 'liso', c2);
    }
  }
  // wall with a sloping top
  function muro(x0, x1, z0, y0, z1, y1, base, c) {
    cuad([x0, base, z0], [x0, y0, z0], [x0, y1, z1], [x0, base, z1], 'liso', c);
    cuad([x1, base, z0], [x1, y0, z0], [x1, y1, z1], [x1, base, z1], 'liso', c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', c);
    cuad([x0, base, z0], [x1, base, z0], [x1, y0, z0], [x0, y0, z0], 'liso', c);
    cuad([x0, base, z1], [x1, base, z1], [x1, y1, z1], [x0, y1, z1], 'liso', c);
  }

  // ---------- main volumes ----------
  caja(L, G, 0, 5, F, B, 'liso', OCRE);
  caja(G, R, 0, 5, 3.3, B, 'liso', OCRE);
  caja(9.7, R, 0, 5, F, 3.3, 'liso', OCRE);
  caja(G, 9.7, 4.1, 5, F, 3.3, 'liso', OCRE);
  caja(L, R, 0, 3.8, B, FIN, 'liso', OCRE);

  // ---------- front yard and fence ----------
  caja(0.05, R, 0, 0.12, 0.05, F, 'ladrillo', PISO);
  caja(G, 9.7, 0, 0.2, F, 3.3, 'ladrillo', PISO);
  caja(0.05, R, 0.12, 0.3, 0.05, 0.2, 'concreto', 0x77655a);
  baranda('frente', 0.1, R - 0.05, 0.3, 0.12, {alto: 2.2, color: HIERRO, cada: 0.17});
  baranda('izq', 0.15, F, 0.12, 0.12, {alto: 2.38, color: HIERRO, cada: 0.17});
  for (let i = 0; i <= 5; i++) {
    const x = 0.07 + i * 2.115;
    caja(x, x + 0.08, 0.12, 2.6, 0.08, 0.16, 'metal', HIERRO);
  }

  // ---------- front, ground floor ----------
  function ventanal(a0, a1) {
    ventana('frente', a0, a1, 0.35, 3.2, F, {vidrio: VID, marco: HIERRO, grosor: 0.08, nx: 4, ny: 2});
    const n = 14;
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.015, x + 0.015, 0.35, 3.2, F - 0.09, F, 'metal', HIERRO);
    }
    caja(a0 - 0.08, a1 + 0.08, 0.25, 0.35, F - 0.12, F, 'concreto', OCRE2);
  }
  ventanal(0.75, 3.65);
  ventanal(4.05, 7.1);
  // small wall lettering, simplified
  for (let i = 0; i < 9; i++) {
    const x = 5.0 + i * 0.15;
    caja(x, x + 0.09, 3.68, 3.8, F - 0.03, F, 'metal', 0x4c3423);
  }

  // recessed entrance with timber lattice
  caja(7.95, 9.55, 0.2, 4.0, 3.2, 3.3, 'liso', 0x3b2a20);
  ventana('frente', 8.0, 9.5, 2.75, 3.95, 3.2, {vidrio: VID, marco: MADERA, nx: 5, ny: 3});
  for (let i = 0; i <= 8; i++) {
    const x = 8.0 + i * 0.18;
    caja(x, x + 0.05, 0.2, 2.7, 3.14, 3.2, 'liso', MADERA);
  }
  for (let j = 0; j < 7; j++) {
    const y = 0.4 + j * 0.36;
    caja(8.0, 9.49, y, y + 0.05, 3.13, 3.2, 'liso', MADERA);
  }

  // ---------- upper gallery ----------
  caja(L, G, 5, 5.72, F, 2.3, 'liso', OCRE);
  caja(L, G, 4.45, 4.57, F - 0.1, F, 'liso', OCRE2);
  rejilla(L + 0.1, G - 0.25, 4.6, 5.65, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: 0x4b4637, marco: MADERA, grosor: 0.07, nx: 2, ny: 5});
  }, {margenX: 0.04, margenY: 0});
  // grey sheet roof of the gallery
  const gy0 = 5.7, gz0 = 1.72, gy1 = 6.37, gz1 = 5.2;
  cuad([L - 0.1, gy0, gz0], [G - 0.2, gy0, gz0], [G - 0.2, gy1, gz1], [L - 0.1, gy1, gz1], 'metal', GRIS);
  caja(L - 0.1, G - 0.2, 5.62, 5.72, 1.7, 2.02, 'metal', GRIS2);
  for (let i = 0; i <= 8; i++) {
    const a = L - 0.1 + i * (G - 0.17 - L) / 8;
    cuad([a, gy0 + 0.04, gz0], [a + 0.07, gy0 + 0.04, gz0], [a + 0.07, gy1 + 0.04, gz1], [a, gy1 + 0.04, gz1], 'metal', GRIS2);
  }
  // wall closing the gallery on the right
  muro(G - 0.2, G + 0.05, 1.95, 5.95, 5.25, 6.55, 4.9, OCRE);

  // ---------- upper side walls (gables) ----------
  cuad([L, 5, F], [L, 5.75, F], [L, 6.37, 5.2], [L, 5, 5.2], 'liso', OCRE);
  cuad([L, 5, 5.2], [L, 6.37, 5.2], [L, 7.6, 8.1], [L, 5, 8.1], 'liso', OCRE);
  cuad([L, 5, 8.1], [L, 7.6, 8.1], [L, 5.3, B], [L, 5, B], 'liso', OCRE);
  cuad([R, 5, F], [R, 5.02, F], [R, 8.2, 9.5], [R, 5, 9.5], 'liso', OCRE);
  cuad([R, 5, 9.5], [R, 8.2, 9.5], [R, 5.3, B], [R, 5, B], 'liso', OCRE);
  cuad([D, 5, 5.2], [D, 6.37, 5.2], [D, 8.2, 9.5], [D, 5, 9.5], 'liso', OCRE);
  cuad([D, 5, 9.5], [D, 8.2, 9.5], [D, 5.3, B], [D, 5, B], 'liso', OCRE);
  pano('fondo', L, R, 5, 5.3, B, 'liso', OCRE);

  // ---------- yellow corrugated roofs ----------
  teja(L, D, 6.37, 5.2, 7.6, 8.1, TEJA, TEJA2, 0.27);
  teja(L, D, 7.6, 8.1, 5.3, B, TEJA, TEJA2, 0.27);
  teja(D, G, 6.37, 5.2, 8.2, 9.5, TEJA, TEJA2, 0.27);
  teja(G, R, 4.92, 1.8, 8.2, 9.5, TEJA, TEJA2, 0.27);
  teja(D, R, 8.2, 9.5, 5.3, B, TEJA, TEJA2, 0.27);
  caja(G, R, 4.8, 4.95, 1.82, F, 'liso', OCRE2);
  caja(D, R, 8.14, 8.27, 9.38, 9.62, 'liso', TEJA2);
  caja(L, D, 7.54, 7.67, 7.98, 8.22, 'liso', TEJA2);
  // skylight sheets
  const yt = z => 5 + 0.4267 * (z - 2) + 0.05;
  cuad([8.9, yt(6.6), 6.6], [9.6, yt(6.6), 6.6], [9.6, yt(7.5), 7.5], [8.9, yt(7.5), 7.5], 'metal', 0x9aa0a0);
  cuad([9.3, yt(8.3), 8.3], [9.9, yt(8.3), 8.3], [9.9, yt(8.8), 8.8], [9.3, yt(8.8), 8.8], 'metal', GRIS2);

  // raised sloping parapets and chimney
  muro(D - 0.13, D + 0.13, 5.2, 6.65, 9.5, 8.45, 5, OCRE);
  muro(R - 0.22, R, 1.9, 5.15, 9.5, 8.4, 4.8, OCRE);
  caja(R - 0.5, R, 7.2, 8.7, 8.9, 9.8, 'liso', OCRE);
  caja(R - 0.53, R + 0.03, 8.7, 8.78, 8.87, 9.83, 'liso', OCRE2);

  // ---------- left side (cross street) ----------
  ventana('izq', 2.7, 4.7, 0.7, 2.8, L, {vidrio: VID, marco: HIERRO, nx: 4, ny: 2});
  ventana('izq', 2.6, 4.5, 4.0, 5.5, L, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});
  ventana('izq', 8.6, 9.7, 4.0, 5.2, L, {vidrio: VID, marco: HIERRO, nx: 2, ny: 1});
  ventana('izq', 12.6, 13.7, 4.0, 5.0, L, {vidrio: VID, marco: HIERRO, nx: 2, ny: 1});
  // side entrance: steps, door, awning
  caja(0.05, L, 0, 0.15, 6.7, 9.1, 'concreto', 0x8b8279);
  caja(L - 0.06, L, 0.15, 2.5, 7.2, 8.6, 'liso', 0x432d20);
  ventana('izq', 7.35, 8.45, 1.5, 2.35, L - 0.06, {vidrio: VID, marco: MADERA, nx: 2, ny: 1});
  cuad([L, 3.2, 6.8], [L, 3.2, 9.0], [0.03, 2.75, 9.0], [0.03, 2.75, 6.8], 'metal', 0x4a4542);
  cuad([0.03, 2.75, 6.8], [0.03, 2.75, 9.0], [0.03, 2.6, 9.0], [0.03, 2.6, 6.8], 'metal', 0x4a4542);
  cuad([L, 3.2, 6.8], [0.03, 2.75, 6.8], [0.03, 2.6, 6.8], [L, 2.6, 6.8], 'metal', 0x4a4542);
  cuad([L, 3.2, 9.0], [0.03, 2.75, 9.0], [0.03, 2.6, 9.0], [L, 2.6, 9.0], 'metal', 0x4a4542);
  ventana('izq', 10.6, 12.2, 0.9, 2.6, L, {vidrio: VID, marco: HIERRO, nx: 3, ny: 2});
  // brown garage door
  caja(L - 0.06, L, 0.05, 2.7, 13.0, 15.6, 'metal', 0x5b3526);
  for (let j = 1; j < 7; j++) {
    caja(L - 0.09, L - 0.06, j * 0.38, j * 0.38 + 0.04, 13.0, 15.6, 'metal', 0x432619);
  }
  ventana('izq', 18.0, 19.8, 1.0, 2.6, L, {vidrio: VID, marco: HIERRO, nx: 3, ny: 2});
  ventana('izq', 22.6, 24.4, 1.0, 2.6, L, {vidrio: VID, marco: HIERRO, nx: 3, ny: 2});
  caja(L - 0.04, L, 0, 0.35, 9.1, 13.0, 'liso', OCRE2);
  caja(L - 0.04, L, 0, 0.35, 15.6, FIN, 'liso', OCRE2);

  // ---------- low rear wing ----------
  techo(L, R, B, FIN, 3.82, 'concreto', 0x77736c);
  caja(L, L + 0.2, 3.8, 4.15, B, FIN, 'liso', OCRE);
  caja(R - 0.2, R, 3.8, 4.15, B, FIN, 'liso', OCRE);
  caja(L + 0.2, R - 0.2, 3.8, 4.15, FIN - 0.2, FIN, 'liso', OCRE);
  caja(L - 0.04, L + 0.24, 4.15, 4.22, B, FIN, 'liso', OCRE2);

  // ---------- back ----------
  ventana('fondo', 1.8, 3.6, 1.0, 2.5, FIN, {vidrio: VID, marco: HIERRO, nx: 3, ny: 1});
  ventana('fondo', 7.2, 9.0, 1.0, 2.5, FIN, {vidrio: VID, marco: HIERRO, nx: 3, ny: 1});
  caja(5.0, 5.95, 0, 2.2, FIN, FIN + 0.05, 'metal', 0x5b3526);
  ventana('fondo', 2.0, 3.6, 4.15, 5.0, B, {vidrio: VID, marco: HIERRO, nx: 2, ny: 1});
  ventana('fondo', 7.0, 8.6, 4.15, 5.0, B, {vidrio: VID, marco: HIERRO, nx: 2, ny: 1});
}

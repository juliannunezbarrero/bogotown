export const medidas = { ancho: 16.6, fondo: 30.7, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674f, LAD2 = 0x96594a, VERDE = 0x5d7a3a, BLANCO = 0xe4e0d6;
  const CREMA = 0xcdbfa9, TEJA = 0x8d8580, BORDE = 0x6e4a42, VID = 0x55636c;
  const AZUL = 0x3f86b8, CELESTE = 0x86bfdc, NEGRO = 0x15181f, CONC = 0xa9a196;

  // ---------- two-storey brick body (follows the stepped lot) ----------
  caja(0.3, 16.4, 0, 6.6, 1.9, 5.2, 'ladrillo', LAD);
  caja(3.6, 16.4, 0, 6.6, 5.2, 10.9, 'ladrillo', LAD);

  // thin projecting roof edge
  caja(0.12, 16.58, 6.6, 6.78, 1.6, 5.28, 'liso', BORDE);
  caja(3.5, 16.58, 6.6, 6.78, 5.28, 11.08, 'liso', BORDE);
  // low-pitch metal roof, front part
  inclinado(0.12, 16.58, 6.79, 1.6, 7.25, 5.28, 'metal', TEJA);
  cuad([0.12, 6.78, 1.6], [0.12, 6.78, 5.28], [0.12, 7.25, 5.28], [0.12, 6.79, 1.6], 'ladrillo', LAD2);
  cuad([16.58, 6.78, 1.6], [16.58, 6.78, 5.28], [16.58, 7.25, 5.28], [16.58, 6.79, 1.6], 'ladrillo', LAD2);
  pano('fondo', 0.12, 3.5, 6.78, 7.25, 5.28, 'ladrillo', LAD2);
  // rear slope
  inclinado(3.5, 16.58, 7.25, 5.28, 6.79, 11.08, 'metal', TEJA);
  cuad([3.5, 6.78, 5.28], [3.5, 6.78, 11.08], [3.5, 6.79, 11.08], [3.5, 7.25, 5.28], 'ladrillo', LAD2);
  cuad([16.58, 6.78, 5.28], [16.58, 6.78, 11.08], [16.58, 6.79, 11.08], [16.58, 7.25, 5.28], 'ladrillo', LAD2);

  // ---------- front low volume with raking top (mural wall) ----------
  const F = 0.3, yI = 4.8, yD = 3.8;
  const top = x => yI + (yD - yI) * (x - 0.3) / 16.1;
  caja(0.3, 16.4, 0, 3.6, F, 1.9, 'liso', VERDE);
  cuad([0.3, 3.6, F], [16.4, 3.6, F], [16.4, yD, F], [0.3, yI, F], 'liso', VERDE);
  cuad([0.3, 3.6, F], [0.3, 3.6, 1.9], [0.3, yI, 1.9], [0.3, yI, F], 'liso', VERDE);
  cuad([16.4, 3.6, F], [16.4, 3.6, 1.9], [16.4, yD, 1.9], [16.4, yD, F], 'ladrillo', LAD);
  cuad([0.3, yI, F], [16.4, yD, F], [16.4, yD, 1.9], [0.3, yI, 1.9], 'metal', TEJA);
  // pale raking flashing
  cuad([0.3, yI - 0.14, F - 0.05], [16.4, yD - 0.14, F - 0.05], [16.4, yD + 0.05, F - 0.05], [0.3, yI + 0.05, F - 0.05], 'liso', 0x8a9470);
  cuad([0.3, yI + 0.05, F - 0.05], [16.4, yD + 0.05, F - 0.05], [16.4, yD + 0.05, F + 0.1], [0.3, yI + 0.05, F + 0.1], 'liso', 0x8a9470);
  // brick return on the right side
  pano('der', F, 1.9, 0, 3.6, 16.41, 'ladrillo', LAD);

  // ---------- mural ----------
  const m = (pts, z, col) => cuad(
    [pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', col);
  const z1 = F - 0.015, z2 = F - 0.03, z3 = F - 0.045, z4 = F - 0.06;
  m([0.35, 0.12, 13.5, 0.12, 9.3, 4.0, 0.35, 4.5], z1, AZUL);
  // light blue speckle, deterministic
  for (let i = 0; i < 17; i++) {
    for (let j = 0; j < 6; j++) {
      const x = 0.55 + i * 0.7 + (j % 2) * 0.3;
      const y = 0.35 + j * 0.6 + ((i * 7 + j * 3) % 5) * 0.05;
      const lim = 13.1 - (y + 0.3) * 1.08;
      if (x + 0.4 > lim || y + 0.35 > top(x) - 0.4) continue;
      const s = 0.2 + ((i * 5 + j * 11) % 4) * 0.05;
      m([x, y, x + s, y + 0.06, x + s * 0.9, y + 0.28, x - 0.05, y + 0.22], z2, (i + j) % 3 ? CELESTE : 0x2b5f97);
    }
  }
  // dark lettering "E"
  m([3.9, 0.4, 4.4, 0.4, 4.6, 3.8, 4.1, 3.8], z3, NEGRO);
  m([4.3, 0.4, 7.0, 0.4, 6.9, 0.85, 4.3, 0.85], z3, NEGRO);
  m([4.4, 1.9, 6.7, 1.9, 6.6, 2.3, 4.4, 2.3], z3, NEGRO);
  m([4.5, 3.4, 7.2, 3.4, 7.2, 3.8, 4.5, 3.8], z3, NEGRO);
  // "A"
  m([7.2, 0.3, 7.8, 0.3, 9.5, 3.85, 8.9, 3.85], z3, NEGRO);
  m([12.7, 0.3, 13.4, 0.3, 9.6, 3.85, 9.0, 3.85], z3, NEGRO);
  m([8.1, 1.1, 12.1, 1.1, 11.7, 1.5, 8.3, 1.5], z3, NEGRO);
  m([9.1, 1.65, 10.9, 1.65, 9.65, 2.9, 9.5, 2.9], z4, CELESTE);
  // loose shape at the left end
  m([0.9, 0.5, 1.4, 0.5, 3.1, 3.7, 2.6, 3.7], z3, NEGRO);
  m([2.6, 0.5, 3.1, 0.5, 1.6, 3.5, 1.1, 3.5], z3, 0x24406e);

  // ---------- pale entrance at the right end of the front ----------
  caja(14.0, 16.2, 0, 3.1, F - 0.08, F + 0.02, 'liso', CREMA);
  pano('frente', 14.2, 15.1, 0.05, 2.2, F - 0.1, 'metal', BLANCO);
  pano('frente', 15.12, 16.02, 0.05, 2.2, F - 0.1, 'metal', BLANCO);
  ventana('frente', 14.2, 16.02, 2.28, 2.98, F - 0.08, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 14.35, 14.95, 1.1, 2.05, F - 0.1, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.03});
  ventana('frente', 15.27, 15.87, 1.1, 2.05, F - 0.1, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.03});
  caja(15.0, 15.05, 0.95, 1.2, F - 0.15, F - 0.08, 'metal', 0x555555);

  // ---------- upper front window, left end ----------
  ventana('frente', 0.7, 4.1, 5.0, 6.25, 1.9, {vidrio: VID, marco: BLANCO, nx: 4, ny: 2, grosor: 0.09});
  caja(0.6, 4.2, 4.88, 5.0, 1.78, 1.95, 'concreto', CONC);

  // ---------- right side facade: two windows per floor ----------
  const vder = (a, b, y0, y1, nx) => {
    ventana('der', a, b, y0, y1, 16.4, {vidrio: VID, marco: BLANCO, nx: nx, ny: 2, grosor: 0.09});
    caja(16.35, 16.52, y0 - 0.12, y0, a - 0.1, b + 0.1, 'concreto', CONC);
  };
  vder(3.4, 5.4, 4.3, 5.8, 3);
  vder(7.9, 9.8, 4.3, 5.8, 3);
  vder(4.9, 6.9, 1.0, 2.75, 3);
  ventana('der', 0.6, 1.6, 0.9, 2.7, 16.41, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
  // floor-slab line and downpipe
  caja(16.38, 16.44, 3.25, 3.4, 1.9, 10.9, 'ladrillo', LAD2);
  caja(16.4, 16.5, 0, 6.6, 10.55, 10.65, 'metal', 0x8c8078);

  // ---------- long low rear body ----------
  caja(3.6, 12.6, 0, 2.9, 10.9, 30.4, 'ladrillo', LAD2);
  techo(3.75, 12.45, 10.9, 30.25, 2.92, 'metal', TEJA);
  // pale coping
  caja(12.4, 12.66, 2.9, 3.08, 10.9, 30.45, 'concreto', CONC);
  caja(3.56, 3.8, 2.9, 3.08, 10.9, 30.45, 'concreto', CONC);
  caja(3.8, 12.4, 2.9, 3.08, 30.2, 30.45, 'concreto', CONC);
  // brick piers along the visible right wall
  for (let i = 0; i < 7; i++) {
    const z = 11.2 + i * 3.1;
    caja(12.55, 12.67, 0, 2.9, z, z + 0.3, 'ladrillo', LAD);
  }

  // ---------- inferred back and left openings ----------
  ventana('fondo', 5.0, 6.8, 4.3, 5.7, 10.9, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  ventana('fondo', 9.2, 11.0, 4.3, 5.7, 10.9, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  ventana('fondo', 13.6, 15.4, 4.3, 5.7, 10.9, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  pano('fondo', 13.9, 14.9, 0, 2.15, 10.93, 'metal', BLANCO);
  ventana('fondo', 5.0, 6.8, 1.0, 2.3, 30.4, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 9.2, 11.0, 1.0, 2.3, 30.4, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('izq', 7.0, 8.8, 4.3, 5.7, 3.6, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
}

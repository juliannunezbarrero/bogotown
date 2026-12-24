export const medidas = { ancho: 28.5, fondo: 50.1, alto: 37.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94604c, LAD2 = 0x875443, BANDA = 0x8a5746, OSC = 0x3a302d;
  const VID = 0xb4c4c8, VID2 = 0x74868c, VOSC = 0x46525a, MARCO = 0x2e2b2a;
  const PB = 3.2, H = 2.8, ANT = 1.15;
  const yp = i => PB + H * i;

  // solid slab with a visible underside
  function losa(x0, x1, y0, y1, z0, z1, col) {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', 0x6b4a3e);
  }
  // roof surface and perimeter parapet
  function azotea(x0, x1, z0, z1, y, alto, col) {
    const t = 0.25;
    techo(x0, x1, z0, z1, y + 0.03, 'concreto', 0x8b8780);
    caja(x0, x1, y, y + alto, z0, z0 + t, 'ladrillo', col);
    caja(x0, x1, y, y + alto, z1 - t, z1, 'ladrillo', col);
    caja(x0, x0 + t, y, y + alto, z0 + t, z1 - t, 'ladrillo', col);
    caja(x1 - t, x1, y, y + alto, z0 + t, z1 - t, 'ladrillo', col);
  }

  // ---------- MASSING ----------
  const N = 11, TOP = yp(N);
  caja(9.8, 27.2, 0, TOP + 0.7, 1.2, 22, 'ladrillo', LAD);
  azotea(9.8, 27.2, 1.2, 22, TOP + 0.7, 0.7, LAD);
  const topA = yp(10) + 0.5;
  caja(6.5, 25.5, 0, topA, 22, 30, 'ladrillo', LAD);
  azotea(6.5, 25.5, 22, 30, topA, 0.6, LAD);
  const topL = yp(6) + 0.4;
  caja(1, 14, 0, topL, 27, 49.5, 'ladrillo', LAD);
  azotea(1, 14, 27, 49.5, topL, 0.6, LAD);
  // lift machine room
  caja(14.5, 21.5, TOP + 0.7, 37.4, 11, 18, 'ladrillo', LAD2);
  techo(14.5, 21.5, 11, 18, 37.4, 'concreto', 0x85817a);

  // ---------- FRONT VOLUME: continuous brick bands and glass ----------
  const fx0 = 11.5, fx1 = 28.4, fz1 = 5;
  const gx0 = fx0 + 0.3, gx1 = fx1 - 0.3, gz = 0.3, xm = 20.1;
  caja(gx0, gx1, 0, TOP + 0.1, gz, fz1 - 0.1, 'liso', OSC);
  for (let i = 0; i < N; i++) {
    const y = yp(i), a = y + ANT, b = y + H;
    losa(fx0, fx1, y, a, 0, fz1, BANDA);
    ventana('frente', gx0, xm - 0.3, a, b, gz, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 4, ny: 1});
    ventana('frente', xm + 0.3, gx1, a, b, gz, {vidrio: 0xc3cfd0, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
    pano('frente', xm - 0.08, xm + 0.08, a, b, gz - 0.06, 'metal', 0x6a5148);
    ventana('izq', gz, fz1 - 0.35, a, b, gx0, {vidrio: VID2, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
    ventana('der', gz, fz1 - 0.35, a, b, gx1, {vidrio: VID2, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
    // brick jamb closing the side glazing
    caja(fx0, gx0 + 0.05, a, b, fz1 - 0.35, fz1, 'ladrillo', LAD);
    caja(gx1 - 0.05, fx1, a, b, fz1 - 0.35, fz1, 'ladrillo', LAD);
  }
  losa(fx0, fx1, TOP, TOP + 0.9, 0, fz1, BANDA);
  techo(fx0 + 0.2, fx1 - 0.2, 0.2, fz1, TOP + 0.93, 'concreto', 0x8b8780);

  // Ground floor, front: low brick plinth, glazing and piers
  caja(fx0, fx1, 0, 0.75, 0.05, fz1, 'ladrillo', LAD2);
  for (let k = 0; k < 5; k++) {
    const w = (gx1 - gx0) / 5, a = gx0 + k * w;
    ventana('frente', a + 0.3, a + w - 0.3, 0.75, 2.85, gz, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  }
  for (let k = 0; k <= 5; k++) {
    const c = fx0 + 0.3 + k * (fx1 - fx0 - 0.6) / 5;
    caja(c - 0.3, c + 0.3, 0.75, PB, 0.05, 0.6, 'ladrillo', LAD);
  }
  ventana('izq', 1, 4.3, 0.75, 2.85, gx0, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 1, 4.3, 0.75, 2.85, gx1, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});

  // ---------- TOWER SIDES: small square windows ----------
  for (let i = 0; i < N; i++) {
    const a = yp(i) + 1.15, b = a + 1.15;
    [6.3, 8.3, 11.5].forEach(z => {
      ventana('izq', z, z + 0.95, a, b, 9.8, {vidrio: VOSC, marco: MARCO, grosor: 0.06});
      ventana('der', z, z + 0.95, a, b, 27.2, {vidrio: VOSC, marco: MARCO, grosor: 0.06});
    });
  }

  // ---------- REAR SIDE BAYS OF THE TOWER ----------
  const NB = 10, bz0 = 14, bz1 = 22, TB = yp(NB);
  caja(8.6, 9.9, 0, TB + 0.1, bz0 + 0.25, bz1, 'ladrillo', LAD2);
  caja(27.1, 28.15, 0, TB + 0.1, bz0 + 0.25, bz1, 'ladrillo', LAD2);
  for (let i = 0; i < NB; i++) {
    const y = yp(i), a = y + ANT, b = y + H;
    losa(8.35, 9.85, y, a, bz0, bz1, BANDA);
    losa(27.15, 28.4, y, a, bz0, bz1, BANDA);
    ventana('izq', bz0 + 0.3, bz1 - 0.5, a, b, 8.6, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 4, ny: 1});
    ventana('der', bz0 + 0.3, bz1 - 0.5, a, b, 28.15, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 4, ny: 1});
    ventana('frente', 8.65, 9.65, a, b, bz0 + 0.25, {vidrio: VID2, marco: MARCO, grosor: 0.05});
    ventana('frente', 27.3, 28.1, a, b, bz0 + 0.25, {vidrio: VID2, marco: MARCO, grosor: 0.05});
  }
  losa(8.35, 9.85, TB, TB + 1, bz0, bz1, BANDA);
  losa(27.15, 28.4, TB, TB + 1, bz0, bz1, BANDA);
  ventana('izq', 15, 21, 0.8, 2.8, 8.6, {vidrio: VOSC, marco: MARCO, nx: 4, ny: 1});
  ventana('der', 15, 21, 0.8, 2.8, 28.15, {vidrio: VOSC, marco: MARCO, nx: 4, ny: 1});

  // Entrance on the left, beside the drive
  ventana('izq', 10.6, 12.8, 0.05, 2.5, 9.8, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  losa(8.5, 9.85, 2.65, 2.9, 10.2, 13.2, BANDA);

  // ---------- TOWER BACK ----------
  for (let i = 0; i < NB; i++) {
    const a = yp(i) + 0.95, b = a + 1.45;
    ventana('fondo', 15.5, 18.7, a, b, 30, {vidrio: VID2, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 20.8, 24, a, b, 30, {vidrio: VID2, marco: MARCO, nx: 3, ny: 1});
    if (yp(i) > topL + 0.5) {
      ventana('fondo', 8, 10.5, a, b, 30, {vidrio: VID2, marco: MARCO, nx: 2, ny: 1});
    }
    ventana('der', 25.4, 26.4, a, b, 25.5, {vidrio: VOSC, marco: MARCO});
  }

  // ---------- LOW REAR-LEFT WING: 7 storeys ----------
  for (let i = 0; i < 7; i++) {
    const y = i === 0 ? 0.1 : yp(i - 1);
    const a = y + 0.75, b = y + 2.4;
    // front: wide window with railing and a small one
    ventana('frente', 1.9, 3.75, a, b, 27, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
    baranda('frente', 1.9, 3.75, a, 26.9, {alto: 0.5, color: 0x2a2928, cada: 0.25});
    ventana('frente', 4.8, 5.6, a + 0.35, b, 27, {vidrio: VOSC, marco: MARCO});
    // left side, between the bays
    ventana('izq', 28.2, 29.1, a + 0.35, b, 1, {vidrio: VOSC, marco: MARCO});
    ventana('izq', 37.8, 38.9, a + 0.35, b, 1, {vidrio: VOSC, marco: MARCO});
    ventana('izq', 47.3, 48.3, a + 0.35, b, 1, {vidrio: VOSC, marco: MARCO});
    // back and inner side
    ventana('fondo', 2.5, 5.7, a, b, 49.5, {vidrio: VID2, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 8.8, 12, a, b, 49.5, {vidrio: VID2, marco: MARCO, nx: 3, ny: 1});
    [33, 38.5, 44].forEach(z => {
      ventana('der', z, z + 2, a, b, 14, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
    });
  }
  [[30, 36.6], [40, 46.4]].forEach(([z0, z1]) => {
    caja(0.35, 1.1, 0, topL - 0.4, z0 + 0.2, z1 - 0.2, 'ladrillo', LAD2);
    for (let i = 0; i < 7; i++) {
      const y = i === 0 ? 0 : yp(i - 1);
      const b = i === 0 ? PB : y + H;
      const a = y + ANT;
      losa(0.1, 1.05, y, a, z0, z1, BANDA);
      if (i < 6 || b < topL + 0.7) {
        ventana('izq', z0 + 0.3, z1 - 0.3, a, Math.min(b, topL - 0.4), 0.35, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 3, ny: 1});
      }
    }
    losa(0.1, 1.05, topL - 0.4, topL + 0.6, z0, z1, BANDA);
  });
}

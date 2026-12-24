export const medidas = { ancho: 40.2, fondo: 10.8, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x8f563e, BR3 = 0xb67856;
  const TEJA = 0x85594a, CON = 0xa9a196, VID = 0x35424a, MAR = 0x2e2f30;
  const H = 2.7;
  const op = (nx, ny) => ({vidrio: VID, marco: MAR, nx: nx || 2, ny: ny || 1, saliente: 0.06});

  // window with concrete sill and brick lintel
  function vent(cara, a0, a1, y0, y1, p, nx){
    ventana(cara, a0, a1, y0, y1, p, op(nx));
    if (cara === 'frente') {
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, p - 0.1, p + 0.05, 'concreto', CON);
      caja(a0 - 0.1, a1 + 0.1, y1, y1 + 0.2, p - 0.04, p + 0.05, 'ladrillo', BR2);
    } else if (cara === 'fondo') {
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, p - 0.05, p + 0.1, 'concreto', CON);
    }
  }

  // gable wall facing front/back, narrow flat top
  function hastial(x0, x1, y0, y1, z, color){
    const m = (x0 + x1) / 2;
    cuad([x0, y0, z], [x1, y0, z], [m + 0.3, y1, z], [m - 0.3, y1, z], 'ladrillo', color);
  }
  // gabled roof with its ridge running front to back
  function dosAguas(x0, x1, y0, y1, z0, z1){
    const m = (x0 + x1) / 2;
    cuad([x0, y0, z0], [m - 0.3, y1, z0], [m - 0.3, y1, z1], [x0, y0, z1], 'liso', TEJA);
    cuad([m + 0.3, y1, z0], [x1, y0, z0], [x1, y0, z1], [m + 0.3, y1, z1], 'liso', TEJA);
    techo(m - 0.3, m + 0.3, z0, z1, y1, 'liso', TEJA);
  }
  // sloped coping following the front gable edge
  function remate(x0, x1, y0, y1, z){
    const m = (x0 + x1) / 2, t = 0.28;
    cuad([x0, y0 - t, z], [x0, y0, z], [m - 0.3, y1, z], [m - 0.3, y1 - t, z], 'ladrillo', BR2);
    cuad([x1, y0 - t, z], [x1, y0, z], [m + 0.3, y1, z], [m + 0.3, y1 - t, z], 'ladrillo', BR2);
    cuad([m - 0.3, y1 - t, z], [m + 0.3, y1 - t, z], [m + 0.3, y1, z], [m - 0.3, y1, z], 'ladrillo', BR2);
  }

  // ---------- LEFT BLOCK: five storeys, gable to the street ----------
  const L0 = 0.15, L1 = 13, LZ0 = 0.15, LZ1 = 10.6, LE = 13.9, LP = 16.5;
  caja(L0, L1, 0, LE, LZ0, LZ1, 'ladrillo', BR);
  hastial(L0, L1, LE, LP, LZ0, BR);
  hastial(L0, L1, LE, LP, LZ1, BR);
  dosAguas(L0, L1, LE, LP, LZ0, LZ1);
  remate(L0, L1, LE, LP, LZ0 - 0.03);
  remate(L0, L1, LE, LP, LZ1 + 0.03);
  caja(L0 - 0.03, L1 + 0.03, 0, 0.45, LZ0 - 0.04, LZ1 + 0.04, 'concreto', 0x8d867c);

  for (let f = 0; f < 5; f++) {
    const y = f * H + 0.3;
    vent('frente', 1.3, 3.9, y + 0.95, y + 2.25, LZ0, 3);
    vent('frente', 5.7, 7.45, y + 0.95, y + 2.25, LZ0, 2);
    vent('frente', 9.25, 11.85, y + 0.95, y + 2.25, LZ0, 3);
    vent('fondo', 1.5, 3.7, y + 0.95, y + 2.25, LZ1, 2);
    vent('fondo', 6.0, 7.1, y + 1.25, y + 2.25, LZ1, 1);
    vent('fondo', 9.4, 11.6, y + 0.95, y + 2.25, LZ1, 2);
    ventana('izq', 2.6, 4.2, y + 0.95, y + 2.25, L0, op(2));
    ventana('izq', 6.8, 8.4, y + 0.95, y + 2.25, L0, op(2));
    if (f > 0) caja(L0 - 0.03, L1 + 0.03, y - 0.1, y + 0.08, LZ0 - 0.04, LZ1 + 0.04, 'ladrillo', BR2);
  }
  // fifth-floor side windows above the lower wing
  // attic vent in the gable
  caja(6.1, 7.05, 14.6, 15.3, LZ0 - 0.05, LZ0 + 0.05, 'metal', 0x4a4643);

  // ---------- MAIN WING: four storeys, ridge parallel to the street ----------
  const M0 = 13, M1 = 40.0, MZ0 = 1.3, MZ1 = 10.0, ME = 11.2, MP = 13.0;
  const mz = (MZ0 + MZ1) / 2;
  caja(M0, M1, 0, ME, MZ0, MZ1, 'ladrillo', BR);
  caja(M0, M1 + 0.03, 0, 0.45, MZ0 - 0.04, MZ1 + 0.04, 'concreto', 0x8d867c);
  inclinado(M0, M1, ME, MZ0, MP, mz - 0.15, 'liso', TEJA);
  inclinado(M0, M1, MP, mz + 0.15, ME, MZ1, 'liso', TEJA);
  techo(M0, M1, mz - 0.15, mz + 0.15, MP, 'liso', TEJA);
  cuad([M1, ME, MZ0], [M1, ME, MZ1], [M1, MP, mz + 0.15], [M1, MP, mz - 0.15], 'ladrillo', BR);
  // eaves
  caja(M0, M1 + 0.05, ME - 0.25, ME, MZ0 - 0.15, MZ0 + 0.05, 'ladrillo', BR2);
  caja(M0, M1 + 0.05, ME - 0.25, ME, MZ1 - 0.05, MZ1 + 0.15, 'ladrillo', BR2);

  // projecting stair tower
  const T0 = 24.4, T1 = 27.6, TZ = 0.5, TH = 13.2;
  caja(T0, T1, 0, TH, TZ, 5.0, 'ladrillo', BR3);
  caja(T0 - 0.08, T1 + 0.08, TH, TH + 0.2, TZ - 0.08, 5.08, 'concreto', CON);

  // projecting gabled bay at the right end
  const B0 = 34.2, B1 = 40.0, BZ = 0.3, BP = 12.9;
  caja(B0, B1, 0, ME, BZ, MZ0 + 0.1, 'ladrillo', BR);
  hastial(B0, B1, ME, BP, BZ, BR);
  dosAguas(B0, B1, ME, BP, BZ, mz);
  remate(B0, B1, ME, BP, BZ - 0.03);
  caja(B0 - 0.03, B1 + 0.03, 0, 0.45, BZ - 0.04, MZ0, 'concreto', 0x8d867c);

  const vanos = [[13.9, 16.1], [17.3, 19.5], [20.9, 23.1], [28.4, 30.4], [31.4, 33.4]];
  const atras = [[14.2, 16.2], [17.8, 19.0], [20.8, 22.8], [24.9, 27.1], [29.0, 31.0], [32.7, 33.9], [35.9, 37.9]];
  for (let f = 0; f < 4; f++) {
    const y = f * H + 0.2;
    for (const v of vanos) vent('frente', v[0], v[1], y + 0.95, y + 2.25, MZ0, 2);
    vent('frente', 35.6, 38.6, y + 0.95, y + 2.25, BZ, 3);
    for (const v of atras) vent('fondo', v[0], v[1], y + 0.95, y + 2.25, MZ1, 2);
    ventana('der', 3.0, 4.4, y + 0.95, y + 2.25, M1, op(2));
    ventana('der', 6.9, 8.3, y + 0.95, y + 2.25, M1, op(2));
    if (f > 0) {
      caja(M0, T0, y - 0.1, y + 0.08, MZ0 - 0.04, MZ0 + 0.05, 'ladrillo', BR2);
      caja(T1, B0, y - 0.1, y + 0.08, MZ0 - 0.04, MZ0 + 0.05, 'ladrillo', BR2);
      caja(B0 - 0.03, B1 + 0.03, y - 0.1, y + 0.08, BZ - 0.04, MZ0, 'ladrillo', BR2);
      caja(M0, M1, y - 0.1, y + 0.08, MZ1 - 0.05, MZ1 + 0.04, 'ladrillo', BR2);
      // stair landing windows
      vent('frente', 25.2, 26.8, y + 0.4, y + 1.9, TZ, 2);
    }
  }
  vent('frente', 25.2, 26.8, 11.4, 12.5, TZ, 2);

  // entrance at the base of the tower
  ventana('frente', 25.0, 27.0, 0.08, 2.3, TZ, {vidrio: 0x2b353b, marco: 0x3a3632, nx: 2, ny: 1, grosor: 0.09});
  caja(24.5, 27.5, 2.42, 2.58, -0.5, TZ + 0.05, 'concreto', CON);
  caja(24.6, 27.4, 0, 0.08, -0.2, TZ + 0.05, 'concreto', CON);

  // downpipes
  for (const x of [13.35, 24.1, 27.85]) {
    caja(x - 0.05, x + 0.05, 0, ME - 0.2, MZ0 - 0.1, MZ0 + 0.02, 'metal', 0x6b5145);
  }

  // chimneys / vents on the main roof
  for (const x of [18.4, 31.0]) {
    caja(x, x + 0.9, ME, 13.7, 6.6, 7.4, 'ladrillo', BR2);
    caja(x - 0.06, x + 0.96, 13.7, 13.82, 6.54, 7.46, 'concreto', CON);
  }
}

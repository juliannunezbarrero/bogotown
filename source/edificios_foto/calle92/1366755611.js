export const medidas = { ancho: 19.6, fondo: 27.4, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694a, LAD2 = 0x8f553b, CON = 0x8d998c, CON2 = 0x7d8579, RIB = 0x77776a;
  const VID = 0x2b3233, MAR = 0x2a2521, GRIS = 0x77756f, VERDE = 0x4a6733, NEGRO = 0x1b1a19;
  const Y0 = 4.8, H = 2.7, B = 1.2;

  // ---------- main volumes ----------
  caja(2.9, 7.4, 0, 14.1, 2.1, 17, 'ladrillo', LAD);
  caja(2.9, 7.4, 14.1, 16.5, 3.4, 17, 'ladrillo', LAD);
  caja(2.9, 3.15, 14.1, 16.5, 2.1, 3.4, 'ladrillo', LAD);
  caja(7.4, 16.4, 4.6, 16.6, 2.1, 17, 'ladrillo', LAD);
  caja(7.4, 12.9, 0, 4.6, 2.1, 17, 'ladrillo', LAD);
  caja(12.9, 14.9, 0, 4.6, 3.2, 17, 'ladrillo', LAD2);
  caja(14.9, 16.4, 0, 4.6, 2.1, 17, 'ladrillo', LAD);
  // rear volume
  caja(2.0, 15.5, 0, 15.6, 17, 27, 'ladrillo', LAD);
  // low side wings with terraces
  caja(0, 2.9, 0, 4.9, 2.1, 27, 'ladrillo', LAD);
  caja(16.4, 19.6, 0, 5.1, 2.6, 27, 'ladrillo', LAD);
  techo(0.05, 2.85, 2.2, 16.9, 4.92, 'concreto', GRIS);
  techo(16.45, 19.55, 2.7, 26.9, 5.12, 'concreto', GRIS);
  baranda('frente', 0, 2.9, 4.9, 2.2, {alto: 1.7, color: NEGRO, cada: 0.16});
  baranda('frente', 16.4, 19.6, 5.1, 2.7, {alto: 1.7, color: NEGRO, cada: 0.16});
  caja(0, 2.9, 4.78, 4.9, 2.02, 2.1, 'ladrillo', LAD2);
  caja(16.4, 19.6, 4.95, 5.1, 2.52, 2.6, 'ladrillo', LAD2);

  // ---------- roofs ----------
  techo(3.0, 7.4, 3.5, 16.9, 16.52, 'concreto', GRIS);
  techo(7.4, 16.3, 2.2, 16.9, 16.62, 'concreto', GRIS);
  techo(2.1, 15.4, 17.1, 26.9, 15.62, 'concreto', GRIS);
  caja(2.9, 3.1, 16.5, 16.8, 3.4, 17, 'ladrillo', LAD);
  caja(16.2, 16.4, 16.6, 16.9, 2.1, 17, 'ladrillo', LAD);
  caja(12.9, 16.2, 16.6, 16.9, 2.1, 2.3, 'ladrillo', LAD);
  caja(2.9, 16.4, 16.5, 16.8, 16.8, 17, 'ladrillo', LAD);
  caja(9.2, 12.6, 16.6, 17.6, 8, 12, 'ladrillo', LAD2);

  // ---------- left concrete bay (3 floors + set back terrace floor) ----------
  for (let k = 0; k < 4; k++) {
    const y = Y0 + k * H;
    caja(2.9, 7.4, y, y + B, 1.3, 2.1, 'concreto', CON);
    if (k < 3) {
      caja(3.05, 7.4, y + B, y + H, 1.5, 2.1, 'liso', MAR);
      ventana('frente', 3.05, 6.75, y + B, y + H, 1.48, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      ventana('frente', 6.75, 7.38, y + B, y + H, 1.48, {vidrio: VID, marco: MAR});
      ventana('izq', 1.52, 2.08, y + B, y + H, 3.03, {vidrio: VID, marco: MAR});
    }
  }
  baranda('frente', 2.95, 7.4, 14.1, 1.4, {alto: 0.5, color: MAR, vidrio: 0x8c9a9b});
  baranda('izq', 1.4, 2.1, 14.1, 2.98, {alto: 0.5, color: MAR, vidrio: 0x8c9a9b});
  caja(3.15, 7.4, 15.45, 16.5, 3.25, 3.4, 'concreto', CON);
  ventana('frente', 3.2, 7.35, 14.15, 15.45, 3.38, {vidrio: 0x5d6a6d, marco: MAR, nx: 5, ny: 1});

  // ---------- projecting brick pier with corbelled foot ----------
  caja(7.4, 8.7, Y0, 17.4, 0, 5, 'ladrillo', LAD);
  for (let i = 0; i < 12; i++) {
    const y = Y0 - 0.15 * (i + 1), z = 0.15 * (i + 1);
    caja(7.4, 8.7, y, y + 0.15, z, 2.1, 'ladrillo', i % 2 ? LAD : LAD2);
    caja(12.5, 12.9, y, y + 0.15, 0.2 + z * 0.95, 2.1, 'ladrillo', i % 2 ? LAD : LAD2);
  }

  // ---------- right concrete bay (4 floors) ----------
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * H;
    caja(8.7, 12.9, y, y + B, 0.2, 2.1, 'concreto', CON);
    if (k < 4) {
      caja(8.7, 12.75, y + B, y + H, 0.4, 2.1, 'liso', MAR);
      ventana('frente', 8.72, 9.12, y + B, y + H, 0.38, {vidrio: VID, marco: MAR});
      ventana('frente', 9.12, 12.75, y + B, y + H, 0.38, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      ventana('der', 0.42, 2.05, y + B, y + H, 12.77, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
  }
  techo(8.7, 12.85, 0.25, 2.1, 16.82, 'concreto', GRIS);

  // ---------- right brick section ----------
  const vd = [[6.0, 7.2], [8.7, 10.15], [11.4, 12.85]];
  let base = 4.6;
  for (let k = 0; k < 3; k++) {
    caja(12.9, 16.05, base, vd[k][0], 1.75, 2.1, 'ladrillo', LAD);
    caja(12.9, 16.05, vd[k][0] - 0.1, vd[k][0], 1.71, 1.75, 'ladrillo', LAD2);
    caja(12.9, 16.0, vd[k][0], vd[k][1], 1.95, 2.1, 'liso', MAR);
    ventana('frente', 12.95, 13.3, vd[k][0], vd[k][1], 1.93, {vidrio: VID, marco: MAR});
    ventana('frente', 13.3, 15.98, vd[k][0], vd[k][1], 1.93, {vidrio: VID, marco: MAR, nx: k === 0 ? 2 : 1, ny: 1});
    ventana('der', 1.96, 2.1, vd[k][0], vd[k][1], 16.02, {vidrio: VID, marco: MAR, grosor: 0.03, saliente: 0.03});
    base = vd[k][1];
  }
  caja(12.9, 16.05, base, 14.1, 1.75, 2.1, 'ladrillo', LAD);
  caja(12.9, 16.05, 14.0, 14.1, 1.71, 1.75, 'ladrillo', LAD2);
  ventana('frente', 13.2, 15.9, 14.1, 15.3, 2.08, {vidrio: 0x59666a, marco: MAR, nx: 2, ny: 1});

  // ---------- ground floor ----------
  ventana('frente', 4.6, 7.3, 3.0, 4.6, 2.08, {vidrio: 0x221c1f, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 8.75, 12.45, 3.1, 4.72, 2.08, {vidrio: 0x1f2222, marco: MAR, nx: 3, ny: 1});
  // garage door
  pano('frente', 8.8, 11.9, 0, 2.2, 2.06, 'metal', 0x3a3632);
  for (let i = 0; i < 9; i++) caja(8.8, 11.9, 0.12 + i * 0.24, 0.17 + i * 0.24, 2.0, 2.1, 'metal', 0x292623);
  caja(8.7, 12.0, 2.2, 2.4, 1.95, 2.1, 'concreto', CON2);

  // recessed entrance
  caja(12.9, 14.9, 0, 2.0, 1.9, 3.2, 'ladrillo', LAD2);
  caja(12.9, 16.05, 4.5, 4.6, 1.75, 3.2, 'concreto', CON);
  ventana('frente', 12.95, 14.85, 2.0, 4.5, 3.17, {vidrio: 0x1d1a18, marco: NEGRO, nx: 4, ny: 1});
  caja(13.85, 13.9, 2.7, 3.6, 3.05, 3.2, 'metal', 0x8a7a55);
  aviso('frente', 13.05, 15.0, 4.95, 5.5, 1.73, 'DelTona', {fondo: LAD, tinta: NEGRO});
  aviso('frente', 15.2, 15.95, 4.1, 4.4, 2.07, '8-23', {fondo: LAD, tinta: NEGRO});

  // right wing: white slatted window
  ventana('frente', 16.7, 19.1, 2.9, 4.2, 2.58, {vidrio: 0x9aa3a5, marco: NEGRO, nx: 1, ny: 3});

  // ---------- entrance stairs ----------
  const N = 12, zs = -1.45, dz = 3.35 / N, dy = 2.0 / N;
  for (let i = 0; i < N; i++) {
    caja(13.0, 15.0, i * dy, (i + 1) * dy, zs + i * dz, 1.95, 'ladrillo', i % 2 ? 0x9b7c66 : 0x92735e);
    caja(13.0, 15.0, (i + 1) * dy - 0.04, (i + 1) * dy + 0.005, zs + i * dz - 0.03, zs + i * dz + 0.02, 'ladrillo', 0x66503f);
  }
  // sloping ribbed flank walls
  const alt = z => 0.95 + (z - zs) * (1.85 / 3.45);
  const flanco = (x0, x1, verde) => {
    const z1 = 2.0, a = alt(zs), b = alt(z1);
    cuad([x0, 0, zs], [x0, 0, z1], [x0, b, z1], [x0, a, zs], 'concreto', RIB);
    cuad([x1, 0, zs], [x1, 0, z1], [x1, b, z1], [x1, a, zs], 'concreto', RIB);
    pano('frente', x0, x1, 0, a, zs, 'concreto', RIB);
    pano('fondo', x0, x1, 0, b, z1, 'concreto', RIB);
    inclinado(x0, x1, a, zs, b, z1, verde ? 'liso' : 'concreto', verde ? VERDE : RIB);
    for (let z = zs + 0.05; z < z1 - 0.1; z += 0.2) {
      caja(x0 - 0.05, x0 + 0.02, 0, alt(z) + 0.03, z, z + 0.09, 'concreto', 0x8b8b7c);
      caja(x1 - 0.02, x1 + 0.03, 0, alt(z) + 0.03, z, z + 0.09, 'concreto', 0x8b8b7c);
    }
    for (let x = x0 + 0.03; x < x1 - 0.05; x += 0.2)
      caja(x, x + 0.09, 0, a, zs - 0.04, zs + 0.02, 'concreto', 0x8b8b7c);
  };
  flanco(12.1, 12.95, true);
  flanco(15.05, 15.4, false);

  // ribbed concrete planters at the base
  caja(15.4, 19.6, 0, 1.25, -1.35, 2.6, 'concreto', RIB);
  techo(15.5, 19.5, -1.2, 2.1, 1.27, 'liso', VERDE);
  caja(16.0, 19.4, 1.25, 1.85, 0.3, 1.1, 'liso', 0x40592c);
  for (let x = 15.45; x < 19.5; x += 0.2) caja(x, x + 0.09, 0, 1.28, -1.41, -1.35, 'concreto', 0x8b8b7c);
  caja(0, 8.3, 0, 0.75, -1.35, 2.1, 'concreto', RIB);
  techo(0.1, 8.2, -1.2, 2.0, 0.77, 'liso', 0x5c7a3a);
  for (let x = 0.04; x < 8.2; x += 0.2) caja(x, x + 0.09, 0, 0.78, -1.41, -1.35, 'concreto', 0x8b8b7c);

  // ---------- sides and back ----------
  for (let k = 0; k < 4; k++) {
    const y = Y0 + k * H + 1.15, t = y + 1.3;
    // left side: narrow window, then a wide three-pane one
    ventana('izq', 7.4, 8.2, y, t, 2.88, {vidrio: 0x4a5557, marco: MAR});
    ventana('izq', 9.6, 13.2, y, t, 2.88, {vidrio: 0x4a5557, marco: MAR, nx: 3, ny: 1});
    ventana('izq', 14.6, 15.4, y, t, 2.88, {vidrio: 0x4a5557, marco: MAR});
    // right side
    ventana('der', 7.0, 7.9, y, t, 16.42, {vidrio: 0x4a5557, marco: MAR});
    ventana('der', 10.0, 12.8, y, t, 16.42, {vidrio: 0x4a5557, marco: MAR, nx: 2, ny: 1});
    // rear volume
    const u = Math.min(t, 15.3);
    ventana('izq', 19.5, 22.0, y, u, 1.98, {vidrio: 0x4a5557, marco: MAR, nx: 2, ny: 1});
    ventana('der', 19.5, 22.0, y, u, 15.52, {vidrio: 0x4a5557, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 3.0, 6.8, y, u, 27.02, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
    ventana('fondo', 8.1, 9.3, y, u, 27.02, {vidrio: VID, marco: MAR});
    ventana('fondo', 10.7, 14.5, y, u, 27.02, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  }
  ventana('fondo', 3.0, 6.8, 1.4, 3.4, 27.02, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  ventana('fondo', 10.7, 14.5, 1.4, 3.4, 27.02, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  pano('fondo', 8.2, 9.2, 0, 2.2, 27.02, 'metal', 0x3a3632);
}

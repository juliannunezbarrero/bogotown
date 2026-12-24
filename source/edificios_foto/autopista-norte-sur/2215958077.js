export const medidas = { ancho: 13.9, fondo: 33.5, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const R = 13.7, F = 33.5;
  const GRIS = 0x85857f, GRISOSC = 0x6b6b67, REMATE = 0x9a9a94;
  const AZUL = 0x2456b8, AZULCLARO = 0x3f7fd2, REJA = 0x1f3f9c, NAVY = 0x26356f;
  const BLANCO = 0xd6d7d3, ZOCALO = 0x6d788c, TEAL = 0x2f7f7c, OSCURO = 0x2a3038;
  const H = 5.3, YB = 3.45, YF = 3.7;

  // ---------- floor slab ----------
  caja(0, R, 0, 0.06, 0, F, 'concreto', 0x8d8d88);

  // ---------- party wall (left) and back wall ----------
  caja(0, 0.2, 0, H, 0, 1.5, 'concreto', 0x9b9b95);
  caja(0, 0.2, 0, 6.1, 1.5, F, 'concreto', 0x9b9b95);
  caja(0.2, R, 0, H, F - 0.2, F, 'concreto', 0x9b9b95);

  // ---------- enclosed inner volumes, behind the open hall ----------
  caja(0.2, 7.5, 0, 3.6, 10, F - 0.2, 'liso', BLANCO);
  caja(7.5, R - 0.1, 0, 3.6, 28.5, F - 0.2, 'liso', BLANCO);
  pano('frente', 0.2, 7.5, 0.06, 1.1, 9.98, 'liso', ZOCALO);
  pano('der', 10, 28.5, 0.06, 1.1, 7.52, 'liso', ZOCALO);
  pano('frente', 7.5, R - 0.1, 0.06, 1.1, 28.48, 'liso', ZOCALO);
  pano('der', 0.2, 10, 0.06, 1.1, 0.22, 'liso', ZOCALO);
  pano('der', 0.2, 10, 1.1, 3.5, 0.22, 'liso', BLANCO);
  ventana('frente', 0.8, 2.6, 1.9, 2.9, 9.98, {vidrio: 0x2b3440, marco: 0x444a55, nx: 2});
  ventana('frente', 3.9, 6.8, 1.3, 2.5, 9.98, {vidrio: 0x3a4a62, marco: NAVY, nx: 3});
  pano('frente', 2.8, 3.7, 0.06, 2.2, 9.96, 'liso', OSCURO);
  for (let i = 0; i < 5; i++) {
    const z = 10.8 + i * 3.5;
    pano('der', z, z + 0.95, 0.06, 2.2, 7.54, 'liso', OSCURO);
    ventana('der', z + 1.4, z + 2.9, 1.25, 2.4, 7.52, {vidrio: 0x34404e, marco: 0x59606c, nx: 2});
  }

  // ---------- roof slab and ceiling ----------
  caja(0.2, R - 0.25, 3.55, 4.6, 0.25, F - 0.2, 'liso', 0x8f908c);
  cuad([0.2, 3.5, 0.1], [R - 0.1, 3.5, 0.1], [R - 0.1, 3.5, F - 0.2], [0.2, 3.5, F - 0.2], 'metal', 0xa9aaa6);
  for (let i = 0; i < 9; i++) {
    const z = 2.5 + i * 3;
    caja(z < 10 ? 0.2 : 7.5, R - 0.15, 3.3, 3.5, z, z + 0.1, 'metal', 0x5f646c);
  }

  // ---------- fascia / parapet ----------
  caja(0, R, YF, H, 0, 0.25, 'liso', GRIS);
  caja(R - 0.25, R, YF, H, 0.25, F, 'liso', GRIS);
  caja(0, R + 0.03, H - 0.06, H, -0.03, 0.27, 'metal', REMATE);
  caja(R - 0.27, R + 0.03, H - 0.06, H, 0.27, F, 'metal', REMATE);
  // blue band
  caja(0, R + 0.06, YB, YF, -0.06, 0.25, 'liso', AZULCLARO);
  caja(R - 0.25, R + 0.06, YB, YF, 0.25, F, 'liso', AZULCLARO);
  // panel joints
  pano('frente', 0, R, 4.5, 4.52, -0.008, 'liso', GRISOSC);
  pano('der', 0, F, 4.5, 4.52, R + 0.008, 'liso', GRISOSC);
  for (let i = 1; i < 5; i++) {
    const x = i * R / 5;
    pano('frente', x, x + 0.02, YF, H - 0.06, -0.008, 'liso', GRISOSC);
  }
  for (let i = 1; i < 12; i++) {
    const z = i * F / 12;
    pano('der', z, z + 0.02, YF, H - 0.06, R + 0.008, 'liso', GRISOSC);
  }

  // ---------- single-pitch sheet roof, high along the party wall ----------
  const xr = R - 0.3;
  cuad([0.15, 6.05, 1.5], [xr, 4.75, 1.5], [xr, 4.75, F - 0.1], [0.15, 6.05, F - 0.1], 'metal', 0xb3b2aa);
  cuad([0.15, 4.55, 1.5], [xr, 4.55, 1.5], [xr, 4.75, 1.5], [0.15, 6.05, 1.5], 'metal', 0x9c9b94);
  cuad([0.15, 4.55, F - 0.1], [xr, 4.55, F - 0.1], [xr, 4.75, F - 0.1], [0.15, 6.05, F - 0.1], 'metal', 0x9c9b94);
  for (let i = 1; i < 16; i++) {
    const z = 1.5 + i * 2;
    cuad([0.15, 6.07, z], [xr, 4.77, z], [xr, 4.77, z + 0.06], [0.15, 6.07, z + 0.06], 'metal', 0x92918a);
  }

  // ---------- main facade: posts and vehicle opening ----------
  const postesF = [3.8, 6.2, 8.6, 11.3];
  caja(0.2, 0.36, 0, YB, 0, 0.16, 'metal', AZUL);
  for (const x of postesF) caja(x - 0.07, x + 0.07, 0, YB, 0, 0.14, 'metal', AZUL);
  caja(R - 0.16, R, 0, YB, 0, 0.16, 'metal', AZUL);

  // dark glazing recessed behind the bars
  caja(3.8, 11.3, 0.06, 3.52, 0.38, 0.43, 'vidrio', 0x2b3440);
  for (let i = 0; i < 3; i++) {
    ventana('frente', postesF[i] + 0.02, postesF[i + 1] - 0.02, 0.06, YB, 0.38,
      {vidrio: 0x2b3440, marco: REJA, nx: 2, ny: 2});
  }

  // front bars
  caja(3.8, R, 0, 0.12, 0.02, 0.14, 'liso', AZULCLARO);
  for (const y of [1.15, 2.3, 3.35]) caja(3.8, R, y, y + 0.05, 0.03, 0.09, 'metal', REJA);
  for (let x = 3.95; x < R - 0.18; x += 0.14) {
    caja(x, x + 0.025, 0.1, YB, 0.045, 0.07, 'metal', REJA);
  }

  // ---------- right side: posts and bars ----------
  const postesD = [3, 6, 8.2, 10.5, 13.1, 15.5, 17, 19, 21, 24.4, 28.5];
  for (const z of postesD) caja(R - 0.14, R, 0, YB, z - 0.07, z + 0.07, 'metal', AZUL);
  caja(R - 0.16, R, 0, YB, F - 0.36, F - 0.2, 'metal', AZUL);
  caja(R - 0.15, R - 0.01, 0, 0.14, 0.16, 28.5, 'liso', AZULCLARO);
  for (const y of [1.15, 2.3, 3.35]) caja(R - 0.09, R - 0.03, y, y + 0.05, 0.16, 28.5, 'metal', REJA);
  for (let z = 0.3; z < 28.4; z += 0.15) {
    caja(R - 0.07, R - 0.045, 0.1, YB, z, z + 0.025, 'metal', REJA);
  }

  // rear bay: closed blue sheet gate
  caja(R - 0.12, R - 0.04, 0.06, YB, 28.57, F - 0.36, 'metal', AZUL);
  for (let i = 1; i < 9; i++) {
    const z = 28.57 + i * 0.5;
    caja(R - 0.05, R - 0.015, 0.1, 3.4, z, z + 0.05, 'metal', REJA);
  }

  // ---------- main facade signs ----------
  aviso('frente', 3.9, 7.4, 4.4, 5.18, -0.025, 'COLSER', {fondo: GRIS, tinta: 0x2230b0});
  aviso('frente', 7.4, 9.75, 4.4, 5.18, -0.025, 'AUTO', {fondo: GRIS, tinta: 0xf2f2f2});
  aviso('frente', 5.1, 8.8, 3.92, 4.32, -0.025, 'AVALÚO / PERITAJE', {fondo: GRIS, tinta: 0xf2f2f2});

  // ---------- right side signs ----------
  aviso('der', 1.4, 6.6, 3.85, 5.15, R + 0.025, 'COLSER', {fondo: GRIS, tinta: 0x2230b0});
  aviso('der', 6.6, 10.2, 3.85, 5.15, R + 0.025, 'AUTO', {fondo: GRIS, tinta: 0xf2f2f2});
  aviso('der', 10.6, 16.3, 4.0, 4.65, R + 0.025, 'AVALÚO / PERITAJE', {fondo: GRIS, tinta: 0xf2f2f2});
  aviso('der', 27.6, 31.6, 4.55, 4.9, R + 0.025, 'PRUEBA DE MOTOR', {fondo: GRIS, tinta: 0xd8d8d4});

  // ---------- teal banner tied to the bars ----------
  caja(5.2, 11.6, 1.52, 2.62, -0.04, 0.05, 'liso', TEAL);
  aviso('frente', 5.3, 8.1, 1.7, 2.45, -0.055, 'COLSERAUTO', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 8.1, 11.4, 2.17, 2.55, -0.055, 'ESTAMOS OPERANDO', {fondo: TEAL, tinta: 0xe8f0ea});
  aviso('frente', 8.4, 11.1, 1.58, 2.15, -0.055, 'ABIERTO', {fondo: TEAL, tinta: 0xe3e59a});

  // ---------- SALIDA / VEHICULAR totems flanking the vehicle opening ----------
  const vertical = (cara, a0, a1, y0, y1, p, palabra) => {
    const n = palabra.length, h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      aviso(cara, a0, a1, y1 - (i + 1) * h, y1 - i * h, p, palabra[i], {fondo: NAVY, tinta: 0xffffff});
    }
  };
  caja(0.05, 0.5, 0.4, 2.15, -0.42, 0.02, 'liso', NAVY);
  vertical('frente', 0.12, 0.43, 0.5, 2.05, -0.435, 'SALIDA');
  vertical('der', -0.36, -0.06, 0.5, 2.05, 0.515, 'VEHICULAR');
  caja(3.6, 4.05, 0.4, 2.15, -0.42, 0.02, 'liso', NAVY);
  vertical('frente', 3.67, 3.98, 0.5, 2.05, -0.435, 'SALIDA');
  vertical('izq', -0.36, -0.06, 0.5, 2.05, 3.585, 'VEHICULAR');
}

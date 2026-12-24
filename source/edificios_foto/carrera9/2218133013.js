export const medidas = { ancho: 29.3, fondo: 26.4, alto: 22 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a6f57, BR2 = 0x8a614c, GRIS = 0x9b9d99, OSC = 0x55524d;
  const MARCO = 0x24382f, TEAL = 0x3f7f7b, TUBO = 0x5a2f2a;
  const CORT = 0xb9c2bf, VID = 0x4a5960, VID2 = 0x8a989b;
  const Y0 = 2.0, ROOF = 18.0, PAR = 18.8, ZB = 26.2, XL = 0.8, XR = 28.8;
  const N = 6, SILL = 3.1, PISO = 2.6, HV = 1.45;
  const sill = j => SILL + j * PISO;
  const tono = k => [CORT, VID2, CORT, VID, VID2][k % 5];

  // ---------- main volumes: [x0, x1, wall z, front brick z]
  const A = [XL, 6.7, 2.1, 1.9];
  const M = [6.7, 16.7, 2.6, 2.6];
  const B = [16.7, 22.5, 3.2, 3.0];
  const S = [[22.5, 24.5, 4.9, 4.9], [24.5, 26.7, 7.1, 7.1], [26.7, XR, 9.3, 9.3]];
  const todos = [A, M, B].concat(S);

  for (const v of [A, M, B]) {
    caja(v[0], v[1], Y0, ROOF, v[2], ZB, 'ladrillo', BR);
    caja(v[0], v[1], 0, Y0, v[2] + 1.3, ZB, 'concreto', OSC);
    cuad([v[0], Y0, v[3]], [v[1], Y0, v[3]], [v[1], Y0, v[2] + 1.3], [v[0], Y0, v[2] + 1.3], 'concreto', 0x77736c);
  }
  for (const v of S) caja(v[0], v[1], 0, ROOF, v[2], ZB, 'ladrillo', BR);

  // brick side and back walls continue to the ground
  caja(XL, 1.3, 0, Y0, 1.9, 3.5, 'ladrillo', BR);
  pano('izq', 3.4, ZB, 0, Y0, XL - 0.02, 'ladrillo', BR);
  pano('fondo', XL, 22.5, 0, Y0, ZB + 0.02, 'ladrillo', BR);
  caja(22.05, 22.5, 0, Y0, 3.0, 4.6, 'ladrillo', BR);

  // ---------- roof surfaces and parapets
  todos.forEach((v, i) => {
    const zf = v[3];
    techo(v[0], v[1], v[2], ZB, ROOF + 0.02, 'concreto', 0x7d7770);
    caja(v[0], v[1], ROOF, PAR, zf, zf + 0.28, 'ladrillo', BR);
    const zn = i < todos.length - 1 ? todos[i + 1][3] + 0.28 : ZB;
    caja(v[1] - 0.28, v[1], ROOF, PAR, zf, zn, 'ladrillo', BR);
  });
  caja(XL, XL + 0.28, ROOF, PAR, 1.9, ZB, 'ladrillo', BR);
  caja(XL, XR, ROOF, PAR, ZB - 0.28, ZB, 'ladrillo', BR);

  // ---------- wide ribbon-window bays, recessed in a brick frame
  const bahia = (v, a, b, s) => {
    const zf = v[3], zw = v[2];
    caja(v[0], a, Y0, ROOF, zf, zw, 'ladrillo', BR);
    caja(b, v[1], Y0, ROOF, zf, zw, 'ladrillo', BR);
    caja(a, b, Y0, SILL, zf, zw, 'ladrillo', BR);
    caja(a, b, sill(N - 1) + HV, ROOF, zf, zw, 'ladrillo', BR);
    const f = [0, 0.17, 0.5, 0.67, 1];
    for (let j = 0; j < N; j++) {
      const y = sill(j);
      for (let k = 0; k < 4; k++) {
        ventana('frente', a + (b - a) * f[k], a + (b - a) * f[k + 1], y, y + HV, zw,
          { vidrio: tono(j * 3 + k * 2 + s), marco: MARCO, grosor: 0.06 });
      }
      if (j > 0) {
        caja(a, b, sill(j - 1) + HV, y, zw - 0.13, zw, 'concreto', GRIS);
        caja(a, b, y - 0.06, y, zw - 0.18, zw, 'concreto', 0xaaaca7);
      }
    }
  };
  bahia(A, 1.35, 6.45, 0);
  bahia(B, 17.0, 21.4, 2);

  // ---------- three projecting brick fins ending in chimneys
  const aletas = [[6.7, 8.0, 1.15], [10.2, 11.5, 1.5], [13.7, 15.0, 1.85]];
  const TOP = 20.4;
  for (const [a, b, z] of aletas) {
    const d = 2.6 - z;
    caja(a, b, 2.9, ROOF, z, 2.7, 'ladrillo', BR);
    // stepped corbels at the foot
    for (let k = 0; k < 3; k++) {
      caja(a, b, 2.0 + k * 0.3, 2.3 + k * 0.3, z + d * (0.72 - k * 0.24), 2.7, 'ladrillo', BR2);
    }
    cuad([a, 2.0, z + d * 0.72], [b, 2.0, z + d * 0.72], [b, 2.0, 2.7], [a, 2.0, 2.7], 'ladrillo', BR2);
    // chimney
    const zc = z + 2.5;
    caja(a, b, ROOF, TOP, z, zc, 'ladrillo', BR);
    caja(a - 0.05, b + 0.05, TOP, TOP + 0.12, z - 0.02, zc + 0.05, 'ladrillo', BR2);
    for (let k = 0; k < 4; k++) {
      const q = z + 0.2 + k * 0.58;
      pano('izq', q, q + 0.36, TOP - 0.42, TOP - 0.1, a - 0.02, 'liso', 0x191716);
      pano('der', q, q + 0.36, TOP - 0.42, TOP - 0.1, b + 0.02, 'liso', 0x191716);
    }
    for (let k = 0; k < 2; k++) {
      const q = a + 0.2 + k * 0.52;
      pano('frente', q, q + 0.36, TOP - 0.42, TOP - 0.1, z - 0.02, 'liso', 0x191716);
    }
    // downpipe
    caja(b, b + 0.1, Y0, ROOF, 2.48, 2.6, 'metal', TUBO);
  }

  // windows and grey spandrels between the fins
  [[8.2, 10.1], [11.7, 13.6], [15.2, 16.5]].forEach(([a, b], i) => {
    for (let j = 0; j < N; j++) {
      const y = sill(j);
      ventana('frente', a, b, y, y + HV, 2.6, { vidrio: tono(j * 2 + i), marco: MARCO, nx: 2, grosor: 0.06 });
      if (j > 0) caja(a, b, sill(j - 1) + HV, y, 2.5, 2.6, 'concreto', GRIS);
    }
  });

  // ---------- stepped right-hand end
  S.forEach((v, i) => {
    for (let j = 0; j < N; j++) {
      const y = sill(j);
      ventana('frente', v[0] + 0.3, v[1] - 0.2, y, y + HV, v[2],
        { vidrio: tono(j + i * 2 + 1), marco: TEAL, nx: 2, grosor: 0.06 });
      if (j > 0) caja(v[0] + 0.3, v[1] - 0.2, sill(j - 1) + HV, y, v[2] - 0.08, v[2], 'concreto', GRIS);
    }
  });

  // ---------- left side: brick wall with small punched windows
  for (let j = 0; j < N; j++) {
    const y = sill(j);
    [5.6, 10.2, 14.8, 19.4, 23.4].forEach((z, k) => {
      ventana('izq', z, z + 1.0, y, y + 1.45, XL,
        { vidrio: j === 2 && k === 0 ? 0x5a3a2c : tono(j * 2 + k), marco: MARCO, nx: 2, grosor: 0.06 });
      caja(XL - 0.06, XL, y - 0.1, y, z - 0.05, z + 1.05, 'ladrillo', BR2);
    });
  }

  // ---------- right side
  for (let j = 0; j < N; j++) {
    const y = sill(j);
    [[10.4, 13.6], [15.4, 16.6], [18.2, 21.4], [23.2, 24.6]].forEach(([a, b], k) => {
      ventana('der', a, b, y, y + HV, XR, { vidrio: tono(j + k * 2), marco: MARCO, nx: b - a > 2 ? 4 : 2, grosor: 0.06 });
      if (j > 0 && b - a > 2) caja(XR, XR + 0.07, sill(j - 1) + HV, y, a, b, 'concreto', GRIS);
    });
  }

  // ---------- back
  for (let j = 0; j < N; j++) {
    const y = sill(j);
    [[2, 6], [7.6, 8.8], [10.4, 14.4], [15.8, 19.8], [21.2, 22.4], [24, 28]].forEach(([a, b], k) => {
      ventana('fondo', a, b, y, y + HV, ZB, { vidrio: tono(j * 2 + k), marco: MARCO, nx: b - a > 2 ? 4 : 2, grosor: 0.06 });
      if (j > 0 && b - a > 2) caja(a, b, sill(j - 1) + HV, y, ZB, ZB + 0.08, 'concreto', GRIS);
    });
  }

  // ---------- recessed ground floor: columns, garage shutters, entrance
  [[6.9, 7.8], [10.4, 11.3], [13.9, 14.8]].forEach(([a, b]) => {
    caja(a, b, 0, Y0, 2.7, 3.95, 'ladrillo', BR2);
  });
  caja(16.5, 16.9, 0, Y0, 3.2, 4.55, 'ladrillo', BR2);
  const persiana = (a, b, z) => {
    pano('frente', a, b, 0.05, 1.85, z - 0.03, 'metal', 0xa9aca9);
    for (let k = 1; k < 9; k++) caja(a, b, k * 0.2, k * 0.2 + 0.04, z - 0.07, z, 'metal', 0x858985);
  };
  persiana(1.7, 6.3, 3.4);
  persiana(8.1, 10.1, 3.9);
  persiana(11.6, 13.6, 3.9);
  ventana('frente', 17.3, 18.5, 0.6, 1.8, 4.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 18.8, 20.6, 0.05, 1.9, 4.5, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(18.6, 20.8, 0, 0.05, 3.3, 4.5, 'concreto', GRIS);

  // ---------- setback rooftop volume, chimney, aerials
  caja(8.5, 19.5, ROOF, 20.6, 8.5, 19, 'ladrillo', BR2);
  techo(8.5, 19.5, 8.5, 19, 20.62, 'concreto', 0x7d7770);
  cuad([7.2, ROOF, 8.5], [8.5, ROOF, 8.5], [8.5, 20.6, 8.5], [8.5, 20.6, 8.5], 'ladrillo', BR2);
  cuad([7.2, ROOF, 8.5], [7.2, ROOF, 19], [8.5, 20.6, 19], [8.5, 20.6, 8.5], 'ladrillo', BR2);
  cuad([7.2, ROOF, 19], [8.5, ROOF, 19], [8.5, 20.6, 19], [8.5, 20.6, 19], 'ladrillo', BR2);
  ventana('frente', 10, 12, 18.9, 20.0, 8.5, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 15.5, 17.5, 18.9, 20.0, 8.5, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(18.0, 19.3, ROOF, 21.2, 7.4, 8.5, 'ladrillo', BR);
  caja(17.95, 19.35, 21.2, 21.32, 7.35, 8.55, 'ladrillo', BR2);
  caja(11.5, 12.5, 20.6, 21.1, 10, 11, 'ladrillo', BR);
  // satellite dish
  caja(14.95, 15.05, 20.6, 21.3, 10.0, 10.1, 'metal', 0x8b8d8c);
  cuad([14.5, 20.95, 9.85], [15.5, 20.95, 9.85], [15.5, 21.7, 10.2], [14.5, 21.7, 10.2], 'metal', 0xb9b7ae);
  // antenna
  caja(16.5, 16.55, 20.6, 21.95, 10, 10.05, 'metal', 0x777777);
  caja(16.0, 17.05, 21.7, 21.74, 10, 10.05, 'metal', 0x777777);
}

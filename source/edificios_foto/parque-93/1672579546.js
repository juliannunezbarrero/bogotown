export const medidas = { ancho: 18, fondo: 35, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo';
  const BR = 0xa86a4e, BR2 = 0x9c6048, SOL = 0xb67c5e, SILL = 0x8a4f3c;
  const FR = 0x3a2f28, GL = 0x55626b, GD = 0x2b3238, NEG = 0x17171a, ROOF = 0x7d7972;
  const XL = 2.4, XR = 17.6;            // main volume sides
  const T1 = 4.2, T2 = 6.5, T3 = 12.9, T4 = 15; // two brick towers
  const ZB = 28, YB = 2.6, YR = 11.9, YP = 12.3;
  const pisos = [[3.6, 5.5], [6.4, 8.3], [9.2, 11.1]];
  const antep = [[YB, 3.6], [5.5, 6.4], [8.3, 9.2], [11.1, YR]];

  // ---------- ground floor ----------
  caja(XL + 0.05, 10.4, 0, YB, 1.2, ZB, L, BR2);
  caja(14.4, XR - 0.05, 0, YB, 1.2, ZB, L, BR2);
  caja(10.4, 14.4, 0, YB, 4.5, ZB, L, BR2);

  // ---------- upper massing ----------
  caja(XL, XR, YB, YR, 5, ZB, L, BR);
  caja(XL + 0.2, XR - 0.2, YB + 0.02, YR - 0.02, 1, 5.1, L, BR);
  caja(T2 - 0.1, T3 + 0.1, YB + 0.1, YR - 0.1, 0.5, 1.1, L, BR);

  // spandrels: side bays (wrapping the corners) and centre
  antep.forEach(([a, b], i) => {
    caja(XL, T1 + 0.1, a, b, 0.84, 5.05, L, BR);
    caja(T4 - 0.1, XR, a, b, 0.84, 5.05, L, BR);
    const zc = i === 0 ? 0.02 : 0.3;
    caja(T2 - 0.05, T3 + 0.05, a, b, zc, 1.1, L, BR);
    // lighter soldier course over the openings
    pano('frente', XL, T1, a, a + 0.24, 0.83, L, SOL);
    pano('frente', T4, XR, a, a + 0.24, 0.83, L, SOL);
    pano('frente', T2, T3, a, a + 0.24, zc - 0.01, L, SOL);
    pano('izq', 0.84, 5, a, a + 0.24, XL - 0.01, L, SOL);
    pano('der', 0.84, 5, a, a + 0.24, XR + 0.01, L, SOL);
    // projecting brick sill
    if (i < 3) {
      caja(XL - 0.04, T1, b - 0.1, b + 0.02, 0.8, 5, L, SILL);
      caja(T4, XR + 0.04, b - 0.1, b + 0.02, 0.8, 5, L, SILL);
      caja(T2, T3, b - 0.1, b + 0.02, zc === 0.3 ? 0.24 : 0, 1.05, L, SILL);
    }
  });

  // ---------- towers with chimney heads ----------
  [[T1, T2], [T3, T4]].forEach(([a, b]) => {
    caja(a, b, YB, 12.9, 0, 1.4, L, BR);
    pano('frente', a, b, YB, YB + 0.24, -0.01, L, SOL);
    caja(a + 0.15, b - 0.15, 12.9, 13.4, 0.25, 1.15, 'liso', NEG);
    const w = b - a, m = 0.2, h = (w - 4 * m) / 3;
    for (let k = 0; k < 4; k++) {
      const x = a + k * (m + h);
      caja(x, x + m, 12.9, 13.4, 0, 1.4, L, BR);
    }
    caja(a - 0.04, b + 0.04, 13.4, 13.7, 0, 1.44, L, BR2);
    techo(a, b, 0.04, 1.4, 13.71, 'concreto', ROOF);
  });

  // ---------- main facade windows ----------
  pisos.forEach(([a, b], i) => {
    const y0 = a + 0.02;
    const o = { vidrio: i === 0 ? 0x46505a : GL, marco: FR };
    if (i < 2) {
      const ym = y0 + 0.45;
      ventana('frente', T2, T3, y0, ym, 0.5, { ...o, nx: 3 });
      ventana('frente', T2, T3, ym, b, 0.5, { ...o, nx: 3 });
      ventana('frente', XL + 0.2, T1, y0, ym, 1, o);
      ventana('frente', XL + 0.2, T1, ym, b, 1, o);
      ventana('frente', T4, XR - 0.2, y0, ym, 1, o);
      ventana('frente', T4, XR - 0.2, ym, b, 1, o);
      ventana('izq', 1, 5, y0, ym, XL + 0.2, { ...o, nx: 3 });
      ventana('izq', 1, 5, ym, b, XL + 0.2, { ...o, nx: 3 });
      ventana('der', 1, 5, y0, ym, XR - 0.2, { ...o, nx: 3 });
      ventana('der', 1, 5, ym, b, XR - 0.2, { ...o, nx: 3 });
    } else {
      ventana('frente', T2, T3, y0, b, 0.5, { ...o, nx: 3 });
      caja(T2 + 1.92, T2 + 2.2, y0, b, 0.43, 0.55, 'metal', 0x5a5650);
      ventana('frente', XL + 0.2, T1, y0, b, 1, o);
      ventana('frente', T4, XR - 0.2, y0, b, 1, o);
      ventana('izq', 1, 5, y0, b, XL + 0.2, { ...o, nx: 3 });
      ventana('der', 1, 5, y0, b, XR - 0.2, { ...o, nx: 3 });
    }
    // rest of the side facades
    [[7.5, 9.7, 2], [12, 15, 3], [17.5, 19.7, 2], [22.5, 25.5, 3]].forEach(([z0, z1, n]) => {
      ventana('izq', z0, z1, a + 0.15, b, XL, { ...o, nx: n });
      ventana('der', z0, z1, a + 0.15, b, XR, { ...o, nx: n });
      caja(XL - 0.05, XL + 0.05, a + 0.03, a + 0.15, z0 - 0.05, z1 + 0.05, L, SILL);
      caja(XR - 0.05, XR + 0.05, a + 0.03, a + 0.15, z0 - 0.05, z1 + 0.05, L, SILL);
    });
    // back facade
    rejilla(XL + 0.6, XR - 0.6, a, b, 4, 1, (x0, x1) => {
      ventana('fondo', x0, x1, a + 0.05, b, ZB, { ...o, nx: 2 });
      caja(x0 - 0.05, x1 + 0.05, a - 0.08, a + 0.05, ZB - 0.05, ZB + 0.06, L, SILL);
    }, { margenX: 0.4, margenY: 0 });
  });

  // ---------- ground floor openings ----------
  [[3.5, 4.75], [5.5, 6.75], [7.6, 9.1]].forEach(([a, b], i) => {
    ventana('frente', a, b, 0.92, 2.52, 1.2, { vidrio: GD, marco: 0x1e1b19 });
    caja(a - 0.05, b + 0.05, 0.8, 0.92, 1.12, 1.25, L, SILL);
    if (i === 2) {
      for (let k = 1; k < 9; k++) {
        const y = 0.95 + k * 0.17;
        caja(a + 0.05, b - 0.05, y, y + 0.03, 1.15, 1.21, 'metal', 0x1e1b19);
      }
    }
  });
  ventana('frente', 15.1, 17.1, 0.92, 2.52, 1.2, { vidrio: GD, marco: 0x1e1b19, nx: 2 });
  caja(15.05, 17.15, 0.8, 0.92, 1.12, 1.25, L, SILL);
  aviso('frente', 2.55, 3.35, 2.05, 2.4, 1.19, '9-56', { fondo: BR2, tinta: 0x2a1d18 });

  // recessed garage with the window above its lintel
  pano('frente', 10.5, 14.3, 0, 1.6, 4.48, 'metal', 0x1b1c1f);
  for (let k = 0; k < 9; k++) {
    caja(10.5, 14.3, 0.08 + k * 0.17, 0.12 + k * 0.17, 4.43, 4.5, 'metal', 0x2c2d31);
  }
  caja(10.4, 14.4, 1.6, 1.85, 4.3, 4.55, L, BR);
  ventana('frente', 10.5, 14.3, 1.87, 2.55, 4.5, { vidrio: GD, marco: 0x1e1b19, nx: 3 });
  // ramp side walls
  caja(10.15, 10.4, 0, 0.6, 0.02, 1.25, L, BR);
  caja(10.12, 10.43, 0.6, 0.68, 0, 1.25, L, SILL);
  caja(14.4, 14.65, 0, 0.9, 0.02, 1.25, L, BR);
  caja(14.37, 14.68, 0.9, 0.98, 0, 1.25, L, SILL);
  // planter along the wall
  caja(3.3, 10.15, 0, 0.22, 0.82, 0.94, L, SILL);
  caja(3.3, 3.42, 0, 0.22, 0.94, 1.22, L, SILL);
  caja(3.42, 10.15, 0, 0.14, 0.94, 1.22, 'liso', 0x3d3a26);

  // ---------- VILLA CHICO entrance gate ----------
  caja(0, 0.4, 0, 4.5, 0.85, 1.35, L, BR2);
  caja(0, 0.44, 4.5, 4.6, 0.81, 1.39, L, SILL);
  caja(0.35, XL + 0.1, 2.2, 2.95, 0.95, 1.35, L, BR2);
  caja(0.35, XL, 2.95, 3.03, 0.91, 1.39, L, SILL);
  aviso('frente', 0.5, 2.3, 2.4, 2.75, 0.94, 'VILLA CHICO', { fondo: BR2, tinta: 0x2a1d18 });
  pano('frente', 0.4, XL + 0.05, 0, 2.2, 1.25, 'metal', 0x15120f);
  for (let k = 0; k < 14; k++) {
    caja(0.4, XL + 0.05, 0.06 + k * 0.155, 0.12 + k * 0.155, 1.18, 1.26, 'metal', 0x352a24);
  }
  caja(1.36, 1.44, 0, 2.2, 1.15, 1.27, 'metal', 0x2a211c);
  baranda('frente', 0.4, XL, 3.03, 1.15, { alto: 1.4, color: 0x2a2523, cada: 0.15 });
  // boundary walls of the side passages
  caja(0, 0.15, 0, 2.6, 1.3, ZB + 0.1, L, BR2);
  caja(XR - 0.05, 18, 0, 2.4, 1.2, 1.45, L, BR2);

  // ---------- roof ----------
  techo(XL + 0.2, XR - 0.2, 1, ZB - 0.2, YR + 0.02, 'concreto', ROOF);
  techo(T2, T3, 0.5, 1, YR + 0.02, 'concreto', ROOF);
  caja(XL, T1, YR, YP, 0.84, 1.04, L, BR);
  caja(T4, XR, YR, YP, 0.84, 1.04, L, BR);
  caja(T2, T3, YR, YP, 0.3, 0.5, L, BR);
  caja(XL, XL + 0.2, YR, YP, 1.04, ZB, L, BR);
  caja(XR - 0.2, XR, YR, YP, 1.04, ZB, L, BR);
  caja(XL + 0.2, XR - 0.2, YR, YP, ZB - 0.2, ZB, L, BR);
  // brick coping
  caja(XL, T1, YP, YP + 0.07, 0.81, 1.07, L, SILL);
  caja(T4, XR, YP, YP + 0.07, 0.81, 1.07, L, SILL);
  caja(T2, T3, YP, YP + 0.07, 0.27, 0.53, L, SILL);
  caja(XL - 0.03, XL + 0.23, YP, YP + 0.07, 1.07, ZB + 0.03, L, SILL);
  caja(XR - 0.23, XR + 0.03, YP, YP + 0.07, 1.07, ZB + 0.03, L, SILL);
  caja(XL + 0.23, XR - 0.23, YP, YP + 0.07, ZB - 0.23, ZB + 0.03, L, SILL);
  // stair / lift head, set well back from the street
  caja(8, 12, YR, 14.1, 14, 19, L, BR2);
  caja(7.9, 12.1, 14.1, 14.25, 13.9, 19.1, 'concreto', 0x8f8a80);
  pano('frente', 9.5, 10.4, YR + 0.02, 13.9, 13.98, 'metal', 0x4a4a48);

  // cell antennas on the left chimney
  [[4.6, 14.9, 0.09], [5.35, 15.3, 0.13]].forEach(([x, top, r]) => {
    caja(x + 0.2, x + 0.26, 13.7, top - 0.15, 0.7, 0.76, 'metal', 0x8c8f90);
    caja(x - r, x + r, 13.95, top, 0.55, 0.7, 'liso', 0xd9dad6);
    caja(x, x + 0.26, 14.2, 14.26, 0.65, 0.76, 'metal', 0x8c8f90);
    caja(x, x + 0.26, 14.6, 14.66, 0.65, 0.76, 'metal', 0x8c8f90);
  });
  // TV aerial
  caja(9.6, 9.64, YR, 13.6, 2, 2.04, 'metal', 0x77797a);
  caja(9.1, 10.1, 13.4, 13.43, 2, 2.03, 'metal', 0x77797a);
  for (let k = 0; k < 5; k++) {
    caja(9.15 + k * 0.21, 9.17 + k * 0.21, 13.4, 13.42, 1.8, 2.24, 'metal', 0x77797a);
  }

  // ---------- low rear volume ----------
  caja(0, 18, 0, 2.9, ZB, 34.85, L, BR2);
  techo(0.2, 17.8, ZB + 0.1, 34.65, 2.92, 'concreto', ROOF);
  caja(0, 18, 2.9, 3.25, 34.65, 34.85, L, BR);
  caja(0, 0.2, 2.9, 3.25, ZB, 34.65, L, BR);
  caja(17.8, 18, 2.9, 3.25, ZB, 34.65, L, BR);
  rejilla(1, 17, 0.9, 2.4, 4, 1, (x0, x1, y0, y1) => {
    ventana('fondo', x0, x1, y0, y1, 34.83, { vidrio: GL, marco: FR, nx: 2, saliente: 0.05 });
  }, { margenX: 0.6, margenY: 0 });
}

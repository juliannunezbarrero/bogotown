export const medidas = { ancho: 19.0, fondo: 30.7, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644a, BR2 = 0xb87558, BR3 = 0x94553e;
  const MARCO = 0x2a2523, OSC = 0x25221f, GRIS = 0x8b8780;
  const X0 = 4.5, X1 = 15.3, XR = 4.3, ZB = 25.9;
  const PASO = 2.75, Y1 = 3.7, HV = 1.5, YT = 19.1, YP = 19.7, YB = 2.45;

  // ---------- main volumes ----------
  caja(X0, 9.7, 0, YB, 1.8, 5, 'ladrillo', BR3);
  caja(9.7, X1 - 0.1, 0, YB, 0.5, 1.1, 'ladrillo', BR);
  caja(9.7, X1, 0, YB, 1.1, 5, 'ladrillo', BR);
  caja(X0, X1, YB, YT, 1.1, 5, 'ladrillo', BR);
  caja(XR, X1, 0, YT, 5, ZB, 'ladrillo', BR);

  // ---------- front bay: brick bands and wraparound glazing ----------
  caja(X0 + 0.1, X1 - 0.1, Y1, YT, 0.1, 1.1, 'liso', OSC);
  for (let i = 0; i <= 6; i++) {
    const b0 = i === 0 ? YB : Y1 + (i - 1) * PASO + HV;
    const b1 = i === 6 ? YP : Y1 + i * PASO;
    caja(X0, X1, b0, b1, 0, 1.1, 'ladrillo', BR);
    if (i < 6) {
      // stepped brick sill
      caja(X0 - 0.08, X1 + 0.08, b1 - 0.12, b1, -0.1, 1.2, 'ladrillo', BR2);
      caja(X0 - 0.04, X1 + 0.04, b1 - 0.24, b1 - 0.12, -0.05, 1.15, 'ladrillo', BR3);
    } else {
      caja(X0 - 0.05, X1 + 0.05, YP - 0.1, YP, -0.05, 1.1, 'ladrillo', BR2);
    }
  }

  const xa = X0 + 0.12, xb = X1 - 0.12, W = xb - xa;
  const cortes = [0.235, 0.48, 0.73], anchos = [0.24, 0.46, 0.46];
  for (let i = 0; i < 6; i++) {
    const y0 = Y1 + i * PASO, y1 = y0 + HV;
    const vid = i === 0 ? 0x77705f : i === 1 ? 0x88836f : i === 2 ? 0x3d4850 : 0x52647a;
    let a = xa;
    for (let m = 0; m < 4; m++) {
      const fin = m < 3 ? xa + W * cortes[m] - anchos[m] / 2 : xb;
      ventana('frente', a, fin, y0, y1, 0.1, { vidrio: vid, marco: MARCO, grosor: 0.06 });
      if (i === 0 && m < 2) {
        for (let k = 0; k < 8; k++) {
          const s = y0 + 0.12 + k * 0.165;
          pano('frente', a + 0.08, fin - 0.08, s, s + 0.085, 0.06, 'liso', 0xb5a88c);
        }
      }
      if (i === 2 && m === 1) {
        aviso('frente', a + 0.45, fin - 0.25, y0 + 0.12, y0 + 0.62, 0.04, 'SE VENDE', { fondo: 0xd2cfc4, tinta: 0x252525 });
      }
      if (m < 3) {
        ventana('frente', fin, fin + anchos[m], y0, y1, 0.1,
          { vidrio: 0x2e363d, marco: MARCO, grosor: 0.07, saliente: 0.08, nx: m === 0 ? 1 : 2 });
        a = fin + anchos[m];
      }
    }
    // corner returns
    ventana('izq', 0.12, 1.08, y0, y1, X0 + 0.1, { vidrio: vid, marco: MARCO, grosor: 0.06 });
    ventana('der', 0.12, 1.08, y0, y1, X1 - 0.1, { vidrio: vid, marco: MARCO, grosor: 0.06 });
  }

  // ---------- ground floor, right part ----------
  ventana('frente', 10.0, 11.95, 0.65, 2.35, 0.5, { vidrio: 0x7d7a6c, marco: MARCO });
  for (let k = 0; k < 5; k++) {
    const u = 10.1 + k * 0.35;
    cuad([u, 0.75, 0.43], [u + 0.025, 0.75, 0.43], [u + 0.375, 2.25, 0.43], [u + 0.35, 2.25, 0.43], 'liso', 0x4a4640);
    cuad([u + 0.35, 0.75, 0.43], [u + 0.375, 0.75, 0.43], [u + 0.025, 2.25, 0.43], [u, 2.25, 0.43], 'liso', 0x4a4640);
  }
  ventana('frente', 11.95, 12.4, 0.65, 2.35, 0.5, { vidrio: 0x34383a, marco: MARCO, nx: 2 });
  ventana('frente', 12.4, 14.55, 0.65, 2.35, 0.5, { vidrio: 0x77766a, marco: MARCO });
  ventana('frente', 14.55, 14.95, 0.65, 2.35, 0.5, { vidrio: 0x55564f, marco: MARCO });

  // ---------- entrance porch ----------
  caja(X0, X1 - 0.1, 0, 0.1, -1.3, 0.5, 'liso', 0xa5543f);
  caja(X0, 9.7, 0, 0.1, 0.5, 1.8, 'liso', 0xa5543f);
  // canopy with sloping brick coping
  caja(X0, 9.7, YB, 3.2, -1.3, 0, 'ladrillo', BR);
  caja(X0, 9.7, YB, 3.2, 0, 1.1, 'ladrillo', BR);
  inclinado(X0 - 0.05, 9.75, 3.2, -1.36, 3.55, 0, 'ladrillo', 0xc58c70);
  for (const x of [X0, 9.7]) {
    cuad([x, 3.15, -1.3], [x, 3.15, 0], [x, 3.55, 0], [x, 3.21, -1.3], 'ladrillo', BR2);
  }
  caja(X0 - 0.05, 9.75, 3.1, 3.2, -1.36, 0, 'ladrillo', BR2);
  aviso('frente', 6.2, 8.2, 2.8, 3.08, -1.32, 'AZAHARA 92', { fondo: BR, tinta: 0x1d1715 });
  aviso('frente', 6.75, 7.75, 2.54, 2.75, -1.32, '11A 22', { fondo: BR, tinta: 0x1d1715 });
  caja(4.85, 4.97, 2.65, 3.0, -1.42, -1.3, 'metal', 0x1f1d1c);
  // pillars
  caja(9.05, 9.65, 0, YB, -1.3, -0.7, 'ladrillo', BR);
  caja(X0, 4.9, 0, YB, -0.9, -0.4, 'ladrillo', BR);
  // concave sweeping brick walls joining the pillars to the back of the porch
  const curva = (a, b, z0, z1) => {
    const n = 9;
    const f = t => 0.45 + 2.0 * (1 - Math.sqrt(Math.max(0, 1 - t * t)));
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      const ya = f(t0), yb = f(t1);
      cuad([a, 0, za], [a, 0, zb], [a, yb, zb], [a, ya, za], 'ladrillo', BR);
      cuad([b, 0, za], [b, 0, zb], [b, yb, zb], [b, ya, za], 'ladrillo', BR);
      cuad([a, ya, za], [b, ya, za], [b, yb, zb], [a, yb, zb], 'ladrillo', BR2);
    }
  };
  curva(9.2, 9.5, -0.7, 1.8);
  curva(X0 + 0.02, 4.85, -0.4, 1.8);
  // barred entrance gate and side window
  ventana('frente', 5.3, 8.1, 0.1, 2.35, 1.8, { vidrio: 0x2b2624, marco: 0x1c1918, grosor: 0.09, nx: 4 });
  baranda('frente', 5.35, 8.05, 0.1, 1.72, { alto: 2.2, color: 0x1c1918, cada: 0.16 });
  ventana('frente', 8.3, 9.1, 0.6, 2.3, 1.8, { vidrio: 0x7e8078, marco: MARCO });

  // ---------- planters ----------
  caja(9.7, X1 - 0.1, 0, 0.5, -1.0, -0.8, 'ladrillo', BR);
  caja(X1 - 0.3, X1 - 0.1, 0, 0.5, -0.8, 0.5, 'ladrillo', BR);
  caja(9.7, 9.9, 0, 0.5, -0.8, 0.5, 'ladrillo', BR);
  caja(9.9, X1 - 0.3, 0, 0.4, -0.8, 0.5, 'liso', 0x4b4a30);
  caja(X0, 6.2, 0, 0.8, -1.45, -0.9, 'ladrillo', BR);
  techo(X0 + 0.12, 6.08, -1.35, -1.0, 0.82, 'liso', 0x55632f);
  pano('frente', 5.5, 5.85, 0.15, 0.65, -1.46, 'metal', 0x6d6459);

  // ---------- right side: long window strips ----------
  caja(X1, X1 + 0.06, 2.9, YT, 5.4, 5.48, 'metal', 0x3b2d28);
  for (let i = 0; i < 6; i++) {
    const y0 = Y1 + i * PASO;
    caja(X1, X1 + 0.14, y0 - 0.14, y0, 6, 24.6, 'ladrillo', BR2);
    caja(X1, X1 + 0.07, y0 - 0.26, y0 - 0.14, 6, 24.6, 'ladrillo', BR3);
    for (let k = 0; k < 6; k++) {
      const z = 6.1 + k * 3.07;
      ventana('der', z, z + 2.5, y0, y0 + HV, X1,
        { vidrio: k % 3 === 1 ? 0x7b8078 : 0x53616b, marco: MARCO, nx: 2 });
      ventana('der', z + 2.5, z + 3.07, y0, y0 + HV, X1, { vidrio: 0x343c42, marco: MARCO });
    }
  }

  // ---------- left side: individual windows ----------
  for (let i = 0; i < 6; i++) {
    const y0 = Y1 + i * PASO;
    for (let k = 0; k < 6; k++) {
      const z = 6 + k * 3.25, w = k % 2 === 0 ? 1.9 : 1.3;
      ventana('izq', z, z + w, y0, y0 + HV, XR, { vidrio: 0x56646c, marco: MARCO, nx: k % 2 === 0 ? 2 : 1 });
      caja(XR - 0.09, XR, y0 - 0.14, y0, z - 0.1, z + w + 0.1, 'ladrillo', BR2);
    }
  }
  ventana('izq', 2.3, 4.3, 0.75, 2.4, X0, { vidrio: 0x3a4044, marco: MARCO, nx: 2 });
  for (let k = 0; k < 3; k++) {
    ventana('izq', 5.8 + k * 2.9, 7.3 + k * 2.9, 0.9, 2.4, XR, { vidrio: 0x3a4044, marco: MARCO, nx: 2 });
  }

  // ---------- back facade ----------
  rejilla(XR + 0.5, X1 - 0.5, Y1, Y1 + 6 * PASO, 4, 6, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, y0, y0 + HV, ZB, { vidrio: 0x586770, marco: MARCO, nx: 2 });
  });
  for (let i = 0; i < 6; i++) {
    const y0 = Y1 + i * PASO;
    caja(XR + 0.5, X1 - 0.5, y0 - 0.14, y0, ZB, ZB + 0.08, 'ladrillo', BR2);
  }
  ventana('fondo', 6, 8.4, 0.8, 2.4, ZB, { vidrio: 0x454e52, marco: MARCO, nx: 2 });
  ventana('fondo', 11, 12.2, 0.02, 2.3, ZB, { vidrio: 0x353a3c, marco: MARCO });

  // ---------- low left volume: garage at the end of the ramp ----------
  caja(0.1, XR, 0, 3.2, 14.75, 30.3, 'ladrillo', BR);
  caja(0.1, XR, 3.2, 3.32, 14.7, 14.95, 'ladrillo', BR2);
  techo(0.15, XR, 14.95, 30.25, 3.22, 'concreto', GRIS);
  pano('frente', 0.6, 3.7, 0, 1.75, 14.73, 'metal', 0x221f1e);
  for (let k = 1; k < 5; k++) {
    pano('frente', 0.6, 3.7, k * 0.35, k * 0.35 + 0.03, 14.71, 'metal', 0x4a4440);
  }
  ventana('frente', 0.9, 3.5, 2.05, 2.9, 14.75, { vidrio: 0x4a5254, marco: MARCO, nx: 3 });
  ventana('fondo', 1, 3.2, 1.0, 2.4, 30.3, { vidrio: 0x4a5254, marco: MARCO, nx: 2 });

  // ---------- low right volume: brick wall, terrace and fence ----------
  caja(X1, 18.9, 0, 2.8, 1.25, 30.4, 'ladrillo', BR);
  caja(X1, 18.9, 2.8, 2.92, 1.2, 1.5, 'ladrillo', BR2);
  techo(X1, 18.88, 1.5, 30.35, 2.82, 'concreto', GRIS);
  caja(X1 + 0.15, 18.7, 2.8, 2.95, 1.7, 5.2, 'metal', 0x2f3133);
  inclinado(X1 + 0.15, 18.7, 2.95, 1.7, 3.35, 5.2, 'metal', 0x3a3d40);
  caja(X1 + 0.15, 18.7, 2.8, 3.35, 5.2, 5.3, 'metal', 0x2f3133);
  baranda('frente', X1 + 0.1, 18.85, 2.92, 1.35, { alto: 1.4, color: 0x1e1b1a, cada: 0.16 });
  baranda('der', 1.35, 12, 2.8, 18.82, { alto: 1.5, color: 0x1e1b1a, cada: 0.25 });
  ventana('fondo', 16, 18, 1.0, 2.3, 30.4, { vidrio: 0x4a5254, marco: MARCO, nx: 2 });
  // low planter at the foot of the side wall
  caja(X1 + 0.05, 18.9, 0, 0.45, 1.13, 1.25, 'ladrillo', BR2);

  // ---------- flat roof with parapets ----------
  techo(X0, X1, 1.1, 5, YT + 0.02, 'concreto', GRIS);
  techo(XR, X1, 5, ZB, YT + 0.02, 'concreto', GRIS);
  caja(X0, X0 + 0.25, YT, YP, 1.1, 5, 'ladrillo', BR);
  caja(XR, XR + 0.25, YT, YP, 5, ZB, 'ladrillo', BR);
  caja(XR + 0.25, X0 + 0.25, YT, YP, 5, 5.25, 'ladrillo', BR);
  caja(X1 - 0.25, X1, YT, YP, 1.1, ZB, 'ladrillo', BR);
  caja(XR + 0.25, X1 - 0.25, YT, YP, ZB - 0.25, ZB, 'ladrillo', BR);
  // lift and stair housing
  caja(8, 11.6, YT, 21.35, 12, 16.5, 'ladrillo', BR);
  caja(7.9, 11.7, 21.35, 21.5, 11.9, 16.6, 'concreto', GRIS);
  pano('frente', 9.2, 10.1, YT + 0.03, 21.1, 11.98, 'metal', 0x4a4744);
  ventana('der', 13, 15, 20.1, 20.9, 11.6, { vidrio: 0x55636b, marco: MARCO, nx: 2 });
}

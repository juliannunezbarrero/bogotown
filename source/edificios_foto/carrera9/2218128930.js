export const medidas = { ancho: 28.8, fondo: 15.4, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0x9a5840, B2 = 0x8a4c38, BC = 0xa8674e, GRIS = 0x8d8a84, NEGRO = 0x1d1e20;
  const VID = 0x6f8290, VOSC = 0x2a3036;
  const L = 'ladrillo';
  const op = (nx, ny) => ({ vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: nx, ny: ny });
  const XL = 10.8, XR = 27.4, ZB = 15.3, ZS = 1.5, ZF = 0.25, ZG = 0.95, ZC = 2.8;
  const T = 9.7, TP = 10.5, TB = 10.7, Y1 = 3.6;

  // ---------- Main volumes ----------
  // ground floor, with a wide recessed entrance in the middle
  caja(XL, 17.6, 0, Y1, ZS, ZC, L, B);
  caja(21.1, XR, 0, Y1, ZS, ZC, L, B);
  // upper floors on both sides of the central slot
  caja(XL, 18.6, Y1, T, ZS, ZC, L, B);
  caja(20.1, XR, Y1, T, ZS, ZC, L, B);
  // rear body
  caja(XL, XR, 0, T, ZC, ZB, L, B);
  techo(XL + 0.2, XR - 0.2, ZS + 0.2, ZB - 0.2, T + 0.02, 'concreto', GRIS);

  // low rear wing on the left of the lot
  caja(0, XL, 0, 3.3, 7.5, ZB, L, B);
  techo(0.2, XL, 7.7, ZB - 0.2, 3.33, 'concreto', GRIS);
  caja(0, XL, 3.3, 3.6, 7.5, 7.7, L, B2);
  caja(0, XL, 3.3, 3.6, ZB - 0.2, ZB, L, B2);
  caja(0, 0.2, 3.3, 3.6, 7.7, ZB - 0.2, L, B2);
  rejilla(0.6, 10.2, 1.0, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 7.5, op(2, 1));
    ventana('fondo', a0, a1, y0, y1, ZB, op(2, 1));
  }, { margenX: 0.45, margenY: 0 });

  // roof parapets
  caja(XL, 14.5, T, TP, ZS, ZS + 0.2, L, B);
  caja(24.2, XR, T, TP, ZS, ZS + 0.2, L, B);
  caja(XL, XL + 0.2, T, TP, ZS + 0.2, ZB, L, B);
  caja(XR - 0.2, XR, T, TP, ZS + 0.2, ZB, L, B);
  caja(XL + 0.2, XR - 0.2, T, TP, ZB - 0.2, ZB, L, B);
  caja(18.6, 20.1, T, 10.2, ZC, ZC + 0.2, L, B);
  baranda('frente', XL + 0.1, 14.5, TP, ZS + 0.1, { alto: 0.35, color: NEGRO, cada: 0.4 });
  baranda('frente', 24.2, XR - 0.1, TP, ZS + 0.1, { alto: 0.35, color: NEGRO, cada: 0.4 });
  baranda('frente', 18.6, 20.1, 10.2, ZC + 0.1, { alto: 0.7, color: NEGRO, cada: 0.15 });

  // set-back top volumes
  caja(11.6, 19.0, T, 12.0, 5.5, 14.3, L, B);
  techo(11.8, 18.8, 5.7, 14.1, 12.02, 'concreto', GRIS);
  caja(19.0, 26.4, T, 11.6, 7.2, 14.3, L, B);
  techo(19.2, 26.2, 7.4, 14.1, 11.62, 'concreto', GRIS);
  ventana('frente', 12.2, 14.2, 9.9, 11.5, 5.5, op(2, 1));
  ventana('frente', 20.5, 22.7, 9.9, 11.3, 7.2, op(3, 1));
  ventana('frente', 23.5, 25.7, 9.9, 11.3, 7.2, op(3, 1));
  ventana('fondo', 13, 16, 9.9, 11.4, 14.3, op(3, 1));
  ventana('fondo', 21, 24, 9.9, 11.3, 14.3, op(3, 1));

  // ---------- Two projecting brick bays ----------
  const bays = [[14.5, 18.6], [20.1, 24.2]];
  for (const [a, b] of bays) {
    caja(a, b, Y1, TB, ZF, ZS, L, BC);
    caja(a, b, T, TB, ZS, 4.5, L, BC);
    techo(a + 0.18, b - 0.18, ZF + 0.18, 4.3, TB + 0.02, 'concreto', GRIS);
  }
  // ground floor below the bays, slightly recessed
  caja(14.5, 17.6, 0, Y1, ZG, ZS, L, B);
  caja(21.1, 24.2, 0, Y1, ZG, ZS, L, B);
  // stepped brick corbels towards the entrance
  for (let i = 0; i < 4; i++) {
    const y0 = 2.88 + i * 0.18;
    caja(17.6 + i * 0.25, 17.85 + i * 0.25, y0, Y1, ZF + 0.1, ZC, L, B2);
    caja(20.85 - i * 0.25, 21.1 - i * 0.25, y0, Y1, ZF + 0.1, ZC, L, B2);
  }
  // stepped underside at the front of the bays
  for (const [a, b] of [[14.5, 17.6], [21.1, 24.2]]) {
    caja(a, b, 3.44, Y1, ZF + 0.35, ZG, L, B2);
  }

  // bay windows
  const winBay = (a0, a1, y0, y1) => {
    const o = { vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.07, nx: 1, ny: 1 };
    ventana('frente', a0, a1, y0, y1, ZF, o);
    // low transom and off-centre mullions
    const t = y0 + 0.5;
    caja(a0, a1, t, t + 0.06, ZF - 0.05, ZF, 'metal', NEGRO);
    caja(a0 + 0.42, a0 + 0.48, y0, y1, ZF - 0.05, ZF, 'metal', NEGRO);
    caja(a1 - 0.95, a1 - 0.89, y0, t, ZF - 0.05, ZF, 'metal', NEGRO);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0, ZF - 0.06, ZF, L, B2);
  };
  winBay(15.4, 17.95, 4.45, 6.4);
  winBay(15.4, 17.95, 7.3, 9.3);
  winBay(20.95, 23.4, 4.45, 6.4);
  winBay(20.95, 23.4, 7.3, 9.3);
  // ground floor windows
  ventana('frente', 15.0, 17.1, 1.25, 3.38, ZG, op(2, 2));
  ventana('frente', 21.6, 23.7, 1.1, 3.38, ZG, op(3, 2));
  ventana('frente', 11.95, 13.35, 1.1, 3.2, ZS, op(2, 1));
  ventana('frente', 25.1, 26.5, 1.1, 3.2, ZS, op(2, 1));

  // ---------- Curved balconies on the side sections ----------
  const balcon = (cx, yb) => {
    const yt = yb + 0.6, rx = 1.2, rz = 0.95, n = 8, e = 0.22;
    const P = [];
    for (let i = 0; i <= n; i++) {
      const t = Math.PI - e - (Math.PI - 2 * e) * i / n;
      P.push([cx + rx * Math.cos(t), ZS - rz * Math.sin(t)]);
    }
    const franja = (p, q, y0, y1, m, c) =>
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], m, c);
    const R = [[P[0][0], ZS]].concat(P, [[P[n][0], ZS]]);
    for (let i = 0; i < R.length - 1; i++) {
      const p = R[i], q = R[i + 1];
      franja(p, q, yb, yt, L, BC);
      franja(p, q, yt + 0.82, yt + 0.88, 'metal', NEGRO);
      franja(p, q, yt + 0.42, yt + 0.45, 'metal', NEGRO);
      for (let k = 0; k < 3; k++) {
        const f = k / 3;
        const x = p[0] + (q[0] - p[0]) * f, z = p[1] + (q[1] - p[1]) * f;
        caja(x - 0.012, x + 0.012, yt - 0.02, yt + 0.86, z, z + 0.024, 'metal', NEGRO);
      }
    }
    for (let i = 0; i < n; i++) {
      const p = P[i], q = P[i + 1];
      cuad([p[0], yt, ZS], [p[0], yt, p[1]], [q[0], yt, q[1]], [q[0], yt, ZS], 'concreto', 0x9b8a7c);
      cuad([p[0], yb, ZS], [p[0], yb, p[1]], [q[0], yb, q[1]], [q[0], yb, ZS], 'concreto', 0x8a7466);
    }
  };
  for (const cx of [12.65, 25.8]) {
    for (const yb of [3.5, 6.4]) {
      balcon(cx, yb);
      ventana('frente', cx - 0.75, cx + 0.75, yb + 0.62, yb + 2.85, ZS, op(2, 1));
      caja(cx - 0.75, cx + 0.75, yb + 2.3, yb + 2.35, ZS - 0.05, ZS, 'metal', NEGRO);
    }
  }

  // ---------- Central slot: chimney shaft and recessed landings ----------
  caja(18.6, 19.35, Y1, 12.0, 1.7, ZC, L, B);
  caja(17.2, 18.1, T, 12.4, 3.4, 4.2, L, BC);
  caja(18.55, 19.4, 12.0, 12.08, 1.65, ZC + 0.05, L, B2);
  caja(17.15, 18.15, 12.4, 12.48, 3.35, 4.25, L, B2);
  for (let i = 0; i < 4; i++) {
    pano('frente', 18.68 + i * 0.16, 18.78 + i * 0.16, 11.65, 11.85, 1.68, 'liso', NEGRO);
    pano('frente', 17.3 + i * 0.19, 17.42 + i * 0.19, 12.05, 12.25, 3.38, 'liso', NEGRO);
  }
  ventana('frente', 18.78, 19.17, 8.7, 9.4, 1.7, { vidrio: VOSC, marco: NEGRO, grosor: 0.05, nx: 3, ny: 1 });
  for (const y of [3.6, 6.5]) {
    caja(19.35, 20.1, y, y + 0.75, 1.7, ZC, L, B2);
    ventana('frente', 19.42, 20.04, y + 0.85, y + 2.7, ZC, { vidrio: VOSC, marco: NEGRO, nx: 1, ny: 2 });
  }

  // ---------- Entrance, raised terrace and steps ----------
  caja(17.6, 21.1, 0, 1.0, ZG, ZC, L, B2);
  caja(17.6, 24.2, 0, 1.0, -0.8, ZG, L, B);
  techo(17.6, 24.2, -0.8, ZG, 1.02, 'concreto', 0x9a8c80);
  techo(17.6, 21.1, ZG, ZC, 1.02, 'concreto', 0x9a8c80);
  ventana('frente', 17.95, 20.75, 1.03, 2.86, ZC, { vidrio: VOSC, marco: NEGRO, grosor: 0.09, nx: 4, ny: 1 });
  for (let i = 0; i < 12; i++) {
    const x = 18.12 + i * 0.22;
    caja(x, x + 0.025, 1.03, 2.86, ZC - 0.06, ZC, 'metal', NEGRO);
  }
  baranda('frente', 17.65, 24.15, 1.0, -0.72, { alto: 0.9, color: NEGRO, cada: 0.16 });
  baranda('izq', -0.72, ZG, 1.0, 17.66, { alto: 0.9, color: NEGRO, cada: 0.16 });
  // semi-basement vents
  pano('frente', 18.0, 21.4, 0.3, 0.75, -0.82, 'liso', 0x1a1816);
  pano('frente', 15.0, 17.2, 0.3, 0.75, ZG - 0.02, 'liso', 0x1a1816);
  // side steps down to the right
  for (let i = 0; i < 5; i++) {
    caja(24.2 + i * 0.32, 24.52 + i * 0.32, 0, 0.84 - i * 0.165, -0.6, 0.45, 'concreto', 0xa39081);
  }
  caja(24.2, 25.8, 0, 0.5, -0.8, -0.6, L, B);

  // ---------- Left party wall ----------
  pano('izq', 1.9, 7.5, 0.2, 9.2, XL - 0.02, 'liso', 0x8fa1ac);
  pano('izq', 7.5, 15.0, 3.7, 9.2, XL - 0.02, 'liso', 0x8fa1ac);

  // ---------- Right side, with balconies ----------
  for (const [z0, z1] of [[2.9, 5.9], [9.7, 12.7]]) {
    for (const y of [3.5, 6.4]) {
      caja(XR, 28.45, y, y + 0.6, z0, z1, L, BC);
      baranda('der', z0 + 0.04, z1 - 0.04, y + 0.6, 28.38, { alto: 0.85, color: NEGRO, cada: 0.16 });
      baranda('frente', XR, 28.4, y + 0.6, z0 + 0.06, { alto: 0.85, color: NEGRO, cada: 0.16 });
      baranda('fondo', XR, 28.4, y + 0.6, z1 - 0.06, { alto: 0.85, color: NEGRO, cada: 0.16 });
      ventana('der', z0 + 0.5, z1 - 0.5, y + 0.62, y + 2.85, XR, op(3, 1));
    }
    ventana('der', z0 + 0.5, z1 - 0.5, 1.2, 3.2, XR, op(3, 1));
  }
  for (const y of [1.3, 4.5, 7.4]) {
    ventana('der', 7.0, 8.6, y, y + 1.7, XR, op(2, 1));
  }

  // ---------- Back ----------
  for (const y of [1.2, 4.45, 7.35]) {
    rejilla(11.2, 27.0, y, y + 1.85, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, op(2, 1));
    }, { margenX: 0.6, margenY: 0 });
  }
}

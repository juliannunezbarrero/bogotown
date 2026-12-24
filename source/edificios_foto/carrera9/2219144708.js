export const medidas = { ancho: 40.4, fondo: 23.5, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb29b7c, BR2 = 0xa08a6d, DK = 0x2f3338, GL = 0x53616d, GR = 0x8b8d8a, RF = 0x85827b;
  const PB = 3.2, H = 2.8;
  const Y5 = PB + 5 * H, TOP = 18;      // tall right wing
  const Y4 = PB + 4 * H, TOP4 = 15.2;   // lower left and rear volumes
  const XL = 23.95, ZF = 0.15, ZB = 22.9;
  const W = { vidrio: GL, marco: DK };

  // ---- oblique right side: t runs along the wall, o is the outward offset
  const T = 23.27;
  const P = (t, o, y) => [35.15 + 0.2058 * t + 0.9786 * o, y, ZF + 0.9786 * t - 0.2058 * o];
  const osl = (t0, t1, y0, y1, o0, o1, m, c) => {
    cuad(P(t0, o1, y0), P(t1, o1, y0), P(t1, o1, y1), P(t0, o1, y1), m, c);
    cuad(P(t0, o0, y1), P(t1, o0, y1), P(t1, o1, y1), P(t0, o1, y1), m, c);
    cuad(P(t0, o0, y0), P(t1, o0, y0), P(t1, o1, y0), P(t0, o1, y0), m, c);
    cuad(P(t0, o0, y0), P(t0, o1, y0), P(t0, o1, y1), P(t0, o0, y1), m, c);
    cuad(P(t1, o0, y0), P(t1, o1, y0), P(t1, o1, y1), P(t1, o0, y1), m, c);
  };

  // ================= RIGHT WING (tall brick volume) =================
  caja(XL, 34.1, 0, PB, 1.3, ZB, 'liso', 0x55524c);
  caja(XL, 35.1, PB, Y5, ZF, ZB, 'ladrillo', BR);
  cuad(P(0, 0, PB), P(T, 0, PB), P(T, 0, Y5), P(0, 0, Y5), 'ladrillo', BR);
  cuad([35.1, PB, ZB], P(T, 0, PB), P(T, 0, Y5), [35.1, Y5, ZB], 'ladrillo', BR);
  cuad([35.1, PB, ZF], P(0, 0, PB), P(0, 0, TOP), [35.1, TOP, ZF], 'ladrillo', BR);
  // soffit and roof
  cuad([XL, PB, ZF], P(0, 0, PB), P(T, 0, PB), [XL, PB, ZB], 'concreto', GR);
  cuad([XL, Y5 + 0.04, ZF], P(0, 0, Y5 + 0.04), P(T, 0, Y5 + 0.04), [XL, Y5 + 0.04, ZB], 'concreto', RF);
  // parapets
  caja(XL, 35.1, Y5, TOP, ZF, ZF + 0.3, 'ladrillo', BR);
  caja(XL, XL + 0.3, Y5, TOP, ZF + 0.3, ZB, 'ladrillo', BR);
  caja(XL + 0.3, 39.6, Y5, TOP, ZB - 0.3, ZB, 'ladrillo', BR);
  osl(0, T, Y5, TOP, -0.3, 0, 'ladrillo', BR);
  // thin metal coping
  caja(XL, 35.1, TOP, TOP + 0.06, ZF, ZF + 0.34, 'metal', 0x6f6a62);
  osl(0, T, TOP, TOP + 0.06, -0.34, 0.03, 'metal', 0x6f6a62);

  // recessed ground floor, front
  for (let i = 0; i < 6; i++) {
    const a = XL + 0.3 + i * 1.62;
    ventana('frente', a, a + 1.54, 0.12, 2.85, 1.3, { vidrio: GL, marco: DK, nx: i === 3 ? 2 : 1, ny: i === 3 ? 1 : 2 });
  }
  [24.1, 29.3, 34.4].forEach(x => caja(x, x + 0.4, 0, PB, 0.35, 0.75, 'concreto', GR));
  // recessed ground floor, oblique side
  osl(1.2, T, 0, PB, -1.4, -1, 'liso', 0x55524c);
  cuad([34.1, 0, 1.3], P(1.2, -1, 0), P(1.2, -1, PB), [34.1, PB, 1.3], 'liso', 0x55524c);
  cuad([34.1, 0, ZB], P(T, -1, 0), P(T, -1, PB), [34.1, PB, ZB], 'liso', 0x55524c);
  for (let i = 0; i < 9; i++) {
    const t = 1.7 + i * 2.35;
    osl(t, t + 2.1, 0.2, 2.8, -1, -0.95, 'metal', DK);
    cuad(P(t + 0.08, -0.93, 0.28), P(t + 2.02, -0.93, 0.28), P(t + 2.02, -0.93, 2.72), P(t + 0.08, -0.93, 2.72), 'vidrio', GL);
  }
  for (let i = 0; i < 5; i++) {
    const t = 0.7 + i * 5.4;
    osl(t, t + 0.4, 0, PB, -0.6, -0.2, 'concreto', GR);
  }

  // main facade: almost blank brick, one narrow horizontal slit
  ventana('frente', 31.1, 34.1, 12.75, 13.4, ZF, { vidrio: 0x3b444c, marco: DK, nx: 3 });
  // subtle slab joints in the brick
  for (let f = 1; f < 5; f++) {
    pano('frente', XL, 35.1, PB + f * H - 0.03, PB + f * H + 0.03, ZF - 0.012, 'ladrillo', BR2);
  }
  caja(XL, 35.1, PB, PB + 0.18, ZF - 0.05, ZF, 'concreto', GR);

  // oblique right facade: dark window bands separated by brick bands
  for (let f = 0; f < 5; f++) {
    const y0 = PB + f * H + 0.45, y1 = PB + (f + 1) * H - (f === 4 ? 0.1 : 0.12);
    osl(0.12, T - 0.5, y0, y1, 0, 0.05, 'metal', DK);
    for (let i = 0; i < 14; i++) {
      const t = 0.95 + i * 1.55;
      const solid = (i % 5) === 4;
      if (solid) {
        osl(t + 0.1, t + 1.45, y0, y1, 0.05, 0.14, 'liso', 0x3d4147);
      } else {
        cuad(P(t + 0.07, 0.07, y0 + 0.75), P(t + 1.48, 0.07, y0 + 0.75), P(t + 1.48, 0.07, y1 - 0.1), P(t + 0.07, 0.07, y1 - 0.1), 'vidrio', 0x71808c);
        cuad(P(t + 0.07, 0.07, y0 + 0.1), P(t + 1.48, 0.07, y0 + 0.1), P(t + 1.48, 0.07, y0 + 0.68), P(t + 0.07, 0.07, y0 + 0.68), 'vidrio', 0x3c464f);
      }
      osl(t - 0.04, t + 0.04, y0, y1, 0.05, 0.13, 'metal', 0x4a4e53);
    }
  }

  // left face of the tall wing, over the entrance court
  for (let f = 0; f < 5; f++) {
    const y = PB + f * H;
    ventana('izq', 2.6, 4.4, y + 0.8, y + 2.3, XL, { vidrio: GL, marco: DK, nx: 2 });
    ventana('izq', 7.4, 9.8, y + 0.8, y + 2.3, XL, { vidrio: GL, marco: DK, nx: 2 });
  }
  // back of the tall wing
  for (let f = 0; f < 5; f++) {
    const y = PB + f * H;
    for (let i = 0; i < 4; i++) {
      const a = 25.4 + i * 3.4;
      ventana('fondo', a, a + 2.2, y + 0.8, y + 2.4, ZB, { vidrio: GL, marco: DK, nx: 2 });
    }
  }
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 25.2 + i * 2.9, 27.2 + i * 2.9, 0.8, 2.5, ZB, W);
  }

  // roof equipment: skylight box, flue and low vents
  const R = Y5 + 0.04;
  caja(27.6, 32, R, 19.2, 3, 7.5, 'metal', 0x9aa39d);
  for (let i = 1; i < 4; i++) {
    caja(27.6 + i * 1.1 - 0.03, 27.6 + i * 1.1 + 0.03, R, 19.2, 2.95, 3, 'metal', 0x737b77);
  }
  caja(28, 28.3, 19.2, 19.7, 3.6, 3.9, 'metal', DK);
  caja(28, 29.6, 19.45, 19.65, 3.65, 3.85, 'metal', DK);
  caja(33, 34.5, R, 18.55, 2.5, 4.2, 'concreto', 0x8c867b);
  caja(28.5, 33.5, R, 19.1, 13, 18, 'ladrillo', BR2);
  caja(35.2, 36.1, R, 18.6, 10, 11, 'metal', GR);
  caja(36, 36.9, R, 18.6, 16, 17, 'metal', GR);

  // ================= LOWER VOLUMES (left wing + rear bar) =================
  const XR = 16.85, Z1 = 6.15, X2 = 7.85, ZR = 11.8, ZT = 23.3, X0 = 0.08;
  caja(X0, XR, 0, Y4, ZF, Z1, 'ladrillo', BR);
  caja(X0, X2, 0, Y4, Z1, ZR, 'ladrillo', BR);
  caja(X0, XL, 0, Y4, ZR, ZT, 'ladrillo', BR);
  techo(X0, XR, ZF, Z1, Y4 + 0.03, 'concreto', RF);
  techo(X0, X2, Z1, ZR, Y4 + 0.03, 'concreto', RF);
  techo(X0, XL, ZR, ZT, Y4 + 0.03, 'concreto', RF);
  // parapets
  caja(X0, XR, Y4, TOP4, ZF, ZF + 0.25, 'ladrillo', BR);
  caja(X0, X0 + 0.25, Y4, TOP4, ZF + 0.25, ZT, 'ladrillo', BR);
  caja(XR - 0.25, XR, Y4, TOP4, ZF + 0.25, Z1, 'ladrillo', BR);
  caja(X2, XR - 0.25, Y4, TOP4, Z1 - 0.25, Z1, 'ladrillo', BR);
  caja(X2 - 0.25, X2, Y4, TOP4, Z1 - 0.25, ZR, 'ladrillo', BR);
  caja(X2, XL, Y4, TOP4, ZR, ZR + 0.25, 'ladrillo', BR);
  caja(X0 + 0.25, XL, Y4, TOP4, ZT - 0.25, ZT, 'ladrillo', BR);
  caja(X0, XR, TOP4, TOP4 + 0.06, ZF, ZF + 0.3, 'metal', 0x6f6a62);
  // stair and lift core
  caja(10.5, 15.5, Y4, 16.8, 15, 19.5, 'ladrillo', BR2);
  caja(3, 5, Y4, 15.6, 3, 5, 'metal', GR);

  // front of the left wing
  caja(X0, XR, PB - 0.1, PB + 0.1, ZF - 0.05, ZF, 'concreto', GR);
  for (let i = 0; i < 5; i++) {
    const a = 0.75 + i * 3.2;
    ventana('frente', a, a + 2.5, 0.4, 2.8, ZF, { vidrio: GL, marco: DK, nx: 2 });
    for (let f = 0; f < 4; f++) {
      const y = PB + f * H;
      ventana('frente', a, a + 2.5, y + 0.6, y + 2.4, ZF, { vidrio: GL, marco: DK, nx: 2 });
    }
  }
  // left side, court sides and back
  for (let f = 0; f < 4; f++) {
    const y = PB + f * H;
    for (let i = 0; i < 4; i++) {
      const a = 2.2 + i * 5.4;
      ventana('izq', a, a + 1.8, y + 0.8, y + 2.3, X0, { vidrio: GL, marco: DK, nx: 2 });
    }
    ventana('der', 1.2, 2.9, y + 0.7, y + 2.4, XR, W);
    ventana('der', 3.6, 5.3, y + 0.7, y + 2.4, XR, W);
    ventana('fondo', 9.2, 11.4, y + 0.8, y + 2.3, Z1, { vidrio: GL, marco: DK, nx: 2 });
    ventana('fondo', 13.2, 15.4, y + 0.8, y + 2.3, Z1, { vidrio: GL, marco: DK, nx: 2 });
    ventana('der', 7.8, 10.2, y + 0.8, y + 2.3, X2, { vidrio: GL, marco: DK, nx: 2 });
    for (let i = 0; i < 5; i++) {
      const a = 8.7 + i * 3.05;
      ventana('frente', a, a + 2.3, y + 0.6, y + 2.4, ZR, { vidrio: GL, marco: DK, nx: 2 });
    }
    for (let i = 0; i < 7; i++) {
      const a = 1.1 + i * 3.25;
      ventana('fondo', a, a + 2.3, y + 0.7, y + 2.4, ZT, { vidrio: GL, marco: DK, nx: 2 });
    }
  }
  for (let i = 0; i < 7; i++) {
    const a = 1.1 + i * 3.25;
    ventana('fondo', a, a + 2.3, 0.8, 2.6, ZT, { vidrio: GL, marco: DK, nx: 2 });
  }
  // entrance at the back of the court, with canopy
  ventana('frente', 17.6, 23.2, 0.08, 2.75, ZR, { vidrio: GL, marco: DK, nx: 4 });
  caja(17.3, 23.6, 2.9, 3.12, 10.2, ZR, 'metal', DK);
  cuad([17.3, 2.9, 10.2], [23.6, 2.9, 10.2], [23.6, 2.9, ZR], [17.3, 2.9, ZR], 'metal', DK);
}

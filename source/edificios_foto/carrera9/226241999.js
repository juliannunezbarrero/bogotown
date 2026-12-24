export const medidas = { ancho: 27, fondo: 20.2, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xcdb797, LAD2 = 0xc2ab8b, CON = 0xaaa394, NEGRO = 0x25262a, MARCO = 0x2b2b2d;
  const MADERA = 0xa8703f, MADERA2 = 0x94602f, VID = 0x7f8a90, CORT = 0xc6c8c4, OSC = 0x3a4043;
  const W = 27, D = 20.2, XA = 2.9, XB = 19.5, ZR = 1.8, ZG = 1.0;
  const Y1 = 4.7, H = 2.9, N = 5, ROOF = 19.2, TOP = 20.2, BASE = 4.15;

  // ---------- main volumes ----------
  caja(0, W, 0, 4.45, ZG, D, 'ladrillo', LAD);
  caja(0, W, 4.45, ROOF, ZR, D, 'ladrillo', LAD);
  techo(0.2, W - 0.2, ZR, D - 0.2, ROOF + 0.01, 'concreto', 0x8f8b83);

  // roof parapets
  caja(0, 0.2, ROOF, TOP, ZR, D, 'ladrillo', LAD);
  caja(W - 0.2, W, ROOF, TOP, ZR, D, 'ladrillo', LAD);
  caja(0.2, W - 0.2, ROOF, TOP, D - 0.2, D, 'ladrillo', LAD);
  // stair and lift housing, set back from the street
  caja(10.5, 15.5, ROOF, 21.4, 9.5, 13.5, 'ladrillo', LAD2);
  caja(18.5, 20.5, ROOF, 20.3, 12, 14, 'concreto', CON);

  // triangle expressed as a flat quad
  const tri = (a, b, c, mat, col) => {
    const m = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2];
    cuad(a, b, m, c, mat, col);
  };

  // ---------- side towers with splayed window niches ----------
  const ZN = 0.45;
  const torre = (x0, x1, a0, a1, b0, b1, ancho) => {
    let y = BASE;
    for (let k = 0; k < N; k++) {
      const f = Y1 + k * H, s = f + 0.95, t = f + 2.4;
      caja(x0, x1, y, s, 0, ZR, 'ladrillo', LAD);
      caja(x0, x1, s, t, ZN, ZR, 'ladrillo', LAD);
      caja(x0, a0, s, t, 0, ZN, 'ladrillo', LAD);
      caja(a1, x1, s, t, 0, ZN, 'ladrillo', LAD);
      // left splay
      tri([a0, s, 0], [b0, s, 0], [a0, t, 0], 'ladrillo', LAD);
      tri([a0, t, 0], [b0, s, 0], [b0, t, ZN], 'ladrillo', LAD2);
      tri([b0, s, 0], [b0, s, ZN], [b0, t, ZN], 'ladrillo', LAD2);
      // right splay
      tri([a1, s, 0], [b1, s, 0], [a1, t, 0], 'ladrillo', LAD);
      tri([a1, t, 0], [b1, s, 0], [b1, t, ZN], 'ladrillo', LAD2);
      tri([b1, s, 0], [b1, s, ZN], [b1, t, ZN], 'ladrillo', LAD2);
      if (ancho) {
        const w = b1 - b0, c = [0, 0.31, 0.5, 0.67, 1];
        for (let i = 0; i < 4; i++) {
          ventana('frente', b0 + w * c[i], b0 + w * c[i + 1], s, t, ZN,
            { vidrio: (i === 0 || i === 3) ? 0xa9b0b1 : VID, marco: MARCO, grosor: 0.05 });
        }
      } else {
        ventana('frente', b0, b1, s, t, ZN, { vidrio: 0x6d7a82, marco: MARCO, grosor: 0.05 });
      }
      y = t;
    }
    caja(x0, x1, y, TOP, 0, ZR, 'ladrillo', LAD);
  };
  torre(0, XA, 0.45, 2.4, 0.8, 1.65, false);
  torre(XB, W, XB + 0.3, W - 0.2, XB + 1.35, W - 0.6, true);

  // toothed brickwork on the inner corners of the towers
  for (let y = BASE + 0.1; y < TOP - 0.15; y += 0.3) {
    caja(XA, XA + 0.06, y, y + 0.14, 0, 0.14, 'ladrillo', LAD2);
    caja(XB - 0.06, XB, y, y + 0.14, 0, 0.14, 'ladrillo', LAD2);
  }

  // ---------- slanted brick crown between the towers ----------
  cuad([XA, TOP, 0], [XB, TOP, 0], [XB, 18.75, ZR], [XA, 18.75, ZR], 'ladrillo', LAD);
  techo(XA, XB, 0, ZR, TOP, 'ladrillo', LAD);
  pano('fondo', XA, XB, ROOF, TOP, ZR, 'ladrillo', LAD);

  // ---------- recessed balconies ----------
  const tramos = [
    [3.15, 5.4], [5.45, 7.7],
    [8.35, 10.45], [10.5, 12.6], [12.65, 14.7],
    [15.1, 17.2], [17.25, 19.3]
  ];
  for (let k = 0; k < N; k++) {
    const f = Y1 + k * H;
    caja(XA, XB, f - 0.25, f, 0, ZR, 'concreto', CON);
    caja(XA, XB, f - 0.28, f + 0.04, -0.15, 0, 'metal', NEGRO);
    pano('frente', XA, XB, f + 2.35, k < N - 1 ? f + H - 0.25 : 18.75, ZR - 0.01, 'concreto', CON);
    // sliding glass doors
    for (let i = 0; i < tramos.length; i++) {
      const claro = (i + k) % 3 !== 1 && !(k === 0 && i > 4);
      ventana('frente', tramos[i][0], tramos[i][1], f + 0.02, f + 2.35, ZR,
        { vidrio: claro ? 0xb3b8b6 : VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.07 });
    }
    // black partition fins
    const techoY = k < N - 1 ? f + H - 0.25 : f + 2.4;
    caja(7.78, 8.28, f, techoY, 0.55, ZR, 'metal', 0x1d1d21);
    caja(14.75, 15.05, f, techoY, 0.75, ZR, 'metal', 0x1d1d21);
    // horizontal-bar railing
    for (let b = 0; b < 9; b++) {
      const y = f + 0.13 + b * 0.105;
      caja(XA, XB, y, y + 0.025, -0.115, -0.09, 'metal', NEGRO);
    }
    caja(XA, XB, f + 1.04, f + 1.1, -0.13, -0.07, 'metal', NEGRO);
    for (let i = 0; i <= 12; i++) {
      const x = XA + 0.02 + i * (XB - XA - 0.08) / 12;
      caja(x, x + 0.04, f, f + 1.05, -0.09, -0.05, 'metal', NEGRO);
    }
    // paired soffit spotlights
    if (k < N - 1) {
      const ys = f + H - 0.25;
      for (const x of [4.2, 6.6, 10.3, 13.6, 16.4, 18.4]) {
        caja(x, x + 0.11, ys - 0.15, ys, 0.7, 0.81, 'metal', NEGRO);
        caja(x + 0.26, x + 0.37, ys - 0.15, ys, 0.7, 0.81, 'metal', NEGRO);
      }
    }
  }
  // sales banner on the first balcony
  aviso('frente', 15.2, 17.3, Y1 + 0.3, Y1 + 1.06, -0.135, 'ULTIMAS UNIDADES EN VENTA', { fondo: 0xd9805f, tinta: 0x2a2424 });

  // ---------- ground floor: timber garage screen (left) ----------
  const GX = 8.4;
  pano('frente', 0, GX, 0, BASE, ZG - 0.01, 'liso', 0x1d1b1a);
  pano('frente', XA, GX, BASE, 4.45, ZG - 0.01, 'liso', 0x1d1b1a);
  for (const y of [0.08, 1.4, 2.5, 4.0]) {
    caja(0, GX, y, y + 0.08, 0.9, ZG, 'metal', 0x2a2623);
  }
  for (let i = 0; i < 42; i++) {
    const x = 0.02 + i * 0.2;
    const top = x > XA ? 4.45 : BASE;
    const c = i % 3 === 0 ? MADERA2 : MADERA;
    caja(x, x + 0.08, 0.05, 2.54, 0.8, 0.9, 'liso', c);
    caja(x + 0.04, x + 0.12, 2.54, top, 0.8, 0.9, 'liso', c);
    caja(x + 0.1, x + 0.18, 0.05, 1.48, 0.8, 0.9, 'liso', i % 2 ? MADERA : MADERA2);
  }
  caja(GX, GX + 0.1, 0, 4.45, 0.85, ZG, 'metal', NEGRO);

  // ---------- ground floor: lobby glazing (centre) ----------
  const P = 1.2, GT = 3.95;
  pano('frente', GX + 0.1, XB, GT, 4.45, ZG - 0.01, 'concreto', 0xb9b09c);
  caja(GX + 0.1, 12.9, 0, P, 0.9, ZG, 'ladrillo', 0xb98f6c);
  caja(14.9, XB, 0, P, 0.9, ZG, 'ladrillo', 0xb98f6c);
  const pi = [OSC, CORT, OSC, OSC];
  for (let i = 0; i < 4; i++) {
    const x = 8.55 + i * 1.09;
    ventana('frente', x, x + 1.09, P, GT, ZG, { vidrio: pi[i], marco: MARCO, grosor: 0.06 });
  }
  const pd = [CORT, CORT, 0x8d9494, CORT];
  for (let i = 0; i < 4; i++) {
    const x = 14.95 + i * 1.12;
    ventana('frente', x, x + 1.12, P, GT, ZG, { vidrio: pd[i], marco: MARCO, grosor: 0.06 });
  }
  caja(12.92, 13.12, P, GT, 0.88, ZG, 'metal', NEGRO);
  caja(14.75, 14.93, P, GT, 0.88, ZG, 'metal', NEGRO);
  // glass entrance and street number
  ventana('frente', 13.12, 14.75, P, 3.42, ZG, { vidrio: 0x343638, marco: MARCO, nx: 2, ny: 1, grosor: 0.06 });
  ventana('frente', 13.12, 14.75, 3.42, GT, ZG, { vidrio: 0x7c7c76, marco: MARCO, grosor: 0.05 });
  aviso('frente', 13.75, 14.6, 3.52, 3.84, 0.92, '96-61', { fondo: 0x9a978c, tinta: 0x151515 });
  caja(14.0, 14.04, 1.95, 2.65, 0.9, ZG, 'metal', 0xb8b8b5);

  // entrance steps
  for (let i = 0; i < 7; i++) {
    const h = P * (i + 1) / 7;
    caja(12.95, 14.9, 0, h - 0.05, -1.1 + i * 0.3, ZG, 'ladrillo', 0xb79a80);
    caja(12.92, 14.93, h - 0.05, h, -1.13 + i * 0.3, ZG, 'concreto', 0xcabca8);
  }

  // ---------- ground floor: timber screen over glass (right) ----------
  caja(XB, W, 0, 1.0, 0.8, ZG, 'ladrillo', 0xb98f6c);
  for (let i = 0; i < 4; i++) {
    const w = (W - XB - 0.1) / 4, x = XB + 0.05 + i * w;
    ventana('frente', x, x + w, 1.0, BASE, ZG, { vidrio: i === 2 ? OSC : 0x9da4a2, marco: MARCO, grosor: 0.06 });
  }
  for (const y of [1.05, 2.55, 4.0]) caja(XB, W, y, y + 0.07, 0.87, ZG, 'metal', 0x2a2623);
  for (let i = 0; i < 37; i++) {
    const x = XB + 0.03 + i * 0.2;
    const c = i % 3 === 0 ? MADERA2 : MADERA;
    caja(x, x + 0.08, 1.0, 2.6, 0.77, 0.87, 'liso', c);
    caja(x + 0.04, x + 0.12, 2.6, BASE, 0.77, 0.87, 'liso', c);
  }
  // dark steel brackets below the first balcony
  for (const x of [XA + 0.05, 5.4, 7.6, 15.0, XB - 0.35]) {
    caja(x, x + 0.25, 4.2, 4.45, 0.3, 0.55, 'metal', NEGRO);
  }

  // ---------- rear facade (inferred) ----------
  for (let k = 0; k < N; k++) {
    const f = Y1 + k * H;
    rejilla(1.2, W - 1.2, f + 0.5, f + 2.4, 6, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: i % 2 ? VID : 0xa9b0b1, marco: MARCO, nx: 2, ny: 1, saliente: 0.06 });
      pano('fondo', a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, D, 'vidrio', i % 2 ? VID : 0xa9b0b1);
    }, { margenX: 0.5, margenY: 0 });
  }
  rejilla(1.2, W - 1.2, 1.0, 3.4, 6, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, D, 'vidrio', OSC);
  }, { margenX: 0.5, margenY: 0 });
}

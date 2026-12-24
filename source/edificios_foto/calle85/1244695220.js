export const medidas = { ancho: 15.1, fondo: 26.4, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.1, R = 0.25, ZB = 14.5, XR = 12.4, ZF = 25.6;
  const crema = 0xc9b999, cremaOsc = 0xb8a57f, azul = 0x2f405f, marco = 0x3d444b;
  const negro = 0x24272a, gris = 0x8e9190, losa = 0xbdb6a6;

  // ---------- main volumes ----------
  caja(0, W, 0, 11.9, R, ZB, 'concreto', cremaOsc);
  caja(0, XR, 0, 9.2, ZB, ZF, 'concreto', 0xbfa678);
  techo(0.2, W - 0.2, 0.4, ZB - 0.2, 11.92, 'concreto', 0x77756f);
  techo(0.2, XR - 0.2, ZB + 0.05, ZF - 0.2, 9.22, 'concreto', 0x7d7a73);

  // parapets
  caja(0, 0.2, 11.9, 12.2, R, ZB, 'concreto', cremaOsc);
  caja(W - 0.2, W, 11.9, 12.2, R, ZB, 'concreto', cremaOsc);
  caja(0.2, W - 0.2, 11.9, 12.2, ZB - 0.2, ZB, 'concreto', cremaOsc);
  caja(0, 0.2, 9.2, 9.6, ZB, ZF, 'concreto', cremaOsc);
  caja(XR - 0.2, XR, 9.2, 9.6, ZB, ZF, 'concreto', cremaOsc);
  caja(0.2, XR - 0.2, 9.2, 9.6, ZF - 0.2, ZF, 'concreto', cremaOsc);

  // ---------- main facade frame ----------
  // spandrels
  caja(0, W, 3.6, 4.35, 0, R, 'concreto', crema);
  caja(0, W, 6.55, 7.25, 0, R, 'concreto', crema);
  caja(0, W, 9.3, 10.0, 0, R, 'concreto', crema);
  // window sills
  for (const y of [4.35, 7.25, 10.0]) caja(0.25, W - 0.25, y - 0.08, y, -0.08, 0.1, 'concreto', 0xd6c9ad);
  // blue beams
  caja(0, W, 6.2, 6.6, -0.14, R, 'liso', azul);
  caja(0, W, 8.98, 9.36, -0.14, R, 'liso', azul);
  caja(0, W, 11.7, 12.2, -0.2, R, 'liso', azul);
  // columns
  const cols = [[0, 0.28], [3.42, 3.86], [7.3, 7.78], [11.14, 11.6], [14.8, 15.1]];
  for (const [a, b] of cols) caja(a, b, 3.6, 11.7, -0.05, R, 'concreto', crema);

  // ---------- upper windows: 4 bays x 3 floors ----------
  const vanos = [[0.28, 3.42], [3.86, 7.3], [7.78, 11.14], [11.6, 14.8]];
  const pisos = [[4.35, 6.2], [7.25, 8.98], [10.0, 11.7]];
  const vidrios = [
    [0x7d878b, 0x858d8f, 0x596265, 0x565e60],
    [0x65504a, 0x6d4f47, 0x7f8380, 0x5c6467],
    [0xb3bdc0, 0xaeb5b6, 0x4c565b, 0x505a5f]
  ];
  for (let f = 0; f < 3; f++) {
    const [y0, y1] = pisos[f];
    for (let b = 0; b < 4; b++) {
      const [a0, a1] = vanos[b];
      const s = 0.62, v = vidrios[f][b];
      ventana('frente', a0, a0 + s, y0, y1, R, {vidrio: 0x49545a, marco: marco, grosor: 0.06, nx: 1, ny: 2});
      ventana('frente', a1 - s, a1, y0, y1, R, {vidrio: 0x49545a, marco: marco, grosor: 0.06, nx: 1, ny: 2});
      if (f === 0) {
        // security grilles on the first upper floor
        const rej = b < 2 ? 0x8f9696 : 0x9a9c94;
        ventana('frente', a0 + s, a1 - s, y0, y1, R, {vidrio: v, marco: marco, grosor: 0.06});
        const g0 = a0 + s + 0.06, g1 = a1 - s - 0.06;
        const n = b < 2 ? 9 : 8, m = b < 2 ? 2 : 5;
        for (let i = 1; i < n; i++) {
          const x = g0 + (g1 - g0) * i / n;
          caja(x - 0.012, x + 0.012, y0, y1, R - 0.1, R - 0.075, 'metal', rej);
        }
        for (let j = 1; j < m; j++) {
          const y = y0 + (y1 - y0) * j / m;
          caja(g0 - 0.06, g1 + 0.06, y - 0.012, y + 0.012, R - 0.1, R - 0.05, 'metal', rej);
        }
      } else {
        ventana('frente', a0 + s, a1 - s, y0, y1, R, {vidrio: v, marco: marco, grosor: 0.06, nx: (f === 1 && b < 2) ? 2 : 1, ny: 1});
      }
    }
  }
  // rental signs on the glass
  aviso('frente', 1.75, 2.75, 10.45, 11.45, 0.18, 'ARRIENDO', {fondo: 0xdfe8ee, tinta: 0x2e62a8});
  aviso('frente', 9.15, 9.95, 8.0, 8.6, 0.18, 'SE ARRIENDA', {fondo: 0xf0e6e6, tinta: 0xb8404a});
  aviso('frente', 12.45, 13.95, 7.5, 8.75, 0.18, 'ARRIENDA', {fondo: 0xeeeef4, tinta: 0x443a94});

  // ---------- ground floor, left: restaurant with dark awning ----------
  caja(0, 0.28, 0, 3.6, 0, R, 'concreto', crema);
  caja(5.0, 5.3, 0, 3.6, 0, R, 'concreto', crema);
  caja(6.6, 6.9, 0, 3.6, 0, R, 'concreto', crema);
  caja(0.28, 5.0, 0, 0.5, 0.05, R, 'liso', 0x3a3431);
  ventana('frente', 0.28, 1.9, 0.5, 3.3, R, {vidrio: 0x2f3435, marco: negro, nx: 2, ny: 2});
  ventana('frente', 1.9, 3.1, 0.5, 3.3, R, {vidrio: 0x3a3630, marco: 0x4b3526, nx: 2, ny: 1});
  ventana('frente', 3.1, 5.0, 0.5, 3.3, R, {vidrio: 0x2f3435, marco: negro, nx: 2, ny: 2});
  caja(0.28, 5.0, 3.3, 3.6, 0.05, R, 'liso', 0x2c2b2d);
  const toldo = 0x2b2d33;
  inclinado(0, 5.1, 2.95, -1.4, 3.7, -0.02, 'liso', toldo);
  pano('frente', 0, 5.1, 2.65, 2.95, -1.4, 'liso', 0x35373d);
  for (const x of [0.01, 5.09]) {
    cuad([x, 2.65, -1.4], [x, 2.95, -1.4], [x, 3.7, 0], [x, 2.65, 0], 'liso', toldo);
  }

  // blue street door to the upper floors
  caja(5.3, 6.6, 0, 2.6, 0.1, R, 'metal', 0x2c3f68);
  caja(5.93, 5.97, 0.05, 2.55, 0.07, 0.12, 'metal', 0x1c2944);
  caja(6.05, 6.1, 0.95, 1.25, 0.03, 0.12, 'metal', 0xb0b2b0);
  ventana('frente', 5.3, 6.6, 2.6, 3.6, R, {vidrio: 0x3c474d, marco: 0x2c3f68, nx: 3, ny: 1});

  // ---------- ground floor, right: projecting glazed shopfront ----------
  const ZS = -0.75;
  caja(6.9, W, 0, 3.3, ZS, R, 'liso', 0x3b3b39);
  const tramos = [[6.95, 8.75], [8.75, 10.45], [11.75, 13.4], [13.4, 15.05]];
  for (const [a, b] of tramos) {
    ventana('frente', a, b, 0.2, 3.2, ZS, {vidrio: 0x4a5250, marco: negro, grosor: 0.07, nx: 4, ny: 4});
  }
  // entrance
  ventana('frente', 10.45, 11.75, 2.4, 3.2, ZS, {vidrio: 0x4a5250, marco: negro, nx: 3, ny: 1});
  ventana('frente', 10.45, 11.75, 0.03, 2.4, ZS, {vidrio: 0x25292a, marco: negro, grosor: 0.09, nx: 2, ny: 1});
  caja(11.15, 11.19, 0.9, 1.3, ZS - 0.12, ZS, 'metal', 0xa8aaa8);
  ventana('izq', ZS + 0.05, 0, 0.2, 3.2, 6.9, {vidrio: 0x4a5250, marco: negro, nx: 1, ny: 4});
  // pale canopy slab
  caja(6.5, W, 3.3, 3.55, -1.35, 0.05, 'concreto', losa);
  caja(6.5, W, 3.27, 3.34, -1.4, -1.3, 'metal', 0x6f6d68);

  // ---------- right side: stained blank party wall ----------
  pano('der', R, ZB, 0, 1.1, W - 0.001 + 0.001, 'concreto', 0xa3926f);
  // ---------- rear wing, right side ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.0 + f * 2.95;
    for (let i = 0; i < 3; i++) {
      const z = 16 + i * 3.2;
      ventana('der', z, z + 1.8, y, y + 1.5, XR, {vidrio: 0x556066, marco: 0x6b3b2c, nx: 2, ny: 2});
      caja(XR, XR + 0.08, y - 0.1, y, z - 0.1, z + 1.9, 'concreto', 0xa3634a);
    }
  }
  // ---------- back ----------
  rejilla(0.6, XR - 0.6, 0.7, 9.0, 4, 3, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 1) {
      caja(a0 + 0.6, a1 - 0.6, 0, 2.3, ZF, ZF + 0.06, 'metal', 0x4a4e52);
    } else {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x5a656a, marco: marco, nx: 3, ny: 1});
    }
  }, {margenX: 0.45, margenY: 0.6});
  // top-floor windows above the rear wing
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 1.3 + i * 3.7, 3.7 + i * 3.7, 10.0, 11.4, ZB, {vidrio: 0x5a656a, marco: marco, nx: 3, ny: 1});
  }

  // ---------- rooftop ----------
  // set-back grey light structure
  caja(1.7, 7.6, 11.9, 14.7, 4.8, 11, 'metal', gris);
  caja(1.55, 7.75, 14.7, 14.9, 4.65, 11.15, 'metal', 0x747877);
  for (let i = 0; i <= 12; i++) {
    const x = 1.75 + i * 0.475;
    caja(x, x + 0.05, 11.9, 14.7, 4.73, 4.8, 'metal', 0x7b7f7e);
  }
  ventana('der', 6, 8.5, 12.9, 14.1, 7.6, {vidrio: 0x5a656a, marco: marco, nx: 3, ny: 1});
  // slatted pergola next to it
  for (const x of [7.75, 8.5]) for (const z of [3.2, 4.5]) caja(x, x + 0.07, 11.9, 13.5, z, z + 0.07, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) caja(7.65, 8.67, 13.5, 13.56, 3.15 + i * 0.26, 3.25 + i * 0.26, 'metal', 0x6a6d6e);

  // black water tanks
  const tanque = (cx, cz, r, y0, y1) => {
    const p = [];
    for (let i = 0; i < 10; i++) {
      const t = i * Math.PI / 5;
      p.push([Math.cos(t), Math.sin(t)]);
    }
    const q = (i, k, y) => [cx + p[i % 10][0] * r * k, y, cz + p[i % 10][1] * r * k];
    for (let i = 0; i < 10; i++) {
      cuad(q(i, 0.86, y0), q(i + 1, 0.86, y0), q(i + 1, 1, y1), q(i, 1, y1), 'liso', 0x222427);
      cuad(q(i, 1, y1), q(i + 1, 1, y1), q(i + 1, 0.3, y1 + 0.2), q(i, 0.3, y1 + 0.2), 'liso', 0x2d3033);
    }
    caja(cx - r * 0.3, cx + r * 0.3, y1 + 0.1, y1 + 0.24, cz - r * 0.3, cz + r * 0.3, 'liso', 0x222427);
  };
  caja(8.8, 12.0, 11.9, 12.1, 1.5, 3.0, 'concreto', 0x8d897f);
  tanque(9.45, 2.25, 0.55, 12.1, 13.0);
  tanque(10.65, 2.25, 0.55, 12.1, 13.0);
  tanque(12.6, 5.2, 0.6, 11.9, 12.9);

  // flues and antenna
  caja(8.05, 8.25, 11.9, 14.4, 2.3, 2.5, 'metal', 0x5b5550);
  caja(7.98, 8.32, 14.4, 14.55, 2.23, 2.57, 'metal', 0x45413d);
  caja(7.45, 7.62, 11.9, 13.9, 2.6, 2.77, 'metal', 0x6a625b);
  caja(7.39, 7.68, 13.9, 14.03, 2.54, 2.83, 'metal', 0x45413d);
  caja(11.6, 11.64, 11.9, 14.2, 3.6, 3.64, 'metal', 0x8b8d8e);
  caja(11.15, 12.1, 14.0, 14.03, 3.6, 3.63, 'metal', 0x8b8d8e);
  for (let i = 0; i < 5; i++) caja(11.2 + i * 0.2, 11.22 + i * 0.2, 14.0, 14.03, 3.35, 3.88, 'metal', 0x8b8d8e);
  // stair head at the back of the roof
  caja(10.6, 13.4, 11.9, 14.1, 9.5, 13, 'concreto', 0xb5a789);
  caja(10.5, 13.5, 14.1, 14.25, 9.4, 13.1, 'concreto', 0x8d897f);
  caja(11.4, 12.3, 11.9, 13.9, 9.44, 9.5, 'metal', 0x4a4e52);
}

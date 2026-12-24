export const medidas = { ancho: 18.1, fondo: 17.7, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x9c5b46, L2 = 0x8a4e3c, N = 0x26282d, B = 0xbabebb, T = 0xa9573b, G = 0x55575a;
  const persiana = 0x9aa5ad, vid = 0x5f6c76, M = 0x17181b;
  const bandas = [[0.7, 1.25], [3.5, 4.0], [6.1, 6.6], [8.7, 9.2]];
  const pisos = [[1.25, 3.5], [4.0, 6.1], [6.6, 8.7]];

  // ---------- main volumes ----------
  caja(0.35, 6.2, 0, 9.2, 0.32, 17.6, 'ladrillo', L);
  caja(6.2, 7.5, 0, 9.2, 0.75, 17.6, 'ladrillo', L);
  caja(7.5, 15.0, 0, 9.2, 4.35, 17.6, 'ladrillo', L);
  caja(15.0, 17.9, 0, 9.2, 11.82, 17.6, 'ladrillo', L);

  // ---------- black floor bands ----------
  bandas.forEach(([y0, y1], i) => {
    if (i < 3) {
      caja(0.3, 6.24, y0, y1, 0.24, 17.64, 'liso', N);
      caja(6.2, 7.54, y0, y1, 0.71, 17.64, 'liso', N);
    }
    if (i === 0) {
      caja(7.5, 11.15, y0, y1, 4.3, 4.4, 'liso', N);
    } else {
      caja(7.5, 8.88, y0, y1, 4.3, 4.4, 'liso', N);
      caja(10.32, 11.15, y0, y1, 4.3, 4.4, 'liso', N);
    }
    caja(11.12, 15.05, y0, y1, 4.15, 4.4, 'liso', N);
    caja(14.95, 15.05, y0, y1, 4.15, 11.85, 'liso', N);
    caja(17.85, 17.95, y0, y1, 11.78, 17.64, 'liso', N);
    caja(7.5, 17.95, y0, y1, 17.55, 17.64, 'liso', N);
  });
  // left wing cornice under the terrace
  caja(0.22, 6.32, 8.7, 9.25, 0.16, 17.66, 'liso', N);
  caja(6.2, 7.6, 8.7, 9.25, 0.6, 17.66, 'liso', N);

  // ---------- white rendered panels ----------
  pisos.forEach(([y0, y1]) => {
    caja(0.35, 4.9, y0, y1, 0.27, 0.4, 'liso', B);
    caja(11.15, 15.0, y0, y1, 4.2, 4.4, 'liso', B);
  });

  // ---------- narrow windows beside the white panels ----------
  [[2.15, 3.5], [4.75, 6.1], [7.35, 8.7]].forEach(([y0, y1], i) => {
    const o = { vidrio: vid, marco: M, grosor: 0.05, nx: i === 2 ? 1 : 2, ny: i === 2 ? 2 : 4 };
    ventana('frente', 6.24, 6.7, y0, y1, 0.75, o);
    ventana('frente', 10.72, 11.13, y0, y1, 4.35, o);
    pano('frente', 6.24, 6.7, y0 - 0.22, y0, 0.735, 'ladrillo', L2);
    pano('frente', 10.72, 11.13, y0 - 0.22, y0, 4.335, 'ladrillo', L2);
  });

  // ---------- staggered windows in the recess ----------
  [[4.95, 6.1], [7.55, 8.7]].forEach(([y0, y1]) => {
    ventana('frente', 7.56, 8.6, y0, y1, 4.35, { vidrio: persiana, marco: M, grosor: 0.05 });
    pano('frente', 7.56, 8.6, y0 - 0.22, y0, 4.335, 'ladrillo', L2);
  });
  [3.3, 5.9, 8.5].forEach(y => {
    ventana('frente', 9.0, 10.2, y, y + 1.35, 4.35, { vidrio: persiana, marco: M, grosor: 0.05 });
    pano('frente', 8.95, 10.25, y - 0.22, y, 4.335, 'ladrillo', L2);
    pano('frente', 8.95, 10.25, y + 1.35, y + 1.55, 4.335, 'ladrillo', L2);
  });

  // ---------- entrance: door, number, steps, planter ----------
  caja(7.5, 8.75, 1.2, 3.5, 4.29, 4.4, 'metal', M);
  ventana('frente', 7.58, 8.07, 1.25, 3.4, 4.29, { vidrio: persiana, marco: M, grosor: 0.06 });
  ventana('frente', 8.17, 8.68, 1.25, 3.4, 4.29, { vidrio: persiana, marco: M, grosor: 0.06 });
  caja(7.56, 8.7, 1.95, 2.08, 4.2, 4.3, 'liso', 0x8a4a2c);
  aviso('frente', 7.75, 8.65, 4.12, 4.34, 4.33, '130-15', { fondo: L, tinta: 0x1a1a1a });
  caja(8.98, 9.14, 4.42, 4.6, 4.24, 4.36, 'metal', M);
  for (let i = 0; i < 6; i++) {
    caja(7.5, 9.0, 0, 0.2 * (i + 1), 0.95 + i * 0.3, 1.25 + i * 0.3, 'concreto', 0x77706a);
  }
  caja(7.5, 9.0, 0, 1.2, 2.75, 4.35, 'ladrillo', L2);
  // stepped planter wall next to the steps
  for (let i = 0; i < 4; i++) {
    const z = 0.95 + i * 0.45, h = 0.65 + i * 0.27;
    caja(9.0, 9.4, 0, h, z, z + 0.45, 'ladrillo', L);
    caja(8.98, 9.42, h - 0.35, h - 0.08, z, z + 0.45, 'liso', N);
    baranda('izq', z, z + 0.45, h, 9.05, { alto: 0.6, color: M, cada: 0.15 });
  }
  caja(9.0, 11.0, 0, 1.6, 2.75, 4.35, 'ladrillo', L);
  caja(8.98, 11.03, 0.7, 1.2, 2.71, 4.35, 'liso', N);
  techo(9.1, 10.9, 2.85, 4.3, 1.62, 'liso', 0x3e4a2c);
  baranda('frente', 9.0, 11.0, 1.6, 2.8, { alto: 0.7, color: M, cada: 0.16 });

  // ---------- left side facade ----------
  const izq = [[0.5, 4.2, 3], [5.0, 6.9, 2], [7.6, 9.4, 2], [10.2, 12.8, 2], [13.6, 16.8, 3]];
  pisos.forEach(([y0, y1], p) => {
    izq.forEach(([a, b, n], k) => {
      ventana('izq', a, b, y0 + 0.35, y1, 0.35, { vidrio: (k + p) % 3 === 1 ? persiana : vid, marco: M, nx: n });
      if (p > 0) baranda('izq', a, b, y0 + 0.35, 0.27, { alto: 0.6, color: M, cada: 0.16 });
    });
  });

  // ---------- right side facade ----------
  pisos.forEach(([y0, y1], p) => {
    const y = y0 + (p ? 0.4 : 0.2);
    ventana('der', 4.6, 8.4, y, y1, 15.0, { vidrio: vid, marco: M, nx: 3 });
    ventana('der', 9.2, 10.75, y, y1, 15.0, { vidrio: persiana, marco: M, nx: 2 });
    ventana('der', 10.95, 11.6, y, y1, 15.0, { vidrio: vid, marco: M });
    ventana('der', 12.1, 13.4, y, y1, 17.9, { vidrio: vid, marco: M, nx: 2 });
    ventana('der', 13.9, 17.0, y, y1, 17.9, { vidrio: persiana, marco: M, nx: 3 });
    if (p > 0) {
      baranda('der', 4.6, 8.4, y, 15.08, { alto: 0.55, color: M, cada: 0.16 });
      baranda('der', 9.2, 10.75, y, 15.08, { alto: 0.55, color: M, cada: 0.16 });
      baranda('der', 13.9, 17.0, y, 17.98, { alto: 0.55, color: M, cada: 0.16 });
    }
  });
  // rear right wing: blank black wall over a brick ground floor
  caja(15.0, 17.9, 3.5, 9.2, 11.77, 11.9, 'liso', N);
  caja(15.0, 17.9, 0.7, 1.25, 11.77, 11.9, 'liso', N);
  ventana('frente', 15.4, 17.6, 1.5, 3.2, 11.82, { vidrio: persiana, marco: M, nx: 4, ny: 2 });

  // ---------- back facade ----------
  pisos.forEach(([y0, y1]) => {
    [[1.2, 3.6], [4.9, 6.6], [8.0, 10.4], [11.6, 13.3], [14.6, 17.0]].forEach(([a, b]) => {
      ventana('fondo', a, b, y0 + 0.45, y1, 17.6, { vidrio: vid, marco: M, nx: 2 });
    });
  });

  // ---------- roofs / terraces over the third floor ----------
  techo(0.35, 6.2, 0.32, 17.6, 9.27, 'concreto', 0x7d6a60);
  techo(6.2, 7.5, 0.75, 17.6, 9.27, 'concreto', 0x7d6a60);
  techo(7.5, 17.9, 11.82, 17.6, 9.22, 'concreto', 0x7d6a60);
  const r = { alto: 0.95, color: M, cada: 0.16 };
  baranda('frente', 0.35, 6.2, 9.25, 0.32, r);
  baranda('der', 0.32, 0.8, 9.25, 6.2, r);
  baranda('frente', 6.2, 7.45, 9.25, 0.8, r);
  baranda('der', 0.8, 2.3, 9.25, 7.45, r);
  baranda('izq', 0.32, 17.5, 9.25, 0.4, r);
  baranda('fondo', 0.4, 17.8, 9.2, 17.5, { alto: 0.95, color: M, cada: 0.25 });
  baranda('der', 16.8, 17.5, 9.2, 17.8, r);

  // ---------- fourth floor, left side, set back ----------
  caja(2.0, 7.5, 9.2, 11.7, 2.3, 16.5, 'ladrillo', L);
  caja(1.7, 7.5, 11.2, 11.75, 2.15, 16.7, 'liso', N);
  ventana('frente', 2.5, 5.2, 9.35, 11.15, 2.3, { vidrio: vid, marco: M, nx: 3 });
  [[2.7, 5.6, 3], [6.4, 8.6, 2], [9.4, 12.2, 3], [13.0, 16.0, 3]].forEach(([a, b, n]) => {
    ventana('izq', a, b, 9.4, 11.15, 2.0, { vidrio: vid, marco: M, nx: n });
  });
  // fourth floor, rear
  caja(7.5, 17.0, 9.2, 11.5, 11.82, 16.8, 'ladrillo', L);
  caja(7.5, 17.1, 11.3, 11.6, 11.8, 16.9, 'liso', N);
  ventana('der', 12.2, 16.4, 9.8, 11.2, 17.0, { vidrio: persiana, marco: M, nx: 4 });
  [[3.0, 6.0]].forEach(([a, b]) => ventana('fondo', a, b, 9.6, 11.1, 16.5, { vidrio: vid, marco: M, nx: 3 }));
  [[8.5, 11.5], [13.0, 16.0]].forEach(([a, b]) => ventana('fondo', a, b, 9.6, 11.2, 16.8, { vidrio: vid, marco: M, nx: 3 }));

  // ---------- upper blocks ----------
  caja(3.2, 7.5, 11.7, 13.7, 2.3, 13.0, 'ladrillo', L);
  caja(7.5, 11.76, 9.2, 13.7, 4.35, 11.82, 'ladrillo', L);
  caja(3.1, 7.6, 13.65, 13.9, 2.2, 13.1, 'liso', N);
  caja(7.5, 11.82, 13.65, 13.88, 4.12, 11.9, 'liso', N);
  techo(3.3, 7.4, 2.4, 12.9, 13.92, 'concreto', G);
  techo(7.4, 11.7, 4.3, 11.8, 13.91, 'concreto', G);
  // tiled skirt over the left eave
  cuad([1.7, 11.75, 2.3], [1.7, 11.75, 13.0], [3.2, 12.7, 13.0], [3.2, 12.7, 2.3], 'ladrillo', T);
  cuad([1.7, 11.75, 2.3], [3.2, 11.75, 2.3], [3.2, 12.7, 2.3], [1.7, 11.75, 2.3], 'ladrillo', L);
  cuad([1.7, 11.75, 13.0], [3.2, 11.75, 13.0], [3.2, 12.7, 13.0], [1.7, 11.75, 13.0], 'ladrillo', L);
  techo(1.7, 7.5, 13.0, 16.7, 11.77, 'concreto', G);

  // ---------- right gable and tiled mansard ----------
  const xs = y => 15.0 - (y - 9.2) * 0.72;
  caja(11.15, xs(11.2), 9.2, 11.2, 4.2, 4.4, 'liso', B);
  cuad([xs(11.2), 9.2, 4.2], [15.0, 9.2, 4.2], [xs(11.2), 11.2, 4.2], [xs(11.2), 11.2, 4.2], 'liso', B);
  caja(10.4, xs(11.7), 11.2, 11.7, 4.15, 4.4, 'liso', N);
  cuad([xs(11.7), 11.2, 4.15], [xs(11.2), 11.2, 4.15], [xs(11.7), 11.7, 4.15], [xs(11.7), 11.7, 4.15], 'liso', N);
  caja(10.4, 11.76, 11.7, 13.7, 4.2, 4.4, 'ladrillo', L);
  cuad([11.76, 11.7, 4.2], [xs(11.7), 11.7, 4.2], [11.76, 13.7, 4.2], [11.76, 13.7, 4.2], 'ladrillo', L);
  cuad([15.0, 9.2, 4.12], [15.0, 9.2, 11.82], [11.76, 13.7, 11.82], [11.76, 13.7, 4.12], 'ladrillo', T);
  cuad([11.76, 9.2, 11.82], [15.0, 9.2, 11.82], [11.76, 13.7, 11.82], [11.76, 13.7, 11.82], 'ladrillo', L);
  // black verge along the gable
  cuad([15.05, 9.2, 4.12], [14.83, 9.2, 4.12], [11.6, 13.7, 4.12], [11.82, 13.7, 4.12], 'liso', N);
  // tile courses
  for (let i = 1; i < 14; i++) {
    const y = 9.2 + i * 0.2;
    if (y > 9.6 && y < 11.5) {
      caja(xs(y) - 0.06, xs(y) + 0.03, y, y + 0.05, 4.2, 5.2, 'liso', L2);
      caja(xs(y) - 0.06, xs(y) + 0.03, y, y + 0.05, 11.2, 11.8, 'liso', L2);
    } else {
      caja(xs(y) - 0.06, xs(y) + 0.03, y, y + 0.05, 4.2, 11.8, 'liso', L2);
    }
  }
  // brick upper wall behind the mansard, with coping
  caja(11.7, 12.6, 12.0, 13.4, 4.6, 11.7, 'ladrillo', L);
  caja(11.7, 12.7, 13.35, 13.6, 4.5, 11.8, 'liso', N);
  // long window set in the mansard
  caja(13.0, 14.6, 9.65, 11.4, 5.2, 11.2, 'liso', N);
  ventana('der', 5.3, 7.3, 9.75, 11.3, 14.6, { vidrio: persiana, marco: M });
  ventana('der', 7.3, 8.7, 9.75, 11.3, 14.6, { vidrio: vid, marco: M });
  ventana('der', 8.7, 9.7, 9.75, 11.3, 14.6, { vidrio: vid, marco: M });
  ventana('der', 9.7, 11.1, 9.75, 11.3, 14.6, { vidrio: persiana, marco: M });
  // fourth floor narrow window
  ventana('frente', 10.72, 11.13, 9.85, 11.18, 4.35, { vidrio: persiana, marco: M, grosor: 0.05, ny: 2 });

  // ---------- projecting black balcony ----------
  caja(7.5, 11.5, 11.1, 11.75, 2.3, 4.35, 'liso', N);
  baranda('frente', 7.5, 11.45, 11.75, 2.36, r);
  baranda('der', 2.36, 4.2, 11.75, 11.45, r);
  ventana('frente', 8.0, 10.0, 11.8, 13.4, 4.35, { vidrio: vid, marco: M, nx: 3 });

  // ---------- arched windows ----------
  const arco = (x0, x1, y0, y1, z) => {
    const c = (x0 + x1) / 2, R = (x1 - x0) / 2, n = 10;
    ventana('frente', x0, x1, y0, y1, z, { vidrio: vid, marco: M, grosor: 0.05, nx: 4, ny: 2 });
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const P = (q, t, d) => [c + q * Math.cos(t), y1 + q * Math.sin(t), z - d];
      cuad([c, y1, z - 0.02], P(R, a, 0.02), P(R, b, 0.02), [c, y1, z - 0.02], 'vidrio', vid);
      cuad(P(R - 0.05, a, 0.05), P(R + 0.05, a, 0.05), P(R + 0.05, b, 0.05), P(R - 0.05, b, 0.05), 'metal', M);
    }
    [-0.5, 0, 0.5].forEach(k => {
      caja(c + k * R - 0.02, c + k * R + 0.02, y1, y1 + R * Math.sqrt(1 - k * k), z - 0.05, z, 'metal', M);
    });
  };
  arco(10.52, 11.62, 11.95, 12.9, 4.2);
  arco(6.0, 7.1, 11.95, 12.9, 2.3);

  // ---------- small details on the facade ----------
  caja(7.5, 7.56, 4.0, 6.6, 4.24, 4.3, 'liso', 0xd5d7d6);
  caja(11.6, 11.75, 5.75, 5.87, 4.0, 4.2, 'metal', M);
  caja(11.6, 11.8, 3.25, 3.37, 4.0, 4.2, 'metal', 0xd0d2d2);
  caja(7.3, 7.5, 4.95, 5.2, 0.62, 0.76, 'metal', 0xd8dada);
  caja(10.78, 11.05, 4.1, 4.35, 4.26, 4.36, 'liso', 0xc3bfb4);
  caja(11.2, 11.75, 0.45, 1.15, 4.02, 4.2, 'metal', M);
  // rainwater pipe on the right corner
  caja(15.0, 15.08, 0, 9.2, 4.16, 4.26, 'metal', M);
  // water tank on the rear roof
  caja(13.2, 14.5, 11.6, 12.9, 13.2, 14.5, 'liso', 0x1d1e20);
}

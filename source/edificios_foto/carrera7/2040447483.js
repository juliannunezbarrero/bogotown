export const medidas = { ancho: 18.5, fondo: 21.8, alto: 29.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xc9c5ba, BRI = 0x8b604b, RIB = 0x75503f, DARK = 0x2b2f31;
  const GL = [0x9fb4b8, 0x8aa3aa, 0xb4c3c2, 0x7d969f];
  const X0 = 0.4, X1 = 18.3, Z0 = 0.2, ZB = 18.6, ZC = 20.1;
  const G = 3.3, H = 3.0, N = 8, S = 0.5;
  const TOP = G + N * H; // 27.3

  // ---------- Recessed ground floor ----------
  caja(0.6, 17, 0, G, 2.2, 18.5, 'concreto', 0x8f887c);
  caja(9.3, 17, 0, G, 18.5, 20, 'concreto', 0x8f887c);
  caja(0.5, 1.2, 0, G, 0.3, 2.2, 'concreto', 0xb3aa9a);
  caja(10.6, 12.6, 0, G, 0.3, 2.2, 'concreto', 0xb3aa9a);
  caja(17.5, 18, 0, G, 0.6, 1.1, 'concreto', 0xb3aa9a);
  caja(17.5, 18, 0, G, 9, 9.5, 'concreto', 0xb3aa9a);
  caja(17.5, 18, 0, G, 17.6, 18.1, 'concreto', 0xb3aa9a);
  caja(12.6, 18.2, 0, 0.95, 0.25, 0.5, 'ladrillo', 0xa47a58);
  caja(12.6, 18.25, 0.95, 1.05, 0.2, 0.55, 'concreto', CON);
  ventana('frente', 1.5, 6.4, 0.3, 3.0, 2.2, {vidrio: 0x46545a, marco: DARK, nx: 4});
  ventana('frente', 7.0, 9.6, 0.05, 2.8, 2.2, {vidrio: 0x54646a, marco: DARK, nx: 2});
  caja(6.8, 9.8, 2.85, 3.0, 1.1, 2.2, 'metal', DARK);
  ventana('frente', 12.9, 16.8, 0.3, 3.0, 2.2, {vidrio: 0x46545a, marco: DARK, nx: 3});
  ventana('der', 2.5, 8.5, 0.3, 3.0, 17, {vidrio: 0x46545a, marco: DARK, nx: 4});
  ventana('der', 10, 14, 0.9, 3.0, 17, {vidrio: 0x46545a, marco: DARK, nx: 3});
  ventana('fondo', 10.5, 15.5, 0.4, 2.8, 20, {vidrio: 0x46545a, marco: DARK, nx: 3});

  // ---------- Upper brick volume, open at the two right-hand corners ----------
  caja(X0, 15.5, G, TOP, Z0, ZB, 'ladrillo', BRI);
  caja(15.5, X1, G, TOP, 2.5, ZB, 'ladrillo', BRI);
  caja(9.2, 16.6, G, TOP, ZB, ZC, 'ladrillo', BRI);

  // Concrete slab bands
  for (let k = 0; k <= N; k++) {
    const y = G + k * H, t = k === N ? 0.3 : S;
    caja(0.3, 18.4, y, y + t, 0.08, 18.7, 'concreto', CON);
    caja(9.1, 18.4, y, y + t, 18.7, 20.2, 'concreto', CON);
  }

  // Front windows, floor by floor (bottom to top)
  const F = [
    [[5.6, 6.6], [9.2, 11.2], [12.2, 14.0]],
    [[5.9, 7.0], [8.9, 11.4], [12.4, 13.9]],
    [[5.6, 6.7], [9.0, 11.4], [12.5, 13.8]],
    [[5.6, 6.6], [8.6, 11.0], [12.2, 14.0]],
    [[4.9, 6.7], [8.5, 10.6], [12.2, 14.2]],
    [[4.3, 6.1], [7.4, 9.3], [11.2, 14.0]],
    [[4.1, 5.1], [6.6, 8.6], [9.9, 12.0], [13.4, 14.6]],
    [[4.3, 6.2], [7.5, 9.3], [11.2, 14.0]]
  ];
  const R = [
    [[5.6, 6.5], [8.2, 9.0], [11.0, 12.0], [14.2, 15.4]],
    [[6.2, 7.0], [8.8, 9.8], [12.0, 12.8], [14.6, 15.6]]
  ];
  const L = [
    [[4.4, 5.3], [7.0, 7.9], [9.6, 11.2], [13.2, 14.1]],
    [[5.0, 6.4], [8.0, 8.9], [10.8, 11.7], [13.6, 15.0]]
  ];
  const B = [
    [[1.6, 3.4], [5.6, 7.6]],
    [[2.4, 3.6], [5.0, 7.4]]
  ];
  const C = [
    [[10.2, 11.4], [13.0, 15.4]],
    [[10.6, 12.8], [14.4, 15.6]]
  ];

  // Vertical relief of the brick panels
  const ribs = (cara, a, b, y0, y1) => {
    const n = Math.floor((b - a) / 0.55);
    if (n < 1) return;
    const st = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + (i + 0.5) * st;
      if (cara === 'frente') caja(c - 0.06, c + 0.06, y0, y1, Z0 - 0.05, Z0 + 0.05, 'ladrillo', RIB);
      else caja(X1 - 0.05, X1 + 0.05, y0, y1, c - 0.06, c + 0.06, 'ladrillo', RIB);
    }
  };
  const panel = (cara, list, a, b, y0, y1) => {
    let s = a;
    for (const w of list) { ribs(cara, s + 0.08, w[0] - 0.08, y0, y1); s = w[1]; }
    ribs(cara, s + 0.08, b - 0.08, y0, y1);
  };

  for (let k = 0; k < N; k++) {
    const y = G + k * H, f = y + S, a = f + 0.02, b = y + H - 0.02;
    const o = k % 2;
    const win = (cara, w, p, s) => ventana(cara, w[0], w[1], a, b, p, {
      vidrio: GL[(k * 3 + s) % 4], marco: DARK, nx: w[1] - w[0] > 1.7 ? 2 : 1
    });

    // Front facade and glazed left corner
    F[k].forEach((w, i) => win('frente', w, Z0, i));
    win('frente', [X0 + 0.02, 2.5], Z0, 2);
    win('izq', [Z0 + 0.02, 2.4], X0, 2);
    panel('frente', F[k], 2.5, 15.5, f, y + H);

    // Right facade
    R[o].forEach((w, i) => win('der', w, X1, i + 1));
    win('der', [2.55, 4.1], X1, 0);
    win('der', [16.9, 18.55], X1, 2);
    panel('der', R[o], 4.1, 16.9, f, y + H);

    // Left facade
    L[o].forEach((w, i) => win('izq', w, X0, i));
    win('izq', [16.4, 18.4], X0, 1);

    // Back
    B[o].forEach((w, i) => win('fondo', w, ZB, i));
    C[o].forEach((w, i) => win('fondo', w, ZC, i + 1));

    // Front-right corner balcony
    ventana('frente', 15.6, 18.25, a, b, 2.5, {vidrio: 0x71878e, marco: DARK, nx: 3});
    ventana('der', 0.35, 2.4, a, b, 15.5, {vidrio: 0x7d9299, marco: DARK, nx: 2});
    baranda('frente', 15.55, 18.3, f, 0.18, {alto: 1.05, color: 0x6f7a7f, vidrio: 0x8fabba});
    baranda('der', 0.2, 2.5, f, 18.3, {alto: 1.05, color: 0x6f7a7f, vidrio: 0x8fabba});

    // Back-right corner balcony
    ventana('fondo', 16.7, 18.25, a, b, ZB, {vidrio: 0x71878e, marco: DARK, nx: 2});
    baranda('der', 18.65, 20.05, f, 18.3, {alto: 1.05, color: 0x6f7a7f, vidrio: 0x8fabba});
    baranda('fondo', 16.65, 18.3, f, 20.1, {alto: 1.05, color: 0x6f7a7f, vidrio: 0x8fabba});
  }

  // ---------- Parapet and flat roof ----------
  const P0 = TOP + 0.3, P1 = TOP + 0.85;
  caja(0.3, 18.4, P0, P1, 0.08, 0.38, 'concreto', CON);
  caja(0.3, 0.6, P0, P1, 0.38, 18.7, 'concreto', CON);
  caja(18.1, 18.4, P0, P1, 0.38, 20.2, 'concreto', CON);
  caja(0.6, 9.4, P0, P1, 18.4, 18.7, 'concreto', CON);
  caja(9.1, 9.4, P0, P1, 18.7, 20.2, 'concreto', CON);
  caja(9.4, 18.1, P0, P1, 19.9, 20.2, 'concreto', CON);
  techo(0.6, 18.1, 0.38, 18.4, P0 + 0.02, 'concreto', 0x8d8b85);
  techo(9.4, 18.1, 18.4, 19.9, P0 + 0.02, 'concreto', 0x8d8b85);
  // Set-back lift and stair core, with services
  caja(7, 11.5, P0, 29.5, 9, 13.5, 'concreto', 0xb5b1a7);
  caja(6.9, 11.6, 29.5, 29.6, 8.9, 13.6, 'concreto', CON);
  pano('frente', 8, 8.9, P0 + 0.03, 29.4, 8.98, 'metal', 0x5b6063);
  caja(12.6, 14, P0, 28.5, 10, 11.4, 'metal', 0x9a9d9e);
  caja(4, 5.2, P0, 28.4, 11, 12.2, 'metal', 0x9a9d9e);
}

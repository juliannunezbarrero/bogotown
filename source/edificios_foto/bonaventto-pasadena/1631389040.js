export const medidas = { ancho: 21, fondo: 9.1, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdddddb, W2 = 0xd0d0ce, N = 0x1b1c20, R = 0x4a4645;
  const X0 = 5.5, X1 = 20.95, ZB = 8.85;
  const top = x => 10.3 - 0.4 * (x - X0);

  // openings in the main facade: x0, x1, y0, y1, depth
  const H = [
    [7.9, 8.7, 5.76, 6.5, 0.18],
    [9.1, 9.9, 5.76, 6.5, 0.18],
    [11.4, 14.3, 3.7, 5.0, 0.16],
    [11.4, 14.5, 1.5, 2.3, 0.16],
    [14.7, 16.5, 0, 2.3, 1.1],
    [17.1, 17.7, 3.62, 4.3, 0.22],
    [18.0, 18.6, 3.62, 4.3, 0.22]
  ];

  // stucco front wall, built in strips around the openings
  const xs = [X0, 7.9, 8.7, 9.1, 9.9, 11.4, 14.3, 14.5, 14.7, 16.5, 17.1, 17.7, 18.0, 18.6, X1];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], m = (a + b) / 2;
    const hs = H.filter(h => m > h[0] && m < h[1]).sort((p, q) => p[2] - q[2]);
    let y = 0;
    for (const h of hs) {
      if (h[2] > y) pano('frente', a, b, y, h[2], 0, 'concreto', W);
      y = h[3];
    }
    cuad([a, y, 0], [b, y, 0], [b, top(b), 0], [a, top(a), 0], 'concreto', W);
  }

  // reveals of the openings
  for (const [a, b, y0, y1, d] of H) {
    cuad([a, y0, 0], [a, y0, d], [a, y1, d], [a, y1, 0], 'concreto', W2);
    cuad([b, y0, 0], [b, y0, d], [b, y1, d], [b, y1, 0], 'concreto', W2);
    cuad([a, y1, 0], [b, y1, 0], [b, y1, d], [a, y1, d], 'concreto', W2);
    if (y0 > 0) cuad([a, y0, 0], [b, y0, 0], [b, y0, d], [a, y0, d], 'concreto', W2);
  }

  // small upper windows on the left
  const chica = { vidrio: 0x9aa6a8, marco: N, grosor: 0.06, saliente: 0.05 };
  ventana('frente', 7.9, 8.7, 5.76, 6.5, 0.18, chica);
  ventana('frente', 9.1, 9.9, 5.76, 6.5, 0.18, chica);

  // large upper window: narrow sash plus wide pane
  ventana('frente', 11.4, 12.05, 3.7, 5.0, 0.16, { vidrio: 0x7f8e8e, marco: N, grosor: 0.08, saliente: 0.08 });
  ventana('frente', 12.05, 14.3, 3.7, 5.0, 0.16, { vidrio: 0x9a9d9d, marco: N, grosor: 0.08, saliente: 0.08 });
  caja(11.33, 14.55, 3.54, 3.7, -0.14, 0.16, 'liso', N);

  // ground floor window
  const baja = { vidrio: 0x30383c, marco: N, grosor: 0.07, saliente: 0.07 };
  ventana('frente', 11.4, 12.6, 1.5, 2.3, 0.16, baja);
  ventana('frente', 12.6, 13.8, 1.5, 2.3, 0.16, baja);
  ventana('frente', 13.8, 14.5, 1.5, 2.3, 0.16, baja);
  caja(11.35, 14.62, 1.34, 1.5, -0.16, 0.16, 'liso', N);

  // small windows on the right
  const der = { vidrio: 0x555e62, marco: N, grosor: 0.05, saliente: 0.05, nx: 2 };
  ventana('frente', 17.1, 17.7, 3.62, 4.3, 0.22, der);
  ventana('frente', 18.0, 18.6, 3.62, 4.3, 0.22, der);

  // recessed entrance
  caja(14.7, 16.5, 0, 0.14, 0.02, 1.1, 'ladrillo', 0x8a4a38);
  pano('frente', 14.7, 16.5, 0, 2.3, 1.1, 'liso', 0x202124);
  caja(14.78, 15.7, 0.14, 2.22, 1.04, 1.1, 'liso', 0x141518);
  caja(15.55, 15.6, 0.95, 1.25, 0.98, 1.05, 'metal', 0xa8a8a4);
  ventana('frente', 15.76, 16.44, 0.14, 2.22, 1.1, { vidrio: 0x2a3033, marco: N, grosor: 0.05, saliente: 0.05 });

  // house number plate
  caja(15.65, 15.98, 2.44, 2.58, -0.03, 0.0, 'liso', 0x2f4a45);

  // brick plinth
  caja(X0, 11.33, 0, 1.03, -0.05, 0.02, 'ladrillo', 0x9c4e3c);

  // security camera
  caja(10.44, 10.58, 5.62, 5.76, -0.05, 0, 'metal', 0x77787a);
  caja(10.49, 10.53, 5.7, 6.05, -0.09, -0.04, 'metal', 0x3a3b3e);
  caja(10.43, 10.59, 6.03, 6.24, -0.28, -0.03, 'metal', 0x8b8c8e);

  // side and back walls of the main volume
  pano('izq', 0, ZB, 0, top(X0), X0, 'concreto', W);
  pano('der', 0, ZB, 0, top(X1), X1, 'concreto', W);
  cuad([X0, 0, ZB], [X1, 0, ZB], [X1, top(X1), ZB], [X0, top(X0), ZB], 'concreto', W);

  // single-pitch roof with thin black edge
  const zf = -0.07, zb = ZB + 0.02, xr = 21, t = 0.07, g = 0.1;
  const ya = top(X0), yb = top(xr);
  cuad([X0, ya + t, zf], [xr, yb + t, zf], [xr, yb + t, zb], [X0, ya + t, zb], 'liso', R);
  cuad([X0, ya - g, zf], [xr, yb - g, zf], [xr, yb + t, zf], [X0, ya + t, zf], 'liso', N);
  cuad([X0, ya - g, zf], [xr, yb - g, zf], [xr, yb - g, 0], [X0, ya - g, 0], 'liso', N);
  cuad([X0, ya - g, zb], [xr, yb - g, zb], [xr, yb + t, zb], [X0, ya + t, zb], 'liso', N);
  cuad([xr, yb - g, zf], [xr, yb - g, zb], [xr, yb + t, zb], [xr, yb + t, zf], 'liso', N);
  cuad([X0, ya - g, zf], [X0, ya - g, zb], [X0, ya + t, zb], [X0, ya + t, zf], 'liso', N);

  // white chimney
  caja(19.1, 19.8, 4.2, 6.4, 0.8, 1.5, 'concreto', W);
  caja(19.2, 19.7, 6.4, 6.46, 0.9, 1.4, 'liso', 0x3a3a3c);

  // lower wing, set back on the left
  caja(0, X0, 0, 5.5, 4.4, 8.78, 'concreto', W);
  techo(0.15, X0, 4.55, 8.63, 5.52, 'liso', 0x77756f);
  caja(0, X0, 5.5, 5.62, 4.4, 4.55, 'liso', N);
  caja(0, X0, 5.5, 5.62, 8.63, 8.78, 'liso', N);
  caja(0, 0.15, 5.5, 5.62, 4.55, 8.63, 'liso', N);
  const ala = { vidrio: 0x4a5559, marco: N, nx: 2 };
  ventana('frente', 0.9, 2.5, 3.6, 4.8, 4.4, ala);
  ventana('frente', 3.2, 4.8, 3.6, 4.8, 4.4, ala);
  ventana('frente', 0.9, 2.9, 1.1, 2.3, 4.4, ala);
  caja(3.6, 4.6, 0, 2.25, 4.35, 4.4, 'liso', 0x232427);

  // right side
  ventana('der', 2.6, 4.4, 1.0, 2.3, X1, { vidrio: 0x3d474b, marco: N, saliente: 0.04, nx: 2 });
  ventana('der', 5.6, 7.4, 1.0, 2.3, X1, { vidrio: 0x3d474b, marco: N, saliente: 0.04, nx: 2 });

  // left side, above the wing
  ventana('izq', 5.8, 7.2, 6.6, 7.7, X0, { vidrio: 0x5a666a, marco: N, nx: 2 });

  // back
  const atras = { vidrio: 0x465156, marco: N, nx: 2 };
  ventana('fondo', 1.2, 2.8, 3.6, 4.8, 8.78, { vidrio: 0x465156, marco: N, saliente: 0.02, nx: 2 });
  ventana('fondo', 6.8, 8.8, 6.1, 7.3, ZB, atras);
  for (const a of [6.8, 10.2, 13.6]) ventana('fondo', a, a + 2, 3.6, 4.9, ZB, atras);
  for (const a of [6.8, 10.2, 17.2]) ventana('fondo', a, a + 2.2, 0.9, 2.3, ZB, atras);
  ventana('fondo', 13.6, 15.8, 0.05, 2.3, ZB, atras);
}

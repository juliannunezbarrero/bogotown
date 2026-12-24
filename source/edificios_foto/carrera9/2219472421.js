export const medidas = { ancho: 19.4, fondo: 36.2, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaea, CAPA = 0xdcdedd, MARCO = 0xf0f0ec, CREMA = 0xb9bd9c;
  const CUBIERTA = 0xa3a39e, SOFITO = 0xc4c6c4;
  const OSCURO = 0x3b4047, CORTINA = 0x71665c, AZUL = 0x4b5f86, PERSIANA = 0x675c50;
  const YB = 2.5, YT = 14.0, PISO = 2.65, S0 = 3.8, HV = 1.4;
  const X0 = 0.6, XD = 18.98, XD2 = 19.18, ZC = 7.5, ZF = 35.2, ZE = 29.9;

  // ---------- stepped street facade, left to right [x, z] ----------
  const P = [
    [X0, 0.6], [3.0, 0.3], [3.7, 1.7], [6.7, 1.8], [7.4, 3.2], [10.4, 3.3],
    [11.0, 4.7], [14.1, 4.8], [14.7, 6.2], [17.4, 6.55], [17.55, 6.95],
    [18.1, 7.02], [18.25, 7.42], [XD, ZC]
  ];
  const largo = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
  // point at t metres along A->B, displaced o metres outward
  const pt = (A, B, t, o) => {
    const L = largo(A, B), dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    return [A[0] + dx * t + dz * o, A[1] + dz * t - dx * o];
  };
  const cara = (A, B, t0, t1, y0, y1, o, mat, col) => {
    const a = pt(A, B, t0, o), b = pt(A, B, t1, o);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  // projecting strip: face, top and underside
  const tira = (A, B, t0, t1, y0, y1, o, mat, col) => {
    cara(A, B, t0, t1, y0, y1, o, mat, col);
    const a = pt(A, B, t0, o), b = pt(A, B, t1, o), c = pt(A, B, t1, 0), d = pt(A, B, t0, 0);
    cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]], mat, col);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [d[0], y0, d[1]], mat, col);
  };
  // window on an oblique wall
  const vano = (A, B, t0, t1, y0, y1, montantes, col) => {
    cara(A, B, t0, t1, y0, y1, 0.035, 'vidrio', col);
    tira(A, B, t0 - 0.03, t1 + 0.03, y0 - 0.07, y0, 0.09, 'liso', MARCO);
    tira(A, B, t0, t1, y1 - 0.05, y1, 0.06, 'liso', 0x8b8a84);
    for (const m of montantes) tira(A, B, m - 0.035, m + 0.035, y0, y1 - 0.05, 0.06, 'liso', MARCO);
  };

  for (let i = 0; i < P.length - 1; i++) {
    const A = P[i], B = P[i + 1], L = largo(A, B);
    cara(A, B, 0, L, YB, YT, 0, 'liso', BLANCO);
    tira(A, B, 0, L + 0.04, YT - 0.42, YT, 0.08, 'liso', CAPA);
    cuad([A[0], YT, A[1]], [B[0], YT, B[1]], [B[0], YT, ZC], [A[0], YT, ZC], 'concreto', CUBIERTA);
    cuad([A[0], YB, A[1]], [B[0], YB, B[1]], [B[0], YB, ZC], [A[0], YB, ZC], 'liso', SOFITO);
  }
  cuad([X0, YB, 0.6], [X0, YB, ZC], [X0, YT, ZC], [X0, YT, 0.6], 'liso', BLANCO);

  // ---------- main solid volumes ----------
  caja(X0, 17.7, YB, YT, ZC, ZF, 'liso', BLANCO);
  caja(17.7, XD, YB, YT, ZC, 20, 'liso', BLANCO);
  caja(17.7, XD2, YB, YT, 20, ZE, 'liso', BLANCO);

  // corner windows of the bays: they wrap front face and return
  const bahias = [
    { s: 0, ini: 0.25, m: [0.29, 1.0], r: [1.38] },
    { s: 2, ini: 1.35, m: [1.39, 1.75], r: [1.38] },
    { s: 4, ini: 1.35, m: [1.39, 1.75], r: [1.05, 1.38] },
    { s: 6, ini: 1.85, m: [1.89, 2.4], r: [1.38] }
  ];
  for (let k = 0; k < 4; k++) {
    const y0 = S0 + PISO * k, y1 = y0 + HV;
    bahias.forEach((b, n) => {
      const A = P[b.s], B = P[b.s + 1], C = P[b.s + 2];
      const L = largo(A, B), R = largo(B, C);
      let c1 = OSCURO, c2 = 0x4a4743;
      if (k === 3) { c1 = n === 3 ? AZUL : PERSIANA; c2 = n === 3 ? 0x5c6064 : 0x5b4c3d; }
      else if (n === 3 || (n === 2 && k === 2)) { c1 = CORTINA; c2 = 0x625a50; }
      vano(A, B, b.ini, L + 0.02, y0, y1, b.m, c1);
      vano(B, C, -0.02, R - 0.14, y0, y1, b.r, c2);
    });
    // fifth bay: plain window centred on the front wall
    vano(P[8], P[9], 0.7, 2.15, y0, y1, [0.73, 1.75, 2.12],
      k === 3 ? AZUL : (k === 0 ? OSCURO : CORTINA));
  }

  // ---------- long side facades: continuous ribbon windows ----------
  const tonos = [OSCURO, CORTINA, 0x4b4a49, 0x625850, 0x424a55];
  const cinta = (lado, p, tramos, desf) => {
    for (let k = 0; k < 4; k++) {
      const y0 = S0 + PISO * k, y1 = y0 + (k === 3 ? 1.6 : HV);
      tramos.forEach((t, i) => {
        ventana(lado, t[0], t[1], y0, y1, p, {
          vidrio: tonos[(i * 2 + k * 3 + desf) % tonos.length],
          marco: MARCO, grosor: 0.06, saliente: 0.05, nx: t[2] || 1
        });
      });
    }
  };
  cinta('der', XD, [[7.8, 9.9], [9.9, 12.0], [12.0, 14.2], [14.45, 16.4], [16.4, 17.0], [17.0, 19.75]], 0);
  cinta('der', XD2, [[20.25, 22.6], [22.6, 25.1], [25.1, 27.6], [27.6, 29.65]], 1);
  cinta('izq', X0, [[1.9, 4.3], [4.3, 6.7], [6.7, 9.1], [9.5, 12.2], [12.2, 14.9],
    [15.3, 18.0], [18.0, 20.7], [21.1, 23.8], [23.8, 26.5], [26.9, 29.4], [29.4, 31.9], [31.9, 34.7]], 2);
  cinta('der', 17.7, [[31.4, 33.8, 2]], 3);
  cinta('fondo', ZF, [[1.6, 4.0, 2], [4.8, 7.2, 2], [8.0, 10.4, 2], [11.2, 13.6, 2], [14.4, 16.8, 2]], 1);

  // roof edge bands on the sides and back
  caja(0.1, X0, YT - 0.4, YT, 0.62, ZF, 'liso', CAPA);
  caja(XD, XD + 0.08, YT - 0.38, YT, ZC, 20, 'liso', CAPA);
  caja(XD2, XD2 + 0.06, YT - 0.38, YT, 20.2, ZE, 'liso', CAPA);
  caja(X0, 17.7, YT - 0.38, YT, ZF, ZF + 0.08, 'liso', CAPA);

  // ---------- recessed ground floor ----------
  const bajos = [
    [1.2, 2.7, 1.1], [2.7, 6.4, 2.5], [6.4, 10.1, 4.0], [10.1, 13.8, 5.5]
  ];
  for (const b of bajos) {
    caja(b[0], b[1], 0, YB, b[2], 8.2, 'liso', CREMA);
    const c = (b[0] + b[1]) / 2, w = Math.min(0.95, (b[1] - b[0]) / 2 - 0.2);
    ventana('frente', c - w, c + w, 0.95, 2.3, b[2], { vidrio: 0x2f3330, marco: 0x55564e, nx: 2 });
  }
  caja(1.2, 17.1, 0, YB, 7.9, 34.5, 'liso', CREMA);
  caja(13.8, 18.3, 0, YB, 7.9, 29.3, 'liso', CREMA);
  // glazed entrance and side light
  ventana('frente', 14.3, 15.9, 0.05, 2.3, 7.9, { vidrio: 0x2f3330, marco: 0x3a3a38, nx: 2 });
  ventana('frente', 16.5, 17.9, 0.95, 2.3, 7.9, { vidrio: 0x2f3330, marco: 0x55564e, nx: 2 });
  for (let i = 0; i < 6; i++) {
    const z = 9.2 + i * 3.4;
    ventana('der', z, z + 1.9, 0.7, 2.3, 18.3, { vidrio: 0x2f3330, marco: 0x55564e, nx: 2 });
  }
  for (let i = 0; i < 8; i++) {
    const z = 3.0 + i * 3.9;
    ventana('izq', z, z + 1.9, 0.9, 2.3, 1.2, { vidrio: 0x2f3330, marco: 0x55564e, nx: 2 });
  }
  for (let i = 0; i < 4; i++) {
    const x = 2.2 + i * 3.8;
    ventana('fondo', x, x + 1.9, 0.9, 2.3, 34.5, { vidrio: 0x2f3330, marco: 0x55564e, nx: 2 });
  }

  // ---------- flat roof and rooftop volumes ----------
  techo(X0 + 0.2, 17.6, ZC, ZF - 0.2, YT + 0.02, 'concreto', CUBIERTA);
  techo(17.6, XD - 0.15, ZC, ZE - 0.2, YT + 0.02, 'concreto', CUBIERTA);
  caja(8.5, 14.5, YT, 15.2, 13.5, 21, 'liso', 0xe2e4e3);
  caja(8.4, 14.6, 15.2, 15.35, 13.4, 21.1, 'liso', CAPA);
  ventana('der', 15.5, 16.7, 14.35, 15.0, 14.5, { vidrio: OSCURO, marco: MARCO });
  // antennas, dish and vents
  caja(13.9, 13.95, 15.35, 15.9, 14.2, 14.25, 'metal', 0x77797a);
  caja(13.7, 14.15, 15.72, 15.76, 14.2, 14.25, 'metal', 0x77797a);
  caja(13.6, 13.66, 15.35, 15.65, 18.6, 18.66, 'metal', 0x77797a);
  cuad([13.63, 15.45, 18.35], [13.63, 15.45, 18.91], [13.8, 15.88, 18.91], [13.8, 15.88, 18.35], 'metal', 0x8d9092);
  caja(17.0, 17.5, YT, 14.4, 26.0, 26.5, 'metal', 0x4a4b4c);
  caja(5.0, 5.5, YT, 14.4, 24.0, 24.5, 'metal', 0x6a6b6c);
}

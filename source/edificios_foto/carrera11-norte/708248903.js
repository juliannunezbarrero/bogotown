export const medidas = { ancho: 26.3, fondo: 25.4, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe8e9eb, SOMBRA = 0xd3d4d6, OSC = 0x2b2927, JUNTA = 0x9b9c9e;
  const VID = [0x6d7072, 0x858078, 0x757a80, 0x8d8779];
  const LAD = 0x70483c, PISO = 0x96847a;
  const YB = 3.6, YR = 14.9, YT = 15.6, PASO = 2.75, S0 = 1.9, HV = 1.5;

  // outline, clockwise seen from the front-left corner
  const P = [
    [0.75, 0.1], [7.5, 1.0], [7.9, 0.1], [13.1, 1.7], [18.3, 0.1], [18.7, 1.0],
    [25.55, 0.15], [25.3, 7.3], [26.2, 9.4], [25.5, 13], [25.9, 17.2], [25.2, 18],
    [25.5, 25.2], [18.9, 24.35], [18.5, 25.25], [13, 24.2], [7.7, 24.4], [7.3, 24.0],
    [0.75, 25.0], [0.95, 17.2], [0.45, 16.5], [0.8, 12], [0.1, 8], [0.75, 7.2]
  ];
  const N = P.length;
  // bay edges -> side of the recess under them (0 front, 1 right, 2 back, 3 left)
  const bahia = { 1: 0, 2: 0, 3: 0, 4: 0, 7: 1, 8: 1, 9: 1, 10: 1, 13: 2, 14: 2, 15: 2, 16: 2, 19: 3, 20: 3, 21: 3, 22: 3 };
  const retorno = { 1: 1, 4: 1, 7: 1, 10: 1, 13: 1, 16: 1, 19: 1, 22: 1 };
  const adentro = (p, g) => g === 0 ? [p[0], 2.5] : g === 1 ? [25, p[1]] : g === 2 ? [p[0], 24] : [1, p[1]];
  const largo = (A, B) => Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1]));

  // rectangle on an oblique wall, from s0 to s1 metres, pushed out by o
  function placa(A, B, s0, s1, y0, y1, o, mat, col) {
    const L = largo(A, B), dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    const X = s => A[0] + dx * s + dz * o, Z = s => A[1] + dz * s - dx * o;
    cuad([X(s0), y0, Z(s0)], [X(s1), y0, Z(s1)], [X(s1), y1, Z(s1)], [X(s0), y1, Z(s0)], mat, col);
  }
  function repisa(A, B, s0, s1, y, o) {
    const L = largo(A, B), dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    const q = (s, e) => [A[0] + dx * s + dz * e, y, A[1] + dz * s - dx * e];
    cuad(q(s0, 0), q(s1, 0), q(s1, o), q(s0, o), 'metal', OSC);
  }
  function vent(A, B, s0, s1, y0, y1, cortes, tono, reja) {
    placa(A, B, s0, s1, y0, y1, 0.03, 'metal', OSC);
    const w = s1 - s0, c = [0].concat(cortes, [1]);
    for (let i = 0; i < c.length - 1; i++) {
      placa(A, B, s0 + w * c[i] + 0.045, s0 + w * c[i + 1] - 0.045, y0 + 0.08, y1 - 0.08, 0.055, 'vidrio', VID[(tono + i) % 4]);
    }
    placa(A, B, s0, s1, y0 - 0.04, y0 + 0.05, 0.085, 'metal', OSC);
    repisa(A, B, s0, s1, y0 + 0.05, 0.085);
    placa(A, B, s0, s1, y1 - 0.05, y1 + 0.03, 0.085, 'metal', OSC);
    repisa(A, B, s0, s1, y1 - 0.05, 0.085);
    if (reja) {
      const n = Math.round(w / 0.24);
      for (let i = 1; i < n; i++) placa(A, B, s0 + w * i / n - 0.012, s0 + w * i / n + 0.012, y0, y1, 0.075, 'metal', 0xaaa595);
      placa(A, B, s0, s1, y0 + 0.72, y0 + 0.75, 0.078, 'metal', 0xaaa595);
    }
  }

  // solid core
  caja(1.4, 24.6, 0, YR - 0.03, 2.7, 23.8, 'liso', BLANCO);

  // window layout of the flat blocks: [start, end, mullions]
  const L = i => largo(P[i], P[(i + 1) % N]);
  const bloque = {
    0: [[0, 2.9, [0.8]]],
    5: [[L(5) - 2.9, L(5), [0.2]]],
    6: [[0, 1.9, [0.75]], [4.0, 6.4, [0.62]]],
    11: [[0.9, 3.3, [0.38]], [L(11) - 1.9, L(11), [0.25]]],
    12: [[0, 2.9, [0.8]]],
    17: [[L(17) - 2.9, L(17), [0.2]]],
    18: [[0, 1.9, [0.75]], [4.4, 6.8, [0.62]]],
    23: [[L(23) - 6.4, L(23) - 4.0, [0.38]], [L(23) - 1.9, L(23), [0.25]]]
  };

  const C = [13, 12.7];
  const enc = (p, k) => [C[0] + (p[0] - C[0]) * k, C[1] + (p[1] - C[1]) * k];
  for (let i = 0; i < N; i++) {
    const A = P[i], B = P[(i + 1) % N], len = L(i);
    const esBahia = bahia[i] !== undefined;
    placa(A, B, 0, len, esBahia ? YB : 0, YT, 0, 'liso', BLANCO);

    // roof, parapet cap and inner parapet face
    const a = enc(A, 0.982), b = enc(B, 0.982), a2 = enc(A, 0.78), b2 = enc(B, 0.78);
    cuad([A[0], YT, A[1]], [B[0], YT, B[1]], [b[0], YT, b[1]], [a[0], YT, a[1]], 'liso', 0xc4c6c8);
    cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [b[0], YT, b[1]], [a[0], YT, a[1]], 'liso', SOMBRA);
    cuad([A[0], YR, A[1]], [B[0], YR, B[1]], [b2[0], YR, b2[1]], [a2[0], YR, a2[1]], 'concreto', 0x9c9a95);

    if (esBahia) {
      const g = bahia[i], ia = adentro(A, g), ib = adentro(B, g);
      cuad([A[0], YB, A[1]], [B[0], YB, B[1]], [ib[0], YB, ib[1]], [ia[0], YB, ia[1]], 'liso', 0xbfc0c1);
      for (let k = 1; k < 5; k++) {
        const y = S0 + PASO * k;
        vent(A, B, 0.03, len - 0.03, y, y + HV + 0.1, retorno[i] ? (len > 1.5 ? [0.62] : []) : [0.45, 0.54], i + k, false);
      }
    } else {
      for (let k = 0; k < 5; k++) {
        const y = S0 + PASO * k;
        placa(A, B, 0, len, y - 0.02, y + 0.015, 0.014, 'liso', JUNTA);
        bloque[i].forEach((v, j) => vent(A, B, v[0], v[1], y, y + HV, v[2], i + k + j, k === 0));
      }
      bloque[i].forEach(v => {
        const s = v[0] < 0.01 ? v[1] : v[0];
        placa(A, B, s - 0.012, s + 0.012, 0, YT, 0.012, 'liso', 0xb9babc);
      });
    }
  }

  // recessed ground floor under the bays
  caja(7.5, 18.7, 0, YB, 2.5, 2.75, 'liso', BLANCO);
  caja(24.55, 25, 0, YB, 7.3, 18, 'liso', BLANCO);
  caja(7.3, 18.9, 0, YB, 23.75, 24, 'liso', BLANCO);
  caja(1, 1.45, 0, YB, 7.2, 17.2, 'liso', BLANCO);
  const cierre = (p, q) => cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], YB, q[1]], [p[0], YB, p[1]], 'liso', SOMBRA);
  cierre(P[1], [7.5, 2.5]);
  cierre(P[5], [18.7, 2.5]);
  cierre(P[7], [25, 7.3]);
  cierre(P[11], [25, 18]);
  cierre(P[13], [18.9, 24]);
  cierre(P[19], [1, 17.2]);
  cierre(P[23], [1, 7.2]);

  // entrance: landing, steps, dark door, windows and columns
  caja(7.9, 18.5, 0, 0.95, 0.3, 2.5, 'ladrillo', LAD);
  techo(7.9, 18.5, 0.3, 2.5, 0.965, 'concreto', PISO);
  for (let i = 0; i < 4; i++) {
    caja(9.4, 13.8, 0, 0.19 * (i + 1), -1.2 + 0.375 * i, 0.3, 'ladrillo', 0x85594a);
    techo(9.4, 13.8, -1.2 + 0.375 * i, -1.2 + 0.375 * (i + 1), 0.19 * (i + 1) + 0.01, 'concreto', PISO);
  }
  caja(9.2, 9.4, 0, 1.05, -1.2, 0.3, 'ladrillo', LAD);
  caja(13.8, 14.0, 0, 1.05, -1.2, 0.3, 'ladrillo', LAD);
  baranda('izq', -1.15, 0.3, 1.05, 9.3, { alto: 0.75, color: 0xa9abac, cada: 0.7 });
  baranda('der', -1.15, 0.3, 1.05, 13.9, { alto: 0.75, color: 0xa9abac, cada: 0.7 });
  baranda('frente', 14.0, 18.4, 0.95, 0.38, { alto: 0.85, color: 0xa9abac, cada: 1.1 });
  ventana('frente', 7.9, 11.1, 1.5, 3.4, 2.5, { vidrio: 0x77736a, marco: OSC, nx: 3, ny: 1 });
  ventana('frente', 11.8, 14.3, 0.97, 3.45, 2.5, { vidrio: 0x22262b, marco: 0x1c1b1a, nx: 3, ny: 1, grosor: 0.09 });
  ventana('frente', 14.9, 18.4, 1.5, 3.4, 2.5, { vidrio: 0x6b6962, marco: OSC, nx: 3, ny: 1 });
  caja(11.25, 11.6, 0.95, YB, 1.6, 2.0, 'liso', BLANCO);
  caja(14.45, 14.8, 0.95, YB, 1.6, 2.0, 'liso', BLANCO);

  // ground floor windows on the other sides
  [[8.2, 11.6], [13.2, 16.8]].forEach(v => {
    ventana('der', v[0], v[1], 1.2, 3.3, 25, { vidrio: 0x5d625f, marco: OSC, nx: 3, ny: 1 });
    ventana('izq', v[0], v[1], 1.2, 3.3, 1, { vidrio: 0x5d625f, marco: OSC, nx: 3, ny: 1 });
  });
  [[8.2, 11.4], [14.8, 18]].forEach(v =>
    ventana('fondo', v[0], v[1], 1.5, 3.3, 24, { vidrio: 0x6b6962, marco: OSC, nx: 3, ny: 1 }));

  // set-back roof lounge with its glazed terrace
  caja(3.6, 11, YR - 0.05, 17.4, 4.2, 16.8, 'liso', BLANCO);
  techo(3.5, 11.1, 4.1, 16.9, 17.42, 'concreto', 0xa3a19c);
  ventana('frente', 4, 10.6, 15.1, 17.1, 4.2, { vidrio: 0x6d7478, marco: OSC, nx: 5, ny: 1 });
  ventana('izq', 4.6, 10.2, 15.1, 17.1, 3.6, { vidrio: 0x6d7478, marco: OSC, nx: 4, ny: 1 });
  ventana('izq', 10.8, 16.4, 15.1, 17.1, 3.6, { vidrio: 0x6d7478, marco: OSC, nx: 4, ny: 1 });

  // glass balustrade standing on the parapet
  [[0, 1], [23, 0], [22, 23], [21, 22], [20, 21], [2, 3]].forEach(e => {
    const A = enc(P[e[0]], 0.99), B = enc(P[e[1]], 0.99), len = largo(A, B), n = Math.max(1, Math.round(len / 1.3));
    placa(A, B, 0, len, YT - 0.02, 16.4, 0, 'vidrio', 0xa9b7bd);
    placa(A, B, 0, len, 16.38, 16.44, 0.01, 'metal', 0x8d9092);
    for (let i = 0; i <= n; i++) {
      const s = Math.min(len - 0.03, Math.max(0.03, len * i / n));
      placa(A, B, s - 0.025, s + 0.025, YT - 0.02, 16.42, 0.015, 'metal', 0x8d9092);
    }
  });

  // awning wrapping the front-left corner
  const TOLDO = 0xa79d8a, HIERRO = 0x4b443c;
  const x0 = 1.15, x1 = 10.8, xi = 3.65, z0 = 1.8, zi = 4.25, z1 = 16.8, ya = 16.9, yb = 17.5;
  cuad([x0, ya, z0], [x1, ya, z0], [x1, yb, zi], [xi, yb, zi], 'liso', TOLDO);
  cuad([x0, ya, z0], [xi, yb, zi], [xi, yb, z1], [x0, ya, z1], 'liso', TOLDO);
  caja(x0, x1, ya - 0.1, ya + 0.02, z0, z0 + 0.08, 'metal', HIERRO);
  caja(x0, x0 + 0.08, ya - 0.1, ya + 0.02, z0, z1, 'metal', HIERRO);
  for (let i = 0; i <= 6; i++) {
    const x = xi + (x1 - xi) * i / 6;
    cuad([x, ya - 0.1, z0], [x, yb - 0.1, zi], [x, yb + 0.03, zi], [x, ya + 0.03, z0], 'metal', HIERRO);
  }
  for (let i = 0; i <= 10; i++) {
    const z = zi + (z1 - zi) * i / 10;
    cuad([x0, ya - 0.1, z], [xi, yb - 0.1, z], [xi, yb + 0.03, z], [x0, ya + 0.03, z], 'metal', HIERRO);
  }
  for (let i = 0; i <= 4; i++) {
    const x = x0 + (x1 - x0 - 0.08) * i / 4;
    caja(x, x + 0.08, YR - 0.05, ya, z0, z0 + 0.08, 'metal', HIERRO);
  }
  for (let i = 1; i <= 5; i++) {
    const z = z0 + (z1 - z0 - 0.08) * i / 5;
    caja(x0, x0 + 0.08, YR - 0.05, ya, z, z + 0.08, 'metal', HIERRO);
  }

  // lift housing with ladder, and chimneys
  caja(12, 16, YR - 0.05, 18.1, 10.5, 14.5, 'liso', 0xdadbdc);
  caja(11.9, 16.1, 18.1, 18.2, 10.4, 14.6, 'concreto', 0xb5b5b3);
  caja(13.0, 13.05, YR - 0.05, 18.1, 10.4, 10.5, 'metal', HIERRO);
  caja(13.45, 13.5, YR - 0.05, 18.1, 10.4, 10.5, 'metal', HIERRO);
  for (let i = 0; i < 9; i++) caja(13.05, 13.45, 15.2 + i * 0.32, 15.24 + i * 0.32, 10.42, 10.5, 'metal', HIERRO);
  [[13.4, 4.2], [22.8, 8.2], [20, 19], [6, 20]].forEach(c => {
    caja(c[0], c[0] + 1.1, YR - 0.05, 16.8, c[1], c[1] + 1, 'liso', BLANCO);
    caja(c[0] - 0.12, c[0] + 1.22, 16.8, 17, c[1] - 0.12, c[1] + 1.12, 'liso', SOMBRA);
    pano('frente', c[0] + 0.2, c[0] + 0.9, 16.35, 16.65, c[1] - 0.015, 'metal', 0x55565a);
  });
}

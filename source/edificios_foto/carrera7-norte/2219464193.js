export const medidas = { ancho: 33.4, fondo: 15.1, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e1, SOMBRA = 0xcfcdc8, LADR = 0x9a5f49, TEJA = 0xa8694f, TEJA2 = 0xbd8166;
  const MARCO = 0x35302c, CORT = 0xbdb9a6, OSC = 0x2c363b, TUBO = 0xe4e2dc;

  // Prism over a 4-point plan: front-left, front-right, back-right, back-left
  const prisma = (P, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = P[i], b = P[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (const y of [y0, y1])
      cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], mat, col);
  };

  // Gabled tile roof, ridge parallel to the street
  const tejado = (E, zr, y0, yr, n) => {
    const zf = E[0][1], zb = E[2][1], t = (zr - zf) / (zb - zf);
    const xl = E[0][0] + (E[3][0] - E[0][0]) * t, xr = E[1][0] + (E[2][0] - E[1][0]) * t;
    const faldones = [[E[0][0], E[1][0], zf], [E[3][0], E[2][0], zb]];
    for (const [a, b, z] of faldones) {
      cuad([a, y0, z], [b, y0, z], [xr, yr, zr], [xl, yr, zr], 'liso', TEJA);
      for (let i = 0; i < n; i++) {
        const u0 = (i + 0.2) / n, um = (i + 0.5) / n, u1 = (i + 0.8) / n;
        const p = (u, h) => [a + (b - a) * u, y0 + h, z];
        const q = (u, h) => [xl + (xr - xl) * u, yr + h, zr];
        const c = i % 3 === 0 ? 0xb0745b : TEJA2;
        cuad(p(u0, 0.01), p(um, 0.09), q(um, 0.09), q(u0, 0.01), 'liso', c);
        cuad(p(um, 0.09), p(u1, 0.01), q(u1, 0.01), q(um, 0.09), 'liso', c);
      }
      // white rake boards
      for (const [xe, xc] of [[a, xl], [b, xr]])
        cuad([xe, y0 - 0.25, z], [xc, yr - 0.25, zr], [xc, yr + 0.03, zr], [xe, y0 + 0.03, z], 'liso', BLANCO);
    }
    caja(xl, xr, yr - 0.08, yr + 0.13, zr - 0.14, zr + 0.14, 'liso', 0x965b45);
  };

  // Gable wall between front point A and back point B
  const hastial = (A, B, zr, y0, yr, col) => {
    const t = (zr - A[1]) / (B[1] - A[1]);
    const xc = A[0] + (B[0] - A[0]) * t;
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [xc, yr, zr],
      [(A[0] + xc) / 2, (y0 + yr) / 2, (A[1] + zr) / 2], 'liso', col);
  };

  // Window on an oblique side wall; s = -1 left, 1 right; distances in metres from A
  const ventLado = (A, B, s, d0, d1, y0, y1, vid, n) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    const nx = s * dz, nz = -s * dx;
    const q = (a, b, c, d, o, m, col) => {
      const P = (k, y) => [A[0] + dx * k + nx * o, y, A[1] + dz * k + nz * o];
      cuad(P(a, c), P(b, c), P(b, d), P(a, d), m, col);
    };
    q(d0, d1, y0, y1, 0.03, 'metal', MARCO);
    const w = (d1 - d0) / n;
    for (let i = 0; i < n; i++)
      q(d0 + i * w + 0.06, d0 + (i + 1) * w - 0.06, y0 + 0.07, y1 - 0.07, 0.06, 'vidrio', vid);
  };

  // ---------- Volumes ----------
  const G = [[1.0, 1.6], [29.3, 1.6], [32.2, 14.3], [1.8, 14.3]];
  const U = [[0.5, 0.6], [29.6, 0.6], [32.75, 14.6], [1.4, 14.6]];
  const E = [[0.1, -0.2], [29.85, -0.2], [33.2, 14.9], [1.0, 14.9]];
  caja(2.2, 29.0, 0, 8.2, 2.0, 14.0, 'liso', SOMBRA); // core
  prisma(G, 0, 2.65, 'ladrillo', LADR);
  prisma(U, 2.6, 8.15, 'liso', BLANCO);
  prisma(E, 8.1, 8.38, 'liso', BLANCO);
  hastial(U[0], U[3], 7.5, 8.35, 10.35, BLANCO);
  hastial(U[1], U[2], 7.5, 8.35, 10.35, BLANCO);
  tejado(E, 7.5, 8.42, 10.5, 72);

  // ---------- Ground floor, front ----------
  const zg = 1.6;
  const bajos = [[5.9, 7.5, 2], [10.0, 12.75, 3], [13.15, 15.4, 3], [18.3, 20.6, 3], [21.0, 23.3, 3]];
  for (const [a, b, n] of bajos) {
    ventana('frente', a, b, 1.05, 2.5, zg, { vidrio: CORT, marco: MARCO, nx: n });
    caja(a - 0.05, b + 0.05, 0.95, 1.05, zg - 0.1, zg + 0.05, 'concreto', 0xa39a8d);
  }
  // large barred window near the right corner
  ventana('frente', 25.4, 28.6, 0.75, 2.5, zg, { vidrio: 0x59605a, marco: MARCO, nx: 4 });
  for (let i = 0; i <= 20; i++) {
    const x = 25.45 + i * 0.154;
    caja(x - 0.012, x + 0.012, 0.75, 2.5, zg - 0.12, zg - 0.05, 'metal', 0x2b2b2b);
  }
  caja(25.35, 28.65, 0.65, 0.75, zg - 0.14, zg + 0.05, 'concreto', 0xa39a8d);
  // white downpipes and vent
  for (const x of [5.6, 12.95, 17.6, 24.2])
    caja(x - 0.05, x + 0.05, 0, 2.62, zg - 0.1, zg + 0.02, 'liso', TUBO);
  caja(8.4, 8.75, 0.45, 0.75, zg - 0.04, zg + 0.02, 'liso', TUBO);

  // ---------- White upper floors, front ----------
  const zu = 0.6;
  // third floor: strip of windows below the eave
  const altos = [[7.0, 9.6, 3], [10.0, 12.7, 3], [13.2, 14.9, 2], [16.4, 19.0, 3], [19.4, 21.1, 2], [22.6, 25.2, 3], [25.6, 27.3, 2]];
  for (const [a, b, n] of altos) {
    ventana('frente', a, b, 6.45, 7.95, zu, { vidrio: OSC, marco: MARCO, nx: n });
    caja(a - 0.08, b + 0.08, 6.36, 6.45, zu - 0.1, zu + 0.03, 'liso', SOMBRA);
  }
  // pale curtain next to the dark pane
  for (const x of [14.08, 20.28, 26.48])
    pano('frente', x, x + 0.73, 6.55, 7.85, zu - 0.03, 'vidrio', 0xb9bdba);
  // second floor: windows with brick panels below
  for (const [a, b, n] of [[11.0, 12.7, 2], [14.1, 16.2, 2], [17.8, 19.9, 2], [21.5, 23.6, 2], [25.2, 27.3, 2]]) {
    ventana('frente', a, b, 4.2, 5.4, zu, { vidrio: OSC, marco: MARCO, nx: n });
    if (a > 13) pano('frente', a, b, 3.3, 4.12, zu - 0.02, 'ladrillo', LADR);
    caja(a - 0.05, b + 0.05, 4.11, 4.2, zu - 0.1, zu + 0.03, 'liso', SOMBRA);
  }

  // ---------- Left side ----------
  for (const [a, b, n] of [[4.2, 5.8, 2], [7.4, 9.8, 3], [11.2, 12.8, 2]]) {
    ventLado(U[0], U[3], -1, a, b, 3.9, 5.1, OSC, n);
    ventLado(U[0], U[3], -1, a, b, 6.5, 7.8, OSC, n);
  }
  ventLado(G[0], G[3], -1, 3.0, 5.4, 1.1, 2.45, CORT, 3);
  ventLado(G[0], G[3], -1, 7.2, 9.6, 1.1, 2.45, CORT, 3);

  // ---------- Right side, with entrance ----------
  for (const [a, b, n] of [[1.8, 4.0, 2], [5.6, 7.8, 2], [9.6, 11.8, 2]]) {
    ventLado(U[1], U[2], 1, a, b, 3.9, 5.2, OSC, n);
    ventLado(U[1], U[2], 1, a, b, 6.45, 7.85, OSC, n);
  }
  ventLado(G[1], G[2], 1, 0.9, 3.1, 0.75, 2.5, 0x59605a, 3);
  ventLado(G[1], G[2], 1, 5.4, 7.4, 0.02, 2.4, 0x3d4446, 2);
  ventLado(G[1], G[2], 1, 9.2, 11.4, 1.1, 2.45, CORT, 3);

  // ---------- Back ----------
  rejilla(2.4, 31.6, 0, 1, 8, 1, (a, b) => {
    const m = (a + b) / 2;
    ventana('fondo', m - 1.05, m + 1.05, 1.1, 2.4, 14.3, { vidrio: CORT, marco: MARCO, nx: 2 });
    ventana('fondo', m - 1.05, m + 1.05, 3.9, 5.2, 14.6, { vidrio: OSC, marco: MARCO, nx: 2 });
    ventana('fondo', m - 1.05, m + 1.05, 6.45, 7.85, 14.6, { vidrio: OSC, marco: MARCO, nx: 2 });
  }, { margenX: 0, margenY: 0 });

  // ---------- Set-back attic storey ----------
  const ax0 = 8.8, ax1 = 28.0, az0 = 3.2, az1 = 12.0;
  caja(ax0, ax1, 8.3, 11.05, az0, az1, 'liso', BLANCO);
  const EA = [[8.2, 2.5], [28.6, 2.5], [28.6, 12.7], [8.2, 12.7]];
  prisma(EA, 11.0, 11.26, 'liso', BLANCO);
  hastial([ax0, az0], [ax0, az1], 7.6, 11.2, 12.4, BLANCO);
  hastial([ax1, az0], [ax1, az1], 7.6, 11.2, 12.4, BLANCO);
  tejado(EA, 7.6, 11.3, 12.5, 50);
  for (let i = 0; i < 6; i++) {
    const a = 10.2 + i * 2.85, b = a + 2.55;
    ventana('frente', a, a + 0.42, 9.55, 10.9, az0, { vidrio: OSC, marco: MARCO });
    ventana('frente', a + 0.42, b - 0.42, 9.55, 10.9, az0, { vidrio: i % 3 === 2 ? 0x4a5150 : 0xc9c5b8, marco: MARCO });
    ventana('frente', b - 0.42, b, 9.55, 10.9, az0, { vidrio: OSC, marco: MARCO });
    caja(b + 0.08, b + 0.22, 9.3, 11.05, az0 - 0.12, az0 + 0.05, 'liso', BLANCO);
    ventana('fondo', a + 0.3, b - 0.3, 9.75, 10.85, az1, { vidrio: OSC, marco: MARCO, nx: 2 });
  }
  caja(10.1, 27.1, 9.42, 9.54, az0 - 0.12, az0 + 0.05, 'liso', SOMBRA);

  // ---------- Satellite dishes and aerial ----------
  const plato = (x, y0, y1, z, r) => {
    caja(x - 0.03, x + 0.03, y0, y1, z - 0.03, z + 0.03, 'metal', 0x77777a);
    const k = r * 0.42, zz = z - 0.05, c = 0x77747a;
    const P = (dx, dy) => [x + dx, y1 + dy, zz - dy * 0.3];
    cuad(P(-r, -k), P(r, -k), P(r, k), P(-r, k), 'metal', c);
    cuad(P(-r, k), P(r, k), P(k, r), P(-k, r), 'metal', c);
    cuad(P(-k, -r), P(k, -r), P(r, -k), P(-r, -k), 'metal', c);
  };
  plato(13.4, 11.2, 12.15, 3.0, 0.36);
  plato(8.0, 9.5, 10.55, 5.0, 0.34);
  caja(26.97, 27.03, 12.4, 13.9, 7.57, 7.63, 'metal', 0x8a8a8a);
  caja(26.4, 27.6, 13.5, 13.54, 7.58, 7.62, 'metal', 0x8a8a8a);
  caja(26.6, 27.4, 13.2, 13.24, 7.58, 7.62, 'metal', 0x8a8a8a);
}

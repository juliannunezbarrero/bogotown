export const medidas = { ancho: 9.6, fondo: 25.5, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f5a48, BR2 = 0x7f4e40, GRIS = 0x9b9a95, TAN = 0xb08a68, MARCO = 0x2b2a29;
  const OSC = 0x55626a, CLARO = 0xc3c9c8, MEDIO = 0x8b979b, CREMA = 0xb8ab90;
  const SOF = 2.8, TOP = 19.3, ROOF = 18.7, PISOS = 6, PASO = 2.6, V0 = 4.0, VH = 1.45;

  // ---------- helpers for oblique walls (walls run so that outward is to the street) ----------
  const f = x => 0.28125 * x;
  const F = x => [x, f(x) + 0.6];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const off = (a, b, d) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / l * d, nz = -dx / l * d;
    return [[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz]];
  };
  const muro = (a, b, y0, y1, mat, col, d = 0) => {
    const [p, q] = d ? off(a, b, d) : [a, b];
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  };
  const plano = (p, q, r, s, y, mat, col) =>
    cuad([p[0], y, p[1]], [q[0], y, q[1]], [r[0], y, r[1]], [s[0], y, s[1]], mat, col);
  const banda = (a, b, y0, y1, out, mat, col, inn = 0) => {
    const [p, q] = off(a, b, out);
    const [r, s] = inn ? off(a, b, -inn) : [a, b];
    muro(p, q, y0, y1, mat, col);
    plano(p, q, s, r, y1, mat, col);
    plano(p, q, s, r, y0, mat, col);
    muro(r, p, y0, y1, mat, col);
    muro(q, s, y0, y1, mat, col);
  };
  // window: dark frame plate with glass panes; cortes = pane limits as fractions
  const vent = (a, b, y0, y1, cortes, cols) => {
    banda(a, b, y0, y1, 0.03, 'metal', MARCO);
    const L = Math.sqrt((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2), m = 0.035 / L;
    for (let i = 0; i < cortes.length - 1; i++) {
      muro(mix(a, b, cortes[i] + m), mix(a, b, cortes[i + 1] - m), y0 + 0.06, y1 - 0.06,
        'vidrio', cols[i % cols.length], 0.045);
    }
  };
  const columna = (a, b, cortes, fn, a2 = a, b2 = b) => {
    for (let i = 0; i < PISOS; i++) {
      const y = V0 + i * PASO;
      vent(a, b, y, y + VH, cortes, fn(i));
      if (i < PISOS - 1) banda(a2, b2, y + VH, y + PASO, 0.055, 'concreto', GRIS);
    }
  };

  // ---------- outline of the upper floors ----------
  const A = [0.05, 0.62], P3 = F(3.85), PK = [4.8, f(4.8) + 0.08], P5 = F(5.7), B = [9.5, 3.27];
  const C = [9.35, 13], D = [8.5, 13], E = [8.5, 15.4], FF = [9.4, 15.4], G = [9.2, 25.25];
  const H = [3.75, 25.25], I = [3.65, 21.9], J = [0.42, 21.9], K = [0.25, 13], L = [4, 13];
  const M = [4, 10.65], N = [0.2, 10.65];
  const S1 = z => mix(B, C, (z - B[1]) / (C[1] - B[1]));
  const S2 = z => mix(FF, G, (z - FF[1]) / (G[1] - FF[1]));

  // solid cores
  caja(4.1, 8.3, 0, 18.6, 5, 25, 'concreto', 0x77706a);
  caja(0.6, 4.1, 0, 18.6, 3.5, 10.5, 'concreto', 0x77706a);
  caja(0.6, 4.1, 0, 18.6, 13.2, 21.7, 'concreto', 0x77706a);

  // street walls (brick) and party / rear walls (render)
  const calle = [[A, P3], [P3, PK], [PK, P5], [P5, B], [B, C], [C, D], [D, E], [E, FF], [FF, G]];
  for (const [a, b] of calle) {
    muro(a, b, SOF, TOP, 'ladrillo', BR);
    banda(a, b, TOP - 0.09, TOP, 0.025, 'concreto', 0x6b4a40, 0.14);
  }
  const atras = [[G, H], [H, I], [I, J], [J, K], [K, L], [L, M], [M, N], [N, A]];
  for (const [a, b] of atras) {
    muro(a, b, 0, TOP, 'liso', TAN);
    banda(a, b, TOP - 0.09, TOP, 0.02, 'concreto', 0x7d6250, 0.14);
  }

  // roof slab and soffit
  const tapa = (y, mat, col) => {
    plano(A, B, S1(10.65), N, y, mat, col);
    plano(P3, PK, P5, F(4.8), y, mat, col);
    plano(M, S1(10.65), C, L, y, mat, col);
    plano(L, D, E, [4, 15.4], y, mat, col);
    plano(K, L, [4, 21.9], J, y, mat, col);
    plano([4, 15.4], FF, S2(21.9), [4, 21.9], y, mat, col);
    plano(I, S2(21.9), G, H, y, mat, col);
  };
  tapa(ROOF, 'concreto', 0x86827c);
  tapa(SOF, 'concreto', 0x8d8780);
  caja(5.4, 6.8, ROOF - 0.1, 19.2, 11.5, 13, 'concreto', 0x8d8780);
  caja(1.6, 1.64, ROOF - 0.1, 20.4, 2.4, 2.44, 'metal', 0x555555);

  // ---------- main facade ----------
  // left window column
  columna(F(2.65), F(3.83), [0, 0.33, 1],
    i => [OSC, [MEDIO, CREMA, CLARO, CLARO, CLARO, OSC][i]]);
  // small windows on the left face of the brick fold
  for (let i = 0; i < PISOS; i++) {
    const y = V0 + i * PASO;
    vent(mix(P3, PK, 0.14), mix(P3, PK, 0.82), y + 0.75, y + VH, [0, 0.5, 1], [OSC, MEDIO]);
  }
  // corner window: wide front part and narrow return
  const blind = [MEDIO, CREMA, CLARO, CLARO, CLARO, MEDIO];
  columna(F(7.35), B, [0, 0.14, 1], i => [OSC, blind[i]], F(7.35), F(9.555));
  columna(B, S1(4.65), [0, 0.72, 1], i => [i === 1 ? CREMA : MEDIO, OSC], S1(3.215), S1(4.65));

  // ---------- right facade ----------
  columna(S1(5.9), S1(8.3), [0, 0.2, 1], i => [OSC, [MEDIO, CLARO, CLARO, CLARO, CLARO, MEDIO][i]]);
  columna(S1(9.6), S1(11.9), [0, 0.2, 1], i => [OSC, [MEDIO, CLARO, CLARO, CLARO, CLARO, CLARO][i]]);
  // light-well recess and the bay behind it
  for (let i = 0; i < PISOS; i++) {
    const y = V0 + i * PASO;
    vent([8.5, 13.8], [8.5, 14.5], y + 0.6, y + VH, [0, 1], [OSC]);
    ventana('frente', 8.6, 9.38, y, y + VH, 15.4, { vidrio: OSC, marco: MARCO, grosor: 0.05, saliente: 0.04 });
    if (i < PISOS - 1) banda([8.55, 15.4], [9.45, 15.4], y + VH, y + PASO, 0.055, 'concreto', GRIS);
  }
  columna(FF, S2(18.1), [0, 0.42, 0.84, 1],
    i => [i % 2 ? CLARO : MEDIO, [MEDIO, CLARO, MEDIO, CLARO, CLARO, MEDIO][i], OSC], S2(15.35), S2(18.1));
  for (let i = 0; i < PISOS; i++) {
    const y = V0 + i * PASO;
    vent(S2(19.7), S2(20.3), y + 0.7, y + VH, [0, 1], [OSC]);
  }
  columna(S2(22.2), S2(24.9), [0, 0.2, 1], i => [OSC, i % 3 === 1 ? MEDIO : CLARO]);

  // ---------- rear and side light-well windows ----------
  for (let i = 0; i < PISOS; i++) {
    const y = V0 + i * PASO, o = { vidrio: OSC, marco: MARCO, nx: 2 };
    ventana('fondo', 4.6, 6.1, y, y + VH, 25.25, o);
    ventana('fondo', 7.0, 8.5, y, y + VH, 25.25, o);
    ventana('fondo', 1.2, 2.8, y, y + VH, 21.9, o);
    ventana('frente', 1.3, 2.7, y, y + VH, 13, o);
    ventana('fondo', 1.3, 2.7, y, y + VH, 10.65, o);
  }

  // ---------- recessed ground floor ----------
  const g = x => [x, f(x) + 1.55];
  const a0 = g(0.07), b0 = g(8.7), c0 = [8.5, 13], e0 = [8.5, 25.25];
  muro(a0, b0, 0, SOF, 'ladrillo', BR2);
  muro(b0, c0, 0, SOF, 'ladrillo', BR2);
  muro(c0, e0, 0, SOF, 'ladrillo', BR2);
  const Q = z => mix(b0, c0, (z - b0[1]) / (c0[1] - b0[1]));
  // brick pier under the fold
  banda(g(3.95), g(5.45), 0, SOF, 0.75, 'ladrillo', BR);
  // end piers carrying the overhang
  banda(g(0.07), g(0.5), 0, SOF, 0.6, 'ladrillo', BR);
  caja(8.45, 9.15, 0, SOF, 24.6, 25.2, 'ladrillo', BR);

  // garage door
  const porton = (a, b, h, n) => {
    banda(a, b, 0, h, 0.04, 'metal', 0x2d2826);
    for (let i = 0; i <= n; i++) {
      const t = i / n * 0.975;
      banda(mix(a, b, t), mix(a, b, t + 0.025), 0, h, 0.08, 'metal', 0x443c37);
    }
  };
  porton(g(0.85), g(3.6), 2.5, 9);
  muro(g(2.05), g(2.4), 1.35, 1.6, 'liso', 0xd8c64a, 0.1);

  // glazed entrance and grilles
  const reja = (a, b, y0, y1, n, panes) => {
    const c = [];
    for (let i = 0; i <= panes; i++) c.push(i / panes);
    vent(a, b, y0, y1, c, [OSC, 0x3f494e]);
    for (let i = 0; i <= n; i++) {
      const t = i / n * 0.985;
      muro(mix(a, b, t), mix(a, b, t + 0.015), y0, y1, 'metal', 0xb5b2aa, 0.08);
    }
    for (let j = 0; j < 4; j++) {
      const y = y0 + (y1 - y0 - 0.04) * j / 3;
      muro(a, b, y, y + 0.04, 'metal', 0xb5b2aa, 0.085);
    }
  };
  reja(g(5.75), g(8.15), 0.05, 2.45, 14, 4);
  reja(Q(4.7), Q(6.9), 0.75, 2.4, 11, 3);
  reja(Q(7.8), Q(9.6), 0.75, 2.4, 9, 2);
  reja(Q(10.5), Q(12.2), 0.75, 2.4, 9, 2);
  porton([8.5, 16], [8.5, 19.2], 2.45, 9);
  porton([8.5, 20.2], [8.5, 23.8], 2.45, 10);

  // address plates on the brick band
  muro(F(8.25), F(8.75), 3.05, 3.3, 'liso', 0x3f7f8c, 0.03);
  muro(F(7.75), F(8.1), 3.1, 3.3, 'liso', 0xd9d9d2, 0.03);
}

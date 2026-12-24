export const medidas = { ancho: 36.1, fondo: 35.2, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa9694b, B2 = 0x9c5e44, SILL = 0x83493a, DARK = 0x2a2624;
  const G = 0x35424b, G2 = 0x46535a, CREAM = 0xc9bf98, STEP = 0x37373a, GREEN = 0x3f5a2c;
  const N = 6, S0 = 4.8, P = 2.75, H = 1.85, BASE = 3.9, TOP = 21.5;
  const op = { vidrio: G, marco: DARK, grosor: 0.06, saliente: 0.05 };
  const op2 = { vidrio: G2, marco: DARK, grosor: 0.06, saliente: 0.05 };

  // brick bands between the window rows
  const bandas = (x0, x1, z0, z1, top) => {
    for (let i = 0; i <= N; i++) {
      const y0 = i === 0 ? BASE : S0 + P * (i - 1) + H;
      const y1 = i === N ? top : S0 + P * i - 0.1;
      caja(x0, x1, y0, y1, z0, z1, 'ladrillo', B);
      if (i < N) caja(x0, x1, y1, y1 + 0.1, z0, z1, 'ladrillo', SILL);
    }
  };
  // wide pane with narrow opening lights at its sides
  const triple = (cara, a0, a1, y, p, n) => {
    ventana(cara, a0, a0 + n, y, y + H, p, op);
    ventana(cara, a0 + n, a1 - n, y, y + H, p, op2);
    ventana(cara, a1 - n, a1, y, y + H, p, op);
  };

  // ---------- GROUND FLOOR ----------
  caja(6.2, 29.9, 0, BASE, 3.0, 31.6, 'ladrillo', B2);
  caja(6.2, 6.6, 0, BASE, 2.2, 3.0, 'ladrillo', B2);
  caja(10.9, 16.1, 0, BASE, 2.2, 3.0, 'ladrillo', B2);
  caja(20.1, 29.9, 0, BASE, 2.2, 3.0, 'ladrillo', B2);
  caja(6.6, 10.9, 3.1, BASE, 2.2, 3.0, 'ladrillo', B2);
  caja(16.1, 20.1, 3.6, BASE, 2.2, 3.0, 'ladrillo', B2);

  // garage door with vertical timber slats
  pano('frente', 6.6, 10.9, 0, 3.1, 2.97, 'liso', 0x2b1c15);
  for (let i = 0; i < 22; i++) {
    const x = 6.68 + i * 0.192;
    caja(x, x + 0.11, 0.05, 2.85, 2.86, 2.98, 'liso', 0x80503a);
  }
  // entrance: steps, landing, glazing
  for (let k = 0; k < 5; k++) {
    caja(15.8, 22.0, 0, (k + 1) / 6, k * 0.34, (k + 1) * 0.34, 'concreto', STEP);
  }
  caja(15.8, 22.0, 0, 1.0, 1.7, 2.2, 'concreto', STEP);
  caja(16.1, 20.1, 0, 1.0, 2.2, 3.0, 'concreto', STEP);
  ventana('frente', 16.1, 17.1, 1.0, 3.6, 2.97, op2);
  ventana('frente', 17.1, 19.0, 1.0, 3.6, 2.97, { vidrio: G2, marco: DARK, grosor: 0.05, saliente: 0.05, nx: 2 });
  ventana('frente', 19.0, 20.1, 1.0, 3.6, 2.97, op2);
  // handrail
  caja(17.5, 17.55, 0.1, 1.1, 0.12, 0.17, 'metal', 0x1c1c1e);
  caja(17.5, 17.55, 0.9, 1.95, 1.8, 1.85, 'metal', 0x1c1c1e);
  cuad([17.5, 1.04, 0.12], [17.5, 1.89, 1.85], [17.5, 1.97, 1.85], [17.5, 1.12, 0.12], 'metal', 0x1c1c1e);
  cuad([17.48, 1.12, 0.12], [17.57, 1.12, 0.12], [17.57, 1.97, 1.85], [17.48, 1.97, 1.85], 'metal', 0x1c1c1e);
  aviso('frente', 14.85, 16.0, 2.95, 3.3, 2.17, '1A-83', { fondo: B2, tinta: 0x15110f });
  // window with grille, right of the entrance
  ventana('frente', 24.0, 26.2, 1.45, 3.25, 2.2, { vidrio: G, marco: DARK, nx: 5, ny: 4, grosor: 0.05 });
  // small ventilation openings
  for (let i = 0; i < 3; i++) {
    const x = 27.9 + i * 0.65;
    pano('frente', x, x + 0.42, 2.85, 3.25, 2.18, 'liso', 0x17120f);
    pano('frente', 2.0 + i * 0.7, 2.45 + i * 0.7, 2.85, 3.25, 2.98, 'liso', 0x17120f);
  }
  // planters
  const jard = (x0, x1, z0) => {
    caja(x0, x1, 0, 0.92, z0, 2.2, 'ladrillo', B);
    caja(x0, x1, 0.92, 1.02, z0, 2.2, 'ladrillo', SILL);
    caja(x0 + 0.2, x1 - 0.2, 1.02, 1.28, z0 + 0.25, 2.2, 'liso', GREEN);
  };
  jard(11.1, 15.8, 0.1);
  jard(22.0, 30.8, 0.1);

  // ---------- SIDE PODIUMS WITH FENCES ----------
  caja(0.15, 6.2, 0, 4.5, 3.0, 19.2, 'ladrillo', B2);
  caja(0.15, 5.4, 4.5, 4.6, 3.0, 19.2, 'ladrillo', SILL);
  caja(29.9, 36.05, 0, 4.5, 3.0, 32.1, 'ladrillo', B2);
  caja(31.25, 36.05, 0, 4.5, 32.1, 35.15, 'ladrillo', B2);
  caja(31.25, 36.05, 4.5, 4.6, 3.0, 35.15, 'ladrillo', SILL);
  const fen = { alto: 1.15, color: 0x1d1b1b, cada: 0.4 };
  baranda('frente', 0.25, 5.35, 4.6, 3.1, fen);
  baranda('izq', 3.1, 19.1, 4.6, 0.25, fen);
  baranda('frente', 31.3, 35.95, 4.6, 3.1, fen);
  baranda('der', 3.1, 35.0, 4.6, 35.95, fen);
  baranda('fondo', 31.4, 35.95, 4.6, 35.05, fen);

  // ---------- TOWER CORE ----------
  caja(6.2, 29.9, BASE, 20.9, 1.6, 31.6, 'ladrillo', B);
  techo(6.5, 29.6, 1.9, 31.3, 20.93, 'concreto', 0x77736c);
  caja(6.2, 6.5, 20.9, TOP, 1.6, 31.6, 'ladrillo', B);
  caja(29.6, 29.9, 20.9, TOP, 1.6, 31.6, 'ladrillo', B);
  caja(6.5, 29.6, 20.9, TOP, 31.3, 31.6, 'ladrillo', B);
  caja(6.5, 29.6, 20.9, TOP, 1.6, 1.9, 'ladrillo', B);
  caja(6.2, 6.5, TOP, TOP + 0.08, 1.6, 31.6, 'ladrillo', SILL);
  caja(29.6, 29.9, TOP, TOP + 0.08, 1.6, 31.6, 'ladrillo', SILL);
  caja(6.5, 29.6, TOP, TOP + 0.08, 31.3, 31.6, 'ladrillo', SILL);

  // soffits of the overhang
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, BASE - 0.01, z0], [x1, BASE - 0.01, z0], [x1, BASE - 0.01, z1], [x0, BASE - 0.01, z1], 'ladrillo', 0x7d4d3a);
  sof(8.1, 14.5, 0, 2.2);
  sof(14.5, 21.6, 0.7, 2.2);
  sof(21.6, 28.0, 0, 2.2);
  sof(5.4, 8.1, 1.1, 3.0);
  sof(28.0, 30.7, 1.1, 3.0);

  // ---------- MAIN FACADE ----------
  // flank bays: [window x0, x1, big pier x0, x1, small pier x0, x1]
  const flancos = [[9.0, 12.7, 12.7, 14.5, 8.1, 9.0], [23.4, 27.1, 21.6, 23.4, 27.1, 28.0]];
  for (const f of flancos) {
    caja(f[0], f[1], BASE, TOP, 0.3, 1.9, 'ladrillo', B);
    caja(f[2], f[3], BASE, 22.3, 0, 2.6, 'ladrillo', B);
    caja(f[2], f[3], 22.3, 22.38, 0, 2.6, 'ladrillo', SILL);
    caja(f[4], f[5], BASE, TOP, 0, 1.9, 'ladrillo', B);
    caja(f[4], f[5], TOP, TOP + 0.08, 0, 1.9, 'ladrillo', SILL);
    bandas(f[0], f[1], 0.04, 0.3, TOP);
    caja(f[0], f[1], TOP, TOP + 0.08, 0.04, 1.9, 'ladrillo', SILL);
    for (let i = 0; i < N; i++) triple('frente', f[0], f[1], S0 + P * i, 0.3, 0.5);
    // sloping brick corbel below the big pier
    inclinado(f[2], f[3], 3.88, 0.05, 2.75, 2.2, 'ladrillo', B2);
    cuad([f[2], 3.88, 0.05], [f[3], 3.88, 0.05], [f[3], 2.75, 2.2], [f[2], 2.75, 2.2], 'ladrillo', B2);
    for (const x of [f[2], f[3]]) {
      cuad([x, 3.89, 0.05], [x, 3.89, 2.2], [x, 2.75, 2.2], [x, 3.315, 1.125], 'ladrillo', B2);
    }
  }
  // central bay, set back between the big piers
  caja(14.5, 21.6, BASE, TOP, 0.95, 1.9, 'ladrillo', B);
  bandas(14.5, 21.6, 0.7, 0.95, TOP);
  caja(14.5, 21.6, TOP, TOP + 0.08, 0.7, 1.9, 'ladrillo', SILL);
  for (let i = 0; i < N; i++) {
    const y = S0 + P * i;
    triple('frente', 14.5, 17.9, y, 0.95, 0.48);
    caja(17.9, 18.2, y, y + H, 0.84, 0.95, 'liso', CREAM);
    triple('frente', 18.2, 21.6, y, 0.95, 0.48);
  }
  // corner bays with glass wrapping round the side
  caja(5.6, 8.1, BASE, 21.2, 1.3, 2.9, 'ladrillo', B);
  caja(28.0, 30.5, BASE, 21.2, 1.3, 2.9, 'ladrillo', B);
  bandas(5.4, 8.1, 1.1, 2.95, 21.25);
  bandas(28.0, 30.7, 1.1, 2.95, 21.25);
  caja(5.4, 8.1, 21.25, 21.33, 1.1, 2.95, 'ladrillo', SILL);
  caja(28.0, 30.7, 21.25, 21.33, 1.1, 2.95, 'ladrillo', SILL);
  for (let i = 0; i < N; i++) {
    const y = S0 + P * i;
    ventana('frente', 5.6, 7.6, y, y + H, 1.3, op2);
    ventana('frente', 7.6, 8.1, y, y + H, 1.3, op);
    ventana('izq', 1.3, 2.75, y, y + H, 5.6, op2);
    ventana('frente', 28.0, 28.5, y, y + H, 1.3, op);
    ventana('frente', 28.5, 30.5, y, y + H, 1.3, op2);
    ventana('der', 1.3, 2.75, y, y + H, 30.5, op2);
  }

  // ---------- SIDE FACADES: three stepped bays each ----------
  const tramos = [[8.0, 14.6], [14.6, 21.8], [21.8, 28.4]];
  const pIzq = [5.75, 5.4, 5.08], pDer = [30.5, 31.0, 30.5];
  for (let t = 0; t < 3; t++) {
    const z0 = tramos[t][0], z1 = tramos[t][1], l = pIzq[t], r = pDer[t];
    caja(l + 0.15, 6.4, 0, TOP, z0, z1, 'ladrillo', B);
    caja(29.7, r - 0.15, 0, TOP, z0, z1, 'ladrillo', B);
    bandas(l, l + 0.15, z0, z1, TOP);
    bandas(r - 0.15, r, z0, z1, TOP);
    caja(l, 6.4, TOP, TOP + 0.09, z0, z1, 'ladrillo', SILL);
    caja(29.7, r, TOP, TOP + 0.09, z0, z1, 'ladrillo', SILL);
    const m = (z0 + z1) / 2;
    for (let i = 0; i < N; i++) {
      const y = S0 + P * i;
      const lados = [['izq', l + 0.15, l + 0.05, l + 0.15], ['der', r - 0.15, r - 0.15, r - 0.05]];
      for (const s of lados) {
        ventana(s[0], z0 + 0.05, m - 0.5, y, y + H, s[1], { vidrio: G2, marco: DARK, grosor: 0.06, saliente: 0.05, nx: 2 });
        caja(s[2], s[3], y, y + H, m - 0.5, m + 0.5, 'liso', CREAM);
        ventana(s[0], m + 0.5, z1 - 0.05, y, y + H, s[1], { vidrio: G, marco: DARK, grosor: 0.06, saliente: 0.05, nx: 2 });
      }
    }
  }
  // small top-floor windows in the blank side walls
  ventana('izq', 5.0, 5.8, 19.0, 20.0, 6.2, op);
  ventana('der', 29.6, 30.4, 19.0, 20.0, 29.9, op);

  // ---------- BACK FACADE ----------
  rejilla(7.2, 28.9, S0, S0 + P * N, 5, N, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y0 + H, 31.6, { vidrio: G, marco: DARK, nx: 3 });
    caja(a0 + 0.5, a1 - 0.5, y0 - 0.12, y0 - 0.02, 31.55, 31.7, 'ladrillo', SILL);
  }, { margenX: 0, margenY: 0 });
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 9 + i * 5, 11 + i * 5, 1.4, 2.9, 31.6, { vidrio: G, marco: DARK, nx: 2 });
  }

  // ---------- ROOFTOP ----------
  caja(14.2, 21.9, 20.9, 24.0, 10, 17, 'ladrillo', B);
  caja(14.1, 22.0, 24.0, 24.2, 9.9, 17.1, 'concreto', 0x80766b);
  pano('frente', 15.0, 16.0, 20.95, 23.0, 9.98, 'metal', 0x4a4a4a);
  ventana('fondo', 16.5, 19.5, 22.2, 23.3, 17, { vidrio: G, marco: DARK, nx: 3 });
  caja(10, 12, 20.9, 22.0, 20, 22, 'metal', 0x8b8d8e);
  caja(23.5, 26, 20.9, 21.9, 21, 23, 'metal', 0x8b8d8e);
}

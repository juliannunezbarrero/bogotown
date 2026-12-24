export const medidas = { ancho: 153.2, fondo: 26.7, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694d, BR2 = 0xb07253, MURO = 0x8c4e3b, TEJA = 0xa4593c, GRIS = 0x8f9086;
  const VERDE = 0x17332a, NEGRO = 0x17191a, MARCO = 0x222b27, VID = 0x66737a, AZOTEA = 0x85796d, JARDIN = 0x4c6636;
  const POD = 2.3, PISOS = [2.3, 4.85, 7.4], T3 = 10.0, TOP = 12.4;

  // front line of the lot; w = depth measured from it
  const zf = x => x <= 34.3 ? 3.9 + (x - 9.6) * 3.9 / 24.7
    : x <= 84.9 ? 7.8 - (x - 34.3) * 7.8 / 50.6
    : 6.2 * (x - 84.9) / 64.7;
  const atras = [[0.9,17.1],[38.5,14.7],[46.8,25.5],[63.4,23.3],[88.5,11.6],[96.7,22.4],[113.1,13.8],[121.4,24.5],[137.8,16.0],[151.6,23.9]];
  const zb = x => {
    for (let i = 0; i < atras.length - 1; i++) {
      const a = atras[i], b = atras[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return 23.9;
  };
  const xr = z => 149.55 + 2.1 * (z - 6.2) / 17.8;
  const P = (x, y, w) => [x, y, zf(x) + w];

  // vertical prism on 4 plan points
  const prisma = (q, y0, y1, mat, col, colTop) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]],
      colTop === undefined ? mat : 'liso', colTop === undefined ? col : colTop);
  };
  const bloque = (x0, x1, y0, y1, w0, w1, mat, col, colTop) =>
    prisma([[x0, zf(x0) + w0], [x1, zf(x1) + w0], [x1, zf(x1) + w1], [x0, zf(x0) + w1]], y0, y1, mat, col, colTop);

  // vertical plane through two plan points, with its outward normal
  const plano = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, q: (s, y, o) => [a[0] + ux * s + uz * o, y, a[1] + uz * s - ux * o] };
  };
  const frente = (x0, x1, w) => plano([x0, zf(x0) + w], [x1, zf(x1) + w]);
  const panel = (e, s0, s1, y0, y1, o, mat, col) =>
    cuad(e.q(s0, y0, o), e.q(s1, y0, o), e.q(s1, y1, o), e.q(s0, y1, o), mat, col);
  const vent = (e, s0, s1, y0, y1, nx, simple) => {
    const o = simple ? 0.03 : 0.07, g = 0.07;
    panel(e, s0, s1, y0, y1, o, 'metal', MARCO);
    if (!simple) {
      cuad(e.q(s0, y0, 0), e.q(s0, y0, o), e.q(s0, y1, o), e.q(s0, y1, 0), 'metal', MARCO);
      cuad(e.q(s1, y0, 0), e.q(s1, y0, o), e.q(s1, y1, o), e.q(s1, y1, 0), 'metal', MARCO);
      cuad(e.q(s0, y0, 0), e.q(s1, y0, 0), e.q(s1, y0, o), e.q(s0, y0, o), 'metal', MARCO);
      cuad(e.q(s0, y1, 0), e.q(s1, y1, 0), e.q(s1, y1, o), e.q(s0, y1, o), 'metal', MARCO);
    }
    panel(e, s0 + g, s1 - g, y0 + g, y1 - g, o + 0.02, 'vidrio', VID);
    for (let i = 1; i < nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      panel(e, s - 0.03, s + 0.03, y0, y1, o + 0.035, 'metal', MARCO);
    }
  };
  const reja = (e, s0, s1, y, alto, o, cada) => {
    panel(e, s0, s1, y + alto - 0.06, y + alto, o, 'metal', NEGRO);
    panel(e, s0, s1, y, y + 0.05, o, 'metal', NEGRO);
    const n = Math.max(2, Math.round((s1 - s0) / cada));
    for (let i = 0; i <= n; i++) {
      const s = s0 + 0.02 + (s1 - s0 - 0.04) * i / n;
      panel(e, s - 0.018, s + 0.018, y, y + alto, o, 'metal', NEGRO);
    }
  };
  // column of large windows with grey spandrels and guard rails
  const columna = (e, s0, s1, nx) => {
    panel(e, s0, s1, PISOS[0], PISOS[2] + 0.4, 0.02, 'liso', GRIS);
    PISOS.forEach((f, k) => {
      vent(e, s0, s1, f + 0.4, f + 2.2, nx, false);
      if (k > 0) reja(e, s0, s1, f + 0.4, 0.75, 0.13, 0.55);
    });
  };

  // ---------- main body, following the lot at the back ----------
  const cortes = [9.6, 34.3, 38.5, 46.8, 63.4, 84.9, 88.5, 96.7, 113.1, 121.4, 137.8];
  for (let i = 0; i < cortes.length - 1; i++) {
    const a = cortes[i], b = cortes[i + 1];
    prisma([[a, zf(a) + 3.2], [b, zf(b) + 3.2], [b, zb(b)], [a, zb(a)]], 0, T3, 'ladrillo', BR, AZOTEA);
    prisma([[a, zf(a) + 5.5], [b, zf(b) + 5.5], [b, zb(b)], [a, zb(a)]], T3, TOP, 'ladrillo', BR, AZOTEA);
  }
  const zc = zf(137.8);
  prisma([[137.8, zc + 3.2], [xr(9.4), 9.4], [151.6, 23.9], [137.8, 16]], 0, T3, 'ladrillo', BR2, AZOTEA);
  prisma([[137.8, zc + 5.5], [xr(11.7), 11.7], [151.6, 23.9], [137.8, 16]], T3, TOP, 'ladrillo', BR2, AZOTEA);
  // oblique left end
  prisma([[9.6, 4.6], [9.6, zb(9.6)], [0.9, 17.1], [1.5, 15.9]], 0, TOP, 'ladrillo', BR, AZOTEA);
  // right end tower
  prisma([[145, zf(145) + 1.2], [xr(7.4), 7.4], [xr(11.7), 11.7], [145, zf(145) + 5.5]], 0, 12.9, 'ladrillo', BR2, AZOTEA);

  // ---------- raised base with street wall ----------
  [[9.6, 34.3], [34.3, 84.9], [84.9, 144.2]].forEach(([a, b]) => {
    bloque(a, b, 0, POD, 0.05, 3.3, 'ladrillo', MURO, JARDIN);
    bloque(a, b, POD, POD + 0.07, 0.03, 0.4, 'concreto', 0x8d7f74);
  });
  // corner niche with bench and tiled canopy
  bloque(144.2, 149.5, 0, POD, 1.12, 3.3, 'ladrillo', 0x7a4334, JARDIN);
  bloque(148.9, 149.5, 0, POD, 0.05, 1.15, 'ladrillo', MURO);
  bloque(144.2, 149.5, POD, POD + 0.15, 0.03, 1.3, 'concreto', 0x8d7f74);
  bloque(145.4, 148, 0, 0.45, 0.65, 1.13, 'metal', 0x2a2524);
  cuad(P(144, 2.42, -0.3), P(149.5, 2.42, -0.3), P(149.5, 3.6, 1.15), P(144, 3.6, 1.15), 'ladrillo', 0xb9714c);
  cuad(P(144, 2.42, -0.3), P(149.5, 2.42, -0.3), P(149.5, 2.42, 1.15), P(144, 2.42, 1.15), 'liso', 0x5b3a2b);
  cuad(P(144, 2.42, 1.15), P(149.5, 2.42, 1.15), P(149.5, 3.6, 1.15), P(144, 3.6, 1.15), 'ladrillo', MURO);
  for (let i = 0; i <= 13; i++) {
    const x = 144.02 + i * 0.413;
    cuad(P(x, 2.45, -0.3), P(x + 0.1, 2.45, -0.3), P(x + 0.1, 3.63, 1.15), P(x, 3.63, 1.15), 'liso', 0x8a4a30);
  }

  // fence: dark mesh, bars, brick posts
  [[9.6, 34.3], [34.3, 84.9], [84.9, 144.2]].forEach(([a, b]) => {
    const e = frente(a, b, 0.2);
    panel(e, 0, e.L, POD, 3.5, 0, 'liso', 0x1d2022);
    panel(e, 0, e.L, 3.85, 3.91, 0.03, 'metal', NEGRO);
    panel(e, 0, e.L, 2.55, 2.61, 0.05, 'metal', NEGRO);
    const n = Math.round(e.L / 0.6);
    for (let i = 0; i <= n; i++) {
      const s = 0.03 + (e.L - 0.06) * i / n;
      panel(e, s - 0.022, s + 0.022, POD, 4.2, 0.04, 'metal', NEGRO);
    }
    const m = Math.round(e.L / 12.5);
    for (let i = 0; i < m; i++) {
      const x = a + (b - a) * i / m;
      bloque(x, x + 0.35, POD, 4.1, 0.05, 0.4, 'ladrillo', MURO);
      const s = e.L * (i + 0.5) / m;
      panel(e, s, s + 0.35, 2.85, 3.25, 0.06, 'liso', 0xe2bd20);
    }
  });
  const eN = frente(144.2, 149.5, 1.15);
  reja(eN, 0, eN.L, 3.55, 0.75, 0.02, 0.4);

  // ---------- facade pieces ----------
  const tubos = (x0, x1) => {
    const z = zf((x0 + x1) / 2);
    [[1.4, POD, 12.7], [1.82, 5.2, 13.2], [2.24, 7.0, 12.95]].forEach(([w, y0, y1]) => {
      caja(x0, x1, y0, y1, z + w, z + w + 0.3, 'metal', VERDE);
      caja(x0 - 0.02, x1 + 0.02, y1 - 0.4, y1 - 0.28, z + w - 0.02, z + w + 0.32, 'metal', NEGRO);
    });
  };
  // side wall whose tiled top climbs from the front parapet to the attic
  const hastial = (x0, x1) => {
    [x0, x1].forEach(x => cuad(P(x, T3, 1.2), P(x, 10.4, 1.2), P(x, 12.5, 5.5), P(x, T3, 5.5), 'ladrillo', BR));
    cuad(P(x0, T3, 1.2), P(x1, T3, 1.2), P(x1, 10.4, 1.2), P(x0, 10.4, 1.2), 'ladrillo', BR);
    cuad(P(x0 - 0.08, 10.44, 1.14), P(x1 + 0.08, 10.44, 1.14), P(x1 + 0.08, 12.55, 5.5), P(x0 - 0.08, 12.55, 5.5), 'ladrillo', TEJA);
  };
  const receso = (x0, x1, tipo) => {
    const xm = x0 + (x1 - x0) * 0.52;
    const e1 = frente(x0, xm, 3.2), e2 = frente(xm, x1, 2.2);
    bloque(xm, x1, 0, T3, 2.2, 3.3, 'ladrillo', BR, AZOTEA);
    columna(e1, e1.L - 2.9, e1.L - 0.35, 2);
    columna(e2, 0.4, 3.1, 2);
    // terrace parapet and railing
    bloque(xm, x1, T3, T3 + 0.3, 2.2, 2.4, 'ladrillo', BR);
    reja(e2, 0, e2.L, T3 + 0.3, 0.7, -0.08, 0.5);
    // attic
    bloque(x0, x1, T3, TOP, 4.2, 5.55, 'ladrillo', BR, AZOTEA);
    const ea = frente(x0, x1, 4.2);
    vent(ea, 0.5, ea.L - 0.5, T3 + 0.15, 12.1, 5, false);
    if (tipo === 1) {
      // glazed gallery with slanted roof
      const g0 = x0 + 0.05, g1 = x1 - 0.05;
      cuad(P(g0, T3, 3.3), P(g1, T3, 3.3), P(g1, 11.1, 3.3), P(g0, 11.1, 3.3), 'vidrio', 0x59666b);
      cuad(P(g0, 11.1, 3.3), P(g1, 11.1, 3.3), P(g1, TOP, 4.25), P(g0, TOP, 4.25), 'vidrio', 0x7b888c);
      [g0, g1].forEach(x => cuad(P(x, T3, 3.3), P(x, 11.1, 3.3), P(x, TOP, 4.25), P(x, T3, 4.25), 'vidrio', 0x59666b));
      for (let i = 0; i <= 7; i++) {
        const x = g0 + (g1 - g0 - 0.07) * i / 7;
        cuad(P(x, T3, 3.27), P(x + 0.07, T3, 3.27), P(x + 0.07, 11.12, 3.27), P(x, 11.12, 3.27), 'metal', NEGRO);
        cuad(P(x, 11.12, 3.27), P(x + 0.07, 11.12, 3.27), P(x + 0.07, 12.43, 4.22), P(x, 12.43, 4.22), 'metal', NEGRO);
      }
      cuad(P(g0, 11.06, 3.26), P(g1, 11.06, 3.26), P(g1, 11.15, 3.26), P(g0, 11.15, 3.26), 'metal', NEGRO);
    } else {
      reja(e1, 0, e1.L, T3, 0.95, -0.05, 0.5);
      bloque(x0, x1, TOP, tipo === 2 ? 12.88 : 12.62, 2.9, 5.55, 'liso', tipo === 2 ? GRIS : VERDE);
    }
  };

  const unidad = (x0, x1, tipo) => {
    const an = x1 - x0, r = x0 + an * 0.336, a = r + an * 0.221, s = a + an * 0.222;
    receso(x0, r, tipo);
    bloque(r, a, 0, 10.4, 1.2, 3.3, 'ladrillo', BR2);
    bloque(a, s, 0, 10.5, 0.75, 3.3, 'ladrillo', BR2);
    bloque(s, x1, 0, 10.4, 1.2, 3.3, 'ladrillo', BR2);
    const eA = frente(r, a, 1.2), eS = frente(a, s, 0.75), eB = frente(s, x1, 1.2);
    columna(eA, eA.L / 2 - 1.55, eA.L / 2 + 1.55, 2);
    columna(eB, eB.L / 2 - 1.55, eB.L / 2 + 1.55, 2);
    PISOS.forEach(f => {
      vent(eS, eS.L / 2 - 1.4, eS.L / 2 - 0.15, f + 0.95, f + 2.15, 1, false);
      vent(eS, eS.L / 2 + 0.15, eS.L / 2 + 1.4, f + 0.95, f + 2.15, 1, false);
    });
    // tiled roof behind the parapet
    cuad(P(r, 10.42, 1.5), P(x1, 10.42, 1.5), P(x1, TOP, 5.52), P(r, TOP, 5.52), 'ladrillo', TEJA);
    hastial(r, r + 0.3);
    hastial(x1 - 0.3, x1);
    tubos(r - 0.3, r);
    tubos(x1, x1 + 0.3);
  };
  unidad(9.6, 34.3, 0);
  unidad(34.3, 59.6, 1);
  unidad(59.6, 84.9, 0);
  unidad(84.9, 110, 1);
  unidad(110, 135.1, 0);
  receso(135.1, 145, 2);

  // timber and glass sunroom beside the right tower
  bloque(140.6, 145.2, POD, 4.2, 0.55, 2.25, 'liso', 0x5a3524);
  const eI = frente(140.6, 145.2, 0.55);
  vent(eI, 0.1, eI.L - 0.1, POD + 0.15, 4.05, 6, false);
  panel(eI, 0.1, eI.L - 0.1, 3.3, 3.37, 0.12, 'liso', 0x5a3524);
  cuad(P(140.5, 4.22, 0.45), P(145.2, 4.22, 0.45), P(145.2, 4.75, 2.2), P(140.5, 4.75, 2.2), 'metal', 0x3b3d3d);

  // ---------- right side: slits and paired small windows ----------
  const eD = plano([xr(7.4), 7.4], [151.6, 23.9]);
  PISOS.forEach(f => {
    vent(eD, 4.0, 4.6, f + 0.7, f + 2.0, 1, false);
    vent(eD, 7.3, 7.9, f + 1.2, f + 1.85, 1, false);
    vent(eD, 8.5, 9.1, f + 1.2, f + 1.85, 1, false);
    vent(eD, 12.4, 13.0, f + 0.7, f + 2.0, 1, false);
  });
  vent(eD, 7.3, 7.9, 11.1, 11.75, 1, false);
  vent(eD, 8.5, 9.1, 11.1, 11.75, 1, false);
  caja(148.7, 150.1, TOP - 0.1, 13.1, 13.4, 14.8, 'ladrillo', BR2);
  for (let i = 0; i < 3; i++) caja(148.85 + i * 0.42, 149.1 + i * 0.42, 13.05, 13.5, 13.8, 14.4, 'ladrillo', 0x94583f);

  // ---------- left side ----------
  const eL = plano([1.5, 15.9], [9.6, 4.6]);
  PISOS.concat([9.9]).forEach((f, k) => {
    vent(eL, 3.0, 3.6, f + 0.7, f + 2.0, 1, false);
    if (k < 3) {
      panel(eL, 7.6, 10, f - 0.3, f + 0.5, 0.02, 'liso', GRIS);
      vent(eL, 7.6, 10, f + 0.5, f + 2.1, 2, false);
    }
  });

  // ---------- back ----------
  for (let i = 0; i < atras.length - 1; i++) {
    const e = plano(atras[i + 1], atras[i]);
    const n = Math.max(2, Math.floor(e.L / 5.4)), paso = e.L / n;
    for (let j = 0; j < n; j++) {
      const c = paso * (j + 0.5), h = j % 2 === 0 ? 1.2 : 0.8;
      PISOS.concat([9.9]).forEach(f => vent(e, c - h, c + h, f + 0.75, f + 2.1, 2, true));
    }
  }
}

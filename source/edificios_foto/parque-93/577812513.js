export const medidas = { ancho: 18, fondo: 30, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa65f47, BR2 = 0x8c4c39, CO = 0x8f8b82, MA = 0x352c27, VI = 0x9db0ba, NE = 0x1c1c1e;
  const W = 18, Z0 = 0.92, Z1 = 29.85, E = 0.45, H = 14.6, TE = 13.85;
  const PB = 2.8, HP = 2.8;
  const sill = k => PB + HP * k + 0.75;
  const din = k => PB + HP * k + 2.35;
  const zf = Z0 + E, zb = Z1 - E, xi = E, xd = W - E;

  // Solid core, with the garage entrance hollowed out of the ground floor
  caja(xi, xd, 2.5, TE, zf, zb, 'ladrillo', BR);
  caja(xi, 3, 0, 2.5, zf, zb, 'ladrillo', BR);
  caja(11, xd, 0, 2.5, zf, zb, 'ladrillo', BR);
  caja(3, 11, 0, 2.5, 3.4, zb, 'liso', 0x4a403b);

  // Box within the thickness of each outer wall; d0/d1 = depth from the outer face
  const bloque = (cara, a0, a1, y0, y1, d0, d1, mat, col) => {
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    if (cara === 'frente') caja(a0, a1, y0, y1, Z0 + d0, Z0 + d1, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, Z1 - d1, Z1 - d0, mat, col);
    else if (cara === 'izq') caja(d0, d1, y0, y1, a0, a1, mat, col);
    else caja(W - d1, W - d0, y0, y1, a0, a1, mat, col);
  };
  const plano = { frente: zf, fondo: zb, izq: xi, der: xd };

  // Brick skin with real openings: columns [a0, a1, [[y0, y1], ...]]
  const muro = (cara, ini, fin, cols) => {
    let a = ini;
    for (const [c0, c1, huecos] of cols) {
      bloque(cara, a, c0, 0, H, 0, E, 'ladrillo', BR);
      let y = 0;
      for (const [h0, h1] of huecos) {
        bloque(cara, c0, c1, y, h0, 0, E, 'ladrillo', BR);
        y = h1;
      }
      bloque(cara, c0, c1, y, H, 0, E, 'ladrillo', BR);
      a = c1;
    }
    bloque(cara, a, fin, 0, H, 0, E, 'ladrillo', BR);
  };
  const filas = [0, 1, 2, 3].map(k => [sill(k), din(k)]);

  // Deep-set window: narrow opening sash plus a large pane
  const vano = (cara, a0, a1, k, angostaAlInicio) => {
    const p = plano[cara], y0 = sill(k), y1 = din(k), n = 0.55;
    const m = angostaAlInicio ? a0 + n : a1 - n;
    ventana(cara, a0, m, y0, y1, p, { vidrio: VI, marco: MA });
    ventana(cara, m, a1, y0, y1, p, { vidrio: VI, marco: MA });
    bloque(cara, a0, a1, y0, y0 + 0.05, 0.03, E, 'ladrillo', BR2);
  };

  // ---------- MAIN FACADE ----------
  // The skin is split at y = 2.5 in the garage bay
  const bajo = [0, 2.5];
  muro('frente', 0, W, [
    [1.4, 3, filas],
    [3, 3.9, [bajo, ...filas]],
    [3.9, 5.1, [bajo]],
    [5.1, 11, [bajo, [sill(0), din(2)], [sill(3), din(3)]]],
    [13.6, 16.2, filas]
  ]);
  for (let k = 0; k < 4; k++) {
    vano('frente', 1.4, 3.9, k, true);
    vano('frente', 13.6, 16.2, k, true);
    // Wide central window
    ventana('frente', 5.1, 6.0, sill(k), din(k), zf, { vidrio: VI, marco: MA });
    ventana('frente', 6.0, 11, sill(k), din(k), zf, { vidrio: VI, marco: MA, nx: 2 });
  }
  bloque('frente', 5.1, 11, sill(3), sill(3) + 0.05, 0.03, E, 'ladrillo', BR2);
  // Concrete spandrels with the stepped notch at the right
  for (let k = 0; k < 2; k++) {
    bloque('frente', 5.1, 11, din(k), sill(k + 1), 0.12, E, 'concreto', CO);
    bloque('frente', 5.1, 10.1, din(k) - 0.22, sill(k + 1) - 0.12, 0.04, 0.3, 'concreto', 0x99958b);
  }

  // Band and lettering above the entrance
  caja(0.05, 14.9, 2.5, 2.66, 0.84, Z0, 'ladrillo', BR2);
  aviso('frente', 3.2, 10.4, 2.82, 3.3, Z0 - 0.02, 'EDIFICIO TORRE DEL PARQUE', { fondo: BR, tinta: 0x2a211d });

  // Recessed entrance: dark grilles, open passage and glass door
  pano('frente', 3, 11, 0, 2.5, 3.38, 'liso', 0x2c2725);
  ventana('frente', 6.9, 8.3, 0.05, 2.3, 3.37, { vidrio: 0x54636a, marco: NE, nx: 2 });
  const reja = (a0, a1) => {
    const z = Z0 + 0.3;
    for (const y of [0.08, 1.2, 2.38]) caja(a0, a1, y, y + 0.07, z, z + 0.06, 'metal', NE);
    const n = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.04) * i / n;
      caja(x, x + 0.04, 0, 2.5, z + 0.01, z + 0.05, 'metal', NE);
    }
  };
  reja(3, 6.8);
  reja(8.4, 11);
  caja(6.75, 6.87, 0, 2.5, 1.18, 1.32, 'metal', NE);
  caja(8.33, 8.45, 0, 2.5, 1.18, 1.32, 'metal', NE);

  // Brick planter against the facade
  caja(11.3, 14.9, 0, 0.6, 0.1, Z0, 'ladrillo', BR);
  caja(11.42, 14.78, 0.6, 0.85, 0.22, Z0, 'liso', 0x55702f);

  // ---------- RIGHT SIDE ----------
  const bahia = [[sill(0) - 0.3, din(3)]];
  const simplesD = [[2.9, 5.1], [11.4, 13.6], [17.0, 19.2], [25.6, 27.8]];
  const bahiasD = [[7.0, 9.8], [20.8, 23.6]];
  muro('der', zf, zb, [
    [2.9, 5.1, filas], [7.0, 9.8, bahia], [11.4, 13.6, filas],
    [17.0, 19.2, filas], [20.8, 23.6, bahia], [25.6, 27.8, filas]
  ]);
  for (let k = 0; k < 4; k++) {
    for (const [a, b] of simplesD) vano('der', a, b, k, false);
    for (const [a, b] of bahiasD) {
      const m = (a + b) / 2;
      ventana('der', a, m - 0.15, sill(k), din(k), xd, { vidrio: 0x7f98ad, marco: MA, ny: 2 });
      ventana('der', m + 0.15, b, sill(k), din(k), xd, { vidrio: 0x7f98ad, marco: MA, ny: 2 });
      bloque('der', a, b, k === 0 ? sill(0) - 0.3 : din(k - 1), sill(k), 0.08, E, 'concreto', CO);
      bloque('der', m - 0.15, m + 0.15, sill(k), din(k), 0.14, E, 'concreto', CO);
    }
  }

  // ---------- LEFT SIDE (inferred, quieter) ----------
  const simplesI = [[5, 7.2], [14.2, 16.4], [23.4, 25.6]];
  muro('izq', zf, zb, simplesI.map(([a, b]) => [a, b, filas]));
  for (let k = 0; k < 4; k++) for (const [a, b] of simplesI) vano('izq', a, b, k, false);

  // ---------- BACK (inferred, same rhythm) ----------
  muro('fondo', 0, W, [
    [1.8, 4.3, filas], [6.5, 11.5, filas], [13.7, 16.2, filas]
  ]);
  for (let k = 0; k < 4; k++) {
    vano('fondo', 1.8, 4.3, k, true);
    vano('fondo', 13.7, 16.2, k, false);
    ventana('fondo', 6.5, 11.5, sill(k), din(k), zb, { vidrio: VI, marco: MA, nx: 3 });
  }
  pano('fondo', 8.2, 9.8, 0, 2.2, Z1 + 0.02, 'metal', 0x3b3938);

  // ---------- ROOF ----------
  techo(xi, xd, zf, zb, TE + 0.02, 'concreto', 0x85817a);
  // Brick coping on the parapet
  const c = 0.09;
  caja(0, W, H, H + c, Z0, zf, 'ladrillo', BR2);
  caja(0, W, H, H + c, zb, Z1, 'ladrillo', BR2);
  caja(0, E, H, H + c, zf, zb, 'ladrillo', BR2);
  caja(xd, W, H, H + c, zf, zb, 'ladrillo', BR2);
  // Stair and lift housing, set well back and hidden from the street
  caja(6.8, 11.2, TE, 16, 14, 19, 'ladrillo', BR);
  caja(6.7, 11.3, 16, 16.1, 13.9, 19.1, 'concreto', CO);
  pano('frente', 8.4, 9.4, TE + 0.05, 15.8, 13.98, 'metal', 0x4a4745);
  // Skylights
  for (const z of [7, 23]) {
    caja(7.6, 10.4, TE, TE + 0.35, z, z + 2, 'concreto', CO);
    techo(7.75, 10.25, z + 0.15, z + 1.85, TE + 0.37, 'vidrio', VI);
  }
}

export const medidas = { ancho: 79.8, fondo: 10.3, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5b40, BR2 = 0x844a35, BASE = 0x7c4938, GRIS = 0x77746d, TEJA = 0x86695b;
  const VID = 0x4c5862, MAR = 0x3b3733, BAR = 0xb5b1a8;
  const H0 = 2.1, P = 2.65, N = 5, ROOF = H0 + P * N, PAR = 15.9;
  const W = 17.8, ZC = 0.75, ZB = 10.2;

  // gabled cap: closed prism between z0 and z1, from y0 to shoulders ys and peak yp
  function hastial(a, b, y0, ys, yp, z0, z1, colTecho){
    const m = (a + b) / 2;
    for (const z of [z0, z1]) {
      cuad([a, y0, z], [m, y0, z], [m, yp, z], [a, ys, z], 'ladrillo', BR);
      cuad([m, y0, z], [b, y0, z], [b, ys, z], [m, yp, z], 'ladrillo', BR);
    }
    cuad([a, y0, z0], [a, y0, z1], [a, ys, z1], [a, ys, z0], 'ladrillo', BR);
    cuad([b, y0, z0], [b, y0, z1], [b, ys, z1], [b, ys, z0], 'ladrillo', BR);
    cuad([a, ys, z0], [m, yp, z0], [m, yp, z1], [a, ys, z1], 'liso', colTecho);
    cuad([m, yp, z0], [b, ys, z0], [b, ys, z1], [m, yp, z1], 'liso', colTecho);
  }

  function bloque(X, hombro){
    // main mass and semi-basement plinth
    caja(X, X + W, 0, ROOF, ZC, ZB, 'ladrillo', BR);
    caja(X, X + W, 0, H0 - 0.15, 0, ZC, 'ladrillo', BASE);
    caja(X, X + W, H0 - 0.15, H0, -0.2, ZC, 'concreto', 0x99958c);
    for (const q of [0.1, 3.4, 6.9, 10.6, 14.1, 17.4])
      caja(X + q, X + q + 0.3, 0, H0 - 0.15, -0.06, 0.02, 'concreto', GRIS);
    for (const q of [4.1, 7.65, 11.25])
      ventana('frente', X + q, X + q + 2.4, 0.75, 1.6, 0, {vidrio: 0x1d2022, marco: 0x55524d, nx: 5, ny: 1});

    // end walls, slightly projecting small-window bays
    for (const s of [0, 1]) {
      const f = (a, b) => s ? [X + W - b, X + W - a] : [X + a, X + b];
      const e = f(0, 1.95), c = f(1.95, 3.55), g = f(3.55, 6.9);
      caja(e[0], e[1], H0, PAR, 0.4, ZC, 'ladrillo', BR);
      for (const y of [14.55, 14.85, 15.15])
        caja(e[0], e[1], y, y + 0.12, 0.33, 0.42, 'ladrillo', BR2);
      caja(e[0], e[1], PAR - 0.12, PAR, 0.33, 0.42, 'ladrillo', BR2);
      caja(c[0], c[1], H0, ROOF, 0.2, ZC, 'ladrillo', BR);
      caja(c[0], c[1], ROOF, 15.85, 0.2, 1.0, 'ladrillo', BR);
      hastial(c[0], c[1], 15.85, 16.0, 16.5, 0.2, 1.0, BR2);
      // recessed large windows between brick spandrels
      for (let k = 0; k < N; k++) {
        const y = H0 + k * P;
        const yb = k === 0 ? H0 : y - P + 2.35;
        caja(g[0], g[1], yb, y + 0.4, 0.42, ZC, 'ladrillo', BR);
        caja(g[0], g[1], y + 0.34, y + 0.42, 0.36, ZC, 'concreto', 0x8c7468);
        ventana('frente', g[0] + 0.05, g[1] - 0.05, y + 0.42, y + 2.35, ZC, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
        baranda('frente', g[0] + 0.05, g[1] - 0.05, y + 0.42, 0.52, {alto: 0.6, color: BAR, cada: 0.32});
        const w = f(2.12, 3.42);
        ventana('frente', w[0], w[1], y + 1.05, y + 2.35, 0.2, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      }
      caja(g[0], g[1], H0 + 4 * P + 2.35, PAR, 0.42, ZC, 'ladrillo', BR);
      caja(g[0], g[1], PAR - 0.12, PAR, 0.36, 0.44, 'ladrillo', BR2);
    }

    // central projecting bay
    const a = X + 6.9, b = X + 10.9, wa = X + 7.45, wb = X + 10.35;
    caja(a, wa, H0, ROOF, 0, ZC, 'ladrillo', BR);
    caja(wb, b, H0, ROOF, 0, ZC, 'ladrillo', BR);
    for (let k = 0; k < N; k++) {
      const y = H0 + k * P;
      const yb = k === 0 ? H0 : y - P + 2.3;
      caja(wa, wb, yb, y + 1.2, 0.12, ZC, 'ladrillo', BR);
      if (k < N - 1) {
        caja(wa, wb, y + 1.2, y + 2.3, 0.35, ZC, 'ladrillo', BR2);
        ventana('frente', wa, wb, y + 1.2, y + 2.3, 0.35, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
      } else {
        ventana('frente', wa, wb, y + 1.2, y + 2.3, ZC, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
      }
      if (k > 0) caja(X + 8.75, X + 9.05, y + 0.35, y + 0.65, 0.08, 0.14, 'metal', 0x5b4a40);
    }
    // stepped corbels either side of the deep top opening
    for (let i = 0; i < 3; i++) {
      const y = 14.5 + i * 0.18, d = 0.12 + i * 0.12;
      caja(wa, wa + d, y, y + 0.18, 0.05, ZC, 'ladrillo', BR2);
      caja(wb - d, wb, y, y + 0.18, 0.05, ZC, 'ladrillo', BR2);
    }
    caja(wa, wb, 15.0, ROOF, 0, ZC, 'ladrillo', BR);
    caja(a, b, ROOF, 16.3, 0, 2.5, 'ladrillo', BR);
    hastial(a, b, 16.3, hombro, 17.6, 0, 2.5, BR2);

    // roof: low tiled slopes behind parapets
    caja(X, X + 0.2, ROOF, PAR, ZC, ZB, 'ladrillo', BR);
    caja(X + W - 0.2, X + W, ROOF, PAR, ZC, ZB, 'ladrillo', BR);
    caja(X + 0.2, X + W - 0.2, ROOF, PAR - 0.2, ZB - 0.2, ZB, 'ladrillo', BR);
    inclinado(X + 0.2, X + W - 0.2, ROOF + 0.02, ZC, 15.85, 5.5, 'liso', TEJA);
    inclinado(X + 0.2, X + W - 0.2, 15.85, 5.5, ROOF + 0.02, ZB - 0.2, 'liso', TEJA);

    // rear facade
    for (let k = 0; k < N; k++) {
      const y = H0 + k * P;
      for (const q of [[1.6, 3.4], [4.8, 7.4], [10.4, 13.0], [14.4, 16.2]])
        ventana('fondo', X + q[0], X + q[1], y + 0.95, y + 2.35, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
    // mostly blank side walls; windows only above the low links
    for (let k = 0; k < N; k++) {
      const y = H0 + k * P;
      if (X < 1 || k > 2) ventana('izq', 6.2, 7.2, y + 1.15, y + 2.3, X, {vidrio: VID, marco: MAR});
      if (X > 60 || k > 2) ventana('der', 6.2, 7.2, y + 1.15, y + 2.3, X + W, {vidrio: VID, marco: MAR});
    }
  }

  function enlace(x0, x1){
    const L = x1 - x0, zf = 1.0, zr = 4.5;
    caja(x0, x1, 0, 4.9, zf, zr, 'ladrillo', BR);
    caja(x0, x1, 0, H0 - 0.15, zf - 0.12, zf, 'ladrillo', BASE);
    caja(x0, x1, H0 - 0.15, H0, zf - 0.3, zf, 'concreto', 0x99958c);
    caja(x0, x1, 0, 8.3, zr, ZB, 'ladrillo', BR);
    // tiled lean-to and gabled rear roof
    caja(x0, x1, 4.8, 4.92, zf - 0.15, zf + 0.05, 'ladrillo', BR2);
    inclinado(x0, x1, 4.92, zf - 0.15, 6.8, zr, 'liso', TEJA);
    hastial(x0, x1, 8.3, 8.5, 10.2, zr, ZB, TEJA);

    // small gabled bay
    const c = x0 + L * 0.43, a = c - 1.6, b = c + 1.6;
    caja(a, b, 0, 4.9, 0.45, zf, 'ladrillo', BR);
    caja(a, b, 4.9, 5.0, 0.45, 2.8, 'ladrillo', BR);
    hastial(a, b, 5.0, 5.2, 6.3, 0.45, 2.8, BR2);
    caja(a, b, H0 - 0.15, H0, 0.3, 0.45, 'concreto', 0x99958c);
    ventana('frente', c - 1.15, c + 1.15, H0 + 0.45, H0 + 2.35, 0.45, {vidrio: VID, marco: MAR, nx: 2, ny: 1});

    // flanking windows and basement openings
    for (const w of [[x0 + 0.9, x0 + 3.3], [x0 + 8.1, x0 + 10.1], [x0 + 10.7, x0 + 12.5]]) {
      ventana('frente', w[0], w[1], H0 + 0.45, H0 + 2.35, zf, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
      ventana('frente', w[0], w[1], 0.75, 1.6, zf - 0.12, {vidrio: 0x1d2022, marco: 0x55524d, nx: 4, ny: 1});
    }
    // upper set-back windows
    for (const q of [2.2, 5.45, 8.7])
      ventana('frente', x0 + q, x0 + q + 2.2, 7.1, 8.2, zr, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    // rear: entrance and windows
    const m = (x0 + x1) / 2;
    ventana('fondo', m - 1.1, m + 1.1, 0.05, 2.4, ZB, {vidrio: 0x39434a, marco: MAR, nx: 2, ny: 1});
    for (const y of [3.0, 5.8])
      for (const q of [1.5, 5.45, 9.4])
        ventana('fondo', x0 + q, x0 + q + 2.2, y, y + 1.4, ZB, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }

  bloque(0.1, 16.6);
  bloque(31.0, 16.6);
  bloque(61.9, 16.9);
  enlace(17.9, 31.0);
  enlace(48.8, 61.9);
}

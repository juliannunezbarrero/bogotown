export const medidas = { ancho: 23.7, fondo: 39.2, alto: 19.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3cdb6, CREMA2 = 0xc6c0a9, ROJO = 0x8c3a30, OSC = 0x2d2c2b;
  const PISO = 0x8b8880, SETO = 0x7d9a35, SETO2 = 0x93ad42;
  const CLARO = 0xb4babb, MEDIO = 0x7d8789, NEGRO = 0x3b464c;
  const H = 17.3, S = 3.9, ROOF = 16.8, F = 1.1;
  const sill = i => 6.1 + 2.75 * i;
  const WH = 1.45;
  // solid bands between window rows
  const bandas = [[S, 6.1], [7.55, 8.85], [10.3, 11.6], [13.05, 14.35], [15.8, H]];
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- MAIN VOLUME ----------
  caja(0.8, 10.2, S, ROOF, 0.35, 39, 'concreto', CREMA);
  caja(10.2, 12.9, S, ROOF, 1.2, 39, 'concreto', CREMA2);
  caja(12.9, 23.7, S, ROOF, 0.35, 39, 'concreto', CREMA);
  bajo(0.8, 10.2, 0.35, 39, S, CREMA2);
  bajo(10.2, 12.9, 0.35, 39, S, CREMA2);
  bajo(12.9, 23.7, 0.35, 39, S, CREMA2);
  techo(1, 23.5, 1.3, 38.8, ROOF + 0.02, 'concreto', 0x8f8c84);

  // parapets with dark coping
  const pretil = (x0, x1, z0, z1) => {
    caja(x0, x1, ROOF, H, z0, z1, 'concreto', CREMA);
    caja(x0, x1, H, H + 0.06, z0, z1, 'metal', OSC);
  };
  pretil(0.8, 10.2, 0.35, 0.6);
  pretil(10.2, 12.9, 1.2, 1.45);
  pretil(12.9, 23.7, 0.35, 0.6);
  pretil(0.8, 1.05, 0.6, 39);
  pretil(23.45, 23.7, 0.6, 39);
  pretil(1.05, 23.45, 38.75, 39);

  // ---------- FRONT BAYS ----------
  const bahiaFrente = (x0, x1, w0, w1, cortes, tonos) => {
    caja(w0, w1, S, H - 0.2, 0.18, 0.36, 'liso', OSC);
    for (const [y0, y1] of bandas) {
      caja(x0, x1, y0, y1, 0, 0.36, 'concreto', CREMA);
      bajo(x0, x1, 0, 0.36, y0, CREMA2);
    }
    caja(x0, x1, H, H + 0.06, 0, 0.36, 'metal', OSC);
    for (let i = 0; i < 4; i++) {
      const s = sill(i);
      if (w0 - x0 > 0.05) caja(x0, w0, s, s + WH, 0.1, 0.36, 'concreto', CREMA);
      if (x1 - w1 > 0.05) caja(w1, x1, s, s + WH, 0.1, 0.36, 'concreto', CREMA);
      caja(x0, x1, s - 0.06, s, -0.04, 0.2, 'metal', OSC);
      for (let k = 0; k < cortes.length - 1; k++) {
        ventana('frente', cortes[k], cortes[k + 1], s, s + WH, 0.18,
          { vidrio: tonos[i][k], marco: OSC, grosor: 0.06 });
      }
    }
  };
  bahiaFrente(3.3, 10.2, 3.4, 9.7, [3.4, 5.7, 6.5, 9.7], [
    [MEDIO, NEGRO, CLARO], [CLARO, NEGRO, CLARO], [NEGRO, NEGRO, CLARO], [NEGRO, MEDIO, CLARO]]);
  bahiaFrente(12.9, 22.2, 13.1, 22, [13.1, 16.1, 16.6, 19.6, 20.1, 22], [
    [CLARO, NEGRO, MEDIO, NEGRO, CLARO], [NEGRO, NEGRO, CLARO, NEGRO, CLARO],
    [CLARO, NEGRO, MEDIO, NEGRO, CLARO], [CLARO, NEGRO, CLARO, NEGRO, CLARO]]);

  // recessed centre: small dark windows and vents
  for (let i = 0; i < 4; i++) {
    const s = sill(i);
    ventana('frente', 10.3, 12.8, s + 0.2, s + 1.3, 1.2, { vidrio: NEGRO, marco: OSC, nx: 2 });
    pano('frente', 11.9, 12.15, s - 0.75, s - 0.5, 1.18, 'metal', 0x6d6a62);
  }
  // dark flue rising above the roof
  caja(12.82, 13.02, S, 18.7, -0.08, 0.42, 'metal', OSC);
  // right-hand pier
  caja(23.2, 23.7, 0, H + 0.4, -0.2, 0.7, 'concreto', CREMA);

  // ---------- LEFT FACADE ----------
  const bahiaIzq = (px, z0, z1, w0, w1, n) => {
    caja(px + 0.14, 0.82, S, H - 0.2, w0, w1, 'liso', OSC);
    for (const [y0, y1] of bandas) {
      caja(px, 0.82, y0, y1, z0, z1, 'concreto', CREMA);
      bajo(px, 0.82, z0, z1, y0, CREMA2);
    }
    caja(px, 0.82, H, H + 0.06, z0, z1, 'metal', OSC);
    for (let i = 0; i < 4; i++) {
      const s = sill(i);
      if (w0 - z0 > 0.05) caja(px + 0.04, 0.82, s, s + WH, z0, w0, 'concreto', CREMA);
      if (z1 - w1 > 0.05) caja(px + 0.04, 0.82, s, s + WH, w1, z1, 'concreto', CREMA);
      const L = w1 - w0;
      const c = [w0, w0 + L * 0.42, w0 + L * 0.55, w1];
      for (let k = 0; k < 3; k++) {
        const v = k === 1 ? NEGRO : ((i + k + n) % 3 === 0 ? MEDIO : CLARO);
        ventana('izq', c[k], c[k + 1], s, s + WH, px + 0.14,
          { vidrio: v, marco: OSC, grosor: 0.06, nx: k === 1 ? 1 : 2 });
      }
    }
  };
  bahiaIzq(0, 1, 7.6, 1, 7.1, 0);
  bahiaIzq(0.35, 7.6, 14.4, 8.2, 13.9, 1);
  bahiaIzq(0.35, 17.2, 24, 17.7, 23.4, 2);
  bahiaIzq(0, 24, 31, 24.6, 30.4, 0);
  bahiaIzq(0.35, 31, 38.2, 31.6, 37.6, 1);
  for (let i = 0; i < 4; i++) {
    ventana('izq', 14.9, 16.7, sill(i) + 0.2, sill(i) + 1.3, 0.8, { vidrio: NEGRO, marco: OSC, nx: 2 });
  }
  // chamfered corner of the first bay
  for (const [y0, y1] of bandas) {
    cuad([0, y0, 1], [0.8, y0, 0.35], [0.8, y1, 0.35], [0, y1, 1], 'concreto', CREMA);
    for (const y of [y0, y1]) {
      cuad([0, y, 1], [0.8, y, 0.35], [0.8, y, 1], [0.4, y, 1], 'liso', y === H ? OSC : CREMA2);
    }
  }
  for (let i = 0; i < 4; i++) {
    const s = sill(i), t = s + WH;
    cuad([0.14, s, 1], [0.8, s, 0.46], [0.8, t, 0.46], [0.14, t, 1], 'vidrio', CLARO);
    caja(0.12, 0.2, s, t, 0.96, 1.04, 'metal', OSC);
  }

  // ---------- GROUND FLOOR: raised slab, arcade and shops ----------
  caja(1.3, 23.7, 0, F, 1, 39, 'concreto', PISO);
  caja(4.2, 23.7, F, S, 3.2, 39, 'concreto', CREMA2);
  caja(23.2, 23.7, F, S, 0.7, 3.2, 'concreto', CREMA);
  // edge beams
  caja(0.8, 23.2, 3.4, S, 0.42, 0.8, 'concreto', CREMA);
  bajo(0.8, 23.2, 0.42, 0.8, 3.4, CREMA2);
  caja(0.85, 1.2, 3.4, S, 0.8, 39, 'concreto', CREMA);
  bajo(0.85, 1.2, 0.8, 39, 3.4, CREMA2);
  // columns
  for (const x of [0.8, 4.6, 8.15, 12.55, 17.4, 22.3]) {
    caja(x, x + 0.45, 0, S, 0.36, 0.84, 'concreto', CREMA);
  }
  for (const z of [4, 7.4, 11, 14.2, 17.2, 20.6, 24, 27.5, 31, 34.6, 38.5]) {
    caja(0.8, 1.32, 0, S, z, z + 0.45, 'concreto', CREMA);
  }
  // planters with hedges, front
  const jardF = (x0, x1) => {
    caja(x0, x1, 0, 0.18, -0.12, 1, 'concreto', ROJO);
    caja(x0, x1, 0.18, 1.2, 0.05, 1.02, 'concreto', ROJO);
    let k = 0;
    for (let x = x0 + 0.05; x < x1 - 0.1; x += 0.6, k++) {
      const e = Math.min(x + 0.6, x1 - 0.05);
      caja(x, e, 1.18, 1.6 + (k % 3) * 0.05, 0.12 + (k % 2) * 0.04, 0.95, 'concreto', k % 2 ? SETO : SETO2);
    }
  };
  jardF(1.26, 8.2);
  jardF(12.9, 19.9);
  // planters, left side
  const jardI = (z0, z1) => {
    caja(0.4, 1.32, 0, 1.2, z0, z1, 'concreto', ROJO);
    let k = 0;
    for (let z = z0 + 0.05; z < z1 - 0.1; z += 0.8, k++) {
      const e = Math.min(z + 0.8, z1 - 0.05);
      caja(0.47, 1.25, 1.18, 1.6 + (k % 3) * 0.05, z, e, 'concreto', k % 2 ? SETO : SETO2);
    }
  };
  jardI(1.02, 7.4);
  jardI(11.4, 20.6);
  jardI(24.4, 38.9);
  // stairs
  const N = 6;
  const escF = (x0, x1) => {
    for (let k = 0; k < N; k++) {
      caja(x0, x1, 0, F * (k + 1) / N, -0.5 + k * 0.25, 1.02, 'concreto', k % 2 ? 0x9c988d : 0x928e84);
    }
    for (const x of [x0 - 0.22, x1]) {
      caja(x, x + 0.22, 0, 0.6, -0.55, 0.2, 'concreto', ROJO);
      caja(x, x + 0.22, 0, 1.2, 0.2, 1.02, 'concreto', ROJO);
    }
  };
  escF(8.42, 12.68);
  escF(20.12, 22.3);
  baranda('frente', 8.6, 9.6, F, 1.05, { alto: 0.9, color: OSC, cada: 0.15 });
  for (const [z0, z1] of [[7.9, 11], [21.1, 24]]) {
    for (let k = 0; k < N; k++) {
      caja(0.1 + k * 0.2, 1.32, 0, F * (k + 1) / N, z0, z1, 'concreto', k % 2 ? 0x9c988d : 0x928e84);
    }
  }

  // shopfronts, front
  const G = 3.7;
  ventana('frente', 4.4, 8, F + 0.05, G, 3.2, { vidrio: 0x4a3a35, marco: OSC, nx: 3 });
  ventana('frente', 8.4, 9.9, F + 0.05, G, 3.2, { vidrio: 0x3a3536, marco: OSC, nx: 1 });
  ventana('frente', 10, 12.4, F + 0.05, G - 0.2, 3.2, { vidrio: 0x30383c, marco: OSC, nx: 2, ny: 1 });
  ventana('frente', 13.1, 17.2, F + 0.05, G, 3.2, { vidrio: 0x3a4246, marco: OSC, nx: 3 });
  ventana('frente', 17.8, 20.6, F + 0.05, G, 3.2, { vidrio: 0x3a4246, marco: OSC, nx: 2 });
  ventana('frente', 20.9, 22.7, F + 0.05, G - 0.2, 3.2, { vidrio: 0x2f383d, marco: OSC, nx: 2 });
  // purple graphics on the lower glass
  const MOR = 0x87547f;
  for (const [a, b] of [[4.5, 7.9], [8.5, 9.8], [13.2, 17.1]]) {
    const n = Math.round((b - a) / 0.42), w = (b - a) / n;
    for (let k = 0; k < n; k++) {
      const h = 0.62 + 0.2 * Math.sin(k * 1.1 + a);
      pano('frente', a + k * w, a + (k + 1) * w, F + 0.08, F + 0.1 + h, 3.12, 'liso', MOR);
    }
  }
  // golden arch of the corner shop
  for (let k = 0; k < 10; k++) {
    const a = Math.PI * k / 10, b = Math.PI * (k + 1) / 10;
    const q = (r, t) => [6.6 + r * Math.cos(t), 2.1 + r * Math.sin(t), 3.11];
    cuad(q(0.85, a), q(1.05, a), q(1.05, b), q(0.85, b), 'liso', 0xd0a552);
  }
  // small blue and white sign hung from the beam
  caja(20.1, 20.75, 3.05, 3.42, 0.5, 0.58, 'liso', 0xe8ebee);
  pano('frente', 20.16, 20.69, 3.1, 3.37, 0.48, 'liso', 0x2c5fa8);

  // shopfronts, left arcade
  for (let k = 0; k < 10; k++) {
    const z = 3.5 + k * 3.5;
    ventana('izq', z, z + 3.1, F + 0.05, G, 4.2, { vidrio: k % 3 === 1 ? 0x4a3a35 : 0x3a4246, marco: OSC, nx: 2 });
  }

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++) {
    const s = sill(i);
    for (const [a, b] of [[2.2, 8.2], [15.4, 21.6]]) {
      ventana('fondo', a, b, s, s + WH, 39, { vidrio: i % 2 ? CLARO : MEDIO, marco: OSC, nx: 4 });
    }
    ventana('fondo', 10.4, 12.9, s + 0.2, s + 1.3, 39, { vidrio: NEGRO, marco: OSC, nx: 2 });
  }
  ventana('fondo', 5.5, 9.5, 1.9, 3.4, 39, { vidrio: NEGRO, marco: OSC, nx: 3 });
  pano('fondo', 14, 17, F, 3.5, 39.03, 'metal', 0x5b5a56);

  // ---------- ROOF ----------
  // penthouse, left part with dark window strip
  caja(8.8, 13, ROOF, 19.3, 3, 14, 'concreto', CREMA);
  caja(8.7, 13.05, 19.3, 19.4, 2.9, 14.1, 'metal', 0x5a5852);
  ventana('frente', 10, 12.8, 17.6, 18.75, 3, { vidrio: NEGRO, marco: OSC, nx: 3 });
  ventana('izq', 4.5, 12, 17.6, 18.75, 8.8, { vidrio: MEDIO, marco: OSC, nx: 5 });
  // right part with gently curved roof
  const curva = x => 19.6 - 1.0 * Math.pow(Math.max(0, (x - 15.6) / 4.6), 2);
  const M = 8, x0 = 13, dx = 7.2 / M;
  for (let k = 0; k < M; k++) {
    const a = x0 + k * dx, b = a + dx, ya = curva(a), yb = curva(b);
    cuad([a, ROOF, 3.2], [b, ROOF, 3.2], [b, yb, 3.2], [a, ya, 3.2], 'concreto', CREMA);
    cuad([a, ROOF, 14], [b, ROOF, 14], [b, yb, 14], [a, ya, 14], 'concreto', CREMA);
    cuad([a, ya, 3], [b, yb, 3], [b, yb, 14], [a, ya, 14], 'metal', 0x8d8b84);
    cuad([a, ya - 0.14, 3], [b, yb - 0.14, 3], [b, yb, 3], [a, ya, 3], 'metal', 0x6a6861);
    ventana('frente', a + 0.03, b - 0.03, 17.3, Math.min(ya, yb) - 0.25, 3.2,
      { vidrio: MEDIO, marco: 0x77756e, grosor: 0.05 });
  }
  cuad([20.2, ROOF, 3.2], [20.2, ROOF, 14], [20.2, curva(20.2), 14], [20.2, curva(20.2), 3.2], 'concreto', CREMA);
  // chimney by the right pier, stair and tank block at the back
  caja(22.1, 22.8, ROOF, 18.1, 0.6, 1.4, 'concreto', 0x9b9a94);
  caja(10, 15, ROOF, 19.2, 24, 30, 'concreto', CREMA2);
  // terrace glass railings with posts
  const T = H + 0.06;
  baranda('frente', 0.9, 8.7, T, 0.47, { alto: 0.6, color: 0x4a4a48, vidrio: 0xaebbbe, cada: 1.6 });
  baranda('frente', 13.2, 21.9, T, 0.47, { alto: 0.6, color: 0x4a4a48, vidrio: 0xaebbbe, cada: 1.6 });
  baranda('izq', 0.7, 38.7, T, 0.92, { alto: 0.6, color: 0x4a4a48, vidrio: 0xaebbbe, cada: 1.6 });
  for (let k = 0; k <= 5; k++) {
    const x = 0.95 + k * 1.53;
    caja(x, x + 0.06, H, H + 0.75, 0.44, 0.5, 'metal', OSC);
  }
  for (let k = 0; k <= 20; k++) {
    const z = 0.8 + k * 1.88;
    caja(0.89, 0.95, H, H + 0.75, z, z + 0.06, 'metal', OSC);
  }
}

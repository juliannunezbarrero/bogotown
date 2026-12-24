export const medidas = { ancho: 13.4, fondo: 25.0, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, D = 25;
  const BLANCO = 0xdcdee1, BLANCO2 = 0xd0d3d6, AZUL = 0x34435a, AZULOSC = 0x222e42,
        REJA = 0x2f4257, GRIS = 0x8b8f92, OSC = 0x14181e, ZINC = 0xa3a8aa;

  // ---------- Main volumes ----------
  // left two-storey volume
  caja(0, 2.5, 0, 7.2, 0, D, 'liso', BLANCO);
  // right warehouse volume, behind a front wall with real openings
  caja(2.5, W, 0, 6.4, 0.6, D, 'liso', BLANCO);
  caja(2.5, 2.65, 0, 2.8, 0, 0.6, 'liso', BLANCO);
  caja(4.9, 5.45, 0, 2.8, 0, 0.6, 'liso', AZULOSC);
  caja(6.4, W, 0, 2.8, 0, 0.6, 'liso', BLANCO);
  caja(2.5, W, 2.8, 6.4, 0, 0.6, 'liso', BLANCO);

  // ---------- Parapets ----------
  caja(2.5, 5.6, 6.4, 7.0, 0, 0.25, 'liso', BLANCO);
  caja(5.6, 11.2, 6.4, 6.75, 0, 0.25, 'liso', BLANCO);
  caja(11.2, W, 6.4, 7.05, 0, 0.25, 'liso', BLANCO);
  caja(W - 0.2, W, 6.4, 6.85, 0.25, D, 'liso', BLANCO2);
  caja(2.5, W - 0.2, 6.4, 6.75, D - 0.2, D, 'liso', BLANCO2);
  // copings
  caja(0, 2.5, 7.2, 7.26, 0, 0.25, 'concreto', GRIS);
  caja(2.5, 5.6, 7.0, 7.04, 0, 0.25, 'concreto', GRIS);
  caja(5.6, 11.2, 6.75, 6.79, 0, 0.25, 'concreto', GRIS);
  caja(11.2, W, 7.05, 7.09, 0, 0.25, 'concreto', GRIS);

  // ---------- Roofs ----------
  techo(0.05, 2.45, 0.3, D - 0.05, 7.22, 'concreto', 0x85898a);
  const xa = 2.5, xb = W - 0.2, xm = (xa + xb) / 2, za = 0.6, zb = D - 0.2, yr = 7.15;
  cuad([xa, 6.42, za], [xm, yr, za], [xm, yr, zb], [xa, 6.42, zb], 'metal', ZINC);
  cuad([xm, yr, za], [xb, 6.42, za], [xb, 6.42, zb], [xm, yr, zb], 'metal', ZINC);
  cuad([xa, 6.4, za], [xb, 6.4, za], [xm, yr, za], [xm, yr, za], 'liso', BLANCO2);
  cuad([xa, 6.4, zb], [xb, 6.4, zb], [xm, yr, zb], [xm, yr, zb], 'liso', BLANCO2);
  caja(xm - 0.15, xm + 0.15, yr - 0.08, yr + 0.05, za, zb, 'metal', GRIS);
  // translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const z0 = 4 + i * 5, z1 = z0 + 1;
    const h = x => 6.45 + (yr - 6.42) * (x - xa) / (xm - xa);
    cuad([3.6, h(3.6), z0], [6.8, h(6.8), z0], [6.8, h(6.8), z1], [3.6, h(3.6), z1], 'liso', 0xc3cfcc);
  }

  // ---------- Upper floor window with blinds ----------
  ventana('frente', 0.1, 2.15, 5.08, 6.35, 0, {vidrio: 0x5d6f82, marco: 0x6f7376, grosor: 0.06, saliente: 0.06, nx: 1, ny: 1});
  ventana('frente', 0.1, 2.15, 4.75, 5.08, 0, {vidrio: 0x46525e, marco: 0x6f7376, grosor: 0.05, saliente: 0.06, nx: 3, ny: 1});
  for (let i = 0; i < 11; i++) {
    const y = 5.2 + i * 0.1;
    caja(0.16, 2.09, y, y + 0.022, -0.035, 0, 'metal', 0x8896a3);
  }
  caja(0.02, 2.23, 4.65, 4.75, -0.12, 0, 'concreto', 0x74787b);

  // ---------- Long raised panel on the right wall ----------
  caja(7.4, W, 4.65, 6.35, -0.1, 0, 'liso', 0xd6d9dc);
  caja(7.4, W, 4.6, 4.65, -0.12, 0, 'liso', 0xb4b8bc);

  // ---------- Ground floor ----------
  // blue painted base
  caja(0, 2.5, 0, 1.85, -0.02, 0, 'liso', 0x59667a);
  caja(6.4, W, 0, 1.85, -0.02, 0, 'liso', AZUL);
  // left blue shutter
  caja(0, 0.75, 0.4, 2.8, -0.07, 0, 'metal', AZULOSC);
  for (let i = 0; i < 11; i++) {
    const y = 0.55 + i * 0.2;
    caja(0.04, 0.68, y, y + 0.03, -0.09, -0.07, 'metal', 0x31415a);
  }
  // recessed garage shutter
  caja(2.65, 4.9, 0, 2.8, 0.2, 0.6, 'metal', AZULOSC);
  for (let i = 0; i < 18; i++) {
    const y = 0.1 + i * 0.15;
    caja(2.67, 4.88, y, y + 0.035, 0.17, 0.2, 'metal', 0x31415a);
  }
  caja(2.6, 4.95, 2.8, 2.9, -0.04, 0, 'metal', AZUL);
  // recessed entrance
  pano('frente', 5.45, 6.4, 0, 2.8, 0.59, 'liso', OSC);
  ventana('frente', 5.5, 6.35, 0.05, 2.7, 0.57, {vidrio: 0x1e2730, marco: AZULOSC, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
  caja(5.4, 6.45, 2.8, 2.88, -0.04, 0, 'metal', AZUL);

  // ---------- Wall fittings ----------
  caja(2.5, 2.56, 1.9, 5.25, -0.06, 0, 'metal', 0x6a6e72);
  for (const x of [4.45, 12.7]) {
    caja(x, x + 0.22, 3.95, 4.1, -0.12, 0, 'metal', 0x55595d);
    pano('frente', x + 0.03, x + 0.19, 3.97, 4.08, -0.125, 'liso', 0xd9dad2);
  }
  caja(1.84, 1.92, 4.42, 4.56, -0.2, 0, 'metal', 0x2c2f33);
  caja(1.74, 2.02, 4.36, 4.46, -0.34, -0.16, 'metal', 0x2c2f33);

  // ---------- Front steel fence, tied back to the wall ----------
  const F0 = -1.42, F1 = -1.36;
  const barras = (a, b, y1) => {
    const n = Math.max(1, Math.round((b - a) / 0.19));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.016, x + 0.016, 0, y1, F0 + 0.01, F1 - 0.01, 'metal', REJA);
    }
    caja(a, b, 0.12, 0.18, F0, F1, 'metal', REJA);
    caja(a, b, y1 - 0.06, y1, F0, F1, 'metal', REJA);
  };
  const poste = (x, h, g) => caja(x - g, x + g, 0, h, -1.46, -1.32, 'metal', REJA);

  barras(0.05, 2.1, 2.5);
  barras(2.1, 5.4, 3.65);
  barras(5.4, 6.5, 3.4);
  barras(6.5, 10.2, 3.4);
  barras(10.2, 12.5, 3.4);
  barras(12.5, 13.33, 3.4);
  poste(0.06, 3.7, 0.05);
  poste(2.1, 3.75, 0.09);
  poste(2.42, 3.7, 0.05);
  poste(5.4, 3.7, 0.06);
  poste(6.5, 3.7, 0.06);
  poste(10.2, 3.7, 0.08);
  poste(12.5, 3.4, 0.06);
  poste(13.33, 3.4, 0.05);
  // high top beam and secondary rails
  caja(0.01, 11.2, 3.68, 3.78, -1.45, -1.33, 'metal', REJA);
  caja(6.5, 9.7, 2.56, 2.64, -1.45, -1.35, 'metal', REJA);
  caja(2.1, 5.4, 1.75, 1.81, F0, F1, 'metal', REJA);

  // returns that connect the fence to the facade
  const retorno = (x, h) => {
    for (let i = 1; i < 7; i++) {
      const z = -1.38 + i * 0.197;
      caja(x - 0.016, x + 0.016, 0, h, z - 0.016, z + 0.016, 'metal', REJA);
    }
    caja(x - 0.03, x + 0.03, h - 0.06, h, -1.4, 0, 'metal', REJA);
    caja(x - 0.03, x + 0.03, 1.5, 1.56, -1.4, 0, 'metal', REJA);
    caja(x - 0.03, x + 0.03, 0.12, 0.18, -1.4, 0, 'metal', REJA);
  };
  retorno(2.42, 3.3);
  retorno(5.4, 3.4);
  retorno(13.33, 3.4);
  caja(2.32, 2.52, 0, 0.45, -1.3, 0, 'concreto', 0xa4a7a8);

  // ---------- Party walls: slight pilasters on the right ----------
  for (let i = 1; i < 5; i++) {
    pano('der', i * 5 - 0.15, i * 5 + 0.15, 0, 6.4, W, 'concreto', 0xc3c6c8);
  }

  // ---------- Back (inferred) ----------
  rejilla(3.2, 12.8, 4.4, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x4c5a66, marco: 0x6f7376, saliente: 0.06, nx: 3, ny: 1});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D, 'vidrio', 0x4c5a66);
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 6.2, 9.2, 0, 2.8, D, 'metal', AZULOSC);
}

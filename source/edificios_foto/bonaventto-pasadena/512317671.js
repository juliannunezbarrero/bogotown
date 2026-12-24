export const medidas = { ancho: 9.0, fondo: 3.0, alto: 5.62 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, D = 3.0;
  const BLANCO = 0xeeeeec, BLANCO2 = 0xf6f6f4, SOMBRA = 0xdcdddc;
  const ALU = 0xc9cdcd, REJA = 0xf0f0ee;
  const xi = 0.1;      // left wall plane (the roof slab overhangs it)
  const zb = 0.3;      // recessed ground floor plane
  const zf = D - 0.1;  // back wall plane

  // ---------- Main volumes ----------
  caja(xi, W, 0, 2.6, zb, zf, 'concreto', BLANCO);
  caja(xi, W, 2.55, 5.25, 0, zf, 'concreto', BLANCO);
  pano('frente', xi, W, 0, 0.12, zb - 0.01, 'liso', SOMBRA);

  // ---------- Roof: white fascia, thin flashing, flat deck ----------
  caja(0, W, 5.22, 5.5, -0.22, D, 'liso', BLANCO2);
  caja(0, W, 5.5, 5.55, -0.26, D, 'metal', 0xd5d8d8);
  techo(0.15, W - 0.15, 0.05, D - 0.15, 5.56, 'concreto', 0xa9a8a2);
  caja(W - 0.14, W, 5.54, 5.62, -0.2, D, 'liso', BLANCO);

  // Window with unevenly spaced mullions and a projecting sill
  function ventanal(a0, a1, y0, y1, p, vidrio, cortes) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: ALU, grosor: 0.06, saliente: 0.06});
    for (const c of cortes) {
      const x = a0 + (a1 - a0) * c;
      caja(x - 0.03, x + 0.03, y0 + 0.02, y1 - 0.02, p - 0.06, p + 0.01, 'metal', ALU);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, p - 0.13, p + 0.02, 'liso', BLANCO2);
  }

  // ---------- Upper floor, main facade ----------
  ventanal(0.65, 2.92, 3.8, 5.05, 0, 0xb4c2c3, [0.2, 0.5, 0.79]);
  ventanal(5.72, 8.65, 3.8, 5.08, 0, 0x7f929b, [0.18, 0.46, 0.74]);

  // Small louvred bathroom window
  ventana('frente', 4.42, 5.28, 4.48, 5.05, 0, {vidrio: 0x4c5b61, marco: ALU, grosor: 0.05, saliente: 0.05});
  caja(4.45, 5.25, 4.76, 4.79, -0.07, 0.01, 'metal', ALU);
  caja(4.45, 5.25, 4.9, 4.93, -0.1, 0.01, 'metal', ALU);
  caja(4.38, 5.32, 4.4, 4.48, -0.12, 0.02, 'liso', BLANCO2);

  // Small fixture under the eave at the left corner
  caja(0.14, 0.3, 5.02, 5.2, -0.14, 0.01, 'liso', 0xe2e2de);

  // ---------- Ground floor, main facade ----------
  ventanal(1.2, 3.35, 1.0, 2.45, zb, 0x7c8b8e, [0.2, 0.5, 0.79]);
  ventanal(5.9, 8.3, 1.0, 2.45, zb, 0x74848a, [0.2, 0.5, 0.79]);

  // Entrance, mostly hidden by the shrubs
  caja(4.2, 5.2, 0, 2.25, zb - 0.05, zb + 0.02, 'liso', BLANCO2);
  caja(4.28, 5.12, 0.05, 2.17, zb - 0.08, zb, 'liso', 0xd6d5cf);
  caja(4.98, 5.03, 1.0, 1.2, zb - 0.12, zb - 0.07, 'metal', 0x77777a);
  caja(4.1, 5.3, 0, 0.14, zb - 0.45, zb, 'concreto', 0xb9b5aa);

  // Wall lantern
  caja(0.93, 0.97, 1.5, 1.56, zb - 0.16, zb + 0.01, 'metal', 0x2c2c2e);
  caja(0.88, 1.02, 1.2, 1.5, zb - 0.2, zb - 0.06, 'metal', 0x2c2c2e);

  // ---------- Front garden enclosure ----------
  const zr = -1.38, zp = -1.46;
  caja(0, W, 0, 0.06, zp + 0.02, zb + 0.02, 'liso', 0x5f7a35);
  caja(0, W, 0, 0.35, zp, zp + 0.16, 'concreto', BLANCO);
  caja(0, 0.16, 0, 0.35, zp, zb + 0.02, 'concreto', BLANCO);
  caja(W - 0.16, W, 0, 0.35, zp, zb + 0.02, 'concreto', BLANCO);

  // Front railing
  const n = 44, r = 0.014;
  for (let i = 1; i < n; i++) {
    const x = 0.08 + (W - 0.16) * i / n;
    caja(x - r, x + r, 0.33, 2.3, zr - r, zr + r, 'metal', REJA);
  }
  for (const y of [0.65, 1.95]) {
    caja(0.05, W - 0.05, y, y + 0.04, zr - 0.025, zr + 0.025, 'metal', REJA);
  }
  for (const x of [0.08, 4.5, W - 0.08]) {
    caja(x - 0.035, x + 0.035, 0.33, 2.36, zr - 0.035, zr + 0.035, 'metal', REJA);
  }

  // Side railings, returning to the house below the upper floor
  for (const x of [0.08, W - 0.08]) {
    for (let k = 1; k <= 8; k++) {
      const z = zr + k * 0.2;
      caja(x - r, x + r, 0.33, 2.3, z - r, z + r, 'metal', REJA);
    }
    for (const y of [0.65, 1.95]) {
      caja(x - 0.025, x + 0.025, y, y + 0.04, zr, zb + 0.02, 'metal', REJA);
    }
  }

  // ---------- Back facade ----------
  ventana('fondo', 0.9, 2.7, 3.8, 5.0, zf, {vidrio: 0x8fa0a5, marco: ALU, nx: 3, ny: 1});
  ventana('fondo', 4.3, 5.0, 4.4, 5.0, zf, {vidrio: 0x5a686d, marco: ALU, nx: 1, ny: 2});
  ventana('fondo', 6.2, 8.0, 3.8, 5.0, zf, {vidrio: 0x8fa0a5, marco: ALU, nx: 3, ny: 1});
  ventana('fondo', 0.9, 2.7, 1.0, 2.3, zf, {vidrio: 0x74848a, marco: ALU, nx: 3, ny: 1});
  ventana('fondo', 6.2, 8.0, 1.0, 2.3, zf, {vidrio: 0x74848a, marco: ALU, nx: 3, ny: 1});
  caja(4.2, 5.1, 0, 2.15, zf - 0.02, zf + 0.05, 'liso', 0xd6d5cf);
}

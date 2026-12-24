export const medidas = { ancho: 9.0, fondo: 27.1, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e6, BLANCO2 = 0xd3d5d6, SUCIO = 0xb9bbba, GRIS = 0x85837e;
  const TEJA = 0x9a4a3c, TEJA2 = 0x7f392f, MARRON = 0x3b2624, VID = 0x2b3138;

  // corrugated sheet roof: facets in x, overlapping rows along the slope
  function corrugado(x0, x1, y0, z0, y1, z1, n, filas, cols){
    const w = (x1 - x0) / n, h = 0.045;
    for (let r = 0; r < filas; r++){
      const t0 = r / filas, t1 = (r + 1) / filas;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      const ya = y0 + (y1 - y0) * t0 + 0.03, yb = y0 + (y1 - y0) * t1;
      for (let i = 0; i < n; i++){
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        const c = cols[(Math.floor(i / 6) * 2 + r) % cols.length];
        cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'concreto', c);
        cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'concreto', c - 0x0c0c0c);
      }
    }
  }

  // ===== RIGHT FRONT: single-storey volume on the street line =====
  caja(4.2, 9, 0, 2.6, 0.4, 10.6, 'liso', BLANCO);
  caja(4.2, 9, 0, 2.75, 0.2, 0.4, 'liso', BLANCO);
  caja(4.2, 9, 2.75, 2.79, 0.17, 0.42, 'concreto', 0xa4a5a3);
  const yR = z => 2.68 + (z - 0.4) * (4.2 - 2.68) / 10.2;
  corrugado(4.2, 9, 2.68, 0.4, 4.2, 10.6, 32, 6, [0x7d7b77, 0x8a8782, 0x726f6b, 0x817c78, 0x77736f]);
  for (const x of [4.2, 9]){
    cuad([x, 2.6, 0.4], [x, 2.6, 10.6], [x, 4.22, 10.6], [x, 2.7, 0.4], 'liso', BLANCO2);
  }
  // translucent sheets
  for (const [a, z] of [[4.9, 1.2], [6.1, 1.5], [7.2, 2.3]]){
    cuad([a, yR(z) + 0.09, z], [a + 0.75, yR(z) + 0.09, z],
         [a + 0.75, yR(z + 1.1) + 0.09, z + 1.1], [a, yR(z + 1.1) + 0.09, z + 1.1], 'liso', 0xb9bdbd);
  }
  // dark opening with raised sheet at the right end
  caja(7.5, 8.95, 2.6, 3.02, 0.8, 1.9, 'liso', 0x24252a);
  inclinado(7.4, 9, 3.04, 0.7, 3.12, 2.6, 'concreto', 0x6d6a67);
  // chimney
  caja(8.0, 8.5, 3.4, 4.75, 7.0, 7.5, 'concreto', 0xa9abab);
  caja(7.95, 8.55, 4.75, 4.83, 6.95, 7.55, 'concreto', 0x8c8e8e);

  // weathering of the front wall
  pano('frente', 4.2, 9, 0, 0.16, 0.19, 'concreto', 0x9b9c99);
  for (let i = 0; i < 16; i++){
    const a = 4.3 + i * 0.29, l = 0.12 + ((i * 7) % 5) * 0.07;
    if (a > 5.05 && a < 6.2) continue;
    pano('frente', a, a + 0.08, 2.75 - l, 2.75, 0.192, 'liso', 0xc3c5c4);
  }
  pano('frente', 6.65, 7.95, 0.62, 0.86, 0.192, 'liso', 0xc6c8c6);

  // metal door
  caja(5.2, 5.27, 0.2, 2.45, 0.13, 0.2, 'liso', SUCIO);
  caja(6.08, 6.15, 0.2, 2.45, 0.13, 0.2, 'liso', SUCIO);
  caja(5.2, 6.15, 2.4, 2.47, 0.13, 0.2, 'liso', SUCIO);
  pano('frente', 5.27, 6.08, 0.24, 2.4, 0.18, 'metal', 0xdcdedf);
  caja(5.15, 6.2, 0, 0.24, 0.12, 0.2, 'concreto', 0xa3a39f);
  caja(5.92, 6.0, 1.2, 1.36, 0.13, 0.2, 'metal', 0x6f7173);

  // barred street window
  ventana('frente', 6.7, 7.9, 0.92, 1.87, 0.2, {vidrio: 0x596066, marco: 0xc9cbcb, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1});
  for (let i = 0; i <= 10; i++){
    const a = 6.72 + i * 0.114;
    caja(a, a + 0.022, 0.9, 1.89, 0.12, 0.145, 'metal', 0xe2e3e3);
  }
  for (const y of [0.9, 1.38, 1.86]) caja(6.68, 7.92, y, y + 0.03, 0.12, 0.2, 'metal', 0xe2e3e3);

  // ===== LEFT: carport, white picket gate and clay tile canopy =====
  // kept behind the lot outline, which is set back to z = 7.2 on this side
  caja(0, 0.16, 0, 2.7, 7.35, 10, 'liso', BLANCO);
  caja(3.98, 4.2, 0, 2.7, 7.35, 7.65, 'liso', BLANCO);
  caja(0, 4.2, 0, 0.05, 7.35, 10, 'concreto', 0x77756f);
  caja(0, 4.2, 2.62, 2.74, 7.45, 10, 'concreto', 0xb4b5b2);
  caja(0, 4.2, 2.4, 2.62, 7.5, 7.65, 'liso', 0x5b3a33);
  for (const y of [0.25, 1.2, 2.1]) caja(0.16, 3.98, y, y + 0.07, 7.54, 7.58, 'metal', 0xc9cbcc);
  for (let i = 0; i < 16; i++){
    const a = 0.2 + i * 0.237;
    caja(a, a + 0.145, 0.08, 2.4, 7.5, 7.54, 'metal', 0xe6e7e8);
  }
  caja(2.0, 2.07, 0.05, 2.4, 7.54, 7.6, 'metal', 0xb9bbbc);

  // tiles
  const zt0 = 7.22, zt1 = 8.2, yt0 = 2.6, yt1 = 3.2, n = 17, pw = 4.2 / n;
  inclinado(0, 4.2, yt0, zt0, yt1, zt1, 'liso', TEJA2);
  inclinado(0, 4.2, yt0 - 0.03, zt0, 2.62, 7.5, 'liso', 0x5b3a33);
  cuad([0, yt1, zt1], [4.2, yt1, zt1], [4.2, 2.74, 8.5], [0, 2.74, 8.5], 'liso', TEJA2);
  for (const x of [0.01, 4.19]){
    cuad([x, yt0, zt0], [x, 2.6, 8.5], [x, 2.74, 8.5], [x, yt1, zt1], 'liso', TEJA2);
  }
  for (let r = 0; r < 3; r++){
    const za = zt0 + (zt1 - zt0) * r / 3, zb = zt0 + (zt1 - zt0) * (r + 1) / 3;
    const ya = yt0 + (yt1 - yt0) * r / 3 + 0.03, yb = yt0 + (yt1 - yt0) * (r + 1) / 3;
    for (let i = 0; i < n; i++){
      const a = i * pw + 0.02, b = (i + 1) * pw - 0.02, q = pw * 0.26, h = 0.09;
      const c = [TEJA, 0xa6574a, 0x8d4337, 0xa04e41][(i * 3 + r * 5) % 4];
      cuad([a, ya, za], [a + q, ya + h, za], [a + q, yb + h, zb], [a, yb, zb], 'liso', c - 0x0a0808);
      cuad([a + q, ya + h, za], [b - q, ya + h, za], [b - q, yb + h, zb], [a + q, yb + h, zb], 'liso', c);
      cuad([b - q, ya + h, za], [b, ya, za], [b, yb, zb], [b - q, yb + h, zb], 'liso', c - 0x0a0808);
      cuad([a, ya, za], [b, ya, za], [b - q, ya + h, za], [a + q, ya + h, za], 'liso', 0x6b2f27);
    }
  }
  caja(0, 4.2, 3.17, 3.3, 8.13, 8.28, 'liso', TEJA);

  // ===== TWO-STOREY HOUSE BEHIND =====
  caja(0, 4.2, 0, 5.4, 10, 19.5, 'liso', BLANCO);
  caja(4.2, 9, 0, 5.4, 10.6, 19.5, 'liso', BLANCO2);
  // carport ground floor
  ventana('frente', 0.5, 2.3, 0.9, 2.2, 10, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  caja(2.8, 3.7, 0.05, 2.2, 9.94, 10, 'liso', 0x4b3028);

  // upper windows, left section
  ventana('frente', 0.7, 2.05, 3.95, 5.05, 10, {vidrio: VID, marco: MARRON, grosor: 0.08, nx: 3, ny: 1});
  for (let i = 0; i < 5; i++) caja(0.78, 1.97, 4.12 + i * 0.19, 4.14 + i * 0.19, 9.92, 10, 'metal', MARRON);
  caja(1.2, 1.24, 3.98, 5.02, 9.91, 9.96, 'metal', 0xc9c4c0);
  caja(1.5, 1.54, 3.98, 5.02, 9.91, 9.96, 'metal', 0xc9c4c0);
  caja(0.64, 2.11, 3.87, 3.95, 9.9, 10, 'liso', BLANCO2);
  ventana('frente', 2.85, 3.85, 4.42, 5.05, 10, {vidrio: VID, marco: 0x4a4442, grosor: 0.06, nx: 3, ny: 2});
  // upper windows, right section
  ventana('frente', 4.4, 5.25, 4.45, 5.08, 10.6, {vidrio: VID, marco: 0x4a3a38, grosor: 0.06, nx: 3, ny: 2});
  ventana('frente', 6.6, 7.75, 4.45, 5.08, 10.6, {vidrio: VID, marco: 0x55585a, grosor: 0.06, nx: 4, ny: 2});
  // downpipes
  caja(4.04, 4.12, 2.74, 5.4, 9.92, 10, 'metal', 0xc4c6c7);
  caja(5.85, 5.93, 4.15, 5.4, 10.52, 10.6, 'metal', 0xc4c6c7);

  // eaves and gutters
  caja(0, 4.2, 5.26, 5.42, 9.7, 10, 'liso', 0xeeeeee);
  caja(4.2, 9, 5.26, 5.42, 10.3, 10.6, 'liso', 0xe6e7e7);
  caja(0, 9, 5.26, 5.42, 19.5, 19.75, 'liso', BLANCO2);
  // gabled corrugated roof
  const zc = 14.9, yc = 6.18;
  const tonos = [0x8b8b88, 0x7b7b79, 0x949491, 0x83817d];
  corrugado(0, 4.2, 5.42, 9.68, yc, zc, 26, 3, tonos);
  corrugado(4.2, 9, 5.42, 10.28, yc, zc, 30, 3, tonos);
  corrugado(0, 9, 5.42, 19.77, yc, zc, 50, 3, tonos);
  caja(0, 9, 6.12, 6.28, zc - 0.12, zc + 0.12, 'concreto', GRIS);
  for (const x of [0, 4.2, 9]){
    const zf = x === 9 ? 10.3 : 9.7;
    cuad([x, yc, zc], [x, 5.4, zf], [x, 5.4, zc], [x, 5.4, 19.75], 'liso', BLANCO2);
  }

  // ===== BACK: service wing and walled patio =====
  caja(0, 4.4, 0, 2.7, 19.5, 23.6, 'liso', BLANCO2);
  corrugado(0, 4.4, 2.72, 23.7, 3.1, 19.5, 22, 2, tonos);
  for (const x of [0, 4.4]){
    cuad([x, 2.7, 23.6], [x, 2.7, 19.5], [x, 3.1, 19.5], [x, 2.73, 23.6], 'liso', BLANCO2);
  }
  caja(0, 0.15, 0, 2.4, 23.6, 27, 'ladrillo', 0x9b6a55);
  caja(8.85, 9, 0, 2.4, 19.5, 27, 'ladrillo', 0x9b6a55);
  caja(0.15, 8.85, 0, 2.4, 26.85, 27, 'ladrillo', 0x9b6a55);
  caja(0.15, 8.85, 0, 0.05, 19.5, 26.85, 'concreto', 0x8a8883);
  ventana('fondo', 0.9, 2.3, 3.7, 4.95, 19.5, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1});
  ventana('fondo', 5.0, 6.4, 3.7, 4.95, 19.5, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1});
  ventana('fondo', 7.2, 8.3, 3.9, 4.95, 19.5, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1});
  ventana('fondo', 5.2, 7.6, 0.1, 2.2, 19.5, {vidrio: VID, marco: 0x55585a, nx: 3, ny: 1});
  ventana('fondo', 1.2, 2.8, 1.0, 2.1, 23.6, {vidrio: VID, marco: 0x55585a, nx: 2, ny: 1});
}

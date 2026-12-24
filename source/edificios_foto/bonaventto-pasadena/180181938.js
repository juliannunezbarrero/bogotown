export const medidas = { ancho: 10.1, fondo: 24.1, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, F = 24.1;
  const muro = 0xc3c9d4, claro = 0xdfe2e8, reja = 0xc9ccd3, teja = 0x8a5644;
  const oscuro = 0x2b3138, marco = 0xe2e4e8, zoc = 0xb9bdc4;
  const ZU = 3.2, ZG = 4.2, ZB = 20;

  // ---------- plot base, front garden, rear patio ----------
  caja(0, W, 0, 0.08, 0, ZG, 'concreto', 0xa7a39b);
  caja(0, W, 0, 0.08, ZB, F, 'concreto', 0x9c9a94);
  techo(2.3, W - 0.2, 0.25, 3.0, 0.1, 'liso', 0x55713a);

  // ---------- main volumes ----------
  caja(0, W, 0, 2.75, ZG, ZB, 'liso', muro);
  caja(1.8, W, 2.75, 6.8, ZU, ZB, 'liso', muro);
  caja(1.8, W, 2.55, 2.75, ZU, ZG, 'liso', claro);

  // left bay: recessed upper floor with balcony and tiled eave
  caja(0, 1.8, 2.75, 6.0, 4.4, ZB, 'liso', muro);
  caja(0, 1.8, 2.5, 2.75, ZU, ZG + 0.2, 'liso', claro);
  caja(0, 0.12, 2.75, 6.0, ZU, 4.4, 'liso', muro);
  caja(0, 1.8, 6.0, 6.2, 2.9, ZB, 'liso', claro);
  inclinado(0, 1.8, 6.2, 2.9, 6.7, 5.5, 'ladrillo', teja);
  caja(0, 1.8, 6.2, 6.7, 5.5, ZB, 'liso', muro);
  techo(0, 1.8, 5.5, ZB, 6.71, 'concreto', 0x8f8d88);
  cuad([0.01, 6.2, 2.9], [0.01, 6.2, 5.5], [0.01, 6.7, 5.5], [0.01, 6.23, 2.95], 'liso', muro);
  for (let i = 0; i < 9; i++) {
    const x = 0.02 + i * 0.2;
    caja(x, x + 0.13, 6.17, 6.27, 2.84, 3.0, 'ladrillo', teja);
  }
  ventana('frente', 0.25, 1.65, 2.8, 5.3, 4.4, {vidrio: 0x39434c, marco: marco, nx: 2, ny: 2});
  baranda('frente', 0.05, 1.8, 2.75, ZU + 0.05, {alto: 0.95, color: reja, cada: 0.12});

  // ---------- roof of main volume ----------
  techo(1.8, W, ZU, ZB, 6.81, 'concreto', 0x8f8d88);
  caja(1.8, W, 6.8, 7.15, ZU, ZU + 0.18, 'liso', 0xaeb4be);
  caja(1.8, W, 6.8, 7.15, ZB - 0.18, ZB, 'liso', muro);
  caja(1.8, 1.98, 6.8, 7.15, ZU + 0.18, ZB - 0.18, 'liso', muro);
  caja(W - 0.18, W, 6.8, 7.15, ZU + 0.18, ZB - 0.18, 'liso', muro);
  caja(4.6, 7.2, 6.8, 7.05, 10, 12.5, 'metal', 0xa9b3ba);
  techo(4.7, 7.1, 10.1, 12.4, 7.06, 'vidrio', 0x7d93a0);
  // brown tile line under the parapet
  caja(1.8, W, 6.42, 6.52, ZU - 0.08, ZU, 'ladrillo', teja);
  // vertical joint on the facade
  caja(4.72, 4.77, 2.75, 6.42, ZU - 0.02, ZU, 'liso', 0xa4abb7);

  // ---------- logos and signs, upper facade ----------
  function disco(cx, cy, r, z, color, n) {
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + 0.06 + (Math.PI - 0.12) * i / n;
      const t1 = -Math.PI / 2 + 0.06 + (Math.PI - 0.12) * (i + 1) / n;
      const c0 = r * Math.cos(t0), c1 = r * Math.cos(t1);
      const y0 = cy + r * Math.sin(t0), y1 = cy + r * Math.sin(t1);
      cuad([cx - c0, y0, z], [cx + c0, y0, z], [cx + c1, y1, z], [cx - c1, y1, z], 'liso', color);
    }
  }
  disco(3.55, 4.5, 0.86, ZU - 0.02, 0x8e93a6, 14);
  disco(3.5, 4.53, 0.8, ZU - 0.035, 0xf0f1f5, 14);
  caja(2.7, 3.5, 4.05, 5.0, ZU - 0.06, ZU, 'liso', 0xe9e8ea);
  pano('frente', 2.95, 3.15, 4.4, 4.62, ZU - 0.07, 'liso', 0x5c4a93);
  pano('frente', 3.18, 3.42, 4.4, 4.75, ZU - 0.07, 'liso', 0x7b62ad);
  pano('frente', 2.95, 3.42, 4.3, 4.36, ZU - 0.07, 'liso', 0xb06a86);

  caja(5.1, 5.75, 2.9, 3.75, ZU - 0.05, ZU, 'liso', 0xeceef0);
  for (let i = 0; i < 3; i++) {
    pano('frente', 5.18, 5.3, 3.0 + i * 0.2, 3.12 + i * 0.2, ZU - 0.06, 'liso', 0x2c4f94);
    pano('frente', 5.36, 5.66, 3.04 + i * 0.2, 3.08 + i * 0.2, ZU - 0.06, 'liso', 0x8c95a5);
  }

  caja(7.0, 9.0, 2.85, 3.8, ZU - 0.07, ZU, 'liso', 0x2465b0);
  disco(8.45, 3.32, 0.34, ZU - 0.08, 0xf2f5f9, 10);
  disco(8.45, 3.32, 0.21, ZU - 0.09, 0x3f8ed0, 10);
  pano('frente', 7.2, 7.95, 3.36, 3.46, ZU - 0.08, 'liso', 0xf2f5f9);
  pano('frente', 7.2, 7.75, 3.16, 3.23, ZU - 0.08, 'liso', 0xa9cdec);

  // ---------- recessed ground floor ----------
  caja(0.35, 1.45, 0.08, 2.3, ZG - 0.05, ZG, 'metal', 0xd5d8dd);
  ventana('frente', 0.45, 1.35, 0.9, 2.2, ZG - 0.05, {vidrio: oscuro, marco: marco, nx: 2});
  ventana('frente', 2.5, 4.4, 0.1, 2.45, ZG, {vidrio: oscuro, marco: marco, nx: 3, ny: 2});
  ventana('frente', 5.3, 6.8, 0.6, 2.45, ZG, {vidrio: oscuro, marco: marco, nx: 3, ny: 2});
  ventana('frente', 7.4, 9.2, 0.6, 2.45, ZG, {vidrio: oscuro, marco: marco, nx: 4, ny: 2});
  caja(4.72, 4.95, 0.08, 2.55, ZU + 0.05, ZU + 0.28, 'liso', claro);
  caja(W - 0.25, W, 0.08, 2.55, ZU, ZG, 'liso', muro);

  // ---------- front fence ----------
  caja(0, 0.15, 0, 2.2, 0.1, ZG, 'liso', zoc);
  caja(W - 0.15, W, 0, 2.2, 0.1, ZG, 'liso', zoc);
  caja(2.05, W, 0, 0.75, 0, 0.18, 'concreto', 0xbfc3ca);
  caja(2.05, W, 0.75, 0.81, -0.03, 0.21, 'liso', claro);
  caja(1.88, 2.06, 0, 2.75, 0, 0.18, 'liso', claro);
  caja(W - 0.15, W, 0.8, 2.75, 0, 0.17, 'liso', claro);
  caja(0, 0.1, 0, 2.75, 0, 0.12, 'metal', reja);
  // rails
  caja(2.06, W - 0.15, 0.95, 1.0, 0.06, 0.12, 'metal', reja);
  caja(2.06, W - 0.15, 1.98, 2.03, 0.06, 0.12, 'metal', reja);
  caja(0.1, W - 0.15, 2.28, 2.34, 0.06, 0.12, 'metal', reja);
  caja(0.1, 1.88, 0.14, 0.22, 0.05, 0.12, 'metal', reja);
  caja(0.1, 1.88, 1.1, 1.17, 0.05, 0.12, 'metal', reja);
  caja(0.95, 1.03, 0.1, 2.75, 0.04, 0.13, 'metal', reja);

  function punta(x) {
    cuad([x - 0.015, 2.72, 0.09], [x + 0.015, 2.72, 0.09], [x + 0.09, 2.95, 0.0], [x + 0.07, 2.95, 0.0], 'metal', reja);
    cuad([x - 0.015, 2.72, 0.09], [x + 0.015, 2.72, 0.09], [x - 0.07, 2.95, 0.0], [x - 0.09, 2.95, 0.0], 'metal', reja);
  }
  const n = 48, paso = (W - 0.15 - 2.06) / n;
  for (let i = 1; i < n; i++) {
    const x = 2.06 + i * paso;
    caja(x - 0.018, x + 0.018, 0.8, 2.75, 0.07, 0.11, 'metal', reja);
    punta(x);
  }
  for (let i = 1; i < 12; i++) {
    const x = 0.1 + i * 1.78 / 12;
    caja(x - 0.018, x + 0.018, 0.1, 2.75, 0.07, 0.11, 'metal', reja);
    punta(x);
  }
  // row of rings between the two upper rails
  const m = 24, pr = (W - 0.15 - 2.06) / m;
  for (let i = 0; i < m; i++) {
    const cx = 2.06 + (i + 0.5) * pr, cy = 2.155;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
      const r0 = 0.105, r1 = 0.135;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), 0.06],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), 0.06],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), 0.06],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), 0.06], 'metal', reja);
    }
  }
  // poster hung on the gate
  caja(1.04, 1.86, 0.35, 1.85, 0.02, 0.07, 'liso', 0xe6eef3);
  pano('frente', 1.12, 1.5, 1.2, 1.7, 0.01, 'liso', 0x8fb9d3);
  pano('frente', 1.45, 1.78, 0.85, 1.25, 0.01, 'liso', 0x5f86a8);
  aviso('frente', 1.08, 1.82, 0.45, 0.75, 0.01, 'misión, visión', {fondo: 0xe6eef3, tinta: 0x35506b});

  // ---------- back ----------
  rejilla(0.5, W - 0.5, 3.4, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x46525c, marco: marco, nx: 3});
  }, {margenX: 0.5, margenY: 0.15});
  ventana('fondo', 0.9, 4.2, 0.1, 2.35, ZB, {vidrio: 0x46525c, marco: marco, nx: 4});
  ventana('fondo', 6.2, 9.0, 1.0, 2.3, ZB, {vidrio: 0x46525c, marco: marco, nx: 3});
  caja(0, 0.15, 0, 2.4, ZB, F, 'ladrillo', 0xa08678);
  caja(W - 0.15, W, 0, 2.4, ZB, F, 'ladrillo', 0xa08678);
  caja(0.15, W - 0.15, 0, 2.4, F - 0.15, F, 'ladrillo', 0xa08678);

  // ---------- blank party walls: slab line ----------
  pano('izq', ZG, ZB, 2.6, 2.75, 0, 'concreto', 0xaeb2b9);
  pano('der', ZG, ZB, 2.6, 2.75, W, 'concreto', 0xaeb2b9);
}

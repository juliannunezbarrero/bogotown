export const medidas = { ancho: 12, fondo: 19.7, alto: 7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, B = 19.3, R = 5.75, T = 6.25;
  const blanco = 0xe8e8e9, lateral = 0xdcdcda, fascia = 0xd2d4d5, zocalo = 0xb4b5b4;
  const marco = 0xc9c8c0, vid = 0x2b3b47, azul = 0x263a58, azulOsc = 0x1b2b44, negro = 0x17181b, rojo = 0xc3262e;

  // ---------- Massing ----------
  caja(0, W, 0, 2.75, 0.3, B, 'liso', lateral);
  caja(0, W, 2.75, R, 0, B, 'liso', blanco);

  // Ground floor piers: the bays between them are recessed 0.3 m
  const vanos = [[0.4, 2.45], [2.75, 3.5], [3.8, 6.4], [6.75, 9.15], [9.5, 11.65]];
  let x = 0;
  for (const v of vanos) {
    caja(x, v[0], 0, 2.75, 0, 0.3, 'liso', blanco);
    caja(x, v[0], 0, 0.18, -0.02, 0, 'liso', zocalo);
    x = v[1];
  }
  caja(x, W, 0, 2.75, 0, 0.3, 'liso', blanco);
  caja(x, W, 0, 0.18, -0.02, 0, 'liso', zocalo);

  // Blue roller shutters with a glazed strip above
  vanos.forEach((v, i) => {
    const a = v[0], b = v[1];
    if (i === 1) {
      // White entrance door with glazed upper part
      caja(a, b, 0, 2.3, 0.22, 0.3, 'metal', 0xd9dadb);
      ventana('frente', a + 0.12, b - 0.12, 1.1, 2.15, 0.22, {vidrio: vid, marco: marco, grosor: 0.05, saliente: 0.03});
      caja(b - 0.16, b - 0.11, 0.92, 1.04, 0.16, 0.22, 'metal', 0x55585b);
      ventana('frente', a, b, 2.35, 2.75, 0.3, {vidrio: vid, marco: marco, grosor: 0.05, saliente: 0.05});
      return;
    }
    caja(a, b, 0, 2.3, 0.22, 0.3, 'metal', azul);
    for (let k = 1; k < 15; k++) {
      caja(a + 0.05, b - 0.05, k * 0.15, k * 0.15 + 0.035, 0.195, 0.22, 'metal', azulOsc);
    }
    caja(a, a + 0.06, 0, 2.3, 0.17, 0.22, 'metal', 0x8d9296);
    caja(b - 0.06, b, 0, 2.3, 0.17, 0.22, 'metal', 0x8d9296);
    caja(a, b, 2.28, 2.36, 0.16, 0.3, 'metal', marco);
    ventana('frente', a, b, 2.36, 2.75, 0.3, {vidrio: vid, marco: marco, grosor: 0.05, saliente: 0.06, nx: 3});
  });

  // ---------- Upper floor windows ----------
  const altas = [[0.2, 2.85, 2, 3], [3.1, 6.75, 2, 4], [9.1, 11.75, 1, 3]];
  for (const [a, b, n, m] of altas) {
    ventana('frente', a, b, 3.65, 5.16, 0, {vidrio: vid, marco: marco, grosor: 0.06, saliente: 0.06, nx: n});
    ventana('frente', a, b, 5.16, 5.52, 0, {vidrio: 0x344750, marco: marco, grosor: 0.05, saliente: 0.07, nx: m});
    caja(a - 0.04, b + 0.04, 3.58, 3.65, -0.09, 0, 'liso', 0xd6d6d4);
  }
  // Small high window above the logo
  ventana('frente', 7.1, 8.75, 5.18, 5.52, 0, {vidrio: 0x344750, marco: marco, grosor: 0.05, saliente: 0.06, nx: 2});

  // Advertising poster on the right half of the second window
  const p0 = 4.97, p1 = 6.68;
  caja(p0, p1, 3.72, 5.1, -0.07, 0, 'liso', 0xb3adb9);
  pano('frente', p0, p1, 3.72, 4.0, -0.075, 'liso', 0xd8d4d6);
  pano('frente', p0 + 0.98, p1 - 0.05, 4.86, 5.03, -0.075, 'liso', 0x56507c);
  aviso('frente', p0 + 0.12, p0 + 0.68, 4.8, 5.03, -0.08, 'RFid', {fondo: 0xb3adb9, tinta: 0x1b1b22});
  const prod = [[0.12, 0.3, 0.42], [0.3, 0.22, 0.65], [0.48, 0.32, 0.4], [0.68, 0.24, 0.6], [0.86, 0.16, 0.36], [1.36, 0.22, 0.42]];
  prod.forEach((q, i) => {
    pano('frente', p0 + q[0], p0 + q[0] + q[1] * 0.75, 3.84, 3.84 + q[2], -0.08, 'liso', i % 2 ? 0xe9e6e8 : 0x8b8796);
  });
  const f = p0 + 1.19, zf = -0.085;
  cuad([f - 0.19, 3.8, zf], [f + 0.19, 3.8, zf], [f + 0.07, 4.32, zf], [f - 0.07, 4.32, zf], 'liso', rojo);
  cuad([f - 0.07, 4.32, zf], [f + 0.07, 4.32, zf], [f + 0.13, 4.6, zf], [f - 0.13, 4.6, zf], 'liso', rojo);
  pano('frente', f - 0.1, f + 0.1, 4.58, 4.84, -0.083, 'liso', 0x3b2620);
  pano('frente', f - 0.055, f + 0.055, 4.6, 4.79, -0.088, 'liso', 0xd2a083);

  // ---------- Raised RFid logo ----------
  const L = (a, b, c, d, col) => caja(a, b, c, d, -0.06, 0, 'liso', col);
  const y0 = 4.16, y1 = 4.58, g = 0.095;
  // R
  L(7.3, 7.3 + g, y0, y1, negro);
  L(7.3 + g, 7.62, y1 - 0.09, y1, negro);
  L(7.3 + g, 7.62, 4.32, 4.4, negro);
  L(7.62 - g, 7.62, 4.4, y1 - 0.09, negro);
  cuad([7.46, 4.32, -0.05], [7.57, 4.32, -0.05], [7.67, y0, -0.05], [7.55, y0, -0.05], 'liso', negro);
  // F
  L(7.73, 7.73 + g, y0, y1, negro);
  L(7.73 + g, 8.04, y1 - 0.09, y1, negro);
  L(7.73 + g, 7.99, 4.33, 4.41, negro);
  // i
  L(8.11, 8.2, y0, 4.45, rojo);
  L(8.11, 8.2, 4.49, y1, rojo);
  // d
  L(8.52, 8.61, y0, y1 + 0.03, negro);
  L(8.27, 8.36, y0, 4.45, negro);
  L(8.36, 8.52, y0, y0 + 0.08, negro);
  L(8.36, 8.52, 4.37, 4.45, negro);
  // Small lettering line under the logo
  for (let i = 0; i < 13; i++) {
    if (i === 9) continue;
    const a = 7.32 + i * 0.1;
    caja(a, a + 0.075, 4.0, 4.09, -0.03, 0, 'liso', negro);
  }
  // Signal waves
  const cx = 8.18, cy = 4.62;
  [0.11, 0.23, 0.35].forEach((r, k) => {
    const e = 0.065, n = 8, t0 = Math.PI * 0.18, t1 = Math.PI * 0.82;
    for (let i = 0; i < n; i++) {
      const u = t0 + (t1 - t0) * i / n, v = t0 + (t1 - t0) * (i + 1) / n;
      const P = (rr, t) => [cx + rr * Math.cos(t), cy + rr * Math.sin(t), -0.03];
      cuad(P(r, u), P(r + e, u), P(r + e, v), P(r, v), 'liso', k === 0 ? negro : 0x23284a);
    }
  });

  // ---------- Small facade fixtures ----------
  // Floodlight under the eave
  caja(6.88, 6.94, 5.45, 5.6, -0.12, 0, 'metal', 0x4a4c4e);
  caja(6.8, 7.02, 5.36, 5.47, -0.26, -0.08, 'metal', 0x2c2e30);
  // Security camera
  caja(11.45, 11.6, 3.18, 3.38, -0.08, 0, 'liso', 0xdededc);
  caja(11.47, 11.57, 3.1, 3.2, -0.28, -0.04, 'liso', 0xc4c5c5);
  caja(11.49, 11.55, 3.12, 3.18, -0.29, -0.28, 'liso', negro);

  // ---------- Projecting eave, parapet and roof ----------
  caja(0, W, 5.72, T - 0.05, -0.35, 0, 'liso', fascia);
  caja(0, W, R, T - 0.05, 0, 0.2, 'liso', fascia);
  caja(0, W, T - 0.05, T, -0.38, 0.22, 'metal', 0xb3b6b8);
  caja(0, 0.18, R, T, 0.22, B, 'liso', lateral);
  caja(W - 0.18, W, R, T, 0.22, B, 'liso', lateral);
  caja(0.18, W - 0.18, R, T, B - 0.18, B, 'liso', lateral);
  techo(0.18, W - 0.18, 0.2, B - 0.18, R + 0.02, 'concreto', 0x8f8f8b);

  // Black water tanks
  const tanque = (tx, tz, r) => {
    caja(tx - r, tx + r, R, 5.92, tz - r, tz + r, 'concreto', 0x9c9c98);
    const n = 12, niveles = [[5.92, r * 0.88], [6.7, r], [6.86, r * 0.75], [6.88, r * 0.4], [6.98, r * 0.36]];
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const P = (q, t) => [tx + q[1] * Math.cos(t), q[0], tz + q[1] * Math.sin(t)];
      for (let k = 0; k < niveles.length - 1; k++) {
        cuad(P(niveles[k], a), P(niveles[k], b), P(niveles[k + 1], b), P(niveles[k + 1], a), 'liso', k === 1 ? 0x2a2b2d : 0x1c1d1f);
      }
      const s = niveles[4];
      cuad([tx, s[0], tz], P(s, a), P(s, (a + b) / 2), P(s, b), 'liso', 0x2a2b2d);
    }
  };
  tanque(3.8, 2.6, 0.7);
  tanque(7.6, 2.8, 0.7);

  // Rooflights toward the back
  for (const sx of [2.6, 7.4]) {
    caja(sx, sx + 2, R, 6.0, 10, 12, 'liso', 0xc6c7c5);
    techo(sx + 0.1, sx + 1.9, 10.1, 11.9, 6.01, 'vidrio', 0x6f8790);
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(0.5, 11.5, 3.75, 5.2, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, B, {vidrio: vid, marco: marco, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1, 3.6, 1, 2.3, B, {vidrio: vid, marco: marco, nx: 2});
  ventana('fondo', 8.4, 11, 1, 2.3, B, {vidrio: vid, marco: marco, nx: 2});
  caja(5.4, 6.4, 0, 2.2, B, B + 0.05, 'metal', 0x8c9194);
  caja(0, W, 2.7, 2.82, B, B + 0.04, 'liso', 0xc8c9c7);
}

export const medidas = { ancho: 8.3, fondo: 23.6, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.28, M = 4.9;
  const blanco = 0xdcdcd8, muro = 0xc9c8c2, reja = 0xeeeeec, oscuro = 0x39424a;
  const tejas = [0x8a5a48, 0x7c5143, 0x94624c, 0x755348];
  const viejas = [0x85796c, 0x786c61, 0x8f8070, 0x80695c];

  // corrugated clay-tile slope, from the low edge (ya, za) to the high edge (yb, zb)
  function teja(x0, x1, ya, za, yb, zb, cols) {
    const n = Math.round((x1 - x0) / 0.26), s = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * s, m = a + s / 2, b = a + s, c = cols[(i * 7 + (i >> 1)) % cols.length];
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'concreto', c);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'concreto', c);
    }
  }
  // diamond security lattice on a front-facing plane
  function rombos(a0, a1, y0, y1, z, paso) {
    const m = 1.5, w = a1 - a0, h = y1 - y0, t = 0.014;
    for (let c = -m * w + paso / 2; c < h; c += paso) {
      const u0 = Math.max(0, -c / m), u1 = Math.min(w, (h - c) / m);
      if (u1 - u0 < 0.05) continue;
      const v0 = y0 + c + m * u0, v1 = y0 + c + m * u1;
      cuad([a0 + u0 - t, v0, z], [a0 + u0 + t, v0, z], [a0 + u1 + t, v1, z], [a0 + u1 - t, v1, z], 'liso', reja);
      cuad([a1 - u0 - t, v0, z], [a1 - u0 + t, v0, z], [a1 - u1 + t, v1, z], [a1 - u1 - t, v1, z], 'liso', reja);
    }
  }
  function hoja(a0, a1, y0, y1, p, paso) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: oscuro, marco: reja, grosor: 0.07, saliente: 0.05 });
    rombos(a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, p - 0.035, paso);
  }

  // ---------- massing ----------
  caja(0, M, 0, 3.1, 0.12, 14, 'concreto', blanco);
  caja(M, W, 0, 3.1, 2.55, 14, 'concreto', blanco);
  caja(0, M, 3.1, 5.75, 0.5, 14, 'concreto', muro);
  caja(M, W, 3.1, 5.75, 3.6, 14, 'concreto', blanco);
  caja(0, W, 0, 3.1, 14, 23.45, 'concreto', muro);

  // ---------- main roof: shallow gable, stepped front ----------
  const yr = z => z <= 7.5 ? 5.8 + 0.8 * (z - 0.15) / 7.35 : 6.6 - 0.8 * (z - 7.5) / 6.7;
  teja(0, M, yr(0.15), 0.15, 6.6, 7.5, viejas);
  teja(M, W, yr(3.25), 3.25, 6.6, 7.5, viejas);
  teja(0, W, 5.8, 14.2, 6.6, 7.5, viejas);
  caja(0, W, 6.56, 6.7, 7.4, 7.6, 'concreto', 0x7a5a4c);
  for (const x of [0, W]) {
    const zi = x === 0 ? 0.5 : 3.6;
    cuad([x, 5.7, zi], [x, yr(zi), zi], [x, 6.6, 7.5], [x, 5.7, 7.5], 'concreto', muro);
    cuad([x, 5.7, 7.5], [x, 6.6, 7.5], [x, yr(14), 14], [x, 5.7, 14], 'concreto', muro);
  }
  cuad([M, 5.7, 0.5], [M, yr(0.5), 0.5], [M, yr(3.6), 3.6], [M, 5.7, 3.6], 'concreto', muro);
  pano('frente', M, W, 5.7, yr(3.6), 3.6, 'concreto', blanco);
  caja(0, M, 5.68, 5.8, 0.2, 0.5, 'liso', 0xb9b6ae);
  caja(M, W, 5.98, 6.1, 3.3, 3.6, 'liso', 0xb9b6ae);

  // rear single-storey roof
  inclinado(0, W, 3.5, 14, 3.12, 23.45, 'metal', 0x8b8d8b);
  for (let i = 0; i <= 16; i++) {
    const x = 0.04 + i * (W - 0.08) / 16;
    cuad([x - 0.03, 3.52, 14], [x + 0.03, 3.52, 14], [x + 0.03, 3.14, 23.45], [x - 0.03, 3.14, 23.45], 'metal', 0x737673);
  }
  for (const x of [0, W])
    cuad([x, 3.08, 14], [x, 3.5, 14], [x, 3.12, 23.45], [x, 3.08, 23.45], 'concreto', muro);

  // chimney with cap
  caja(2.85, 3.25, 5.75, 6.8, 2.2, 2.6, 'concreto', 0x9c8b7b);
  caja(2.75, 3.35, 6.8, 6.88, 2.1, 2.7, 'concreto', 0x75685d);
  caja(2.9, 3.2, 6.88, 7.03, 2.25, 2.55, 'concreto', 0x5f554d);
  caja(2.8, 3.3, 7.03, 7.1, 2.15, 2.65, 'concreto', 0x75685d);

  // satellite dish on the step of the roof
  caja(5.13, 5.18, 5.7, 6.45, 3.5, 3.6, 'metal', 0x777777);
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5, r = 0.33, cx = 5.15, cy = 6.45, z = 3.48;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
      [cx - r * Math.cos(a), cy - r * Math.sin(a), z], [cx - r * Math.cos(b), cy - r * Math.sin(b), z], 'metal', 0xb4b7b8);
  }

  // ---------- tiled canopies ----------
  caja(0, M, 2.83, 2.97, -0.62, 0.12, 'liso', 0xc4c0b8);
  teja(0, M, 2.95, -0.7, 3.7, 0.5, tejas);
  for (const x of [0, M])
    cuad([x, 2.95, -0.62], [x, 3.7, 0.5], [x, 2.95, 0.5], [x, 2.95, 0], 'concreto', muro);
  caja(M, W, 2.83, 3.02, 1.85, 2.55, 'liso', blanco);
  teja(M, W, 3.0, 1.75, 3.75, 3.6, tejas);
  cuad([W, 3.0, 1.85], [W, 3.75, 3.6], [W, 3.0, 3.6], [W, 3.0, 2.5], 'concreto', muro);

  // ---------- ground floor, left: wide lattice gate ----------
  hoja(0.1, 1.2, 0.08, 2.72, 0.11, 0.24);
  hoja(1.2, 2.3, 0.08, 2.72, 0.11, 0.24);
  caja(0, 2.36, 0, 0.08, 0.04, 0.12, 'concreto', 0x9a958c);
  // tan brick pier
  caja(2.36, 2.68, 0, 2.83, 0.02, 0.12, 'ladrillo', 0xb79a6c);
  // double entrance door
  hoja(2.75, 3.62, 0.05, 2.35, 0.11, 0.3);
  hoja(3.62, 4.5, 0.05, 2.35, 0.11, 0.3);
  ventana('frente', 2.75, 4.5, 2.38, 2.78, 0.11, { vidrio: oscuro, marco: reja, nx: 4 });
  caja(3.5, 3.56, 1.0, 1.25, 0.02, 0.12, 'metal', 0x555555);
  caja(4.56, M, 0, 2.83, 0.02, 0.12, 'liso', 0xe2e2df);

  // ---------- ground floor, right: set-back garage ----------
  caja(M, 5.12, 0, 2.83, 2.45, 2.55, 'liso', 0xe2e2df);
  caja(7.98, W, 0, 2.83, 2.42, 2.55, 'liso', 0xe6e6e3);
  hoja(5.15, 6.55, 0.06, 2.05, 2.54, 0.3);
  hoja(6.55, 7.95, 0.06, 2.05, 2.54, 0.3);
  hoja(5.15, 6.55, 2.08, 2.78, 2.54, 0.3);
  hoja(6.55, 7.95, 2.08, 2.78, 2.54, 0.3);
  caja(6.5, 6.6, 0, 2.83, 2.46, 2.55, 'liso', reja);

  // upper window on the recessed wall
  ventana('frente', 5.5, 7.3, 4.2, 5.4, 3.6, { vidrio: 0x4a5660, marco: 0xe4e4e0, nx: 3 });

  // low weathered wall at the right boundary
  caja(8.0, W, 0, 0.8, 0.15, 2.5, 'concreto', 0xc8c6bd);
  caja(7.96, W, 0.8, 0.87, 0.12, 2.5, 'concreto', 0x8f8c83);

  // ---------- AUTO FRANCIA banner on the upper floor ----------
  const lona = 0xd3d5da, azul = 0x2e3150;
  caja(0.15, 4.8, 3.82, 5.65, 0.32, 0.5, 'liso', 0xe6e6e6);
  pano('frente', 0.22, 4.73, 3.89, 5.58, 0.31, 'liso', lona);
  aviso('frente', 0.65, 2.4, 5.12, 5.5, 0.3, 'AUTO FRANCIA', { fondo: lona, tinta: azul });
  aviso('frente', 0.35, 2.0, 4.76, 4.98, 0.3, 'SERVICIO DE LATONERIA', { fondo: lona, tinta: azul });
  aviso('frente', 0.35, 2.0, 4.5, 4.72, 0.3, 'ALINEACION - PINTURA', { fondo: lona, tinta: azul });
  aviso('frente', 0.35, 2.0, 4.24, 4.46, 0.3, 'CAMBIO DE ACEITE', { fondo: lona, tinta: azul });
  aviso('frente', 0.35, 2.0, 3.98, 4.2, 0.3, 'MANTENIMIENTO', { fondo: lona, tinta: azul });
  aviso('frente', 3.5, 4.65, 4.18, 4.38, 0.3, 'TELEFONOS:', { fondo: lona, tinta: azul });
  aviso('frente', 2.5, 4.68, 3.93, 4.16, 0.3, '6 15 54 54 - 312 478 45 18', { fondo: azul, tinta: 0xffffff });
  // little tower logo
  const torre = (x, y, h, z, c) => {
    cuad([x - h * 0.28, y, z], [x - h * 0.14, y, z], [x + 0.01, y + h, z], [x - 0.01, y + h, z], 'liso', c);
    cuad([x + h * 0.14, y, z], [x + h * 0.28, y, z], [x + 0.01, y + h, z], [x - 0.01, y + h, z], 'liso', c);
    pano('frente', x - h * 0.16, x + h * 0.16, y + h * 0.3, y + h * 0.37, z, 'liso', c);
  };
  torre(0.45, 5.08, 0.45, 0.295, 0x6b3240);
  // printed car
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([2.2, 4.55], [4.5, 4.62], [4.5, 5.02], [2.25, 4.85], 0.298, 0xf4f4f4);
  q([2.75, 4.88], [4.35, 5.0], [3.95, 5.42], [3.2, 5.38], 0.296, 0xf4f4f4);
  q([2.9, 4.92], [3.45, 4.96], [3.5, 5.34], [3.25, 5.33], 0.292, 0x3a4048);
  q([3.52, 4.97], [4.18, 5.02], [3.9, 5.35], [3.56, 5.34], 0.292, 0x3a4048);
  q([2.24, 4.62], [2.7, 4.6], [2.66, 4.7], [2.24, 4.72], 0.292, 0x50555c);
  for (const [cx, cy] of [[3.05, 4.6], [4.15, 4.67]]) {
    for (const [r, z, col] of [[0.21, 0.29, 0x2b2d31], [0.13, 0.285, 0xb9bcc2]]) {
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 4, b = a + Math.PI / 4;
        q([cx + r * Math.cos(a), cy + r * Math.sin(a)], [cx + r * Math.cos(b), cy + r * Math.sin(b)],
          [cx - r * Math.cos(a), cy - r * Math.sin(a)], [cx - r * Math.cos(b), cy - r * Math.sin(b)], z, col);
      }
    }
  }

  // smaller sign over the entrance
  caja(2.6, 4.86, 2.8, 3.72, -0.76, -0.58, 'liso', 0xb9b5c4);
  aviso('frente', 3.05, 4.8, 3.3, 3.67, -0.77, 'AUTO FRANCIA', { fondo: 0xb9b5c4, tinta: azul });
  aviso('frente', 2.65, 4.81, 2.98, 3.26, -0.77, '6 15 54 54 - 312 478 45 18', { fondo: azul, tinta: 0xffffff });
  pano('frente', 2.65, 4.81, 2.84, 2.95, -0.77, 'liso', 0x8c3345);
  torre(2.84, 3.29, 0.37, -0.772, 0x6b3240);

  // ---------- COLCHONES sign on its rusty post, tied back to the wall ----------
  caja(5.2, 5.3, 0, 6.2, 0.95, 1.05, 'metal', 0x5a4038);
  caja(5.15, 8.22, 3.95, 6.25, 0.87, 0.95, 'liso', 0xd9dbde);
  aviso('frente', 5.22, 7.15, 4.85, 5.95, 0.86, 'COLCHONES', { fondo: 0xd9dbde, tinta: 0x2f3a5c });
  aviso('frente', 7.15, 8.18, 4.85, 5.95, 0.86, '-40%', { fondo: 0xd9dbde, tinta: 0xd8336f });
  aviso('frente', 5.7, 7.8, 4.3, 4.6, 0.86, 'colchones - ropa de cama - accesorios', { fondo: 0xd9dbde, tinta: 0x4a4f60 });
  caja(5.3, 7.6, 3.35, 3.95, 0.89, 0.95, 'liso', 0xcfcabb);
  aviso('frente', 5.35, 7.55, 3.66, 3.92, 0.88, '316 233 48 74', { fondo: 0xcfcabb, tinta: 0x26262a });
  aviso('frente', 5.35, 7.55, 3.38, 3.64, 0.88, '316 877 25 36', { fondo: 0xcfcabb, tinta: 0x26262a });
  caja(8.05, 8.13, 5.3, 5.38, 0.95, 3.62, 'metal', 0x5a4038);
  caja(5.21, 5.29, 5.3, 5.38, 0.95, 3.62, 'metal', 0x5a4038);

  // ---------- back ----------
  ventana('fondo', 1.0, 3.0, 4.1, 5.3, 14, { vidrio: 0x4a5660, marco: 0xe0e0dc, nx: 3 });
  ventana('fondo', 5.2, 7.2, 4.1, 5.3, 14, { vidrio: 0x4a5660, marco: 0xe0e0dc, nx: 3 });
  ventana('fondo', 0.9, 2.9, 1.0, 2.3, 23.45, { vidrio: 0x4a5660, marco: 0xe0e0dc, nx: 3 });
  ventana('fondo', 5.4, 7.4, 1.0, 2.3, 23.45, { vidrio: 0x4a5660, marco: 0xe0e0dc, nx: 3 });
  caja(3.65, 4.6, 0, 2.15, 23.43, 23.5, 'metal', 0x8a8d8f);
}

export const medidas = { ancho: 13.1, fondo: 15.7, alto: 14.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x787a7e, BLANCO = 0xbdbab4, NEGRO = 0x2b2b30, PERFIL = 0xc4c4bf;
  const LAMA = 0x9b9a95, PARED = 0xa09c94, TECHO = 0x7d7b77, VID = 0x4b6671;
  const W = 13.1, F = 0.4, G = 0.75, S = 2.9;

  // ---------- main volumes ----------
  caja(0, W, 0, S, 1.35, 8.7, 'concreto', BLANCO);
  caja(0, 5.6, 0, S, G, 1.35, 'concreto', BLANCO);
  caja(7.6, W, 0, S, G, 1.35, 'concreto', BLANCO);
  caja(5.6, 7.6, 2.4, S, G, 1.35, 'concreto', 0x8b8985);
  cuad([5.6, 2.4, G], [7.6, 2.4, G], [7.6, 2.4, 1.35], [5.6, 2.4, 1.35], 'liso', 0x55544f);
  caja(0, W, S, 12.5, F, 8.7, 'concreto', GRIS);
  cuad([0, S, F], [W, S, F], [W, S, G], [0, S, G], 'liso', 0x9a9892);
  // rear volumes following the stepped lot
  caja(0, 9.6, 0, 9.4, 8.7, 11.5, 'concreto', PARED);
  caja(5.3, 9.6, 0, 6.2, 11.5, 13.6, 'concreto', PARED);
  caja(4.05, 10.7, 0, 3.2, 13.6, 15.4, 'concreto', PARED);

  // ---------- dark tiled tower and curved glass strip ----------
  caja(0, 1.5, 12.5, 14, F, 3, 'concreto', 0xb3a78f);
  pano('frente', 0, 1.5, 12, 14, 0.35, 'liso', NEGRO);
  pano('izq', F, 1.9, S, 14, 0.0, 'liso', NEGRO);
  caja(0, 1.5, 14, 14.08, 0.34, 3, 'concreto', 0x55555a);

  const curva = [[2.9, 1.8], [3.57, 1.78], [4, 1.6], [4.6, 1.4], [5.36, 1.18], [6, 1.03], [6.4, 0.99],
    [7.2, 0.95], [8.2, 0.95], [9.4, 1.02], [10.6, 1.17], [11.4, 1.32], [12, 1.45]];
  const borde = (y) => {
    if (y >= 12) return 1.5;
    for (let i = 0; i < curva.length - 1; i++) {
      const a = curva[i], b = curva[i + 1];
      if (y <= b[0]) return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]);
    }
    return 1.5;
  };
  const der = (y) => y < 6 ? 1.8 - Math.max(0, y - 3.57) / 2.43 * 0.14 : 1.66;
  for (let i = 0; i < curva.length - 1; i++) {
    const [ya, xa] = curva[i], [yb, xb] = curva[i + 1];
    cuad([0, ya, 0.35], [xa, ya, 0.35], [xb, yb, 0.35], [0, yb, 0.35], 'liso', NEGRO);
    if (i === 0) continue;
    const macizo = i === 5;
    cuad([xa, ya, 0.36], [der(ya), ya, 0.36], [der(yb), yb, 0.36], [xb, yb, 0.36],
      macizo ? 'concreto' : 'vidrio', macizo ? 0x85878a : (yb <= 6 ? 0x9cc2c6 : 0x5b7a84));
    cuad([xa - 0.02, ya, 0.32], [xa + 0.025, ya, 0.32], [xb + 0.025, yb, 0.32], [xb - 0.02, yb, 0.32], 'metal', PERFIL);
    if (yb <= 6) cuad([der(ya) - 0.03, ya, 0.32], [der(ya) + 0.03, ya, 0.32], [der(yb) + 0.03, yb, 0.32], [der(yb) - 0.03, yb, 0.32], 'metal', 0xdcdcd8);
  }
  caja(1.0, 1.68, 5.97, 6.03, 0.31, F, 'metal', PERFIL);
  // tile joints
  for (let r = 0; r < 33; r++) {
    const y = 2.9 + r * 0.34;
    if (r > 0) {
      pano('frente', 0, borde(y) - 0.02, y, y + 0.014, 0.325, 'liso', 0x6a6864);
      cuad([0, y, F], [0, y + 0.014, F], [0, y + 0.014, 0.35], [0, y, 0.35], 'liso', 0x6a6864);
    }
    if (r % 3 !== 1 && y < 13.6) pano('frente', 0.64, 0.652, y, y + 0.34, 0.325, 'liso', 0x5d5b58);
  }
  pano('frente', 0.6, 0.94, 6.32, 6.6, 0.315, 'concreto', 0xaaa59b);

  // ---------- two-storey curtain wall ----------
  const X0 = 1.68, X1 = 13.04, N = 11, paso = (X1 - X0) / N;
  const pisos = [[6.68, 9.2], [9.6, 12]];
  for (const [y0, y1] of pisos) {
    caja(X0, X1, y0, y1, 0.33, F, 'vidrio', VID);
    caja(X0, X1, y0 - 0.05, y0 + 0.02, 0.24, F, 'metal', PERFIL);
    caja(X0, X1, y1 - 0.03, y1 + 0.04, 0.24, F, 'metal', PERFIL);
    // louvre band underneath
    pano('frente', X0, X1, y0 - 0.42, y0 - 0.05, 0.36, 'liso', 0x2c2d2e);
    for (let k = 0; k < 5; k++) {
      const y = y0 - 0.39 + k * 0.068;
      caja(X0, X1, y, y + 0.03, 0.29, F, 'metal', LAMA);
    }
  }
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * paso;
    caja(x - 0.03, x + 0.03, 6.22, 12, 0.2, F, 'metal', PERFIL);
  }
  caja(1.62, W, 6.12, 6.25, 0.14, F, 'concreto', 0xa3a29e);
  cuad([1.62, 6.12, 0.14], [W, 6.12, 0.14], [W, 6.12, F], [1.62, 6.12, F], 'liso', 0x66676a);
  // rain streaks below the sill
  for (let i = 0; i < 26; i++) {
    const x = 1.95 + i * 0.43, l = 0.25 + ((i * 7) % 5) * 0.09;
    pano('frente', x, x + 0.1 + (i % 3) * 0.05, 6.12 - l, 6.12, 0.375, 'concreto', 0x696b6f);
  }

  // ---------- second floor: five square windows ----------
  for (let i = 0; i < 5; i++) {
    const x = 2.5 + i * 2.1;
    ventana('frente', x, x + 1.2, 4.32, 5.34, F, { vidrio: i === 2 ? 0x6f878b : 0x4865a2, marco: 0xd2d2ce, grosor: 0.07, saliente: 0.07 });
  }

  // ---------- round logo ----------
  const cx = 3.27, cy = 3.66;
  const aro = (r0, r1, z, col) => {
    const n = 28;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
        [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  aro(0.44, 0.6, 0.35, 0x2b4a96);
  aro(0.6, 0.625, 0.345, 0xd8dade);
  aro(0.425, 0.445, 0.345, 0xd8dade);
  // pale marks standing for the lettering around the ring
  for (let i = 0; i < 34; i++) {
    const a = i < 20 ? (0.12 + i * 0.0402 * 0.95) * Math.PI : (1.2 + (i - 20) * 0.046) * Math.PI;
    const c = Math.cos(a), s = Math.sin(a), t = 0.017;
    cuad([cx + 0.48 * c - t * s, cy + 0.48 * s + t * c, 0.33], [cx + 0.48 * c + t * s, cy + 0.48 * s - t * c, 0.33],
      [cx + 0.56 * c + t * s, cy + 0.56 * s - t * c, 0.33], [cx + 0.56 * c - t * s, cy + 0.56 * s + t * c, 0.33], 'liso', 0xe6e8ec);
  }
  const trazo = (xa, ya, xb, yb, g, col, z) => {
    const l = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / l * g / 2, ny = (xb - xa) / l * g / 2;
    cuad([cx + xa + nx, cy + ya + ny, z], [cx + xb + nx, cy + yb + ny, z], [cx + xb - nx, cy + yb - ny, z], [cx + xa - nx, cy + ya - ny, z], 'liso', col);
  };
  const LB = 0xe4e4e2;
  trazo(-0.48, -0.3, -0.16, 0.3, 0.1, LB, 0.32);
  trazo(-0.18, 0.3, 0.26, -0.28, 0.1, LB, 0.315);
  trazo(0.18, 0.2, -0.14, -0.28, 0.09, LB, 0.31);
  trazo(0.12, 0.2, 0.48, -0.27, 0.08, LB, 0.305);
  trazo(-0.16, -0.27, 0.6, -0.27, 0.08, LB, 0.3);
  cuad([cx - 0.04, cy - 0.2, 0.29], [cx + 0.24, cy - 0.2, 0.29], [cx + 0.11, cy + 0.02, 0.29], [cx + 0.09, cy + 0.02, 0.29], 'liso', 0x2b4a96);
  trazo(0.05, -0.13, 0.15, -0.13, 0.04, 0xffffff, 0.28);

  // ---------- facade lettering ----------
  aviso('frente', 4.35, 9.3, 3.72, 4.17, 0.35, 'Academia de Formación', { fondo: GRIS, tinta: 0xf0f0ee });
  aviso('frente', 4.35, 12.7, 3.04, 3.7, 0.35, 'COLOMBO LATINA', { fondo: GRIS, tinta: 0xf0f0ee });

  // ---------- ground floor ----------
  for (let k = 1; k < 9; k++) {
    const y = k * 0.33;
    const tramos = y > 2.3 && y < 2.8 ? [[0, 1], [4.5, 5.6], [7.6, 9.2], [12.9, W]] : [[0, 5.6], [7.6, W]];
    for (const [a, b] of tramos) pano('frente', a, b, y, y + 0.02, 0.725, 'liso', 0x6f6d69);
  }
  // worn plaster patches
  for (let i = 0; i < 15; i++) {
    const x = i < 8 ? 0.15 + i * 0.66 : 7.9 + (i - 8) * 0.7;
    const k = (i * 5) % 4, w = 0.3 + ((i * 3) % 4) * 0.07;
    pano('frente', x, x + w, k * 0.33 + 0.04, k * 0.33 + 0.3, 0.73, 'concreto', i % 2 ? 0xa5a39d : 0xcbc9c4);
  }
  // high strip windows with bars
  const franja = (a, b, c, d) => {
    ventana('frente', a, b, 2.36, 2.79, G, { vidrio: 0x3a3c3c, marco: 0x5a554d, grosor: 0.04, nx: 2 });
    ventana('frente', b, c, 2.36, 2.79, G, { vidrio: 0x25282b, marco: 0x1d1d1f, grosor: 0.04 });
    ventana('frente', c, d, 2.36, 2.79, G, { vidrio: 0x3a3c3c, marco: 0x5a554d, grosor: 0.04, nx: 2 });
    const n = Math.round((c - b) / 0.14);
    for (let i = 1; i < n; i++) {
      const x = b + (c - b) * i / n;
      caja(x - 0.012, x + 0.012, 2.37, 2.78, 0.68, G, 'metal', 0x18181a);
    }
  };
  franja(0.97, 1.45, 3.95, 4.5);
  franja(9.2, 9.7, 12.4, 12.9);

  // canopy above the entrance
  caja(4.75, 11, 2.83, 3.0, -0.1, G, 'concreto', 0x8d8b86);
  cuad([4.75, 2.83, -0.1], [11, 2.83, -0.1], [11, 2.83, G], [4.75, 2.83, G], 'liso', 0x77756f);
  caja(6.2, 7, 2.5, 2.72, 0.69, G, 'liso', 0x5b5a57);

  // black entrance platform
  caja(4.6, 10, 0, 0.17, -0.4, G, 'concreto', 0x2a2a2c);
  caja(5.6, 7.6, 0, 0.17, G, 1.35, 'concreto', 0x3a3a3b);
  // recessed entrance: glass door and louvred metal leaf
  pano('frente', 5.6, 7.6, 0.17, 2.4, 1.32, 'liso', 0x17181a);
  ventana('frente', 5.66, 6.6, 0.17, 2.36, 1.3, { vidrio: 0x32403f, marco: 0xb9bbb9, grosor: 0.06 });
  caja(6.44, 6.49, 1.0, 1.45, 1.18, 1.3, 'metal', 0xe0e0de);
  caja(6.64, 7.56, 0.17, 2.36, 0.95, 1.35, 'metal', 0x4b4d4e);
  for (let k = 0; k < 16; k++) {
    const y = 0.3 + k * 0.125;
    caja(6.71, 7.49, y, y + 0.06, 0.92, 0.95, 'metal', 0x77797a);
  }
  caja(5.55, 5.62, 0.17, 2.42, 0.69, G, 'metal', 0x6a6c6c);
  caja(7.58, 7.65, 0.17, 2.42, 0.69, G, 'metal', 0x6a6c6c);
  caja(5.55, 7.65, 2.38, 2.45, 0.69, G, 'metal', 0x6a6c6c);

  // small signs and service boxes
  aviso('frente', 2.78, 3.2, 1.94, 2.18, 0.7, 'PROHIBIDO PARQUEAR MOTOS', { fondo: 0x8d93ab, tinta: 0x26305e });
  aviso('frente', 10.8, 11.22, 1.94, 2.18, 0.7, 'PROHIBIDO PARQUEAR MOTOS', { fondo: 0x8d93ab, tinta: 0x26305e });
  caja(8.05, 8.27, 1.5, 1.72, 0.69, G, 'metal', 0x5d2f28);
  caja(4.05, 4.5, 0.06, 0.5, 0.68, G, 'metal', 0x858b8c);
  pano('frente', 4.27, 4.42, 0.26, 0.38, 0.66, 'liso', 0x2d3032);

  // ---------- roof ----------
  caja(1.5, W, 12.04, 12.72, 0.22, F, 'concreto', 0xa7a6a2);
  caja(1.5, W, 12.5, 12.72, F, 0.65, 'concreto', 0x96958f);
  caja(W - 0.2, W, 12.5, 12.72, 0.65, 8.7, 'concreto', 0x96958f);
  caja(0, 0.2, 12.5, 12.72, 3, 8.7, 'concreto', 0x96958f);
  caja(0.2, W - 0.2, 12.5, 12.72, 8.5, 8.7, 'concreto', 0x96958f);
  techo(0.2, W - 0.2, 3, 8.5, 12.54, 'concreto', TECHO);
  techo(1.5, W - 0.2, 0.65, 3, 12.54, 'concreto', TECHO);
  baranda('frente', 1.55, W - 0.05, 12.72, 0.5, { alto: 0.7, color: 0x2b2d30, cada: 0.5 });
  baranda('der', 0.55, 8.6, 12.72, W - 0.1, { alto: 0.7, color: 0x2b2d30, cada: 0.6 });
  caja(3, 5.6, 12.5, 13.9, 5.8, 8.4, 'concreto', PARED);
  caja(2.9, 5.7, 13.9, 14, 5.7, 8.5, 'concreto', TECHO);
  pano('der', 6.5, 7.4, 12.55, 13.8, 5.63, 'metal', 0x5b5e60);
  // rear terraces
  techo(0.15, 9.45, 8.7, 11.35, 9.43, 'concreto', TECHO);
  techo(5.45, 9.45, 11.5, 13.45, 6.23, 'concreto', TECHO);
  techo(4.2, 10.55, 13.6, 15.25, 3.23, 'concreto', TECHO);
  caja(0, 9.6, 9.4, 9.65, 11.35, 11.5, 'concreto', 0x96958f);
  caja(0, 0.15, 9.4, 9.65, 8.7, 11.35, 'concreto', 0x96958f);
  caja(9.45, 9.6, 9.4, 9.65, 8.7, 11.35, 'concreto', 0x96958f);

  // ---------- rear windows ----------
  const op = { vidrio: 0x536a73, marco: 0xb5b5b0, nx: 2 };
  rejilla(0.6, 9.2, 10.4, 11.7, 4, 1, (a, b, c, d) => ventana('fondo', a, b, c, d, 8.7, op), { margenX: 0.35, margenY: 0 });
  for (const y of [1.1, 4.2, 7.3, 10.4]) ventana('fondo', 10.4, 12.3, y, y + 1.3, 8.7, op);
  for (const y of [1.1, 4.2, 7.3]) {
    ventana('fondo', 0.7, 2.2, y, y + 1.3, 11.5, op);
    ventana('fondo', 3.0, 4.5, y, y + 1.3, 11.5, op);
  }
  ventana('fondo', 5.8, 7.2, 7.3, 8.6, 11.5, op);
  ventana('fondo', 7.8, 9.2, 7.3, 8.6, 11.5, op);
  ventana('fondo', 5.8, 7.2, 4.2, 5.4, 13.6, op);
  ventana('fondo', 7.8, 9.2, 4.2, 5.4, 13.6, op);
  ventana('fondo', 4.7, 6.3, 1.1, 2.3, 15.4, op);
  ventana('fondo', 8.5, 10.1, 1.1, 2.3, 15.4, op);
  pano('fondo', 6.9, 7.9, 0, 2.2, 15.43, 'metal', 0x55595b);
  // slab lines on the party walls
  for (const y of [2.9, 6.12, 9.3]) {
    pano('der', 0.45, 8.65, y, y + 0.12, W - 0.001, 'liso', 0x8d8c88);
  }
}

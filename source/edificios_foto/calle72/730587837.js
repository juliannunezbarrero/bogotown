export const medidas = { ancho: 13.3, fondo: 31.1, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.3, F = 0.3;
  const PANEL = 0xb4b8bc, PANEL2 = 0x9a9ea3, JUNTA = 0x777b80, OSC = 0x2b2f33;
  const PIEDRA = 0xc9c5bb, MURO = 0xa3a19b, ALU = 0xa9b0b3;
  const ROJO = 0xd8232f, LONA = 0xb9bfc1;

  // ---------- Main volumes ----------
  caja(0, W, 0, 14.6, F, 24, 'concreto', MURO);
  caja(0, W, 0, 10.2, 24, 30, 'concreto', MURO);
  techo(0.2, W - 0.2, 0.5, 23.8, 14.62, 'concreto', 0x85857f);
  techo(0.2, W - 0.2, 24, 29.8, 10.22, 'concreto', 0x85857f);

  // parapets
  caja(0, 0.2, 14.6, 14.95, F, 24, 'concreto', MURO);
  caja(W - 0.2, W, 14.6, 14.95, F, 24, 'concreto', MURO);
  caja(0.2, W - 0.2, 14.6, 14.95, 23.8, 24, 'concreto', MURO);
  caja(0, 0.2, 10.2, 10.6, 24, 30, 'concreto', MURO);
  caja(W - 0.2, W, 10.2, 10.6, 24, 30, 'concreto', MURO);
  caja(0.2, W - 0.2, 10.2, 10.6, 29.8, 30, 'concreto', MURO);

  // ---------- Projecting metal-panel portal frame ----------
  const Z = -1.0, YT = 13.2, TOP = 15.1, YC = 5.6;
  const xi = 0.55, xd = 12.72;
  caja(0, W, YT, TOP, Z, F, 'liso', PANEL);
  caja(0, W, TOP, TOP + 0.05, Z, F, 'metal', PANEL2);
  for (let i = 1; i < 9; i++) {
    const x = i * W / 9;
    pano('frente', x - 0.012, x + 0.012, YT, TOP, Z - 0.006, 'liso', JUNTA);
  }
  pano('frente', 0, W, YT, YT + 0.04, Z - 0.007, 'liso', JUNTA);
  // shaded soffit
  caja(xi, xd, YT - 0.05, YT, Z + 0.05, F, 'liso', 0x6d7278);

  const aletas = [[0, xi], [xd, W]];
  for (const [a, b] of aletas) {
    caja(a, b, YC, YT, Z, F, 'liso', PANEL);
    // chamfered foot
    cuad([a, 4.6, 0], [b, 4.6, 0], [b, 5.4, Z], [a, 5.4, Z], 'liso', PANEL2);
    cuad([a, 5.4, Z], [b, 5.4, Z], [b, YC, Z], [a, YC, Z], 'liso', PANEL);
    for (const x of [a, b]) {
      cuad([x, 4.6, 0], [x, 5.4, Z], [x, YC, Z], [x, YC, 0], 'liso', PANEL2);
    }
    caja(a, b, 4.6, YC, 0, F, 'liso', PANEL2);
    // ground-floor column
    caja(a, b, 0, 4.6, 0, F, 'liso', PANEL2);
    for (let k = 1; k < 5; k++) {
      const y = 4.7 + k * 1.7;
      pano('frente', a, b, y - 0.012, y + 0.012, Z - 0.006, 'liso', JUNTA);
    }
    pano('frente', a, b, 2.3, 2.325, -0.006, 'liso', JUNTA);
  }
  for (let k = 1; k < 5; k++) {
    const y = 4.7 + k * 1.7;
    pano('der', Z, F, y - 0.012, y + 0.012, xi + 0.006, 'liso', JUNTA);
    pano('izq', Z, F, y - 0.012, y + 0.012, xd - 0.006, 'liso', JUNTA);
  }

  // ---------- Curtain wall: 8 columns x 5 rows ----------
  const y0 = 4.7, cw = (xd - xi) / 8, rh = (YT - 0.05 - y0) / 5;
  const tonos = [0x31474f, 0x3a535b, 0x2c4048, 0x405a61];
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 5; j++) {
      pano('frente', xi + i * cw, xi + (i + 1) * cw, y0 + j * rh, y0 + (j + 1) * rh,
        F - 0.02, 'vidrio', tonos[(i * 3 + j * 5 + ((i * j) % 3)) % 4]);
    }
  }
  for (let i = 0; i <= 8; i++) {
    const x = Math.min(xd - 0.03, Math.max(xi + 0.03, xi + i * cw));
    caja(x - 0.03, x + 0.03, y0, YT - 0.05, F - 0.09, F, 'metal', ALU);
  }
  for (let j = 0; j <= 5; j++) {
    const y = Math.min(YT - 0.08, Math.max(y0 + 0.03, y0 + j * rh));
    caja(xi, xd, y - 0.028, y + 0.028, F - 0.08, F, 'metal', ALU);
  }

  // ---------- Banner: 4 columns x 3 rows ----------
  const bx0 = xi + 2 * cw, bx1 = xi + 6 * cw + 0.05;
  const by0 = y0 + rh, by1 = y0 + 4 * rh;
  const zb = 0.17;
  caja(bx0, bx1, by0, by1, zb, F, 'liso', LONA);
  for (let i = 1; i < 4; i++) {
    const x = bx0 + i * cw;
    pano('frente', x - 0.015, x + 0.015, by0, by1, zb - 0.004, 'liso', 0xaab1b4);
  }
  for (let j = 1; j < 3; j++) {
    const y = by0 + j * rh;
    pano('frente', bx0, bx1, y - 0.015, y + 0.015, zb - 0.004, 'liso', 0xaab1b4);
  }
  const lineas = ['Ahora tienes 4 veces', 'más cajeros para retiros', 'gratis e ilimitados', 'con Davivienda.'];
  const largos = [2.2, 2.55, 1.95, 1.65];
  for (let k = 0; k < 4; k++) {
    const y = by1 - 0.65 - k * 0.27;
    aviso('frente', bx0 + 0.65, bx0 + 0.65 + largos[k], y, y + 0.25, zb - 0.012, lineas[k], {fondo: LONA, tinta: 0xa04a50});
  }
  aviso('frente', bx0 + 0.65, bx0 + 2.2, by0 + 1.5, by0 + 1.76, zb - 0.012, 'El mundo para ti', {fondo: LONA, tinta: 0x3a3d42});
  aviso('frente', bx0 + 2.0, bx0 + 3.55, by0 + 0.3, by0 + 0.8, zb - 0.012, 'DAVI', {fondo: LONA, tinta: ROJO});
  aviso('frente', bx0 + 3.55, bx0 + 4.4, by0 + 0.3, by0 + 0.68, zb - 0.012, 'bank', {fondo: LONA, tinta: 0x3a3d42});
  // the four red cash machines printed on the banner
  for (let k = 0; k < 4; k++) {
    const x = bx0 + 2.7 + k * 0.78, h = 1.5 - k * 0.12, b = by0 + 1.9 + k * 0.05, w = 0.68;
    pano('frente', x, x + w, b, b + h, zb - 0.012, 'liso', 0xc3262f);
    pano('frente', x + w - 0.17, x + w, b, b + h - 0.08, zb - 0.017, 'liso', 0x8f1c24);
    pano('frente', x + 0.08, x + 0.4, b + h * 0.55, b + h * 0.85, zb - 0.02, 'liso', 0xd9dde0);
    pano('frente', x + 0.13, x + 0.35, b + h * 0.6, b + h * 0.8, zb - 0.025, 'liso', 0x545b63);
    pano('frente', x + 0.1, x + 0.38, b + h * 0.36, b + h * 0.46, zb - 0.02, 'liso', 0xe6e6e6);
  }

  // ---------- Sign band ----------
  caja(xi, xd, 3.6, 4.7, -0.05, F, 'liso', 0xbfc1c2);
  for (let i = 1; i < 8; i++) {
    const x = xi + i * cw;
    pano('frente', x - 0.01, x + 0.01, 3.6, 4.7, -0.054, 'liso', 0x8d9194);
  }
  pano('frente', xi, xd, 3.6, 3.65, -0.056, 'liso', JUNTA);
  aviso('frente', 4.5, 6.85, 3.76, 4.56, -0.07, 'DAVI', {fondo: 0xbfc1c2, tinta: ROJO});
  aviso('frente', 6.85, 7.95, 3.78, 4.34, -0.07, 'bank', {fondo: 0xbfc1c2, tinta: 0x3b3e44});

  // ---------- Ground floor, left shopfront ----------
  caja(xi, 4.9, 2.7, 3.6, 0.12, F, 'metal', 0x7d8185);
  for (let k = 1; k < 6; k++) {
    pano('frente', xi, 4.9, 2.7 + k * 0.15, 2.72 + k * 0.15, 0.114, 'liso', 0x65696d);
  }
  ventana('frente', xi + 0.05, 2.7, 0.55, 2.7, F, {vidrio: 0x25323a, marco: 0x3b4045, nx: 2});
  ventana('frente', 2.75, 4.85, 0.55, 2.7, F, {vidrio: 0x2a3840, marco: 0x3b4045, nx: 2});
  caja(xi, 4.9, 0, 0.55, -0.5, F, 'concreto', PIEDRA);
  caja(xi + 0.12, 4.75, 0.55, 0.72, -0.38, 0.1, 'liso', 0x4d6b35);
  for (let k = 0; k < 12; k++) {
    const x = 0.85 + k * 0.32, z = -0.32 + (k % 3) * 0.12;
    caja(x, x + 0.12, 0.7, 0.8 + (k % 2) * 0.05, z, z + 0.12, 'liso', k % 3 === 0 ? 0xd9b33a : 0x5f7d3c);
  }

  // ---------- Stone entrance portal ----------
  const zp = -0.55;
  caja(4.9, 5.85, 0, 2.9, zp, F, 'concreto', PIEDRA);
  caja(7.4, 8.45, 0, 2.9, zp, F, 'concreto', PIEDRA);
  caja(5.85, 7.4, 2.3, 2.9, zp, F, 'concreto', PIEDRA);
  pano('frente', 4.9, 8.45, 2.55, 2.57, zp - 0.005, 'liso', 0xa5a198);
  pano('frente', 5.35, 5.37, 0, 2.55, zp - 0.005, 'liso', 0xa5a198);
  pano('frente', 7.92, 7.94, 0, 2.55, zp - 0.005, 'liso', 0xa5a198);
  pano('frente', 5.85, 7.4, 0, 2.3, F - 0.01, 'liso', 0x15181b);
  ventana('frente', 5.87, 7.38, 0.02, 2.28, F - 0.02, {vidrio: 0x1c2429, marco: 0x4a4f54, nx: 2});
  ventana('frente', 4.95, 8.4, 2.92, 3.58, F, {vidrio: 0x2a363d, marco: 0x55595e, nx: 4});

  // ---------- Right window with poster ----------
  caja(8.45, 9.75, 2.7, 3.6, 0.12, F, 'metal', 0x7d8185);
  for (let k = 1; k < 6; k++) {
    pano('frente', 8.45, 9.75, 2.7 + k * 0.15, 2.72 + k * 0.15, 0.114, 'liso', 0x65696d);
  }
  ventana('frente', 8.5, 9.7, 0.5, 2.7, F, {vidrio: 0x25323a, marco: 0x3b4045});
  pano('frente', 8.7, 9.45, 1.05, 2.15, F - 0.05, 'liso', 0x6d9ccb);
  pano('frente', 8.78, 9.37, 1.45, 1.75, F - 0.055, 'liso', 0xc9dcec);
  caja(8.45, 9.75, 0, 0.45, -0.45, F, 'concreto', PIEDRA);
  caja(8.55, 9.65, 0.45, 0.62, -0.33, 0.1, 'liso', 0x4d6b35);

  // ---------- Garage gate ----------
  caja(9.75, 9.87, 0, 3.6, 0.05, F, 'metal', 0x6d7175);
  caja(9.87, xd, 2.4, 2.7, 0.08, F, 'liso', 0xa7a9a6);
  aviso('frente', 10.55, 12.0, 2.44, 2.66, 0.07, 'Calle 72', {fondo: 0xa7a9a6, tinta: 0x26292c});
  ventana('frente', 9.9, xd - 0.03, 2.74, 3.57, F, {vidrio: 0x2a363d, marco: 0x55595e, nx: 4});
  caja(9.87, xd, 0, 2.4, 0.18, F, 'metal', 0x9b9e9d);
  const n = 22, gw = (xd - 9.87) / n;
  for (let k = 0; k < n; k++) {
    const x = 9.87 + k * gw;
    caja(x + 0.025, x + gw - 0.025, 0.05, 2.35, 0.14, 0.18, 'metal', 0xb0b3b1);
  }
  for (const x of [10.8, 11.75]) {
    pano('frente', x - 0.015, x + 0.015, 0, 2.4, 0.134, 'liso', 0x5d6163);
  }
  // no-parking plate
  caja(10.95, 11.5, 1.35, 2.05, 0.1, 0.18, 'liso', 0xeeeeee);
  aviso('frente', 11.0, 11.45, 1.45, 2.0, 0.09, 'P', {fondo: 0xeeeeee, tinta: 0xc1272d});
  pano('frente', 10.95, 11.5, 1.14, 1.32, 0.13, 'liso', 0xe0b92f);
  // small red blade sign beside the gate
  caja(9.72, 10.05, 2.42, 2.78, -0.02, 0.1, 'liso', 0xc92a2f);

  // ---------- Party walls: discreet slab lines ----------
  for (const y of [4.7, 8.1, 11.5]) {
    const zf = y > 10.2 ? 24 : 30;
    pano('izq', F, zf, y - 0.06, y + 0.06, -0.004 + 0.004, 'concreto', 0x8f8d87);
    pano('der', F, zf, y - 0.06, y + 0.06, W, 'concreto', 0x8f8d87);
  }

  // ---------- Back ----------
  rejilla(0.8, W - 0.8, 4.4, 10.0, 5, 2, (a0, a1, b0, b1) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, b0 + 0.75, b1 - 0.35, 30, {vidrio: 0x35464e, marco: 0x8a8f92, nx: 2});
  });
  rejilla(0.8, W - 0.8, 11.0, 14.2, 5, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, b0 + 0.5, b1 - 0.5, 24, {vidrio: 0x35464e, marco: 0x8a8f92, nx: 2});
  });
  ventana('fondo', 1.2, 4.6, 1.2, 3.0, 30, {vidrio: 0x35464e, marco: 0x8a8f92, nx: 3});
  ventana('fondo', 8.6, 12.0, 1.2, 3.0, 30, {vidrio: 0x35464e, marco: 0x8a8f92, nx: 3});
  caja(6.0, 7.2, 0, 2.3, 30, 30.06, 'metal', 0x6f7478);

  // ---------- Roof: stair core, equipment, skylight, dish ----------
  caja(8.6, 12.4, 14.6, 16.5, 13, 18, 'concreto', 0xaaa8a1);
  caja(8.5, 12.5, 16.5, 16.6, 12.9, 18.1, 'concreto', 0x8c8b85);
  caja(9.2, 10.1, 14.6, 16.4, 12.94, 13, 'metal', 0x6f7478);
  caja(2.0, 4.0, 14.6, 15.7, 15, 17, 'metal', 0xa4a8aa);
  caja(4.6, 6.2, 14.6, 15.5, 15, 16.6, 'metal', 0x989da0);
  caja(4.4, 7.6, 14.6, 14.85, 7, 11, 'metal', 0x8c9296);
  techo(4.5, 7.5, 7.1, 10.9, 14.87, 'vidrio', 0x4b626b);

  // satellite dish near the front edge
  caja(2.57, 2.63, 14.6, 15.8, 0.67, 0.73, 'metal', 0x5c6064);
  const cx = 2.6, cy = 15.78, r = 0.4, N = 8;
  for (let k = 0; k < N; k += 2) {
    const p = (q) => {
      const t = q * 2 * Math.PI / N;
      return [cx + r * 0.85 * Math.cos(t), cy + r * Math.sin(t), 0.62 - 0.12 * Math.sin(t)];
    };
    cuad([cx, cy, 0.7], p(k), p(k + 1), p(k + 2), 'metal', 0x6b6a66);
  }
}

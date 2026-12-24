export const medidas = { ancho: 7.8, fondo: 15.2, alto: 12.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.8, X0 = 0.05, X1 = 7.75, ZB = 15.1, F = -0.6;
  const HORM = 0x77746c, OSC = 0x3b3e40, GRIS = 0x5d6163, LAMA = 0x8b8f8e;
  const BLANCO = 0xe9e9e6, ROJO = 0xd3222a;

  // ---------- Main volumes ----------
  caja(X0, X1, 3.35, 11.7, 0, ZB, 'concreto', HORM);
  caja(X0, X1, 0, 3.35, 2.0, ZB, 'concreto', HORM);
  // side walls framing the recessed ground floor
  caja(X0, 0.3, 0, 3.35, 0, 2.0, 'concreto', 0x55534f);
  caja(7.5, X1, 0, 3.35, 0, 2.0, 'concreto', 0x55534f);
  // projecting curtain wall
  caja(X0, X1, 3.35, 12.28, F, 0, 'liso', OSC);
  // soffit over the entrance
  cuad([X0, 3.34, -0.78], [X1, 3.34, -0.78], [X1, 3.34, 2.0], [X0, 3.34, 2.0], 'liso', 0x4a4a48);

  // ---------- Curtain wall ----------
  const n = 6, a = 0.12, b = 7.68, paso = (b - a) / n;
  const palidos = [0xb9c1bd, 0xb1bab6, 0xbdc4bf, 0xb4bcb9, 0xaeb8b4, 0xbac2be];
  rejilla(a, b, 6.1, 8.7, n, 1, (u0, u1, v0, v1, i) => {
    ventana('frente', u0, u1, v0, v1, F, {vidrio: palidos[i % 6], marco: OSC, grosor: 0.04, saliente: 0.05});
  });
  rejilla(a, b, 9.05, 11.3, n, 1, (u0, u1, v0, v1, i) => {
    ventana('frente', u0, u1, v0, v1, F, {vidrio: palidos[(i + 2) % 6], marco: OSC, grosor: 0.04, saliente: 0.05});
  });
  // lower, clearer strip above the sign
  rejilla(a, b, 4.45, 5.4, n, 1, (u0, u1, v0, v1) => {
    ventana('frente', u0, u1, v0, v1, F, {vidrio: 0x82969a, marco: OSC, grosor: 0.04, saliente: 0.05});
  });
  // awning lights, several of them open
  const abre = [0, 0.12, 0.34, 0.34, 0.16, 0.3];
  for (let i = 0; i < n; i++) {
    const u0 = a + i * paso + 0.05, u1 = a + (i + 1) * paso - 0.05;
    pano('frente', u0, u1, 5.42, 5.8, F - 0.015, 'vidrio', abre[i] ? 0x30383b : 0x82969a);
    if (abre[i]) {
      const zt = F - 0.02, zb = F - 0.02 - abre[i], yb = 5.8 - 0.38 + abre[i] * 0.4;
      cuad([u0, 5.8, zt], [u1, 5.8, zt], [u1, yb, zb], [u0, yb, zb], 'vidrio', 0x9eacac);
      cuad([u0, yb + 0.05, zb + 0.01], [u1, yb + 0.05, zb + 0.01], [u1, yb - 0.01, zb - 0.01], [u0, yb - 0.01, zb - 0.01], 'metal', 0xc3c7c6);
    }
  }
  // ventilation louvre bands
  const bandas = [[5.82, 6.08], [8.72, 9.03], [11.32, 11.66]];
  for (const [y0, y1] of bandas) {
    const k = 5, h = (y1 - y0) / k;
    for (let j = 0; j < k; j++) {
      caja(a, b, y0 + j * h + h * 0.2, y0 + j * h + h * 0.75, F - 0.06, F, 'metal', LAMA);
    }
  }
  // dark parapet panels
  for (let i = 0; i < n; i++) {
    caja(a + i * paso + 0.03, a + (i + 1) * paso - 0.03, 11.72, 12.24, F - 0.03, F, 'liso', i % 2 ? GRIS : 0x54585a);
  }
  // continuous vertical mullions
  for (let i = 0; i <= n; i++) {
    const x = a + i * paso;
    caja(x - 0.03, x + 0.03, 4.45, 12.26, F - 0.09, F, 'metal', 0x34383a);
  }
  // glazed returns of the projecting curtain wall
  pano('izq', F + 0.06, -0.05, 6.1, 8.7, 0.035, 'vidrio', 0xcbd2cf);
  pano('izq', F + 0.06, -0.05, 4.5, 5.75, 0.035, 'vidrio', 0x82969a);
  pano('der', F + 0.06, -0.05, 6.1, 8.7, 7.765, 'vidrio', 0xb4bcb9);

  // ---------- Roof: corrugated sheet sloping to the back ----------
  const yF = 12.33, yA = 11.82;
  inclinado(X0, X1, yF, F - 0.05, yA, ZB, 'metal', 0x74777a);
  cuad([X0, 11.7, 0], [X0, 11.7, ZB], [X0, yA, ZB], [X0, yF - 0.02, 0], 'concreto', HORM);
  cuad([X1, 11.7, 0], [X1, 11.7, ZB], [X1, yA, ZB], [X1, yF - 0.02, 0], 'concreto', HORM);
  pano('fondo', X0, X1, 11.7, yA, ZB, 'concreto', HORM);
  caja(X0, X1, 12.24, 12.33, F - 0.1, F, 'metal', 0x4c4f51);
  for (let i = 0; i < 26; i++) {
    const x = X0 + 0.08 + i * 0.295;
    caja(x, x + 0.14, 12.3, 12.39, F - 0.13, F + 0.25, 'metal', 0x5b5e60);
    inclinado(x, x + 0.14, yF + 0.03, F + 0.2, yA + 0.03, ZB, 'metal', 0x85888a);
  }

  // ---------- Main sign ----------
  const S0 = 3.3, S1 = 4.42, ZS = -0.8, XR = 5.85;
  caja(X0, XR, S0, S1, ZS, F, 'liso', BLANCO);
  caja(XR, X1, S0, S1, ZS, F, 'liso', ROJO);
  const zt = ZS - 0.02;
  aviso('frente', 2.0, 5.25, 3.5, 4.24, zt, 'HONDA', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 0.2, 1.45, 3.34, 3.5, zt, 'LTH MOVIMIENTO', {fondo: BLANCO, tinta: ROJO});
  aviso('frente', 6.0, 7.6, 3.98, 4.27, zt, 'REPUESTOS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 6.0, 7.6, 3.69, 3.98, zt, 'SERVICIO Y', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 6.0, 7.6, 3.40, 3.69, zt, 'ACCESORIOS', {fondo: ROJO, tinta: 0xffffff});
  // wing logo made of swept feathers
  const ala = (x, y, s, z, col) => {
    const P = (u, v) => [x + u * s, y + v * s, z];
    cuad(P(0.00, 0.42), P(0.95, 0.78), P(1.00, 0.52), P(0.38, 0.32), 'liso', col);
    cuad(P(0.10, 0.27), P(0.40, 0.30), P(0.98, 0.49), P(0.86, 0.30), 'liso', col);
    cuad(P(0.22, 0.13), P(0.45, 0.17), P(0.84, 0.28), P(0.70, 0.12), 'liso', col);
    cuad(P(0.34, 0.00), P(0.50, 0.04), P(0.68, 0.10), P(0.56, -0.02), 'liso', col);
  };
  ala(0.72, 3.58, 1.0, zt, ROJO);

  // ---------- Ground floor ----------
  // side entrance with metal lattice gate
  caja(0.3, 1.5, 0, 3.35, 0.15, 2.0, 'liso', 0x63625f);
  caja(0.42, 1.38, 0, 2.5, 0.1, 0.15, 'metal', 0x8e9494);
  for (let i = 0; i <= 6; i++) {
    const x = 0.42 + i * 0.155;
    caja(x, x + 0.03, 0, 2.5, 0.06, 0.1, 'metal', 0xc2c6c5);
  }
  for (let j = 0; j <= 8; j++) {
    caja(0.42, 1.38, 0.04 + j * 0.3, 0.07 + j * 0.3, 0.06, 0.1, 'metal', 0xc2c6c5);
  }
  pano('frente', 0.42, 1.38, 2.6, 3.2, 0.14, 'metal', 0x474a4b);

  // posts and shutter housing of the two shop bays
  caja(1.5, 1.68, 0, 3.35, 0, 0.3, 'liso', 0x3a3a3a);
  caja(4.7, 4.86, 0, 3.35, 0, 0.25, 'metal', 0x8a8c8b);
  caja(1.5, 7.5, 3.02, 3.35, 0, 0.3, 'metal', 0x777a79);

  // recessed shopfront
  const Z = 2.0;
  pano('frente', 1.5, 7.5, 0, 3.34, Z - 0.02, 'liso', 0x4b4c4c);
  caja(1.5, 7.5, 0, 0.12, Z - 0.12, Z, 'liso', 0x3b3b3b);
  // left bay: white wall with red Honda wing
  caja(2.6, 4.7, 0.12, 3.0, Z - 0.08, Z, 'liso', 0xd6d6d3);
  ala(3.02, 1.65, 1.25, Z - 0.1, 0xb51f27);
  aviso('frente', 3.05, 4.3, 1.2, 1.53, Z - 0.1, 'HONDA', {fondo: 0xd6d6d3, tinta: 0xb51f27});
  ventana('frente', 1.55, 2.55, 0.12, 2.9, Z - 0.03, {vidrio: 0x39444a, marco: 0x2f3233, grosor: 0.06});
  // right bay: glazed doors
  ventana('frente', 4.86, 6.2, 0.12, 2.9, Z - 0.03, {vidrio: 0x3d484e, marco: 0x2f3233, grosor: 0.06, nx: 2});
  ventana('frente', 6.2, 7.48, 0.12, 2.9, Z - 0.03, {vidrio: 0x3d484e, marco: 0x2f3233, grosor: 0.06, nx: 2});
  // hanging price board beside the entrance
  caja(1.7, 2.5, 0.95, 2.3, 0.18, 0.24, 'liso', 0xcfcfcc);
  caja(1.66, 1.72, 0.95, 2.3, 0.16, 0.26, 'metal', 0x555555);
  aviso('frente', 1.74, 2.48, 1.95, 2.27, 0.165, 'TU PRECIO', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 1.74, 2.48, 1.55, 1.85, 0.165, 'HONDA', {fondo: 0xcfcfcc, tinta: ROJO});

  // ---------- Party walls: stained concrete ----------
  const tonos = [0x6b685f, 0x7f7b71, 0x5e5c55, 0x74716a, 0x68665f];
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 5; j++) {
      const z0 = 0.05 + i * 2.5, y0 = 4.0 + j * 1.52;
      const t = tonos[(i * 3 + j * 2 + i * j) % 5];
      pano('izq', z0, z0 + 2.46, y0, y0 + 1.49, 0.035, 'concreto', t);
      pano('der', z0, z0 + 2.46, y0, y0 + 1.49, 7.765, 'concreto', tonos[(i * 2 + j * 3 + 1) % 5]);
    }
  }
  // dark damp streaks below the roof edge
  for (let i = 0; i < 12; i++) {
    const z0 = 0.35 + i * 1.22, h = 0.7 + ((i * 7) % 5) * 0.35;
    pano('izq', z0, z0 + 0.35 + (i % 3) * 0.15, 11.6 - h, 11.6, 0.022, 'concreto', 0x4f4d48);
    pano('der', z0, z0 + 0.3 + (i % 2) * 0.2, 11.6 - h * 0.8, 11.6, 7.778, 'concreto', 0x54524d);
  }

  // ---------- Back facade (inferred) ----------
  const pisos = [[4.5, 5.7], [7.0, 8.4], [9.7, 11.0]];
  for (const [y0, y1] of pisos) {
    rejilla(0.8, 7.0, y0, y1, 3, 1, (u0, u1, v0, v1) => {
      ventana('fondo', u0, u1, v0, v1, ZB, {vidrio: 0x75868a, marco: 0x4a4d4e, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  }
  for (const y of [3.4, 6.1, 9.05]) {
    caja(X0, X1, y - 0.12, y + 0.08, ZB, ZB + 0.05, 'concreto', 0x64625b);
  }
  caja(1.0, 2.0, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x5a5e60);
  ventana('fondo', 3.2, 6.4, 1.1, 2.4, ZB, {vidrio: 0x75868a, marco: 0x4a4d4e, nx: 3});
}

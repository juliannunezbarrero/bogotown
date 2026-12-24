export const medidas = { ancho: 7.4, fondo: 11.8, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.4, D = 11.8, H = 8.3;
  const TERRA = 0xa0694c, TERRA2 = 0x94603f, CREMA = 0xc9b88c, MARCO = 0x7a5c38;
  const OSC = 0x1c1c1e, LAD = 0xa5684a, GRIS = 0x8b8780;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.45, 0.6, D, 'concreto', TERRA2);
  caja(0, W, 2.45, 7.45, 0, D, 'concreto', CREMA);
  // party walls and back
  pano('izq', 0.01, D, 2.45, 7.45, -0.0, 'ladrillo', LAD);
  pano('der', 0.01, D, 2.45, 7.45, W, 'ladrillo', LAD);

  // terracotta bands that project from the facade
  caja(0, W, 2.4, 3.42, -0.15, 0.02, 'concreto', TERRA);
  caja(0, W, 4.9, 5.84, -0.15, 0.02, 'concreto', TERRA);
  caja(0, W, 7.2, H - 0.06, -0.15, 0.12, 'concreto', TERRA);
  caja(0, W, H - 0.06, H, -0.19, 0.16, 'concreto', 0x7d5540);

  // ---------- roof ----------
  caja(0, 0.15, 7.45, 8.0, 0.12, D, 'ladrillo', LAD);
  caja(W - 0.15, W, 7.45, 8.0, 0.12, D, 'ladrillo', LAD);
  caja(0.15, W - 0.15, 7.45, 7.75, D - 0.15, D, 'ladrillo', LAD);
  inclinado(0.15, W - 0.15, 7.92, 0.12, 7.5, D - 0.15, 'metal', GRIS);
  for (let i = 1; i < 14; i++) {
    const x = 0.15 + i * (W - 0.3) / 14;
    inclinado(x - 0.04, x + 0.04, 7.95, 0.12, 7.53, D - 0.15, 'metal', 0x76736d);
  }

  // ---------- upper windows ----------
  // cuts: fractions of the width; tones: glass/curtain colour of every pane
  function ventanal(a0, a1, y0, y1, cortes, tonos) {
    const w = a1 - a0;
    for (let i = 0; i < tonos.length; i++) {
      ventana('frente', a0 + w * cortes[i], a0 + w * cortes[i + 1], y0, y1, 0,
        { vidrio: tonos[i], marco: MARCO, grosor: 0.045, saliente: 0.06 });
    }
    caja(a0 - 0.03, a1 + 0.03, y0 - 0.04, y0 + 0.03, -0.09, 0.01, 'metal', MARCO);
    caja(a0 - 0.03, a1 + 0.03, y1 - 0.03, y1 + 0.03, -0.09, 0.01, 'metal', MARCO);
  }
  const CORT = 0x9b9fa6, CORT2 = 0x868a90, NEG = 0x2b2e34, G2 = 0x4c4f50;
  // third floor
  ventanal(0.24, 2.76, 5.88, 7.14, [0, 0.13, 0.32, 0.62, 0.86, 1], [CORT2, CORT, NEG, CORT, CORT2]);
  ventanal(4.28, 7.08, 5.88, 7.14, [0, 0.13, 0.5, 0.86, 1], [CORT2, CORT, CORT, CORT2]);
  // second floor
  ventanal(0.2, 2.8, 3.48, 4.85, [0, 0.15, 0.5, 0.65, 0.84, 1], [G2, G2, NEG, G2, G2]);
  ventanal(4.3, 7.12, 3.48, 4.85, [0, 0.14, 0.5, 0.84, 1], [G2, 0x5a5d5e, 0x5a5d5e, G2]);

  // diamond security grilles of the second floor
  function rombos(a0, a1, y0, y1, paso) {
    const h = y1 - y0, k = 0.62, run = h * k, z = -0.075, t = 0.011;
    for (let s = a0 - run + paso / 2; s < a1; s += paso) {
      const xa = Math.max(a0, s), xb = Math.min(a1, s + run);
      if (xb - xa < 0.04) continue;
      const ya = (xa - s) / k, yb = (xb - s) / k;
      cuad([xa, y0 + ya - t, z], [xb, y0 + yb - t, z], [xb, y0 + yb + t, z], [xa, y0 + ya + t, z], 'metal', 0x8d8a80);
      cuad([xa, y1 - ya - t, z], [xb, y1 - yb - t, z], [xb, y1 - yb + t, z], [xa, y1 - ya + t, z], 'metal', 0x8d8a80);
    }
  }
  rombos(0.2, 2.8, 3.5, 4.83, 0.235);
  rombos(4.3, 7.12, 3.5, 4.83, 0.235);

  // downpipes
  caja(7.24, 7.32, 3.42, 7.2, -0.08, 0.01, 'metal', 0xb9a57c);
  caja(7.24, 7.32, 4.88, 5.86, -0.22, -0.14, 'metal', 0xa8795a);
  caja(0.03, 0.09, 3.42, 7.2, -0.06, 0.01, 'metal', 0x8f8468);

  // ---------- ground floor ----------
  // piers
  caja(0, 0.28, 0, 2.42, 0, 0.62, 'concreto', TERRA2);
  caja(2.62, 3.04, 0, 2.42, 0, 0.62, 'concreto', TERRA2);
  caja(5.62, 6.16, 0, 2.42, 0, 0.62, 'concreto', TERRA);
  caja(7.12, W, 0, 2.42, 0, 0.62, 'concreto', TERRA);
  // electricity meters on the left pier
  caja(0.04, 0.24, 1.3, 1.95, -0.06, 0.01, 'metal', 0x77756f);

  // bicycle shop
  pano('frente', 0.28, 2.62, 0, 2.42, 0.59, 'liso', OSC);
  caja(0.28, 2.62, 2.12, 2.42, 0.25, 0.6, 'metal', 0x4d4a47);
  ventana('frente', 0.3, 1.02, 0.05, 2.1, 0.58, { vidrio: 0x25282b, marco: 0x3a3836, nx: 3, ny: 2 });
  ventana('frente', 1.06, 2.6, 0.75, 2.1, 0.58, { vidrio: 0x2b2a2a, marco: 0x3a3836, nx: 2 });
  caja(1.12, 2.5, 0, 0.78, 0.3, 0.59, 'liso', 0x5b2f2a);
  const prod = [0xa33b2e, 0xb9b4a6, 0x3f6d8c, 0xc79a3a, 0x77797a, 0x8c3a30];
  rejilla(1.16, 2.46, 0.06, 0.74, 6, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.29, 'liso', prod[(i * 2 + j * 3) % 6]);
  }, { margenX: 0.03, margenY: 0.05 });

  // poster on the central pier
  pano('frente', 2.68, 2.98, 0.75, 2.2, -0.012, 'liso', 0xd5d2cc);
  aviso('frente', 2.68, 2.98, 1.85, 2.2, -0.02, 'TURBO', { fondo: 0xa82a28, tinta: 0xffffff });
  pano('frente', 2.72, 2.94, 1.35, 1.75, -0.02, 'liso', 0x3b3b3d);
  pano('frente', 2.72, 2.94, 0.85, 1.25, -0.02, 'liso', 0x8f3431);

  // white barred gate
  pano('frente', 3.04, 3.62, 0, 2.42, 0.59, 'liso', 0x222224);
  for (let i = 0; i <= 5; i++) {
    const x = 3.07 + i * 0.1;
    caja(x, x + 0.025, 0, 2.42, 0.2, 0.225, 'metal', 0xd6d5cf);
  }
  for (const y of [0.08, 0.8, 1.5, 2.2]) caja(3.04, 3.62, y, y + 0.035, 0.19, 0.23, 'metal', 0xd6d5cf);

  // battery shop
  pano('frente', 3.62, 5.62, 0, 2.42, 0.59, 'liso', OSC);
  ventana('frente', 3.64, 4.3, 0.03, 2.36, 0.58, { vidrio: 0x1d2022, marco: 0x55504a });
  ventana('frente', 4.32, 5.6, 0.3, 2.36, 0.58, { vidrio: 0x3c4546, marco: 0x8a867d, nx: 2 });
  caja(4.32, 5.62, 0, 0.3, 0.45, 0.6, 'concreto', 0x8c8577);
  for (let i = 0; i < 10; i++) {
    const x = 4.38 + i * 0.13;
    caja(x, x + 0.018, 0.28, 2.42, 0.47, 0.488, 'metal', 0x9a978e);
  }
  // LED sign hanging from the slab
  caja(4.05, 5.2, 2.0, 2.42, 0.02, 0.1, 'metal', 0x1a1214);
  aviso('frente', 4.08, 5.17, 2.03, 2.33, 0.01, 'BATERÍAS', { fondo: 0x2a0d12, tinta: 0xff3048 });

  // poster and bin on the right pier
  aviso('frente', 5.69, 6.09, 1.95, 2.25, -0.012, 'MAC', { fondo: 0x1f1f1f, tinta: 0xf0d72a });
  pano('frente', 5.69, 6.09, 1.6, 1.95, -0.012, 'liso', 0xd8bf2c);
  caja(5.72, 6.08, 0, 0.5, -0.2, 0.01, 'metal', 0x3a3732);

  // dark green door to the upper floors
  pano('frente', 6.16, 7.12, 0, 2.42, 0.59, 'metal', 0x1d2a25);
  caja(6.2, 6.62, 0.04, 2.05, 0.53, 0.6, 'metal', 0x24382f);
  caja(6.66, 7.08, 0.04, 2.05, 0.53, 0.6, 'metal', 0x24382f);
  for (const x of [6.27, 6.73]) {
    ventana('frente', x, x + 0.28, 1.05, 1.9, 0.53, { vidrio: 0x2f3b3a, marco: 0x182620, grosor: 0.03, saliente: 0.03 });
    pano('frente', x, x + 0.28, 0.2, 0.9, 0.52, 'metal', 0x1a2a23);
  }
  ventana('frente', 6.2, 7.08, 2.1, 2.4, 0.58, { vidrio: 0x2b3332, marco: 0x24382f, nx: 3 });

  // ---------- signs ----------
  caja(0.1, 3.4, 2.74, 3.38, -0.24, -0.14, 'metal', 0x171616);
  aviso('frente', 0.14, 2.42, 2.79, 3.33, -0.25, 'BICICLETAS', { fondo: 0x1b1918, tinta: 0xe0a035 });
  // BIT logo: two pink wheels with a bicycle on top
  function disco(cx, cy, r, z, color) {
    const n = 12;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  }
  disco(2.67, 2.99, 0.2, -0.25, 0xc98078);
  disco(3.13, 2.99, 0.2, -0.25, 0xc98078);
  aviso('frente', 2.64, 3.16, 2.87, 3.09, -0.262, 'BIT', { fondo: 0xc98078, tinta: 0xb02a2c });
  function tubo(xa, ya, xb, yb) {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy), t = 0.011;
    const nx = -dy / l * t, ny = dx / l * t, z = -0.268;
    cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'liso', 0xd9b24a);
  }
  tubo(2.67, 3.1, 2.8, 3.26);
  tubo(2.8, 3.26, 3.06, 3.26);
  tubo(3.06, 3.26, 3.13, 3.1);
  tubo(2.8, 3.26, 2.9, 3.1);
  tubo(2.9, 3.1, 3.06, 3.26);
  tubo(2.74, 3.3, 2.86, 3.3);
  tubo(2.8, 3.3, 2.8, 3.24);
  tubo(3.06, 3.24, 3.04, 3.33);
  tubo(3.04, 3.33, 3.13, 3.33);

  // yellow battery sign
  const AM = 0xe3d52e;
  caja(3.6, 6.3, 2.44, 3.34, -0.24, -0.14, 'metal', AM);
  // battery drawing
  pano('frente', 3.74, 4.66, 2.53, 3.12, -0.25, 'liso', 0x1c1c1c);
  pano('frente', 3.84, 4.02, 3.12, 3.21, -0.25, 'liso', 0x1c1c1c);
  pano('frente', 4.38, 4.56, 3.12, 3.21, -0.25, 'liso', 0x1c1c1c);
  aviso('frente', 3.82, 4.58, 2.74, 3.04, -0.26, 'MAC', { fondo: 0x1c1c1c, tinta: 0xf2e540 });
  for (let i = 0; i < 5; i++) pano('frente', 3.82 + i * 0.16, 3.92 + i * 0.16, 2.58, 2.67, -0.26, 'liso', AM);
  // car silhouette stroke
  const auto = [[4.85, 3.03], [5.1, 3.1], [5.35, 3.23], [5.65, 3.25], [5.9, 3.13], [6.18, 3.07]];
  for (let i = 0; i < auto.length - 1; i++) {
    const a = auto[i], b = auto[i + 1];
    cuad([a[0], a[1] - 0.015, -0.255], [b[0], b[1] - 0.015, -0.255], [b[0], b[1] + 0.02, -0.255], [a[0], a[1] + 0.02, -0.255], 'liso', 0x1c1c1c);
  }
  aviso('frente', 5.0, 6.2, 2.8, 3.03, -0.25, 'BATERÍAS', { fondo: AM, tinta: 0x1c1c1c });
  aviso('frente', 4.76, 6.24, 2.5, 2.7, -0.25, 'DOMICILIOS: 310 771 9902', { fondo: AM, tinta: 0x1c1c1c });
  // small perpendicular yellow sign
  caja(3.48, 3.54, 2.3, 2.72, -0.6, -0.14, 'metal', AM);

  // security camera at the left corner
  caja(0.05, 0.13, 3.44, 3.52, -0.32, 0.01, 'metal', 0xd8d8d4);

  // ---------- back facade (inferred) ----------
  for (const y of [3.5, 5.95]) {
    ventana('fondo', 0.8, 2.6, y, y + 1.2, D, { vidrio: 0x4a5052, marco: MARCO, nx: 3, saliente: 0.0 });
    ventana('fondo', 4.8, 6.6, y, y + 1.2, D, { vidrio: 0x4a5052, marco: MARCO, nx: 3, saliente: 0.0 });
    ventana('fondo', 3.4, 4.0, y + 0.6, y + 1.2, D, { vidrio: 0x596062, marco: MARCO, saliente: 0.0 });
  }
  ventana('fondo', 4.8, 6.6, 1.0, 2.1, D, { vidrio: 0x4a5052, marco: MARCO, nx: 3, saliente: 0.0 });
  pano('fondo', 1.2, 2.1, 0, 2.1, D, 'metal', 0x4a4038);
}

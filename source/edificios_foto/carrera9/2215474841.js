export const medidas = { ancho: 11.9, fondo: 12.9, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.9, B = 12.6;
  const CREMA = 0xcfc5a3, AZUL = 0x41699a, AZULB = 0x315b88;
  const OSC = 0x2b2421, NEGRO = 0x1d1e20, BLANCO = 0xe4e4de;
  const TEJA = 0x4b4744, TEJA2 = 0x5a5551;
  const XB = 2.85;   // blue / cream joint
  const ZG = 0.6;    // recessed ground floor plane
  const YS = 2.55;   // underside of the overhang
  const YT = 7.75;   // top of the walls

  // ---------- Massing ----------
  caja(0, W, 0, YS, 1.0, B, 'liso', AZULB);
  caja(XB, W, 0, YS, ZG, 1.0, 'liso', AZULB);
  caja(2.2, XB, 0, YS, 0.35, 1.0, 'liso', AZULB);
  caja(0, 0.1, 0, YS, ZG, 1.0, 'liso', AZULB);
  caja(0.1, 2.2, 2.3, YS, ZG, 1.0, 'liso', AZULB);
  caja(0, XB, YS, YT, -0.03, B, 'liso', AZUL);
  caja(XB, W, YS, YT, 0, B, 'liso', CREMA);
  // thin drip edge along the overhang
  caja(0, XB, YS - 0.04, YS + 0.03, -0.05, 0.1, 'liso', 0x36587f);
  caja(XB, W, YS - 0.04, YS + 0.03, -0.03, 0.1, 'liso', 0x8f866e);
  // pale plinth
  caja(XB, W, 0, 0.2, ZG - 0.04, ZG, 'concreto', 0xb3aa94);
  caja(2.2, XB, 0, 0.2, 0.31, 0.35, 'concreto', 0x6d7680);

  // ---------- Entrance ----------
  caja(0.1, 2.2, 0, 0.1, 0.65, 1.0, 'concreto', 0x8d8980);
  caja(0.75, 2.1, 0.1, 2.25, 0.93, 1.0, 'metal', OSC);
  pano('frente', 0.83, 1.4, 0.18, 2.17, 0.92, 'liso', 0x3b2a22);
  pano('frente', 1.46, 2.02, 0.18, 2.17, 0.92, 'liso', 0x3b2a22);
  ventana('frente', 0.9, 1.33, 1.15, 2.05, 0.92, {vidrio: 0x2b3036, marco: OSC, grosor: 0.04, saliente: 0.03, nx: 2, ny: 1});
  ventana('frente', 1.53, 1.95, 1.15, 2.05, 0.92, {vidrio: 0x2b3036, marco: OSC, grosor: 0.04, saliente: 0.03, nx: 2, ny: 1});
  pano('frente', 1.02, 1.24, 1.35, 1.65, 0.88, 'liso', 0x4d9bd0);
  caja(1.42, 1.45, 0.95, 1.2, 0.88, 0.93, 'metal', 0xa89a70);
  ventana('frente', 0.14, 0.66, 1.0, 2.1, 1.0, {vidrio: 0x252a2f, marco: OSC, grosor: 0.05});
  // small green number plate above the door
  caja(1.0, 1.75, 2.36, 2.48, 0.57, 0.6, 'liso', 0x477c5c);

  // ---------- Helpers ----------
  // main window with a narrow sash at one side ('i' left, 'd' right)
  const vent = (a0, a1, y0, y1, p, vidrio, marco, lado) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio, marco, grosor: 0.07, saliente: 0.06});
    const m = lado === 'i' ? a0 + (a1 - a0) * 0.22 : a1 - (a1 - a0) * 0.22;
    caja(m - 0.035, m + 0.035, y0 + 0.03, y1 - 0.03, p - 0.06, p, 'metal', marco);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.06, y0, p - 0.09, p, 'liso', marco);
  };
  // flat grille immediately in front of the glass
  const reja = (a0, a1, y0, y1, p, n, color, filas) => {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.08, p - 0.05, 'metal', color);
    }
    for (const f of filas) {
      const y = y0 + (y1 - y0) * f;
      caja(a0, a1, y - 0.012, y + 0.012, p - 0.085, p - 0.05, 'metal', color);
    }
  };

  // ---------- Upper windows ----------
  const A0 = 4.27, A1 = 6.8, C0 = 7.95, C1 = 10.5;
  // blue bay
  vent(0.42, 2.38, 5.98, 7.35, -0.03, 0x5a6166, OSC, 'i');
  vent(0.42, 2.38, 3.48, 4.88, -0.03, 0x50403a, OSC, 'i');
  // third floor, cream
  vent(A0, A1, 5.98, 7.35, 0, 0x969a9e, OSC, 'i');
  vent(C0, C1, 5.98, 7.35, 0, 0x92979c, OSC, 'd');
  // second floor, cream, white frames
  vent(A0, A1, 3.48, 4.88, 0, 0x747a7d, BLANCO, 'i');
  vent(C0, C1, 3.48, 4.88, 0, 0x9698a0, BLANCO, 'd');
  reja(C0, C1, 3.48, 4.88, 0, 11, BLANCO, [0.52]);

  // projecting white security cage, second floor left window
  const zc = -0.24;
  const c0 = A0 - 0.08, c1 = A1 + 0.08, cy0 = 3.42, cy1 = 4.94;
  for (let i = 0; i <= 12; i++) {
    const x = c0 + 0.015 + (c1 - c0 - 0.03) * i / 12;
    caja(x - 0.013, x + 0.013, cy0, cy1, zc, zc + 0.026, 'metal', BLANCO);
  }
  for (const y of [cy0, 4.2, cy1 - 0.03]) {
    caja(c0, c1, y, y + 0.03, zc, zc + 0.03, 'metal', BLANCO);
    caja(c0, c0 + 0.03, y, y + 0.03, zc, 0, 'metal', BLANCO);
    caja(c1 - 0.03, c1, y, y + 0.03, zc, 0, 'metal', BLANCO);
  }

  // ---------- Ground floor windows with staggered grilles ----------
  const bajos = [[4.05, 6.75, 'd'], [7.9, 10.45, 'd']];
  for (const [a0, a1, l] of bajos) {
    const y0 = 0.88, y1 = 2.27;
    vent(a0, a1, y0, y1, ZG, 0xa5a59f, OSC, l);
    const n = 10, s = (a1 - a0) / n;
    reja(a0, a1, y0, y1, ZG, n, 0x51453d, []);
    for (let i = 0; i < n; i++) {
      const fs = i % 2 ? [0.3, 0.72] : [0.16, 0.5, 0.86];
      for (const f of fs) {
        const y = y0 + (y1 - y0) * f;
        caja(a0 + i * s, a0 + (i + 1) * s, y - 0.012, y + 0.012, ZG - 0.08, ZG - 0.05, 'metal', 0x51453d);
      }
    }
  }

  // ---------- Black downpipes at the right edge ----------
  for (const x of [11.42, 11.74]) {
    caja(x, x + 0.13, YS - 0.12, 7.65, -0.13, 0, 'metal', NEGRO);
    caja(x, x + 0.13, YS - 0.12, YS, -0.13, ZG, 'metal', NEGRO);
    caja(x, x + 0.13, 0, YS - 0.05, ZG - 0.13, ZG, 'metal', NEGRO);
    for (const y of [3.6, 5.2, 6.8]) caja(x - 0.03, x + 0.155, y, y + 0.05, -0.145, 0, 'metal', 0x303134);
  }
  // hanging cable and small meter plate
  caja(10.95, 10.97, 4.9, 7.65, -0.025, 0, 'liso', NEGRO);
  caja(10.95, 11.42, 5.35, 5.37, -0.025, 0, 'liso', NEGRO);
  caja(10.98, 11.14, 2.95, 3.04, -0.03, 0, 'metal', 0x858b90);

  // black elbow vent on the blue bay
  caja(1.62, 1.7, 2.98, 3.06, -0.24, -0.03, 'metal', NEGRO);
  caja(1.62, 1.92, 2.98, 3.06, -0.24, -0.16, 'metal', NEGRO);
  caja(1.84, 1.92, 2.98, 3.28, -0.24, -0.16, 'metal', NEGRO);
  caja(1.79, 1.97, 3.25, 3.31, -0.27, -0.13, 'metal', NEGRO);

  // ---------- Roof: ridge parallel to the street ----------
  const ze = -0.35, ye = 7.72, zr = 6.3, yr = 9.3, zb = 12.9;
  inclinado(0, W, ye, ze, yr, zr, 'concreto', TEJA);
  inclinado(0, W, ye, zb, yr, zr, 'concreto', TEJA);
  // gable party walls
  for (const x of [0, W]) {
    const col = x === 0 ? AZUL : CREMA;
    cuad([x, yr, zr], [x, YT, 0], [x, YT, zr], [x, YT, B], 'liso', col);
  }
  // eaves and gutter
  caja(0, W, 7.58, 7.71, -0.28, 0, 'liso', 0x302d2b);
  caja(0, W, 7.58, 7.71, B, 12.84, 'liso', 0x302d2b);
  // corrugated tile rolls, with visible wavy ends at the eave
  const N = 38, paso = W / N, h = 0.09;
  for (let i = 0; i < N; i++) {
    const a = i * paso + 0.04, b = (i + 1) * paso - 0.04, m = (a + b) / 2;
    for (const z of [ze, zb]) {
      cuad([a, ye, z], [m, ye + h, z], [m, yr + h, zr], [a, yr, zr], 'concreto', TEJA2);
      cuad([m, ye + h, z], [b, ye, z], [b, yr, zr], [m, yr + h, zr], 'concreto', TEJA);
      cuad([a, ye, z], [m, ye - 0.02, z], [b, ye, z], [m, ye + h, z], 'concreto', 0x37332f);
    }
  }
  caja(0, W, yr - 0.06, yr + 0.13, zr - 0.13, zr + 0.13, 'concreto', TEJA2);

  // ---------- Satellite dish ----------
  const dx = 10.95, dy = 8.36, dz = -0.2, r = 0.4;
  caja(dx - 0.025, dx + 0.025, 7.6, dy, -0.14, -0.09, 'metal', 0x3a3b3d);
  caja(dx - 0.05, dx + 0.05, dy - 0.05, dy + 0.05, dz, -0.09, 'metal', 0x3a3b3d);
  const K = 12;
  const pt = (k) => {
    const t = k * Math.PI * 2 / K;
    return [dx + r * Math.cos(t), dy + r * Math.sin(t), dz - 0.08 + 0.12 * Math.sin(t)];
  };
  for (let k = 0; k < K; k += 2) {
    cuad([dx, dy, dz], pt(k), pt(k + 1), pt(k + 2), 'metal', 0x4a4c50);
  }
  caja(dx - 0.012, dx + 0.012, dy - 0.012, dy + 0.012, dz - 0.35, dz, 'metal', 0x2c2d2f);
  caja(dx - 0.04, dx + 0.04, dy - 0.04, dy + 0.04, dz - 0.42, dz - 0.34, 'metal', 0x2c2d2f);

  // ---------- TV aerial over the blue bay ----------
  caja(1.18, 1.22, 7.9, 9.9, 1.2, 1.24, 'metal', 0x55575a);
  caja(0.3, 2.5, 9.6, 9.625, 1.205, 1.23, 'metal', 0x6a6c70);
  for (let i = 0; i < 9; i++) {
    const x = 0.36 + i * 0.255, l = 0.22 + i * 0.035;
    caja(x, x + 0.018, 9.605, 9.623, 1.22 - l, 1.22 + l, 'metal', 0x6a6c70);
  }

  // ---------- Back facade (inferred) ----------
  for (const y of [3.5, 6.0]) {
    ventana('fondo', 0.6, 2.2, y, y + 1.3, B, {vidrio: 0x59636a, marco: OSC, nx: 2});
    ventana('fondo', 4.4, 6.6, y, y + 1.3, B, {vidrio: 0x737a7f, marco: OSC, nx: 3});
    ventana('fondo', 8.1, 10.3, y, y + 1.3, B, {vidrio: 0x737a7f, marco: OSC, nx: 3});
  }
  ventana('fondo', 4.4, 6.6, 0.9, 2.2, B, {vidrio: 0x737a7f, marco: OSC, nx: 3});
  ventana('fondo', 8.1, 10.3, 0.9, 2.2, B, {vidrio: 0x737a7f, marco: OSC, nx: 3});
  caja(1.0, 1.95, 0, 2.15, B, B + 0.05, 'metal', OSC);
}

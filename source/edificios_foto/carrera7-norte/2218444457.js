export const medidas = { ancho: 7.0, fondo: 24.8, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcd8, BL2 = 0xc9c9c3, AM = 0xe5a516, NEG = 0x1d1d1f, VID = 0x2a343b, MAR = 0xe9ebea;
  const ROJO = 0x9c1f30, LIMA = 0xb9bd35, H = 9.7, W = 6.88, L = 6.863, ZW = 1.572, G = 3.4;
  const ux = 0.9734, uz = 0.2290;
  // Oblique facade: t along the wall, d outwards
  const F = (t, y, d) => [0.2 + ux * t + uz * d, y, uz * t - ux * d];
  const q = (t0, t1, y0, y1, d, m, c) => cuad(F(t0, y0, d), F(t1, y0, d), F(t1, y1, d), F(t0, y1, d), m, c);
  const ob = (t0, t1, y0, y1, d0, d1, m, c) => {
    q(t0, t1, y0, y1, d1, m, c);
    cuad(F(t0, y0, d0), F(t0, y0, d1), F(t0, y1, d1), F(t0, y1, d0), m, c);
    cuad(F(t1, y0, d1), F(t1, y0, d0), F(t1, y1, d0), F(t1, y1, d1), m, c);
    cuad(F(t0, y1, d1), F(t1, y1, d1), F(t1, y1, d0), F(t0, y1, d0), m, c);
    cuad(F(t0, y0, d0), F(t1, y0, d0), F(t1, y0, d1), F(t0, y0, d1), m, c);
  };
  // Lettering on a small wedge resting on the oblique board
  const txt = (t0, t1, y0, y1, d, s, fondo, tinta) => {
    const a = F(t0, y0, d), b = F(t1, y0, d), p = a[2] - 0.012;
    aviso('frente', a[0], b[0], y0, y1, p, s, {fondo: fondo, tinta: tinta});
    for (const y of [y0, y1]) {
      cuad([a[0], y, p], [b[0], y, p], [b[0], y, b[2]], [a[0], y, a[2]], 'liso', fondo);
    }
    pano('der', p, b[2], y0, y1, b[0], 'liso', fondo);
  };
  const win = (t0, t1, y0, y1, cortes) => {
    q(t0, t1, y0, y1, 0.015, 'vidrio', VID);
    const g = 0.06;
    ob(t0, t1, y0 - 0.03, y0 + g, 0, 0.08, 'metal', MAR);
    ob(t0, t1, y1 - g, y1, 0, 0.06, 'metal', MAR);
    ob(t0, t0 + g, y0, y1, 0, 0.06, 'metal', MAR);
    ob(t1 - g, t1, y0, y1, 0, 0.06, 'metal', MAR);
    for (const c of cortes) {
      const t = t0 + (t1 - t0) * c;
      ob(t - 0.025, t + 0.025, y0, y1, 0, 0.055, 'metal', MAR);
    }
    ob(t0, t1, y0 + 0.34, y0 + 0.39, 0, 0.07, 'metal', MAR);
    const n = Math.max(3, Math.round((t1 - t0) / 0.22));
    for (let i = 1; i < n; i++) {
      const t = t0 + (t1 - t0) * i / n;
      ob(t - 0.015, t + 0.015, y0, y0 + 0.36, 0, 0.06, 'metal', MAR);
    }
  };

  // ---------- Massing ----------
  caja(0.2, W, 0, H, ZW, 19.6, 'concreto', BL);
  caja(2.2, W, 0, H, 19.6, 21.0, 'concreto', BL);
  caja(0.05, W, 0, H, 21.0, 24.4, 'concreto', BL);
  // front wedge
  q(0, L, G, H, 0, 'liso', BL);
  pano('izq', 0, ZW, G, H, 0.2, 'concreto', BL);
  pano('izq', 0, ZW, 0, G, 0.2, 'concreto', BL2);
  for (const y of [G, H]) {
    cuad([0.2, y, 0], [W, y, ZW], [3.5, y, ZW], [0.2, y, ZW], 'concreto', BL2);
  }

  // ---------- Ground floor ----------
  ob(0, 0.75, 0, G, -0.36, 0, 'liso', AM);
  ob(2.9, 3.4, 0, G, -0.36, 0, 'liso', AM);
  ob(5.0, 5.45, 0, G, -0.36, 0, 'liso', AM);
  ob(0.75, 2.9, 2.72, G, -0.36, 0, 'liso', AM);
  ob(3.4, 5.0, 2.72, G, -0.36, 0, 'liso', AM);
  for (const [a, b] of [[0, 0.75], [2.9, 3.4], [5.0, 5.45]]) {
    ob(a, b, 0, 0.75, 0, 0.025, 'liso', NEG);
  }
  ob(0.2, 0.75, 0.75, 0.95, 0, 0.12, 'liso', 0xc88d12);
  for (const [a, b, n] of [[0.75, 2.9, 3], [3.4, 5.0, 2]]) {
    q(a, b, 0, 2.72, -0.33, 'vidrio', 0x1b2024);
    ob(a, b, 2.6, 2.72, -0.33, -0.04, 'metal', 0x37393b);
    ob(a, b, 0, 0.1, -0.34, -0.02, 'concreto', 0x85837d);
    for (let i = 0; i <= n; i++) {
      const t = a + 0.03 + (b - a - 0.06) * i / n;
      ob(t - 0.03, t + 0.03, 0, 2.65, -0.33, -0.26, 'metal', 0x44474a);
    }
  }
  ob(3.5, 4.15, 0.1, 2.1, -0.33, -0.2, 'liso', 0x7e1d22);
  ob(3.57, 4.08, 0.5, 1.8, -0.2, -0.18, 'vidrio', 0x15181b);
  txt(1.05, 2.45, 2.92, 3.28, 0.01, 'BOMBILLOS', AM, NEG);
  txt(3.6, 4.9, 2.92, 3.28, 0.01, 'PLUMILLAS', AM, NEG);
  txt(2.93, 3.35, 2.85, 3.25, 0.01, 'OFICINA', 0xe8d9a0, 0xa02860);
  // narrow entrance at the right end
  ob(5.45, 5.65, 0, G, -0.1, 0, 'liso', BL);
  ob(6.45, L, 0, G, -0.05, 0, 'liso', BL);
  ob(5.65, 6.45, 2.45, G, -0.1, 0, 'liso', BL);
  q(5.65, 6.45, 0, 2.45, -0.07, 'vidrio', 0x30383c);
  ob(6.02, 6.08, 0, 2.45, -0.08, -0.02, 'metal', 0xbfc3c4);
  ob(5.65, 6.45, 1.0, 1.06, -0.08, -0.02, 'metal', 0xbfc3c4);
  txt(5.6, 6.4, 2.85, 3.3, 0.02, 'BATERÍAS', ROJO, 0xf2e6dc);

  // ---------- Front windows ----------
  for (const [y0, y1] of [[4.6, 6.05], [7.25, 8.65]]) {
    win(0.5, 1.5, y0, y1, [0.42]);
    win(2.6, 4.5, y0, y1, [0.2, 0.5, 0.8]);
    win(5.55, 6.4, y0, y1, [0.45]);
  }
  // open casement on the second floor
  cuad(F(4.5, 5.0, 0.03), F(4.88, 5.0, 0.28), F(4.88, 6.02, 0.28), F(4.5, 6.02, 0.03), 'vidrio', 0x8fa9b5);
  ob(4.86, 4.9, 4.98, 6.04, 0.25, 0.29, 'metal', MAR);
  cuad(F(4.5, 4.97, 0.03), F(4.88, 4.97, 0.28), F(4.88, 5.02, 0.28), F(4.5, 5.02, 0.03), 'metal', MAR);

  // ---------- Lime battery sign ----------
  ob(0, 5.55, G, 4.62, 0, 0.26, 'metal', 0x8f9333);
  q(0.04, 5.51, G + 0.04, 4.58, 0.27, 'liso', LIMA);
  ob(0.25, 2.8, 3.92, 4.4, 0.26, 0.285, 'liso', NEG);
  for (let i = 0; i < 3; i++) {
    const t = 0.35 + i * 0.78;
    ob(t, t + 0.68, 3.97, 4.22, 0.28, 0.3, 'liso', 0xd5dcd8);
    ob(t, t + 0.68, 4.22, 4.31, 0.28, 0.305, 'liso', i === 0 ? 0x6b8f94 : 0x4fa045);
  }
  ob(2.3, 2.76, 3.9, 4.36, 0.28, 0.31, 'liso', 0x8c8445);
  txt(0.2, 0.75, 3.52, 3.84, 0.28, 'TAB', LIMA, 0x2467a8);
  txt(1.55, 2.05, 3.52, 3.76, 0.28, 'ABB', LIMA, 0x2467a8);
  txt(2.15, 2.85, 3.5, 3.8, 0.28, 'POTENCIA Y TECNOLOGÍA', LIMA, 0x2d3320);
  txt(2.95, 4.25, 3.86, 4.42, 0.28, 'BATERÍAS', LIMA, NEG);
  txt(4.3, 5.42, 3.86, 4.42, 0.28, 'C. CANO', LIMA, NEG);
  txt(3.5, 4.9, 3.5, 3.76, 0.28, '313 376 8342', LIMA, 0xf4f4e6);

  // ---------- Red restaurant sign ----------
  const flor = (t, y, r) => {
    const cs = [0xe3b52a, 0x2f79b5, 0xc93a34, 0x4e9a45];
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a), k = r * 0.2;
      cuad(F(t, y, 0.125), F(t + c * r * 0.55 - s * k, y + s * r * 0.55 + c * k, 0.125),
        F(t + c * r, y + s * r, 0.125), F(t + c * r * 0.55 + s * k, y + s * r * 0.55 - c * k, 0.125), 'liso', cs[i % 4]);
    }
  };
  ob(1.55, 5.7, 6.08, 7.22, 0, 0.1, 'liso', ROJO);
  q(1.55, 2.12, 6.08, 7.22, 0.11, 'liso', NEG);
  q(5.2, 5.7, 6.08, 7.22, 0.11, 'liso', NEG);
  flor(1.835, 6.86, 0.27);
  flor(1.835, 6.36, 0.25);
  flor(5.45, 6.65, 0.24);
  txt(2.25, 3.65, 6.62, 7.08, 0.11, 'Amchoor &', ROJO, 0xf1dfc8);
  txt(3.7, 5.1, 6.62, 7.08, 0.11, 'Cilantro', ROJO, 0xf1dfc8);
  txt(3.45, 5.05, 6.4, 6.6, 0.11, 'RESTAURANTE COLOMBO-HINDÚ', ROJO, 0xffffff);
  txt(2.6, 4.7, 6.13, 6.36, 0.11, '627 0824 - 311 562 2840', ROJO, 0xffffff);

  // ---------- Top sign ----------
  ob(0.95, 6.3, 8.8, 9.98, 0, 0.12, 'liso', NEG);
  q(0.95, 6.3, 9.45, 9.98, 0.13, 'liso', 0xd2b52c);
  cuad(F(0.95, 9.2, 0.13), F(2.2, 9.2, 0.13), F(2.6, 9.46, 0.13), F(0.95, 9.46, 0.13), 'liso', 0xd2b52c);
  txt(2.35, 3.45, 9.53, 9.88, 0.135, 'ASESORÍAS', 0xd2b52c, 0xa83324);
  txt(3.5, 4.6, 9.53, 9.88, 0.135, 'TRÁNSITO Y', 0xd2b52c, 0xa83324);
  txt(4.65, 5.75, 9.53, 9.88, 0.135, 'TRANSPORTE', 0xd2b52c, 0xa83324);
  txt(1.1, 1.8, 8.88, 9.14, 0.13, '3208610048', NEG, 0xffffff);
  txt(1.9, 2.55, 8.88, 9.14, 0.13, '3213330643', NEG, 0xffffff);
  cuad(F(1.15, 9.42, 0.14), F(1.45, 9.24, 0.14), F(1.75, 9.42, 0.14), F(1.45, 9.6, 0.14), 'liso', 0x2b2a22);
  cuad(F(1.95, 9.5, 0.14), F(2.15, 9.28, 0.14), F(2.35, 9.5, 0.14), F(2.15, 9.72, 0.14), 'liso', 0xf0cf35);
  for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) {
    const t = 2.85 + k * 1.4, y = 9.33 - i * 0.1;
    q(t, t + 0.75 - (i % 2) * 0.15, y, y + 0.035, 0.14, 'liso', 0xdedbd0);
    q(t - 0.09, t - 0.04, y, y + 0.04, 0.14, 'liso', 0xe0bd2c);
  }
  cuad(F(3.72, 8.9, 0.14), F(4.02, 8.9, 0.14), F(3.9, 9.38, 0.14), F(3.84, 9.38, 0.14), 'liso', 0xd8d6cc);
  for (const t of [5.55, 6.0]) {
    cuad(F(t - 0.17, 9.15, 0.14), F(t, 8.96, 0.14), F(t + 0.17, 9.15, 0.14), F(t, 9.34, 0.14), 'liso', 0xe4e2d8);
  }

  // Rusty tube and security camera by the left corner
  const tubo = 0xa5573a;
  cuad(F(0.25, 9.0, 0), F(0.35, 8.94, 0), F(0.93, 9.55, 0.4), F(0.85, 9.63, 0.4), 'metal', tubo);
  cuad(F(0.3, 8.97, 0), F(0.3, 9.07, 0), F(0.89, 9.65, 0.33), F(0.89, 9.55, 0.45), 'metal', tubo);
  ob(0.18, 0.42, 8.88, 9.1, 0, 0.05, 'concreto', 0x9a7a66);
  ob(0.08, 0.14, 6.2, 6.3, 0, 0.3, 'metal', 0xd8d8d5);
  ob(0.04, 0.2, 6.25, 6.37, 0.12, 0.4, 'metal', 0xeeeeec);

  // ---------- Right side ----------
  const vder = (z0, z1, y0, y1, nx, col) => {
    ventana('der', z0, z1, y0, y1, W, {vidrio: col, marco: MAR, nx: nx, ny: 1});
    caja(W, W + 0.07, y0 + 0.34, y0 + 0.39, z0, z1, 'metal', MAR);
    const n = Math.round((z1 - z0) / 0.24);
    for (let i = 1; i < n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      caja(W, W + 0.06, y0, y0 + 0.36, z - 0.015, z + 0.015, 'metal', MAR);
    }
  };
  vder(3.0, 6.1, 7.35, 8.8, 4, 0x71883c);
  aviso('der', 3.8, 5.3, 8.0, 8.5, W + 0.065, 'ASESORÍAS', {fondo: 0xb5b838, tinta: 0x2c6b3a});
  vder(8.5, 11.0, 7.35, 8.75, 4, VID);
  vder(13.6, 16.1, 7.35, 8.75, 4, VID);
  vder(19.0, 21.5, 7.35, 8.75, 4, VID);
  vder(3.4, 5.4, 4.5, 5.9, 3, VID);
  vder(7.9, 9.6, 4.5, 5.9, 3, VID);
  vder(13.6, 15.6, 4.5, 5.9, 3, VID);
  vder(19.0, 21.0, 4.5, 5.9, 3, VID);
  // red sign
  caja(W, 6.97, 5.93, 7.25, 1.85, 6.85, 'liso', ROJO);
  pano('der', 1.85, 2.75, 5.93, 7.25, 6.975, 'liso', NEG);
  pano('der', 6.25, 6.85, 5.93, 7.25, 6.975, 'liso', NEG);
  const florD = (z, y, r) => {
    const cs = [0xe3b52a, 0x2f79b5, 0xc93a34, 0x4e9a45];
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a), k = r * 0.2, X = 6.985;
      cuad([X, y, z], [X, y + s * r * 0.55 + c * k, z + c * r * 0.55 - s * k],
        [X, y + s * r, z + c * r], [X, y + s * r * 0.55 - c * k, z + c * r * 0.55 + s * k], 'liso', cs[i % 4]);
    }
  };
  florD(2.2, 6.85, 0.33);
  florD(2.4, 6.3, 0.32);
  florD(6.55, 6.6, 0.28);
  aviso('der', 2.85, 6.15, 6.5, 7.15, 6.98, 'Amchoor & Cilantro', {fondo: ROJO, tinta: 0xf1dfc8});
  aviso('der', 3.1, 5.9, 6.05, 6.4, 6.98, '627 0824 - 311 562 2840', {fondo: ROJO, tinta: 0xffffff});
  // orange sign
  caja(W, 6.97, 3.2, 4.25, 1.7, 4.3, 'liso', 0xe09a2c);
  ob(6.62, 6.8, 3.45, 4.2, 0, 0.05, 'liso', 0xe09a2c);
  pano('der', 1.85, 2.65, 3.4, 4.0, 6.975, 'liso', NEG);
  pano('der', 2.0, 2.5, 3.5, 3.75, 6.98, 'liso', 0xd9a63a);
  aviso('der', 2.72, 4.22, 3.78, 4.18, 6.98, 'BATERÍAS', {fondo: 0xe09a2c, tinta: NEG});
  aviso('der', 2.8, 4.15, 3.28, 3.7, 6.98, 'SERVICIO A DOMICILIO', {fondo: 0xe09a2c, tinta: 0x3a2412});
  // ground level posters, banner and doors
  pano('der', 1.75, 2.5, 1.0, 2.95, W + 0.02, 'liso', 0x9b2a35);
  aviso('der', 1.8, 2.45, 2.3, 2.85, W + 0.03, 'BATERÍAS', {fondo: ROJO, tinta: 0xffffff});
  caja(W, W + 0.05, 0, 2.3, 2.9, 3.85, 'metal', 0xb9bcba);
  pano('der', 2.98, 3.77, 0.1, 2.2, W + 0.055, 'metal', 0xd0d2cf);
  pano('der', 4.0, 4.7, 1.3, 2.7, W + 0.02, 'liso', 0xbfc4bd);
  caja(W, W + 0.04, 1.55, 3.3, 5.0, 10.2, 'liso', 0xe4e5e4);
  aviso('der', 6.9, 10.0, 2.55, 3.2, W + 0.05, 'CAR SEGURIDAD', {fondo: 0xe4e5e4, tinta: 0x26375c});
  cuad([W + 0.05, 1.6, 5.1], [W + 0.05, 1.6, 7.6], [W + 0.05, 2.0, 7.0], [W + 0.05, 2.3, 5.1], 'liso', 0xb3282d);
  for (let i = 0; i < 6; i++) {
    pano('der', 5.4 + i * 0.7, 5.8 + i * 0.7, 2.12, 2.42, W + 0.05, 'liso', 0x34373b);
  }
  caja(W, W + 0.06, 0, 2.35, 10.6, 11.6, 'metal', 0xd9dbd8);
  vder(14.0, 15.8, 1.2, 2.6, 3, VID);
  caja(W, W + 0.05, 0, 2.3, 18.8, 19.8, 'metal', 0x8b8f90);

  // ---------- Left party wall: weathered patches ----------
  pano('izq', 0.25, 4.6, 3.6, 6.4, 0.185, 'concreto', 0x9eaaa2);
  for (let i = 1; i < 5; i++) {
    pano('izq', 0.25 + i * 0.87, 0.28 + i * 0.87, 3.6, 6.4, 0.18, 'concreto', 0x89958d);
  }
  pano('izq', 0.02, 19.5, 9.25, 9.7, 0.185, 'concreto', 0xa29c92);
  for (let i = 0; i < 7; i++) {
    const z = 0.9 + i * 2.6;
    pano('izq', z, z + 0.7, 8.5 - (i % 3) * 0.3, 9.3, 0.185, 'concreto', 0xb7b3aa);
  }

  // ---------- Back ----------
  for (const [y0, y1] of [[1.2, 2.5], [4.5, 5.9], [7.3, 8.7]]) {
    ventana('fondo', 0.9, 2.5, y0, y1, 24.4, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 4.3, 5.9, y0, y1, 24.4, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }
  ventana('izq', 19.95, 20.65, 4.6, 5.8, 2.2, {vidrio: VID, marco: MAR});
  ventana('izq', 19.95, 20.65, 7.3, 8.5, 2.2, {vidrio: VID, marco: MAR});

  // ---------- Roof ----------
  const TJ = 0x8d6a5c, xm = 3.54, yr = 10.32;
  cuad([0.2, H, ZW], [xm, yr, ZW], [xm, yr, 19.6], [0.2, H, 19.6], 'metal', TJ);
  cuad([W, H, ZW], [xm, yr, ZW], [xm, yr, 19.6], [W, H, 19.6], 'metal', TJ);
  for (const z of [ZW, 19.6]) {
    cuad([0.2, H, z], [xm, H, z], [W, H, z], [xm, yr, z], 'liso', BL);
  }
  caja(xm - 0.12, xm + 0.12, yr - 0.06, yr + 0.05, ZW, 19.6, 'metal', 0x7a5a4e);
  caja(W - 0.12, 6.96, H - 0.06, H + 0.1, ZW, 24.4, 'metal', 0x8a4a40);
  caja(0.2, 0.34, H - 0.02, H + 0.1, 0.05, 19.6, 'concreto', 0x8d877d);
  ob(0, L - 0.1, H - 0.02, H + 0.08, -0.12, 0, 'concreto', BL2);
  techo(0.05, W, 21.0, 24.4, H + 0.01, 'concreto', 0x8c8a84);
  caja(0.05, W, H, H + 0.25, 24.25, 24.4, 'concreto', BL2);
  caja(0.05, 0.2, H, H + 0.25, 21.0, 24.4, 'concreto', BL2);
}

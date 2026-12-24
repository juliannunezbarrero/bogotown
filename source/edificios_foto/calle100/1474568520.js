export const medidas = { ancho: 15.3, fondo: 31.5, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5b45, BR2 = 0x8a4e3b, W = 0xdcdbd5, G = 0x2b3033, M = 0x3a3632, R = 0x8b8a85;
  const F = 2.6, P = 2.75, N = 6, T = 19.2, H = 19.9;
  const win = { vidrio: G, marco: M, grosor: 0.05, saliente: 0.05 };
  const w = (nx, ny) => ({ ...win, nx: nx, ny: ny || 1 });

  // ---------- main volumes ----------
  caja(0.35, 12.2, 0, T, 1.9, 27.2, 'ladrillo', BR);
  caja(1.2, 8.4, 0, T, 27.2, 31.4, 'ladrillo', BR);
  techo(0.35, 12.2, 1.9, 27.2, T + 0.02, 'concreto', R);
  techo(1.2, 8.4, 27.2, 31.4, T + 0.02, 'concreto', R);

  // brick pier on the right of the front
  caja(9.9, 12.2, 0, H, 0, 1.9, 'ladrillo', BR);
  // glazed bay on the left of the front
  caja(1.2, 6.2, 0, T, 0.3, 1.9, 'liso', 0x5a4a42);
  techo(1.2, 6.2, 0.3, 1.9, T + 0.02, 'concreto', R);

  // oblique blank brick corner
  cuad([0, 0, 1.9], [1.2, 0, 0], [1.2, H, 0], [0, H, 1.9], 'ladrillo', BR);
  cuad([0, H, 1.9], [1.2, H, 0], [1.2, H, 1.9], [0.6, H, 1.9], 'concreto', R);
  cuad([1.2, 0, 0], [1.2, 0, 1.9], [1.2, H, 1.9], [1.2, H, 0], 'ladrillo', BR);
  cuad([0, T, 1.9], [1.2, T, 1.9], [1.2, H, 1.9], [0, H, 1.9], 'ladrillo', BR);

  // ---------- front: white bands, glazing and balconies ----------
  for (let k = 0; k <= N; k++) {
    const y = F + k * P;
    const top = k === N ? H : y + 0.7;
    caja(1.2, 10.0, y - 0.3, top, -0.5, 0.3, 'liso', W);
    caja(6.2, 9.9, y - 0.25, y, 0.3, 1.9, 'liso', 0xc4c2bb);
    if (k < N) {
      const y0 = y + 0.7, y1 = y + P - 0.3;
      ventana('frente', 1.22, 6.2, y0, y1, 0.3, w(4));
      ventana('frente', 6.25, 9.88, y + 0.05, y + P - 0.27, 1.9, w(3));
      pano('der', 0.35, 1.88, y + 0.05, y + P - 0.27, 6.22, 'vidrio', G);
      baranda('frente', 6.2, 9.9, y0, -0.1, { alto: 0.42, color: 0x33302d, cada: 0.3 });
    }
  }
  // coping of the front parapet
  caja(1.2, 10.0, H, H + 0.07, -0.55, 0.3, 'liso', 0xc9c8c2);

  // front ground floor
  caja(1.2, 6.2, 0, F - 0.3, 0.18, 0.3, 'ladrillo', BR2);
  ventana('frente', 1.7, 3.5, 0.8, 2.1, 0.18, w(2));
  ventana('frente', 3.9, 5.7, 0.8, 2.1, 0.18, w(2));
  ventana('frente', 6.6, 8.2, 0.05, 2.2, 1.9, w(2));
  ventana('frente', 8.5, 9.6, 0.8, 2.1, 1.9, w(1));

  // ---------- left side: brick piers, white bands, strip windows ----------
  const piers = [[1.9, 2.3], [4.8, 6.6], [12.7, 14.4], [17.4, 19.5], [26.8, 27.2]];
  for (const p of piers) caja(0, 0.35, 0, H, p[0], p[1], 'ladrillo', BR);
  const bays = [[2.3, 4.8, 2], [6.6, 12.7, 4], [14.4, 17.4, 2], [19.5, 26.8, 5]];
  bays.forEach((b, i) => {
    for (let k = 0; k <= N; k++) {
      const y = F + k * P;
      caja(0.06, 0.35, y - 0.35, k === N ? H : y + 0.85, b[0], b[1], 'liso', W);
      if (k < N) ventana('izq', b[0], b[1], y + 0.85, y + P - 0.35, 0.35, w(b[2]));
    }
    if (i === 2) {
      // entrance under a white canopy band
      ventana('izq', 14.8, 17.0, 0.05, 2.2, 0.35, w(3));
      caja(0, 0.35, 2.2, 2.45, 14.4, 17.4, 'liso', 0xebeae5);
    } else {
      caja(0.14, 0.35, 0, F - 0.35, b[0], b[1], 'ladrillo', BR2);
      ventana('izq', b[0] + 0.4, b[1] - 0.4, 0.9, 2.05, 0.14, w(b[2]));
    }
  });

  // ---------- right side ----------
  const X = 12.2;
  // narrow white slot by the front corner
  for (let k = 0; k < N; k++) {
    const y = F + k * P;
    caja(X, X + 0.05, y + 0.3, y + 1.9, 0.75, 1.0, 'liso', W);
  }
  // window columns with white spandrels
  const cols = [[1.6, 3.4], [7.8, 9.5], [13.1, 14.9], [19.0, 20.6], [25.1, 26.6]];
  for (const c of cols) {
    for (let k = 0; k <= N; k++) {
      const y = F + k * P;
      if (c[0] > 7 && k < 1) continue;
      caja(X, X + 0.09, y - 0.4, k === N ? H : y + 0.8, c[0], c[1], 'liso', W);
      if (k < N) ventana('der', c[0], c[1], y + 0.8, y + P - 0.4, X, w(2));
    }
  }
  // small horizontal windows in the brick
  const slots = [[4.2, 6.5], [15.7, 18.0], [21.8, 24.0]];
  for (const s of slots) {
    for (let k = 0; k < N; k++) {
      if (s[0] > 7 && k < 1) continue;
      const y = F + k * P;
      ventana('der', s[0], s[1], y + 1.25, y + 1.95, X, w(3));
      caja(X, X + 0.08, y + 1.12, y + 1.24, s[0] - 0.05, s[1] + 0.05, 'ladrillo', BR2);
    }
  }
  // tiny bathroom windows
  for (let k = 1; k < N; k++) {
    const y = F + k * P;
    ventana('der', 10.7, 11.3, y + 1.2, y + 1.9, X, w(1));
  }
  ventana('der', 1.7, 3.3, 0.8, 2.0, X, w(2));
  ventana('der', 4.2, 6.5, 1.3, 2.0, X, w(3));

  // ---------- parapets ----------
  caja(11.95, 12.2, T, H, 1.9, 27.2, 'ladrillo', BR);
  caja(X, X + 0.07, H - 1.0, H, 14.9, 19.0, 'liso', W);
  caja(8.4, 12.2, T, H, 26.95, 27.2, 'ladrillo', BR);
  caja(0.35, 1.2, T, H, 26.95, 27.2, 'ladrillo', BR);
  caja(1.2, 1.45, T, H, 27.2, 31.4, 'ladrillo', BR);
  caja(8.15, 8.4, T, H, 27.2, 31.4, 'ladrillo', BR);
  caja(1.45, 8.15, T, H, 31.15, 31.4, 'ladrillo', BR);

  // ---------- back ----------
  for (let k = 0; k < N; k++) {
    const y = F + k * P;
    ventana('fondo', 1.9, 4.4, y + 0.85, y + 2.3, 31.4, w(3));
    ventana('fondo', 5.2, 7.7, y + 0.85, y + 2.3, 31.4, w(3));
    ventana('fondo', 9.2, 11.4, y + 0.85, y + 2.3, 27.2, w(2));
    ventana('der', 28.3, 30.3, y + 0.95, y + 2.2, 8.4, w(2));
  }
  ventana('fondo', 2.2, 3.3, 0.05, 2.2, 31.4, w(1));
  ventana('fondo', 5.2, 7.7, 0.9, 2.1, 31.4, w(3));

  // ---------- stair / lift tower on the roof ----------
  const TT = 24.0;
  caja(7.3, 12.2, T, TT, 7.4, 12.6, 'ladrillo', BR);
  caja(7.25, 12.25, TT, TT + 0.12, 7.35, 12.65, 'concreto', 0xa89a8c);
  // white arched window on its right face
  const zc = 8.65, r = 0.8, ya = 22.4;
  caja(X, X + 0.06, H, ya, zc - r, zc + r, 'liso', W);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * i / 4, m = Math.PI * (i + 0.5) / 4, b = Math.PI * (i + 1) / 4;
    const q = (t, s, d) => [X + d, ya + s * Math.sin(t), zc + s * Math.cos(t)];
    cuad([X + 0.06, ya, zc], q(a, r, 0.06), q(m, r, 0.06), q(b, r, 0.06), 'liso', W);
    cuad([X + 0.08, ya, zc], q(a, 0.5, 0.08), q(m, 0.5, 0.08), q(b, 0.5, 0.08), 'vidrio', G);
  }
  pano('der', zc - 0.5, zc + 0.5, 20.6, ya, X + 0.08, 'vidrio', G);
  ventana('izq', 9.2, 10.2, T + 0.05, T + 2.1, 7.3, w(1));

  // antenna
  caja(8.6, 8.66, TT, 25.5, 7.9, 7.96, 'metal', 0x77787a);
  caja(7.7, 9.6, 25.3, 25.34, 7.91, 7.95, 'metal', 0x77787a);
  for (let i = 0; i < 6; i++) {
    const x = 7.75 + i * 0.35;
    caja(x, x + 0.03, 25.3, 25.33, 7.6, 8.26, 'metal', 0x77787a);
  }

  // ---------- brick chimneys with corbelled, slotted tops ----------
  const chimney = (x0, x1, z0, z1, top) => {
    caja(x0, x1, T, top - 0.85, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.12, x1 + 0.12, top - 0.85, top - 0.6, z0 - 0.12, z1 + 0.12, 'ladrillo', BR2);
    caja(x0 + 0.12, x1 - 0.12, top - 0.6, top - 0.2, z0 + 0.12, z1 - 0.12, 'liso', 0x3a2a24);
    for (let i = 0; i < 4; i++) {
      const z = z0 + i * (z1 - z0 - 0.2) / 3;
      caja(x0, x0 + 0.2, top - 0.6, top - 0.2, z, z + 0.2, 'ladrillo', BR);
      caja(x1 - 0.2, x1, top - 0.6, top - 0.2, z, z + 0.2, 'ladrillo', BR);
    }
    const xm = (x0 + x1) / 2;
    caja(xm - 0.1, xm + 0.1, top - 0.6, top - 0.2, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.1, x1 + 0.1, top - 0.2, top, z0 - 0.1, z1 + 0.1, 'ladrillo', BR2);
  };
  chimney(6.4, 7.6, 4.6, 6.4, 22.3);
  chimney(1.6, 2.6, 23.6, 25.2, 21.4);

  // ---------- low brick annex on the right ----------
  const A = 5.0;
  caja(12.2, 15.3, 0, A, 7.2, 26.0, 'ladrillo', BR2);
  caja(12.3, 15.3, A, A + 0.12, 7.2, 7.5, 'concreto', 0xa89a8c);
  caja(15.0, 15.3, A, A + 0.12, 7.5, 26.0, 'concreto', 0xa89a8c);
  techo(12.3, 15.0, 7.5, 26.0, A + 0.02, 'concreto', R);
  caja(14.75, 15.3, 0, 2.6, 26.0, 31.5, 'ladrillo', BR2);
  // vehicle gate
  caja(12.6, 15.0, 0, 2.4, 7.14, 7.2, 'metal', 0x4a4643);
  for (let i = 1; i < 6; i++) {
    caja(12.6, 15.0, i * 0.4, i * 0.4 + 0.04, 7.1, 7.14, 'metal', 0x6a6562);
  }
  ventana('frente', 12.9, 14.7, 3.2, 4.2, 7.2, w(2));
}

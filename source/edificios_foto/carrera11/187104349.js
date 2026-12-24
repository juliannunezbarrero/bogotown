export const medidas = { ancho: 32, fondo: 17.7, alto: 32.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8664c, BR2 = 0x9c5840, PI = 0xd6c39c, OR = 0xa9482c, NE = 0x1d1f21;
  const VI = 0x8fa3b0, VO = 0x3a454c, GR = 0x8d8a84;
  const F = 0.1, P = -1.0, G = 6.3, H = 3.0, T = G + 6 * H; // T = 24.3
  const L = 0.6, U = 0.1, R = 24.8;

  // ---------- helpers ----------
  const win = (cara, c, w, y0, p) => {
    const a0 = c - w / 2, a1 = c + w / 2, y1 = y0 + 1.6;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VI, marco: NE, grosor: 0.07, saliente: 0.06 });
    if (cara === 'frente') caja(a0, a1, y0 + 0.27, y0 + 0.33, p - 0.06, p, 'metal', NE);
    if (cara === 'der') caja(p, p + 0.06, y0 + 0.27, y0 + 0.33, a0, a1, 'metal', NE);
  };
  const soffit = (x0, x1, z0, z1, y) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', OR);
  const oval = (cx, cy, rx, ry, z, col) => {
    const n = 20;
    for (let i = 0; i < n; i += 2) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, c = (i + 2) * 2 * Math.PI / n;
      cuad([cx, cy, z],
        [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
        [cx + rx * Math.cos(c), cy + ry * Math.sin(c), z], 'liso', col);
    }
  };
  const serta = (cx, cy, rx, ry, aro, fondo) => {
    caja(cx - rx * 0.6, cx + rx * 0.6, cy - ry * 0.6, cy + ry * 0.6, F - 0.08, F, 'liso', aro);
    oval(cx, cy, rx, ry, F - 0.09, aro);
    oval(cx, cy, rx * 0.85, ry * 0.83, F - 0.11, fondo);
    aviso('frente', cx - rx * 0.66, cx + rx * 0.66, cy - ry * 0.42, cy + ry * 0.42, F - 0.13, 'Serta',
      { fondo: fondo, tinta: 0xffffff });
  };

  // ---------- core volumes ----------
  // double-height base, front skin is added separately so the portal is really recessed
  caja(1, R, 0, G, 1.2, 13.1, 'ladrillo', BR);
  caja(L, 1, 0, G, 1.2, 5.1, 'ladrillo', BR);
  caja(L, 1, 0, G, 6.6, 13.1, 'ladrillo', BR);
  // storeys 3-4
  caja(1, R, G, 12.3, F, 13.1, 'ladrillo', BR);
  caja(L, 1, G, 12.3, F, 5.1, 'ladrillo', BR);
  caja(L, 1, G, 12.3, 6.6, 13.1, 'ladrillo', BR);
  // storeys 5-8
  caja(1, R, 12.3, T, F, 13.1, 'ladrillo', BR);
  caja(U, 1, 12.3, 18.3, F, 5.1, 'concreto', PI);
  caja(U, 1, 12.3, 18.3, 6.6, 13.1, 'concreto', PI);
  caja(U, 1, 18.3, T, F, 5.1, 'ladrillo', BR);
  caja(U, 1, 18.3, T, 6.6, 13.1, 'ladrillo', BR);
  // rear wing
  caja(9.6, R, 0, T, 13.1, 17.4, 'ladrillo', BR);
  // soffit of the left overhang at storey 5
  soffit(U, L, F, 5.1, 12.29);
  soffit(U, L, 6.6, 13.1, 12.29);

  // ---------- base: front skin ----------
  const seg = (x0, x1, mat, col) => caja(x0, x1, 0, G, F, 1.2, mat, col);
  seg(L, 3.7, 'ladrillo', BR2);
  seg(3.7, 8.5, 'concreto', PI);
  seg(8.5, 9.7, 'ladrillo', BR2);
  seg(9.7, 10.5, 'concreto', PI);
  seg(14.6, 15.4, 'concreto', PI);
  caja(10.5, 14.6, 5.5, G, F, 1.2, 'concreto', PI);
  cuad([10.5, 5.49, F], [14.6, 5.49, F], [14.6, 5.49, 1.2], [10.5, 5.49, 1.2], 'concreto', PI);
  seg(15.4, 16.5, 'ladrillo', BR2);
  seg(16.5, 21.3, 'concreto', PI);
  seg(21.3, R, 'ladrillo', BR2);
  // light stone courses on the brick piers
  [[L, 3.7], [8.5, 9.7], [15.4, 16.5], [21.3, R]].forEach(s => {
    caja(s[0], s[1], 1.0, 1.12, F - 0.02, F, 'liso', 0xd9c3a4);
    caja(s[0], s[1], 1.5, 1.62, F - 0.02, F, 'liso', 0xd9c3a4);
  });
  pano('izq', F, 5.1, 1.0, 1.12, L - 0.01, 'liso', 0xd9c3a4);
  pano('izq', F, 5.1, 1.5, 1.62, L - 0.01, 'liso', 0xd9c3a4);

  // left shop
  ventana('frente', 3.78, 8.42, 4.35, 6.2, F, { vidrio: VI, marco: NE, nx: 3 });
  caja(3.78, 8.42, 4.6, 4.67, F - 0.06, F, 'metal', NE);
  ventana('frente', 4.5, 7.8, 0.03, 2.75, F, { vidrio: VO, marco: NE, nx: 3 });
  caja(6.9, 6.94, 0.9, 1.6, F - 0.1, F, 'metal', 0xd0d0d0);
  aviso('frente', 4.6, 6.6, 0.1, 0.55, F - 0.08, 'Oasis de confort.', { fondo: 0x2e5a86, tinta: 0xffffff });
  aviso('frente', 5.2, 5.95, 1.8, 2.2, F - 0.08, 'Serta', { fondo: 0x1d2a55, tinta: 0xf2d04a });
  serta(6.2, 3.55, 0.66, 0.52, 0xe2d0a4, 0xb7a27c);
  serta(2.1, 4.9, 0.82, 0.68, 0xdcae3e, 0x9a8264);
  // address
  aviso('frente', 8.62, 9.58, 3.0, 3.25, F - 0.02, 'CRA 11', { fondo: BR2, tinta: 0x1a1512 });
  aviso('frente', 8.62, 9.58, 2.72, 2.97, F - 0.02, 'N° 93.92', { fondo: BR2, tinta: 0x1a1512 });
  caja(8.9, 9.3, 0.62, 0.82, F - 0.04, F, 'metal', 0x4a4038);

  // recessed entrance portal
  ventana('frente', 10.5, 14.6, 0.03, 2.8, 1.2, { vidrio: 0x232a2e, marco: NE, nx: 4 });
  pano('frente', 10.55, 14.55, 2.8, 4.2, 1.16, 'liso', 0x9aa3a6);
  ventana('frente', 10.5, 14.6, 4.2, 5.48, 1.2, { vidrio: 0x5d6b70, marco: 0x4a4f50, nx: 4 });
  [11.52, 12.55, 13.58].forEach(x => caja(x - 0.02, x + 0.02, 2.8, 4.2, 1.12, 1.2, 'metal', 0x5b6062));
  [12.4, 12.7].forEach(x => caja(x - 0.02, x + 0.02, 0.8, 1.8, 1.08, 1.2, 'metal', 0xc8c8c8));
  caja(14.56, 14.6, 1.3, 1.6, 0.55, 0.7, 'metal', NE);

  // right stone bay with high window
  ventana('frente', 16.58, 21.22, 4.35, 6.2, F, { vidrio: VI, marco: NE, nx: 3 });
  caja(16.58, 21.22, 4.6, 4.67, F - 0.06, F, 'metal', NE);

  // ---------- projecting front body ----------
  const A = 5.6, B = 19.2, X0 = 2.0, X1 = 22.8;
  caja(X0, X1, G, 9.3, P, F, 'ladrillo', BR);
  soffit(X0, X1, P, F, G - 0.01);
  caja(X0, X1, G, G + 0.1, P - 0.03, P, 'liso', OR);
  // storey 4: brick ends + loggia
  caja(X0, A, 9.3, 12.3, P, F, 'ladrillo', BR);
  caja(B, X1, 9.3, 12.3, P, F, 'ladrillo', BR);
  caja(A, B, 9.3, 10.2, P, F, 'ladrillo', BR);
  // storeys 5-6: pale stone, brick on the right
  caja(U, B, 12.3, 18.3, P, F, 'concreto', PI);
  caja(B, X1, 12.3, 18.3, P, F, 'ladrillo', BR);
  soffit(U, X0, P, F, 12.29);
  // storey 7: second loggia
  caja(U, A, 18.3, 21.3, P, F, 'ladrillo', BR);
  caja(B, X1, 18.3, 21.3, P, F, 'ladrillo', BR);
  caja(A, B, 18.3, 19.2, P, F, 'ladrillo', BR);
  // storey 8
  caja(U, X1, 21.3, 24.6, P, F, 'ladrillo', BR);
  caja(U, X1, 24.6, 24.7, P - 0.04, F, 'concreto', 0x9a7460);

  // loggia interiors
  [[10.2, 12.3], [19.2, 21.3]].forEach(q => {
    const y0 = q[0], y1 = q[1];
    pano('frente', A, B, y0, y1, F - 0.02, 'liso', 0x8c3f2b);
    pano('der', P, F, y0, y1, A + 0.01, 'liso', OR);
    pano('izq', P, F, y0, y1, B - 0.01, 'liso', OR);
    soffit(A, B, P, F, y1 - 0.01);
    for (let i = 0; i < 4; i++) {
      const c = 7.3 + i * 3.4;
      ventana('frente', c - 1.35, c + 1.35, y0 + 0.02, y0 + 1.6, F - 0.03, { vidrio: VO, marco: NE, nx: 2 });
    }
    baranda('frente', A, B, y0, P + 0.1, { alto: 0.4, color: NE, cada: 1.1 });
  });

  // front windows: six axes at 3.4 m
  for (let r = 0; r < 6; r++) {
    for (let i = 0; i < 6; i++) {
      if ((r === 1 || r === 4) && i > 0 && i < 5) continue; // loggias
      if ((r === 2 || r === 3) && i === 4) continue;        // blank stone panel
      win('frente', 3.9 + i * 3.4, 1.85, G + r * H + 1.12, P);
    }
  }
  aviso('frente', 3.45, 4.35, 13.75, 14.25, P - 0.08, 'SE ARRIENDA', { fondo: 0xf2f2f2, tinta: 0xb03028 });

  // floodlights over the shopfronts
  [2.5, 7.3, 12.6, 18.2].forEach(x => {
    caja(x - 0.08, x + 0.08, 6.7, 6.95, P - 0.06, P, 'metal', NE);
    caja(x - 0.025, x + 0.025, 6.85, 6.9, -1.4, P, 'metal', NE);
    caja(x - 0.025, x + 0.025, 6.85, 7.3, -1.42, -1.37, 'metal', NE);
    caja(x - 0.25, x + 0.25, 7.25, 7.4, -1.48, -1.28, 'metal', NE);
  });
  caja(1.0, 1.5, 3.3, 3.45, -0.45, -0.2, 'metal', NE);
  caja(1.22, 1.28, 3.25, 3.31, -0.4, F, 'metal', NE);

  // ---------- low two-storey wing on the right ----------
  caja(R, 32, 0, 7.0, 1.02, 17.4, 'ladrillo', BR);
  techo(R, 32, 1.02, 17.4, 7.02, 'concreto', GR);
  caja(R, 32, 7.0, 7.35, 1.02, 1.25, 'ladrillo', BR2);
  caja(31.75, 32, 7.0, 7.35, 1.25, 17.4, 'ladrillo', BR2);
  caja(R, 31.75, 7.0, 7.35, 17.15, 17.4, 'ladrillo', BR2);
  pano('frente', 26.3, 30.1, 0, 4.2, 1.0, 'concreto', PI);
  ventana('frente', 26.3, 30.1, 4.2, 6.1, 1.0, { vidrio: VI, marco: NE, nx: 2 });
  caja(26.3, 30.1, 4.48, 4.55, 0.93, 1.02, 'metal', NE);
  ventana('frente', 27.0, 29.0, 0.03, 2.6, 1.0, { vidrio: 0x20272b, marco: NE, nx: 2 });
  [27.9, 28.1].forEach(x => caja(x - 0.02, x + 0.02, 0.8, 1.7, 0.88, 1.02, 'metal', 0xc8c8c8));
  caja(26.55, 26.7, 1.2, 1.45, 0.94, 1.02, 'metal', NE);
  pano('frente', R, 26.3, 1.0, 1.12, 1.0, 'liso', 0xd9c3a4);
  pano('frente', R, 26.3, 1.5, 1.62, 1.0, 'liso', 0xd9c3a4);
  caja(28.1, 28.16, 6.6, 6.66, 0.45, 1.02, 'metal', NE);
  caja(27.95, 28.3, 6.45, 6.6, 0.4, 0.62, 'metal', 0x55585a);

  // ---------- side and rear windows ----------
  for (let r = 0; r < 6; r++) {
    const y = G + r * H + 1.12;
    for (let j = 0; j < 4; j++) win('der', 3.2 + j * 3.6, 2.0, y, R);
    const xl = r < 2 ? L : U;
    [2.6, 8.4, 11.3].forEach(z => win('izq', z, 1.8, y, xl));
    [3.0, 6.8].forEach(x => win('fondo', x, 1.8, y, 13.1));
    [11.6, 15.3, 19.0, 22.7].forEach(x => win('fondo', x, 1.8, y, 17.4));
  }
  [11.6, 15.3, 19.0, 22.7].forEach(x => win('fondo', x, 1.8, 4.2, 17.4));

  // ---------- roof ----------
  techo(1, R, F, 13.1, T + 0.02, 'concreto', GR);
  techo(9.6, R, 13.1, 17.4, T + 0.02, 'concreto', GR);
  const PT = 25.4, e = 0.25;
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, T, PT, z0, z1, 'ladrillo', BR);
    caja(x0, x1, PT, PT + 0.08, z0, z1, 'concreto', 0x9a7460);
  };
  par(U, R, F, F + e);
  par(R - e, R, F + e, 17.4);
  par(9.6, R - e, 17.4 - e, 17.4);
  par(9.6, 9.6 + e, 13.1, 17.4 - e);
  par(U, 9.6, 13.1 - e, 13.1);
  par(U, U + e, F + e, 5.1);
  par(U, U + e, 6.6, 13.1 - e);
  par(U + e, 1, 5.1 - e, 5.1);
  par(U + e, 1, 6.6, 6.6 + e);
  par(1, 1 + e, 5.1, 6.6);
  // lift and machine rooms
  caja(10.5, 16, T, 26.9, 7.5, 12.5, 'ladrillo', BR);
  techo(10.4, 16.1, 7.4, 12.6, 26.92, 'concreto', GR);
  pano('frente', 12.4, 13.4, T + 0.05, 26.4, 7.48, 'metal', 0x5d6265);
  caja(5, 7, T, 25.5, 8.5, 10.3, 'metal', 0x9da2a4);

  // lattice antenna
  const ax = 20.5, az = 9.5, n = 5, h = 1.4, RO = 0xb5655a, BL = 0xc9c6c2;
  const half = k => 1.0 - k * 0.13;
  for (let k = 0; k < n; k++) {
    const y0 = T + k * h, y1 = y0 + h, a = half(k), b = half(k + 1), col = k % 2 ? BL : RO, w = 0.07;
    const c0 = [[-a, -a], [a, -a], [a, a], [-a, a]], c1 = [[-b, -b], [b, -b], [b, b], [-b, b]];
    for (let s = 0; s < 4; s++) {
      const p = c0[s], q = c1[s], t = (s + 1) % 4, u = c1[t], v = c0[t];
      cuad([ax + p[0] - w, y0, az + p[1]], [ax + p[0] + w, y0, az + p[1]],
        [ax + q[0] + w, y1, az + q[1]], [ax + q[0] - w, y1, az + q[1]], 'metal', col);
      cuad([ax + p[0], y0, az + p[1] - w], [ax + p[0], y0, az + p[1] + w],
        [ax + q[0], y1, az + q[1] + w], [ax + q[0], y1, az + q[1] - w], 'metal', col);
      cuad([ax + p[0], y0, az + p[1]], [ax + p[0], y0 + w, az + p[1]],
        [ax + u[0], y1, az + u[1]], [ax + u[0], y1 - w, az + u[1]], 'metal', col);
      cuad([ax + v[0], y0, az + v[1]], [ax + v[0], y0 + w, az + v[1]],
        [ax + q[0], y1, az + q[1]], [ax + q[0], y1 - w, az + q[1]], 'metal', col);
      cuad([ax + q[0], y1 - w, az + q[1]], [ax + u[0], y1 - w, az + u[1]],
        [ax + u[0], y1, az + u[1]], [ax + q[0], y1, az + q[1]], 'metal', col);
    }
  }
  const top = T + n * h; // 31.3
  caja(ax - 0.4, ax + 0.4, top - 0.06, top, az - 0.4, az + 0.4, 'metal', BL);
  caja(ax - 0.04, ax + 0.04, top - 0.06, 32.6, az - 0.04, az + 0.04, 'metal', BL);
  caja(ax - 0.5, ax - 0.35, top - 1.1, top + 0.3, az - 0.45, az - 0.3, 'metal', 0xe4e4e2);
  caja(ax + 0.35, ax + 0.5, top - 1.1, top + 0.3, az - 0.45, az - 0.3, 'metal', 0xe4e4e2);
}

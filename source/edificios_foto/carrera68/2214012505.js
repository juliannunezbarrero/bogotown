export const medidas = { ancho: 11.8, fondo: 59.0, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x92979a, CLARO = 0xb0b4b4, ZOC = 0x6c7072, VERDE = 0x3a453f, VERDE2 = 0x2f3933;
  const LAD = 0x96604f, VID = 0x3c474e, MAR = 0xd2d5d3, TECHO = 0x565b58;
  const XI = 0.35, XD = 10.3;

  // three stepped blocks along the depth
  const bloques = [
    { z0: 1.07, z1: 28.1, dy: 0, n: 8 },
    { z0: 28.1, z1: 44.5, dy: -0.4, n: 5 },
    { z0: 44.5, z1: 57.9, dy: -0.7, n: 4 }
  ];
  const torres = [[13.0, 15.0, 11.5, 0], [25.4, 27.6, 11.25, 0], [44.7, 47.4, 11.3, -0.7]];

  bloques.forEach((b, k) => {
    const al = 8.1 + b.dy, cu = 11.3 + b.dy;
    const primero = k === 0, ultimo = k === 2;
    const W = primero
      ? [[XI, 1.07], [8.2, 0.12], [XD, 1.0], [XD, b.z1], [XI, b.z1]]
      : [[XI, b.z0], [XD, b.z0], [XD, b.z1], [XI, b.z1]];
    const zb = ultimo ? 57.95 : b.z1, zt = ultimo ? 57.3 : b.z1;
    const E = primero
      ? [[0.15, 1.03], [8.25, 0.05], [10.38, 0.96], [10.38, zb], [0.15, zb]]
      : [[0.15, b.z0], [10.38, b.z0], [10.38, zb], [0.15, zb]];
    const T = primero
      ? [[0.8, 1.7], [8.1, 0.75], [9.7, 1.6], [9.7, zt], [0.8, zt]]
      : [[0.8, b.z0], [9.7, b.z0], [9.7, zt], [0.8, zt]];

    // solid core
    caja(XI, XD, 0, al, primero ? 1.3 : b.z0, b.z1, 'liso', GRIS);
    // walls, soffit and mansard
    for (let i = 0; i < W.length; i++) {
      const j = (i + 1) % W.length;
      const a = W[i], c = W[j], e = E[i], f = E[j], t = T[i], u = T[j];
      if (primero && i < 2) {
        cuad([a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], al, c[1]], [a[0], al, a[1]], 'liso', GRIS);
      }
      cuad([a[0], al, a[1]], [c[0], al, c[1]], [f[0], al, f[1]], [e[0], al, e[1]], 'liso', CLARO);
      cuad([e[0], al, e[1]], [f[0], al, f[1]], [u[0], cu, u[1]], [t[0], cu, t[1]], 'liso', VERDE);
    }
    // small strip closing the front block between the oblique wall and the core
    if (primero) {
      cuad([XI, 0, 1.07], [XI, 0, 1.3], [XI, al, 1.3], [XI, al, 1.07], 'liso', GRIS);
      cuad([XD, 0, 1.0], [XD, 0, 1.3], [XD, al, 1.3], [XD, al, 1.0], 'liso', GRIS);
      cuad([0.8, cu, 1.7], [8.1, cu, 0.75], [9.7, cu, 1.6], [9.7, cu, 1.7], 'concreto', TECHO);
    }
    techo(0.8, 9.7, primero ? 1.7 : b.z0, zt, cu, 'concreto', TECHO);

    // light cornice below the mansard and dark plinth
    const zc = primero ? 1.3 : b.z0;
    caja(0.22, 0.4, al - 0.25, al, zc, b.z1, 'liso', CLARO);
    caja(10.25, 10.37, al - 0.25, al, zc, b.z1, 'liso', CLARO);
    caja(0.29, 0.4, 0, 0.45, zc, b.z1, 'concreto', ZOC);
    caja(10.25, 10.36, 0, 0.45, zc, b.z1, 'concreto', ZOC);

    // window rhythm on both long sides
    const za = primero ? 1.6 : b.z0 + 0.3, paso = (b.z1 - 0.3 - za) / b.n;
    for (let i = 0; i < b.n; i++) {
      const c = za + paso * (i + 0.5);
      const libre = !torres.some(t => c + 0.85 > t[0] && c - 0.85 < t[1]);
      for (let f = 0; f < 3; f++) {
        const y = 1.05 + f * 2.7 + b.dy;
        const w = i % 3 === 2 ? 0.45 : 0.7;
        ventana('izq', c - w, c + w, y, y + 1.4, XI, { vidrio: VID, marco: MAR, nx: 2 });
        caja(0.25, 0.4, y - 0.1, y, c - w - 0.1, c + w + 0.1, 'concreto', CLARO);
        if (libre) ventana('der', c - w, c + w, y, y + 1.4, XD, { vidrio: VID, marco: MAR, nx: 2 });
      }
      // narrow, tall mansard dormers
      const y0 = al + 0.65, y1 = al + 2.55;
      caja(0.27, 1.0, y0, y1, c - 0.5, c + 0.5, 'liso', VERDE2);
      ventana('izq', c - 0.36, c + 0.36, y0 + 0.12, y1 - 0.12, 0.27, { vidrio: VID, marco: 0xaab0ac });
      if (libre) {
        caja(9.5, 10.26, y0, y1, c - 0.5, c + 0.5, 'liso', VERDE2);
        ventana('der', c - 0.36, c + 0.36, y0 + 0.12, y1 - 0.12, 10.26, { vidrio: VID, marco: 0xaab0ac });
      }
    }
    // downpipe at the joint between blocks
    if (!ultimo) caja(0.26, 0.4, 0, al - 0.4, b.z1 - 0.12, b.z1, 'metal', 0x7d8284);
  });

  // stair volumes on the right side
  torres.forEach(t => {
    const h = 10.9 + t[3], m = (t[0] + t[1]) / 2;
    caja(9.4, t[2], 0, h, t[0], t[1], 'ladrillo', LAD);
    caja(9.4, t[2] + 0.04, h, h + 0.15, t[0], t[1], 'concreto', CLARO);
    ventana('der', m - 0.5, m + 0.5, 0.05, 2.2, t[2], { vidrio: 0x2b3236, marco: 0x555b5d, saliente: 0.04 });
    for (let f = 0; f < 3; f++) {
      const y = 3.3 + f * 2.5 + t[3];
      ventana('der', m - 0.45, m + 0.45, y, y + 1.4, t[2], { vidrio: VID, marco: MAR, saliente: 0.04 });
    }
  });

  // main street facade: details laid on the oblique wall planes
  const oblicua = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return (a0, a1, y0, y1, off, mat, col) => {
      const p = (a, y) => [P[0] + ux * a + uz * off, y, P[1] + uz * a - ux * off];
      cuad(p(a0, y0), p(a1, y0), p(a1, y1), p(a0, y1), mat, col);
    };
  };
  const vent = (o, a0, a1, y0, y1) => {
    o(a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, 0.035, 'liso', MAR);
    o(a0, a1, y0, y1, 0.05, 'vidrio', VID);
    const m = (a0 + a1) / 2;
    o(m - 0.025, m + 0.025, y0, y1, 0.06, 'liso', MAR);
  };
  const oa = oblicua([XI, 1.07], [8.2, 0.12]);
  const ob = oblicua([8.2, 0.12], [XD, 1.0]);

  oa(4.55, 7.9, 0, 7.85, 0.015, 'ladrillo', LAD);
  ob(0, 2.27, 0, 7.85, 0.015, 'ladrillo', LAD);
  oa(0, 4.55, 0, 0.45, 0.02, 'concreto', ZOC);
  oa(4.55, 7.9, 0, 0.45, 0.025, 'concreto', ZOC);
  ob(0, 2.27, 0, 0.45, 0.025, 'concreto', ZOC);
  oa(0, 7.9, 7.85, 8.1, 0.03, 'liso', CLARO);
  ob(0, 2.27, 7.85, 8.1, 0.03, 'liso', CLARO);
  for (let f = 0; f < 3; f++) {
    const y = 1.05 + f * 2.7;
    vent(oa, 0.8, 2.2, y, y + 1.4);
    vent(oa, 5.4, 6.9, y, y + 1.4);
    vent(ob, 0.7, 1.55, y, y + 1.4);
    if (f > 0) {
      vent(oa, 3.05, 3.95, y, y + 1.4);
      oa(0, 7.9, f * 2.7 - 0.06, f * 2.7 + 0.06, 0.028, 'concreto', CLARO);
      ob(0, 2.27, f * 2.7 - 0.06, f * 2.7 + 0.06, 0.028, 'concreto', CLARO);
    }
  }
  // entrance door
  oa(2.9, 4.1, 0, 2.35, 0.035, 'metal', 0x565c5e);
  oa(3.0, 3.47, 0.1, 2.25, 0.05, 'vidrio', 0x2b3236);
  oa(3.53, 4.0, 0.1, 2.25, 0.05, 'vidrio', 0x2b3236);

  // front dormers
  [[1.3, 2.2, 0.97], [3.6, 4.5, 0.72], [6.0, 6.9, 0.45]].forEach(d => {
    caja(d[0], d[1], 8.75, 10.65, d[2], d[2] + 1.1, 'liso', VERDE2);
    ventana('frente', d[0] + 0.12, d[1] - 0.12, 8.87, 10.53, d[2], { vidrio: VID, marco: 0xaab0ac });
  });

  // back facade: shallow projecting volume and windows
  caja(2.3, 6.9, 0, 7.4, 57.8, 58.45, 'liso', GRIS);
  caja(2.3, 6.9, 7.4, 7.55, 57.8, 58.48, 'concreto', CLARO);
  for (let f = 0; f < 3; f++) {
    const y = 0.35 + f * 2.6;
    ventana('fondo', 2.9, 4.2, y, y + 1.4, 58.45, { vidrio: VID, marco: MAR, nx: 2, saliente: 0.04 });
    ventana('fondo', 5.0, 6.3, y, y + 1.4, 58.45, { vidrio: VID, marco: MAR, nx: 2, saliente: 0.04 });
    ventana('fondo', 8.0, 9.2, y, y + 1.4, 57.9, { vidrio: VID, marco: MAR, nx: 2, saliente: 0.04 });
  }
  [3.1, 7.2].forEach(x => {
    caja(x, x + 0.95, 8.05, 9.95, 57.0, 57.85, 'liso', VERDE2);
    ventana('fondo', x + 0.12, x + 0.83, 8.17, 9.83, 57.85, { vidrio: VID, marco: 0xaab0ac, saliente: 0.04 });
  });

  // roof: vents and the TV antenna
  caja(4.6, 5.6, 11.25, 11.85, 9, 10.2, 'concreto', 0x7d817e);
  caja(4.6, 5.6, 11.25, 11.85, 21, 22.2, 'concreto', 0x7d817e);
  caja(4.6, 5.6, 10.85, 11.4, 36, 37.2, 'concreto', 0x7d817e);
  caja(4.6, 5.6, 10.55, 11.1, 51, 52.2, 'concreto', 0x7d817e);
  caja(2.0, 2.05, 11.25, 12.9, 17, 17.05, 'metal', 0x8a8f91);
  caja(2.0, 2.05, 12.7, 12.74, 16.1, 18.0, 'metal', 0x8a8f91);
  for (let i = 0; i < 5; i++) {
    const z = 16.15 + i * 0.44;
    caja(1.65, 2.4, 12.7, 12.73, z, z + 0.03, 'metal', 0x8a8f91);
  }
}

export const medidas = { ancho: 17.5, fondo: 24.4, alto: 25.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa8a59e, CLARO = 0xbab7b0, OSC = 0x8b8881;
  const VID = 0x2c333b, VID2 = 0x46515c, MARCO = 0x3a302a, NEGRO = 0x1d1e20;
  const X0 = 3.3, X1 = 14.1, ZB = 1.3, ZF = 23.8;
  const PB = 3.3, H = 2.7, N = 5, YT = PB + N * H;

  // plan with two rounded front corners
  const planta = (a, b, zf, zb, r, n) => {
    const p = [[a, zb]];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI / 2;
      p.push([a + r - r * Math.cos(t), zf + r - r * Math.sin(t)]);
    }
    for (let i = n; i >= 0; i--) {
      const t = i / n * Math.PI / 2;
      p.push([b - r + r * Math.cos(t), zf + r - r * Math.sin(t)]);
    }
    p.push([b, zb]);
    return p;
  };
  const lados = (p, y0, y1, mat, col) => {
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 0.01) continue;
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  const tapa = (p, y, zb, mat, col) => {
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      if (Math.abs(a[0] - b[0]) < 0.005) continue;
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, zb], [a[0], y, zb], mat, col);
    }
  };
  const prisma = (p, y0, y1, zb, mat, col) => {
    lados(p, y0, y1, mat, col);
    tapa(p, y0, zb, mat, col);
    tapa(p, y1, zb, mat, col);
  };

  // ---------- main tower ----------
  caja(X0, X1, PB, YT, ZB, ZF, 'concreto', CON);
  caja(X0, X1, 0, PB, 2.2, ZF, 'concreto', CON);

  // ---------- curved glass bays ----------
  const ZV = 0.35, R = 0.93;
  const bahias = [[3.9, 8.4], [9.0, 13.5]];
  bahias.forEach(([a, b], s) => {
    const p = planta(a, b, ZV, ZB, R, 4);
    const m = planta(a - 0.04, b + 0.04, ZV - 0.05, ZB, R, 4);
    tapa(p, PB, ZB, 'liso', OSC);
    for (let k = 0; k < N; k++) {
      const y = PB + k * H;
      lados(p, y, y + 0.85, 'vidrio', VID);
      lados(p, y + 0.85, y + H, 'vidrio', k % 2 ? VID2 : 0x3b454f);
      prisma(m, y, y + 0.08, ZB, 'metal', MARCO);
      prisma(m, y + 0.82, y + 0.88, ZB, 'metal', MARCO);
    }
    prisma(m, YT - 0.08, YT, ZB, 'metal', MARCO);
    // vertical mullions
    const f0 = a + R, f1 = b - R;
    for (let i = 0; i <= 4; i++) {
      const x = f0 + (f1 - f0) * i / 4;
      caja(x - 0.03, x + 0.03, PB, YT, ZV - 0.06, ZV + 0.02, 'metal', MARCO);
    }
    [2, 4].forEach(i => {
      const q = p[i], w = p[p.length - 1 - i];
      [q, w].forEach(c => caja(c[0] - 0.035, c[0] + 0.035, PB, YT, c[1] - 0.035, c[1] + 0.035, 'metal', MARCO));
    });
    // alternating concrete planters
    for (let k = 1; k < N; k++) {
      const y = PB + k * H;
      const centro = k % 2 === 0;
      let x0;
      if (s === 0) x0 = centro ? 5.9 : 4.4;
      else x0 = centro ? 9.8 : 11.3;
      caja(x0, x0 + 1.7, y + 0.02, y + 0.74, -0.3, ZV + 0.05, 'concreto', CLARO);
      pano('frente', x0 + 0.02, x0 + 1.68, y + 0.02, y + 0.09, -0.31, 'concreto', OSC);
    }
  });

  // central notch: dark glass with stacked concrete pieces
  pano('frente', 8.4, 9.0, PB, YT, ZB - 0.02, 'vidrio', NEGRO);
  for (let k = 0; k < N; k++) {
    const y = PB + k * H;
    caja(8.46, 8.78, y + 0.1, y + 1.2, 0.85, ZB, 'concreto', CLARO);
    caja(8.64, 8.95, y + 1.4, y + 2.45, 0.95, ZB, 'concreto', CON);
  }

  // ---------- cornice and roof ----------
  prisma(planta(X0 - 0.12, X1 + 0.12, 0.15, 23.9, 1.25, 6), YT, YT + 0.45, 23.9, 'concreto', CON);
  prisma(planta(X0 - 0.32, X1 + 0.32, -0.1, 24.05, 1.45, 6), YT + 0.45, YT + 1.2, 24.05, 'concreto', CLARO);
  pano('fondo', X0 - 0.12, X1 + 0.12, YT, YT + 0.45, 23.9, 'concreto', CON);
  pano('fondo', X0 - 0.32, X1 + 0.32, YT + 0.45, YT + 1.2, 24.05, 'concreto', CLARO);
  const YR = YT + 1.2;
  techo(X0 + 0.1, X1 - 0.1, 1.5, 23.6, YR + 0.02, 'concreto', 0x85827c);

  // signs on the cornice
  caja(6.1, 10.7, YT + 0.5, YR + 0.25, -0.2, 0.1, 'liso', 0xe9ebe8);
  aviso('frente', 7.0, 10.65, YT + 0.55, YR + 0.2, -0.22, 'FIANZAS DE COLOMBIA', {fondo: 0xe9ebe8, tinta: 0x4a5a60});
  pano('frente', 6.15, 6.95, YT + 0.55, YR + 0.2, -0.22, 'liso', 0x24505a);
  pano('frente', 6.27, 6.83, YT + 0.68, YR + 0.07, -0.23, 'liso', 0x7fb23c);
  pano('frente', 6.42, 6.68, YT + 0.82, YR - 0.07, -0.24, 'liso', 0xf2f4f0);
  caja(X1 + 0.3, X1 + 0.4, YT + 0.5, YR + 0.2, 2.2, 8.0, 'liso', 0xe9ebe8);
  aviso('der', 3.1, 7.95, YT + 0.55, YR + 0.15, X1 + 0.42, 'FIANZAS DE COLOMBIA', {fondo: 0xe9ebe8, tinta: 0x4a5a60});
  pano('der', 2.25, 3.05, YT + 0.55, YR + 0.15, X1 + 0.42, 'liso', 0x24505a);
  pano('der', 2.4, 2.9, YT + 0.7, YR, X1 + 0.43, 'liso', 0x7fb23c);

  // rooftop block
  caja(7.5, 13.5, YR, YR + 2.9, 11, 17, 'concreto', CON);
  caja(7.4, 13.6, YR + 2.9, YR + 3.05, 10.9, 17.1, 'concreto', CLARO);
  pano('fondo', 9, 9.9, YR, YR + 2.1, 17.02, 'metal', 0x6a6d70);

  // water tank on its steel stand
  const tx = 9.5, tz = 7.5, tr = 1.3, ty0 = YR + 3.1, ty1 = YR + 5.6;
  const circ = (r) => {
    const c = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20 * Math.PI * 2;
      c.push([tx + r * Math.cos(t), tz + r * Math.sin(t)]);
    }
    return c;
  };
  const c1 = circ(tr), c2 = circ(tr + 0.05);
  lados(c1, ty0, ty1, 'liso', 0xd2ccbd);
  [ty0, ty1].forEach(y => {
    for (let i = 0; i < 20; i += 2)
      cuad([tx, y, tz], [c1[i][0], y, c1[i][1]], [c1[i + 1][0], y, c1[i + 1][1]], [c1[i + 2][0], y, c1[i + 2][1]], 'liso', 0xbdb7a9);
  });
  [0, 0.8, 1.6, 2.4].forEach(d => lados(c2, ty0 + d, ty0 + d + 0.09, 'metal', 0x9d988c));
  const L = 0.8;
  [-L, L].forEach(dx => [-L, L].forEach(dz =>
    caja(tx + dx - 0.06, tx + dx + 0.06, YR, ty0 + 0.05, tz + dz - 0.06, tz + dz + 0.06, 'metal', 0x77766f)));
  [1.0, 2.0, 3.0].forEach(d => {
    [-L, L].forEach(o => {
      caja(tx - L, tx + L, YR + d, YR + d + 0.08, tz + o - 0.04, tz + o + 0.04, 'metal', 0x77766f);
      caja(tx + o - 0.04, tx + o + 0.04, YR + d, YR + d + 0.08, tz - L, tz + L, 'metal', 0x77766f);
    });
  });
  [-L, L].forEach(o => {
    cuad([tx - L, YR, tz + o], [tx - L + 0.1, YR, tz + o], [tx + L, YR + 3, tz + o], [tx + L - 0.1, YR + 3, tz + o], 'metal', 0x77766f);
    cuad([tx + L, YR, tz + o], [tx + L - 0.1, YR, tz + o], [tx - L, YR + 3, tz + o], [tx - L + 0.1, YR + 3, tz + o], 'metal', 0x77766f);
  });
  caja(tx + 0.4, tx + 0.7, ty1 - 0.05, ty1 + 0.45, tz - 0.15, tz + 0.15, 'metal', 0xaaa69b);
  caja(tx - 0.03, tx + 0.03, ty1 - 0.05, 25.3, tz - 0.03, tz + 0.03, 'metal', 0x66686a);

  // ---------- side facades ----------
  const grupos = [[2.9, 8.3, 3], [9.7, 12.6, 2], [17.2, 20.4, 2]];
  const pil = [[1.3, 2.3], [8.7, 9.2], [13.1, 13.6], [16.2, 16.6], [23.2, 23.8]];
  pil.forEach(([a, b]) => {
    caja(X0 - 0.1, X0, 4.3, YT, a, b, 'concreto', CLARO);
    caja(X1, X1 + 0.1, a < 9 ? 9.4 : 3.5, YT, a, b, 'concreto', CLARO);
  });
  for (let k = 0; k < N; k++) {
    const y = PB + k * H;
    grupos.forEach(([a, b, n]) => {
      const y0 = y + (k === 0 ? 1.1 : 0.85), y1 = y + 2.35;
      const op = {vidrio: 0x39434d, marco: 0x33302d, nx: n, ny: 1};
      ventana('izq', a, b, y0, y1, X0, op);
      caja(X0 - 0.08, X0, y0 - 0.1, y0, a - 0.05, b + 0.05, 'concreto', CLARO);
      if (a > 9 || k >= 2) {
        const yy = Math.max(y0, a < 9 ? 9.6 : 0);
        ventana('der', a, b, yy, y1, X1, op);
        caja(X1, X1 + 0.08, yy - 0.1, yy, a - 0.05, b + 0.05, 'concreto', CLARO);
      }
    });
  }

  // ---------- back ----------
  for (let k = 0; k < N; k++) {
    const y = PB + k * H;
    [[4.2, 7.2, 3], [8.0, 9.4, 1], [10.2, 13.2, 3]].forEach(([a, b, n]) =>
      ventana('fondo', a, b, y + 0.9, y + 2.3, ZF, {vidrio: 0x39434d, marco: 0x33302d, nx: n, ny: 1}));
  }
  pano('fondo', 8.0, 9.2, 0, 2.3, ZF + 0.02, 'metal', 0x6a6d70);

  // ---------- tower ground floor ----------
  caja(X0, X1, 0, 0.12, 0.4, 2.2, 'liso', 0x8a4a3c);
  caja(X0, X1, 2.95, PB, 0.45, 2.2, 'concreto', OSC);
  [[3.3, 3.9], [5.7, 6.15], [7.95, 8.45], [13.3, 14.1]].forEach(([a, b]) =>
    caja(a, b, 0, 3.0, 0.45, 1.2, 'concreto', CON));
  // recessed left half
  ventana('frente', 3.95, 5.9, 0.15, 2.9, 2.2, {vidrio: 0x252b31, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.95, 8.35, 0.15, 2.9, 2.2, {vidrio: 0x252b31, marco: MARCO, nx: 3, ny: 1});
  aviso('frente', 4.2, 5.4, 2.55, 2.85, 2.1, 'CALLE 127', {fondo: 0x6f6c66, tinta: 0x1c1c1c});
  // shop and white door on the right half
  caja(8.45, 13.3, 0, 3.0, 0.95, 2.2, 'concreto', CON);
  ventana('frente', 8.55, 11.6, 0.2, 2.5, 0.95, {vidrio: 0x4b5a60, marco: 0x8c9294, nx: 3, ny: 1});
  caja(8.45, 11.7, 2.55, 2.95, 0.7, 0.97, 'liso', 0x2f7078);
  aviso('frente', 8.55, 11.6, 2.58, 2.92, 0.68, 'FIANZAS DE COLOMBIA', {fondo: 0x2f7078, tinta: 0xe6efee});
  aviso('frente', 9.2, 11.0, 1.5, 1.95, 0.86, 'FIANZAS DE COLOMBIA', {fondo: 0xe8eceb, tinta: 0x2f7078});
  caja(11.85, 13.2, 0.12, 2.75, 0.88, 0.97, 'metal', 0x4c4a48);
  pano('frente', 11.93, 13.12, 0.14, 2.68, 0.87, 'liso', 0xd9dad8);
  caja(12.98, 13.04, 1.1, 1.3, 0.82, 0.88, 'metal', 0x444444);

  // ---------- left annex: garage entrance with terrace ----------
  caja(0.12, X0, 0, 3.1, 3.4, 8, 'concreto', CON);
  caja(0.12, 0.6, 0, 3.1, 0.68, 3.4, 'concreto', CLARO);
  caja(0.12, X0, 3.1, 4.3, 0.68, 8, 'concreto', CLARO);
  caja(0.12, X0, 0, 3.5, 8, ZF, 'concreto', OSC);
  pano('frente', 0.6, X0, 0, 3.1, 3.38, 'metal', 0x2b2826);
  for (let i = 0; i <= 9; i++) {
    const x = 0.65 + i * 0.285;
    caja(x, x + 0.04, 0, 3.1, 3.3, 3.39, 'metal', 0x4a403a);
  }
  aviso('frente', 0.9, 2.6, 3.72, 4.12, 0.66, 'EDIFICIO', {fondo: CLARO, tinta: 0x191919});
  aviso('frente', 0.25, 3.2, 3.25, 3.68, 0.66, 'FIANZAS DE COLOMBIA', {fondo: CLARO, tinta: 0x191919});
  baranda('frente', 0.15, X0, 4.3, 0.76, {alto: 0.95, color: 0x8d9294, vidrio: 0xa9b8b8});
  baranda('izq', 0.76, 7.9, 4.3, 0.2, {alto: 0.95, color: 0x8d9294, vidrio: 0xa9b8b8});

  // ---------- right annex: three storeys ----------
  const AX = 17.4, AZ = 0.8;
  caja(X1, AX, 0, 9.4, AZ, 9, 'concreto', CON);
  caja(X1, AX, 0, 3.5, 9, ZF, 'concreto', OSC);
  caja(X1, AX + 0.04, 8.95, 9.45, AZ - 0.07, 9.04, 'concreto', CLARO);
  caja(X1, AX, 3.25, 3.4, AZ - 0.05, AZ, 'concreto', CLARO);
  [[4.25, 5.95], [7.0, 8.6]].forEach(([y0, y1]) => {
    ventana('frente', 14.35, 17.2, y0, y1, AZ, {vidrio: 0x34465c, marco: MARCO, nx: 1, ny: 1});
    caja(14.7, 14.76, y0, y1, AZ - 0.06, AZ, 'metal', MARCO);
    caja(16.75, 16.81, y0, y1, AZ - 0.06, AZ, 'metal', MARCO);
  });
  // louvred service doors
  pano('frente', 14.35, 17.2, 0.1, 3.05, AZ - 0.01, 'metal', 0x5e6265);
  rejilla(14.35, 17.2, 0.1, 3.05, 3, 2, (a0, a1, y0, y1) => {
    for (let i = 0; i < 9; i++) {
      const y = y0 + 0.08 + i * (y1 - y0 - 0.12) / 9;
      caja(a0 + 0.05, a1 - 0.05, y, y + 0.09, AZ - 0.06, AZ, 'metal', 0xb4b8ba);
    }
  }, {margenX: 0.02, margenY: 0.02});
  for (let i = 0; i <= 3; i++) {
    const x = 14.35 + i * 0.95;
    caja(x - 0.04, x + 0.04, 0, 3.1, AZ - 0.08, AZ, 'metal', 0xc3c6c7);
  }
  caja(14.31, 17.24, 3.02, 3.1, AZ - 0.08, AZ, 'metal', 0xc3c6c7);
}

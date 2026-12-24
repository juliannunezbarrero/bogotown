export const medidas = { ancho: 14.6, fondo: 26.8, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5684c, BR2 = 0xb27657, BRD = 0x87513b, MARCO = 0x40392f;
  const ROOF = 0x8b857c, SOF = 0x9a8878, WOOD = 0x8c4c2c, WOOD2 = 0x6e3820;
  const SKY = 0x8a99a6, DARK = 0x39404a, CURT = 0xc9ccc8, BLIND = 0xdadcda, GREY = 0x98a09f;
  const S0 = 3.0, Y0 = 3.8, H = 2.7, WH = 1.95, TOP = 19.95, RF = 19.6;

  // ---------- helpers ----------
  // vertical prism over a four-sided footprint
  const prisma = (q, y0, y1, col, top) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], 'concreto', top);
    if (y0 > 0.1) cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], 'concreto', SOF);
  };
  // frame of an oblique wall; the outward normal is (-dz, dx)
  const eje = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { L: L, p: (t, o) => [a[0] + dx / L * t - dz / L * o, a[1] + dz / L * t + dx / L * o] };
  };
  const panel = (e, t0, t1, y0, y1, o, mat, col) => {
    const a = e.p(t0, o), b = e.p(t1, o);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  const ventOb = (e, t0, t1, y0, y1, cortes, col) => {
    panel(e, t0, t1, y0, y1, 0.025, 'metal', MARCO);
    const c = [0].concat(cortes, [1]), w = t1 - t0;
    for (let i = 0; i < c.length - 1; i++)
      panel(e, t0 + c[i] * w + 0.05, t0 + c[i + 1] * w - 0.05, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', col);
    panel(e, t0 - 0.05, t1 + 0.05, y0 - 0.2, y0, 0.02, 'ladrillo', BR2);
  };
  const parapeto = (a, b) => {
    const e = eje(a, b);
    prisma([e.p(0, 0), e.p(e.L, 0), e.p(e.L, -0.25), e.p(0, -0.25)], RF - 0.05, TOP, BR, BRD);
  };

  // ---------- main massing, following the stepped lot ----------
  prisma([[4.0, 1.6], [13.2, 1.6], [14.5, 8.25], [3.2, 6.7]], 0, S0, BR, ROOF);
  prisma([[3.47, 1.7], [13.45, 1.7], [14.52, 8.25], [2.9, 6.7]], S0, RF, BR, ROOF);
  prisma([[1.68, 6.62], [11.95, 6.62], [12.38, 15.1], [2.26, 15.1]], 0, RF - 0.02, BR, ROOF);
  prisma([[0.08, 15.05], [12.38, 15.0], [12.9, 22.9], [0.76, 22.93]], 0, RF - 0.04, BR, ROOF);
  prisma([[4.66, 22.8], [12.9, 22.8], [13.02, 24.93], [4.88, 24.95]], 0, RF - 0.06, BR, ROOF);
  prisma([[4.88, 24.85], [9.24, 24.85], [9.24, 26.52], [5.06, 26.72]], 0, RF - 0.08, BR, ROOF);

  // parapets of the sides and back
  parapeto([3.47, 1.7], [2.9, 6.7]);
  parapeto([2.95, 6.62], [1.68, 6.62].map((v, i) => i ? v + 0.001 : v));
  parapeto([1.68, 6.62], [2.26, 15.1]);
  parapeto([0.08, 15.05], [0.76, 22.93]);
  caja(0.08, 2.3, RF - 0.05, TOP, 15.05, 15.3, 'ladrillo', BR);
  parapeto([0.76, 22.93], [4.7, 22.9]);
  parapeto([4.66, 22.8], [5.06, 26.72]);
  parapeto([5.06, 26.72], [9.24, 26.52]);
  caja(8.99, 9.24, RF - 0.1, TOP, 24.9, 26.5, 'ladrillo', BR);
  parapeto([9.2, 24.94], [13.02, 24.93]);
  parapeto([13.02, 24.93], [11.95, 8.2]);
  caja(11.95, 14.5, RF - 0.05, TOP, 8.0, 8.22, 'ladrillo', BR);
  parapeto([14.52, 8.25], [13.45, 1.7]);

  // ---------- projecting front bays ----------
  caja(3.72, 8.8, S0, RF, 0.72, 1.8, 'ladrillo', BR);
  caja(10.2, 13.08, S0, RF, 0.42, 1.8, 'ladrillo', BR);
  // brick mullions and jambs
  caja(6.75, 7.0, S0, TOP - 0.1, 0.61, 0.8, 'ladrillo', BR);
  caja(8.72, 8.85, S0, TOP - 0.1, 0.61, 0.8, 'ladrillo', BR);
  caja(10.15, 10.3, S0, TOP - 0.1, 0.31, 0.5, 'ladrillo', BR);

  // spandrel bands wrapping both corners
  for (let i = 0; i <= 6; i++) {
    const a = i === 0 ? S0 : Y0 + H * (i - 1) + WH;
    const b = i === 6 ? TOP : Y0 + H * i;
    if (i < 6) {
      caja(3.6, 8.8, a, b, 0.6, 1.72, 'ladrillo', BR);
      caja(10.2, 13.2, a, b, 0.3, 1.72, 'ladrillo', BR);
    } else {
      caja(3.6, 8.8, a, b, 0.6, 0.9, 'ladrillo', BR);
      caja(3.6, 3.88, a, b, 0.9, 1.75, 'ladrillo', BR);
      caja(10.2, 13.2, a, b, 0.3, 0.6, 'ladrillo', BR);
      caja(12.92, 13.2, a, b, 0.6, 1.75, 'ladrillo', BR);
    }
    // soldier courses
    const filas = i === 6 ? [[a, a + 0.22]] : [[a, a + 0.2], [b - 0.2, b]];
    for (const f of filas) {
      pano('frente', 3.6, 8.8, f[0], f[1], 0.58, 'ladrillo', BR2);
      pano('frente', 10.2, 13.2, f[0], f[1], 0.28, 'ladrillo', BR2);
      pano('izq', 0.6, 1.7, f[0], f[1], 3.58, 'ladrillo', BR2);
      pano('der', 0.3, 1.7, f[0], f[1], 13.22, 'ladrillo', BR2);
    }
  }

  // dentilled brick cornice
  for (let x = 3.65; x < 8.7; x += 0.26) caja(x, x + 0.13, 19.62, 19.8, 0.53, 0.62, 'ladrillo', BRD);
  for (let x = 10.3; x < 13.1; x += 0.26) caja(x, x + 0.13, 19.62, 19.8, 0.23, 0.32, 'ladrillo', BRD);
  caja(3.56, 8.8, 19.8, 20.0, 0.52, 0.92, 'ladrillo', BRD);
  caja(10.2, 13.22, 19.8, 20.0, 0.22, 0.62, 'ladrillo', BRD);

  // front windows: fixed pane between narrow casements; tint = curtains seen in the photos
  const cEsq = [CURT, DARK, SKY, CURT, SKY, CURT];
  const cMed = [DARK, DARK, BLIND, SKY, SKY, SKY];
  const cDer = [DARK, GREY, BLIND, SKY, SKY, SKY];
  for (let i = 0; i < 6; i++) {
    const y = Y0 + H * i, t = y + WH;
    const V = (c, a, b, p, col) => ventana(c, a, b, y, t, p, { vidrio: col, marco: MARCO, grosor: 0.06, saliente: 0.06 });
    V('frente', 3.72, 4.15, 0.72, cEsq[i]);
    V('frente', 4.15, 6.3, 0.72, cEsq[i]);
    V('frente', 6.3, 6.75, 0.72, cEsq[i]);
    V('izq', 0.72, 1.68, 3.72, cEsq[i]);
    V('frente', 7.0, 7.3, 0.72, cMed[i]);
    V('frente', 7.3, 8.38, 0.72, cMed[i]);
    V('frente', 8.38, 8.72, 0.72, cMed[i]);
    V('frente', 10.3, 10.68, 0.42, cDer[i]);
    if (i === 0) {
      V('frente', 10.68, 11.6, 0.42, DARK);
      V('frente', 11.6, 12.65, 0.42, CURT);
    } else V('frente', 10.68, 12.65, 0.42, cDer[i]);
    V('frente', 12.65, 13.08, 0.42, i === 0 ? CURT : cDer[i]);
    V('der', 0.42, 1.65, 13.08, i === 0 ? CURT : cDer[i]);
    // blind slats
    if (i === 2) for (let k = 1; k < 9; k++) {
      const s = y + k * WH / 9;
      pano('frente', 7.36, 8.32, s, s + 0.05, 0.675, 'liso', 0xa9adad);
      pano('frente', 10.74, 12.59, s, s + 0.05, 0.375, 'liso', 0xa9adad);
    }
  }
  // some casements standing open
  const abierta = (x, dx, i, z) => {
    const y = Y0 + H * i + 0.05, t = y + WH - 0.1;
    cuad([x, y, z], [x + dx, y, z - 0.3], [x + dx, t, z - 0.3], [x, t, z], 'metal', MARCO);
    cuad([x + dx * 0.15, y + 0.07, z - 0.065], [x + dx * 0.88, y + 0.07, z - 0.285],
         [x + dx * 0.88, t - 0.07, z - 0.285], [x + dx * 0.15, t - 0.07, z - 0.065], 'vidrio', SKY);
  };
  abierta(7.02, 0.12, 3, 0.68);
  abierta(8.7, -0.12, 3, 0.68);
  abierta(8.7, -0.12, 5, 0.68);
  abierta(6.73, -0.12, 4, 0.68);

  // ---------- angled brick pier and chimneys ----------
  prisma([[8.8, 0.6], [9.4, 0.25], [9.4, 1.8], [8.8, 1.8]], S0, 20.25, BR, BRD);
  caja(9.4, 10.2, S0, 20.25, 0.25, 1.8, 'ladrillo', BR2);
  caja(8.95, 10.1, 20.2, 21.2, 0.4, 1.55, 'ladrillo', BR);
  caja(8.88, 10.17, 20.45, 20.57, 0.33, 1.62, 'ladrillo', BR2);
  caja(8.88, 10.17, 21.2, 21.4, 0.33, 1.62, 'ladrillo', BRD);
  for (let k = 0; k < 2; k++) {
    pano('frente', 9.12 + k * 0.46, 9.46 + k * 0.46, 20.7, 21.1, 0.38, 'liso', 0x1d1815);
    pano('izq', 0.58 + k * 0.45, 0.9 + k * 0.45, 20.7, 21.1, 8.93, 'liso', 0x1d1815);
    pano('der', 0.58 + k * 0.45, 0.9 + k * 0.45, 20.7, 21.1, 10.12, 'liso', 0x1d1815);
  }
  caja(6.7, 7.6, RF - 0.05, 21.0, 3.6, 4.5, 'ladrillo', BR);
  caja(6.63, 7.67, 21.0, 21.15, 3.53, 4.57, 'ladrillo', BRD);
  pano('frente', 6.83, 7.08, 20.55, 20.9, 3.58, 'liso', 0x1d1815);
  pano('frente', 7.22, 7.47, 20.55, 20.9, 3.58, 'liso', 0x1d1815);

  // stair and lift housing on the roof
  caja(6.0, 9.6, RF - 0.1, 21.2, 12.0, 16.2, 'ladrillo', BR);
  caja(5.92, 9.68, 21.2, 21.35, 11.92, 16.28, 'concreto', ROOF);
  pano('fondo', 6.5, 7.4, RF, 20.95, 16.22, 'metal', 0x55524d);

  // ---------- ground floor, recessed under the bays ----------
  caja(4.4, 7.8, 0, 2.85, 1.5, 1.65, 'metal', 0x25211e);
  for (let h = 0; h < 2; h++) {
    const a = 4.48 + h * 1.65, b = a + 1.59;
    caja(a, b, 0.05, 2.77, 1.45, 1.55, 'liso', WOOD);
    for (let x = a + 0.12; x < b - 0.03; x += 0.133)
      pano('frente', x, x + 0.025, 0.05, 2.77, 1.435, 'liso', WOOD2);
  }
  ventana('frente', 7.95, 8.65, 0.03, 2.8, 1.6, { vidrio: DARK, marco: 0x2b2825 });
  ventana('frente', 8.65, 9.4, 0.03, 2.8, 1.6, { vidrio: DARK, marco: 0x2b2825 });
  caja(8.57, 8.61, 0.9, 1.5, 1.48, 1.56, 'metal', 0xb0aca4);
  pano('frente', 9.5, 9.75, 2.2, 2.4, 1.57, 'liso', 0xe4e2dc);
  pano('frente', 9.5, 9.75, 1.9, 2.05, 1.57, 'liso', 0x3a3a3a);
  ventana('frente', 9.95, 10.75, 1.1, 2.75, 1.6, { vidrio: DARK, marco: MARCO });
  ventana('frente', 11.1, 11.5, 0.35, 2.85, 1.6, { vidrio: CURT, marco: MARCO });
  ventana('frente', 11.5, 13.1, 0.35, 2.85, 1.6, { vidrio: CURT, marco: MARCO });
  for (let x = 11.65; x < 13.0; x += 0.16)
    pano('frente', x, x + 0.03, 0.45, 2.75, 1.55, 'liso', 0xa8aaa6);

  // lettering on the first band
  aviso('frente', 5.0, 7.3, 3.26, 3.5, 0.56, 'CARRERA 12 Nº 79-30', { fondo: BR, tinta: 0x211a17 });
  aviso('frente', 7.85, 8.72, 3.16, 3.54, 0.555, 'MARBELLA Real', { fondo: 0x3a2822, tinta: 0xe2d3bf });
  aviso('frente', 8.05, 8.52, 3.58, 3.7, 0.555, 'EDIFICIO', { fondo: BR, tinta: 0x211a17 });

  // lower garage door on the left step
  caja(1.8, 2.95, 0, 2.3, 6.57, 6.7, 'liso', WOOD);
  for (let x = 1.9; x < 2.9; x += 0.14) pano('frente', x, x + 0.025, 0, 2.3, 6.555, 'liso', WOOD2);
  caja(1.72, 3.0, 2.3, 2.48, 6.54, 6.75, 'concreto', 0xa19a8f);

  // ---------- side and back windows ----------
  const iA = eje([3.47, 1.7], [2.9, 6.7]);
  const iB = eje([1.68, 6.62], [2.26, 15.1]);
  const iC = eje([0.08, 15.05], [0.76, 22.93]);
  const fC = eje([0.76, 22.93], [4.66, 22.9]);
  const fE = eje([5.06, 26.72], [9.24, 26.52]);
  const fD = eje([9.24, 24.94], [13.02, 24.93]);
  const dC = eje([12.9, 22.9], [12.38, 15.0]);
  const tonos = [DARK, SKY, DARK, CURT, GREY, SKY];
  for (let i = 0; i < 6; i++) {
    const y = Y0 + H * i, t = y + WH, c = tonos[i], d = tonos[(i + 2) % 6];
    ventOb(iA, 1.0, 3.9, y, t, [0.17, 0.83], c);
    ventOb(iB, 1.3, 2.3, y + 0.65, t, [0.5], d);
    ventOb(iB, 4.4, 6.8, y, t, [0.2, 0.8], c);
    ventOb(iC, 1.2, 2.2, y + 0.65, t, [0.5], c);
    ventOb(iC, 4.4, 6.6, y, t, [0.2, 0.8], d);
    ventOb(fC, 0.9, 3.0, y, t, [0.25, 0.75], c);
    ventOb(fE, 0.8, 3.4, y, t, [0.2, 0.8], d);
    ventOb(fD, 1.0, 2.8, y, t, [0.5], c);
    ventOb(dC, 3.0, 4.2, y + 0.65, t, [0.5], d);
  }
  ventOb(iB, 4.4, 6.8, 1.0, 2.5, [0.5], DARK);
  ventOb(iC, 4.4, 6.6, 1.0, 2.5, [0.5], DARK);
  ventOb(fE, 0.8, 3.4, 0.9, 2.5, [0.5], DARK);
  panel(fD, 1.2, 2.2, 0, 2.2, 0.03, 'metal', 0x4a4540);
}

export const medidas = { ancho: 14.8, fondo: 21.1, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d0c6, BL2 = 0xc4c1b6, VE = 0x43573c, VEO = 0x35472f, AM = 0xb3b087;
  const OSC = 0x4b4c48, MAR = 0x2f2c29, VID = 0x4d5a62, VCL = 0x9aa2a3, PER = 0x7f8c94;
  const GRIS = 0x9b9a92, NEG = 0x24262a, MOR = 0x5a3560;
  const filas = [3.8, 6.5, 9.2, 11.9], HV = 1.28, TOP = 14.7;

  // ---------- helpers for oblique walls ----------
  const LN = z => 14.78 - (z - 5.5) * 0.11594;
  const prisma = (p, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], m, c);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], m, c);
  };
  const lado = (z0, z1, off, y0, y1, m, c) =>
    prisma([[11, z0], [LN(z0) - off, z0], [LN(z1) - off, z1], [11, z1]], y0, y1, m, c);
  const panel = (P, Q, t0, t1, y0, y1, s, m, c) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * s, nz = -dx / L * s;
    const ax = P[0] + dx * t0 + nx, az = P[1] + dz * t0 + nz;
    const bx = P[0] + dx * t1 + nx, bz = P[1] + dz * t1 + nz;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], m, c);
  };
  const vo = (P, Q, y0, y1, n, vid) => {
    const L = Math.sqrt((Q[0] - P[0]) ** 2 + (Q[1] - P[1]) ** 2), g = 0.07, tg = g / L;
    panel(P, Q, 0, 1, y0, y1, 0.02, 'vidrio', vid);
    panel(P, Q, 0, 1, y0, y0 + g, 0.04, 'metal', MAR);
    panel(P, Q, 0, 1, y1 - g, y1, 0.04, 'metal', MAR);
    for (let i = 0; i <= n; i++) {
      const t = i / n * (1 - tg);
      panel(P, Q, t, t + tg, y0, y1, 0.04, 'metal', MAR);
    }
  };
  const vLado = (z0, z1, off, y0, y1, n, vid) =>
    vo([LN(z0) - off, z0], [LN(z1) - off, z1], y0, y1, n, vid);

  // ---------- main body ----------
  caja(0, 11.2, 0, 14.4, 3.85, 20.9, 'concreto', BL);

  // ---------- recessed left strip ----------
  caja(0, 0.7, 0, TOP, 3.42, 3.9, 'concreto', BL);
  caja(0.7, 3.05, 0, 13.9, 3.72, 3.9, 'liso', VE);
  caja(0.7, 3.05, 13.9, TOP, 3.42, 3.9, 'concreto', BL);
  filas.forEach((y, i) => {
    ventana('frente', 0.85, 2.75, y - 0.05, y + HV, 3.72, { marco: MAR, vidrio: i === 1 ? VCL : VID, nx: 2 });
    caja(0.75, 2.85, y - 0.13, y - 0.05, 3.62, 3.74, 'liso', VEO);
  });

  // ---------- projecting front block ----------
  caja(3.12, 9.88, 2.2, 14.3, 0.24, 3.9, 'liso', BL2);
  caja(3, 3.3, 0, TOP, 0.1, 3.9, 'concreto', BL);
  // garage level, set back under the first band
  caja(3.2, 9.7, 0, 2.25, 0.75, 3.9, 'liso', 0x3a3b39);
  caja(9.35, 9.9, 0, 2.25, 0.5, 3.9, 'liso', VE);
  for (let i = 0; i < 34; i++) {
    const x = 3.34 + i * 0.177;
    caja(x, x + 0.11, 0, 2.2, 0.55, 0.62, 'liso', 0xb4b4ae);
  }
  caja(3.3, 9.35, 0.35, 0.45, 0.6, 0.76, 'metal', GRIS);
  caja(3.3, 9.35, 1.75, 1.85, 0.6, 0.76, 'metal', GRIS);
  caja(6.25, 6.4, 0, 2.2, 0.5, 0.76, 'liso', GRIS);

  // white bands between the window rows
  const bandas = [[2.2, 3.8], [5.08, 6.5], [7.78, 9.2], [10.48, 11.9], [13.18, 14.35]];
  bandas.forEach((b, i) => {
    caja(3, 10, b[0], b[1], 0.1, 3.75, 'concreto', BL);
    if (i < 4) {
      caja(3.25, 10, b[1] - 0.05, b[1] + 0.02, 0.05, 0.26, 'liso', 0x77746b);
      caja(9.8, 10, b[1] - 0.05, b[1] + 0.021, 0.26, 3.7, 'liso', 0x77746b);
    }
    caja(3.3, 9.98, b[0] - 0.03, b[0] + 0.05, 0.07, 0.25, 'liso', 0x8f8c82);
  });
  // terrace parapet
  caja(3, 10, 14.35, TOP, 0.1, 0.3, 'concreto', BL);
  caja(9.8, 10, 14.35, TOP, 0.3, 3.75, 'concreto', BL);
  caja(3, 10, TOP, TOP + 0.06, 0.06, 0.34, 'liso', 0x6d6b63);
  caja(9.76, 10, TOP, TOP + 0.06, 0.34, 3.75, 'liso', 0x6d6b63);

  filas.forEach((y, i) => {
    const y1 = y + HV;
    if (i === 0) {
      ventana('frente', 3.35, 5.1, y, y1, 0.24, { marco: MAR, vidrio: PER });
      ventana('frente', 5.1, 7.1, y, y1, 0.24, { marco: MAR, vidrio: PER });
      ventana('frente', 7.75, 9.85, y, y1, 0.24, { marco: MAR, vidrio: PER, nx: 2 });
      // roller shutter slats
      for (let k = 1; k < 7; k++) caja(3.45, 5.03, y + k * 0.175, y + k * 0.175 + 0.02, 0.17, 0.25, 'liso', 0x67737b);
    } else if (i === 3) {
      ventana('frente', 3.35, 7.1, y, y1, 0.24, { marco: MAR, vidrio: VID });
      ventana('frente', 7.75, 9.85, y, y1, 0.24, { marco: MAR, vidrio: 0x5d666a, nx: 2 });
    } else {
      ventana('frente', 3.35, 3.95, y, y1, 0.24, { marco: MAR, vidrio: i === 1 ? VCL : VID });
      ventana('frente', 3.95, 5.4, y, y1, 0.24, { marco: MAR, vidrio: VID });
      ventana('frente', 5.4, 7.1, y, y1, 0.24, { marco: MAR, vidrio: i === 1 ? 0x7d8687 : VID, nx: 2 });
      ventana('frente', 7.75, 9.85, y, y1, 0.24, { marco: MAR, vidrio: i === 1 ? VCL : 0x6b777d, nx: i === 1 ? 1 : 2 });
    }
    caja(7.1, 7.75, y, y1, 0.17, 0.3, 'liso', AM);
    // the right-hand window turns the corner
    ventana('der', 0.32, 3.45, y, y1, 9.88, { marco: MAR, vidrio: i === 0 ? PER : i === 1 ? VCL : VID, nx: 2 });
  });

  // purple flower logo on the first window row, and the list of services
  caja(5.2, 7.0, 3.9, 4.98, 0.13, 0.25, 'liso', PER);
  for (let k = 0; k < 10; k++) {
    const a = (k + 0.5) * Math.PI / 5, c = Math.cos(a), s = Math.sin(a), cx = 6.1, cy = 4.5;
    const f = (r, w) => [cx + c * r * 1.15 - s * w, cy + s * r + c * w, 0.12];
    cuad(f(0.08, 0), f(0.24, 0.075), f(0.38, 0), f(0.24, -0.075), 'liso', MOR);
  }
  caja(5.75, 6.45, 4.0, 4.05, 0.11, 0.14, 'liso', MOR);
  caja(7.9, 9.1, 3.9, 4.98, 0.13, 0.25, 'liso', 0x87959b);
  for (let k = 0; k < 7; k++)
    pano('frente', 8.0, 8.65 + (k * 3 % 5) * 0.08, 4.05 + k * 0.12, 4.09 + k * 0.12, 0.12, 'liso', 0xe4e6e4);
  caja(5.55, 5.85, 3.55, 3.75, 0.02, 0.12, 'metal', 0x55585a);

  // ---------- green chamfered corner ----------
  const C0 = [13.15, 3.7], C1 = [14.76, 5.55];
  prisma([[9.9, 3.7], C0, C1, [9.9, 5.55]], 0, 14.75, 'liso', VE);
  prisma([[9.9, 5.55], C1, [LN(6.1), 6.1], [9.9, 6.1]], 0, 14.75, 'liso', VE);
  caja(10, 13.05, 2.2, 3.72, 3.66, 3.75, 'concreto', BL);
  caja(10.1, 13, 0, 2.15, 3.67, 3.72, 'liso', 0x3a3b39);
  for (let i = 0; i < 16; i++) caja(10.12 + i * 0.18, 10.23 + i * 0.18, 0, 2.15, 3.64, 3.7, 'liso', 0xb4b4ae);
  filas.forEach((y, i) => {
    const vid = i === 0 ? PER : i === 1 ? VCL : VID;
    ventana('frente', 10.65, 12.85, y, y + HV, 3.7, { marco: MAR, vidrio: vid, nx: 2 });
    const q = t => [C0[0] + (C1[0] - C0[0]) * t, C0[1] + (C1[1] - C0[1]) * t];
    vo(q(0.08), q(0.9), y, y + HV, 2, vid);
  });

  // ---------- right side: entrance level ----------
  lado(6.1, 15.6, 1.8, 0, 5.3, 'liso', 0x4a4a47);
  lado(6.1, 7.3, 0.35, 0, 5.3, 'liso', VEO);
  lado(7.3, 15.6, 0.6, 0, 0.3, 'concreto', GRIS);
  for (let k = 1; k < 5; k++) lado(8.2, 10.6, 0.6 + k * 0.24, 0.3 * k, 0.3 * (k + 1), 'concreto', GRIS);
  lado(10.6, 15.6, 0.45, 0.3, 1.7, 'liso', 0x55554f);
  lado(10.6, 15.6, 0.08, 1.7, 2.7, 'concreto', BL);
  vLado(7.4, 8.4, 1.8, 1.5, 4.9, 1, NEG);
  vLado(8.4, 10.4, 1.8, 1.5, 4.9, 2, 0x39424a);
  vLado(10.6, 15.4, 1.8, 2.7, 4.9, 4, NEG);
  lado(15.1, 15.6, 0.15, 2.7, 5.2, 'concreto', BL);
  lado(6.9, 11.6, 0.03, 5.0, 5.28, 'liso', VE);

  // ---------- right side: upper floors ----------
  lado(6.1, 10.5, 0.5, 5.25, 14.6, 'concreto', BL);
  lado(10.5, 15.6, 0.17, 5.25, 14.3, 'liso', BL2);
  lado(15.6, 19.28, 0.47, 0, 14.3, 'liso', BL2);
  lado(15.6, 19.28, 0.32, 0, 3.8, 'concreto', BL);
  const bl = [[5.2, 6.5], [7.78, 9.2], [10.48, 11.9], [13.18, 14.65]];
  bl.forEach(b => {
    lado(6.95, 9.95, 0.2, b[0], b[1], 'concreto', BL);
    lado(10.5, 15.6, 0.02, b[0], b[1], 'concreto', BL);
    lado(15.6, 19.28, 0.32, b[0], b[1], 'concreto', BL);
    lado(6.95, 9.95, 0.17, b[1] - 0.06, b[1] + 0.01, 'liso', 0x77746b);
    lado(10.5, 15.6, 0, b[1] - 0.06, b[1] + 0.01, 'liso', 0x77746b);
    lado(15.6, 19.28, 0.29, b[1] - 0.06, b[1] + 0.01, 'liso', 0x77746b);
  });
  filas.forEach((y, i) => {
    const y1 = y + HV - 0.02, vid = i === 1 ? VCL : VID;
    if (i > 0) {
      lado(7.05, 9.85, 0.35, y, y1, 'liso', BL2);
      vLado(7.05, 9.85, 0.35, y, y1, 2, vid);
      vLado(10.6, 12.6, 0.17, y, y1, 2, VID);
      panel([LN(12.6) - 0.17, 12.6], [LN(13.7) - 0.17, 13.7], 0, 1, y, y1, 0.03, 'liso', AM);
      vLado(13.7, 15.5, 0.17, y, y1, 2, vid);
    }
    vLado(15.7, 17.3, 0.47, y, y1, 2, VID);
    panel([LN(17.3) - 0.47, 17.3], [LN(18) - 0.47, 18], 0, 1, y, y1, 0.03, 'liso', AM);
    vLado(18, 19.2, 0.47, y, y1, 1, vid);
  });

  // ---------- fifth floor, set back ----------
  caja(0, 6.4, 14.3, 17, 3.75, 19.5, 'concreto', BL2);
  caja(0, 6.4, 15.55, 17.1, 3.45, 3.95, 'concreto', BL);
  caja(0, 6.4, 17.1, 17.16, 3.42, 3.98, 'liso', 0x6d6b63);
  ventana('frente', 1.2, 2.6, 14.72, 15.5, 3.75, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('frente', 3.6, 6.1, 14.5, 15.5, 3.75, { marco: MAR, vidrio: VID, nx: 3 });

  caja(6.4, 9.3, 14.3, 16.4, 2.4, 6, 'concreto', BL);
  caja(6.4, 12.2, 14.3, 16.4, 4.7, 19, 'concreto', BL);
  ventana('frente', 7.2, 9.1, 14.75, 16.05, 2.4, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('der', 2.6, 4.5, 14.75, 16.05, 9.3, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('frente', 9.6, 12.0, 14.75, 16.05, 4.7, { marco: MAR, vidrio: VID, nx: 2 });
  [[5, 7.2], [8, 10.2], [11.2, 13.6], [14.6, 17]].forEach(w =>
    ventana('der', w[0], w[1], 14.75, 16.05, 12.2, { marco: MAR, vidrio: VID, nx: 2 }));
  // lower eave
  caja(6.7, 9.95, 16.35, 16.62, 1.5, 5.5, 'concreto', OSC);
  prisma([[9.9, 3.8], [12.7, 3.8], [13.9, 5.5], [9.9, 5.5]], 16.35, 16.62, 'concreto', OSC);
  prisma([[9.9, 5.5], [13.9, 5.5], [13.6, 8.2], [9.9, 8.2]], 16.35, 16.62, 'concreto', OSC);
  caja(12.1, 12.9, 16.35, 16.55, 8.2, 19, 'concreto', OSC);
  // white cross walls on the side terrace
  [7.6, 10.7, 14.1].forEach(z => caja(12.1, 13.1, 14.3, 16.4, z, z + 0.22, 'concreto', BL));

  // ---------- top floor ----------
  caja(1, 11.7, 16.4, 18.55, 5, 11.5, 'concreto', BL);
  caja(7, 9, 16.4, 18.55, 2.9, 5.2, 'concreto', BL);
  caja(3, 11.5, 16.4, 17.95, 11.5, 18, 'concreto', BL2);
  ventana('frente', 1.6, 3.4, 17.05, 18.35, 5, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('frente', 3.8, 6.4, 17.05, 18.35, 5, { marco: MAR, vidrio: VID, nx: 3 });
  ventana('frente', 7.4, 8.9, 17, 18.3, 2.9, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('der', 3.1, 4.8, 17, 18.3, 9, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('frente', 9.4, 11.5, 17, 18.3, 5, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('der', 5.2, 7.6, 17, 18.3, 11.7, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('der', 8.5, 10.8, 17, 18.3, 11.7, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('der', 12.2, 14.4, 16.75, 17.75, 11.5, { marco: MAR, vidrio: VID, nx: 2 });
  ventana('der', 15.2, 17.4, 16.75, 17.75, 11.5, { marco: MAR, vidrio: VID, nx: 2 });
  // upper roof slabs with deep eaves
  caja(0.5, 12.7, 18.5, 18.8, 4.1, 11.8, 'concreto', OSC);
  caja(6.8, 9.9, 18.5, 18.8, 1.8, 4.1, 'concreto', OSC);
  caja(2.6, 12.5, 17.9, 18.18, 11.8, 18.6, 'concreto', OSC);
  techo(0.7, 12.5, 4.3, 11.6, 18.82, 'concreto', 0x7b7a73);
  techo(2.8, 12.3, 12, 18.4, 18.2, 'concreto', 0x7b7a73);

  // chimney wall: green towards the left, bare render elsewhere
  caja(6.25, 6.95, 14.3, 19.82, 1.3, 3.5, 'concreto', 0xaaa89f);
  pano('izq', 1.3, 3.5, 14.35, 19.8, 6.24, 'liso', VE);
  pano('frente', 6.25, 6.95, 14.35, 16.4, 1.29, 'liso', VE);
  caja(6.2, 7, 19.8, 19.9, 1.25, 3.55, 'concreto', 0x77766f);

  // ---------- back (inferred) ----------
  filas.forEach(y => {
    [[1, 3], [4.2, 5.4], [6.4, 7.6], [8.6, 10.6]].forEach(w =>
      ventana('fondo', w[0], w[1], y, y + HV, 20.9, { marco: MAR, vidrio: VID, nx: 2 }));
  });
  caja(0, 11.2, 14.35, TOP, 20.7, 20.9, 'concreto', BL);
  caja(0, 0.2, 14.35, TOP, 19.4, 20.9, 'concreto', BL);
  ventana('fondo', 1.5, 4.5, 14.9, 16.1, 19.5, { marco: MAR, vidrio: VID, nx: 3 });
  ventana('fondo', 7.5, 10.5, 14.9, 16.1, 19, { marco: MAR, vidrio: VID, nx: 3 });
}

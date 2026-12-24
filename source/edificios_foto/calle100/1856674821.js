export const medidas = { ancho: 15, fondo: 27, alto: 14.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8c5342, BR2 = 0x7a4638, BL = 0xd9d5cc, CR = 0xd8ceab, CR2 = 0x9c9274;
  const MA = 0xd6d6d1, VI = 0x66737a, VC = 0x9aa3a4, OS = 0x3b4248, GR = 0x8b8d8c, AT = 0x77736c;
  const YB = 2.8, YT = 11.7, YA = 12.75, YL = 6.8;
  const D = 14.8, DG = 14.65;
  const filas = [4.1, 6.7, 9.3], HV = 1.35;

  // stepped front bays: [x0, x1, zFront, zBack, winX0, winX1]
  const bays = [
    [3.4, 7.8, 2.2, 15.4, 5.35, 7.35],
    [7.8, 11.4, 4.3, 22.25, 8.5, 10.7],
    [11.4, D, 6.4, 22.25, 12.0, 14.2]
  ];

  // ---------- massing ----------
  bays.forEach((b, i) => {
    const xg = i === 2 ? DG : b[1];
    caja(b[0], xg, 0, YB, b[2], b[3], 'ladrillo', BR2);
    caja(b[0], b[1], YB, YT, b[2], b[3], 'ladrillo', BR);
    // glazed attic
    caja(b[0] + 0.1, b[1] - 0.1, YT, YA, b[2] + 0.1, b[3] - 0.1, 'concreto', AT);
    caja(b[0], b[1], YA, YA + 0.12, b[2], b[3], 'concreto', 0xaaa9a3);
    caja(b[0], b[1], YT, YT + 0.1, b[2] - 0.03, b[3], 'concreto', 0x6e5a50);
  });
  // rear left part of the main block
  caja(4.9, 7.8, 0, YT, 15.4, 22.25, 'ladrillo', BR);
  caja(5.0, 7.9, YT, YA, 15.3, 22.15, 'concreto', AT);
  caja(4.9, 7.8, YA, YA + 0.12, 15.4, 22.25, 'concreto', 0xaaa9a3);
  // low left wing
  caja(0.75, 3.4, 0, YL, 0.65, 15.4, 'ladrillo', BR);
  caja(0.72, 3.4, YL, YL + 0.12, 0.6, 15.42, 'concreto', 0x9a8d82);
  // low rear wing
  caja(4.9, DG, 0, YB, 22.25, 26.65, 'ladrillo', BR2);
  caja(4.9, D, YB, YL, 22.25, 26.65, 'ladrillo', BR);
  caja(4.88, D + 0.03, YL, YL + 0.12, 22.25, 26.68, 'concreto', 0x9a8d82);

  // ---------- white band above the ground floor ----------
  const b0 = 2.62, b1 = 2.86;
  caja(0.72, 3.4, b0, b1, 0.54, 1.2, 'liso', BL);
  caja(3.4, 7.8, b0, b1, 2.08, 2.8, 'liso', BL);
  caja(7.4, 7.86, b0, b1, 2.08, 4.4, 'liso', BL);
  caja(7.8, 11.4, b0, b1, 4.18, 4.9, 'liso', BL);
  caja(11, 11.46, b0, b1, 4.18, 6.5, 'liso', BL);
  caja(11.4, 14.94, b0, b1, 6.27, 7, 'liso', BL);
  caja(14.3, 14.94, b0, b1, 6.27, 26.65, 'liso', BL);

  // ---------- stepped front: windows ----------
  bays.forEach((b, i) => {
    filas.forEach((y, j) => {
      ventana('frente', b[4], b[5], y, y + HV, b[2],
        { vidrio: j === 2 ? VC : VI, marco: MA, saliente: 0.12, nx: 3 });
      const low = j === 0 ? b1 : y - 2.6 + HV;
      pano('frente', b[4], b[4] + 0.32, Math.max(low, y - 0.95), y, b[2] - 0.025, 'liso', BL);
      pano('frente', b[4] - 0.05, b[5] + 0.05, y - 0.1, y, b[2] - 0.035, 'concreto', 0xb5aea4);
    });
    // attic glazing on front and on the returns
    ventana('frente', b[0] + 0.12, b[1] - 0.12, YT + 0.1, YA, b[2] + 0.1,
      { vidrio: 0x7d8686, marco: 0xb4b4ae, nx: 5, grosor: 0.05 });
    if (i < 2) ventana('der', b[2] + 0.15, bays[i + 1][2], YT + 0.1, YA, b[1] - 0.1,
      { vidrio: 0x7d8686, marco: 0xb4b4ae, nx: 3, grosor: 0.05 });
  });
  // low left wing front
  ventana('frente', 1.5, 2.9, 4.1, 5.45, 0.65, { vidrio: VI, marco: MA, nx: 2 });

  // cream slatted door / gate
  const porton = (cara, a0, a1, y1, p, n) => {
    const s = cara === 'der' ? 1 : -1;
    pano(cara, a0, a1, 0.03, y1, p + s * 0.03, 'metal', CR);
    const w = (a1 - a0) / n;
    for (let k = 0; k < n; k++) {
      pano(cara, a0 + w * (k + 0.32), a0 + w * (k + 0.68), 0.18, y1 * 0.47, p + s * 0.045, 'liso', CR2);
      pano(cara, a0 + w * (k + 0.32), a0 + w * (k + 0.68), y1 * 0.53, y1 - 0.12, p + s * 0.045, 'liso', CR2);
    }
  };
  porton('frente', 1.2, 2.9, 2.4, 0.65, 6);
  porton('frente', 3.8, 4.9, 2.4, 2.2, 4);
  ventana('frente', 5.35, 7.35, 0.95, 2.4, 2.2, { vidrio: VI, marco: CR, nx: 5 });
  ventana('frente', 8.4, 10.8, 0.95, 2.4, 4.3, { vidrio: VI, marco: MA, nx: 5, ny: 2 });
  ventana('frente', 12, 14.2, 0.95, 2.4, 6.4, { vidrio: VI, marco: MA, nx: 5, ny: 2 });

  // ---------- long right facade ----------
  filas.forEach((y, j) => {
    const g = j === 2 ? VC : VI;
    ventana('der', 6.85, 8.0, y, y + HV, D, { vidrio: j === 1 ? 0x4c4a66 : g, marco: MA, nx: 2 });
    ventana('der', 10.6, 13.6, y, y + HV, D, { vidrio: j === 1 ? OS : g, marco: MA, nx: 4, saliente: 0.1 });
    ventana('der', 13.75, 16.8, y, y + HV, D, { vidrio: g, marco: MA, nx: 4, saliente: 0.1 });
    ventana('der', 18.35, 21.5, y, y + HV, D, { vidrio: g, marco: MA, nx: 4, saliente: 0.1 });
    pano('der', 10.6, 16.8, y - 0.09, y, D + 0.03, 'concreto', 0xb5aea4);
    pano('der', 18.35, 21.5, y - 0.09, y, D + 0.03, 'concreto', 0xb5aea4);
    [10.6, 16.45, 21.15].forEach(z =>
      pano('der', z, z + 0.35, y - 0.95, y, D + 0.04, 'liso', BL));
  });
  // window bars on the first upper floor
  [[10.6, 16.8], [18.35, 21.5], [23.5, 25]].forEach(r => {
    const n = Math.round((r[1] - r[0]) / 0.3);
    for (let k = 1; k < n; k++) {
      const z = r[0] + (r[1] - r[0]) * k / n;
      pano('der', z - 0.015, z + 0.015, 4.12, 5.43, D + 0.11, 'metal', 0xc4c4be);
    }
  });
  ventana('der', 23.5, 25.0, 4.1, 5.45, D, { vidrio: VI, marco: MA, nx: 3 });

  // ground floor
  ventana('der', 7.1, 10.1, 0.95, 2.4, DG, { vidrio: VI, marco: MA, nx: 6, ny: 2 });
  ventana('der', 10.4, 13.4, 0.95, 2.4, DG, { vidrio: VI, marco: MA, nx: 6, ny: 2 });
  ventana('der', 14.0, 16.3, 0.03, 2.45, DG, { vidrio: OS, marco: CR, nx: 6, ny: 2, grosor: 0.1 });
  porton('der', 17.2, 19.9, 2.45, DG, 8);
  porton('der', 20.2, 22.8, 2.45, DG, 8);
  porton('der', 23.1, 26.2, 2.45, DG, 8);

  // building name and small plate
  aviso('der', 14.9, 16.9, 3.0, 3.6, D + 0.03, 'KALAMA', { fondo: BR, tinta: 0x2a1d1a });
  aviso('der', 7.6, 8.3, 3.15, 3.55, D + 0.03, '83', { fondo: 0x4a4c4c, tinta: 0xe8e8e8 });

  // attic glazing on the right facade
  ventana('der', 6.55, 10.4, YT + 0.1, YA, D - 0.1, { vidrio: 0x7d8686, marco: 0xb4b4ae, nx: 6, grosor: 0.05 });
  ventana('der', 10.6, 13.4, YT + 0.1, YA, D - 0.1, { vidrio: 0x6b7375, marco: 0x9b9a94, nx: 4, grosor: 0.05 });
  ventana('der', 17.2, 20.0, YT + 0.1, YA, D - 0.1, { vidrio: 0x7d8686, marco: 0xb4b4ae, nx: 4, grosor: 0.05 });
  pano('der', 20.1, 22.1, YT + 0.1, YA, D - 0.07, 'liso', 0xb9bab6);
  // taller glazed room
  caja(11.6, D - 0.05, YT, 13.4, 13.6, 17.1, 'concreto', 0xb9bab6);
  ventana('der', 13.7, 17.0, YT + 0.25, 13.3, D - 0.05, { vidrio: 0x8e9a9d, marco: 0xd8d8d3, nx: 3 });
  ventana('frente', 11.8, 14.6, YA + 0.14, 13.35, 13.6, { vidrio: 0x8e9a9d, marco: 0xd8d8d3, nx: 3 });

  // ---------- roof ----------
  const yr = YA + 0.12;
  // brick sheds with sloping tops
  [[5.4, 9.2, 5.2, 8.6, 14.1], [5.4, 9.2, 8.6, 12.4, 14.35]].forEach(s => {
    const [x0, x1, z0, z1, h] = s, h0 = yr + 0.25, zm = z1 - 0.9;
    cuad([x0, h0, z0], [x1, h0, z0], [x1, h, zm], [x0, h, zm], 'ladrillo', 0x84503f);
    cuad([x0, h, zm], [x1, h, zm], [x1, h0, z1], [x0, h0, z1], 'ladrillo', 0x84503f);
    caja(x0, x1, YA, h0, z0, z1, 'ladrillo', BR);
    [x0, x1].forEach(x =>
      cuad([x, h0, z0], [x, h0, z1], [x, h, zm], [x, h, zm - 0.02], 'ladrillo', BR));
  });
  // grey translucent lean-to roof behind the attic glazing
  cuad([9.4, 13.7, 7.6], [9.4, 13.7, 13.4], [14.7, yr, 13.4], [14.7, yr, 7.6], 'metal', GR);
  cuad([9.4, yr, 7.6], [14.7, yr, 7.6], [14.7, yr, 7.6], [9.4, 13.7, 7.6], 'liso', 0x9a9c9a);
  cuad([9.4, yr, 13.4], [14.7, yr, 13.4], [14.7, yr, 13.4], [9.4, 13.7, 13.4], 'liso', 0x9a9c9a);
  pano('izq', 7.6, 13.4, yr, 13.7, 9.4, 'liso', 0x9a9c9a);
  // chimney
  caja(12.3, 13.1, YA, 14.2, 7.9, 8.8, 'ladrillo', BR);
  caja(12.2, 13.2, 14.2, 14.32, 7.8, 8.9, 'ladrillo', BR2);
  caja(12.5, 12.9, 14.32, 14.48, 8.1, 8.6, 'concreto', 0x6b5a52);
  // stair / tank block at the rear
  caja(6.8, 10, YA, 14.0, 16.5, 20, 'ladrillo', BR);
  caja(6.7, 10.1, 14.0, 14.12, 16.4, 20.1, 'concreto', 0x9a9a95);

  // ---------- barrel-vaulted conservatory on the rear terrace ----------
  const cz = 23.95, r = 1.6, yb = YL + 0.1, n = 10, xa = 11.4, xb = 14.7;
  for (let k = 0; k < n; k++) {
    const t0 = Math.PI * k / n, t1 = Math.PI * (k + 1) / n;
    const za = cz - r * Math.cos(t0), ya = yb + 0.65 + r * Math.sin(t0);
    const zb = cz - r * Math.cos(t1), yc = yb + 0.65 + r * Math.sin(t1);
    cuad([xa, ya, za], [xb, ya, za], [xb, yc, zb], [xa, yc, zb], 'metal', 0x75665a);
    [xa, xb].forEach(x => {
      cuad([x, yb + 0.65, za], [x, yb + 0.65, zb], [x, yc, zb], [x, ya, za], 'vidrio', 0x6d625a);
    });
    // arched rim
    const q = 0.9;
    cuad([xb + 0.03, ya, za], [xb + 0.03, yc, zb],
      [xb + 0.03, yb + 0.65 + (yc - yb - 0.65) * q, cz + (zb - cz) * q],
      [xb + 0.03, yb + 0.65 + (ya - yb - 0.65) * q, cz + (za - cz) * q], 'metal', 0x5a4438);
  }
  caja(xa, xb, YL, yb + 0.65, cz - r, cz + r, 'ladrillo', BR);
  [-0.8, 0, 0.8].forEach(d =>
    pano('der', cz + d - 0.03, cz + d + 0.03, yb + 0.65, yb + 0.65 + Math.sqrt(r * r - d * d) * 0.95, xb + 0.04, 'metal', 0x5a4438));
  baranda('der', 25.6, 26.6, YL + 0.12, D - 0.08, { alto: 0.8, color: 0x5a4438 });

  // ---------- back and left sides ----------
  [6.6, 10.4].forEach(x => {
    ventana('fondo', x, x + 2.4, 4.1, 5.45, 26.65, { vidrio: VI, marco: MA, nx: 3 });
    ventana('fondo', x, x + 2.4, 1.0, 2.3, 26.65, { vidrio: VI, marco: MA, nx: 3 });
    ventana('fondo', x, x + 2.4, 9.3, 10.65, 22.25, { vidrio: VC, marco: MA, nx: 3 });
  });
  ventana('fondo', 6.6, 9, 7.3, 8.5, 22.25, { vidrio: VI, marco: MA, nx: 3 });
  ventana('fondo', 5.2, 14.5, YT + 0.1, YA, 22.15, { vidrio: 0x7d8686, marco: 0xb4b4ae, nx: 10, grosor: 0.05 });
  filas.forEach(y =>
    ventana('izq', 17.6, 19.8, y, y + HV, 4.9, { vidrio: VI, marco: MA, nx: 3 }));
  [4.5, 10.5].forEach(z =>
    ventana('izq', z, z + 1.8, 9.3, 10.65, 3.4, { vidrio: VC, marco: MA, nx: 2 }));
  ventana('izq', 2.4, 15.2, YT + 0.1, YA, 3.5, { vidrio: 0x7d8686, marco: 0xb4b4ae, nx: 12, grosor: 0.05 });

  // ---------- low white wall and picket fence along the oblique front ----------
  const pts = [[3.4, 0.65], [5.75, 1.05], [7.8, 2.2], [11.4, 4.3], [14.65, 6.4]];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
    const L = Math.hypot(x1 - x0, z1 - z0);
    const tira = (t0, t1, y0, y1, m, c) => {
      const ax = x0 + (x1 - x0) * t0, az = z0 + (z1 - z0) * t0;
      const bx = x0 + (x1 - x0) * t1, bz = z0 + (z1 - z0) * t1;
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], m, c);
    };
    tira(0, 1, 0, 0.65, 'concreto', 0xcfcdc7);
    tira(0, 1, 0.78, 0.84, 'metal', CR);
    tira(0, 1, 1.2, 1.26, 'metal', CR);
    const m = Math.round(L / 0.28);
    for (let k = 0; k < m; k++) {
      const t = (k + 0.5) / m, w = 0.045 / L;
      tira(t - w, t + w, 0.65, 1.38, 'metal', CR);
    }
  }
}

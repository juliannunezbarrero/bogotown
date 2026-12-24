export const medidas = { ancho: 18, fondo: 31.6, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OR = 0xb5603f, OR2 = 0xa85638, BR = 0x7b4c40, BR2 = 0x6a4139, CAP = 0x4d382f;
  const MA = 0x583828, GL = 0xa9b6bb, GC = 0xc3c8c4, GD = 0x59666c, GRIS = 0x77726c;
  const tops = [4.1, 6.9, 9.7, 12.5];   // top of each parapet band
  const bots = [2.9, 5.7, 8.5, 11.3];   // underside of each band

  // ---------- main volumes ----------
  caja(2.5, 11, 0, 12.4, 1.3, 7.5, 'ladrillo', BR);
  caja(11, 14.15, 2.9, 12.4, 3.2, 7.5, 'ladrillo', BR);
  caja(11, 14.15, 0, 2.9, 5.0, 7.5, 'ladrillo', BR);
  caja(2.5, 14.15, 0, 12.4, 7.5, 31.2, 'concreto', OR);
  // set-back top storey
  caja(2.8, 11, 12.4, 13.6, 2.0, 7.5, 'ladrillo', BR);
  caja(11, 14.0, 12.4, 13.6, 3.6, 7.5, 'ladrillo', BR);
  caja(2.8, 14.0, 12.4, 13.6, 7.5, 31.0, 'concreto', OR);

  // ---------- roof ----------
  caja(2.6, 11, 13.55, 14.4, 1.3, 31.2, 'concreto', OR);
  caja(11, 14.4, 13.55, 14.4, 3.4, 31.2, 'concreto', OR);
  techo(2.8, 11, 1.5, 31, 14.42, 'concreto', GRIS);
  techo(11, 14.2, 3.6, 31, 14.42, 'concreto', GRIS);
  caja(2.6, 10.7, 14.4, 14.7, 1.3, 1.5, 'concreto', OR);
  caja(2.6, 2.8, 14.4, 14.7, 1.5, 31.2, 'concreto', OR);
  caja(14.2, 14.4, 14.4, 14.7, 3.4, 31.2, 'concreto', OR);
  caja(2.8, 14.2, 14.4, 14.7, 31, 31.2, 'concreto', OR);
  // open pergola at the right corner
  caja(11.2, 14.45, 13.65, 14.7, 2.0, 2.2, 'concreto', OR);
  caja(14.25, 14.45, 13.65, 14.7, 2.2, 3.4, 'concreto', OR);
  for (let i = 0; i < 4; i++) {
    const x = 11.75 + i * 0.65;
    caja(x, x + 0.16, 13.85, 14.3, 2.2, 3.4, 'concreto', OR2);
  }
  // chimney
  caja(4.6, 5.5, 14.4, 14.95, 3, 4, 'concreto', OR2);
  caja(4.5, 5.6, 14.95, 15.15, 2.9, 4.1, 'metal', 0x3a3838);
  // round brick tower on the roof
  const N = 12, cx = 12.5, cz = 20, r = 1.5, P = [];
  for (let i = 0; i < N; i++) {
    const a = i * Math.PI * 2 / N;
    P.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
  }
  for (let i = 0; i < N; i++) {
    const a = P[i], b = P[(i + 1) % N];
    cuad([a[0], 14.35, a[1]], [b[0], 14.35, b[1]], [b[0], 15.35, b[1]], [a[0], 15.35, a[1]], 'ladrillo', 0x96604a);
  }
  for (let i = 0; i < 5; i++) {
    const q = [P[i], P[i + 1], P[10 - i], P[11 - i]].map(p => [p[0], 15.35, p[1]]);
    cuad(q[0], q[1], q[2], q[3], 'concreto', GRIS);
  }

  // ---------- main facade: projecting bands ----------
  for (let k = 0; k < 4; k++) {
    const b = bots[k], t = tops[k];
    // left band, returning along the side
    caja(2.4, 4.7, b, t, 0.9, 1.35, 'concreto', OR);
    caja(2.4, 2.55, b, t, 1.35, 5.0, 'concreto', OR);
    caja(2.38, 4.7, t, t + 0.07, 0.86, 1.35, 'liso', CAP);
    caja(2.38, 2.55, t, t + 0.07, 1.35, 5.0, 'liso', CAP);
    // centre band, projecting further
    caja(4.6, 10.65, b, t, 0.45, 1.35, 'concreto', OR);
    caja(4.56, 10.65, t, t + 0.07, 0.4, 1.35, 'liso', CAP);
    // waterspouts
    caja(5.2, 5.36, t - 0.5, t - 0.36, 0.25, 0.45, 'concreto', OR2);
    caja(9.7, 9.86, t - 0.5, t - 0.36, 0.25, 0.45, 'concreto', OR2);
    if (k === 3) caja(3.7, 3.84, t - 0.5, t - 0.36, 0.72, 0.9, 'concreto', OR2);

    // right corner bay
    const rb = k === 0 ? 3.4 : b;
    caja(11.2, 14.45, rb, t, 2.9, 6.0, 'concreto', OR);
    caja(11.2, 14.49, t, t + 0.07, 2.86, 6.0, 'liso', CAP);
    caja(11.7, 11.84, t - 0.5, t - 0.36, 2.72, 2.9, 'concreto', OR2);
  }

  // ---------- main facade: windows of storeys 2 to 4 ----------
  for (let k = 0; k < 3; k++) {
    const y0 = tops[k] + 0.07, y1 = bots[k + 1];
    // left window turning the corner
    ventana('frente', 2.52, 4.1, y0, y1, 1.3, {vidrio: GC, marco: MA});
    ventana('frente', 4.1, 4.53, y0, y1, 1.3, {vidrio: GL, marco: MA});
    ventana('izq', 1.35, 3.0, y0, y1, 2.5, {vidrio: GC, marco: MA});
    // brick pier
    caja(4.55, 5.5, y0, y1, 1.0, 1.35, 'ladrillo', BR);
    // centre window: narrow, two large panes, narrow
    const s = k < 2 ? y0 + 0.36 : y0;
    if (k < 2) ventana('frente', 5.55, 10.55, y0, s, 1.3, {vidrio: GL, marco: MA, nx: 2});
    const g = k === 2 ? 0x8b9a9f : GC;
    ventana('frente', 5.55, 6.0, s, y1, 1.3, {vidrio: g, marco: MA});
    ventana('frente', 6.0, 10.05, s, y1, 1.3, {vidrio: g, marco: MA, nx: 2, grosor: 0.09});
    ventana('frente', 10.05, 10.55, s, y1, 1.3, {vidrio: g, marco: MA});
    // right bay corner glazing
    ventana('frente', 11.35, 11.75, y0, y1, 3.2, {vidrio: GL, marco: MA});
    ventana('frente', 11.75, 14.13, y0, y1, 3.2, {vidrio: GC, marco: MA, ny: k === 0 ? 2 : 1});
    ventana('der', 3.22, 5.7, y0, y1, 14.15, {vidrio: k === 2 ? GD : GC, marco: MA});
  }
  // top storey
  ventana('frente', 2.85, 4.6, 12.57, 13.55, 2.0, {vidrio: GL, marco: 0xb8b2a8, nx: 2});
  ventana('frente', 5.5, 10.5, 12.57, 13.55, 2.0, {vidrio: GC, marco: MA, nx: 4});
  ventana('izq', 2.1, 5.0, 12.57, 13.55, 2.8, {vidrio: GL, marco: MA, nx: 2});
  ventana('frente', 11.4, 13.98, 12.57, 13.55, 3.6, {vidrio: GL, marco: MA, nx: 2});
  ventana('der', 3.62, 5.7, 12.57, 13.55, 14.0, {vidrio: GD, marco: MA});

  // ---------- slanted brick fin ----------
  const f0 = 10.6, f1 = 11.3, H = 15.4, zb = -1.0, zt = 0.95, zf = 4.0;
  for (const x of [f0, f1])
    cuad([x, 0, zb], [x, 0, zf], [x, H, zf - 1.4], [x, H, zt], 'ladrillo', BR2);
  cuad([f0, 0, zb], [f1, 0, zb], [f1, H, zt], [f0, H, zt], 'ladrillo', BR);
  cuad([f0, 0, zf], [f1, 0, zf], [f1, H, zf - 1.4], [f0, H, zf - 1.4], 'ladrillo', BR2);
  cuad([f0, H, zt], [f1, H, zt], [f1, H, zf - 1.4], [f0, H, zf - 1.4], 'ladrillo', BR2);

  // ---------- ground floor, main front ----------
  ventana('frente', 5.0, 5.55, 0.7, 2.75, 1.3, {vidrio: GD, marco: MA, ny: 2});
  ventana('frente', 7.6, 10.4, 1.05, 2.75, 1.3, {vidrio: 0x9da59f, marco: MA, nx: 4});
  ventana('frente', 7.6, 10.4, 0.65, 1.05, 1.3, {vidrio: 0x9da59f, marco: MA, nx: 2});
  caja(7.5, 10.5, 0.53, 0.65, 1.12, 1.35, 'liso', CAP);
  // window security bars
  for (let i = 1; i < 14; i++) {
    const x = 7.6 + i * 0.2;
    pano('frente', x, x + 0.02, 0.65, 2.75, 1.235, 'metal', 0x2e2a28);
  }

  // ---------- low wing on the left with terrace ----------
  caja(0.08, 2.5, 0, 4.0, 1.1, 16.6, 'ladrillo', 0x8a5444);
  caja(0.05, 2.5, 2.85, 4.0, 0.95, 1.15, 'concreto', OR);
  caja(0.05, 2.5, 4.0, 4.07, 0.92, 1.2, 'liso', CAP);
  techo(0.08, 2.5, 1.2, 16.6, 4.02, 'concreto', 0x8a5a48);
  ventana('frente', 0.15, 2.1, 1.2, 2.75, 1.1, {vidrio: 0xaebbb2, marco: MA, nx: 3});
  ventana('frente', 0.15, 2.1, 0.65, 1.2, 1.1, {vidrio: 0xaebbb2, marco: MA, nx: 2});
  caja(0.1, 2.2, 0.53, 0.65, 0.95, 1.15, 'liso', CAP);
  baranda('frente', 0.12, 2.38, 4.07, 1.08, {alto: 1.2, color: 0x2c2a2a, cada: 0.16});
  baranda('izq', 1.1, 16.5, 4.0, 0.14, {alto: 1.2, color: 0x2c2a2a, cada: 0.4});

  // ---------- entrance and canopy ----------
  caja(11.25, 14.45, 2.9, 3.4, 1.9, 3.5, 'concreto', OR);
  caja(11.25, 17.6, 2.9, 3.4, 3.5, 7.35, 'concreto', OR);
  techo(14.5, 17.55, 3.55, 7.3, 3.42, 'concreto', GRIS);
  caja(11.25, 14.1, 0, 0.16, 3.6, 5.05, 'concreto', 0x9a5540);
  caja(11.25, 14.1, 0.16, 0.32, 4.1, 5.05, 'concreto', 0x9a5540);
  pano('frente', 11.3, 14.1, 0.3, 2.9, 4.98, 'concreto', OR);
  ventana('frente', 12.0, 13.7, 0.32, 2.7, 4.98, {vidrio: 0x3a4346, marco: 0x2b2624, nx: 6, ny: 2});
  // orange planter beside the fin
  caja(11.3, 12.3, 0, 0.75, 2.6, 3.4, 'concreto', OR);
  techo(11.36, 12.24, 2.66, 3.34, 0.76, 'liso', 0x3f5a2c);
  // curved brick stair wall
  const M = 7;
  for (let i = 0; i < M; i++) {
    const u = i / M, v = (i + 1) / M;
    const za = 3.5 + 1.6 * u, zc = 3.5 + 1.6 * v;
    const ya = 0.8 + 2.1 * u * u, yc = 0.8 + 2.1 * v * v;
    for (const x of [14.1, 14.4])
      cuad([x, 0, za], [x, 0, zc], [x, yc, zc], [x, ya, za], 'ladrillo', BR);
    cuad([14.1, ya, za], [14.4, ya, za], [14.4, yc, zc], [14.1, yc, zc], 'concreto', OR);
  }
  pano('frente', 14.1, 14.4, 0, 0.8, 3.5, 'concreto', OR);
  // garage access below the canopy
  caja(14.1, 17.6, 0, 2.95, 7.1, 7.35, 'concreto', OR2);
  caja(17.35, 17.6, 0, 2.95, 3.6, 7.1, 'concreto', OR);
  pano('frente', 14.6, 17.2, 0, 2.5, 7.07, 'metal', 0x2d2b2a);
  for (let i = 1; i < 6; i++)
    pano('frente', 14.6, 17.2, i * 0.42, i * 0.42 + 0.03, 7.05, 'metal', 0x55504c);

  // ---------- right side facade ----------
  for (let k = 0; k < 4; k++) {
    const b = bots[k], t = tops[k];
    caja(14.1, 14.32, b, t, 8.2, 31.2, 'concreto', OR);
    caja(14.1, 14.35, t, t + 0.06, 8.2, 31.2, 'liso', CAP);
    const px = k === 3 ? 14.0 : 14.15;
    const y1 = k === 3 ? 13.55 : bots[k + 1];
    for (let j = 0; j < 6; j++) {
      const z = 8.4 + j * 3.8;
      ventana('der', z, z + 3.2, t + 0.06, y1, px, {vidrio: j % 2 ? GL : GD, marco: MA, nx: 4});
    }
  }
  for (let j = 0; j < 5; j++) {
    const z = 9.5 + j * 4.4;
    ventana('der', z, z + 1.8, 1.1, 2.4, 14.15, {vidrio: GD, marco: MA, nx: 2});
  }

  // ---------- left side facade ----------
  for (let k = 0; k < 4; k++) {
    const y = tops[k] + 0.2, px = k === 3 ? 2.8 : 2.5;
    const y1 = k === 3 ? 13.5 : bots[k + 1] - 0.05;
    for (let j = 0; j < 6; j++) {
      const z = 7.9 + j * 3.9;
      ventana('izq', z, z + 2.1, y, y1, px, {vidrio: GL, marco: MA, nx: 2});
    }
  }

  // ---------- back facade ----------
  for (let k = 0; k < 4; k++) {
    const y = tops[k], pz = k === 3 ? 31.0 : 31.2;
    const y1 = k === 3 ? 13.5 : bots[k + 1];
    caja(2.5, 14.15, y - 0.07, y, 31.15, 31.3, 'liso', CAP);
    rejilla(2.9, 13.8, y + 0.1, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.2, a1 - 0.2, b0, b1, pz, {vidrio: GL, marco: MA, nx: 2});
    });
  }
  ventana('fondo', 3.2, 6.2, 0.9, 2.5, 31.2, {vidrio: GD, marco: MA, nx: 3});
  ventana('fondo', 8.0, 9.0, 0.05, 2.3, 31.2, {vidrio: GD, marco: MA});
  ventana('fondo', 10.4, 13.4, 0.9, 2.5, 31.2, {vidrio: GD, marco: MA, nx: 3});
}

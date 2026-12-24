export const medidas = { ancho: 18, fondo: 22.1, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5694c, BR2 = 0x8f5740, BRD = 0x54332a, WH = 0xd9d6cf, CO = 0x9b968c;
  const DK = 0x23262a, SOF = 0xb5b1a8, ROOF = 0x7d7972, TILE = 0x8a4b3a;
  const X1 = 17.9, YB = 4.4, YR = 15.4, YT = 16;
  const sills = [5.7, 8.35, 11.0, 13.65], WHT = 1.42;
  const mir = x => X1 - x;

  // ---------- main volumes ----------
  caja(0, X1, YB, YR, 0.7, 8.9, 'ladrillo', BR);
  caja(0, 2.8, YB, YT, 0.5, 0.7, 'ladrillo', BR);
  caja(mir(2.8), X1, YB, YT, 0.5, 0.7, 'ladrillo', BR);
  caja(0, X1, YR, YT, 0.7, 0.9, 'ladrillo', BR);
  // ground floor, set back under the overhang
  caja(0, 5.4, 0, YB, 1.2, 8.9, 'ladrillo', BR);
  caja(5.4, 8.9, 0, YB, 2.4, 8.9, 'ladrillo', BR);
  caja(8.9, 9.3, 0, YB, 1.2, 8.9, 'ladrillo', BR);
  caja(9.3, 12.7, 1.45, YB, 1.2, 8.9, 'ladrillo', BR);
  caja(9.3, 12.7, 0, 1.45, 1.9, 8.9, 'liso', 0x1b1c1e);
  caja(12.7, X1, 0, YB, 1.2, 8.9, 'ladrillo', BR);
  // neck between the side patios, and rear block
  caja(6.7, 11.8, 0, YR, 8.9, 14.4, 'ladrillo', BR);
  caja(3.4, 6.7, 0, YR, 12.8, 14.4, 'ladrillo', BR);
  caja(0, X1, 0, YR, 14.4, 21.95, 'ladrillo', BR);

  // oblique patio corners: wall A-B, right-angle corner C
  const prisma = (ax, az, bx, bz, cx, cz) => {
    cuad([ax, 0, az], [bx, 0, bz], [bx, YR, bz], [ax, YR, az], 'ladrillo', BR);
    cuad([ax, YR, az], [(ax + bx) / 2, YR, (az + bz) / 2], [bx, YR, bz], [cx, YR, cz], 'concreto', ROOF);
  };
  prisma(3.5, 8.9, 6.7, 10.8, 6.7, 8.9);
  prisma(0, 14.4, 3.4, 12.8, 3.4, 14.4);
  prisma(11.8, 10.7, 17.9, 9.0, 11.8, 8.9);
  prisma(11.8, 12.75, 17.9, 14.4, 11.8, 14.4);

  // ---------- projecting bays with chamfered sides ----------
  const lados = [x => x, mir];
  const box = (f, a, b, y0, y1, z0, z1, m, c) =>
    caja(Math.min(f(a), f(b)), Math.max(f(a), f(b)), y0, y1, z0, z1, m, c);
  const tapa = (f, y, m, c) => {
    cuad([f(2.8), y, 0.5], [f(3.15), y, 0], [f(7.5), y, 0], [f(8.1), y, 0.7], m, c);
    cuad([f(2.8), y, 0.5], [f(8.1), y, 0.7], [f(5), y, 0.7], [f(2.8), y, 0.7], m, c);
  };
  // band following the facade outline
  const banda = (f, pts, y0, y1, out, m, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], A = f(a[0]), B = f(b[0]);
      cuad([A, y0, a[1] - out], [B, y0, b[1] - out], [B, y1, b[1] - out], [A, y1, a[1] - out], m, c);
      cuad([A, y1, a[1] - out], [B, y1, b[1] - out], [B, y1, b[1]], [A, y1, a[1]], m, c);
      cuad([A, y0, a[1] - out], [B, y0, b[1] - out], [B, y0, b[1]], [A, y0, a[1]], m, c);
    }
  };
  const vChaflan = (f, a, b, y0, y1, g) => {
    const P = (t, y, o) => [f(a[0] + (b[0] - a[0]) * t), y, a[1] + (b[1] - a[1]) * t - o];
    cuad(P(0, y0, 0.05), P(1, y0, 0.05), P(1, y1, 0.05), P(0, y1, 0.05), 'metal', DK);
    cuad(P(0.12, y0 + 0.08, 0.08), P(0.88, y0 + 0.08, 0.08), P(0.88, y1 - 0.1, 0.08), P(0.12, y1 - 0.1, 0.08), 'vidrio', g);
  };
  const contorno = [[0.7, 0.5], [2.8, 0.5], [3.15, 0], [7.5, 0], [8.1, 0.7]];
  const completo = [[0, 0.5], [2.8, 0.5], [3.15, 0], [7.5, 0], [8.1, 0.7], [8.95, 0.7]];
  const vidrios = [0xc3cbcd, 0xb4bfc5, 0xc6cdd0, 0xb9c5cb];

  lados.forEach((f, s) => {
    box(f, 3.15, 7.5, YB, YT, 0, 0.7, 'ladrillo', BR);
    cuad([f(2.8), YB, 0.5], [f(3.15), YB, 0], [f(3.15), YT, 0], [f(2.8), YT, 0.5], 'ladrillo', BR2);
    cuad([f(7.5), YB, 0], [f(8.1), YB, 0.7], [f(8.1), YT, 0.7], [f(7.5), YT, 0], 'ladrillo', BR2);
    tapa(f, YT, 'ladrillo', BR2);
    tapa(f, 4.28, 'concreto', SOF);
    cuad([f(0), 4.28, 0.5], [f(2.8), 4.28, 0.5], [f(2.8), 4.28, 0.7], [f(0), 4.28, 0.7], 'concreto', SOF);
    // white slab edge over the ground floor and coping
    banda(f, completo, 4.28, 4.46, 0.07, 'concreto', WH);
    banda(f, completo, YT - 0.1, YT, 0.04, 'ladrillo', BR2);

    sills.forEach((y, n) => {
      const yt = y + WHT, g = vidrios[(n + s) % 4];
      const fa = Math.min(f(0.75), f(2.8)), fb = Math.max(f(0.75), f(2.8));
      const ba = Math.min(f(3.15), f(7.5)), bb = Math.max(f(3.15), f(7.5));
      ventana('frente', fa, fb, y, yt, 0.5, { vidrio: g, marco: DK, grosor: 0.09 });
      ventana('frente', ba, bb, y, yt, 0, { vidrio: g, marco: DK, grosor: 0.09, nx: 2 });
      vChaflan(f, [2.8, 0.5], [3.15, 0], y, yt, 0x59636a);
      vChaflan(f, [7.5, 0], [8.1, 0.7], y, yt, 0x9aa5aa);
      banda(f, contorno, yt, yt + 0.09, 0.12, 'concreto', WH);
      banda(f, contorno, y - 0.17, y, 0.06, 'ladrillo', BR2);
    });

    // toothed brick at the folds of every brick band
    const tramos = [[4.55, 5.5]];
    for (let n = 0; n < 3; n++) tramos.push([sills[n] + WHT + 0.14, sills[n + 1] - 0.2]);
    tramos.push([sills[3] + WHT + 0.14, YT - 0.12]);
    tramos.forEach(([a, b]) => {
      const k = Math.floor((b - a) / 0.15);
      for (let i = 0; i < k; i++) {
        const y = a + 0.03 + i * 0.15;
        [[2.8, 0.5], [3.15, 0], [7.5, 0], [8.1, 0.7]].forEach(p =>
          box(f, p[0] - 0.05, p[0] + 0.05, y, y + 0.075, p[1] - 0.04, p[1] + 0.07, 'ladrillo', BRD));
      }
    });
    // toothed outer corners
    for (let y = 4.6; y < 15.8; y += 0.2)
      box(f, 0, 0.09, y, y + 0.09, 0.46, 0.55, 'ladrillo', BRD);
  });
  // soffit of the overhang
  cuad([0, 4.28, 0.7], [X1, 4.28, 0.7], [X1, 4.28, 2.4], [0, 4.28, 2.4], 'concreto', SOF);

  // ---------- ground floor windows with diamond grilles ----------
  const rombos = (a0, a1, y0, y1, z, paso, c) => {
    const w = a1 - a0, h = y1 - y0, e = 0.022;
    for (let k = -h + paso / 2; k < w; k += paso) {
      const t0 = Math.max(0, -k), t1 = Math.min(h, w - k - e);
      if (t1 - t0 < 0.08) continue;
      const u0 = k + t0, u1 = k + t1;
      cuad([a0 + u0, y0 + t0, z], [a0 + u0 + e, y0 + t0, z], [a0 + u1 + e, y0 + t1, z], [a0 + u1, y0 + t1, z], 'metal', c);
      cuad([a1 - u0, y0 + t0, z], [a1 - u0 - e, y0 + t0, z], [a1 - u1 - e, y0 + t1, z], [a1 - u1, y0 + t1, z], 'metal', c);
    }
  };
  [[0.5, 2.7, 0x4d5150, 0xd8d8d2, 0.3], [3.05, 4.5, 0x4d5150, 0xd8d8d2, 0.3],
   [10.65, 15.4, 0x7f8784, 0x9a9f9b, 0.42], [15.75, 17.3, 0x7f8784, 0x9a9f9b, 0.42]].forEach(v => {
    ventana('frente', v[0], v[1], 2.75, 4.24, 1.2, { vidrio: v[2], marco: DK, grosor: 0.08 });
    rombos(v[0] + 0.08, v[1] - 0.08, 2.83, 4.16, 1.15, v[4], v[3]);
    caja(v[0] - 0.05, v[1] + 0.05, 2.6, 2.75, 1.14, 1.2, 'ladrillo', BR2);
  });
  caja(2.7, 3.05, 2.75, 4.28, 1.13, 1.2, 'metal', DK);
  caja(15.4, 15.75, 2.75, 4.28, 1.13, 1.2, 'metal', DK);

  // ---------- recessed entrance ----------
  caja(5.4, 8.9, 0, 2.0, 1.2, 2.4, 'concreto', CO);
  techo(5.4, 8.9, 1.2, 2.4, 2.01, 'liso', TILE);
  ventana('frente', 5.4, 8.9, 2.02, 4.02, 2.4, { vidrio: 0x3c4644, marco: 0xb9bcba, grosor: 0.06, nx: 4 });
  pano('frente', 5.4, 8.9, 4.02, 4.28, 2.37, 'vidrio', 0x525c5a);
  pano('frente', 5.46, 8.84, 2.82, 2.98, 2.32, 'liso', 0xa9b8b0);
  aviso('frente', 5.46, 8.84, 3.04, 3.4, 2.32, 'EDIFICIO  SURATA', { fondo: 0xa9b8b0, tinta: 0x2b3330 });
  pano('frente', 5.46, 8.84, 3.46, 3.6, 2.32, 'liso', 0xa9b8b0);
  caja(7.12, 7.15, 2.7, 3.4, 2.27, 2.4, 'metal', 0xd0d2d0);
  caja(7.2, 7.23, 2.7, 3.4, 2.27, 2.4, 'metal', 0xd0d2d0);

  // signs and wall lamp
  aviso('frente', 9.2, 10.3, 3.42, 3.76, 1.17, 'SURATA', { fondo: 0x9a6248, tinta: 0xd0b57c });
  aviso('frente', 9.22, 10.28, 3.18, 3.34, 1.16, 'CRA. 11 No. 118-62', { fondo: 0x1f1b18, tinta: 0xe6d9ae });
  aviso('frente', 6.25, 6.6, 4.62, 4.74, -0.02, '118-62', { fondo: 0x1f5a50, tinta: 0xffffff });
  caja(5.9, 5.94, 4.5, 5.0, -0.09, 0, 'metal', DK);
  caja(9.68, 9.8, 3.86, 4.05, 1.06, 1.2, 'metal', DK);

  // ---------- garage ----------
  caja(9.3, 12.7, 1.4, 1.5, 1.14, 1.25, 'concreto', WH);
  pano('frente', 9.3, 12.7, 0, 1.4, 1.88, 'metal', 0x17181a);
  for (let i = 0; i <= 20; i++) {
    const x = 9.32 + i * 0.166;
    caja(x, x + 0.03, 0, 1.45, 1.83, 1.9, 'metal', 0x2c2e31);
  }
  caja(9.3, 12.7, 0.68, 0.76, 1.81, 1.9, 'metal', 0x2c2e31);

  // ---------- entrance stairs ----------
  const zs = [-1.4, -1.2, -1.0, -0.1, 0.115, 0.33, 0.545, 0.76, 0.975];
  zs.forEach((z, i) => {
    const y = 0.2 * (i + 1);
    caja(5.4, 8.6, y - 0.2, y, z, 1.2, 'concreto', CO);
    techo(5.42, 8.58, z + 0.03, i < 8 ? zs[i + 1] : 1.2, y + 0.008, 'liso', TILE);
  });
  // sloped side walls
  const muro = (x0, x1, z0, ya, z1, yb, m, c, ct) => {
    cuad([x0, 0, z0], [x0, 0, z1], [x0, yb, z1], [x0, ya, z0], m, c);
    cuad([x1, 0, z0], [x1, 0, z1], [x1, yb, z1], [x1, ya, z0], m, c);
    cuad([x0, 0, z0], [x1, 0, z0], [x1, ya, z0], [x0, ya, z0], m, c);
    cuad([x0, ya, z0], [x1, ya, z0], [x1, yb, z1], [x0, yb, z1], m, ct);
  };
  muro(5.05, 5.4, -1.4, 0.95, 1.2, 2.55, 'ladrillo', BR, BR2);
  muro(8.6, 8.9, -1.4, 0.35, 1.2, 2.05, 'concreto', CO, CO);
  muro(12.7, 13.0, -1.4, 0.95, 1.2, 1.9, 'ladrillo', BR, BR2);
  // handrail
  [[-1.3, 0.4], [-0.1, 1.19], [1.1, 1.98]].forEach(p =>
    caja(8.73, 8.77, p[1] - 0.05, p[1] + 0.9, p[0], p[0] + 0.04, 'metal', 0xb4b6b6));
  cuad([8.72, 1.28, -1.3], [8.78, 1.28, -1.3], [8.78, 2.88, 1.14], [8.72, 2.88, 1.14], 'metal', 0xb4b6b6);
  cuad([8.75, 1.22, -1.3], [8.75, 1.29, -1.3], [8.75, 2.89, 1.14], [8.75, 2.82, 1.14], 'metal', 0xb4b6b6);

  // brick planters attached to the ground floor
  [[0.1, 5.05], [13.0, 17.8]].forEach(p => {
    caja(p[0], p[1], 0, 0.9, -1.3, 1.2, 'ladrillo', BR);
    caja(p[0], p[1], 0.9, 1.0, -1.33, -1.05, 'ladrillo', BR2);
    techo(p[0], p[1], -1.05, 0.2, 0.93, 'liso', 0x55683a);
    caja(p[0], p[1], 0.9, 1.5, 0.1, 1.2, 'ladrillo', BR);
    techo(p[0] + 0.1, p[1] - 0.1, 0.3, 1.18, 1.52, 'liso', 0x4c5f36);
  });

  // ---------- rear facade and patios ----------
  const pisos = [2.75].concat(sills);
  pisos.forEach((y, n) => {
    const g = vidrios[n % 4];
    [[1.2, 3.6], [4.8, 7.6], [10.3, 13.1], [14.3, 16.7]].forEach(v => {
      ventana('fondo', v[0], v[1], y, y + 1.4, 21.95, { vidrio: g, marco: DK, nx: 2 });
      caja(v[0] - 0.05, v[1] + 0.05, y + 1.4, y + 1.49, 21.95, 22.03, 'concreto', WH);
    });
    ventana('fondo', 0.7, 2.9, y, y + 1.4, 8.9, { vidrio: g, marco: DK, nx: 2 });
    ventana('izq', 11.0, 12.6, y, y + 1.4, 6.7, { vidrio: g, marco: DK, nx: 2 });
    ventana('der', 10.95, 12.5, y, y + 1.4, 11.8, { vidrio: g, marco: DK, nx: 2 });
  });

  // ---------- roof ----------
  techo(0.2, 17.7, 0.9, 8.7, YR + 0.02, 'concreto', ROOF);
  techo(6.7, 11.8, 8.7, 14.6, YR + 0.02, 'concreto', ROOF);
  techo(3.4, 6.7, 12.8, 14.4, YR + 0.02, 'concreto', ROOF);
  techo(0.2, 17.7, 14.4, 21.75, YR + 0.02, 'concreto', ROOF);
  [[0, 0.2, 0.9, 8.9], [17.7, X1, 0.9, 8.9], [0, 0.2, 14.4, 21.95], [17.7, X1, 14.4, 21.95],
   [0.2, 17.7, 21.75, 21.95], [0.2, 3.5, 8.7, 8.9]].forEach(p =>
    caja(p[0], p[1], YR, YT, p[2], p[3], 'ladrillo', BR));
  // stair and lift housing
  caja(7.4, 10.8, YR, 17.2, 10.2, 13.6, 'ladrillo', BR);
  caja(7.3, 10.9, 17.2, 17.32, 10.1, 13.7, 'concreto', CO);
  // chimneys
  [[7.6, 2.6], [9.5, 2.6]].forEach(p => {
    caja(p[0], p[0] + 0.9, YR, 16.75, p[1], p[1] + 0.7, 'ladrillo', BR2);
    caja(p[0] + 0.12, p[0] + 0.78, 16.75, 16.95, p[1] + 0.1, p[1] + 0.6, 'liso', 0x2a2422);
    caja(p[0] - 0.06, p[0] + 0.96, 16.95, 17.05, p[1] - 0.06, p[1] + 0.76, 'concreto', CO);
  });
  // antenna
  caja(12, 12.04, YR, 17.38, 4, 4.04, 'metal', 0x8b8e90);
  caja(11.5, 12.54, 17.2, 17.23, 4, 4.03, 'metal', 0x8b8e90);
  caja(11.65, 12.39, 16.95, 16.98, 4, 4.03, 'metal', 0x8b8e90);
}

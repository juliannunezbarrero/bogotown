export const medidas = { ancho: 20.4, fondo: 33.5, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x9c5f45, BE = 0xc6b898, CO = 0xd8d2c2, TE = 0x34363a, MA = 0x24231f, OS = 0x1c1b1a;
  const W = 20.1, ZF = 20, H = 14.0, HC = 14.9, HM = 16.7;
  const vid = [0x8f9494, 0x5d666b, 0xa3a39c, 0x6f787b, 0x4b5256];

  // ---------- main volume, with the entrance recess left open ----------
  const e0 = 10.2, e1 = 14.7, eH = 3.6, eZ = 4.2;
  caja(0, e0, 0, eH, 0, ZF, 'ladrillo', BR);
  caja(e1, W, 0, eH, 0, ZF, 'ladrillo', BR);
  caja(e0, e1, 0, eH, eZ, ZF, 'ladrillo', BR2);
  caja(0, W, eH, HC, 0, ZF, 'ladrillo', BR);
  // rear volume, narrower
  const r0 = 1.8, r1 = 18.3, ZB = 32;
  caja(r0, r1, 0, HC, ZF, ZB, 'ladrillo', BR);

  // projecting side fin on the left
  caja(0, 0.65, 0, 15.2, -0.7, 1.6, 'ladrillo', BR);
  caja(0, 0.67, 15.2, 15.28, -0.72, 1.6, 'concreto', 0x8d6a58);

  // ---------- chimney shaft ----------
  const c0 = 7.95, c1 = 10.1;
  caja(c0, c1, 3.6, 17.4, -0.8, 1.6, 'ladrillo', BR);
  caja(c0 - 0.1, c1 + 0.1, 17.4, 17.6, -0.9, 1.7, 'metal', OS);
  // sloped underside
  cuad([c0, 3.6, -0.8], [c1, 3.6, -0.8], [c1, 3.1, 0], [c0, 3.1, 0], 'ladrillo', BR2);
  cuad([c0, 3.6, -0.8], [c0, 3.6, 0], [c0, 3.1, 0], [c0, 3.11, -0.01], 'ladrillo', BR2);

  // ---------- cream cornice ----------
  caja(0.65, c0, H, HC, -0.35, 0.3, 'concreto', CO);
  caja(c1, 20.4, H, HC, -0.35, 0.3, 'concreto', CO);
  caja(W - 0.1, 20.4, H, HC, 0.3, ZF, 'concreto', CO);
  caja(r0, r1, H, HC, ZB, ZB + 0.25, 'concreto', CO);

  // ---------- main facade windows ----------
  const paso = 2.65, base = 1.55, hv = 1.87;
  const cols = [[1.8, 3.3, 2], [5.45, 7.85, 3], [10.3, 12.3, 3], [15.45, 17.85, 3]];
  cols.forEach((c, i) => {
    for (let j = 0; j < 5; j++) {
      if (i === 2 && j === 0) continue;
      let y0 = base + j * paso;
      const y1 = y0 + hv + (j === 0 ? 0.15 : 0);
      if (i === 2 && j === 1) y0 = 4.52;
      ventana('frente', c[0], c[1], y0, y1, 0, { vidrio: vid[(i * 2 + j * 3) % 5], marco: MA, nx: c[2], ny: 1, grosor: 0.06 });
      baranda('frente', c[0] + 0.05, c[1] - 0.05, y0 + 0.03, -0.04, { alto: 0.48, color: MA, cada: 0.3 });
      // cream spandrel up to the next sill
      const sig = j < 4 ? base + (j + 1) * paso : H;
      if (sig - y1 > 0.05) caja(c[0], c[1], y1, sig, -0.03, 0.05, 'concreto', BE);
    }
  });
  // small service windows
  for (let j = 1; j < 5; j++) {
    const y = base + j * paso;
    ventana('frente', 12.9, 14.1, y + 0.8, y + 1.82, 0, { vidrio: 0x4d5c63, marco: MA, nx: 2, ny: 1, grosor: 0.06 });
    if (j < 4) caja(13.55, 13.8, y + 2.3, y + 2.5, -0.12, 0.02, 'ladrillo', 0x7c4632);
  }
  // downpipe
  caja(14.86, 14.95, 4.5, H, -0.08, 0.02, 'metal', 0x6e4433);
  // basement ventilation slots
  [[1.0, 1.9], [2.3, 3.6], [5.0, 6.6], [15.3, 17.0], [17.8, 19.4]].forEach(s =>
    caja(s[0], s[1], 0.68, 0.82, -0.02, 0.02, 'liso', OS));
  // concrete plinth
  caja(0.65, e0, 0, 0.12, -0.15, 0.02, 'concreto', 0xa9a498);
  caja(e1, W, 0, 0.12, -0.15, 0.02, 'concreto', 0xa9a498);
  // security camera and wall lamp
  caja(0.65, 0.95, 3.9, 4.0, -0.5, -0.35, 'metal', 0xdddddd);
  caja(9.3, 9.45, 2.3, 2.55, -0.12, 0.02, 'metal', OS);
  // blue-green street plate
  caja(18.9, 19.6, 3.3, 3.55, -0.03, 0.02, 'liso', 0x2f6b5c);

  // ---------- entrance canopy and lettering ----------
  caja(9.6, 15.3, 3.6, 4.5, -1.2, 0.05, 'ladrillo', BR);
  caja(9.6, 15.3, 3.5, 3.6, -1.2, 0.05, 'concreto', 0xb9ab92);
  const tin = { fondo: 0xa8694c, tinta: 0x1b1614 };
  aviso('frente', 11.5, 13.1, 4.18, 4.44, -1.22, 'EDIFICIO', tin);
  aviso('frente', 10.9, 13.7, 3.88, 4.18, -1.22, 'CASA BLANCA', tin);
  aviso('frente', 11.1, 13.5, 3.65, 3.87, -1.22, 'AV-116 N 50 16', tin);

  // ---------- inside the recess: stairs, landing, garage ----------
  const n = 7, hs = 0.18;
  for (let k = 0; k < n; k++)
    caja(e0, 11.9, 0, hs * (k + 1), 0.3 + k * 0.3, 0.3 + (k + 1) * 0.3, 'concreto', 0xaaa498);
  caja(e0, 11.9, 0, hs * n, 0.3 + n * 0.3, eZ, 'concreto', 0xaaa498);
  // brick parapet, stepping up along the stairs
  for (let k = 0; k < 5; k++)
    caja(11.9, 12.1, 0, 0.8 + k * 0.3, 0.1 + k * 0.5, 0.1 + (k + 1) * 0.5, 'ladrillo', BR);
  caja(11.9, 12.1, 0, 2.15, 2.6, eZ, 'ladrillo', BR);
  baranda('der', 2.6, eZ, 2.15, 12.0, { alto: 0.4, color: MA, cada: 0.4 });
  // lobby door
  ventana('frente', 10.5, 11.8, hs * n, 3.45, eZ, { vidrio: 0x3a4042, marco: MA, nx: 2, ny: 1 });
  // garage opening
  pano('frente', 12.15, 14.65, 0, 1.75, eZ - 0.02, 'liso', 0x121212);
  for (let k = 0; k <= 12; k++) {
    const x = 12.2 + k * 0.195;
    caja(x, x + 0.04, 0, 1.75, eZ - 0.08, eZ - 0.01, 'metal', 0x3a3a38);
  }
  caja(12.1, e1, 1.75, 2.1, eZ - 0.5, eZ, 'ladrillo', BR2);
  ventana('frente', 12.3, 14.5, 2.15, 3.45, eZ, { vidrio: 0x2c3234, marco: MA, nx: 3, ny: 1 });

  // ---------- slate mansard ----------
  const m0 = 0.1, mt = 18.9, zt = 1.2, zb = ZF - 1.2;
  caja(m0, mt, HC, HM, zt, zb, 'liso', TE);
  cuad([m0, HC, 0.1], [W, HC, 0.1], [mt, HM, zt], [m0, HM, zt], 'liso', TE);
  cuad([W, HC, 0.1], [W, HC, ZF], [mt, HM, zb], [mt, HM, zt], 'liso', 0x3b3d41);
  cuad([W, HC, ZF], [m0, HC, ZF], [m0, HM, zb], [mt, HM, zb], 'liso', TE);
  cuad([m0, HC, 0.1], [m0, HC, zt], [m0, HM, zt], [m0, HM, zt - 0.01], 'liso', TE);
  cuad([m0, HC, ZF], [m0, HC, zb], [m0, HM, zb], [m0, HM, zb + 0.01], 'liso', TE);
  techo(m0, mt, zt, zb, HM + 0.02, 'concreto', 0x77756f);
  caja(m0, mt, HM, HM + 0.1, zt - 0.05, zt + 0.1, 'metal', 0x26282b);
  // dormers
  [[2.0, 4.6, 3], [6.1, 7.75, 2], [10.4, 12.0, 2], [13.4, 16.1, 3]].forEach((d, i) => {
    caja(d[0] - 0.12, d[1] + 0.12, 15.1, 16.6, 0.32, 1.4, 'liso', 0x2b2d30);
    ventana('frente', d[0], d[1], 15.28, 16.46, 0.32, { vidrio: i % 2 ? 0x59636a : 0x858b8d, marco: MA, nx: d[2], ny: 1 });
  });

  // rear volume attic
  caja(r0 + 0.8, r1 - 0.8, HC, 16.5, zb, ZB - 1, 'liso', TE);
  inclinado(r0 + 0.8, r1 - 0.8, 16.5, ZB - 1, HC, ZB, 'liso', TE);
  cuad([r1, HC, ZF], [r1, HC, ZB], [r1 - 0.8, 16.5, ZB - 1], [r1 - 0.8, 16.5, ZF], 'liso', TE);
  cuad([r0, HC, ZF], [r0, HC, ZB], [r0 + 0.8, 16.5, ZB - 1], [r0 + 0.8, 16.5, ZF], 'liso', TE);
  techo(r0 + 0.8, r1 - 0.8, zb, ZB - 1, 16.52, 'concreto', 0x77756f);

  // ---------- rooftop: brick tower with antennas ----------
  const t0 = 4.0, t1 = 7.9, ty = 19.6;
  caja(t0, t1, HM, ty, 7, 11, 'ladrillo', BR);
  caja(t0 - 0.1, t1 + 0.1, ty, ty + 0.12, 6.9, 11.1, 'concreto', 0x8f8a80);
  const b = ty + 0.12, op = { alto: 1.4, color: 0x9a9c9c, cada: 0.95 };
  baranda('frente', t0, t1, b, 7.05, op);
  baranda('fondo', t0, t1, b, 10.95, op);
  baranda('izq', 7.05, 10.95, b, t0 + 0.05, op);
  baranda('der', 7.05, 10.95, b, t1 - 0.05, op);
  [[4.6, 7.6], [5.5, 8.2], [6.3, 7.6], [5.3, 10]].forEach((a, i) => {
    caja(a[0], a[0] + 0.08, b, 22.3, a[1], a[1] + 0.08, 'metal', 0xb4b6b6);
    if (i < 3) caja(a[0] - 0.1, a[0] + 0.18, 20.7, 22.2, a[1] - 0.15, a[1] + 0.02, 'liso', 0xd6d8d8);
  });
  caja(5.0, 5.05, b, 22.6, 9, 9.05, 'metal', 0x8c8e8e);
  // small white-capped vent beside the chimney
  caja(10.4, 11.1, HM, 17.35, 2.2, 3, 'concreto', 0xd0ccc2);
  caja(10.3, 11.2, 17.35, 17.5, 2.1, 3.1, 'metal', OS);

  // ---------- right side ----------
  [[6, 7.6], [10.5, 12.5], [15.5, 17.5]].forEach((c, i) => {
    for (let j = 0; j < 5; j++) {
      const y0 = base + j * paso, y1 = y0 + hv;
      ventana('der', c[0], c[1], y0, y1, W, { vidrio: vid[(i + j * 2) % 5], marco: MA, nx: 2, ny: 1 });
      pano('der', c[0], c[1], y1, j < 4 ? y0 + paso : H, W + 0.015, 'concreto', BE);
    }
  });

  // ---------- rear volume: sides and back ----------
  for (let j = 0; j < 5; j++) {
    const y0 = base + j * paso, y1 = y0 + hv, ys = j < 4 ? y0 + paso : H;
    [[22, 24], [27.5, 29.5]].forEach((c, i) => {
      ventana('der', c[0], c[1], y0, y1, r1, { vidrio: vid[(i * 2 + j) % 5], marco: MA, nx: 2, ny: 1 });
      pano('der', c[0], c[1], y1, ys, r1 + 0.015, 'concreto', BE);
      ventana('izq', c[0], c[1], y0, y1, r0, { vidrio: vid[(i + j) % 5], marco: MA, nx: 2, ny: 1 });
    });
    [[3, 5.4], [7, 8.6], [11.4, 13], [14.7, 17.1]].forEach((c, i) => {
      ventana('fondo', c[0], c[1], y0, y1, ZB, { vidrio: vid[(i * 3 + j) % 5], marco: MA, nx: i % 3 ? 2 : 3, ny: 1 });
      pano('fondo', c[0], c[1], y1, ys, ZB + 0.015, 'concreto', BE);
    });
  }
  // back service door
  caja(9.4, 10.6, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x4a4038);
}

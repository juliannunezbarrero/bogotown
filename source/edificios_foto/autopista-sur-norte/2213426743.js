export const medidas = { ancho: 50.1, fondo: 11.8, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5e45, BR2 = 0x8d533d, TEJA = 0xa5503f, TEJA2 = 0x84392e, CON = 0x8b857a;
  const BLANCO = 0xe4e4df, VID = 0x6f7f88, CORT = 0xb9c0c0, CLARA = 0xc6c1ae, OSC = 0x4a3a34;
  const win = { vidrio: VID, marco: BLANCO };

  // one sloped tiled plane, with ribs and joints
  function faldon(x0, x1, ya, za, yb, zb){
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', TEJA);
    const n = Math.max(1, Math.round((x1 - x0) / 0.55));
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const x = x0 + (i + 0.4) * d;
      cuad([x, ya + 0.03, za], [x + 0.13, ya + 0.03, za], [x + 0.13, yb + 0.03, zb], [x, yb + 0.03, zb], 'liso', TEJA2);
    }
    for (let k = 1; k < 4; k++){
      const t = k / 4, t2 = t + 0.015;
      const y = ya + (yb - ya) * t + 0.04, z = za + (zb - za) * t;
      const y2 = ya + (yb - ya) * t2 + 0.04, z2 = za + (zb - za) * t2;
      cuad([x0, y, z], [x1, y, z], [x1, y2, z2], [x0, y2, z2], 'liso', TEJA2);
    }
  }

  // gabled volume, ridge parallel to the street
  function volumen(x0, x1, z0, z1, ye, zr, yr, yb, zMuro){
    const zm = zMuro === undefined ? z0 : zMuro;
    const ym = Math.min(ye, yb);
    const s = (yr - ye) / (zr - z0), sb = (yr - yb) / (z1 - zr);
    caja(x0, x1, 0, ym, zm, z1, 'ladrillo', BR);
    const yf = ye + s * (zm - z0);
    if (yf > ym) pano('frente', x0, x1, ym, yf, zm, 'ladrillo', BR);
    if (yb > ym) pano('fondo', x0, x1, ym, yb, z1, 'ladrillo', BR);
    [x0, x1].forEach((x, i) => {
      cuad([x, ym, z0], [x, ym, zr], [x, yr, zr], [x, ye, z0], 'ladrillo', BR);
      cuad([x, ym, zr], [x, ym, z1], [x, yb, z1], [x, yr, zr], 'ladrillo', BR);
      const e = i === 0 ? x - 0.03 : x + 0.03;
      cuad([e, ye - 0.2, z0], [e, yr - 0.2, zr], [e, yr + 0.02, zr], [e, ye + 0.02, z0], 'liso', OSC);
      cuad([e, yr - 0.2, zr], [e, yb - 0.2, z1], [e, yb + 0.02, z1], [e, yr + 0.02, zr], 'liso', OSC);
    });
    faldon(x0, x1, ye - s * 0.3 + 0.02, z0 - 0.3, yr + 0.02, zr);
    faldon(x0, x1, yb - sb * 0.2 + 0.02, z1 + 0.2, yr + 0.02, zr);
    caja(x0, x1, yr - 0.1, yr + 0.1, zr - 0.14, zr + 0.14, 'liso', TEJA2);
    caja(x0, x1, ye - 0.55, ye - 0.26, z0 - 0.3, z0 + 0.02, 'concreto', CON);
    caja(x0, x1, yb - 0.45, yb - 0.2, z1 - 0.02, z1 + 0.2, 'concreto', CON);
  }

  function chimenea(x0, x1, y0, y1, z0, z1){
    caja(x0, x1, y0, y1 - 0.15, z0, z1, 'ladrillo', BR2);
    caja(x0 - 0.06, x1 + 0.06, y1 - 0.15, y1, z0 - 0.06, z1 + 0.06, 'ladrillo', 0x7d4a38);
  }

  // pale translucent roof sheets
  function claraboya(x0, x1, z0, ye, s, za, zb){
    cuad([x0, ye + s * (za - z0) + 0.08, za], [x1, ye + s * (za - z0) + 0.08, za],
         [x1, ye + s * (zb - z0) + 0.08, zb], [x0, ye + s * (zb - z0) + 0.08, zb], 'liso', CLARA);
  }

  const ZB = 9.85, F = 0.55, FA = 2.1;
  const sB = (13.2 - 8.3) / (5.6 - F);

  // ---------- masses ----------
  volumen(0.15, 9, FA, ZB, 8.3, 5.6, 11.1, 6.5);
  volumen(3.5, 9, 4.9, 9.83, 12.0, 5.8, 12.7, 7.4);
  volumen(9, 27, F, ZB, 8.3, 5.6, 13.2, 8.3, 1.8);
  volumen(27, 32.5, 1.5, ZB, 5.8, 5.6, 10.0, 5.6);
  volumen(32.5, 38.5, F, ZB, 8.3, 5.6, 13.2, 8.3);
  volumen(38.5, 49.95, FA, ZB, 8.3, 5.6, 11.3, 6.5);
  volumen(38.5, 44.5, 4.9, 9.83, 12.0, 5.8, 12.7, 7.4);

  // front bodies either side of the entrance recess
  caja(9, 15.4, 0, 8.3, F, 1.8, 'ladrillo', BR);
  caja(18.5, 27, 0, 8.3, F, 1.8, 'ladrillo', BR);

  // rear projections
  [[2.1, 9.7], [34.8, 49.8]].forEach(([a, b]) => {
    caja(a, b, 0, 5.2, ZB, 11.45, 'ladrillo', BR);
    faldon(a, b, 5.15, 11.6, 6.1, ZB);
    [a, b].forEach(x => cuad([x, 5.2, ZB], [x, 5.2, 10.65], [x, 5.2, 11.45], [x, 6.1, ZB], 'ladrillo', BR));
  });

  // ---------- chimneys ----------
  chimenea(9.1, 10.8, 0, 12.9, 0.3, 2.2);
  chimenea(25.3, 26.6, 9.5, 13.6, 4.0, 5.2);
  chimenea(36.8, 38.4, 0, 12.9, 0.3, 2.2);

  // ---------- roof sheets ----------
  claraboya(7.0, 8.4, 4.9, 12.0, 0.7 / 0.9, 4.95, 5.6);
  claraboya(11.2, 12.4, F, 8.3, sB, 3.2, 4.7);
  claraboya(28.6, 30.0, 1.5, 5.8, 4.2 / 4.1, 3.0, 4.6);
  claraboya(46, 47.2, FA, 8.3, 3 / 3.5, 3.4, 4.8);

  // ---------- shed dormer ----------
  {
    const x0 = 17.6, x1 = 24.2, z0 = 2.2, y0 = 8.3 + sB * (z0 - F), yt = y0 + 1.45, sd = 0.28;
    const zf = z0 + 1.45 / (sB - sd), yf = yt + sd * (zf - z0);
    const zm = (z0 + zf) / 2, ym = (y0 + yf) / 2;
    pano('frente', x0, x1, y0 - 0.05, yt, z0, 'ladrillo', BR);
    [x0, x1].forEach(x => cuad([x, y0, z0], [x, ym, zm], [x, yf, zf], [x, yt, z0], 'ladrillo', BR));
    faldon(x0 - 0.15, x1 + 0.15, yt - sd * 0.3 + 0.03, z0 - 0.3, yf + 0.03, zf);
    caja(x0 - 0.15, x1 + 0.15, yt - 0.25, yt - 0.08, z0 - 0.3, z0 + 0.02, 'liso', TEJA2);
    ventana('frente', 18.2, 21.0, y0 + 0.2, yt - 0.3, z0, { vidrio: VID, marco: BLANCO, nx: 3 });
  }

  // ---------- left volume, front ----------
  function ladoVentanas(xa, xb, xc, xd){
    [0.95, 3.65, 6.3].forEach(y => {
      ventana('frente', xa, xb, y, y + 1.35, FA, { vidrio: CORT, marco: BLANCO, nx: 2 });
      caja(xa - 0.08, xb + 0.08, y - 0.12, y, FA - 0.1, FA + 0.02, 'concreto', CON);
    });
    [0.45, 3.1, 5.75].forEach(y => {
      ventana('frente', xc, xd, y, y + 1.95, FA, { vidrio: CORT, marco: BLANCO, nx: 2, ny: 2 });
      caja(xc - 0.1, xd + 0.1, y - 0.12, y, FA - 0.24, FA + 0.02, 'concreto', CON);
      baranda('frente', xc, xd, y, FA - 0.18, { alto: 0.8, color: BLANCO, cada: 0.2 });
    });
  }
  ladoVentanas(1.4, 3.1, 5.5, 7.2);
  ladoVentanas(46.4, 48.1, 41.8, 43.5);

  // ---------- large glazed bay ----------
  function mirador(a, b){
    [0.5, 3.25, 5.75].forEach(y => {
      ventana('frente', a, b, y, y + 1.95, F, { vidrio: CORT, marco: BLANCO, nx: 4, ny: 2 });
    });
    caja(a - 0.1, b + 0.1, 5.22, 5.73, F - 0.12, F + 0.02, 'concreto', CON);
    caja(a - 0.1, b + 0.1, 2.5, 3.2, F - 0.12, F + 0.02, 'concreto', CON);
  }
  mirador(11.2, 15.0);
  mirador(32.9, 36.4);

  // ---------- entrance recess with tall stair glazing ----------
  ventana('frente', 15.7, 17.7, 3.0, 7.6, 1.8, { vidrio: VID, marco: BLANCO, nx: 2, ny: 4 });
  caja(15.4, 18.5, 2.5, 2.75, 0.75, 1.82, 'concreto', CON);
  ventana('frente', 15.8, 17.6, 0.02, 2.35, 1.8, { vidrio: 0x46535a, marco: BLANCO, nx: 2 });

  // ---------- right part of the main body ----------
  [0, 1, 2].forEach(i => {
    const y = 1.3 + i * 2.65;
    ventana('frente', 19.4, 22.3, y, y + 0.95, F, { vidrio: VID, marco: BLANCO, nx: 3 });
    ventana('frente', 24.2, 25.7, y - 0.55, y + 0.95, F, { vidrio: VID, marco: BLANCO, nx: 2 });
    caja(19.3, 22.4, y - 0.1, y, F - 0.08, F + 0.02, 'concreto', CON);
    caja(24.1, 25.8, y - 0.65, y - 0.55, F - 0.08, F + 0.02, 'concreto', CON);
  });

  // ---------- low link ----------
  ventana('frente', 27.7, 29.2, 3.9, 4.7, 1.5, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('frente', 30.6, 31.7, 3.1, 4.9, 1.5, win);
  ventana('frente', 27.7, 29.2, 1.2, 2.1, 1.5, { vidrio: VID, marco: BLANCO, nx: 2 });
  pano('frente', 30.5, 31.6, 0, 2.2, 1.47, 'liso', 0x5b3a2c);
  caja(30.2, 31.9, 2.3, 2.45, 0.8, 1.52, 'concreto', CON);
  ventana('izq', 3.3, 4.1, 9.2, 10.4, 32.5, win);

  // ---------- back ----------
  [0, 1, 2].forEach(i => {
    const y = 0.95 + i * 2.65;
    for (let k = 0; k < 5; k++){
      const x = 11 + k * 3.2;
      ventana('fondo', x, x + 1.6, y, y + 1.3, ZB, { vidrio: VID, marco: BLANCO, nx: 2 });
    }
  });
  [0, 1].forEach(i => {
    const y = 0.95 + i * 2.65;
    [3.2, 6.7, 36, 39.6, 43.2, 46.8].forEach(x =>
      ventana('fondo', x, x + 1.7, y, y + 1.3, 11.45, { vidrio: VID, marco: BLANCO, nx: 2 }));
    ventana('fondo', 28.9, 30.5, y, y + 1.3, ZB, { vidrio: VID, marco: BLANCO, nx: 2 });
  });
}

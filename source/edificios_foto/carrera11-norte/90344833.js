export const medidas = { ancho: 17.9, fondo: 22.2, alto: 18.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.9;
  const BLANCO = 0xd9d8cf, BLANCO2 = 0xcfcec5, ROJO = 0x8a3f3e, LADR = 0xa5583f, LADR2 = 0x8d4833;
  const MARCO = 0xe2e2dc, VID = 0x9fb0b8, VIDOSC = 0x434c50, GRIS = 0x8d8d88, METAL = 0xb9bcbe, OSC = 0x2b2b2b;
  const yBase = 2.2, yLosa = 4.1, yTecho = 15.9, yPar = 16.4;
  const filas = [5.55, 8.25, 10.95, 13.65], hv = 1.6;
  const bays = [[0.95, 4.5], [4.5, 7.4], [7.4, 10.3], [10.3, 13.2], [13.2, 16.85]];

  // ---------- Volumes (H-shaped plan with two light wells) ----------
  caja(0, W, 0, yLosa, 2.3, 9.4, 'concreto', BLANCO2);
  caja(0, 7.5, yBase, yLosa, 1.1, 2.35, 'concreto', BLANCO);
  caja(10.2, W, yBase, yLosa, 1.1, 2.35, 'concreto', BLANCO);
  caja(0, W, yLosa, yTecho, 0.25, 9.4, 'concreto', BLANCO);
  caja(5.1, 13.1, 0, yTecho, 9.3, 12.6, 'concreto', BLANCO2);
  caja(0, W, 0, yTecho, 12.5, 22.1, 'concreto', BLANCO2);

  // ---------- Brick base with recessed garage ----------
  caja(0, 4.9, 0, yBase, 1.0, 2.35, 'ladrillo', LADR);
  caja(7.3, W, 0, yBase, 1.0, 2.35, 'ladrillo', LADR);
  caja(4.9, 7.3, 1.55, yBase, 1.0, 2.35, 'ladrillo', LADR);
  caja(4.9, 7.3, 0, 1.55, 2.0, 2.35, 'liso', 0xd5d4cc);
  for (let i = 1; i < 8; i++) pano('frente', 4.9 + i * 0.3 - 0.012, 4.9 + i * 0.3 + 0.012, 0.03, 1.53, 1.985, 'liso', 0xa5a59f);
  // Soldier course on top of the brick
  caja(0, 7.5, yBase - 0.2, yBase + 0.03, 0.96, 1.15, 'ladrillo', LADR2);
  caja(10.2, W, yBase - 0.2, yBase + 0.03, 0.96, 1.15, 'ladrillo', LADR2);
  // Ventilation slots
  for (const x of [1.0, 2.4, 3.8, 11.6, 12.9, 14.6, 16.0]) {
    pano('frente', x, x + 0.18, 0.45, 1.15, 0.985, 'liso', OSC);
  }
  // Security light above the garage
  caja(5.6, 5.85, 1.75, 1.88, 0.85, 1.0, 'metal', OSC);

  // ---------- Main facade: piers and bands ----------
  caja(0, 0.95, yLosa, yPar, 0.1, 0.3, 'concreto', BLANCO);
  caja(16.85, W, yLosa, yPar, 0.1, 0.3, 'concreto', BLANCO);
  caja(0.95, 16.85, yLosa, filas[0], 0.1, 0.3, 'concreto', BLANCO);
  for (let f = 0; f < 3; f++) {
    caja(0.95, 16.85, filas[f] + hv, filas[f + 1], 0.1, 0.3, 'concreto', ROJO);
  }
  caja(0.95, 16.85, filas[3] + hv, yPar, 0.1, 0.3, 'concreto', BLANCO);

  // Window rows: large fixed pane flanked by narrow casements
  for (let f = 0; f < 4; f++) {
    const y0 = filas[f], y1 = y0 + hv;
    for (let b = 0; b < 5; b++) {
      const a0 = bays[b][0] + (b === 0 ? 0 : 0.09);
      const a1 = bays[b][1] - (b === 4 ? 0 : 0.09);
      const n = 0.34;
      const v = f === 0 ? 0x7f8e94 : VID;
      ventana('frente', a0, a0 + n, y0, y1, 0.24, {vidrio: v, marco: MARCO, grosor: 0.05});
      ventana('frente', a0 + n, a1 - n, y0, y1, 0.24, {vidrio: v, marco: MARCO, grosor: 0.06});
      ventana('frente', a1 - n, a1, y0, y1, 0.24, {vidrio: v, marco: MARCO, grosor: 0.05});
      if (b < 4) {
        caja(bays[b][1] - 0.09, bays[b][1] + 0.09, y0, y1, 0.14, 0.3, 'concreto', b === 0 ? BLANCO : ROJO);
      }
    }
    // Sill
    caja(0.95, 16.85, y0 - 0.05, y0, 0.05, 0.25, 'liso', f === 0 ? BLANCO2 : 0x74302f);
  }

  // Building name
  aviso('frente', 7.95, 9.85, 4.45, 4.85, 0.085, 'EL MAJUY', {fondo: BLANCO, tinta: 0x707174});

  // ---------- Raised ground floor windows ----------
  const g0 = yBase + 0.05, g1 = 3.9;
  const vg = (a0, a1, izq, der, col) => {
    const n = 0.32;
    const m0 = izq ? a0 + n : a0, m1 = der ? a1 - n : a1;
    if (izq) ventana('frente', a0, m0, g0, g1, 1.09, {vidrio: col, marco: MARCO, grosor: 0.05});
    ventana('frente', m0, m1, g0, g1, 1.09, {vidrio: col, marco: MARCO, grosor: 0.06});
    if (der) ventana('frente', m1, a1, g0, g1, 1.09, {vidrio: col, marco: MARCO, grosor: 0.05});
  };
  vg(0.3, 3.0, true, true, 0x7c898b);
  vg(3.25, 4.4, false, false, 0x7c898b);
  vg(4.75, 5.6, false, false, 0x7c898b);
  vg(5.8, 7.4, false, true, VIDOSC);
  vg(10.5, 13.05, true, true, VIDOSC);
  vg(13.35, 16.8, true, true, VIDOSC);
  // Blind lines on the left windows
  for (let k = 1; k < 9; k++) {
    const y = g0 + 0.08 + k * 0.165;
    pano('frente', 0.7, 2.6, y, y + 0.025, 1.065, 'liso', 0xb9beba);
    pano('frente', 3.33, 4.32, y, y + 0.025, 1.065, 'liso', 0xb9beba);
    pano('frente', 4.83, 5.52, y, y + 0.025, 1.065, 'liso', 0xb9beba);
  }

  // ---------- Recessed entrance ----------
  ventana('frente', 7.6, 8.55, yBase + 0.02, 3.95, 2.29, {vidrio: VIDOSC, marco: MARCO});
  caja(8.6, 9.15, yBase, yLosa, 1.7, 2.35, 'concreto', BLANCO);
  ventana('frente', 9.2, 10.1, yBase + 0.02, 3.95, 2.29, {vidrio: VIDOSC, marco: MARCO});
  caja(9.3, 9.35, 2.95, 3.4, 2.18, 2.3, 'metal', METAL);
  pano('frente', 8.78, 8.98, 3.1, 3.4, 1.685, 'metal', 0x55585a);
  techo(7.5, 10.2, 1.0, 2.3, yBase + 0.012, 'concreto', 0xa39a8c);

  // ---------- Front staircase ----------
  const sx0 = 7.6, sx1 = 10.2, nS = 11, zA = -1.4, zB = 1.0;
  const paso = (zB - zA) / nS, sub = yBase / (nS + 1);
  for (let i = 0; i < nS; i++) {
    const z0 = zA + i * paso, y = (i + 1) * sub;
    caja(sx0, sx1, i * sub, y - 0.04, z0, zB + 0.02, 'ladrillo', LADR);
    caja(sx0 - 0.02, sx1 + 0.02, y - 0.04, y, z0 - 0.02, z0 + paso + 0.02, 'concreto', 0xa08f80);
  }
  for (const x of [sx0 + 0.08, sx1 - 0.08]) {
    for (const i of [0, 3, 6, 9]) {
      const z = zA + (i + 0.5) * paso, y = (i + 1) * sub;
      caja(x - 0.022, x + 0.022, y - 0.02, y + 0.92, z - 0.022, z + 0.022, 'metal', METAL);
    }
    caja(x - 0.022, x + 0.022, yBase, yBase + 0.95, 0.98, 1.024, 'metal', METAL);
    const za = zA + 0.5 * paso, ya = sub, zb = 1.0, yb = yBase;
    for (const h of [0.3, 0.5, 0.7, 0.9]) {
      const g = h === 0.9 ? 0.03 : 0.013;
      cuad([x, ya + h - g, za], [x, yb + h - g, zb], [x, yb + h + g, zb], [x, ya + h + g, za], 'metal', METAL);
      cuad([x - g, ya + h, za], [x - g, yb + h, zb], [x + g, yb + h, zb], [x + g, ya + h, za], 'metal', METAL);
    }
  }

  // Security camera under the overhang
  caja(12.95, 13.07, 3.95, 4.1, 0.6, 0.72, 'metal', 0xe8e8e8);
  caja(3.2, 3.32, 3.95, 4.1, 0.6, 0.72, 'metal', 0xe8e8e8);

  // ---------- Roof and parapets ----------
  const ROOF = 0x85827b;
  techo(0.2, W - 0.2, 0.3, 9.2, yTecho + 0.015, 'concreto', ROOF);
  techo(5.3, 12.9, 9.2, 12.7, yTecho + 0.015, 'concreto', ROOF);
  techo(0.2, W - 0.2, 12.7, 21.9, yTecho + 0.015, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, yTecho, yPar, z0, z1, 'concreto', BLANCO2);
    caja(x0, x1, yPar, yPar + 0.05, z0, z1, 'liso', GRIS);
  };
  caja(0, W, yPar, yPar + 0.05, 0.06, 0.32, 'liso', GRIS);
  par(0, 0.2, 0.3, 9.4);
  par(W - 0.2, W, 0.3, 9.4);
  par(0.2, 5.1, 9.2, 9.4);
  par(13.1, W - 0.2, 9.2, 9.4);
  par(5.1, 5.3, 9.4, 12.5);
  par(12.9, 13.1, 9.4, 12.5);
  par(0, 5.1, 12.5, 12.7);
  par(13.1, W, 12.5, 12.7);
  par(0, 0.2, 12.7, 22.1);
  par(W - 0.2, W, 12.7, 22.1);
  par(0.2, W - 0.2, 21.9, 22.1);

  // ---------- Set-back glazed penthouse ----------
  const px0 = 2.5, px1 = 13.0, pz0 = 1.7, pz1 = 9.0, pT = 18.5;
  caja(px0, px1, yTecho, pT, pz0, pz1, 'concreto', BLANCO);
  caja(px0 - 0.2, px1 + 0.2, pT, pT + 0.2, pz0 - 0.3, pz1 + 0.15, 'liso', 0xc4c5c0);
  rejilla(px0 + 0.1, px1 - 0.1, 16.45, 18.35, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, pz0, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.04, margenY: 0});
  for (const c of [['izq', px0], ['der', px1]]) {
    ventana(c[0], pz0 + 0.1, pz0 + 3.6, 16.45, 18.35, c[1], {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 4.0, 7.0, 16.5, 18.2, pz1, {vidrio: VID, marco: MARCO, nx: 2});

  // Stair / lift housing and tank at the back
  caja(7.2, 11.0, yTecho, 18.3, 9.8, 13.6, 'concreto', BLANCO2);
  caja(7.1, 11.1, 18.3, 18.42, 9.7, 13.7, 'liso', GRIS);
  pano('fondo', 8.6, 9.5, yTecho + 0.03, 17.95, 13.615, 'metal', 0x6d7072);
  caja(12.6, 14.6, yTecho, 17.3, 15.0, 17.0, 'liso', 0xb5b4ac);

  // ---------- Rear facade ----------
  const pisos = [2.6, filas[0], filas[1], filas[2], filas[3]];
  for (let f = 0; f < 5; f++) {
    const y0 = pisos[f], y1 = y0 + (f === 0 ? 1.4 : hv);
    for (let b = 0; b < 5; b++) {
      ventana('fondo', bays[b][0] + 0.25, bays[b][1] - 0.25, y0, y1, 22.1, {vidrio: VID, marco: MARCO, nx: b === 0 || b === 4 ? 3 : 2});
    }
    if (f > 0) pano('fondo', 0.95, 16.85, y0 - 0.95, y0 - 0.12, 22.115, 'concreto', ROJO);

    // Light wells
    ventana('fondo', 1.2, 3.8, y0, y1, 9.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 14.2, 16.8, y0, y1, 9.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 1.2, 3.8, y0, y1, 12.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 14.2, 16.8, y0, y1, 12.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 10.3, 11.7, y0 + 0.3, y1, 5.1, {vidrio: VID, marco: MARCO});
    ventana('der', 10.3, 11.7, y0 + 0.3, y1, 13.1, {vidrio: VID, marco: MARCO});
  }
  // Rear door
  pano('fondo', 8.3, 9.4, 0, 2.15, 22.115, 'metal', 0x6d7072);
}

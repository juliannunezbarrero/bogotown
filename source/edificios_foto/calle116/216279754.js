export const medidas = { ancho: 29.7, fondo: 32.3, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 29.7, F = 32.3;
  const CREMA = 0xd8cfb0, CREMA2 = 0xcac0a0, LAD = 0x94604a, MARCO = 0x3b3835;
  const VID = [0x5d6a70, 0x727c7e, 0x4c585e, 0x87908e];
  const HP = 2.75, NP = 5, SILL = 1.5, HV = 1.45, TOP = 14.7;
  const nucleo = { frente: 0.8, izq: 0.6, fondo: 0.8, der: 1.6 };

  // Box measured by its depth d from the edge of the lot on each side
  function bx(c, a0, a1, y0, y1, d0, d1, m, col){
    if (c === 'frente') caja(a0, a1, y0, y1, d0, d1, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, F - d1, F - d0, m, col);
    else if (c === 'izq') caja(d0, d1, y0, y1, a0, a1, m, col);
    else caja(W - d1, W - d0, y0, y1, a0, a1, m, col);
  }
  function plano(c, d){
    return c === 'frente' || c === 'izq' ? d : (c === 'fondo' ? F - d : W - d);
  }
  function vidrio(i, j){ return VID[(i * 3 + j * 5 + i * j) % 4]; }

  // Cream section: projecting spandrel bands with recessed windows
  function crema(c, a0, a1, d, vanos){
    bx(c, a0, a1, 0, TOP, d, nucleo[c] + 0.05, 'liso', CREMA2);
    bx(c, a0, a1, 0, SILL, d - 0.25, d, 'liso', CREMA);
    for (let f = 0; f < NP; f++){
      const y0 = f * HP + SILL, y1 = y0 + HV;
      const sig = f === NP - 1 ? TOP + 0.05 : y0 + HP;
      bx(c, a0, a1, y1, sig, d - 0.25, d, 'liso', CREMA);
      let prev = a0;
      for (let i = 0; i < vanos.length; i++){
        const v = vanos[i];
        if (v[0] - prev > 0.05) bx(c, prev, v[0], y0, y1, d - 0.2, d, 'liso', CREMA);
        ventana(c, v[0], v[1], y0, y1, plano(c, d), {
          vidrio: vidrio(i + Math.floor(a0), f), marco: MARCO, nx: v[2] || 2, ny: 1
        });
        prev = v[1];
      }
      if (a1 - prev > 0.05) bx(c, prev, a1, y0, y1, d - 0.2, d, 'liso', CREMA);
    }
  }
  function ladrillo(c, a0, a1, d, top){
    bx(c, a0, a1, 0, top, d, nucleo[c] + 0.05, 'ladrillo', LAD);
    bx(c, a0, a1, top, top + 0.1, d, nucleo[c] + 0.05, 'concreto', CREMA2);
  }

  // Main volume and flat roof
  caja(0.6, W - 1.6, 0, 14.3, 0.8, F - 0.8, 'liso', CREMA2);
  techo(0.65, W - 1.65, 0.85, F - 0.85, 14.32, 'concreto', 0x8d8a82);

  // MAIN FACADE
  ladrillo('frente', 0, 1.7, 0, 14.85);
  crema('frente', 1.7, 4.9, 0.4, [[1.95, 4.65, 2]]);
  ladrillo('frente', 4.9, 7.6, 0, 14.85);
  crema('frente', 7.6, 23, 0.4, [
    [7.85, 11.4, 3], [11.6, 13.4, 2], [14.0, 16.3, 2], [17.0, 19.6, 2], [20.05, 22.75, 2]
  ]);
  ladrillo('frente', 23, 26.4, 0, 14.85);
  crema('frente', 26.4, 28.95, 0.55, [[26.65, 28.6, 2]]);

  // RIGHT FACADE (entrance side)
  crema('der', 0.4, 3.2, 0.7, [[0.75, 2.95, 2]]);
  ladrillo('der', 3.2, 7, 0.25, 14.85);
  crema('der', 7, 11.5, 0.6, [[7.3, 11.2, 3]]);
  ladrillo('der', 11.5, 16.5, 1.2, 14.6);
  crema('der', 16.5, 22.5, 0.35, [[16.8, 19.35, 2], [19.6, 22.2, 2]]);
  ladrillo('der', 22.5, 26.5, 0.3, 14.85);
  crema('der', 26.5, 31.9, 0.6, [[26.8, 29.1, 2], [29.4, 31.6, 2]]);

  // Windows and cream sills in the recessed brick bay above the entrance
  for (let f = 1; f < NP; f++){
    const y0 = f * HP + SILL;
    bx('der', 11.9, 16.1, y0 - 0.25, y0, 1.0, 1.2, 'liso', CREMA);
    ventana('der', 12, 13.85, y0, y0 + HV, W - 1.2, { vidrio: vidrio(f, 1), marco: MARCO, nx: 2 });
    ventana('der', 14.15, 16, y0, y0 + HV, W - 1.2, { vidrio: vidrio(f, 2), marco: MARCO, nx: 2 });
  }

  // Entrance: steps, brick planters, glass doors, canopy with sign
  bx('der', 12.4, 15.6, 0, 0.15, 0.1, 1.2, 'concreto', 0xa8a296);
  bx('der', 12.4, 15.6, 0.15, 0.3, 0.4, 1.2, 'concreto', 0xa8a296);
  bx('der', 12.4, 15.6, 0.3, 0.45, 0.7, 1.2, 'concreto', 0xa8a296);
  bx('der', 11.5, 12.4, 0, 0.9, 0.1, 1.2, 'ladrillo', LAD);
  bx('der', 15.6, 16.5, 0, 0.9, 0.1, 1.2, 'ladrillo', LAD);
  ventana('der', 12.5, 15.5, 0.45, 2.75, W - 1.2, { vidrio: 0x3e494e, marco: MARCO, nx: 4, ny: 1 });
  bx('der', 11.5, 16.5, 2.85, 3.65, 0.06, 1.2, 'liso', CREMA);
  aviso('der', 12, 16, 2.98, 3.52, W - 0.04, 'Escorial II', { fondo: CREMA, tinta: 0x4a3a2c });

  // LEFT SIDE (inferred)
  crema('izq', 0.8, 8, 0.45, [[1.8, 4, 2], [5, 7.2, 2]]);
  ladrillo('izq', 8, 11, 0.15, 14.85);
  crema('izq', 11, 21, 0.45, [[11.6, 14, 2], [14.8, 17.2, 2], [18, 20.4, 2]]);
  ladrillo('izq', 21, 24, 0.15, 14.85);
  crema('izq', 24, 31.5, 0.45, [[24.8, 27, 2], [28.2, 30.4, 2]]);

  // BACK (inferred)
  crema('fondo', 0.35, 6.5, 0.5, [[1, 3.2, 2], [3.8, 6, 2]]);
  ladrillo('fondo', 6.5, 9.5, 0.1, 14.85);
  crema('fondo', 9.5, 20, 0.5, [[10, 12.6, 2], [13.4, 16, 2], [16.9, 19.5, 2]]);
  ladrillo('fondo', 20, 23, 0.1, 14.85);
  crema('fondo', 23, 28.9, 0.5, [[23.5, 25.7, 2], [26.2, 28.4, 2]]);

  // Sloping crowns over the cream bays of the right side
  function cuna(x0, x1, z0, z1, y, h0, h1){
    cuad([x1, y, z0], [x1, y, z1], [x1, y + h1, z1], [x1, y + h0, z0], 'liso', CREMA);
    cuad([x0, y, z0], [x0, y, z1], [x0, y + h1, z1], [x0, y + h0, z0], 'liso', CREMA);
    cuad([x0, y, z0], [x1, y, z0], [x1, y + h0, z0], [x0, y + h0, z0], 'liso', CREMA);
    cuad([x0, y, z1], [x1, y, z1], [x1, y + h1, z1], [x0, y + h1, z1], 'liso', CREMA);
    cuad([x0, y + h0, z0], [x1, y + h0, z0], [x1, y + h1, z1], [x0, y + h1, z1], 'concreto', 0xa39c88);
  }
  cuna(25, W - 0.38, 16.5, 22.5, 14.28, 1.9, 0.65);
  cuna(25, W - 0.63, 26.5, 31.6, 14.28, 1.9, 0.65);

  // Penthouse at the front right corner, with a sloping back
  caja(20, 27.8, 14.2, 17.2, 1.6, 7.6, 'liso', CREMA);
  caja(19.9, 27.9, 17.2, 17.35, 1.5, 7.7, 'concreto', CREMA2);
  cuna(20, 27.8, 7.6, 10.6, 14.28, 2.9, 0.6);
  ventana('frente', 21, 23.4, 15.2, 16.6, 1.6, { vidrio: VID[0], marco: MARCO, nx: 2 });
  ventana('frente', 24.4, 26.8, 15.2, 16.6, 1.6, { vidrio: VID[1], marco: MARCO, nx: 2 });
  ventana('der', 2.4, 4.4, 15.2, 16.6, 27.8, { vidrio: VID[2], marco: MARCO, nx: 2 });

  // Blue dish on the penthouse
  caja(25.9, 26.1, 17.3, 17.9, 4.9, 5.1, 'metal', 0x777b7e);
  caja(25.3, 26.7, 17.85, 18.1, 4.6, 5.4, 'liso', 0x35587a);
  caja(25.6, 26.4, 17.87, 18.12, 4.3, 5.7, 'liso', 0x35587a);

  // Stair and lift core
  caja(10.5, 15.5, 14.2, 16.7, 13, 18.5, 'liso', CREMA);
  caja(10.4, 15.6, 16.7, 16.85, 12.9, 18.6, 'concreto', CREMA2);
  ventana('der', 14.6, 16.6, 15.2, 16.2, 15.5, { vidrio: VID[0], marco: MARCO, nx: 2 });

  // Capped chimneys
  const chimeneas = [[26, 12], [26, 15], [23.8, 19], [23.8, 24.5], [5, 9], [5, 22], [17, 27]];
  for (const q of chimeneas){
    caja(q[0], q[0] + 1, 14.2, 15.9, q[1], q[1] + 0.9, 'liso', CREMA);
    caja(q[0] - 0.12, q[0] + 1.12, 15.9, 16.05, q[1] - 0.12, q[1] + 1.02, 'concreto', 0x9b9484);
    caja(q[0] + 0.2, q[0] + 0.8, 16.05, 16.3, q[1] + 0.15, q[1] + 0.75, 'concreto', 0x7d776b);
  }
}

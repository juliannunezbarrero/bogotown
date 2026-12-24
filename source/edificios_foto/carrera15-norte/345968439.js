export const medidas = { ancho: 18.2, fondo: 23.7, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc9c5b9, JUNTA = 0xa5a196, CREMA = 0xd2cec3, ROJO = 0x9a5a45, RAMPA = 0xa3614f;
  const PIEDRA = 0x8a6a45, PIEDRA2 = 0xa08560, GRADA = 0xb9ae9b, BLANCO = 0xe4e4df;
  const VID = 0x4a5357, PERS = 0xb4babb, OSC = 0x24282a, MURO = 0xc4c0b6, LOSA = 0x8f8c85, PERG = 0x57504a;
  const T = 13.4, C = 14.0, S = 4.2, P = 1.5;

  // ---------- Main volumes ----------
  caja(0.1, 18.15, S, T, 0.15, 8.6, 'liso', BEIGE);
  caja(0.1, 6.2, 0, S, 1.8, 8.6, 'liso', PIEDRA2);
  caja(6.2, 11.8, 0, S, 3.0, 8.6, 'liso', PIEDRA2);
  caja(11.8, 18.15, 0, S, 1.8, 8.6, 'liso', PIEDRA2);
  caja(3.5, 12.9, 0, T, 8.6, 15.2, 'liso', MURO);
  caja(0.15, 3.6, 0, T, 13.2, 15.2, 'liso', MURO);
  caja(0.15, 18.1, 0, T, 15.2, 23.5, 'liso', MURO);
  // roof decks
  techo(0.3, 17.95, 0.3, 8.6, T + 0.02, 'concreto', LOSA);
  techo(3.6, 12.8, 8.6, 15.2, T + 0.02, 'concreto', LOSA);
  techo(0.3, 17.95, 15.2, 23.4, T + 0.02, 'concreto', LOSA);
  // soffit over the recessed ground floor
  cuad([0, S, 0], [18.2, S, 0], [18.2, S, 3.0], [0, S, 3.0], 'liso', 0xbdb5a5);

  // ---------- Main facade ----------
  const bays = [[0.9, 5.1], [6.55, 8.95], [10.45, 12.95], [14.45, 17.05]];
  const pil = [[0, 0.9], [5.1, 6.55], [8.95, 10.45], [12.95, 14.45], [17.05, 18.2]];
  const yv = [[5.3, 6.9], [8.0, 9.6], [10.7, 12.3]];
  const yr = [[4.2, 5.3], [6.9, 8.0], [9.6, 10.7]];

  for (const [a, b] of pil) {
    caja(a, b, S, 12.6, 0, 0.3, 'liso', BEIGE);
    for (let k = 1; k < 10; k++) {
      const y = S + k * 0.84;
      pano('frente', a, b, y - 0.012, y + 0.012, -0.01, 'liso', JUNTA);
    }
    const m = (a + b) / 2;
    pano('frente', m - 0.012, m + 0.012, S, 12.6, -0.01, 'liso', JUNTA);
  }
  bays.forEach(([a, b], i) => {
    caja(a, b, 12.3, 12.6, 0.02, 0.3, 'liso', BEIGE);
    for (const [y0, y1] of yr) caja(a, b, y0, y1, 0.04, 0.3, 'liso', ROJO);
    yv.forEach(([y0, y1], j) => {
      const claro = j === 1 || (j === 0 && i === 1);
      const o = { vidrio: claro ? PERS : VID, marco: BLANCO, grosor: 0.05, saliente: 0.06 };
      const n = 0.4;
      if (i === 0) {
        const m = (a + b) / 2;
        ventana('frente', a, a + n, y0, y1, 0.15, o);
        ventana('frente', a + n, m, y0, y1, 0.15, o);
        ventana('frente', m, m + n, y0, y1, 0.15, o);
        ventana('frente', m + n, b, y0, y1, 0.15, o);
      } else {
        ventana('frente', a, a + n, y0, y1, 0.15, o);
        ventana('frente', a + n, b - n, y0, y1, 0.15, o);
        ventana('frente', b - n, b, y0, y1, 0.15, o);
      }
      if (claro) {
        for (let k = 1; k < 7; k++) {
          const y = y0 + k * (y1 - y0) / 7;
          pano('frente', a + 0.06, b - 0.06, y - 0.01, y + 0.01, 0.11, 'liso', 0x8d9394);
        }
      }
    });
  });
  aviso('frente', 1.5, 2.5, 5.6, 6.3, 0.08, 'VENDO', { fondo: 0xf0efec, tinta: 0xc0282c });
  aviso('frente', 11.3, 12.1, 5.9, 6.4, 0.08, 'VENDO', { fondo: 0xf0efec, tinta: 0xc0282c });

  // ---------- Projecting cornice ----------
  caja(0, 18.2, 12.6, C, -0.5, 0.3, 'liso', CREMA);
  cuad([0, 12.6, -0.5], [18.2, 12.6, -0.5], [18.2, 12.6, 0.1], [0, 12.6, 0.1], 'liso', 0xa8a498);
  caja(0, 18.2, C, C + 0.07, -0.54, 0.34, 'liso', 0xaaa69b);
  pano('frente', 0, 18.2, 13.29, 13.31, -0.51, 'liso', JUNTA);
  for (let k = 1; k < 20; k++) {
    const x = k * 0.91;
    pano('frente', x - 0.01, x + 0.01, 12.6, C, -0.51, 'liso', JUNTA);
  }

  // ---------- Parapets ----------
  caja(0.1, 0.3, T, C, 0.3, 8.6, 'liso', MURO);
  caja(17.95, 18.15, T, C, 0.3, 8.6, 'liso', MURO);
  caja(0.1, 3.5, T, C, 8.4, 8.6, 'liso', MURO);
  caja(12.9, 18.15, T, C, 8.4, 8.6, 'liso', MURO);
  caja(3.5, 3.7, T, C, 8.4, 13.4, 'liso', MURO);
  caja(12.7, 12.9, T, C, 8.4, 15.4, 'liso', MURO);
  caja(0.15, 3.7, T, C, 13.2, 13.4, 'liso', MURO);
  caja(12.7, 18.1, T, C, 15.2, 15.4, 'liso', MURO);
  caja(0.15, 0.35, T, C, 13.2, 23.5, 'liso', MURO);
  caja(17.9, 18.1, T, C, 15.2, 23.5, 'liso', MURO);
  caja(0.15, 18.1, T, C, 23.3, 23.5, 'liso', MURO);

  // ---------- Rooftop pergola with translucent roof ----------
  const g0 = 9.4, g1 = 17.8, gz0 = 0.1, gz1 = 3.4;
  caja(g0, g1, T, 14.95, gz1, gz1 + 0.12, 'liso', 0x8b8376);
  cuad([g0, 15.12, gz0], [g1, 15.12, gz0], [g1, 14.95, gz1 + 0.12], [g0, 14.95, gz1 + 0.12], 'liso', 0xa8a08e);
  caja(g0, g1, 15.02, 15.12, gz0, gz0 + 0.08, 'metal', PERG);
  caja(g0, g1, C + 0.05, C + 0.16, gz0, gz0 + 0.08, 'metal', PERG);
  const np = 12;
  for (let k = 0; k <= np; k++) {
    const x = g0 + k * (g1 - g0 - 0.06) / np;
    caja(x, x + 0.06, C, 15.1, gz0, gz0 + 0.07, 'metal', PERG);
    cuad([x, 15.08, gz0], [x, 14.96, gz0], [x, 14.8, gz1], [x, 14.92, gz1], 'metal', PERG);
    if (k < np) {
      const x2 = x + (g1 - g0 - 0.06) / np;
      cuad([x, 15.06, gz0 + 0.05], [x + 0.06, 15.06, gz0 + 0.05], [x2 + 0.03, 14.87, gz1], [x2 - 0.03, 14.87, gz1], 'metal', PERG);
    }
  }
  for (const x of [g0, g1 - 0.06]) {
    caja(x, x + 0.06, T, 15.0, gz1 - 0.06, gz1 + 0.02, 'metal', PERG);
    cuad([x + 0.03, C, gz0], [x + 0.03, C, gz1], [x + 0.03, 14.95, gz1], [x + 0.03, 15.1, gz0], 'liso', 0x8f8778);
  }

  // ---------- Roof boxes, chimney, antenna ----------
  caja(7.8, 10.8, T, 17.2, 9.2, 12.4, 'concreto', 0xc3c3be);
  caja(7.7, 10.9, 17.2, 17.32, 9.1, 12.5, 'concreto', 0xa5a5a0);
  ventana('der', 10.0, 10.9, T + 0.05, 15.5, 10.8, { vidrio: 0x5a5a58, marco: 0x77756f });
  caja(13.6, 16.2, T, 16.6, 16.0, 18.6, 'concreto', 0xa9a9a4);
  caja(0.8, 1.7, T, 15.2, 2.0, 2.9, 'liso', 0xd6d5cf);
  caja(0.7, 1.8, 15.2, 15.32, 1.9, 3.0, 'liso', 0xb0aea7);
  caja(9.2, 9.24, T, 16.8, 0.8, 0.84, 'metal', 0x6a6a6a);
  caja(8.7, 9.75, 16.7, 16.73, 0.8, 0.83, 'metal', 0x6a6a6a);
  for (let k = 0; k < 5; k++) caja(8.75 + k * 0.23, 8.77 + k * 0.23, 16.58, 16.86, 0.8, 0.83, 'metal', 0x6a6a6a);

  // ---------- Stairs and landings ----------
  const escalera = (x0, x1) => {
    const n = 8, dz = 1.95 / n;
    for (let k = 0; k < n; k++) {
      const z = -1.5 + k * dz, h = (k + 1) * P / n;
      caja(x0, x1, 0, h, z, z + dz + 0.02, 'concreto', GRADA);
      pano('frente', x0, x1, h - 0.035, h, z - 0.005, 'liso', 0x8f8576);
    }
    caja(x0, x1, 0, P, 0.45, 1.85, 'concreto', GRADA);
  };
  escalera(0.25, 5.6);
  escalera(11.9, 17.85);

  // sloping terracotta side walls
  const muro = (x0, x1) => {
    const z0 = -1.5, z1 = 0.45, h0 = 0.75, h1 = 2.3;
    for (const x of [x0, x1]) cuad([x, 0, z0], [x, 0, z1], [x, h1, z1], [x, h0, z0], 'liso', RAMPA);
    pano('frente', x0, x1, 0, h0, z0, 'liso', RAMPA);
    inclinado(x0, x1, h0, z0, h1, z1, 'liso', 0xb27463);
    caja(x0, x1, 0, h1, z1, z1 + 0.35, 'liso', RAMPA);
  };
  muro(0, 0.25);
  muro(5.6, 6.1);
  muro(11.5, 11.9);
  muro(17.85, 18.2);

  // ---------- Garage and central terrace ----------
  caja(6.1, 11.6, 0, P, 0.55, 3.05, 'liso', OSC);
  caja(6.1, 11.6, 1.35, 1.65, 0.1, 3.05, 'liso', PIEDRA2);
  caja(9.9, 11.6, 0, 1.65, 0.1, 0.6, 'liso', PIEDRA);
  const nb = 13;
  for (let k = 0; k < nb; k++) {
    const x = 6.16 + k * 0.285;
    pano('frente', x, x + 0.09, 0, 1.35, 0.5, 'metal', 0xcfd0ca);
    const y = k % 2 ? 0.3 : 0.65;
    pano('frente', x + 0.09, x + 0.285, y, y + 0.3, 0.5, 'metal', 0xcfd0ca);
  }
  caja(6.1, 9.9, 0, 0.08, 0.47, 0.57, 'metal', 0xcfd0ca);
  caja(6.1, 9.9, 1.25, 1.36, 0.47, 0.57, 'metal', 0xcfd0ca);
  baranda('frente', 6.1, 11.6, 1.65, 0.18, { alto: 0.9, color: 0xb9bcbc, cada: 0.9 });
  caja(6.1, 11.6, 2.05, 2.09, 0.16, 0.2, 'metal', 0xb9bcbc);
  caja(6.1, 11.6, 2.3, 2.34, 0.16, 0.2, 'metal', 0xb9bcbc);

  // ---------- Stone columns ----------
  for (const [a, b] of [[0, 0.65], [5.6, 6.15], [13.1, 13.6], [17.4, 18.2]]) {
    caja(a, b, 0, S, 0.46, 1.0, 'liso', PIEDRA);
    for (let k = 1; k < 4; k++) pano('frente', a, b, P + k * 0.7, P + k * 0.7 + 0.02, 0.45, 'liso', 0x6d5235);
  }

  // ---------- Recessed ground floor fronts ----------
  const puerta = { vidrio: 0x7b8484, marco: BLANCO, grosor: 0.09, nx: 2, ny: 4 };
  // left shop
  ventana('frente', 0.7, 2.8, 1.95, 3.95, 1.8, { vidrio: 0x5b5d58, marco: 0xa79c87, nx: 3 });
  aviso('frente', 1.5, 2.4, 2.8, 3.4, 1.72, 'ARRIENDO', { fondo: 0xe6e3da, tinta: 0xb5382f });
  ventana('frente', 2.9, 3.95, P, 3.95, 1.8, puerta);
  ventana('frente', 4.1, 5.25, P, 3.95, 1.8, puerta);
  // central lobby
  ventana('frente', 6.3, 7.4, 1.75, 3.95, 3.0, { vidrio: 0x4a4c48, marco: 0x6f695d });
  ventana('frente', 7.5, 9.7, 1.65, 3.95, 3.0, { vidrio: 0x3c4344, marco: 0x8d8f8c, nx: 4 });
  ventana('frente', 9.8, 11.7, 2.2, 3.95, 3.0, { vidrio: 0x50504a, marco: 0x6f695d, nx: 2 });
  // right shop
  ventana('frente', 11.95, 13.05, P, 3.95, 1.8, puerta);
  ventana('frente', 13.65, 14.5, P, 3.95, 1.8, { vidrio: OSC, marco: BLANCO, grosor: 0.08 });
  pano('frente', 13.8, 14.35, 1.7, 2.4, 1.72, 'liso', 0x1d2230);
  ventana('frente', 14.6, 17.35, 1.9, 3.95, 1.8, { vidrio: 0x34383a, marco: 0xd0d0cb, nx: 3 });
  pano('frente', 14.7, 17.25, 3.35, 3.85, 1.72, 'liso', 0x23222a);
  pano('frente', 14.85, 15.05, 3.48, 3.74, 1.71, 'liso', 0xe8e8e8);
  pano('frente', 15.15, 16.2, 3.56, 3.66, 1.71, 'liso', 0xe8e8e8);
  pano('frente', 14.7, 15.7, 2.5, 3.3, 1.72, 'liso', 0x6e2f2c);
  for (let k = 0; k < 9; k++) {
    const x = 15.85 + k * 0.16;
    pano('frente', x, x + 0.025, 1.95, 3.33, 1.71, 'metal', 0xd0d0cb);
  }

  // ---------- Light wells ----------
  const o2 = { vidrio: VID, marco: BLANCO, nx: 2 };
  const pisos = [[2.4, 3.8], [5.3, 6.8], [8.0, 9.5], [10.7, 12.2]];
  for (const [y0, y1] of pisos) {
    ventana('fondo', 0.9, 2.7, y0, y1, 8.6, o2);
    ventana('fondo', 14.4, 16.8, y0, y1, 8.6, o2);
    ventana('izq', 9.8, 12.0, y0, y1, 3.5, o2);
    ventana('der', 9.8, 11.4, y0, y1, 12.9, o2);
    ventana('der', 12.6, 14.2, y0, y1, 12.9, o2);
    ventana('frente', 0.9, 2.7, y0, y1, 13.2, o2);
    ventana('frente', 14.4, 16.8, y0, y1, 15.2, o2);
  }

  // ---------- Rear facade ----------
  bays.forEach(([a, b], i) => {
    for (const [y0, y1] of yr) pano('fondo', a, b, y0, y1, 23.52, 'liso', ROJO);
    for (const [y0, y1] of yv) ventana('fondo', a, b, y0, y1, 23.5, { vidrio: VID, marco: BLANCO, nx: i === 0 ? 4 : 3 });
    if (i === 1) ventana('fondo', a + 0.6, b - 0.6, 0, 2.4, 23.5, { vidrio: OSC, marco: BLANCO, nx: 2 });
    else ventana('fondo', a, b, 1.5, 3.5, 23.5, { vidrio: VID, marco: BLANCO, nx: 3 });
  });
}

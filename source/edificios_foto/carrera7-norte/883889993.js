export const medidas = { ancho: 14.9, fondo: 22.0, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd8ceb2, CLARO = 0xe2dac2, BANDA = 0xb1a863, ALERO = 0xbdb57a;
  const ZOCALO = 0x9d9684, TEJA = 0xc3c7c8, VID = 0x5f7078, MARCO = 0xeeeee6, OSC = 0x3c4144;
  const H = 2.8, X0 = 0.4, X1 = 14.5, Z0 = 1.4, Z1 = 20.7;
  const PX0 = 3.7, PX1 = 8.1, PZ0 = 0.4, PZ1 = 21.6;

  // Main volumes: long block plus the projecting central bodies, front and back
  caja(X0, X1, 0, 8.45, Z0, Z1, 'liso', MURO);
  caja(PX0, PX1, 0, 8.45, PZ0, Z0 + 0.1, 'liso', CLARO);
  caja(PX0, PX1, 0, 8.45, Z1 - 0.1, PZ1, 'liso', CLARO);

  // Plinth
  caja(X0 - 0.05, X1 + 0.05, 0, 0.35, Z0 - 0.05, Z1 + 0.05, 'concreto', ZOCALO);
  caja(PX0 - 0.05, PX1 + 0.05, 0, 0.35, PZ0 - 0.05, Z0, 'concreto', ZOCALO);
  caja(PX0 - 0.05, PX1 + 0.05, 0, 0.35, Z1, PZ1 + 0.05, 'concreto', ZOCALO);

  // Olive bands at the slabs and under the eaves
  const bandas = [[2.68, 2.94], [5.48, 5.74], [8.14, 8.46]];
  for (const [a, b] of bandas) {
    caja(X0 - 0.09, X1 + 0.09, a, b, Z0 - 0.09, Z1 + 0.09, 'liso', BANDA);
    caja(PX0 - 0.09, PX1 + 0.09, a, b, PZ0 - 0.09, Z0, 'liso', BANDA);
    caja(PX0 - 0.09, PX1 + 0.09, a, b, Z1, PZ1 + 0.09, 'liso', BANDA);
  }

  // Long side facades: single, single, double, double, single, single
  const vanos = [[2.9, 1.3], [6.0, 1.3], [9.25, 2.5], [12.85, 2.5], [16.1, 1.3], [19.2, 1.3]];
  const pilas = [4.45, 7.4, 11.05, 14.7, 17.65];
  for (let f = 0; f < 3; f++) {
    const y = f * H;
    for (const [c, w] of vanos) {
      const a = c - w / 2, b = c + w / 2, nx = w > 2 ? 4 : 2;
      const op = { vidrio: VID, marco: MARCO, nx: nx, ny: 1 };
      ventana('der', a, b, y + 1.05, y + 2.4, X1, op);
      ventana('izq', a, b, y + 1.05, y + 2.4, X0, op);
      // Sills
      caja(X1 - 0.05, X1 + 0.12, y + 0.95, y + 1.05, a - 0.08, b + 0.08, 'concreto', CLARO);
      caja(X0 - 0.12, X0 + 0.05, y + 0.95, y + 1.05, a - 0.08, b + 0.08, 'concreto', CLARO);
    }
  }
  for (const z of pilas) {
    caja(X1 - 0.05, X1 + 0.16, 0, 8.4, z - 0.2, z + 0.2, 'liso', CLARO);
    caja(X0 - 0.16, X0 + 0.05, 0, 8.4, z - 0.2, z + 0.2, 'liso', CLARO);
  }
  // White downpipes beside two of the pilasters
  for (const z of [7.72, 14.38]) {
    caja(X1 - 0.02, X1 + 0.13, 0, 8.4, z - 0.05, z + 0.05, 'metal', 0xf0eee6);
    caja(X0 - 0.13, X0 + 0.02, 0, 8.4, z - 0.05, z + 0.05, 'metal', 0xf0eee6);
  }

  // End facades: narrow windows at the left, stair body, mostly blank wall at the right
  for (const cara of ['frente', 'fondo']) {
    const fr = cara === 'frente';
    const pw = fr ? Z0 : Z1, pc = fr ? PZ0 : PZ1;
    for (let f = 0; f < 3; f++) {
      const y = f * H;
      ventana(cara, 1.35, 2.35, y + 1.05, y + 2.4, pw, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana(cara, 9.2, 9.9, y + 1.05, y + 2.4, pw, { vidrio: VID, marco: MARCO });
      ventana(cara, 4.05, 4.65, y + 0.95, y + 2.4, pc, { vidrio: VID, marco: MARCO, ny: 2 });
      ventana(cara, 7.15, 7.75, y + 0.95, y + 2.4, pc, { vidrio: VID, marco: MARCO, ny: 2 });
      if (f > 0) {
        ventana(cara, 5.2, 6.6, y + 0.75, y + 2.4, pc, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
      }
    }
    // Glazed entrance and canopy
    ventana(cara, 5.1, 6.7, 0.05, 2.3, pc, { vidrio: 0x47545a, marco: 0xd5d6d0, nx: 2, ny: 2, saliente: 0.09 });
    if (fr) caja(4.85, 6.95, 2.42, 2.56, 0.02, PZ0 + 0.05, 'concreto', ALERO);
    else caja(4.85, 6.95, 2.42, 2.56, PZ1 - 0.05, 21.98, 'concreto', ALERO);
  }

  // Overhanging eaves
  caja(0, 14.9, 8.44, 8.7, 1.1, 21.0, 'liso', ALERO);
  caja(3.4, 8.4, 8.44, 8.7, 0, 1.15, 'liso', ALERO);
  caja(3.4, 8.4, 8.44, 8.7, 20.95, 22.0, 'liso', ALERO);

  // Low hipped metal roof
  const E = 8.7, R = 9.7, xm = 7.45, za = 6.0, zb = 16.1;
  cuad([14.9, E, 1.1], [14.9, E, 21], [xm, R, zb], [xm, R, za], 'metal', TEJA);
  cuad([0, E, 21], [0, E, 1.1], [xm, R, za], [xm, R, zb], 'metal', TEJA);
  cuad([0, E, 1.1], [14.9, E, 1.1], [xm + 0.02, R, za], [xm - 0.02, R, za], 'metal', TEJA);
  cuad([14.9, E, 21], [0, E, 21], [xm - 0.02, R, zb], [xm + 0.02, R, zb], 'metal', TEJA);

  // Small roofs over the projecting bodies, running into the hips
  inclinado(3.4, 8.4, E, 0, 9.29, 4.0, 'metal', TEJA);
  cuad([3.4, E, 22], [8.4, E, 22], [8.4, 9.29, 18.1], [3.4, 9.29, 18.1], 'metal', TEJA);
  for (const x of [3.4, 8.4]) {
    cuad([x, E, 0], [x, E, 1.1], [x, 8.88, 2.0], [x, 9.29, 4.0], 'metal', TEJA);
    cuad([x, E, 22], [x, E, 21], [x, 8.88, 20.1], [x, 9.29, 18.1], 'metal', TEJA);
  }

  // Ridge cap and dark rooftop elements
  caja(xm - 0.15, xm + 0.15, 9.6, 9.7, za, zb, 'metal', 0xa9aeb0);
  for (const z of [5.6, 8.6, 13.0]) {
    caja(11.0, 12.2, 8.95, 9.36, z, z + 1.5, 'metal', OSC);
  }
  caja(3.0, 4.0, 8.95, 9.4, 10.2, 11.4, 'metal', OSC);
}

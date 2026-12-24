export const medidas = { ancho: 18.6, fondo: 32.7, alto: 18.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644a, BR2 = 0x935440, GR = 0x7d8894, GR2 = 0x68727d;
  const BL = 0xd3d3cf, VI = 0x73838d, MA = 0xc9cccb, RO = 0x85827d, CORT = 0xb4bab8;

  // ---------- Low podium with terrace ----------
  caja(0.6, 18.5, 0, 2.9, 0.05, 1.2, 'liso', BL);
  caja(0.6, 17.2, 0, 4.9, 1.2, 3.7, 'ladrillo', BR2);
  caja(13.8, 17.2, 0, 4.9, 3.7, 14, 'ladrillo', BR2);
  caja(17.2, 18.5, 0, 2.9, 1.2, 14, 'liso', BL);
  // sloping brick skirt above the white wall
  cuad([0.6, 2.9, 0.05], [18.5, 2.9, 0.05], [17.2, 4.9, 1.2], [0.6, 4.9, 1.2], 'ladrillo', BR2);
  cuad([18.5, 2.9, 0.05], [18.5, 2.9, 14], [17.2, 4.9, 14], [17.2, 4.9, 1.2], 'ladrillo', BR2);
  cuad([0.6, 2.9, 0.05], [0.6, 2.9, 1.2], [0.6, 4.9, 1.2], [0.6, 4.88, 1.19], 'ladrillo', BR2);
  cuad([18.5, 2.9, 14], [17.2, 2.9, 14], [17.2, 4.9, 14], [17.21, 4.88, 14], 'ladrillo', BR2);
  caja(0.6, 18.5, 2.82, 2.96, 0, 0.14, 'concreto', 0xa9a49c);
  caja(0.6, 17.2, 4.85, 5.03, 1.12, 1.4, 'concreto', 0xc2beb6);
  techo(0.6, 17.2, 1.4, 3.7, 4.93, 'concreto', 0x9b958c);
  techo(13.9, 17.2, 3.7, 14, 4.93, 'concreto', 0x9b958c);
  baranda('frente', 0.65, 17.15, 5.03, 1.25, { alto: 1.1, color: 0xe2e4e3, cada: 0.22 });
  baranda('der', 1.25, 13.9, 4.92, 17.12, { alto: 1.2, color: 0xe2e4e3, cada: 0.3 });
  baranda('izq', 1.25, 3.1, 4.92, 0.68, { alto: 1.2, color: 0xe2e4e3, cada: 0.25 });
  // service door in the white wall
  caja(17.1, 18.1, 0, 2.2, 0.01, 0.06, 'metal', 0x9da2a3);

  // ---------- Main tower ----------
  caja(0.3, 13.9, 0, 16.2, 3.7, 28, 'ladrillo', BR);
  // front brick planes: left pier, centre pier, right-hand block
  caja(0.3, 1.6, 0, 15.6, 3.15, 3.7, 'ladrillo', BR);
  caja(3.7, 4.1, 0, 13.2, 3.15, 3.7, 'ladrillo', BR);
  caja(7.7, 13.9, 0, 16.9, 3.15, 3.7, 'ladrillo', BR);

  const pisos = [[6.4, 7.85], [9.0, 10.45], [11.6, 13.05]];
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i][0], y1 = pisos[i][1];
    // narrow left bay with blue-grey spandrels
    const base = i === 0 ? 4.9 : pisos[i - 1][1] + 0.12;
    caja(1.6, 3.7, base, y0, 3.2, 3.7, 'liso', GR);
    ventana('frente', 1.65, 3.65, y0, y1, 3.68, { vidrio: VI, marco: MA, nx: 3, ny: 1 });
    // wide bay with brick spandrels
    const yb = y0 + 0.3;
    const baseB = i === 0 ? 4.9 : pisos[i - 1][1] + 0.1;
    caja(4.1, 7.7, baseB, yb, 3.3, 3.7, 'ladrillo', BR);
    ventana('frente', 4.15, 6.1, yb, y1, 3.68, { vidrio: VI, marco: MA, nx: 2, ny: 1 });
    ventana('frente', 6.2, 7.65, yb, y1, 3.68, { vidrio: 0x5d6b75, marco: MA, nx: 2, ny: 1 });
    // slab edge over the recess
    caja(1.6, 7.7, y1, y1 + 0.12, 3.2, 3.7, 'concreto', GR2);
    // right-hand window with its panel
    ventana('frente', 8.1, 10.6, y0, y1, 3.15, { vidrio: i === 1 ? CORT : VI, marco: MA, nx: i === 2 ? 2 : 3, ny: i === 0 ? 3 : 1 });
    if (i < 2) caja(8.1, 10.6, y1 + 0.08, pisos[i + 1][0] - 0.08, 3.09, 3.2, 'liso', i === 0 ? GR : BR2);
  }

  // top storey
  caja(0.2, 7.7, 13.17, 13.85, 3.0, 3.7, 'liso', GR);
  caja(1.6, 7.7, 13.85, 14.35, 3.3, 3.7, 'ladrillo', BR);
  ventana('frente', 2.7, 5.9, 14.4, 15.55, 3.68, { vidrio: VI, marco: MA, nx: 4, ny: 1 });
  caja(0.2, 7.7, 15.6, 16.4, 3.0, 3.7, 'liso', GR);
  ventana('frente', 8.2, 12.3, 14.4, 16.05, 3.15, { vidrio: VI, marco: MA, nx: 5, ny: 2 });
  caja(8.2, 12.3, 14.12, 14.35, 3.07, 3.2, 'concreto', GR);

  // ---------- Left side ----------
  caja(0.2, 0.32, 13.17, 13.85, 3.7, 28, 'liso', GR);
  caja(0.2, 0.32, 15.6, 16.4, 3.7, 28, 'liso', GR);
  for (let f = 0; f < 4; f++) {
    const y0 = f < 3 ? pisos[f][0] : 14.15, y1 = f < 3 ? pisos[f][1] : 15.5;
    for (let k = 0; k < 5; k++) {
      const z = 5.2 + k * 4.5;
      ventana('izq', z, z + 2.6, y0, y1, 0.3, { vidrio: VI, marco: MA, nx: 3, ny: 1 });
      if (f < 3) caja(0.22, 0.32, y0 - 0.9, y0 - 0.08, z, z + 2.6, 'liso', GR);
    }
  }
  for (let k = 0; k < 4; k++) {
    const z = 5.6 + k * 5.4;
    ventana('izq', z, z + 1.8, 2.6, 3.8, 0.3, { vidrio: VI, marco: MA, nx: 2, ny: 1 });
  }

  // ---------- Right side: blank brick at the front, windows further back ----------
  for (let f = 0; f < 4; f++) {
    const y0 = f < 3 ? pisos[f][0] : 14.15, y1 = f < 3 ? pisos[f][1] : 15.5;
    for (let k = 0; k < 3; k++) {
      const z = 13 + k * 4.8;
      ventana('der', z, z + 2.0, y0, y1, 13.9, { vidrio: VI, marco: MA, nx: 2, ny: 1 });
    }
  }

  // ---------- Back ----------
  for (let f = 0; f < 4; f++) {
    const y0 = f < 3 ? pisos[f][0] : 14.15, y1 = f < 3 ? pisos[f][1] : 15.5;
    rejilla(0.9, 13.3, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 28, { vidrio: VI, marco: MA, nx: 3, ny: 1 });
    }, { margenX: 0.45, margenY: 0 });
  }
  caja(0.3, 13.9, 0, 3.0, 28, 32.1, 'liso', BL);
  techo(0.3, 13.9, 28.02, 32.1, 3.03, 'concreto', RO);
  caja(0.3, 13.9, 3.0, 3.25, 31.9, 32.1, 'concreto', 0xa9a49c);

  // ---------- Roof ----------
  techo(0.5, 13.7, 3.7, 27.8, 16.23, 'concreto', RO);
  caja(0.3, 0.5, 16.2, 16.42, 3.7, 28, 'concreto', GR2);
  caja(13.7, 13.9, 16.2, 16.9, 3.7, 28, 'ladrillo', BR);
  caja(0.5, 13.7, 16.2, 16.6, 27.8, 28, 'ladrillo', BR);
  caja(7.7, 7.9, 16.2, 16.9, 3.7, 9, 'ladrillo', BR);
  // grey coping and slightly raised rooftop volume
  caja(7.65, 13.95, 16.85, 16.98, 3.08, 3.75, 'concreto', 0x98938b);
  caja(8.0, 12.9, 16.2, 17.25, 3.9, 9, 'concreto', 0x99958e);
  techo(8.0, 12.9, 3.9, 9, 17.27, 'concreto', RO);
  // stair / lift housing towards the back
  caja(5.2, 8.8, 16.2, 17.5, 16, 20.5, 'ladrillo', BR2);
  techo(5.2, 8.8, 16, 20.5, 17.52, 'concreto', RO);
  // brick chimney
  caja(5.95, 6.5, 16.2, 17.85, 4.2, 4.9, 'ladrillo', BR2);
  caja(5.9, 6.55, 17.85, 18.0, 4.15, 4.95, 'concreto', 0x77716b);
}

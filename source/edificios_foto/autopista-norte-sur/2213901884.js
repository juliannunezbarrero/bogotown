export const medidas = { ancho: 19, fondo: 17, alto: 15.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5640, LAD2 = 0x874a38, BEI = 0xb3aa97, CON = 0x9c9588;
  const VID = 0x2b343a, MAR = 0xd6d3ca, REJ = 0x2c2b29, ZOC = 0x6f6a62;
  const N = 5, H = 2.6, B = 0.3, T = B + N * H, P = T + 0.75;

  // Massing: stuccoed left wing, projecting brick body, brick right wing
  const vols = [
    { x0: 0.1, x1: 6, z0: 1.2, z1: 12, m: 'liso', c: BEI },
    { x0: 6, x1: 15, z0: 0, z1: 16.8, m: 'ladrillo', c: LAD },
    { x0: 15, x1: 18.9, z0: 1.2, z1: 8.5, m: 'ladrillo', c: LAD }
  ];
  for (const v of vols) {
    caja(v.x0, v.x1, 0, T, v.z0, v.z1, v.m, v.c);
    techo(v.x0, v.x1, v.z0, v.z1, T + 0.02, 'concreto', 0x7d7a74);
    // parapet
    const g = 0.18;
    caja(v.x0, v.x1, T, P, v.z0, v.z0 + g, v.m, v.c);
    caja(v.x0, v.x1, T, P, v.z1 - g, v.z1, v.m, v.c);
    caja(v.x0, v.x0 + g, T, P, v.z0 + g, v.z1 - g, v.m, v.c);
    caja(v.x1 - g, v.x1, T, P, v.z0 + g, v.z1 - g, v.m, v.c);
    // coping
    const a = v.x0 - 0.06, b = v.x1 + 0.06, c = v.z0 - 0.06, d = v.z1 + 0.06;
    caja(a, b, P, P + 0.1, c, c + 0.3, 'concreto', CON);
    caja(a, b, P, P + 0.1, d - 0.3, d, 'concreto', CON);
    caja(a, a + 0.3, P, P + 0.1, c + 0.3, d - 0.3, 'concreto', CON);
    caja(b - 0.3, b, P, P + 0.1, c + 0.3, d - 0.3, 'concreto', CON);
    // plinth
    caja(v.x0 - 0.04, v.x1 + 0.04, 0, B, v.z0 - 0.04, v.z1 + 0.04, 'concreto', ZOC);
  }

  // Light stucco strip closing the right end of the facade
  caja(17.9, 18.95, B, T, 1.12, 1.3, 'liso', BEI);
  caja(18.88, 18.95, B, T, 1.3, 8.5, 'liso', BEI);

  // Light central bay with the wide windows
  caja(9.7, 14.1, B, P, -0.12, 0.05, 'liso', BEI);
  caja(9.6, 14.2, P, P + 0.12, -0.2, 0.2, 'concreto', CON);

  // Slab lines on the front
  for (let i = 1; i <= N; i++) {
    const y = B + i * H;
    caja(6, 9.7, y - 0.12, y + 0.04, -0.04, 0.02, 'concreto', CON);
    caja(14.1, 15, y - 0.12, y + 0.04, -0.04, 0.02, 'concreto', CON);
    caja(15, 17.9, y - 0.12, y + 0.04, 1.16, 1.22, 'concreto', CON);
    caja(0.1, 6, y - 0.12, y + 0.04, 1.16, 1.22, 'concreto', CON);
  }

  function vf(a0, a1, y0, y1, z, nx, bars) {
    ventana('frente', a0, a1, y0, y1, z, { vidrio: VID, marco: MAR, nx: nx, ny: 1 });
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, z - 0.12, z + 0.02, 'concreto', CON);
    if (bars) {
      const n = Math.round((a1 - a0) / 0.22);
      for (let k = 0; k <= n; k++) {
        const x = a0 + (a1 - a0) * k / n;
        caja(x - 0.012, x + 0.012, y0 - 0.02, y1 + 0.04, z - 0.1, z - 0.07, 'metal', REJ);
      }
      caja(a0 - 0.03, a1 + 0.03, y1, y1 + 0.04, z - 0.1, z + 0.01, 'metal', REJ);
      const m = (y0 + y1) / 2;
      caja(a0 - 0.03, a1 + 0.03, m, m + 0.03, z - 0.1, z + 0.01, 'metal', REJ);
    }
  }

  for (let f = 0; f < N; f++) {
    const y = B + f * H, y0 = y + 0.9, y1 = y + 2.2, r = f === 0;
    // left wing
    vf(0.9, 2.3, y0, y1, 1.2, 2, r);
    vf(3.6, 5.1, y0, y1, 1.2, 2, r);
    // brick body
    vf(7.3, 8.8, y0, y1, 0, 2, r);
    if (f > 0) {
      vf(10, 11.6, y0, y1, -0.12, 2, false);
      vf(12.2, 13.8, y0, y1, -0.12, 2, false);
      caja(11.6, 12.2, y0, y1, -0.16, -0.1, 'ladrillo', LAD2);
    } else {
      vf(12.5, 13.8, y0, y1, -0.12, 2, true);
    }
    // right wing
    vf(15.8, 17.2, y0, y1, 1.2, 2, r);

    const o = { vidrio: VID, marco: MAR, nx: 2, ny: 1 };
    // left side
    ventana('izq', 3, 4.4, y0, y1, 0.1, o);
    ventana('izq', 6.3, 7, y0 + 0.5, y1, 0.1, { vidrio: VID, marco: MAR });
    ventana('izq', 8.8, 10.2, y0, y1, 0.1, o);
    ventana('izq', 13.6, 15, y0, y1, 6, o);
    // right side
    ventana('der', 2.8, 4, y0, y1, 18.95, o);
    ventana('der', 5.8, 7, y0, y1, 18.95, o);
    ventana('der', 9.8, 11.2, y0, y1, 15, o);
    ventana('der', 13.4, 14.8, y0, y1, 15, o);
    // back
    ventana('fondo', 1, 2.4, y0, y1, 12, o);
    ventana('fondo', 3.7, 5.1, y0, y1, 12, o);
    ventana('fondo', 7, 8.5, y0, y1, 16.8, o);
    ventana('fondo', 10.1, 10.9, y0 + 0.5, y1, 16.8, { vidrio: VID, marco: MAR });
    ventana('fondo', 12.5, 14, y0, y1, 16.8, o);
    ventana('fondo', 16.2, 17.7, y0, y1, 8.5, o);
  }

  // Entrance: glazed metal door, step and canopy
  caja(9.9, 11.9, 0, 0.15, -0.9, 0, 'concreto', CON);
  caja(10, 11.8, 0.15, B, -0.5, 0, 'concreto', CON);
  ventana('frente', 10.1, 11.7, B, 2.5, -0.12, { vidrio: VID, marco: REJ, nx: 2, ny: 2, grosor: 0.09 });
  caja(9.8, 12, 2.62, 2.78, -0.95, 0, 'concreto', CON);

  // Rainwater pipes
  caja(5.86, 5.97, B, T, 1.09, 1.21, 'metal', 0x8f8c84);
  caja(15.03, 15.14, B, T, 1.09, 1.21, 'metal', 0x8f8c84);

  // Stair head and roof details
  caja(9.6, 13, T, 15.6, 6, 10, 'ladrillo', LAD2);
  caja(9.5, 13.1, 15.6, 15.8, 5.9, 10.1, 'concreto', CON);
  ventana('frente', 10.6, 12, T + 0.9, T + 1.7, 6, { vidrio: VID, marco: MAR, nx: 2 });
  pano('der', 7.4, 8.3, T + 0.05, T + 2.05, 13.02, 'metal', 0x5b5c5a);
  caja(7.2, 8.2, T, T + 1.2, 11, 12, 'concreto', CON);
  caja(2.6, 3.2, T, T + 1, 6, 6.6, 'ladrillo', LAD2);
}

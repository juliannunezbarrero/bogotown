export const medidas = { ancho: 18, fondo: 29.5, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0704e, BR2 = 0x97593f, BR3 = 0x8a5240;
  const MARCO = 0x25282a, CONC = 0x8f8f89, LONA = 0xc2b697, LONA2 = 0xa99e84;
  const W = 18, D = 29.4, R = 0.3;
  const TOP = 12.6, PASO = 13.1;

  // main volume (its front plane is the bottom of the window recesses)
  caja(0, W, 0, TOP, R, D, 'ladrillo', BR);
  techo(0.3, W - 0.3, 0.6, D - 0.3, TOP + 0.02, 'concreto', 0x85827b);

  // front brick skin, leaving real recesses for the windows
  const cols = [[1.0, 3.6], [5.4, 8.0], [9.7, 12.3], [14.0, 16.6]];
  const filas = [[4.15, 6.1], [7.2, 9.1], [10.15, 12.0]];
  let x = 0;
  for (const c of cols) {
    caja(x, c[0], 3.6, TOP, 0, R, 'ladrillo', BR);
    x = c[1];
  }
  caja(x, W, 3.6, TOP, 0, R, 'ladrillo', BR);

  const vidrios = [0x4b514c, 0x4d5a5e, 0x8b9ba3];
  for (const c of cols) {
    let y = 3.6;
    filas.forEach((f, j) => {
      caja(c[0], c[1], y, f[0], 0, R, 'ladrillo', BR);
      y = f[1];
      // glass with off-centre mullion and low transom
      ventana('frente', c[0], c[1], f[0], f[1], R, {vidrio: vidrios[j], marco: MARCO, grosor: 0.09, saliente: 0.08});
      caja(c[1] - 0.42, c[1] - 0.36, f[0], f[1], R - 0.07, R, 'metal', MARCO);
      caja(c[0] + 0.3, c[0] + 0.35, f[0], f[1], R - 0.06, R, 'metal', MARCO);
      caja(c[0], c[1], f[0] + 0.36, f[0] + 0.42, R - 0.07, R, 'metal', MARCO);
      // blinds on the first upper floor
      if (j === 0) {
        for (let k = 0; k < 9; k++) {
          const yy = f[0] + 0.52 + k * 0.15;
          pano('frente', c[0] + 0.38, c[1] - 0.45, yy, yy + 0.035, R - 0.03, 'liso', 0x7b7d70);
        }
      }
      // soldier-course sill and lintel
      caja(c[0] - 0.12, c[1] + 0.12, f[0] - 0.24, f[0], -0.06, 0.06, 'ladrillo', BR2);
      pano('frente', c[0] - 0.12, c[1] + 0.12, f[1], f[1] + 0.24, -0.012, 'ladrillo', BR2);
    });
    caja(c[0], c[1], y, TOP, 0, R, 'ladrillo', BR);
  }

  // stepped parapet: the right-hand bay is higher
  caja(0, PASO, TOP, 12.8, 0, 0.3, 'ladrillo', BR);
  caja(0, PASO, 12.8, 12.95, -0.05, 0.35, 'ladrillo', BR3);
  caja(PASO, W, TOP, 13.15, 0, 0.3, 'ladrillo', BR);
  caja(PASO, W, 13.15, 13.3, -0.05, 0.35, 'ladrillo', BR3);
  caja(W - 0.3, W, TOP, 13.15, 0.3, 7, 'ladrillo', BR);
  caja(W - 0.35, W, 13.15, 13.3, 0.35, 7, 'ladrillo', BR3);
  caja(W - 0.3, W, TOP, 12.95, 7, D, 'ladrillo', BR);
  caja(0, 0.3, TOP, 12.95, 0.35, D, 'ladrillo', BR);
  caja(0.3, W - 0.3, TOP, 12.95, D - 0.3, D, 'ladrillo', BR);

  // ground floor: brick piers and dark restaurant glazing
  const pil = [[0, 0.6], [4.2, 4.8], [8.6, 9.2], [12.9, 13.5], [17.3, 18]];
  for (const p of pil) caja(p[0], p[1], 0, 3.6, 0, R, 'ladrillo', BR);
  for (let i = 0; i < 4; i++) {
    const a = pil[i][1], b = pil[i + 1][0];
    caja(a, b, 3.1, 3.6, 0, R, 'ladrillo', BR2);
    caja(a, b, 0, 0.2, 0.1, R, 'concreto', 0x5d5b57);
    ventana('frente', a, b, 0.2, 3.1, R, {vidrio: 0x30383a, marco: MARCO, nx: i === 3 ? 4 : 3, ny: 1});
  }

  // large sloping canvas awning
  const A0 = 0.25, A1 = 17.35, ZF = -1.42, YB = 3.72, YF = 2.62;
  cuad([A0, YF, ZF], [A1, YF, ZF], [A1, YB, -0.02], [A0, YB, -0.02], 'liso', LONA);
  caja(A0, A1, YB - 0.06, YB + 0.1, -0.16, 0, 'metal', 0x8b8a84);
  caja(A0, A1, YF - 0.07, YF + 0.04, ZF - 0.05, ZF + 0.05, 'metal', 0x9a978c);
  pano('frente', A0, A1, YF - 0.36, YF - 0.07, ZF - 0.02, 'liso', LONA2);
  for (let i = 1; i < 6; i++) {
    const s = A0 + (A1 - A0) * i / 6;
    cuad([s, YF + 0.05, ZF], [s + 0.03, YF + 0.05, ZF], [s + 0.03, YB + 0.01, -0.02], [s, YB + 0.01, -0.02], 'liso', LONA2);
  }
  // glazed terrace enclosure under the awning
  for (const s of [A0 + 0.05, A1 - 0.05]) {
    cuad([s, 0, 0], [s, 0, ZF + 0.1], [s, YF, ZF + 0.1], [s, YB - 0.08, 0], 'vidrio', 0x4a5557);
    caja(s - 0.03, s + 0.03, 0, YF, ZF + 0.05, ZF + 0.12, 'metal', 0x6d6f6e);
    caja(s - 0.03, s + 0.03, 0, 3.15, -0.75, -0.69, 'metal', 0x6d6f6e);
  }
  pano('frente', A0, A1 - 0.8, 0.8, YF - 0.05, -1.0, 'vidrio', 0x3b4547);
  for (let i = 0; i <= 8; i++) {
    const s = A0 + (A1 - 0.9 - A0) * i / 8;
    caja(s, s + 0.06, 0, YF + 0.2, -1.04, -0.98, 'metal', MARCO);
  }

  // low concrete planter with clipped hedge along the terrace
  const N = 13, P1 = 16.2;
  for (let i = 0; i < N; i++) {
    const a = P1 * i / N, b = P1 * (i + 1) / N;
    caja(a + 0.012, b - 0.012, 0, 0.82, -1.48, -1.06, 'concreto', i % 3 === 1 ? 0x85857f : CONC);
    caja(a, b, 0.8, 1.17 + 0.05 * ((i * 7) % 3), -1.45, -1.08, 'liso', i % 2 ? 0x40582b : 0x486131);
  }
  // brick base with raised concrete planters beside the neighbour's steps
  caja(16.2, W, 0, 0.95, -1.5, 0, 'ladrillo', BR2);
  caja(16.2, W, 0.95, 1.03, -1.5, 0, 'ladrillo', BR3);
  for (let i = 0; i < 2; i++) {
    const z0 = -1.46 + i * 0.74;
    caja(17.42, 17.96, 1.03, 1.58, z0, z0 + 0.68, 'concreto', CONC);
    caja(17.4, 18, 1.55, 2.12 + i * 0.07, z0 - 0.02, z0 + 0.72, 'liso', i ? 0x4d682f : 0x567236);
  }

  // left side: repeated windows on the three upper floors
  for (let i = 0; i < 6; i++) {
    const a = 2.2 + i * 4.6;
    filas.forEach((f, j) => {
      ventana('izq', a, a + 2.4, f[0], f[1], 0, {vidrio: j === 2 ? 0x71828a : 0x465157, marco: MARCO, saliente: 0, nx: 2, ny: 1});
      pano('izq', a - 0.1, a + 2.5, f[0] - 0.22, f[0], -0.012, 'ladrillo', BR2);
      pano('izq', a - 0.1, a + 2.5, f[1], f[1] + 0.22, -0.012, 'ladrillo', BR2);
    });
  }

  // back
  for (const c of cols) {
    filas.forEach((f) => {
      ventana('fondo', c[0], c[1], f[0], f[1], D, {vidrio: 0x4d5a5e, marco: MARCO, nx: 2, ny: 1});
      pano('fondo', c[0] - 0.1, c[1] + 0.1, f[0] - 0.22, f[0], D + 0.012, 'ladrillo', BR2);
    });
  }
  ventana('fondo', 1.0, 3.6, 1.1, 2.9, D, {vidrio: 0x3c4749, marco: MARCO, nx: 2});
  ventana('fondo', 9.7, 12.3, 1.1, 2.9, D, {vidrio: 0x3c4749, marco: MARCO, nx: 2});
  caja(5.9, 7.1, 0, 2.3, D, D + 0.05, 'metal', 0x4b4d4c);

  // right side stays a blank party wall; slab lines give it scale
  for (const y of [3.6, 6.65, 9.65]) pano('der', 0.3, D, y, y + 0.2, W, 'ladrillo', BR2);

  // set-back rooftop block and services
  caja(6, 12, TOP, 15.4, 13, 19, 'ladrillo', BR2);
  caja(5.9, 12.1, 15.4, 15.6, 12.9, 19.1, 'ladrillo', BR3);
  ventana('frente', 6.6, 9.0, 13.5, 14.8, 13, {vidrio: 0x6f8087, marco: 0xb9bab5, nx: 3});
  ventana('izq', 14, 16, 13.5, 14.8, 6, {vidrio: 0x5e6d73, marco: MARCO, nx: 2});
  caja(11.98, 12.04, TOP, 14.7, 15, 15.9, 'metal', 0x5b5d5c);
  caja(13.4, 14.8, TOP, 13.5, 21, 22.4, 'metal', 0xa4a6a3);
  caja(3, 4.2, TOP, 13.3, 22, 23.2, 'metal', 0x979a98);
}

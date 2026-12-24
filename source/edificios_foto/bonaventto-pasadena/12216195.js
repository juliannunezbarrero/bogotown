export const medidas = { ancho: 9.0, fondo: 23.6, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e2, ESTUCO = 0xe2dfd9, REJA = 0xf1f0ec, GRIS = 0xaaa79f;
  const TEJAS = [0xb5653f, 0xa65535, 0xc27850, 0x96492f, 0xb96f4a];
  const OCRES = [0xb9a56c, 0xad9a63, 0xc2af78];
  const GRISES = [0x96958f, 0x8b8a85, 0xa09f98];

  // Ribbed sloping roof: each column is a small ridge made of two strips
  function cubierta(x0, x1, ya, za, yb, zb, nc, nr, alto, colores){
    const w = (x1 - x0) / nc;
    for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
      const t0 = j / nr, t1 = (j + 1) / nr;
      const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      const c = colores[(i * 7 + j * 3 + ((i * j) % 4)) % colores.length];
      cuad([a, y0, z0], [m, y0 + alto, z0], [m, y1 + alto, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + alto, z0], [b, y0, z0], [b, y1, z1], [m, y1 + alto, z1], 'liso', c);
    }
  }

  // ===== Main two-storey house =====
  caja(0, 9, 0, 5.45, 6.2, 15.1, 'liso', BLANCO);
  caja(0, 9, 5.2, 5.36, 5.78, 6.2, 'liso', 0xf0eee9);
  caja(0, 9, 5.2, 5.36, 15.1, 15.18, 'liso', 0xf0eee9);
  cubierta(0, 9, 5.36, 5.75, 6.65, 10.6, 40, 3, 0.05, OCRES);
  cubierta(0, 9, 5.36, 15.18, 6.65, 10.6, 40, 1, 0.05, OCRES);
  caja(0, 9, 6.6, 6.73, 10.5, 10.7, 'liso', 0xa08e5c);
  for (const x of [0.01, 8.99])
    cuad([x, 5.4, 6.2], [x, 5.4, 15.1], [x, 6.63, 10.7], [x, 6.63, 10.5], 'liso', 0xdad7d0);

  // Upper storey facade
  ventana('frente', 0.9, 3.5, 3.75, 4.95, 6.2, {vidrio: 0x3f4a50, marco: REJA, nx: 6, ny: 4, grosor: 0.07});
  ventana('frente', 5.3, 7.5, 3.75, 4.95, 6.2, {vidrio: 0x3f4a50, marco: REJA, nx: 5, ny: 4, grosor: 0.07});
  caja(0.8, 3.6, 3.64, 3.72, 6.08, 6.2, 'liso', 0xd3d0c8);
  caja(5.2, 7.6, 3.64, 3.72, 6.08, 6.2, 'liso', 0xd3d0c8);
  caja(0.06, 0.15, 0.2, 5.25, 6.1, 6.2, 'liso', 0xd8d6d0);
  // Ground storey behind the front garden
  ventana('frente', 0.5, 2.6, 0.95, 2.3, 6.2, {vidrio: 0x3f4a50, marco: REJA, nx: 3, ny: 2});
  caja(3.1, 4.0, 0.3, 2.4, 6.13, 6.2, 'liso', 0x6b4630);

  // ===== Front garden and stucco wall (follows the set-back outline) =====
  caja(0, 2.3, 0, 0.3, 5.02, 6.2, 'liso', 0x64893c);
  caja(2.3, 4.4, 0, 0.3, 5.02, 6.2, 'ladrillo', 0xa9593f);
  caja(0, 0.14, 0, 2.6, 5.02, 6.2, 'concreto', ESTUCO);
  caja(0, 4.4, 0, 0.75, 4.82, 5.02, 'concreto', ESTUCO);
  caja(0, 4.4, 1.62, 2.66, 4.82, 5.02, 'concreto', ESTUCO);
  caja(0, 0.3, 0.75, 1.62, 4.82, 5.02, 'concreto', ESTUCO);
  caja(2.05, 2.35, 0.75, 1.62, 4.82, 5.02, 'concreto', ESTUCO);
  caja(4.1, 4.4, 0.75, 1.62, 4.82, 5.02, 'concreto', ESTUCO);
  cubierta(0, 4.4, 2.6, 4.7, 2.88, 5.0, 20, 2, 0.07, TEJAS);
  cubierta(0, 4.4, 2.6, 5.3, 2.88, 5.0, 20, 1, 0.07, TEJAS);

  // Scrolled wrought-iron grilles
  const curva = [[0.05, 0.72], [-0.05, 0.84], [-0.06, 0.96], [0.0, 1.1], [0.06, 1.26], [0.07, 1.42], [0.0, 1.54], [-0.05, 1.65]];
  for (const [a, b] of [[0.3, 2.05], [2.35, 4.1]]) {
    const n = 10, paso = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const cx = a + paso * (i + 0.5);
      for (let k = 0; k < curva.length - 1; k++) {
        const p = curva[k], q = curva[k + 1];
        cuad([cx + p[0] - 0.016, p[1], 4.85], [cx + p[0] + 0.016, p[1], 4.85],
             [cx + q[0] + 0.016, q[1], 4.85], [cx + q[0] - 0.016, q[1], 4.85], 'liso', REJA);
      }
    }
    caja(a, b, 0.85, 0.88, 4.85, 4.88, 'liso', REJA);
    caja(a, b, 1.49, 1.52, 4.85, 4.88, 'liso', REJA);
  }

  // ===== Garage at the street line =====
  caja(4.4, 4.6, 0, 2.95, 0.1, 6.2, 'concreto', ESTUCO);
  caja(8.8, 9, 0, 2.95, 0.1, 6.2, 'concreto', ESTUCO);
  caja(4.6, 5.15, 0, 2.95, 0.1, 0.5, 'concreto', ESTUCO);
  caja(8.4, 8.8, 0, 2.95, 0.1, 0.5, 'concreto', 0xd2cfc6);
  caja(5.15, 8.4, 2.5, 2.95, 0.1, 0.5, 'liso', 0xc3beb1);
  caja(4.4, 9, 2.8, 2.88, -0.27, 0.1, 'liso', 0x9b8f80);
  caja(5.15, 8.4, 0, 0.05, 0.1, 6.2, 'concreto', GRIS);
  caja(5.4, 5.72, 2.65, 2.8, 0.07, 0.1, 'liso', 0x34383a);

  // Tiled front slope, rear slope, ridge and gables
  cubierta(4.4, 9, 2.88, -0.32, 3.7, 2.6, 21, 8, 0.075, TEJAS);
  cubierta(4.4, 9, 3.2, 6.2, 3.7, 2.6, 21, 1, 0.04, GRISES);
  caja(4.4, 9, 3.66, 3.82, 2.5, 2.72, 'liso', 0xa65535);
  for (const x of [4.41, 8.99])
    cuad([x, 2.9, 0.1], [x, 2.9, 6.2], [x, 3.19, 6.2], [x, 3.68, 2.6], 'ladrillo', 0xa8694f);

  // White barred gate, recessed between the pillars
  pano('frente', 5.15, 8.4, 0.05, 2.5, 0.46, 'liso', 0x85837b);
  caja(5.15, 8.4, 2.42, 2.5, 0.27, 0.37, 'metal', REJA);
  caja(5.15, 8.4, 0.05, 0.17, 0.27, 0.37, 'metal', REJA);
  caja(5.15, 5.22, 0.05, 2.5, 0.27, 0.37, 'metal', REJA);
  caja(8.33, 8.4, 0.05, 2.5, 0.27, 0.37, 'metal', REJA);
  caja(5.95, 6.04, 0.05, 2.5, 0.25, 0.37, 'metal', REJA);
  for (let i = 0; i < 5; i++) {
    const x = 5.3 + i * 0.13;
    caja(x, x + 0.06, 0.15, 2.44, 0.29, 0.34, 'liso', REJA);
  }
  for (let i = 0; i < 17; i++) {
    const x = 6.11 + i * 0.13;
    caja(x, x + 0.07, 0.15, 2.44, 0.29, 0.34, 'liso', REJA);
  }
  caja(5.2, 5.98, 1.02, 1.3, 0.27, 0.35, 'liso', 0xe4e3de);
  caja(5.83, 5.92, 1.1, 1.22, 0.24, 0.27, 'metal', 0x55585a);

  // ===== Rear wings around the patio =====
  caja(0, 2.88, 0, 5.2, 15.1, 23.55, 'liso', 0xdedbd3);
  techo(0, 2.88, 15.1, 23.55, 5.22, 'concreto', 0x8f8d87);
  caja(0, 2.88, 5.2, 5.4, 23.4, 23.55, 'liso', 0xd0cdc5);
  caja(5.72, 9, 0, 2.8, 15.1, 21.25, 'liso', 0xdedbd3);
  cubierta(5.72, 9, 2.8, 21.25, 3.3, 15.1, 14, 1, 0.04, GRISES);
  for (const x of [5.73, 8.99])
    cuad([x, 2.78, 15.1], [x, 2.78, 21.25], [x, 2.8, 21.25], [x, 3.3, 15.1], 'liso', 0xd0cdc5);

  ventana('fondo', 0.6, 2.2, 0.95, 2.2, 23.55, {vidrio: 0x46525a, marco: REJA, nx: 2});
  ventana('fondo', 0.6, 2.2, 3.5, 4.7, 23.55, {vidrio: 0x46525a, marco: REJA, nx: 2});
  ventana('fondo', 6.5, 8.2, 0.95, 2.2, 21.25, {vidrio: 0x46525a, marco: REJA, nx: 2});
  ventana('fondo', 3.4, 5.2, 0.4, 2.3, 15.1, {vidrio: 0x46525a, marco: REJA, nx: 3});
  ventana('fondo', 3.4, 5.2, 3.6, 4.8, 15.1, {vidrio: 0x46525a, marco: REJA, nx: 3});
  ventana('fondo', 6.4, 8.2, 3.7, 4.8, 15.1, {vidrio: 0x46525a, marco: REJA, nx: 3});
  ventana('der', 17.2, 18.8, 3.5, 4.7, 2.88, {vidrio: 0x46525a, marco: REJA, nx: 2});
  ventana('der', 17.2, 18.8, 0.95, 2.2, 2.88, {vidrio: 0x46525a, marco: REJA, nx: 2});
  ventana('izq', 17.2, 18.8, 0.95, 2.2, 5.72, {vidrio: 0x46525a, marco: REJA, nx: 2});
}

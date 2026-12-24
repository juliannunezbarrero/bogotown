export const medidas = { ancho: 11.8, fondo: 5.2, alto: 3.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd5d8d6, CREMA = 0xcfc8b4, AZUL = 0x4d7fb5, AMARILLO = 0xd0b25a;
  const ROJO = 0xb0545a, ROSA = 0xd9b3b0, GRIS = 0x8b8d8b, VID = 0x46545c, MARCO = 0xe2e2dc;
  const ZOC = 0x7d7c76, OSC = 0x5a5f62;

  // Base slab joining the whole pavilion
  caja(0, 11.8, 0, 0.12, 0, 5.2, 'concreto', 0xa3a097);

  // ---------- LEFT: hut with pale pitched roof, blue and yellow walls ----------
  const hx0 = 0.25, hx1 = 4.45, hz0 = 0.6, hz1 = 4.75, hy = 2.45;
  caja(hx0, hx1, 0.12, hy, hz0, hz1, 'liso', CREMA);
  caja(hx0 - 0.04, hx1 + 0.04, 0.12, 0.42, hz0 - 0.04, hz1 + 0.04, 'liso', AZUL);
  // painted front
  pano('frente', hx0, 1.35, 0.42, hy, hz0 - 0.02, 'liso', AZUL);
  pano('frente', 1.35, 3.35, 0.42, hy, hz0 - 0.02, 'liso', AMARILLO);
  pano('frente', 3.35, hx1, 0.42, hy, hz0 - 0.02, 'liso', AZUL);
  ventana('frente', 0.45, 1.2, 1.0, 2.0, hz0 - 0.02, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 1.5, 2.3, 1.0, 2.0, hz0 - 0.02, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 3.5, 4.25, 1.0, 2.0, hz0 - 0.02, {vidrio: VID, marco: MARCO, nx: 2});
  // door
  caja(2.45, 3.25, 0.12, 2.15, hz0 - 0.07, hz0 + 0.02, 'metal', AZUL);
  ventana('frente', 2.6, 3.1, 1.2, 1.95, hz0 - 0.07, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03});
  // sides and back
  ventana('izq', 1.2, 2.3, 1.0, 2.0, hx0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 3.0, 4.1, 1.0, 2.0, hx0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 0.8, 1.9, 1.2, 2.0, hz1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 2.7, 3.8, 1.2, 2.0, hz1, {vidrio: VID, marco: MARCO, nx: 2});

  // gable roof, ridge parallel to the street
  const rx0 = 0.02, rx1 = 4.65, rz0 = 0.12, rz1 = 5.15, rm = 2.65, ye = 2.4, yr = 3.6;
  cuad([rx0, ye, rz0], [rx1, ye, rz0], [rx1, yr, rm], [rx0, yr, rm], 'metal', BLANCO);
  cuad([rx1, ye, rz1], [rx0, ye, rz1], [rx0, yr, rm], [rx1, yr, rm], 'metal', BLANCO);
  for (const x of [hx0, hx1]) {
    cuad([x, ye, rz0], [x, ye, rm], [x, yr, rm], [x, (ye + yr) / 2, (rz0 + rm) / 2], 'liso', CREMA);
    cuad([x, ye, rm], [x, ye, rz1], [x, (ye + yr) / 2, (rz1 + rm) / 2], [x, yr, rm], 'liso', CREMA);
  }
  caja(rx0, rx1, ye - 0.1, ye + 0.04, rz0, rz0 + 0.07, 'metal', GRIS);
  caja(rx0, rx1, ye - 0.1, ye + 0.04, rz1 - 0.07, rz1, 'metal', GRIS);
  caja(rx0, rx1, yr - 0.05, yr + 0.05, rm - 0.1, rm + 0.1, 'metal', GRIS);
  // eave soffits
  caja(rx0, rx1, ye - 0.04, ye, rz0, hz0 + 0.02, 'liso', BLANCO);
  caja(rx0, rx1, ye - 0.04, ye, hz1 - 0.02, rz1, 'liso', BLANCO);
  // roof sheet seams
  for (let i = 1; i < 8; i++) {
    const x = rx0 + (rx1 - rx0) * i / 8;
    cuad([x - 0.02, ye + 0.015, rz0], [x + 0.02, ye + 0.015, rz0],
         [x + 0.02, yr + 0.015, rm], [x - 0.02, yr + 0.015, rm], 'metal', 0xb4b9b9);
  }

  // ---------- CENTRE: low recessed link ----------
  caja(4.4, 7.3, 0.12, 2.4, 1.3, 4.6, 'liso', CREMA);
  caja(4.4, 7.3, 0.12, 0.4, 1.26, 4.64, 'liso', ZOC);
  caja(4.4, 7.3, 2.4, 2.55, 1.05, 4.8, 'concreto', 0xb5b2a8);
  ventana('frente', 4.75, 5.75, 1.0, 2.05, 1.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 5.95, 6.95, 1.0, 2.05, 1.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.2, 6.5, 1.2, 2.0, 4.6, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- RIGHT: open shelter with striped red roof ----------
  const px0 = 6.9, px1 = 11.78, pe = 2.4, pr = 3.35, pz0 = 0.08, pz1 = 5.12, pm = 2.6;
  // enclosed rear part
  caja(7.3, 11.5, 0.12, 2.45, 2.7, 4.75, 'liso', CREMA);
  caja(7.3, 11.54, 0.12, 0.45, 2.66, 4.79, 'liso', ZOC);
  ventana('frente', 7.6, 8.8, 1.0, 2.05, 2.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 10.1, 11.25, 1.0, 2.05, 2.7, {vidrio: VID, marco: MARCO, nx: 2});
  caja(9.0, 9.9, 0.12, 2.15, 2.63, 2.72, 'metal', OSC);
  ventana('der', 3.1, 4.3, 1.1, 2.0, 11.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.9, 9.0, 1.2, 2.0, 4.75, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 9.8, 10.9, 1.2, 2.0, 4.75, {vidrio: VID, marco: MARCO, nx: 2});
  // posts and beams
  for (const x of [7.1, 8.6, 10.1, 11.5]) {
    caja(x, x + 0.12, 0.12, pe, 0.25, 0.37, 'metal', GRIS);
  }
  caja(px0, px1, pe - 0.12, pe + 0.02, 0.22, 0.4, 'metal', GRIS);
  for (const x of [7.1, 11.5]) {
    caja(x, x + 0.12, pe - 0.12, pe, 0.3, 4.75, 'metal', GRIS);
  }
  // striped sloping sheets
  const n = 20;
  for (let i = 0; i < n; i++) {
    const a = px0 + (px1 - px0) * i / n, b = px0 + (px1 - px0) * (i + 1) / n;
    const c = i % 2 ? ROSA : ROJO;
    cuad([a, pe, pz0], [b, pe, pz0], [b, pr, pm], [a, pr, pm], 'metal', c);
    cuad([b, pe, pz1], [a, pe, pz1], [a, pr, pm], [b, pr, pm], 'metal', c);
  }
  // gable ends
  for (const x of [7.15, 11.56]) {
    cuad([x, pe, pz0], [x, pe, pm], [x, pr, pm], [x, (pe + pr) / 2, (pz0 + pm) / 2], 'liso', ROSA);
    cuad([x, pe, pm], [x, pe, pz1], [x, (pe + pr) / 2, (pz1 + pm) / 2], [x, pr, pm], 'liso', ROSA);
  }
  caja(px0, px1, pe - 0.08, pe + 0.04, pz0, pz0 + 0.06, 'metal', ROJO);
  caja(px0, px1, pe - 0.08, pe + 0.04, pz1 - 0.06, pz1, 'metal', ROJO);
  caja(px0, px1, pr - 0.04, pr + 0.05, pm - 0.1, pm + 0.1, 'metal', ROJO);
}

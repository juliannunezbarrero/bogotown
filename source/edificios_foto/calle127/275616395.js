export const medidas = { ancho: 13.0, fondo: 19.0, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedddb, BLANCO2 = 0xcfcfcd, OSCURO = 0x35353a, NEGRO = 0x1b1c1f;
  const CORTINA = 0x9aa5a8, VID = 0x4a555c, GRIS = 0x8d8d8a, REJA = 0xe6e6e2;

  // ---------- Main volumes ----------
  caja(0, 10.55, 0, 6.4, 1, 16, 'concreto', BLANCO);
  caja(10.55, 13, 0, 6.2, 1, 16, 'concreto', BLANCO);
  caja(0, 6.5, 0, 6.4, 16, 19, 'concreto', BLANCO);

  // Parapets
  caja(0, 10.55, 6.4, 7.0, 1, 1.2, 'concreto', BLANCO);
  caja(10.55, 13, 6.2, 6.6, 1, 1.2, 'concreto', BLANCO);
  caja(0, 0.2, 6.4, 7.0, 1.2, 19, 'concreto', BLANCO);
  caja(12.8, 13, 6.2, 6.6, 1.2, 16, 'concreto', BLANCO);
  caja(10.4, 10.55, 6.4, 7.0, 1.2, 16, 'concreto', BLANCO);
  caja(6.5, 10.4, 6.4, 7.0, 15.8, 16, 'concreto', BLANCO);
  caja(10.55, 12.8, 6.2, 6.6, 15.8, 16, 'concreto', BLANCO);
  caja(0.2, 6.5, 6.4, 7.0, 18.8, 19, 'concreto', BLANCO);
  caja(6.3, 6.5, 6.4, 7.0, 16, 18.8, 'concreto', BLANCO);

  // Roof surfaces
  techo(0.2, 10.4, 1.2, 15.8, 6.42, 'concreto', GRIS);
  techo(0.2, 6.3, 15.8, 18.8, 6.42, 'concreto', GRIS);
  techo(10.55, 12.8, 1.2, 15.8, 6.22, 'concreto', GRIS);

  // Projecting dark upper volume
  caja(2.7, 10.55, 2.5, 6.7, 0, 1, 'concreto', OSCURO);
  caja(2.68, 10.57, 6.7, 6.76, 0, 1, 'liso', 0x29292d);
  // White underside of the projection
  caja(2.75, 10.5, 2.46, 2.5, 0.05, 1, 'liso', BLANCO2);

  // ---------- Set-back rooftop room ----------
  caja(2.7, 6.6, 6.4, 9.05, 3.5, 9, 'concreto', BLANCO2);
  caja(2.55, 6.75, 9.05, 9.2, 3.3, 9.15, 'concreto', 0xc4c4c1);
  rejilla(2.85, 6.45, 7.05, 8.9, 4, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.5, {vidrio: 0x66737a, marco: REJA, grosor: 0.06});
  }, {margenX: 0.05, margenY: 0.06});
  ventana('izq', 4.2, 6.0, 7.4, 8.6, 2.7, {vidrio: VID, marco: REJA, nx: 3});
  ventana('der', 4.2, 6.0, 7.4, 8.6, 6.6, {vidrio: VID, marco: REJA, nx: 3});
  pano('fondo', 3.2, 4.1, 6.42, 8.5, 9.02, 'metal', 0x55585a);
  ventana('fondo', 4.6, 6.1, 7.3, 8.5, 9, {vidrio: VID, marco: REJA, nx: 2});

  // ---------- Security grilles ----------
  const rombos = (a0, a1, y0, y1, p) => {
    const s = 0.27, w = 0.018, H = y1 - y0, L = a1 - a0;
    const n = Math.ceil((L + H) / s);
    for (let i = 1; i < n; i++) {
      const c = i * s;
      const u0 = Math.max(0, c - H), u1 = Math.min(L, c);
      if (u1 - u0 < 0.04) continue;
      const v0 = c - u0, v1 = c - u1;
      cuad([a0 + u0, y0 + v0 - w, p], [a0 + u1, y0 + v1 - w, p],
           [a0 + u1, y0 + v1 + w, p], [a0 + u0, y0 + v0 + w, p], 'liso', REJA);
      cuad([a1 - u0, y0 + v0 - w, p], [a1 - u1, y0 + v1 - w, p],
           [a1 - u1, y0 + v1 + w, p], [a1 - u0, y0 + v0 + w, p], 'liso', REJA);
    }
  };
  const barras = (a0, a1, y0, y1, p) => {
    const n = 8;
    for (let i = 1; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      caja(a0, a1, y - 0.018, y + 0.018, p - 0.07, p, 'liso', REJA);
    }
  };

  // ---------- Upper floor, main facade ----------
  // Left white wing
  ventana('frente', 0.55, 2.5, 3.9, 5.2, 1, {vidrio: CORTINA, marco: 0xc9cccb, nx: 4});
  caja(0.5, 2.55, 3.82, 3.9, 0.9, 1, 'concreto', BLANCO2);

  // Dark volume, left window: narrow - wide - narrow
  ventana('frente', 3.6, 5.65, 3.9, 5.25, 0, {vidrio: CORTINA, marco: NEGRO, grosor: 0.08});
  caja(3.98, 4.04, 3.9, 5.25, -0.05, 0, 'metal', NEGRO);
  caja(5.21, 5.27, 3.9, 5.25, -0.05, 0, 'metal', NEGRO);

  // Dark volume, right window with diamond grille
  ventana('frente', 7.75, 9.9, 3.9, 5.25, 0, {vidrio: 0x3a4147, marco: NEGRO, grosor: 0.08, nx: 3});
  rombos(7.82, 9.83, 3.97, 5.18, -0.055);

  // Right white wing with diamond grille
  ventana('frente', 10.72, 12.5, 3.9, 5.2, 1, {vidrio: 0x4b5459, marco: 0xd8d8d5, nx: 3});
  rombos(10.79, 12.43, 3.97, 5.13, 0.945);
  caja(10.67, 12.55, 3.82, 3.9, 0.9, 1, 'concreto', BLANCO2);

  // Address lettering and yellow plate
  aviso('frente', 3.4, 6.1, 2.7, 3.03, -0.015, 'CLL 127 Nº 48-27', {fondo: OSCURO, tinta: 0xd9d9d9});
  caja(5.76, 6.12, 3.9, 4.4, -0.03, 0, 'liso', 0xe0b82e);
  pano('frente', 5.82, 6.06, 4.08, 4.28, -0.035, 'liso', 0x6b5a1e);

  // Security camera and lamp on the dark corner
  caja(2.72, 3.02, 6.3, 6.4, -0.22, 0, 'liso', 0xe4e4e2);
  caja(2.8, 2.95, 4.9, 5.05, -0.1, 0, 'liso', 0xc8c8c6);

  // ---------- Ground floor, main facade ----------
  const bajos = [[0.6, 2.55, 4], [3.5, 5.5, 4], [8.0, 10.1, 4], [10.9, 12.4, 3]];
  for (const [a, b, n] of bajos) {
    ventana('frente', a, b, 1.0, 2.33, 1, {vidrio: 0x59646a, marco: REJA, nx: n});
    barras(a, b, 1.0, 2.33, 1);
    caja(a - 0.05, b + 0.05, 0.92, 1.0, 0.9, 1, 'concreto', BLANCO2);
  }
  // Black entrance door
  caja(6.1, 7.2, 0, 2.4, 0.93, 1, 'metal', NEGRO);
  pano('frente', 6.2, 6.63, 0.1, 2.3, 0.92, 'liso', 0x292b2f);
  pano('frente', 6.67, 7.1, 0.1, 2.3, 0.92, 'liso', 0x292b2f);
  caja(6.7, 6.74, 0.9, 1.3, 0.87, 0.93, 'metal', 0xb5b5b2);
  // Entrance step
  caja(5.95, 7.35, 0, 0.1, 0.45, 1, 'concreto', 0x9a5a48);
  // Base course
  caja(0, 6.1, 0, 0.25, 0.96, 1, 'concreto', 0xa9a8a4);
  caja(7.2, 13, 0, 0.25, 0.96, 1, 'concreto', 0xa9a8a4);

  // ---------- Back facade ----------
  for (const y of [1.0, 3.9]) {
    ventana('fondo', 0.8, 2.6, y, y + 1.3, 19, {vidrio: VID, marco: REJA, nx: 3});
    ventana('fondo', 3.9, 5.7, y, y + 1.3, 19, {vidrio: VID, marco: REJA, nx: 3});
    ventana('fondo', 10.7, 12.4, y, y + 1.3, 16, {vidrio: VID, marco: REJA, nx: 3});
  }
  ventana('fondo', 7.3, 9.3, 3.9, 5.2, 16, {vidrio: VID, marco: REJA, nx: 3});
  ventana('fondo', 7.3, 9.3, 0.1, 2.3, 16, {vidrio: VID, marco: REJA, nx: 3});
  ventana('der', 16.8, 18.2, 3.9, 5.2, 6.5, {vidrio: VID, marco: REJA, nx: 2});

  // ---------- Rooftop details ----------
  caja(8.0, 9.2, 6.4, 6.75, 7, 8.2, 'liso', 0xb9bcbc);
  pano('frente', 8.1, 9.1, 6.48, 6.7, 6.98, 'vidrio', 0x7d8b92);
  caja(1.0, 1.5, 6.4, 7.3, 10, 10.5, 'concreto', BLANCO2);
}

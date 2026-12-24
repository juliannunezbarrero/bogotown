export const medidas = { ancho: 9.9, fondo: 24.0, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85878d, GRIS2 = 0x777980, NEGRO = 0x1d1d21, BLANCO = 0xe4e2da;
  const VID = 0x7f8f92, VOSC = 0x15181e, CORT = 0xa9b5ae, LOSA = 0x77757a;

  // ---- Main volumes, following the lot outline with its left light well ----
  caja(0.1, 9.85, 0, 5.2, 1.6, 9.0, 'liso', GRIS);
  caja(1.4, 9.85, 0, 5.2, 9.0, 15.5, 'liso', GRIS);
  caja(0.1, 9.85, 0, 5.2, 15.5, 23.8, 'liso', GRIS);
  techo(0.1, 9.85, 1.6, 9.0, 5.22, 'concreto', LOSA);
  techo(1.4, 9.85, 9.0, 15.5, 5.22, 'concreto', LOSA);
  techo(0.1, 9.85, 15.5, 23.8, 5.22, 'concreto', LOSA);

  // Low parapets around the roof
  caja(0.1, 0.25, 5.2, 5.45, 1.6, 9.0, 'liso', GRIS2);
  caja(0.1, 1.55, 5.2, 5.45, 8.85, 9.0, 'liso', GRIS2);
  caja(1.4, 1.55, 5.2, 5.45, 9.0, 15.5, 'liso', GRIS2);
  caja(0.1, 1.55, 5.2, 5.45, 15.5, 15.65, 'liso', GRIS2);
  caja(0.1, 0.25, 5.2, 5.45, 15.65, 23.8, 'liso', GRIS2);
  caja(9.7, 9.85, 5.2, 5.45, 3.0, 23.8, 'liso', GRIS2);
  caja(0.25, 9.7, 5.2, 5.45, 23.65, 23.8, 'liso', NEGRO);

  // ---- Upper floor, front ----
  caja(0.1, 3.0, 2.5, 4.9, 0.3, 1.6, 'liso', GRIS);
  caja(3.0, 8.75, 2.5, 3.6, 0.7, 1.6, 'liso', GRIS);
  caja(5.3, 8.75, 3.6, 4.9, 0.7, 1.6, 'liso', GRIS);
  // Dark recessed opening between the two bay windows
  caja(3.0, 5.3, 3.6, 4.9, 1.3, 1.6, 'liso', NEGRO);
  ventana('frente', 3.05, 5.25, 3.66, 4.84, 1.3, {vidrio: VOSC, marco: NEGRO, grosor: 0.06, nx: 2});

  // Black fascia, stepped forward on the left
  caja(0.1, 3.02, 4.9, 5.75, 0.0, 1.8, 'liso', NEGRO);
  caja(3.02, 8.75, 4.9, 5.75, 0.36, 1.8, 'liso', NEGRO);

  // Bay windows with splayed side panes
  function bahia(xa, xb, xc, xd, zf, zw, vid, nx){
    ventana('frente', xb, xc, 3.62, 4.9, zf, {vidrio: vid, marco: BLANCO, grosor: 0.07, saliente: 0.04, nx: nx});
    cuad([xa, 3.62, zw], [xb, 3.62, zf], [xb, 4.9, zf], [xa, 4.9, zw], 'vidrio', vid);
    cuad([xc, 3.62, zf], [xd, 3.62, zw], [xd, 4.9, zw], [xc, 4.9, zf], 'vidrio', vid);
    caja(xa - 0.04, xa + 0.04, 3.6, 4.9, zw - 0.06, zw + 0.02, 'liso', BLANCO);
    caja(xd - 0.04, xd + 0.04, 3.6, 4.9, zw - 0.06, zw + 0.02, 'liso', BLANCO);
    caja(xb - 0.03, xb + 0.03, 3.6, 4.9, zf - 0.02, zf + 0.05, 'liso', BLANCO);
    caja(xc - 0.03, xc + 0.03, 3.6, 4.9, zf - 0.02, zf + 0.05, 'liso', BLANCO);
  }
  bahia(1.65, 1.87, 2.88, 2.95, 0.07, 0.3, CORT, 1);
  bahia(5.35, 5.5, 7.15, 7.5, 0.42, 0.7, VID, 2);
  // Sills: black on the left and centre, white at the right end
  caja(1.55, 3.05, 3.5, 3.62, 0.0, 0.4, 'liso', NEGRO);
  caja(3.05, 6.2, 3.5, 3.62, 0.36, 0.85, 'liso', NEGRO);
  caja(6.2, 7.6, 3.5, 3.62, 0.36, 0.85, 'liso', BLANCO);
  // Small light and number plate
  caja(4.35, 4.49, 3.26, 3.36, 0.6, 0.7, 'liso', BLANCO);
  caja(3.48, 3.7, 2.68, 2.78, 0.67, 0.7, 'liso', NEGRO);

  // ---- Ground floor ----
  // Garage with white slatted doors
  caja(0.1, 3.0, 0, 2.5, 0.55, 1.6, 'liso', GRIS);
  pano('frente', 0.25, 2.8, 0.03, 2.33, 0.54, 'liso', 0x34343a);
  for (let h = 0; h < 2; h++) {
    const a = 0.27 + h * 1.28;
    for (let i = 0; i < 8; i++) {
      caja(a + i * 0.155, a + i * 0.155 + 0.105, 0.06, 2.3, 0.48, 0.55, 'liso', BLANCO);
    }
    for (const y of [0.3, 1.15, 2.05]) {
      caja(a, a + 1.19, y, y + 0.09, 0.46, 0.5, 'liso', BLANCO);
    }
  }
  caja(1.44, 1.5, 1.05, 1.25, 0.42, 0.5, 'metal', 0x55555a);

  // Recessed entrance: white slatted gate and dark door
  pano('frente', 3.1, 4.2, 0.03, 2.33, 1.59, 'liso', 0x34343a);
  for (let i = 0; i < 7; i++) {
    caja(3.12 + i * 0.155, 3.225 + i * 0.155, 0.06, 2.3, 1.52, 1.6, 'liso', BLANCO);
  }
  for (const y of [0.3, 1.15, 2.05]) caja(3.12, 4.16, y, y + 0.09, 1.5, 1.54, 'liso', BLANCO);
  caja(4.32, 5.08, 0, 2.3, 1.53, 1.6, 'liso', 0x27272b);
  ventana('frente', 4.42, 4.98, 1.5, 2.18, 1.53, {vidrio: VOSC, marco: NEGRO, grosor: 0.05, saliente: 0.03});
  caja(4.94, 5.0, 1.0, 1.15, 1.47, 1.53, 'metal', 0xb0b0b0);
  caja(3.0, 5.15, 0, 0.1, 0.8, 1.6, 'concreto', 0x8f5c50);

  // Large living-room window
  caja(5.15, 8.75, 0, 2.5, 0.9, 1.6, 'liso', GRIS);
  caja(5.15, 8.75, 0, 0.32, 0.86, 0.9, 'liso', NEGRO);
  ventana('frente', 5.6, 8.6, 0.45, 2.33, 0.9, {vidrio: 0xa5aaa2, marco: BLANCO, grosor: 0.08, nx: 4});
  caja(5.52, 8.68, 0.36, 0.45, 0.78, 0.9, 'liso', BLANCO);

  // ---- Tall black pier on the right ----
  caja(8.75, 9.85, 0, 6.55, 0.15, 2.9, 'liso', NEGRO);
  caja(8.72, 9.88, 6.5, 6.6, 0.12, 2.93, 'liso', 0x29292e);
  pano('der', 0.7, 2.85, 0, 6.45, 9.87, 'liso', 0x9a9b9e);

  // ---- Rooftop: water tank and two vents ----
  caja(3.35, 4.55, 5.2, 5.4, 2.3, 3.5, 'concreto', 0x8b8984);
  const n = 12, cx = 3.95, cz = 2.9;
  const pt = (i, r, y) => [cx + r * Math.cos(i * 2 * Math.PI / n), y, cz + r * Math.sin(i * 2 * Math.PI / n)];
  for (let i = 0; i < n; i++) {
    cuad(pt(i, 0.42, 5.4), pt(i + 1, 0.42, 5.4), pt(i + 1, 0.52, 6.38), pt(i, 0.52, 6.38), 'liso', 0x202124);
    cuad(pt(i, 0.56, 6.36), pt(i + 1, 0.56, 6.36), pt(i + 1, 0.56, 6.46), pt(i, 0.56, 6.46), 'liso', 0x2b2c30);
  }
  for (let i = 0; i < n; i += 2) {
    cuad([cx, 6.46, cz], pt(i, 0.56, 6.46), pt(i + 1, 0.56, 6.46), pt(i + 2, 0.56, 6.46), 'liso', 0x2b2c30);
  }
  for (const x of [6.75, 7.3]) {
    caja(x, x + 0.36, 5.2, 6.0, 2.3, 2.7, 'concreto', 0xb5aa94);
    caja(x + 0.06, x + 0.3, 6.0, 6.1, 2.36, 2.64, 'liso', 0x3a3835);
    caja(x - 0.05, x + 0.41, 6.1, 6.18, 2.25, 2.75, 'concreto', 0xc6bda8);
  }
  // Inferred skylight over the centre of the house
  caja(4.6, 6.4, 5.2, 5.5, 10.5, 12.5, 'liso', BLANCO);
  techo(4.7, 6.3, 10.6, 12.4, 5.52, 'vidrio', VID);

  // ---- Light well windows (inferred) ----
  for (const z of [10.0, 12.9]) {
    ventana('izq', z, z + 1.5, 3.6, 4.7, 1.4, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('izq', z, z + 1.5, 1.0, 2.2, 1.4, {vidrio: VID, marco: BLANCO, nx: 2});
  }

  // ---- Back facade (inferred) ----
  rejilla(0.8, 9.2, 3.55, 4.75, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.8, {vidrio: VID, marco: BLANCO, nx: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, 23.8, 23.9, 'liso', NEGRO);
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.2, 3.2, 1.0, 2.25, 23.8, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 4.0, 6.4, 0.08, 2.3, 23.8, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(7.3, 8.2, 0, 2.2, 23.8, 23.86, 'liso', BLANCO);
}

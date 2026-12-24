export const medidas = { ancho: 15, fondo: 7.1, alto: 4.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15, D = 7.1, H = 4.5;
  const gris = 0x5d5b59, junta = 0x454341, negro = 0x1d1e20, rojo = 0xd5303a;
  const vid = 0x39444b, claro = 0xc9cbcc, remate = 0x3f3e3d;
  const xi = 1.2, xd = 12, rec = 0.7, yd = 3.2;

  // Main volume, with the glazed front set back under the fascia
  caja(0, W, 0, 4.2, rec, D, 'liso', gris);
  caja(0, xi, 0, H, 0, rec, 'liso', gris);
  caja(xd, W, 0, H, 0, rec, 'liso', gris);
  caja(xi, xd, yd, H, 0, rec, 'liso', gris);

  // Parapet and roof
  caja(0, 0.2, 4.2, H, rec, D, 'liso', gris);
  caja(W - 0.2, W, 4.2, H, rec, D, 'liso', gris);
  caja(0.2, W - 0.2, 4.2, H, D - 0.2, D, 'liso', gris);
  techo(0.2, W - 0.2, rec, D - 0.2, 4.22, 'concreto', 0x85837f);
  caja(3, 4.2, 4.2, 4.42, 3, 4.2, 'metal', 0x9a9c9d);
  caja(8, 9.2, 4.2, 4.42, 3, 4.2, 'metal', 0x9a9c9d);

  // Thin metal coping
  pano('frente', 0, W, H - 0.06, H, -0.012, 'metal', remate);
  pano('fondo', 0, W, H - 0.06, H, D + 0.0, 'metal', remate);
  pano('izq', 0, D, H - 0.06, H, -0.0, 'metal', remate);
  pano('der', 0, D, H - 0.06, H, W + 0.0, 'metal', remate);

  // Panel joints on the front
  pano('frente', xd, W, 2.99, 3.015, -0.01, 'liso', junta);
  pano('frente', xd, W, 1.26, 1.285, -0.01, 'liso', junta);
  pano('frente', 0, xi, 2.99, 3.015, -0.01, 'liso', junta);
  pano('frente', 0, xi, 1.26, 1.285, -0.01, 'liso', junta);

  // Recessed shopfront: floor step, soffit band, glazing
  caja(xi, xd, 0, 0.12, 0, rec, 'concreto', 0x8f8d88);
  rejilla(xi, 10.6, 0.14, yd - 0.04, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, rec - 0.01,
      { vidrio: vid, marco: negro, grosor: 0.06, saliente: 0.07, nx: 1, ny: 2 });
  }, { margenX: 0.02, margenY: 0 });

  // Entrance next to the sign wall
  caja(10.6, 10.72, 0.12, yd, 0.45, rec, 'metal', negro);
  ventana('frente', 10.74, 11.86, 0.14, 2.5, rec - 0.01,
    { vidrio: 0x2b3439, marco: negro, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1 });
  ventana('frente', 10.74, 11.86, 2.54, yd - 0.04, rec - 0.01,
    { vidrio: vid, marco: negro, grosor: 0.06, saliente: 0.08 });
  caja(11.24, 11.27, 0.95, 1.75, 0.55, rec, 'metal', claro);
  caja(11.33, 11.36, 0.95, 1.75, 0.55, rec, 'metal', claro);
  // Dark portal jamb projecting slightly from the wall edge
  caja(xd - 0.1, xd + 0.08, 0, 3.12, -0.06, rec, 'metal', negro);

  // Light metal canopy running past the edge of the sign wall
  caja(xi + 0.3, xd + 0.65, 3.17, 3.36, -1.2, 0, 'metal', claro);
  pano('frente', xi + 0.3, xd + 0.65, 3.17, 3.21, -1.21, 'metal', 0x85888a);

  // Red logo plate
  const lx0 = 13.03, lx1 = 13.97, ly0 = 1.98, ly1 = 2.92;
  caja(lx0, lx1, ly0, ly1, -0.07, 0, 'liso', rojo);
  // Open ring with a stem at the bottom
  const cx = 13.5, cy = 2.5, r0 = 0.255, r1 = 0.325, zl = -0.085, n = 28;
  const ini = -Math.PI / 2 + 0.2, fin = Math.PI * 1.5 - 0.2;
  for (let i = 0; i < n; i++) {
    const a = ini + (fin - ini) * i / n, b = ini + (fin - ini) * (i + 1) / n;
    cuad(
      [cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), zl],
      [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), zl],
      [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), zl],
      [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), zl],
      'liso', 0x5a2a2c);
  }
  pano('frente', cx - 0.085, cx - 0.03, ly0, cy - 0.24, zl, 'liso', 0x5a2a2c);
  pano('frente', cx + 0.03, cx + 0.085, ly0, cy - 0.24, zl, 'liso', 0x5a2a2c);

  // Company lettering in black on the grey wall
  aviso('frente', 12.42, 14.62, 1.62, 1.88, -0.03, 'CONSTRUCCIONES', { fondo: gris, tinta: 0x111111 });
  aviso('frente', 12.42, 14.62, 1.32, 1.61, -0.03, 'PLANIFICADAS', { fondo: gris, tinta: 0x111111 });

  // Side walls: horizontal cladding joints
  for (const y of [1.27, 3.0]) {
    caja(W - 0.02, W, y, y + 0.025, 0, D, 'liso', junta);
    pano('izq', 0, D, y, y + 0.025, 0, 'liso', junta);
    pano('der', 0, D, y, y + 0.025, W, 'liso', junta);
  }

  // Back: service door and high windows (inferred)
  const zb = D - 0.07;
  for (const x of [1.5, 4.3, 7.1]) {
    ventana('fondo', x, x + 1.8, 1.7, 2.8, zb + 0.01,
      { vidrio: vid, marco: negro, grosor: 0.06, saliente: 0.05, nx: 2 });
    pano('fondo', x, x + 1.8, 1.7, 2.8, D, 'vidrio', vid);
  }
  pano('fondo', 11.5, 12.5, 0, 2.2, D, 'metal', negro);
}

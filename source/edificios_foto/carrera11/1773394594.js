export const medidas = { ancho: 9.1, fondo: 5.4, alto: 5.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.1, H = 4.65, R = 4.3, B = 0.42;
  const muro = 0xd2d0c9, sucio = 0xb3b0a7, cortina = 0xd9d9d4, ranura = 0xa9aaa7;
  const negro = 0x25272a, marron = 0x51382d, gris = 0x8d8e8b, amarillo = 0xd9cf2e;
  const azul = 0x3d78a8;

  // Main volumes, following the L-shaped lot
  caja(0, W, 0, R, 0.25, 3.3, 'liso', muro);
  caja(7.2, W, 0, R - 0.5, 3.3, 5.3, 'liso', sucio);

  // Raised platform with dark edge
  caja(0, W, 0, B - 0.04, -1.2, 0.25, 'liso', negro);
  caja(0.04, W - 0.04, B - 0.04, B, -1.14, 0.25, 'concreto', 0xa39d93);
  caja(6.5, 8.1, 0, 0.2, -1.48, -1.2, 'concreto', 0x77746e);

  // Front wall layer: shutter and door stay recessed
  const sx0 = 1.9, sx1 = 6.35, dx0 = 6.75, dx1 = 7.95;
  const sTop = 3.0, dTop = 3.1;
  caja(0, sx0, B, R, 0, 0.25, 'liso', muro);
  caja(sx1, dx0, B, R, 0, 0.25, 'liso', muro);
  caja(dx1, W, B, R, 0, 0.25, 'liso', muro);
  caja(sx0, sx1, sTop, R, 0, 0.25, 'liso', muro);
  caja(dx0, dx1, dTop, R, 0, 0.25, 'liso', muro);

  // Weathered base
  pano('frente', 0, sx0, B, B + 0.3, -0.012, 'liso', sucio);
  pano('frente', sx1, dx0, B, B + 0.3, -0.012, 'liso', sucio);
  pano('frente', dx1, W, B, B + 0.3, -0.012, 'liso', sucio);

  // Roller shutter
  const cTop = 2.68;
  caja(sx0, sx1, B, cTop, 0.16, 0.25, 'metal', cortina);
  const n = 20;
  for (let i = 1; i < n; i++) {
    const y = B + (cTop - B) * i / n;
    pano('frente', sx0 + 0.06, sx1 - 0.06, y - 0.012, y + 0.012, 0.15, 'liso', ranura);
  }
  caja(sx0, sx0 + 0.07, B, cTop, 0.06, 0.25, 'metal', gris);
  caja(sx1 - 0.07, sx1, B, cTop, 0.06, 0.25, 'metal', gris);
  caja(sx0, sx1, B, B + 0.08, 0.1, 0.25, 'metal', gris);
  aviso('frente', 2.85, 5.45, 1.92, 2.28, 0.135, 'SE ARRIENDA', {fondo: cortina, tinta: 0x151515});
  aviso('frente', 2.95, 5.35, 1.62, 1.9, 0.135, '311 843 6280', {fondo: cortina, tinta: 0x151515});

  // Glazed transom above the shutter
  ventana('frente', sx0, sx1, cTop, sTop, 0.17, {vidrio: 0x59656b, marco: gris, grosor: 0.05, nx: 6, ny: 1});

  // Old housing / small canopy above the shutter
  caja(1.45, 6.5, 3.05, 3.32, -0.28, 0, 'concreto', 0x99978f);
  caja(1.4, 6.55, 3.32, 3.38, -0.34, 0, 'concreto', 0x777770);

  // Brown door with glass panes
  caja(dx0, dx1, B, dTop, 0.17, 0.25, 'metal', marron);
  caja(dx0, dx0 + 0.08, B, dTop, 0.05, 0.25, 'metal', 0x3e2b23);
  caja(dx1 - 0.08, dx1, B, dTop, 0.05, 0.25, 'metal', 0x3e2b23);
  caja(dx0, dx1, dTop - 0.08, dTop, 0.05, 0.25, 'metal', 0x3e2b23);
  ventana('frente', dx0 + 0.16, dx1 - 0.16, 1.45, 2.4, 0.17, {vidrio: 0x47433f, marco: marron, grosor: 0.06, nx: 2, ny: 2});
  ventana('frente', dx0 + 0.16, dx1 - 0.16, 2.5, 2.96, 0.17, {vidrio: 0x47433f, marco: marron, grosor: 0.06, nx: 2, ny: 1});
  pano('frente', dx0 + 0.18, dx1 - 0.18, 0.6, 1.32, 0.16, 'liso', 0x62463a);
  caja(dx0 + 0.13, dx0 + 0.18, 1.3, 1.48, 0.09, 0.17, 'metal', 0xa8a8a4);

  // Long COVID test sign
  const ax0 = 0.7, ax1 = 6.95, ay0 = 3.45, ay1 = 4.3;
  caja(ax0, ax1, ay0, ay1, -0.16, 0, 'metal', 0x55585c);
  pano('frente', ax0 + 0.05, ax1 - 0.05, ay0 + 0.05, ay1 - 0.05, -0.17, 'liso', 0xc3c5ca);
  aviso('frente', 0.85, 2.85, 3.86, 4.18, -0.18, 'Pruebas para', {fondo: 0xc3c5ca, tinta: 0x30353e});
  aviso('frente', 0.85, 2.85, 3.54, 3.86, -0.18, 'detección de COVID-19', {fondo: 0xc3c5ca, tinta: 0x30353e});
  aviso('frente', 3.0, 4.85, 3.88, 4.16, -0.18, 'Llámanos para más información', {fondo: 0xc3c5ca, tinta: 0x3f6f9c});
  aviso('frente', 3.0, 4.85, 3.56, 3.86, -0.18, '317 656 5277', {fondo: 0xc3c5ca, tinta: 0x30353e});
  // Simplified figures printed on the sign
  pano('frente', 5.1, 6.88, 3.52, 4.23, -0.176, 'liso', 0x9da5ae);
  pano('frente', 5.25, 5.7, 3.52, 3.82, -0.183, 'liso', 0xe6e8e9);
  pano('frente', 5.36, 5.58, 3.82, 4.05, -0.183, 'liso', 0xb98d76);
  pano('frente', 6.05, 6.75, 3.52, 3.88, -0.183, 'liso', 0x23262d);
  pano('frente', 6.25, 6.55, 3.88, 4.08, -0.183, 'liso', 0xb98d76);
  pano('frente', 6.23, 6.57, 4.05, 4.17, -0.183, 'liso', 0x23262d);

  // Parapets, coping and flat roof
  caja(0, W, R, H, 0, 0.18, 'liso', muro);
  caja(0, 0.18, R, H, 0.18, 3.3, 'liso', muro);
  caja(W - 0.18, W, R, H, 0.18, 3.3, 'liso', muro);
  caja(0.18, W - 0.18, R, H, 3.12, 3.3, 'liso', muro);
  caja(0, W, H, H + 0.05, -0.05, 0.2, 'concreto', 0x89877f);
  techo(0.18, W - 0.18, 0.18, 3.12, R + 0.015, 'concreto', 0x77756f);
  techo(7.2, W, 3.3, 5.3, R - 0.485, 'concreto', 0x7d7a73);
  caja(7.2, W, R - 0.5, R - 0.35, 5.15, 5.3, 'concreto', 0x89877f);
  caja(7.2, 7.35, R - 0.5, R - 0.35, 3.3, 5.15, 'concreto', 0x89877f);
  caja(W - 0.15, W, R - 0.5, R - 0.35, 3.3, 5.15, 'concreto', 0x89877f);

  // Yellow boards standing on the parapet
  const vallas = [[0.05, 1.65, 5.45], [5.55, 7.95, 5.6]];
  for (const [a, b, top] of vallas) {
    caja(a + 0.1, a + 0.16, R, top - 0.05, 0.1, 0.17, 'metal', 0x4b4d4e);
    caja(b - 0.16, b - 0.1, R, top - 0.05, 0.1, 0.17, 'metal', 0x4b4d4e);
    caja(a, b, H + 0.05, top, 0.04, 0.1, 'liso', amarillo);
    for (let i = 0; i < 4; i++) {
      const y = H + 0.2 + i * 0.17;
      pano('frente', a + 0.15, b - 0.15 - (i % 2) * 0.2, y, y + 0.035, 0.03, 'liso', 0x8f8928);
    }
  }

  // Blue gate post against the right corner, and downpipe
  caja(W - 0.2, W, 0, 3.55, -0.12, 0.02, 'metal', azul);
  caja(8.35, 8.43, B, R, -0.08, 0, 'metal', 0xbab8b0);

  // Side and rear: party walls with discreet service openings
  pano('izq', 0.02, 3.28, 0, 0.45, -0.0, 'concreto', 0x85827a);
  ventana('fondo', 1.5, 2.7, 2.2, 3.1, 3.3, {vidrio: 0x56636a, marco: gris, nx: 2, ny: 1});
  ventana('fondo', 4.4, 5.6, 2.2, 3.1, 3.3, {vidrio: 0x56636a, marco: gris, nx: 2, ny: 1});
  caja(7.7, 8.6, 0, 2.15, 5.28, 5.34, 'metal', 0x686b6a);
}

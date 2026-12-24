export const medidas = { ancho: 6.4, fondo: 18.9, alto: 10.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5238, LAD2 = 0x86442f, LADC = 0xa9603f, CREMA = 0xcfc3a0;
  const MARCO = 0x4a4c4a, VID = 0x2c3640, PERS = 0x8f9a9e, GRIS = 0x3d3e42, GRIS2 = 0x2b2c2f;
  const LOSA = 0x85807a, NEGRO = 0x1c1614;

  // ---------- Main volumes ----------
  caja(0, 2.15, 0, 8.4, 1.1, 5.5, 'ladrillo', LAD);          // left bay
  caja(2.15, 4.15, 0, 10, 0.75, 2.9, 'ladrillo', LAD);       // projecting tower
  caja(2.15, 4.15, 0, 8.4, 2.9, 5.5, 'ladrillo', LAD);       // behind the tower
  caja(4.15, 6.3, 0, 7.6, 1.8, 5.5, 'ladrillo', LAD);        // lower right wing, set back
  caja(0, 2.6, 0, 8.4, 5.5, 18.6, 'ladrillo', LAD);          // long rear wing

  // ---------- Roofs and parapets ----------
  techo(0.15, 2.15, 1.25, 5.5, 8.42, 'concreto', LOSA);
  techo(2.15, 4.0, 2.9, 5.35, 8.42, 'concreto', LOSA);
  techo(0.15, 2.45, 5.5, 18.45, 8.42, 'concreto', LOSA);
  techo(4.15, 6.15, 1.95, 5.35, 7.62, 'concreto', LOSA);
  caja(0, 0.15, 8.4, 8.8, 1.1, 18.6, 'ladrillo', LAD2);
  caja(0.15, 2.45, 8.4, 8.8, 18.45, 18.6, 'ladrillo', LAD2);
  caja(2.45, 2.6, 8.4, 8.8, 5.5, 18.6, 'ladrillo', LAD2);
  caja(2.6, 4.15, 8.4, 8.8, 5.35, 5.5, 'ladrillo', LAD2);
  caja(4.0, 4.15, 8.4, 8.8, 2.9, 5.35, 'ladrillo', LAD2);
  caja(6.15, 6.3, 7.6, 8.0, 1.8, 5.5, 'ladrillo', LAD2);
  caja(4.15, 6.15, 7.6, 8.0, 5.35, 5.5, 'ladrillo', LAD2);

  // Vertical soldier-course bricks along a front parapet
  const sardinel = (x0, x1, y0, y1, z) => {
    const n = Math.round((x1 - x0) / 0.11), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      pano('frente', x0 + i * d + 0.008, x0 + (i + 1) * d - 0.008, y0, y1, z - 0.008,
        'liso', i % 3 === 0 ? LAD2 : (i % 3 === 1 ? LAD : LADC));
    }
  };

  // ---------- Left bay: brick pier and lintel, recessed cream panels ----------
  caja(0, 0.35, 0, 7.8, 0.98, 1.1, 'ladrillo', LAD);
  caja(0, 2.15, 7.8, 8.8, 0.98, 1.25, 'ladrillo', LAD);
  sardinel(0, 2.15, 8.56, 8.79, 0.98);
  caja(0.35, 2.15, 0, 1.0, 1.05, 1.1, 'liso', CREMA);
  caja(0.35, 2.15, 2.5, 3.55, 1.05, 1.1, 'liso', CREMA);
  caja(0.35, 2.15, 5.1, 6.2, 1.05, 1.1, 'liso', CREMA);

  // Wide centre pane flanked by narrow side sashes
  const ventanal = (a0, a1, y0, y1, z, vid) => {
    ventana('frente', a0, a1, y0, y1, z, {vidrio: vid, marco: MARCO, grosor: 0.06, saliente: 0.05});
    const w = a1 - a0;
    caja(a0 + w * 0.15, a0 + w * 0.15 + 0.045, y0 + 0.03, y1 - 0.03, z - 0.05, z, 'metal', MARCO);
    caja(a1 - w * 0.17, a1 - w * 0.17 + 0.045, y0 + 0.03, y1 - 0.03, z - 0.05, z, 'metal', MARCO);
    caja(a0, a1, y0 - 0.06, y0, z - 0.1, z, 'concreto', 0x6e5a48);
  };
  ventanal(0.37, 2.13, 1.0, 2.5, 1.1, PERS);
  ventanal(0.37, 2.13, 3.55, 5.1, 1.1, PERS);
  ventanal(0.37, 2.13, 6.2, 7.78, 1.1, VID);
  // Blinds on the middle storey
  for (let i = 0; i < 11; i++) {
    const y = 3.68 + i * 0.122;
    pano('frente', 0.7, 1.8, y, y + 0.055, 1.04, 'liso', 0xb9bfc0);
  }
  // Ground-floor security grille
  for (let i = 1; i < 14; i++) {
    const x = 0.4 + i * 0.122;
    caja(x, x + 0.018, 1.0, 2.5, 1.02, 1.1, 'metal', 0x777a78);
  }
  // Twin floodlight on the lintel
  caja(1.5, 1.72, 8.2, 8.24, 0.9, 0.98, 'metal', 0xb8b8b4);
  caja(1.48, 1.57, 8.12, 8.21, 0.84, 0.95, 'metal', 0xe0e0dc);
  caja(1.65, 1.74, 8.12, 8.21, 0.84, 0.95, 'metal', 0xe0e0dc);

  // ---------- Tower: row of dark vents, soldier course and cap ----------
  sardinel(2.15, 4.15, 9.77, 9.99, 0.75);
  caja(2.15, 4.15, 10, 10.05, 0.75, 2.9, 'concreto', 0x7b5546);
  for (let i = 0; i < 7; i++) {
    const x = 2.33 + i * 0.255;
    pano('frente', x, x + 0.12, 9.5, 9.66, 0.74, 'liso', NEGRO);
    pano('frente', x, x + 0.12, 9.48, 9.5, 0.735, 'liso', LADC);
  }

  // ---------- Right wing ----------
  caja(4.15, 6.3, 6.98, 8.0, 1.68, 1.95, 'ladrillo', LAD);
  sardinel(4.15, 6.3, 7.76, 7.99, 1.68);
  caja(5.17, 5.47, 0, 6.98, 1.68, 1.8, 'ladrillo', LAD);
  caja(5.97, 6.3, 0, 6.98, 1.68, 1.8, 'ladrillo', LAD);
  const tramos = [[4.17, 5.17], [5.47, 5.97]];
  for (let k = 0; k < 2; k++) {
    const a = tramos[k][0], b = tramos[k][1];
    caja(a, b, 2.5, 2.95, 1.75, 1.8, 'liso', CREMA);
    caja(a, b, 4.35, 5.55, 1.75, 1.8, 'liso', CREMA);
    for (let f = 0; f < 2; f++) {
      const y0 = f ? 5.55 : 2.95, y1 = f ? 6.96 : 4.35;
      ventana('frente', a + 0.01, b - 0.01, y0, y1, 1.8,
        {vidrio: f ? VID : 0x65727a, marco: MARCO, grosor: 0.055, saliente: 0.05});
      const m = k ? a + 0.13 : b - 0.27;
      caja(m, m + 0.04, y0 + 0.03, y1 - 0.03, 1.75, 1.8, 'metal', MARCO);
      caja(a, b, y0 - 0.05, y0, 1.7, 1.8, 'concreto', 0x6e5a48);
    }
  }
  // Diamond grille over the lower wide window
  for (let i = 0; i < 6; i++) {
    const x = 4.2 + i * 0.155;
    cuad([x, 2.97, 1.735], [x + 0.015, 2.97, 1.735], [Math.min(x + 0.7, 5.15), 2.97 + (Math.min(x + 0.7, 5.15) - x) * 1.9, 1.735], [Math.min(x + 0.685, 5.135), 2.97 + (Math.min(x + 0.7, 5.15) - x) * 1.9, 1.735], 'metal', 0xa5a8a5);
    const xb = 5.14 - i * 0.155, xe = Math.max(xb - 0.7, 4.19);
    cuad([xb, 2.97, 1.73], [xb - 0.015, 2.97, 1.73], [xe, 2.97 + (xb - xe) * 1.9, 1.73], [xe + 0.015, 2.97 + (xb - xe) * 1.9, 1.73], 'metal', 0xa5a8a5);
  }
  // Small yellow warning plate
  pano('frente', 6.03, 6.22, 3.3, 3.43, 1.67, 'liso', 0xd9a52c);

  // ---------- Dark single-storey front annex ----------
  caja(2.15, 4.15, 0, 2.5, 0.42, 0.75, 'concreto', GRIS);
  caja(4.15, 6.3, 0, 2.5, 0.42, 1.68, 'concreto', GRIS);
  caja(2.15, 6.3, 2.5, 2.62, 0.38, 0.75, 'concreto', GRIS2);
  techo(4.15, 6.3, 0.75, 1.68, 2.52, 'concreto', 0x4a4a4c);
  for (let i = 0; i < 12; i++) {
    const x = 2.25 + i * 0.34;
    caja(x, x + 0.18, 2.38, 2.47, 0.36, 0.42, 'liso', 0x17181a);
  }
  for (let i = 1; i < 9; i++) {
    pano('frente', 2.15, 6.3, i * 0.25, i * 0.25 + 0.01, 0.414, 'liso', 0x333438);
  }
  const persiana = (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.41, 'liso', 0x151618);
    for (let i = 0; i < 6; i++) {
      const y = y0 + 0.03 + i * (y1 - y0) / 6;
      caja(a0, a1, y, y + 0.035, 0.36, 0.42, 'metal', 0x77787a);
    }
  };
  persiana(2.5, 2.98, 1.65, 2.12);
  persiana(3.8, 4.35, 1.65, 2.12);
  ventana('frente', 4.95, 6.05, 1.6, 2.12, 0.42, {vidrio: 0x20252a, marco: GRIS2, grosor: 0.05, saliente: 0.04});
  for (let i = 1; i < 9; i++) {
    const x = 4.95 + i * 0.122;
    caja(x, x + 0.02, 1.6, 2.12, 0.36, 0.42, 'metal', 0x18191b);
  }
  caja(4.95, 6.05, 1.54, 1.6, 0.36, 0.42, 'concreto', 0x8a8a88);
  // Downpipe at the junction with the left bay
  caja(2.05, 2.15, 0, 2.6, 0.62, 0.72, 'metal', GRIS2);
  caja(2.05, 2.25, 2.5, 2.6, 0.62, 0.76, 'metal', GRIS2);

  // ---------- Right side of the front block ----------
  for (let f = 0; f < 2; f++) {
    const y0 = f ? 5.55 : 2.95;
    ventana('der', 3.2, 4.3, y0, y0 + 1.3, 6.3, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Rear wing, courtyard side ----------
  for (let f = 0; f < 3; f++) {
    const y0 = 1.0 + f * 2.6;
    for (let i = 0; i < 4; i++) {
      const z = 6.5 + i * 3.05;
      ventana('der', z, z + 1.8, y0, y0 + 1.45, 2.6, {vidrio: f === 1 ? PERS : VID, marco: MARCO, nx: 3});
      pano('der', z, z + 1.8, y0 - 0.85, y0 - 0.03, 2.61, 'liso', CREMA);
    }
    // Back facade of the wing
    ventana('fondo', 0.45, 2.15, y0, y0 + 1.45, 18.6, {vidrio: VID, marco: MARCO, nx: 3});
    pano('fondo', 0.45, 2.15, y0 - 0.85, y0 - 0.03, 18.61, 'liso', CREMA);
    // Back facade of the front block
    if (f < 2) {
      ventana('fondo', 4.6, 5.8, y0, y0 + 1.4, 5.5, {vidrio: VID, marco: MARCO, nx: 2});
    }
    ventana('fondo', 2.95, 3.85, y0, y0 + 1.4, 5.5, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Slab lines on the blank left party wall
  for (let f = 1; f <= 3; f++) {
    pano('izq', 1.15, 18.55, f * 2.65, f * 2.65 + 0.16, 0.001, 'concreto', 0x8d7c6e);
  }

  // ---------- Rooftop elements ----------
  caja(1.55, 1.85, 8.4, 9.05, 1.7, 2.0, 'concreto', 0xa9a49a);
  caja(1.5, 1.9, 9.05, 9.1, 1.65, 2.05, 'concreto', 0x8f8a82);
  caja(0.5, 2.0, 8.4, 9.6, 11.0, 13.2, 'ladrillo', LAD2);
  techo(0.5, 2.0, 11.0, 13.2, 9.61, 'concreto', LOSA);
}

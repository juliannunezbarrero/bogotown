export const medidas = { ancho: 9.1, fondo: 22.1, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa4573f, WHITE = 0xe6e6e2, TRIM = 0xe2e2de, ROOF = 0x8b8a86;
  const DARK = 0x1d1e20, GLASS = 0x46566a, PARTY = 0xc9c5bc, BEIGE = 0xc8bfae;
  const XE = 5.1, YE = 5.7, S = 0.27, ZB = 11.8;
  const R = x => YE + (XE - x) * S;

  // vertical prism, optionally tapered (columns, tanks)
  function cilindro(cx, cz, r0, r1, y0, y1, n, mat, col, tapa) {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + ca * r0, y0, cz + sa * r0], [cx + cb * r0, y0, cz + sb * r0],
           [cx + cb * r1, y1, cz + sb * r1], [cx + ca * r1, y1, cz + sa * r1], mat, col);
    }
    if (tapa) {
      for (let i = 0; i < n; i += 2) {
        const p = k => {
          const t = k / n * Math.PI * 2;
          return [cx + Math.cos(t) * r1, y1, cz + Math.sin(t) * r1];
        };
        cuad([cx, y1, cz], p(i), p(i + 1), p(i + 2), mat, col);
      }
    }
  }

  // ---------- Brick volume, with recessed entrance at its right corner ----------
  caja(0, 4.7, 0, 5.4, 0, ZB, 'ladrillo', BRICK);
  caja(4.7, 6.5, 2.75, 5.4, 0, ZB, 'ladrillo', BRICK);
  caja(4.7, 6.5, 0, 2.75, 1.5, ZB, 'liso', WHITE);
  pano('fondo', 0, 6.5, 3.0, 5.4, ZB + 0.01, 'liso', PARTY);
  pano('fondo', 0, 5.0, 0, 3.0, ZB + 0.01, 'liso', PARTY);

  // Half gable, high on the left party line
  cuad([0, 5.4, 0], [XE, 5.4, 0], [XE, R(XE) - 0.2, 0], [0, R(0) - 0.2, 0], 'ladrillo', BRICK);
  cuad([0, 5.4, ZB], [XE, 5.4, ZB], [XE, R(XE), ZB], [0, R(0), ZB], 'liso', PARTY);
  cuad([0, 5.4, 0], [0, 5.4, ZB], [0, R(0), ZB], [0, R(0), 0], 'liso', PARTY);

  // Sloping roof
  const ZF = -0.35;
  cuad([0, R(0), ZF], [XE, R(XE), ZF], [XE, R(XE), ZB], [0, R(0), ZB], 'concreto', ROOF);
  // White fascia following the slope, in two steps
  cuad([0, R(0) - 0.2, ZF], [XE, R(XE) - 0.2, ZF], [XE, R(XE), ZF], [0, R(0), ZF], 'liso', TRIM);
  cuad([0, R(0) - 0.2, ZF], [XE, R(XE) - 0.2, ZF], [XE, R(XE) - 0.2, -0.18], [0, R(0) - 0.2, -0.18], 'liso', 0xcfcfca);
  cuad([0, R(0) - 0.32, -0.18], [XE, R(XE) - 0.32, -0.18], [XE, R(XE) - 0.2, -0.18], [0, R(0) - 0.2, -0.18], 'liso', 0xd4d4cf);
  cuad([0, R(0) - 0.32, -0.18], [XE, R(XE) - 0.32, -0.18], [XE, R(XE) - 0.32, 0], [0, R(0) - 0.32, 0], 'liso', 0xc6c6c1);
  cuad([0, R(0) - 0.32, 0], [0, R(0) - 0.32, ZF], [0, R(0), ZF], [0, R(0), 0], 'liso', TRIM);
  // White edge on top of the slope
  cuad([0, R(0) + 0.015, ZF], [XE, R(XE) + 0.015, ZF], [XE, R(XE) + 0.015, 0.1], [0, R(0) + 0.015, 0.1], 'liso', TRIM);

  // Horizontal eave at the right end, returning around the corner
  caja(XE, 6.8, 5.5, YE, ZF, 1.2, 'liso', TRIM);
  caja(XE, 6.65, 5.38, 5.5, -0.18, 1.2, 'liso', 0xd4d4cf);
  caja(XE, 6.5, 5.4, YE - 0.01, 1.2, ZB, 'concreto', ROOF);

  // ---------- Brick facade openings ----------
  // Upper wide window: narrow side panes and a large central one
  ventana('frente', 1.0, 1.55, 4.05, 5.25, 0, {vidrio: GLASS, marco: DARK, grosor: 0.05});
  ventana('frente', 1.55, 3.1, 4.05, 5.25, 0, {vidrio: GLASS, marco: DARK, grosor: 0.05});
  ventana('frente', 3.1, 3.65, 4.05, 5.25, 0, {vidrio: GLASS, marco: DARK, grosor: 0.05});
  caja(0.9, 3.75, 3.93, 4.05, -0.14, 0.02, 'liso', TRIM);
  // Upper small window
  ventana('frente', 5.2, 5.8, 4.05, 5.25, 0, {vidrio: 0x6d6c68, marco: BEIGE, grosor: 0.07, nx: 2});
  caja(5.08, 5.92, 3.93, 4.05, -0.14, 0.02, 'liso', TRIM);
  // Ground-floor window
  ventana('frente', 0.9, 3.0, 0.65, 2.6, 0, {vidrio: 0x3c4a40, marco: 0xd8d8d2, grosor: 0.06, nx: 4, ny: 3});
  caja(0.8, 3.1, 0.53, 0.65, -0.14, 0.02, 'liso', TRIM);
  // House number plate over the entrance
  caja(5.35, 5.7, 2.82, 2.95, -0.03, 0.01, 'metal', 0x24382f);

  // Entrance recess
  caja(4.7, 6.5, 0, 0.12, 0.15, 1.5, 'concreto', 0xa9a59c);
  pano('frente', 5.2, 6.15, 0.12, 2.35, 1.48, 'metal', 0x2b2724);
  ventana('frente', 5.2, 6.15, 0.12, 2.35, 1.47, {vidrio: 0x23282c, marco: WHITE, grosor: 0.07, nx: 2, ny: 3});

  // ---------- White set-back volume with balcony ----------
  caja(6.5, 9.1, 2.9, 5.6, 1.2, ZB, 'liso', WHITE);
  caja(6.5, 9.1, 0, 2.9, 1.7, ZB, 'liso', WHITE);
  caja(6.5, 9.1, 5.6, 5.68, 1.12, 1.4, 'liso', 0xbdbdb8);
  caja(8.95, 9.1, 5.6, 5.68, 1.4, ZB, 'liso', 0xbdbdb8);
  techo(6.5, 8.95, 1.4, ZB, 5.615, 'concreto', ROOF);

  // Balcony
  caja(6.5, 9.1, 2.66, 2.9, 0.1, 1.7, 'liso', 0xd9d9d4);
  caja(6.5, 9.1, 2.83, 2.9, 0.04, 0.1, 'liso', TRIM);
  baranda('frente', 6.53, 9.06, 2.9, 0.16, {alto: 0.95, color: 0xeeeeea, cada: 0.13});
  baranda('der', 0.16, 1.2, 2.9, 9.05, {alto: 0.95, color: 0xeeeeea, cada: 0.13});
  // Small ornamental diamonds on the railing
  for (let i = 0; i < 6; i++) {
    const x = 6.78 + i * 0.4, y = 3.4, z = 0.14;
    cuad([x - 0.08, y, z], [x, y - 0.17, z], [x + 0.08, y, z], [x, y + 0.17, z], 'metal', 0xeeeeea);
  }
  // Balcony door
  ventana('frente', 7.25, 8.4, 2.95, 5.05, 1.2, {vidrio: 0x2d3338, marco: 0x1c1a19, grosor: 0.08, nx: 2, ny: 2});

  // Ground floor under the balcony: posts and barred opening
  cilindro(6.68, 0.3, 0.15, 0.12, 0, 2.5, 10, 'liso', 0xf0f0ec, false);
  caja(6.5, 6.86, 2.5, 2.66, 0.12, 0.48, 'liso', 0xf0f0ec);
  caja(6.5, 6.86, 0, 0.12, 0.12, 0.48, 'liso', 0xe2e2de);
  caja(6.5, 6.8, 0, 2.66, 1.4, 1.7, 'liso', WHITE);
  caja(8.94, 9.1, 0, 2.66, 0.85, 1.7, 'liso', WHITE);
  ventana('frente', 6.85, 8.92, 0.05, 2.6, 1.7, {vidrio: 0x1c2023, marco: 0x26282a, grosor: 0.08, nx: 3});
  caja(6.8, 8.94, 2.2, 2.26, 1.58, 1.7, 'metal', WHITE);
  for (let i = 0; i < 13; i++) {
    const x = 6.92 + i * 0.16;
    caja(x, x + 0.025, 2.2, 2.66, 1.6, 1.63, 'metal', WHITE);
  }
  for (let i = 0; i < 9; i++) {
    const x = 6.95 + i * 0.235;
    caja(x, x + 0.03, 0, 2.2, 1.6, 1.63, 'metal', DARK);
  }
  caja(6.8, 8.94, 1.0, 1.05, 1.59, 1.7, 'metal', DARK);

  // Downpipe at the boundary with the right neighbour
  caja(9.0, 9.08, 2.9, 5.6, 1.12, 1.2, 'metal', 0x55585a);

  // ---------- Low rear wing along the right side ----------
  caja(5.0, 9.1, 0, 3.0, ZB, 22.0, 'liso', PARTY);
  techo(5.0, 9.1, ZB, 22.0, 3.01, 'concreto', ROOF);
  caja(5.0, 9.1, 3.0, 3.2, 21.85, 22.0, 'liso', TRIM);
  caja(8.95, 9.1, 3.0, 3.2, ZB, 21.85, 'liso', TRIM);
  caja(5.0, 5.15, 3.0, 3.2, ZB, 21.85, 'liso', TRIM);
  for (let i = 0; i < 3; i++) {
    const z = 13.0 + i * 3;
    ventana('izq', z, z + 1.6, 0.95, 2.3, 5.0, {vidrio: GLASS, marco: TRIM, nx: 2});
  }
  ventana('fondo', 6.1, 8.0, 0.95, 2.3, 22.0, {vidrio: GLASS, marco: TRIM, nx: 2});

  // Rear facade of the main house
  ventana('fondo', 0.7, 2.2, 3.9, 5.1, ZB + 0.01, {vidrio: GLASS, marco: TRIM, nx: 2});
  ventana('fondo', 3.2, 4.7, 3.9, 5.1, ZB + 0.01, {vidrio: GLASS, marco: TRIM, nx: 2});
  ventana('fondo', 6.9, 8.5, 3.9, 5.1, ZB, {vidrio: GLASS, marco: TRIM, nx: 2});
  ventana('fondo', 0.8, 2.6, 0.05, 2.3, ZB + 0.01, {vidrio: GLASS, marco: TRIM, nx: 2});
  ventana('fondo', 3.2, 4.4, 0.95, 2.3, ZB + 0.01, {vidrio: GLASS, marco: TRIM, nx: 2});

  // ---------- Rooftop equipment ----------
  // Water tanks
  cilindro(7.2, 5.2, 0.5, 0.56, 5.6, 6.65, 12, 'liso', 0x2460a8, true);
  cilindro(8.35, 5.6, 0.45, 0.5, 5.6, 6.5, 12, 'liso', 0x24272b, true);
  // Tilted solar panel
  caja(1.85, 1.92, R(1.9) - 0.1, 6.98, 1.5, 1.57, 'metal', 0x77797b);
  caja(2.55, 2.62, R(2.6) - 0.1, 6.72, 1.5, 1.57, 'metal', 0x77797b);
  cuad([1.6, 7.08, 1.0], [2.85, 6.63, 1.0], [2.85, 6.63, 2.1], [1.6, 7.08, 2.1], 'metal', 0x3a3d42);
  // Satellite dish on its mast
  caja(3.38, 3.43, R(3.4) - 0.1, 6.85, 1.4, 1.45, 'metal', 0x9a9c9d);
  const dx = 3.4, dy = 6.78, dz = 1.38;
  for (let i = 0; i < 10; i += 2) {
    const p = k => {
      const t = k / 10 * Math.PI * 2;
      return [dx + Math.cos(t) * 0.32, dy + Math.sin(t) * 0.24, dz - 0.08 + Math.sin(t) * 0.1];
    };
    cuad([dx, dy, dz + 0.03], p(i), p(i + 1), p(i + 2), 'metal', 0xc9cbcc);
  }
}
